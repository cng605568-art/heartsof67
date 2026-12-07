// hoi/engine/research.js
// Research slots work on one technology each. A technology takes its base days, more when
// researched ahead of its historical year (+100% per year) and less when behind it, sped up by
// research speed modifiers, category modifiers (designers) and one-off research bonuses from focuses.

import { TECHS, TECH, TECH_CATS } from '../data/tech.js';
import { dateOf } from './game.js';

const CAT_MOD = {
  infantry: 'infantryResearch', support: 'infantryResearch', armor: 'armorResearch', artillery: 'infantryResearch',
  naval: 'navalResearch', air: 'airResearch', industry: 'industryResearch', electronics: 'electronicsResearch',
  land_doctrine: 'landDoctrine', naval_doctrine: 'navalDoctrine', air_doctrine: 'airDoctrine',
};

export class Research {
  constructor(game) { this.g = game; }
  tech(id) { return TECH[id]; }
  list(cat) { return TECHS.filter((t) => t.cat === cat); }
  cats() { return TECH_CATS; }

  state(n, t) {
    if (n.techs.has(t.id)) return 'done';
    if (n.researching.some((r) => r.tech === t.id)) return 'active';
    if (t.xor && t.xor.some((x) => n.techs.has(x) || n.researching.some((r) => r.tech === x))) return 'blocked';
    if (t.req.some((r) => !n.techs.has(r))) return 'locked';
    return 'available';
  }
  cost(n, t) {
    const y = dateOf(this.g.hours).y;
    const ahead = t.year - y;
    const k = ahead > 0 ? 1 + ahead : Math.max(0.5, 1 + ahead * 0.1);
    return t.days * k;
  }
  speed(n, t) {
    const g = this.g;
    let s = 1 + g.modOf(n, 'research') + g.modOf(n, CAT_MOD[t.cat]);
    const b = this.bonusFor(n, t);
    if (b) s += b.pct;
    return Math.max(0.2, s);
  }
  bonusFor(n, t) {
    let best = null;
    for (const b of n.bonuses) if (b.cats.includes(t.cat) && (!best || b.pct > best.pct)) best = b;
    return best;
  }
  daysLeft(n, r) {
    const t = TECH[r.tech];
    return Math.ceil((this.cost(n, t) - r.prog) / this.speed(n, t));
  }
  start(n, id, slot = -1) {
    const t = TECH[id];
    if (!t || this.state(n, t) !== 'available') return false;
    if (slot >= 0 && slot < n.slots && n.researching[slot]) n.researching[slot] = { tech: id, prog: 0 };
    else if (n.researching.length < n.slots) n.researching.push({ tech: id, prog: 0 });
    else return false;
    const b = this.bonusFor(n, t);
    if (b) { n.researching.find((r) => r.tech === id).bonus = b; }
    this.g.emit('changed', { n, what: 'research' });
    return true;
  }
  cancel(n, id) {
    const k = n.researching.findIndex((r) => r.tech === id);
    if (k >= 0) n.researching.splice(k, 1);
    this.g.emit('changed', { n, what: 'research' });
  }
  daily() {
    const g = this.g;
    for (const n of g.nations) {
      if (!n.alive || !n.researching.length) continue;
      for (const r of [...n.researching]) {
        const t = TECH[r.tech];
        r.prog += this.speed(n, t);
        if (r.prog >= this.cost(n, t)) this.complete(n, r);
      }
    }
  }
  complete(n, r) {
    const t = TECH[r.tech];
    n.researching.splice(n.researching.indexOf(r), 1);
    n.techs.add(t.id);
    // A research bonus is used up by the technology it sped up.
    const b = r.bonus && n.bonuses.includes(r.bonus) ? r.bonus : this.bonusFor(n, t);
    if (b) { b.uses--; if (b.uses <= 0) n.bonuses.splice(n.bonuses.indexOf(b), 1); }
    this.g.refreshModifiers(n);
    this.g.economy.recount();
    this.g.emit('researched', { n, t });
    this.g.emit('changed', { n, what: 'research' });
  }
  grant(n, id) {
    if (n.techs.has(id) || !TECH[id]) return;
    n.techs.add(id);
    this.g.refreshModifiers(n);
  }
  addBonus(n, cats, pct, uses = 1, name = '') {
    n.bonuses.push({ cats: Array.isArray(cats) ? cats : [cats], pct, uses, name });
    this.g.emit('changed', { n, what: 'research' });
  }
}
