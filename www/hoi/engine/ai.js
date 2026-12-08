// hoi/engine/ai.js
// The AI for every country the player does not control: national focus (historical paths first),
// research, construction, production lines, laws and advisors. Later steps add military planning,
// diplomacy and war.

import { TECHS } from '../data/tech.js';
import { LAW_GROUPS, ADVISORS, SPIRITS } from '../data/politics.js';
import { EQUIPMENT, VERSION } from '../data/equipment.js';
import { dateOf } from './game.js';

const RESEARCH_PRIORITY = {
  default: ['industry', 'electronics', 'infantry', 'artillery', 'land_doctrine', 'support', 'armor', 'air', 'air_doctrine', 'naval', 'naval_doctrine'],
  naval: ['industry', 'naval', 'electronics', 'air', 'naval_doctrine', 'infantry', 'artillery', 'land_doctrine', 'air_doctrine', 'support', 'armor'],
  land: ['industry', 'infantry', 'armor', 'artillery', 'land_doctrine', 'electronics', 'support', 'air', 'air_doctrine', 'naval', 'naval_doctrine'],
};
const NAVAL_POWERS = new Set(['ENG', 'USA', 'JAP', 'ITA', 'FRA', 'HOL', 'NOR', 'SWE', 'AST', 'CAN', 'NZL', 'ARG', 'BRA', 'CHL', 'SPR', 'POR', 'GRE', 'TUR']);
const DOCTRINE = { GER: 'ld_mw1', SOV: 'ld_db1', ENG: 'ld_gb1', FRA: 'ld_gb1', USA: 'ld_sf1', ITA: 'ld_gb1', JAP: 'ld_db1', CHI: 'ld_db1', PRC: 'ld_db1' };

export class AI {
  constructor(game) { this.g = game; this.k = 0; }

  daily() {
    const g = this.g;
    // Spread the work: every country thinks once every few days, a few countries a day.
    const list = g.nations;
    for (let c = 0; c < 14; c++) {
      const n = list[this.k++ % list.length];
      if (!n.alive || n.id === g.player) continue;
      this.think(n);
    }
    // Focus and research slots never sit idle for long.
    for (const n of list) {
      if (!n.alive || n.id === g.player) continue;
      if (!n.focus.current) this.pickFocus(n);
      if (n.researching.length < n.slots) this.pickResearch(n);
    }
  }

  think(n) {
    this.laws(n);
    this.advisors(n);
    this.construction(n);
    this.production(n);
  }

  // A focus that would turn the country onto another road: a new government, independence, an
  // alliance, a claim or war goal, or a spirit that pulls opinion toward another ideology.
  dramatic(tree, f) {
    const fx = f.fx || {};
    if (['ideology', 'independence', 'faction', 'invite', 'wargoal', 'release', 'puppet', 'annex', 'demand', 'claim', 'core', 'pop'].some((k) => fx[k])) return true;
    return [].concat(fx.spirit || []).some((id) => (tree.spirits?.[id] || SPIRITS[id])?.mod?.drift);
  }

  pickFocus(n, strict = true) {
    const F = this.g.focus;
    const tree = F.treeOf(n);
    if (!tree) return;
    let best = null, bw = -Infinity;
    for (const f of tree.focuses) {
      if (F.state(n, f) !== 'available') continue;
      const ai = f.ai ?? 1;
      const hist = this.g.historical !== false;
      // With "AI follows history" on, unlikely paths (weight below 0.5) stay closed; with it off,
      // each is open in about half the games, decided once per game and nation.
      if (ai < 0.5 && strict && rollOf(this.g.seed, n.tag, f.id) >= (hist ? 0 : 0.5)) continue;
      // When only unlikely focuses are left, a historical AI still takes the harmless ones but never
      // one that changes its road.
      if (ai < 0.5 && !strict && hist && this.dramatic(tree, f)) continue;
      // Wait for a more historical alternative that only waits on its conditions.
      if (hist && f.xor && f.xor.some((x) => { const alt = tree.byId?.[x] || tree.focuses.find((q) => q.id === x); return alt && (alt.ai ?? 1) > ai && F.state(n, alt) === 'unavailable'; })) continue;
      // Historical paths carry weights; otherwise top-to-bottom, left-to-right. Free AI weighs
      // every path nearly the same.
      const w = (hist ? ai * 100 : Math.sqrt(ai) * 40 + this.g.rng() * 40) - f.y * 2 - f.x * 0.1 + this.g.rng() * 3;
      if (w > bw) { bw = w; best = f; }
    }
    if (best) F.start(n, best.id);
    // Nothing historical left: the AI takes what remains (only the harmless part of it when it
    // follows history) rather than idle.
    else if (strict) this.pickFocus(n, false);
  }

  pickResearch(n) {
    const R = this.g.research;
    const order = RESEARCH_PRIORITY[NAVAL_POWERS.has(n.tag) && n.major ? 'naval' : n.major ? 'land' : 'default'];
    const year = dateOf(this.g.hours).y;
    const doctrine = DOCTRINE[n.tag];
    let best = null, bs = -Infinity;
    for (const t of TECHS) {
      if (R.state(n, t) !== 'available') continue;
      let s = 50 - order.indexOf(t.cat) * 3 - Math.max(0, t.year - year) * 25 - (t.year - 1936) * 0.5;
      if (t.cat.endsWith('doctrine') && t.xor && doctrine && t.id !== doctrine && t.req.length === 0) s -= 30;
      if (doctrine && t.id === doctrine) s += 10;
      if (R.bonusFor(n, t)) s += 15;
      if (!n.major && (t.cat === 'naval' || t.cat === 'naval_doctrine') && !NAVAL_POWERS.has(n.tag)) s -= 40;
      if (s > bs) { bs = s; best = t; }
    }
    if (best) R.start(n, best.id);
  }

  laws(n) {
    const g = this.g;
    const tense = g.tension > 0.3 || n.enemies.size > 0 || (n.major && n.ideology !== 'democratic');
    const want = {
      economy: n.enemies.size ? ['totalmob', 'wareco', 'partial'] : tense ? ['wareco', 'partial', 'earlymob'] : ['partial', 'earlymob'],
      conscription: n.enemies.size ? ['service', 'extensive', 'limited'] : tense ? ['extensive', 'limited'] : ['limited', 'volunteer'],
      trade: n.ideology === 'communism' ? ['closed'] : ['exportfocus', 'limitedexp'],
    };
    for (const grp of LAW_GROUPS) {
      const list = want[grp.id];
      for (const id of list) {
        if (n.laws[grp.id] === id) break;
        const ok = g.lawAllowed(n, grp.id, id);
        if (ok.ok && n.pp >= g.lawCost(n, grp.id, id) + 40) { g.setLaw(n, grp.id, id); return; }
      }
    }
  }

  advisors(n) {
    if (n.pp < 220) return;
    const g = this.g;
    const prefs = ['silent_workhorse', 'war_industrialist', 'economist', 'scientist', `party_${n.ideology === 'communism' ? 'com' : n.ideology === 'fascism' ? 'fas' : n.ideology === 'democratic' ? 'dem' : 'neu'}`,
      'theorist_army', 'army_offense', 'design_industry', 'design_materiel'];
    for (const id of prefs) { if (g.hireAdvisor(n, id)) return; }
  }

  construction(n) {
    const g = this.g, E = g.economy;
    if (n.queue.length >= Math.max(2, Math.ceil(n.availCiv / 15) + 1)) return;
    const y = dateOf(g.hours).y;
    const war = n.enemies.size > 0 || g.tension > 0.6;
    let kind;
    if (n.res.oil < 2 && n.refineries < 2 && E.hasUnlock(n, 'refinery') && n.civ > 20) kind = 'refinery';
    else if (!war && (y < 1938 || n.civ < 12) && n.civ < (n.mil + 4) * 2) kind = 'civ';
    else if (NAVAL_POWERS.has(n.tag) && n.dock < Math.max(2, n.mil * 0.35)) kind = 'dock';
    else kind = 'mil';
    const opts = g.states.filter((s) => E.canBuild(n, kind, s));
    if (!opts.length) {
      const infra = g.states.filter((s) => E.canBuild(n, 'infra', s) && s.cores.includes(n.id)).sort((a, b) => (a.infra - b.infra) || (b.pop - a.pop));
      if (infra.length) E.queueBuild(n, 'infra', infra[0].id);
      return;
    }
    opts.sort((a, b) => (b.infra + b.pop * 2 + (b.cores.includes(n.id) ? 5 : 0)) - (a.infra + a.pop * 2 + (a.cores.includes(n.id) ? 5 : 0)));
    E.queueBuild(n, kind, opts[0].id);
  }

  production(n) {
    const g = this.g, E = g.economy;
    // Target shares of military factories by equipment type.
    const plan = n.mil >= 6
      ? [['inf', 0.3], ['art', 0.14], ['sup', 0.06], ['at', 0.06], ['aa', 0.04], ['lt', 0.08], ['mt', 0.1], ['ftr', 0.14], ['cas', 0.05], ['tac', 0.03]]
      : [['inf', 0.55], ['art', 0.2], ['sup', 0.1], ['ftr', 0.15]];
    const dockPlan = [['convoy', 0.25], ['dd', 0.3], ['ss', 0.2], ['cl', 0.15], ['ca', 0.1]];
    this.balance(n, 'mil', n.mil, plan);
    if (n.dock > 0) this.balance(n, 'dock', n.dock, dockPlan);
  }
  balance(n, yard, total, plan) {
    const E = this.g.economy;
    const usable = plan.filter(([t]) => E.bestVersion(n, t));
    const sum = usable.reduce((a, [, w]) => a + w, 0) || 1;
    for (const [type, w] of usable) {
      const want = Math.max(type === 'inf' ? 1 : 0, Math.floor((total * w) / sum));
      const best = E.bestVersion(n, type);
      let line = n.lines.find((l) => EQUIPMENT[type].versions.some((v) => v.id === l.ver));
      if (!line && want > 0) line = E.addLine(n, best, 0);
      if (!line) continue;
      if (line.ver !== best) E.switchLine(n, line.id, best);
      if (line.fac !== want) E.setFactories(n, line.id, want);
    }
    // Any factories left go to infantry equipment (or the first line).
    const free = E.freeFactories(n, yard);
    if (free > 0) {
      const l = n.lines.find((x) => x.ver.startsWith(yard === 'dock' ? 'convoy' : 'inf')) || n.lines.find((x) => VERSION[x.ver].yard === yard);
      if (l) E.setFactories(n, l.id, l.fac + free);
    }
  }
}

// A stable number in [0, 1) for one focus of one nation in one game.
function rollOf(seed, tag, id) {
  let h = (seed ^ 0x9e3779b9) >>> 0;
  const str = tag + ':' + id;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 0x01000193) >>> 0;
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d) >>> 0; h ^= h >>> 12;
  return (h >>> 0) / 4294967296;
}
