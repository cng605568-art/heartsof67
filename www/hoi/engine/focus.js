// hoi/engine/focus.js
// National focus trees, plus the effect and condition language shared by focuses, decisions and
// events.
//
// A focus: { id, name, x, y, days (70), icon, req: [ids, all needed], any: [ids, one needed],
//            xor: [mutually exclusive ids], avail: condition, bypass: condition, fx: effects,
//            desc, ai (weight for the AI, default 1) }
// Conditions: { year, war, peace, ideology, notIdeology, major, faction, noFaction, has (tag alive),
//               owns (state name fragment), focus (id done), tension, minStab, minWs, any:[...], not:{...} }
// Effects: pp, stab, ws, pop {ideology: pts}, ideology, civ, mil, dock, infra, build {kind: n},
//          research (slots), bonus [{cats, pct, uses}], spirit (id or [ids]), rmSpirit, manpower (k),
//          equip {version or type: n}, res {resource: n}, claim {tag, states?}, core {tag, states?},
//          wargoal tag, tension, faction 'Name' | {join: tag}, demand {tag, what, states?, chance},
//          puppet tag, annex tag, xp {army, navy, air}, tech [ids], law {group: id}, advisor id,
//          flag id, decision id, log text.

import { TREES } from '../data/focus/index.js';
import { IDEOLOGIES, SPIRITS } from '../data/politics.js';
import { EQUIPMENT, VERSION } from '../data/equipment.js';
import { TECH_CATS } from '../data/tech.js';
import { dateOf } from './game.js';

export class Focus {
  constructor(game) {
    this.g = game;
    this.trees = new Map();
    for (const n of game.nations) {
      const tree = TREES[n.tag] || null;
      if (!tree) continue;
      this.trees.set(n.id, tree);
      for (const [id, def] of Object.entries(tree.spirits || {})) n.customSpirits[id] = def;
      // National spirits the country starts with, which its tree removes or improves.
      for (const id of tree.start || []) if (!n.spirits.includes(id)) n.spirits.push(id);
    }
  }
  treeOf(n) { return this.trees.get(n.id) || null; }
  reverseXor(n) {
    const tree = this.treeOf(n);
    if (!tree) return null;
    if (!tree.xr) {
      tree.xr = new Map();
      for (const f of tree.focuses) for (const x of f.xor || []) { if (!tree.xr.has(x)) tree.xr.set(x, []); tree.xr.get(x).push(f.id); }
    }
    return tree.xr;
  }
  focusById(n, id) { return this.treeOf(n)?.focuses.find((f) => f.id === id) || null; }

  state(n, f) {
    const F = n.focus;
    if (F.done.has(f.id)) return 'done';
    if (F.current === f.id) return 'active';
    if (f.xor && f.xor.some((x) => F.done.has(x) || F.current === x)) return 'blocked';
    // Exclusion works both ways: a focus that names this one as exclusive also blocks it.
    const xr = this.reverseXor(n)?.get(f.id);
    if (xr && xr.some((x) => F.done.has(x) || F.current === x)) return 'blocked';
    if (f.req && f.req.some((r) => !F.done.has(r))) return 'locked';
    if (f.any && f.any.length && !f.any.some((r) => F.done.has(r))) return 'locked';
    if (f.avail && !this.test(n, f.avail)) return 'unavailable';
    return 'available';
  }
  start(n, id) {
    const f = this.focusById(n, id);
    if (!f || n.focus.current || this.state(n, f) !== 'available') return false;
    n.focus.current = f.id;
    n.focus.prog = 0;
    // A focus whose goal is already met completes at once (bypass).
    if (f.bypass && this.test(n, f.bypass)) n.focus.prog = f.days ?? 70;
    this.g.emit('changed', { n, what: 'focus' });
    return true;
  }
  cancel(n) {
    if (!n.focus.current) return;
    n.focus.current = null;
    n.focus.prog = 0;
    this.g.emit('changed', { n, what: 'focus' });
  }
  daily() {
    for (const n of this.g.nations) {
      if (!n.alive || !n.focus.current) continue;
      const f = this.focusById(n, n.focus.current);
      if (!f) { n.focus.current = null; continue; }
      n.focus.prog += 1;
      if (n.focus.prog >= (f.days ?? 70)) this.complete(n, f);
    }
  }
  complete(n, f) {
    n.focus.done.add(f.id);
    n.focus.current = null;
    n.focus.prog = 0;
    n.focus.log.push([f.id, this.g.hours]);
    this.apply(n, f.fx || {}, f.name);
    if (n.major || n.id === this.g.player) this.g.log(`${n.name} completes the focus "${f.name}"`, 'focus', [n.id]);
    this.g.emit('focusDone', { n, f });
    this.g.emit('changed', { n, what: 'focus' });
  }

  // ---- conditions -----------------------------------------------------------------------------
  test(n, c) {
    if (!c) return true;
    const g = this.g;
    if (c.year !== undefined && dateOf(g.hours).y < c.year) return false;
    if (c.war !== undefined && (n.enemies.size > 0) !== !!c.war) return false;
    if (c.peace && n.enemies.size > 0) return false;
    if (c.ideology && (Array.isArray(c.ideology) ? !c.ideology.includes(n.ideology) : n.ideology !== c.ideology)) return false;
    if (c.notIdeology && n.ideology === c.notIdeology) return false;
    if (c.major !== undefined && !!n.major !== !!c.major) return false;
    if (c.faction && !n.faction) return false;
    if (c.noFaction && n.faction) return false;
    if (c.has && !g.byTag[c.has]?.alive) return false;
    if (c.gone && g.byTag[c.gone]?.alive) return false;
    if (c.owns && !g.states.some((s) => s.owner === n.id && s.name.includes(c.owns))) return false;
    if (c.focus && !n.focus.done.has(c.focus)) return false;
    if (c.tension !== undefined && g.tension < c.tension) return false;
    if (c.minStab !== undefined && n.stability < c.minStab) return false;
    if (c.minWs !== undefined && n.warSupport < c.minWs) return false;
    if (c.flag && !n.flags.has(c.flag)) return false;
    if (c.atWarWith && !n.enemies.has(g.byTag[c.atWarWith]?.id)) return false;
    if (c.subject !== undefined && (n.subjectOf >= 0) !== !!c.subject) return false;
    if (c.canRelease && !g.warsys?.releasableStates(n, g.byTag[c.canRelease]).length) return false;
    if (c.any && !c.any.some((x) => this.test(n, x))) return false;
    if (c.not && this.test(n, c.not)) return false;
    return true;
  }
  describeCond(c) {
    if (!c) return [];
    const out = [];
    if (c.year !== undefined) out.push(`Year ${c.year} or later`);
    if (c.war === true) out.push('At war');
    if (c.war === false || c.peace) out.push('At peace');
    if (c.ideology) out.push(`Government: ${[].concat(c.ideology).map((i) => IDEOLOGIES[i].name).join(' or ')}`);
    if (c.notIdeology) out.push(`Government is not ${IDEOLOGIES[c.notIdeology].name}`);
    if (c.faction) out.push('Member of a faction');
    if (c.noFaction) out.push('Not in a faction');
    if (c.subject === true) out.push('We are a subject of another country');
    if (c.subject === false) out.push('We are not a subject');
    if (c.canRelease) out.push(`We hold the lands of ${this.g.byTag[c.canRelease]?.name || c.canRelease}`);
    if (c.has) out.push(`${this.g.byTag[c.has]?.name || c.has} exists`);
    if (c.gone) out.push(`${this.g.byTag[c.gone]?.name || c.gone} no longer exists`);
    if (c.owns) out.push(`Controls ${c.owns}`);
    if (c.tension !== undefined) out.push(`World tension at least ${Math.round(c.tension * 100)}%`);
    if (c.minStab !== undefined) out.push(`Stability at least ${Math.round(c.minStab * 100)}%`);
    if (c.minWs !== undefined) out.push(`War support at least ${Math.round(c.minWs * 100)}%`);
    if (c.atWarWith) out.push(`At war with ${this.g.byTag[c.atWarWith]?.name || c.atWarWith}`);
    if (c.any) out.push(`One of: ${c.any.map((x) => this.describeCond(x).join(', ')).join(' / ')}`);
    if (c.not) out.push(`Not: ${this.describeCond(c.not).join(', ')}`);
    return out;
  }

  // ---- effects --------------------------------------------------------------------------------
  fortifyTargets(n, f) { return this.g.states.filter((st) => st.owner === n.id && f.states.some((frag) => st.name.includes(frag))); }
  statesOf(spec) {
    const g = this.g;
    const t = g.byTag[spec.tag];
    if (!t) return [];
    let list = g.states.filter((s) => s.owner === t.id);
    if (spec.iso) list = list.filter((s) => spec.iso.includes(s.iso));
    if (spec.states) list = list.filter((s) => spec.states.some((frag) => s.name.includes(frag) || s.town === frag));
    if (spec.core) list = list.filter((s) => s.cores.includes(t.id));
    return list;
  }
  apply(n, fx, source = '') {
    const g = this.g;
    const E = g.economy;
    if (fx.pp) n.pp += fx.pp;
    if (fx.stab) n.stabBase += fx.stab;
    if (fx.ws) n.wsBase += fx.ws;
    if (fx.pop) { for (const [i, v] of Object.entries(fx.pop)) n.pop[i] = Math.max(0, (n.pop[i] || 0) + v); const tot = Object.values(n.pop).reduce((a, b) => a + b, 0); for (const k of Object.keys(n.pop)) n.pop[k] = n.pop[k] * 100 / tot; }
    if (fx.ideology && fx.ideology !== n.ideology) g.setIdeology(n, fx.ideology, 'shift');
    if (fx.civ) E.grant(n, 'civ', fx.civ);
    if (fx.mil) E.grant(n, 'mil', fx.mil);
    if (fx.dock) E.grant(n, 'dock', fx.dock);
    if (fx.infra) E.grant(n, 'infra', fx.infra);
    if (fx.build) for (const [k, v] of Object.entries(fx.build)) E.grant(n, k, v);
    // A named line of forts: { states: [name fragments], level } raises land forts there.
    if (fx.fortify) { for (const f of [].concat(fx.fortify)) for (const st of this.fortifyTargets(n, f)) st.b.fort = Math.max(st.b.fort || 0, f.level); E.recount(); }
    if (fx.slots) for (const s of g.states.filter((x) => x.owner === n.id && x.cores.includes(n.id)).sort((a, b) => b.pop - a.pop).slice(0, fx.slots)) s.slots++;
    if (fx.research) n.slots += fx.research;
    if (fx.bonus) for (const b of [].concat(fx.bonus)) g.research.addBonus(n, b.cats, b.pct, b.uses || 1, source);
    if (fx.spirit) for (const id of [].concat(fx.spirit)) g.addSpirit(n, id);
    if (fx.rmSpirit) for (const id of [].concat(fx.rmSpirit)) g.removeSpirit(n, id);
    if (fx.manpower) n.manpowerUsed -= fx.manpower * 1000;
    if (fx.equip) {
      for (const [k, v] of Object.entries(fx.equip)) {
        const ver = VERSION[k] ? k : (E.bestVersion(n, k) || EQUIPMENT[k]?.versions[0]?.id);
        if (ver) n.stock[ver] = (n.stock[ver] || 0) + v;
      }
    }
    if (fx.res) {
      const cap = g.states[n.capitalState] || g.states.find((s) => s.owner === n.id);
      if (cap) for (const [r, v] of Object.entries(fx.res)) cap.res[r] = (cap.res[r] || 0) + v;
    }
    if (fx.claim) for (const spec of [].concat(fx.claim)) for (const s of this.statesOf(spec)) n.claims.add(s.id);
    if (fx.core) for (const spec of [].concat(fx.core)) for (const s of this.statesOf(spec)) if (!s.cores.includes(n.id)) s.cores.push(n.id);
    if (fx.wargoal) for (const tag of [].concat(fx.wargoal)) { const t = g.byTag[tag]; if (t?.alive && t.id !== n.id) { n.wargoals.add(t.id); g.emit('wargoal', { n, t }); } }
    if (fx.tension) g.tension = Math.max(0, Math.min(1, g.tension + fx.tension));
    if (fx.faction) g.emit('factionFx', { n, fx: fx.faction });
    if (fx.demand) g.emit('demand', { n, ...fx.demand });
    // Invitations go to the faction this focus founds or joins; when that failed because we already
    // belong to another faction, nobody is invited into it by mistake.
    const named = typeof fx.faction === 'string' ? fx.faction : null;
    if (fx.invite && fx.invite.length && (!named || g.factionOf(n)?.name === named)) g.emit('inviteFx', { n, tags: fx.invite });
    if (fx.puppet) g.emit('puppetFx', { n, tag: fx.puppet });
    if (fx.annex) g.emit('annexFx', { n, tag: fx.annex });
    if (fx.xp) for (const [k, v] of Object.entries(fx.xp)) n.xp[k] = (n.xp[k] || 0) + v;
    if (fx.tech) for (const id of [].concat(fx.tech)) g.research.grant(n, id);
    if (fx.law) for (const [grp, id] of Object.entries(fx.law)) g.setLaw(n, grp, id, true);
    if (fx.advisor) g.hireAdvisor(n, fx.advisor, true);
    if (fx.flag) for (const f of [].concat(fx.flag)) n.flags.add(f);
    if (fx.decision) for (const d of [].concat(fx.decision)) n.decisions.add(d);
    if (fx.divisions) g.emit('divisionsFx', { nation: n, count: fx.divisions.n || 1 });
    if (fx.event) g.emit('eventFx', { n, id: fx.event });
    if (fx.independence && n.subjectOf >= 0) g.warsys?.breakFree(n);
    if (fx.release) for (const r of [].concat(fx.release)) g.warsys?.releaseFrom(n, g.byTag[r.tag || r], { puppet: r.puppet !== false });
    if (fx.log) g.log(fx.log.replace('{name}', n.name), 'focus', [n.id]);
    g.refreshModifiers(n);
    g.economy.recount();
  }

  // Readable lines for an effect set (focus tooltips and event options).
  describe(n, fx) {
    const g = this.g, out = [];
    const pct = (v) => `${v > 0 ? '+' : ''}${Math.round(v * 100)}%`;
    if (fx.pp) out.push(`${fx.pp > 0 ? '+' : ''}${fx.pp} political power`);
    if (fx.stab) out.push(`${pct(fx.stab)} stability`);
    if (fx.ws) out.push(`${pct(fx.ws)} war support`);
    if (fx.pop) for (const [i, v] of Object.entries(fx.pop)) out.push(`${v > 0 ? '+' : ''}${v}% ${IDEOLOGIES[i].name.toLowerCase()} support`);
    if (fx.ideology) out.push(`Government becomes ${IDEOLOGIES[fx.ideology].name}`);
    if (fx.civ) out.push(`+${fx.civ} civilian factor${fx.civ === 1 ? 'y' : 'ies'}`);
    if (fx.mil) out.push(`+${fx.mil} military factor${fx.mil === 1 ? 'y' : 'ies'}`);
    if (fx.dock) out.push(`+${fx.dock} naval dockyard${fx.dock === 1 ? '' : 's'}`);
    if (fx.infra) out.push(`+${fx.infra} infrastructure`);
    if (fx.build) for (const [k, v] of Object.entries(fx.build)) out.push(`+${v} ${({ air: 'air base', naval: 'naval base', fort: 'land fort', cfort: 'coastal fort', aa: 'anti-air', radar: 'radar', refinery: 'synthetic refinery', rail: 'railway', rocket: 'rocket site', reactor: 'reactor' })[k] || k}`);
    if (fx.fortify) for (const f of [].concat(fx.fortify)) { const list = this.fortifyTargets(n, f); out.push(`Land forts of level ${f.level} in ${list.length ? list.map((st) => st.name).join(', ') : f.states.join(', ')}`); }
    if (fx.slots) out.push(`+1 building slot in ${fx.slots} state${fx.slots === 1 ? '' : 's'}`);
    if (fx.research) out.push(`+${fx.research} research slot`);
    if (fx.bonus) for (const b of [].concat(fx.bonus)) out.push(`Research bonus: ${Math.round(b.pct * 100)}% for ${b.uses || 1} ${[].concat(b.cats).map((c) => TECH_CATS.find((x) => x.id === c)?.name || c).join('/')} tech${(b.uses || 1) > 1 ? 's' : ''}`);
    if (fx.spirit) for (const id of [].concat(fx.spirit)) { const d = g.spiritDef(n, id) || SPIRITS[id]; if (d) out.push(`National spirit: ${d.name}`); }
    if (fx.rmSpirit) for (const id of [].concat(fx.rmSpirit)) { const d = g.spiritDef(n, id); if (d) out.push(`Removes: ${d.name}`); }
    if (fx.manpower) out.push(`+${fx.manpower}k manpower`);
    if (fx.equip) for (const [k, v] of Object.entries(fx.equip)) out.push(`+${v} ${(VERSION[k] ? EQUIPMENT[VERSION[k].type] : EQUIPMENT[k])?.name || k}`);
    if (fx.res) for (const [k, v] of Object.entries(fx.res)) out.push(`+${v} ${k}`);
    if (fx.claim) for (const sp of [].concat(fx.claim)) { const list = this.statesOf(sp); out.push(`Claims on ${list.length ? (list.length > 4 ? `${list.length} states` : list.map((s) => s.name).join(', ')) : 'lands'} of ${g.byTag[sp.tag]?.name || sp.tag}`); }
    if (fx.core) for (const sp of [].concat(fx.core)) { const list = this.statesOf(sp); out.push(`Cores on ${list.length ? (list.length > 4 ? `${list.length} states` : list.map((s) => s.name).join(', ')) : 'lands'} of ${g.byTag[sp.tag]?.name || sp.tag}`); }
    if (fx.wargoal) for (const t of [].concat(fx.wargoal)) out.push(`War goal against ${g.byTag[t]?.name || t}`);
    if (fx.tension) out.push(`${pct(fx.tension)} world tension`);
    if (fx.faction) out.push(typeof fx.faction === 'string' ? `Founds the faction "${fx.faction}"` : `Joins the faction of ${g.byTag[fx.faction.join]?.name || fx.faction.join}`);
    if (fx.invite && fx.invite.length) out.push(`Invite to our faction: ${fx.invite.map((t) => g.byTag[t]?.short || t).join(', ')}`);
    if (fx.demand) { const d = fx.demand; const list = d.what === 'states' ? this.statesOf({ tag: d.tag, states: d.states, iso: d.iso }) : []; out.push(`Demand to ${g.byTag[d.tag]?.name || d.tag}: ${d.what === 'annex' ? 'union with us' : d.what === 'puppet' ? 'become our subject' : `cede ${list.length ? (list.length > 4 ? `${list.length} states` : list.map((s) => s.name).join(', ')) : 'border lands'}`}`); }
    if (fx.puppet) out.push(`${g.byTag[fx.puppet]?.name || fx.puppet} becomes our subject`);
    if (fx.annex) out.push(`Annex ${g.byTag[fx.annex]?.name || fx.annex}`);
    if (fx.xp) for (const [k, v] of Object.entries(fx.xp)) out.push(`+${v} ${k} experience`);
    if (fx.tech) for (const id of [].concat(fx.tech)) out.push(`Technology: ${g.research.tech(id)?.name || id}`);
    if (fx.law) for (const [grp, id] of Object.entries(fx.law)) out.push(`Law change (${grp})`);
    if (fx.advisor) out.push('New advisor');
    if (fx.divisions) out.push(`+${fx.divisions.n} divisions`);
    if (fx.decision) out.push('Unlocks decisions');
    if (fx.independence) out.push('Full independence from our overlord');
    if (fx.release) for (const r of [].concat(fx.release)) { const t = g.byTag[r.tag || r]; out.push(`Release ${t?.name || r.tag || r}${r.puppet === false ? ' as an independent country' : ' as our subject'}`); }
    return out;
  }
}
