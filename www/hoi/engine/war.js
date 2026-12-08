// hoi/engine/war.js
// Wars between countries: declaring war on a war goal, allies called to arms, guarantees and
// non-aggression pacts, world tension, justifying war goals, capitulation by lost victory points,
// the peace conference, stalemate peace for wars no army can reach, and historical events.

import { dateOf } from './game.js';
import { EVENTS } from '../data/events.js';
import { unproject } from '../../map.js';

// Countries that historically fought on long after losing their heartland.
const SURRENDER_BONUS = { CHI: 0.1, SOV: 0.12, PRC: 0.1, USA: 0.1, ENG: 0.05 };

export class Wars {
  constructor(g, mil) {
    this.g = g;
    this.mil = mil;
    this.id = 'war';
    g.wars = [];
    g.guarantees = [];       // { by, to }
    g.pacts = [];            // { a, b, until (hours) }
    this.seq = 1;
    this.fired = new Set();
    this.pending = [];       // delayed event actions { at, fn }
    g.declareWar = (a, t, opts) => this.declare(a, t, opts);
    g.endWar = (a, b, why) => this.leaveAll(a, why);
    g.access = new Set();    // "a:b" means a may move through b's land
    // Focus effects: fire a historical event now; raise divisions at home.
    g.on('eventFx', ({ id }) => { const ev = EVENTS.find((e) => e.id === id); if (ev && !this.fired.has(id)) { this.fired.add(id); this.fire(ev, this.api()); } });
    g.on('divisionsFx', ({ nation, count }) => {
      const tile = this.mil.homeTile(nation);
      if (tile < 0 || !nation.templates?.length) return;
      for (let k = 0; k < count; k++) this.mil.createDivision(nation, nation.templates[0], tile, { eq: 0.8, xp: 0.1 });
    });
    g.hasAccess = (a, b) => g.access.has(a + ':' + b);
    g.on('tileCaptured', ({ from }) => { const n = g.nations[from]; if (n && n.enemies.size) this.checkSurrender(n); });
  }

  // ---- relations ---------------------------------------------------------------------------
  recomputeEnemies() {
    const g = this.g;
    for (const n of g.nations) n.enemies = new Set();
    for (const w of g.wars) {
      for (const a of w.att) for (const d of w.def) { g.nations[a].enemies.add(d); g.nations[d].enemies.add(a); }
    }
    this.g.emit('warsChanged', {});
  }
  warBetween(a, b) { return this.g.wars.find((w) => (w.att.has(a.id) && w.def.has(b.id)) || (w.def.has(a.id) && w.att.has(b.id))) || null; }
  hasPact(a, b) { const h = this.g.hours; return this.g.pacts.some((p) => ((p.a === a.id && p.b === b.id) || (p.a === b.id && p.b === a.id)) && p.until > h); }
  guarantorsOf(t) { return this.g.guarantees.filter((x) => x.to === t.id).map((x) => this.g.nations[x.by]).filter((n) => n && n.alive); }

  // Can n declare war on t right now? Returns { ok, why }.
  canDeclare(n, t) {
    const g = this.g;
    if (!t || !t.alive || t.id === n.id) return { ok: false, why: 'Not a valid target' };
    if (n.enemies.has(t.id)) return { ok: false, why: 'Already at war' };
    if (this.mil.allied(n.id, t.id)) return { ok: false, why: 'They are our ally' };
    if (n.subjectOf >= 0) return { ok: false, why: 'Subjects follow their overlord' };
    if (this.hasPact(n, t)) return { ok: false, why: 'We have a non-aggression pact' };
    if (!n.wargoals.has(t.id)) return { ok: false, why: 'Needs a war goal' };
    return { ok: true };
  }

  declare(n, t, opts = {}) {
    const g = this.g;
    if (!opts.force && !this.canDeclare(n, t).ok) return null;
    const w = { id: this.seq++, name: opts.name || `${n.short}-${t.short} War`, att: new Set([n.id]), def: new Set([t.id]), leadA: n.id, leadD: t.id, start: g.hours, civil: !!opts.civil, quietDays: 0 };
    g.wars.push(w);
    // Defenders: the target's overlord, subjects, faction and guarantors.
    const callDef = [];
    if (t.subjectOf >= 0) callDef.push(g.nations[t.subjectOf]);
    for (const s of g.nations) if (s.alive && s.subjectOf === t.id) callDef.push(s);
    const ft = g.factionOf?.(t);
    if (ft) for (const id of ft.members) callDef.push(g.nations[id]);
    // A guarantee is honoured once: a country already fighting for its life does not drag its
    // guarantors into every new war. A guarantor already at war with one great power does not
    // take on a second one for a guarantee (Britain and France let Bessarabia go in 1940).
    if (!t.enemies.size) for (const gu of this.guarantorsOf(t)) {
      if (n.major && [...gu.enemies].some((e) => g.nations[e]?.major && e !== n.id)) continue;
      callDef.push(gu);
    }
    // Attackers: our subjects, and our faction if we lead it.
    const callAtt = [];
    for (const s of g.nations) if (s.alive && s.subjectOf === n.id) callAtt.push(s);
    const fn = g.factionOf?.(n);
    if (fn && fn.leader === n.id) for (const id of fn.members) callAtt.push(g.nations[id]);
    for (const x of callAtt) if (x && x.alive && x.id !== n.id && !w.def.has(x.id) && !this.mil.allied(x.id, t.id)) w.att.add(x.id);
    for (const x of callDef) if (x && x.alive && x.id !== t.id && !w.att.has(x.id) && !(this.mil.allied(x.id, n.id) && !g.factionOf?.(x))) w.def.add(x.id);
    this.recomputeEnemies();
    this.nameWar(w);
    for (const key of [...g.access]) { const [a, b] = key.split(':').map(Number); if (g.nations[a].enemies.has(b)) g.access.delete(key); }
    g.tension = Math.min(1, g.tension + (n.major ? 0.08 : 0.04) + (t.major ? 0.04 : 0));
    g.log(`${n.name} declares war on ${t.name}`, 'war', [n.id, t.id]);
    const me = g.player;
    if (me >= 0 && (w.att.has(me) || w.def.has(me)) && !opts.quiet) {
      const side = w.att.has(me) ? w.def : w.att;
      g.emit('popup', {
        title: w.name, icon: 'battle',
        text: w.att.has(me) && n.id !== me ? `We join ${n.name} in the war against ${[...side].map((id) => g.nations[id].short).join(', ')}.`
          : w.def.has(me) && t.id !== me ? `${n.name} has attacked ${t.name}. We stand with them against ${[...side].map((id) => g.nations[id].short).join(', ')}.`
            : n.id === me ? `We are at war with ${[...side].map((id) => g.nations[id].short).join(', ')}. Assign our armies to the front and give the order to attack.`
              : `${n.name} has declared war on us. Every army to the front.`,
        options: [{ label: 'To arms' }],
      });
    }
    // Armies already standing on the border take their places at once.
    this.mil.computeFronts();
    g.emit('war', { w, n, t });
    return w;
  }
  nameWar(w) {
    const g = this.g;
    const majorsA = [...w.att].filter((id) => g.nations[id].major).length;
    const majorsD = [...w.def].filter((id) => g.nations[id].major).length;
    if (w.civil) return;
    if (majorsA >= 1 && majorsD >= 2 && !g.wars.some((x) => x !== w && x.name === 'The Second World War')) w.name = 'The Second World War';
  }
  join(w, n, side) {
    if (!n || !n.alive || w.att.has(n.id) || w.def.has(n.id)) return;
    (side === 'att' ? w.att : w.def).add(n.id);
    this.recomputeEnemies();
    this.nameWar(w);
    this.g.log(`${n.name} joins ${/^the /i.test(w.name) ? w.name : `the ${w.name}`}`, 'war', [n.id]);
  }
  // A nation leaves every war it is in (capitulation, annexation).
  leaveAll(n, why) {
    const g = this.g;
    let changed = false;
    for (const w of [...g.wars]) {
      if (!w.att.has(n.id) && !w.def.has(n.id)) continue;
      w.att.delete(n.id); w.def.delete(n.id);
      changed = true;
      if (!w.att.size || !w.def.size) { this.endWar(w); continue; }
      // A new leader for a side that lost its own.
      const strongest = (set) => [...set].sort((a, b) => this.g.nations[b].divCount - this.g.nations[a].divCount)[0];
      if (w.leadA === n.id) w.leadA = strongest(w.att);
      if (w.leadD === n.id) w.leadD = strongest(w.def);
    }
    if (changed) this.recomputeEnemies();
  }
  endWar(w) {
    const g = this.g;
    const k = g.wars.indexOf(w);
    if (k >= 0) g.wars.splice(k, 1);
    const winners = w.att.size ? w.att : w.def;
    g.log(`The ${w.name} ends`, 'war', [...winners]);
    // Land still occupied in a finished war returns to its owner.
    this.recomputeEnemies();
    for (const t of g.tiles) {
      const s = g.states[t.state];
      const c = t.controller ?? s.controller;
      if (c !== s.owner && !g.nations[c]?.enemies.has(s.owner)) g.setTileController(t, s.owner);
    }
    g.econDirty = true;
  }

  // ---- surrender -------------------------------------------------------------------------------
  surrenderOf(n) {
    const g = this.g;
    let total = 0, lost = 0;
    for (const s of g.states) {
      if (s.owner !== n.id || !s.cores.includes(n.id)) continue;
      const cells = s.cells.length || 1;
      for (const id of s.tiles) {
        const t = g.tiles[id];
        const w = (t.vp || 0) + (t.cells.length / cells) * 2;
        total += w;
        const c = t.controller ?? s.controller;
        if (c !== n.id && n.enemies.has(c)) lost += w;
      }
    }
    if (total <= 0) {
      // No core land of its own (a colony government): count everything it owns.
      for (const s of g.states) if (s.owner === n.id) for (const id of s.tiles) { const t = g.tiles[id]; total += t.cells.length; const c = t.controller ?? s.controller; if (c !== n.id && n.enemies.has(c)) lost += t.cells.length; }
    }
    return total > 0 ? lost / total : 1;
  }
  threshold(n) {
    // Big countries can trade space for time.
    let cores = 0;
    for (const s of this.mil.ownerStates.get(n.id) || this.g.states.filter((x) => x.owner === n.id)) if (s.cores.includes(n.id)) cores++;
    const base = (n.major ? 0.8 : 0.72) + Math.min(0.12, cores / 200) + (SURRENDER_BONUS[n.tag] || 0);
    return Math.max(0.5, Math.min(0.95, base + (n.stability - 0.5) * 0.25));
  }
  checkSurrender(n) {
    if (!n.alive || !n.enemies.size) return;
    n.surrender = this.surrenderOf(n);
    const civil = this.g.wars.some((w) => w.civil && (w.att.has(n.id) || w.def.has(n.id)));
    if (n.surrender >= (civil ? 0.9 : this.threshold(n))) this.capitulate(n);
  }

  capitulate(t) {
    const g = this.g;
    if (t.capitulating) return;
    t.capitulating = true;
    const winners = [...t.enemies].map((id) => g.nations[id]).filter((n) => n.alive);
    const civil = g.wars.find((w) => w.civil && (w.att.has(t.id) || w.def.has(t.id)));
    g.log(`${t.name} capitulates`, 'war', [t.id]);
    // Its divisions lay down their arms, and it is out of these wars for good.
    for (const d of [...this.mil.divs.values()]) if (d.n === t.id) this.mil.removeDivision(d, true);
    t.training = [];
    for (const w of g.wars) if (w.att.has(t.id) || w.def.has(t.id)) (w.out || (w.out = new Set())).add(t.id);
    if (civil) {
      const victor = g.nations[civil.att.has(t.id) ? civil.leadD : civil.leadA];
      this.leaveAll(t);
      if (victor?.alive) g.annex(victor, t, 'annex');
      this.after(t, winners, 'civil');
      return;
    }
    // The peace conference.
    const occupied = new Map();   // winner id -> [states]
    for (const s of g.states) {
      if (s.owner !== t.id) continue;
      const cnt = new Map();
      for (const id of s.tiles) { const tl = g.tiles[id]; const c = tl.controller ?? s.controller; if (c !== t.id && t.enemies.has(c)) cnt.set(c, (cnt.get(c) || 0) + tl.cells.length); }
      let best = -1, bc = 0;
      for (const [c, v] of cnt) if (v > bc) { bc = v; best = c; }
      if (best >= 0 && bc * 2 >= s.cells.length * 0.5) { if (!occupied.has(best)) occupied.set(best, []); occupied.get(best).push(s); }
    }
    const me = g.player;
    const decide = (playerChoice) => {
      const taken = new Map();
      for (const [wid, states] of occupied) {
        const w = g.nations[wid];
        if (!w.alive) continue;
        const choice = wid === me ? playerChoice : this.aiChoice(w, t, states);
        // A lone victor holding most of a small country takes all of it.
        const all = choice === 'annex' && occupied.size === 1 && !t.major && states.length * 2 >= g.states.filter((s) => s.owner === t.id).length;
        if (all) for (const s of g.states) if (s.owner === t.id && !states.includes(s)) states.push(s);
        // Free the peoples whose lands we hold as our subjects; claims and cores are ours.
        let freed = new Set();
        if (choice === 'liberate') {
          for (const { t: f, states: list } of this.freeable(t, w, states)) { if (this.release(f, list, { from: t, overlord: w })) for (const s of list) freed.add(s.id); }
        }
        const take = states.filter((s) => {
          if (freed.has(s.id)) return false;
          if (choice === 'annex' || choice === 'puppetAnnex') return true;
          if (choice === 'release') return false;
          return w.claims.has(s.id) || s.cores.includes(w.id);
        });
        for (const s of take) g.transferState(s, wid, { quiet: true });
        taken.set(wid, { n: take.length, choice });
      }
      this.leaveAll(t);
      // The victors' war goals are spent; a truce keeps them from starting over at once.
      for (const w of winners) { w.wargoals.delete(t.id); g.pacts.push({ a: w.id, b: t.id, until: g.hours + 24 * 365 * 2 }); }
      // Whatever is left returns to t; the strongest winner may make it a subject or change its regime.
      if (t.alive && t.cells > 0) {
        for (const s of g.states) if (s.owner === t.id) for (const id of s.tiles) g.setTileController(g.tiles[id], t.id);
        let lead = null, ln = 0;
        for (const [wid, r] of taken) if (r.n > ln || (r.choice === 'puppet' && wid === me)) { ln = Math.max(ln, r.n); lead = { w: g.nations[wid], ...r }; }
        // Only a great power or a faction leader takes a defeated country under its wing, and a
        // subject whose overlord fights on stays with it.
        const overlord = t.subjectOf >= 0 ? g.nations[t.subjectOf] : null;
        if (lead && overlord?.alive && overlord.enemies.size) lead = null;
        if (lead && lead.choice !== 'puppet' && !lead.w.major && g.factionOf?.(lead.w)?.leader !== lead.w.id) lead = null;
        if (lead) {
          const w = lead.w;
          if (lead.choice === 'puppet' || (lead.choice !== 'release' && w.ideology !== 'democratic' && lead.w.id !== me)) {
            g.leaveFaction?.(t);
            t.subjectOf = w.id;
            if (w.ideology !== t.ideology) g.setIdeology(t, w.ideology, 'shift');
            const f = g.factionOf?.(w);
            if (f) g.joinFaction(t, f);
            g.log(`${t.name} becomes a subject of ${w.name}`, 'diplomacy', [w.id, t.id]);
          } else if (w.ideology === 'democratic' && t.ideology !== 'democratic') {
            g.leaveFaction?.(t);
            g.setIdeology(t, 'democratic', 'shift');
          }
        }
        t.wargoals.clear();
      }
      g.economy.recount();
      this.after(t, winners, 'conference', taken);
    };
    if (me >= 0 && occupied.has(me)) {
      const states = occupied.get(me);
      const claims = states.filter((s) => g.nations[me].claims.has(s.id) || s.cores.includes(me));
      const free = this.freeable(t, g.nations[me], states);
      g.emit('popup', {
        title: `Peace conference: ${t.name}`, icon: 'diplomacy',
        text: `${t.name} has capitulated. Our armies hold ${states.length} of its states${states.length <= 6 ? ` (${states.map((s) => s.name).join(', ')})` : ''}. ${claims.length} of them are our claims or cores.`,
        options: [
          { label: 'Annex all we hold', sub: `${states.length} states join our nation`, fn: () => decide('annex') },
          { label: `Puppet ${t.short}`, sub: 'Take our claims and cores; they follow us', fn: () => decide('puppet') },
          ...(free.length ? [{ label: 'Liberate nations', sub: `${free.slice(0, 4).map((x) => x.t.short).join(', ')}${free.length > 4 ? ` and ${free.length - 4} more` : ''} as our subjects`, fn: () => decide('liberate') }] : []),
          { label: 'Claims and cores only', sub: `${claims.length} states`, fn: () => decide('claims') },
          { label: 'Release them', sub: 'No gains', fn: () => decide('release') },
        ],
      });
    } else decide(null);
  }
  // Countries that could be freed from t's states held by w: { t, states } (never t's capital).
  freeable(t, w, states) {
    const g = this.g, out = new Map();
    for (const s of states) {
      if (s.id === t.capitalState) continue;
      const c = s.cores.find((id) => id !== t.id && id !== w.id && !g.nations[id].alive);
      if (c === undefined) continue;
      if (!out.has(c)) out.set(c, []);
      out.get(c).push(s);
    }
    return [...out].map(([id, list]) => ({ t: g.nations[id], states: list }));
  }
  aiChoice(w, t, states) {
    // Only a great power or a faction leader sets up new countries.
    const free = (w.major || this.g.factionOf?.(w)?.leader === w.id) && this.freeable(t, w, states).length > 0;
    if (w.ideology === 'democratic') return free ? 'liberate' : t.ideology === 'democratic' ? 'claims' : 'puppet';
    if (w.ideology === 'neutrality') return 'claims';
    // Authoritarian winners take what they hold; big conquests are carved into subjects instead.
    if (states.length > 10 && t.major) return free ? 'liberate' : 'puppet';
    return 'annex';
  }
  after(t, winners, how, taken) {
    const g = this.g;
    t.capitulating = false;
    t.surrender = 0;
    if (t.id === g.player && t.alive) {
      g.emit('popup', { title: 'We have capitulated', icon: 'flag', text: `The government has signed an armistice. ${taken ? [...taken].filter(([, r]) => r.n).map(([id, r]) => `${g.nations[id].short} takes ${r.n} state${r.n === 1 ? '' : 's'}`).join(', ') || 'No land was taken.' : ''}`, options: [{ label: 'Continue' }] });
    }
    g.emit('capitulated', { t, winners, how });
  }

  // ---- daily ---------------------------------------------------------------------------------
  daily() {
    const g = this.g;
    const t = dateOf(g.hours);
    // Allies called to arms after the war began (new faction members, subjects).
    for (const w of g.wars) {
      for (const side of ['att', 'def']) {
        const set = w[side];
        const lead = g.nations[side === 'att' ? w.leadA : w.leadD];
        if (!lead?.alive || !set.has(lead.id)) continue;
        const f = g.factionOf?.(lead);
        const add = [];
        if (f && (side === 'def' || f.leader === lead.id)) for (const id of f.members) if (!set.has(id)) add.push(id);
        for (const s of g.nations) if (s.alive && set.has(s.subjectOf) && !set.has(s.id)) add.push(s.id);
        for (const id of add) {
          if (w.out?.has(id)) continue;
          const other = side === 'att' ? w.def : w.att;
          if (!other.has(id) && g.nations[id].alive) this.join(w, g.nations[id], side);
        }
      }
    }
    for (const n of g.nations) if (n.alive && n.enemies.size) this.checkSurrender(n);
    // Wars no army can reach end in a stalemate peace after a year and a half.
    for (const w of [...g.wars]) {
      if (w.civil) continue;
      let contact = false;
      for (const a of w.att) { const m = this.mil.fronts.get(a); if (m) for (const e of m.keys()) if (w.def.has(e)) { contact = true; break; } if (contact) break; }
      w.quietDays = contact ? 0 : (w.quietDays || 0) + 1;
      if (w.quietDays > 540) { g.log(`The ${w.name} ends in a stalemate`, 'war', [...w.att, ...w.def]); for (const id of [...w.att]) w.att.delete(id); this.endWar(w); }
    }
    // Justifications.
    for (const n of g.nations) {
      if (!n.justify) continue;
      n.justify.days--;
      const tg = g.nations[n.justify.target];
      if (!tg?.alive) { n.justify = null; continue; }
      if (n.justify.days <= 0) {
        n.wargoals.add(tg.id);
        g.tension = Math.min(1, g.tension + 0.03);
        g.log(`${n.name} justifies a war goal against ${tg.name}`, 'diplomacy', [n.id, tg.id]);
        if (n.id === g.player) g.emit('popup', { title: 'War goal justified', icon: 'war', text: `We can now declare war on ${tg.name}.`, options: [{ label: 'Good' }] });
        n.justify = null;
      }
    }
    if (!g.wars.some((w) => [...w.att, ...w.def].some((id) => g.nations[id].major))) g.tension = Math.max(0, g.tension - 0.0003);
    g.pacts = g.pacts.filter((p) => p.until > g.hours);
    this.aiDeclare();
    this.occupation();
    if (g.day % 7 === 3) this.uprisings();
    // Volunteers go home when their war is over.
    for (const d of [...this.mil.divs.values()]) {
      if (d.vol === undefined || d.vol < 0) continue;
      const host = g.nations[d.n], from = g.nations[d.vol];
      if (host.alive && host.enemies.size) continue;
      if (!from.alive) { d.vol = -1; continue; }
      host.divCount--; from.divCount++;
      d.n = from.id; d.tpl = from.templates[0].id; d.vol = -1; d.army = null; d.goal = -1;
      const home = this.mil.homeTile(from);
      if (home >= 0) this.mil.placeDivision(d, home);
    }
    if (t.d === 15) this.aiLendLease();
    this.runEvents(t);
  }

  // Occupied land resists; garrisons keep it down.
  occupation() {
    const g = this.g, M = this.mil;
    for (const s of g.states) {
      const occ = s.controller !== s.owner && !s.cores.includes(s.controller);
      if (!occ) { if (s.resist) s.resist = Math.max(0, s.resist - 0.02); continue; }
      let garrison = 0;
      for (const id of s.tiles) for (const did of M.tileDivs[id]) if (M.divs.get(did)?.n === s.controller) garrison++;
      s.resist = Math.max(0, Math.min(0.9, (s.resist || 0) + 0.003 - garrison * 0.0015));
    }
  }
  // Great powers arm their friends at war.
  aiLendLease() {
    const g = this.g, M = this.mil;
    for (const n of g.nations) {
      if (!n.alive || !n.major || n.id === g.player) continue;
      const friends = g.nations.filter((t) => t.alive && t.id !== n.id && t.enemies.size && !n.enemies.has(t.id) && (M.allied(n.id, t.id) || t.ideology === n.ideology) && ![...t.enemies].some((e) => M.allied(n.id, e)));
      if (!friends.length) continue;
      const t = friends.sort((a, b) => b.divCount - a.divCount)[0];
      for (const o of this.lendLeaseOptions(n).slice(0, 2)) this.lendLease(n, t, o.type, Math.floor(o.amount / 2));
    }
  }

  // ---- released countries -----------------------------------------------------------------
  // The states `owner` could hand to `t`: owned and held by the owner, cores of t, never the
  // owner's capital. Empty when t already exists.
  releasableStates(owner, t) {
    if (!owner || !t || t.alive || t.id === owner.id) return [];
    return this.g.states.filter((s) => s.owner === owner.id && s.controller === owner.id && s.id !== owner.capitalState && s.cores.includes(t.id));
  }
  // Every country `owner` could release now, with its states.
  releasables(owner) {
    const g = this.g, out = new Map();
    for (const s of g.states) {
      if (s.owner !== owner.id || s.controller !== owner.id || s.id === owner.capitalState) continue;
      for (const c of s.cores) {
        if (c === owner.id || g.nations[c].alive) continue;
        if (!out.has(c)) out.set(c, []);
        out.get(c).push(s);
      }
    }
    return [...out].map(([id, states]) => ({ t: g.nations[id], states })).sort((a, b) => b.states.length - a.states.length);
  }
  releaseFrom(owner, t, opts = {}) {
    const states = this.releasableStates(owner, t);
    if (!states.length) return null;
    return this.release(t, states, { from: owner, overlord: opts.puppet ? owner : null, ...opts });
  }
  // Bring a country to life with the given states. opts: from (the country it leaves), overlord
  // (makes it a subject), ideology, leader, divisions, takeDivisions, civil, quiet.
  release(t, states, opts = {}) {
    const g = this.g, M = this.mil;
    if (!t || t.alive || !states.length) return null;
    const from = opts.from || g.nations[states[0].owner];
    // A country that existed before starts over: new government, no old focuses or stockpile.
    if (t.focus?.log.length || t.everAlive) {
      g.initNation(t);
      for (const [id, def] of Object.entries(g.focus.treeOf(t)?.spirits || {})) t.customSpirits[id] = def;
      for (const id of g.focus.treeOf(t)?.start || []) if (!t.spirits.includes(id)) t.spirits.push(id);
    }
    t.everAlive = true;
    for (const s of states) { g.transferState(s, t.id, { quiet: true }); if (!s.cores.includes(t.id)) s.cores.push(t.id); }
    if (from && opts.civil) for (const s of g.states) if (s.cores.includes(from.id) && !s.cores.includes(t.id)) s.cores.push(t.id);
    t.alive = t.cells > 0;
    if (!t.alive) return null;
    // It inherits the technology of the country it leaves.
    if (from) for (const id of from.techs) t.techs.add(id);
    if (opts.ideology && opts.ideology !== t.ideology) { t.ideology = opts.ideology; t.pop[opts.ideology] = Math.max(t.pop[opts.ideology] || 0, 55); const tot = Object.values(t.pop).reduce((a, b) => a + b, 0); for (const k in t.pop) t.pop[k] = (t.pop[k] * 100) / tot; }
    if (opts.leader) t.leader = opts.leader;
    const [lon, lat, cname] = t.def.capital;
    let best = null, bd = Infinity;
    for (const s of states) for (const id of s.tiles) { const tl = g.tiles[id]; const d = (tl.lon - lon) ** 2 + (tl.lat - lat) ** 2; if (d < bd) { bd = d; best = tl; } }
    if (best) { t.capital = best.anchor; t.capitalState = best.state; t.capitalName = cname; best.capital = t.id; best.vp = Math.max(best.vp, 10); g.states[best.state].vp = g.states[best.state].tiles.reduce((a, id) => a + g.tiles[id].vp, 0); }
    const inside = new Set(states.flatMap((s) => s.tiles));
    this.pickColor(t, inside);
    // Divisions of the old owner standing there join the new army (civil war) or go home.
    if (from) {
      const home = from.capital >= 0 ? g.scen.tileOf[from.capital] : -1;
      for (const d of [...M.divs.values()]) {
        if (d.n !== from.id || !inside.has(d.tile)) continue;
        if (opts.takeDivisions && g.rng() < (opts.share ?? 0.85)) {
          from.divCount--; t.divCount = (t.divCount || 0) + 1;
          if (d.army) { const a = from.armies.find((x) => x.id === d.army); if (a) a.divs = a.divs.filter((x) => x !== d.id); d.army = null; }
          d.n = t.id; d.tpl = t.templates[0].id; d.goal = -1; d.path = null; d.attack = -1;
        } else if (!opts.overlord && home >= 0) { d.path = null; d.goal = -1; d.attack = -1; M.placeDivision(d, home); }
      }
    }
    // A country with no industry at all gets a workshop in its capital, so it can build.
    if (!states.some((s) => s.civ > 0) && t.capitalState >= 0) { g.states[t.capitalState].civ += states.length >= 5 ? 2 : 1; g.econDirty = true; }
    const nd = opts.divisions ?? Math.min(10, Math.max(2, Math.round(states.length * 1.5)));
    const tiles = [...inside];
    for (let k = 0; k < nd && tiles.length; k++) M.createDivision(t, t.templates[0], tiles[k % tiles.length], { eq: 0.75, xp: 0.05 });
    t.stock = t.stock || {};
    if (opts.overlord) {
      t.subjectOf = opts.overlord.id;
      const f = g.factionOf?.(opts.overlord);
      if (f) g.joinFaction(t, f);
    }
    g.economy.recount();
    for (const x of [t, from]) if (x) g.refreshModifiers(x);
    M.allyCache.clear();
    g.labelsDirty += 200;
    if (!opts.quiet) g.log(opts.overlord ? `${t.name} is released as a subject of ${opts.overlord.name}` : `${t.name} is free${from ? ` of ${from.name}` : ''}`, 'diplomacy', [t.id, ...(from ? [from.id] : [])]);
    g.emit('released', { t, from, overlord: opts.overlord || null });
    g.emit('changed', { n: t, what: 'faction' });
    return t;
  }
  // A released country takes the hue of its own colour that stands out most from its neighbours.
  pickColor(t, inside) {
    const g = this.g, near = new Set();
    for (const id of inside) for (const j of g.tiles[id].adj || []) { const c = this.mil.ctrl(j); if (c !== t.id && c < g.nations.length) near.add(c); }
    if (!near.size) return;
    const others = [...near].map((id) => g.nations[id].color);
    const [r0, g0, b0] = t.def.color.map((v) => v / 255);
    const mx = Math.max(r0, g0, b0), mn = Math.min(r0, g0, b0), l = (mx + mn) / 2, d = mx - mn;
    const sat = d ? d / (1 - Math.abs(2 * l - 1)) : 0.45;
    let h = 0;
    if (d) h = mx === r0 ? ((g0 - b0) / d) % 6 : mx === g0 ? (b0 - r0) / d + 2 : (r0 - g0) / d + 4;
    h = (h * 60 + 360) % 360;
    const rgb = (hh) => {
      const k = (n) => (n + hh / 30) % 12, a = Math.max(0.36, sat) * Math.min(l, 1 - l);
      const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
      return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
    };
    let best = t.color, bd = -1;
    for (let k = 0; k < 12; k++) {
      const c = k === 0 ? t.def.color : rgb((h + k * 30) % 360);
      const dist = Math.min(...others.map((o) => (o[0] - c[0]) ** 2 + (o[1] - c[1]) ** 2 + (o[2] - c[2]) ** 2)) - k * 40;
      if (dist > bd) { bd = dist; best = c; }
    }
    t.color = best.slice();
  }
  // A subject throws off its overlord.
  breakFree(n) {
    const g = this.g;
    const o = n.subjectOf >= 0 ? g.nations[n.subjectOf] : null;
    n.subjectOf = -1;
    if (!o) return;
    const f = g.factionOf?.(o);
    if (f && n.faction === f.id && f.leader === o.id) g.leaveFaction?.(n);
    this.mil.allyCache.clear();
    g.log(`${n.name} declares full independence from ${o.name}`, 'diplomacy', [n.id, o.id]);
    g.emit('changed', { n, what: 'faction' });
  }
  // Occupied lands that resist long enough rise as their own country against the occupier.
  uprisings() {
    const g = this.g;
    if (g.year < 1938 || g.hours < (this.nextUprising || 0)) return;
    const cand = new Map();
    for (const s of g.states) {
      if (s.controller === s.owner || (s.resist || 0) < 0.6 || s.cores.includes(s.controller)) continue;
      // Peoples rise against fascist and communist occupiers, not against armies that drove them out.
      const occ = g.nations[s.controller];
      if (occ.ideology !== 'fascism' && occ.ideology !== 'communism') continue;
      for (const c of s.cores) {
        const t = g.nations[c];
        if (t.alive || c === s.owner) continue;
        const k = c * 4096 + s.controller;
        if (!cand.has(k)) cand.set(k, { t, by: g.nations[s.controller], states: [], r: 0 });
        const e = cand.get(k); e.states.push(s); e.r += s.resist;
      }
    }
    for (const e of cand.values()) {
      if (e.r / e.states.length < 0.72 || g.rng() > 0.12) continue;
      const states = e.states.filter((s) => s.id !== e.by.capitalState);
      if (!states.length || !this.release(e.t, states, { from: e.by, divisions: Math.min(12, states.length * 2), quiet: true })) continue;
      for (const s of states) s.resist = 0.2;
      g.log(`Uprising: ${e.t.name} rises against ${e.by.name}`, 'war', [e.t.id, e.by.id]);
      this.declare(e.t, e.by, { name: `${e.t.short} Uprising`, force: true });
      this.nextUprising = g.hours + 24 * 60;
      return;
    }
  }

  justifyCost(n, t) { return 50 + (t.major ? 25 : 0); }
  canJustify(n, t) {
    const g = this.g;
    if (!t?.alive || t.id === n.id) return { ok: false, why: 'Not a valid target' };
    if (n.wargoals.has(t.id)) return { ok: false, why: 'We already have a war goal' };
    if (n.justify) return { ok: false, why: 'Already justifying a war goal' };
    if (this.mil.allied(n.id, t.id)) return { ok: false, why: 'They are our ally' };
    if (n.ideology === 'democratic' && g.tension < 0.5) return { ok: false, why: 'Democracies need 50% world tension' };
    if (n.pp < this.justifyCost(n, t)) return { ok: false, why: `Needs ${this.justifyCost(n, t)} political power` };
    return { ok: true };
  }
  justify(n, t) {
    if (!this.canJustify(n, t).ok) return false;
    n.pp -= this.justifyCost(n, t);
    n.justify = { target: t.id, days: t.major ? 60 : 45 };
    this.g.tension = Math.min(1, this.g.tension + 0.01);
    return true;
  }
  guarantee(n, t) {
    if (this.g.guarantees.some((x) => x.by === n.id && x.to === t.id)) return false;
    this.g.guarantees.push({ by: n.id, to: t.id });
    this.g.log(`${n.name} guarantees the independence of ${t.name}`, 'diplomacy', [n.id, t.id]);
    return true;
  }

  // ---- military access, lend-lease, volunteers ----------------------------------------------------
  accessWouldAccept(n, t) {
    const M = this.mil;
    if (M.allied(n.id, t.id) || t.subjectOf === n.id) return true;
    if (t.enemies.size) return false;
    for (const e of n.enemies) if (M.allied(t.id, e)) return false;
    return t.ideology === n.ideology && t.ideology !== 'neutrality';
  }
  requestAccess(n, t) {
    const g = this.g;
    if (g.hasAccess(n.id, t.id)) return { ok: false, why: 'We already have military access' };
    if (n.enemies.has(t.id)) return { ok: false, why: 'We are at war' };
    if (t.id === g.player) {
      g.emit('popup', { title: `${n.name} asks for military access`, icon: 'army', text: `${n.leader} asks for the right to move troops through ${t.name}.`, options: [{ label: 'Grant access', fn: () => { g.access.add(n.id + ':' + t.id); } }, { label: 'Refuse' }] });
      return { ok: true, pending: true };
    }
    if (!this.accessWouldAccept(n, t)) return { ok: false, why: `${t.short} refuses` };
    g.access.add(n.id + ':' + t.id);
    g.log(`${t.name} grants military access to ${n.name}`, 'diplomacy', [n.id, t.id]);
    return { ok: true };
  }
  lendLeaseOptions(n) {
    const E = this.g.economy;
    const out = [];
    for (const [type, chunk] of [['inf', 500], ['art', 24], ['sup', 40], ['at', 24], ['lt', 20], ['mt', 15], ['ftr', 25], ['tac', 15], ['mot', 60]]) {
      const have = E.stockOf(n, type);
      if (have >= chunk) out.push({ type, amount: Math.min(have, chunk * Math.max(1, Math.floor(have / (chunk * 4)))) });
    }
    return out;
  }
  lendLease(n, t, type, amount) {
    const g = this.g, E = g.economy;
    if (!t.alive || t.id === n.id || n.enemies.has(t.id)) return 0;
    const got = E.takeStock(n, type, amount);
    if (!got) return 0;
    const v = E.bestVersion(n, type) || type + '1';
    t.stock[v] = (t.stock[v] || 0) + got;
    t.lendLeaseIn = (t.lendLeaseIn || 0) + got;
    if (t.id === g.player) g.emit('toast', `${n.short} sends us ${got} ${type === 'inf' ? 'rifles' : type}`);
    return got;
  }
  canVolunteer(n, t) {
    if (!t.alive || t.id === n.id) return { ok: false, why: 'Not a valid target' };
    if (!t.enemies.size) return { ok: false, why: `${t.short} is not at war` };
    for (const e of t.enemies) if (n.enemies.has(e) || this.mil.allied(n.id, e)) return { ok: false, why: 'We are already part of this war' };
    if (n.enemies.size) return { ok: false, why: 'We need our troops at home' };
    const sent = [...this.mil.divs.values()].filter((d) => d.vol === n.id).length;
    if (sent >= Math.max(2, Math.floor(n.divCount * 0.1))) return { ok: false, why: 'We have sent all the volunteers we can' };
    return { ok: true };
  }
  sendVolunteers(n, t, count = 2) {
    if (!this.canVolunteer(n, t).ok) return 0;
    const M = this.mil;
    const home = M.homeTile(t);
    if (home < 0) return 0;
    const pick = M.divsOf(n).filter((d) => d.attack < 0 && !d.invading && !M.battles.has(d.tile)).sort((a, b) => b.str * b.eq - a.str * a.eq).slice(0, count);
    for (const d of pick) {
      if (d.army) { const a = n.armies.find((x) => x.id === d.army); if (a) a.divs = a.divs.filter((x) => x !== d.id); d.army = null; }
      n.divCount--; t.divCount++;
      d.vol = n.id; d.n = t.id; d.tpl = t.templates[0].id; d.manual = false; d.goal = -1; d.path = null;
      M.placeDivision(d, home);
      d.name = `${n.short} Volunteers (${d.name})`;
    }
    if (pick.length) this.g.log(`${n.name} sends volunteers to ${t.name}`, 'diplomacy', [n.id, t.id]);
    return pick.length;
  }

  // Military strength of a side: its divisions' fighting power.
  power(n) {
    let p = 0;
    for (const d of this.mil.divs.values()) {
      if (d.n !== n.id) continue;
      const st = this.mil.divStats(d);
      p += (st.soft + st.hard + st.def * 0.3) * d.str * d.eq;
    }
    return p + n.mil * 15;
  }
  sidePower(n, t) {
    const g = this.g;
    let ours = this.power(n), theirs = this.power(t);
    // Allies far away arrive slowly: they count for part of their strength.
    const ft = g.factionOf?.(t);
    if (ft) for (const id of ft.members) if (id !== t.id) theirs += this.power(g.nations[id]) * 0.35;
    for (const gu of this.guarantorsOf(t)) theirs += this.power(gu) * 0.3;
    if (t.subjectOf >= 0 && g.nations[t.subjectOf]?.alive) theirs += this.power(g.nations[t.subjectOf]) * 0.8;
    const fn = g.factionOf?.(n);
    if (fn && fn.leader === n.id) for (const id of fn.members) if (id !== n.id) ours += this.power(g.nations[id]) * 0.35;
    for (const e of n.enemies) theirs += this.power(g.nations[e]) * 0.5;
    return { ours, theirs };
  }
  landContact(n, t) {
    const g = this.g, mil = this.mil;
    const side = (id) => id === n.id || mil.allied(n.id, id);
    for (const tl of g.tiles) {
      const c = mil.ctrl(tl.id);
      if (c !== t.id) continue;
      for (const nb of tl.adj) if (side(mil.ctrl(nb))) return true;
    }
    return false;
  }
  aiDeclare() {
    const g = this.g;
    const day = (g.hours / 24) | 0;
    for (const n of g.nations) {
      if (!n.alive || n.id === g.player || !n.wargoals.size || n.subjectOf >= 0) continue;
      if ((day + n.id) % 4) continue;
      const gate = n.ideology === 'democratic' ? 0.85 : n.ideology === 'neutrality' ? 0.5 : n.ideology === 'communism' ? 0.3 : 0;
      if (g.tension < gate) continue;
      const year = dateOf(g.hours).y;
      for (const tid of n.wargoals) {
        const t = g.nations[tid];
        if (!this.canDeclare(n, t).ok) continue;
        if (n.enemies.size && !n.major) continue;
        // Wars on great powers (or their subjects) are for great powers, and not before 1939; events
        // start the rest.
        const big = t.major || (t.subjectOf >= 0 && g.nations[t.subjectOf]?.major);
        if (big && (!n.major || year < 1939)) continue;
        if (!this.landContact(n, t)) continue;
        const { ours, theirs } = this.sidePower(n, t);
        const need = n.enemies.size ? 2 : n.major && n.ideology === 'fascism' ? 1 : 1.25;
        if (ours < theirs * need) continue;
        if (g.rng() > 0.3) continue;
        this.declare(n, t);
        break;
      }
    }
  }

  // ---- historical events -------------------------------------------------------------------------
  runEvents(t) {
    const g = this.g;
    const api = this.api();
    for (const p of [...this.pending]) if (p.at <= g.hours) { this.pending.splice(this.pending.indexOf(p), 1); p.fn(api); }
    for (const ev of EVENTS) {
      if (this.fired.has(ev.id)) continue;
      if (ev.date) {
        const [y, m, d] = ev.date;
        if (t.y < y || (t.y === y && (t.m + 1 < m || (t.m + 1 === m && t.d < d)))) continue;
      }
      if (ev.until) { const [y, m] = ev.until; if (t.y > y || (t.y === y && t.m + 1 > m)) { this.fired.add(ev.id); continue; } }
      let ok = false;
      try { ok = ev.check(api); } catch (e) { console.error(e); ok = false; }
      if (!ok) continue;
      this.fired.add(ev.id);
      this.fire(ev, api);
    }
  }
  fire(ev, api) {
    const g = this.g;
    const actor = ev.who ? g.byTag[ev.who(api)] || null : null;
    const opts = ev.options || [{ label: 'OK', fx: () => {} }];
    if (actor && actor.id === g.player && opts.length > 1) {
      g.emit('popup', { title: ev.title, icon: ev.icon || 'info', text: ev.text(api), options: opts.map((o) => ({ label: o.label, sub: o.sub, fn: () => o.fx(api) })) });
      return;
    }
    // AI (or no choice): the first option, which is the historical one.
    opts[0].fx(api);
    if (ev.news !== false) {
      const involved = ev.involves ? ev.involves(api).map((x) => g.byTag[x]?.id).filter((x) => x !== undefined) : [];
      if (involved.includes(g.player) || ev.global) g.emit('popup', { title: ev.title, icon: ev.icon || 'info', text: ev.text(api), options: [{ label: 'Noted' }], pause: true });
      g.log(ev.title, 'event', involved);
    }
  }
  // The event language: small helpers events call.
  api() {
    const g = this.g, self = this, mil = this.mil;
    const N = (tag) => g.byTag[tag];
    return {
      g, N,
      alive: (tag) => !!N(tag)?.alive,
      ideology: (tag) => N(tag)?.ideology,
      atWar: (a, b) => !!(N(a)?.alive && N(b)?.alive && N(a).enemies.has(N(b).id)),
      atWarAny: (a) => !!N(a)?.enemies.size,
      inFaction: (a, b) => { const x = N(a); if (!x) return false; const fa = g.factionOf?.(x); if (b === undefined) return !!fa; const y = N(b); return !!fa && !!y && fa === g.factionOf?.(y); },
      surrender: (tag) => N(tag)?.surrender || 0,
      hasFlag: (tag, f) => !!N(tag)?.flags.has(f),
      flag: (tag, f) => N(tag)?.flags.add(f),
      focusDone: (tag, id) => !!N(tag)?.focus.done.has(id),
      player: () => g.playerNation?.tag,
      wargoal: (a, b) => { if (N(a)?.alive && N(b)?.alive) N(a).wargoals.add(N(b).id); },
      declare: (a, b, name) => { const x = N(a), y = N(b); if (!x?.alive || !y?.alive || x.enemies.has(y.id)) return null; x.wargoals.add(y.id); g.pacts = g.pacts.filter((p) => !((p.a === x.id && p.b === y.id) || (p.a === y.id && p.b === x.id))); return self.declare(x, y, { force: true, name }); },
      joinWarOf: (a, b) => { const x = N(a), y = N(b); if (!x?.alive || !y?.alive) return; for (const w of g.wars) { if (w.att.has(y.id)) self.join(w, x, 'att'); else if (w.def.has(y.id)) self.join(w, x, 'def'); } },
      guarantee: (a, b) => { if (N(a)?.alive && N(b)?.alive) self.guarantee(N(a), N(b)); },
      pact: (a, b, years) => { if (N(a)?.alive && N(b)?.alive) g.pacts.push({ a: N(a).id, b: N(b).id, until: g.hours + years * 8760 }); },
      joinFaction: (a, b) => { const x = N(a), y = N(b); if (!x?.alive || !y?.alive) return; const f = g.factionOf?.(y); if (f && !g.factionOf?.(x)) g.joinFaction(x, f); },
      tension: (v) => { g.tension = Math.max(0, Math.min(1, g.tension + v)); },
      spirit: (tag, id, def) => { const n = N(tag); if (n?.alive) g.addSpirit(n, id, def); },
      volunteers: (a, b, c) => { const x = N(a), y = N(b); if (x?.alive && y?.alive && x.id !== g.player) self.sendVolunteers(x, y, c); },
      equipment: (tag, items) => { const n = N(tag); if (!n?.alive) return; for (const [type, c] of Object.entries(items)) { const v = g.economy.bestVersion(n, type) || type + '1'; n.stock[v] = (n.stock[v] || 0) + c; } },
      annex: (a, b) => { if (N(a)?.alive && N(b)?.alive) { self.leaveAll(N(b)); g.annex(N(a), N(b)); } },
      later: (days, fn) => self.pending.push({ at: g.hours + days * 24, fn }),
      statesOf: (tag) => g.states.filter((s) => s.owner === N(tag)?.id),
      lonlat: (s) => unproject(s.cx, s.cy),
      // Bring a dormant country to life with the given states (and the divisions standing there).
      release: (tag, from, opts = {}) => { const t = N(tag), f = N(from); if (!t || !f?.alive) return null; return self.releaseFrom(f, t, { puppet: !!opts.puppet, ...opts, overlord: opts.overlord ? N(opts.overlord) : (opts.puppet ? f : null) }); },
      canRelease: (tag, from) => { const t = N(tag), f = N(from); return !!(t && f?.alive && self.releasableStates(f, t).length); },
      activate: (tag, states, opts = {}) => {
        const n = N(tag);
        if (!n || n.alive) return null;
        const from = states[0] ? g.nations[states[0].owner] : null;
        for (const s of states) { g.transferState(s, n.id, { quiet: true }); if (!s.cores.includes(n.id)) s.cores.push(n.id); }
        // In a civil war both sides claim the whole country.
        if (from && opts.civil) for (const s of g.states) if (s.cores.includes(from.id) && !s.cores.includes(n.id)) s.cores.push(n.id);
        n.alive = n.cells > 0;
        if (!n.alive) return null;
        const [lon, lat, cname] = n.def.capital;
        let best = null, bd = Infinity;
        for (const s of states) for (const id of s.tiles) { const t = g.tiles[id]; const d = (t.lon - lon) ** 2 + (t.lat - lat) ** 2; if (d < bd) { bd = d; best = t; } }
        if (best) { n.capital = best.anchor; n.capitalState = best.state; n.capitalName = cname; best.capital = n.id; best.vp = Math.max(best.vp, 20); }
        if (from && opts.takeDivisions !== false) {
          for (const d of mil.divs.values()) {
            if (d.n !== from.id || mil.ctrl(d.tile) !== n.id || g.rng() > (opts.share ?? 0.85)) continue;
            from.divCount--; n.divCount++;
            if (d.army) { const a = from.armies.find((x) => x.id === d.army); if (a) a.divs = a.divs.filter((x) => x !== d.id); d.army = null; }
            d.n = n.id; d.tpl = n.templates[0].id; d.goal = -1; d.path = null; d.attack = -1;
          }
        }
        if (opts.divisions) {
          const tiles = states.flatMap((s) => s.tiles);
          for (let k = 0; k < opts.divisions; k++) mil.createDivision(n, n.templates[0], tiles[k % tiles.length], { eq: 0.8, xp: 0.1 });
        }
        n.stock = n.stock || {};
        g.economy.recount();
        for (const x of [n, from]) if (x) g.refreshModifiers(x);
        g.labelsDirty += 200;
        return n;
      },
      switchPlayer: (tag) => { const n = N(tag); if (n?.alive) { g.player = n.id; g.emit('playerSwitched', { n }); } },
    };
  }

  save() {
    const g = this.g;
    return {
      seq: this.seq, fired: [...this.fired],
      wars: g.wars.map((w) => ({ ...w, att: [...w.att], def: [...w.def], out: [...(w.out || [])] })),
      guarantees: g.guarantees, pacts: g.pacts, access: [...g.access],
      justify: g.nations.filter((n) => n.justify).map((n) => [n.id, n.justify]),
    };
  }
  load(o) {
    const g = this.g;
    this.seq = o.seq || 1;
    this.fired = new Set(o.fired || []);
    g.wars = (o.wars || []).map((w) => ({ ...w, att: new Set(w.att), def: new Set(w.def), out: new Set(w.out || []) }));
    g.guarantees = o.guarantees || [];
    g.pacts = o.pacts || [];
    g.access = new Set(o.access || []);
    for (const [id, j] of o.justify || []) g.nations[id].justify = j;
    this.recomputeEnemies();
  }
}
