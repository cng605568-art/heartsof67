// hoi/scenario1939.js
// The 14 August 1939 start: the world after the Anschluss, Munich and Prague, the end of the
// Spanish Civil War, Italy's conquests in Ethiopia and Albania and two years of war in China.
// Built on top of the 1936 scenario: borders, factions, guarantees, laws, three and a half years
// of national focuses (their economic and military effects), technology and larger armed forces.

import { FLAGS_1936 } from './data/countries.js';
import { TECHS } from './data/tech.js';

export const START_1939_DAYS = 1321;      // 1 Jan 1936 -> 14 Aug 1939

// Focus effects kept when catching up on 1936-1939 (diplomacy and territory are set by hand).
const KEEP = new Set(['pp', 'stab', 'ws', 'civ', 'mil', 'dock', 'infra', 'build', 'slots', 'research', 'bonus', 'spirit', 'rmSpirit', 'manpower', 'equip', 'res', 'xp', 'tech']);

export function apply1939(g) {
  const N = (t) => g.byTag[t];
  const alive = (t) => !!N(t)?.alive;
  const statesOf = (t) => g.states.filter((s) => s.owner === N(t)?.id);
  const M = g.military, E = g.economy, W = g.warsys;
  g.hours = START_1939_DAYS * 24;

  // ---- three and a half years of focuses and research ---------------------------------------
  for (const n of g.nations) {
    if (!n.alive) continue;
    const count = n.major ? 19 : 15;
    for (let k = 0; k < count; k++) {
      n.focus.current = null;
      g.ai.pickFocus(n);
      const id = n.focus.current;
      if (!id) break;
      const tree = g.focus.treeOf(n);
      const f = tree.focuses.find((x) => x.id === id);
      const fx = {};
      for (const [key, v] of Object.entries(f.fx || {})) if (KEEP.has(key)) fx[key] = v;
      g.focus.apply(n, fx, f.name);
      n.focus.done.add(id);
      n.focus.log.push([id, g.hours]);
    }
    n.focus.current = null;
    n.focus.prog = 0;
    const level = n.def.tech ?? 0;
    const upTo = n.major ? 1939 : level >= 2 ? 1938 : level >= 1 ? 1937 : 1936;
    for (const t of TECHS) if (t.year <= upTo && !t.xor && !n.techs.has(t.id) && (t.req || []).every((r) => n.techs.has(r) || TECHS.find((x) => x.id === r)?.year <= upTo)) g.research.grant(n, t.id);
    n.pp += n.major ? 120 : 60;
  }

  // ---- the fortified lines of 1939 -------------------------------------------------------------
  const fortify = (tag, names, level) => { for (const s of statesOf(tag)) if (names.some((x) => s.name.includes(x))) s.b.fort = Math.max(s.b.fort || 0, level); };
  fortify('FRA', ['Alsace-Lorraine'], 8);
  fortify('FRA', ['Meuse'], 5);
  fortify('GER', ['Saarland', 'Baden-W', 'North Rhine'], 4);
  fortify('FIN', ['Karelian Isthmus'], 5);
  fortify('BEL', ['Liège', 'Liege'], 4);

  // ---- borders ---------------------------------------------------------------------------------
  const take = (to, states) => { for (const s of states) if (s) g.transferState(s, N(to).id, { quiet: true }); };
  if (alive('GER') && alive('AUS')) g.annex(N('GER'), N('AUS'), 'union');
  if (alive('GER') && alive('CZE')) {
    for (const s of statesOf('CZE')) {
      if (s.name === 'Teschen' && alive('POL')) take('POL', [s]);
      else if ((s.name === 'Southern Slovakia' || s.name === 'Carpathian Ruthenia') && alive('HUN')) take('HUN', [s]);
      else take('GER', [s]);
    }
  }
  // March 1939: the Slovak State, a German subject under Tiso.
  if (alive('GER') && N('SLO') && !alive('SLO')) W.releaseFrom(N('GER'), N('SLO'), { puppet: true, ideology: 'fascism', leader: 'Jozef Tiso', quiet: true, divisions: 4 });
  if (alive('SLO')) { N('SLO').gov = 'Slovak State'; N('SLO').flags.add('slovak_state'); }
  if (alive('LIT')) take('GER', statesOf('LIT').filter((s) => s.name === 'Memel'));
  if (alive('ITA') && alive('ETH')) g.annex(N('ITA'), N('ETH'), 'annex');
  if (alive('ITA') && alive('ALB')) g.annex(N('ITA'), N('ALB'), 'annex');
  // Spain: the Nationalists have won; the state keeps its seat with a new government and flag.
  const spr = N('SPR');
  if (spr?.alive) {
    spr.name = 'Spanish State'; spr.short = 'Spain'; spr.leader = 'Francisco Franco'; spr.gov = 'Spanish State';
    spr.flag = FLAGS_1936.SPN; spr.color = [196, 150, 54];
    spr.pop = { democratic: 5, communism: 3, fascism: 62, neutrality: 30 };
    spr.ideology = 'fascism';
    g.removeSpirit(spr, 'spr_tensions');
    g.refreshModifiers(spr);
  }
  // China: Japan holds the north-east and the coast.
  const japHeld = ['Hebei', 'Beijing', 'Tianjin', 'Shandong', 'Jiangsu', 'Shanghai', 'Zhejiang', 'Anhui', 'Hubei', 'Guangdong', 'Henan'];
  const held = alive('CHI') ? statesOf('CHI').filter((s) => japHeld.some((k) => s.name.includes(k))) : [];
  for (const s of held) for (const id of s.tiles) g.setTileController(g.tiles[id], N('JAP').id);

  // ---- factions, wars, guarantees -------------------------------------------------------------
  const faction = (lead, name, members) => {
    if (!alive(lead)) return;
    const existing = g.factionOf(N(lead));
    const f = existing || g.createFaction(N(lead), name);
    if (!f) return;
    for (const m of members) if (alive(m) && !g.factionOf(N(m))) g.joinFaction(N(m), f);
  };
  for (const n of g.nations) if (n.faction && !['GER', 'ITA', 'ENG', 'FRA', 'SOV', 'JAP', 'CHI'].includes(n.tag)) g.leaveFaction(n);
  faction('GER', 'Axis', ['ITA']);
  faction('ENG', 'Allies', ['CAN', 'AST', 'NZL', 'SAF', 'RAJ', 'FRA']);
  faction('SOV', 'Comintern', ['MON', 'TAN']);
  faction('JAP', 'Co-Prosperity Sphere', ['MAN', 'MEN']);
  faction('CHI', 'Chinese United Front', ['SHX', 'YUN', 'GXC', 'XSM', 'SIK', 'PRC']);
  if (alive('JAP') && alive('CHI')) {
    N('JAP').wargoals.add(N('CHI').id);
    W.declare(N('JAP'), N('CHI'), { force: true, name: 'Second Sino-Japanese War', quiet: true });
  }
  for (const by of ['ENG', 'FRA']) for (const to of ['POL', 'ROM', 'GRE']) if (alive(by) && alive(to)) W.guarantee(N(by), N(to));
  if (alive('GER') && alive('POL')) N('GER').wargoals.add(N('POL').id);
  for (const id of ['ita_eth', 'spanish_civil_war', 'marco_polo', 'guarantee_poland', 'guarantee_balkans']) W.fired.add(id);
  g.tension = 0.72;

  // ---- laws ----------------------------------------------------------------------------------
  const LAWS = {
    GER: { conscription: 'extensive', economy: 'wareco' }, ITA: { conscription: 'extensive', economy: 'partial' }, JAP: { conscription: 'extensive', economy: 'wareco' },
    SOV: { conscription: 'extensive', economy: 'partial' }, ENG: { conscription: 'limited', economy: 'partial' }, FRA: { conscription: 'limited', economy: 'partial' },
    USA: { economy: 'earlymob' }, POL: { conscription: 'limited', economy: 'partial' }, CHI: { conscription: 'extensive' },
  };
  for (const [tag, laws] of Object.entries(LAWS)) if (alive(tag)) for (const [grp, id] of Object.entries(laws)) g.setLaw(N(tag), grp, id, true);

  // ---- industry ---------------------------------------------------------------------------------
  const GROWTH = { GER: [10, 22], SOV: [18, 24], ITA: [5, 6], JAP: [8, 9], ENG: [8, 7], FRA: [5, 6], USA: [12, 6], POL: [2, 2], HUN: [1, 2], ROM: [2, 2], CHI: [2, 1] };
  for (const [tag, [civ, mil]] of Object.entries(GROWTH)) if (alive(tag)) { E.grant(N(tag), 'civ', civ); E.grant(N(tag), 'mil', mil); }
  E.recount(true);

  // ---- armed forces -------------------------------------------------------------------------------
  const EXTRA = { GER: { infantry: 52, armor: 6 }, SOV: { infantry: 80, armor: 8 }, FRA: { infantry: 34, armor: 2 }, ENG: { infantry: 8, armor: 1 },
    ITA: { infantry: 24 }, JAP: { infantry: 30 }, POL: { infantry: 10, cavalry: 2 }, USA: { infantry: 6 }, HUN: { infantry: 6 }, ROM: { infantry: 10 },
    YUG: { infantry: 8 }, TUR: { infantry: 6 }, CHI: { infantry: 10 }, BEL: { infantry: 6 }, HOL: { infantry: 4 }, FIN: { infantry: 4 } };
  for (const [tag, plan] of Object.entries(EXTRA)) {
    const n = N(tag);
    if (!n?.alive) continue;
    let tiles = M.startTiles(n);
    if (tag === 'JAP' && held.length) tiles = held.flatMap((s) => s.tiles);
    if (!tiles.length) continue;
    let k = 0;
    for (const [role, count] of Object.entries(plan)) {
      const tpl = n.templates.find((t) => t.role === role) || n.templates.find((t) => t.role === 'infantry');
      for (let i = 0; i < count; i++) {
        const d = M.createDivision(n, tpl, tiles[k++ % tiles.length], { eq: 0.9, xp: 0.1 });
        n.manpowerUsed += M.stats(n, tpl).mp;
        d.ent = 0.4;
        let a = n.armies.find((x) => x.divs.length < 24);
        if (!a) a = M.createArmy(n);
        M.assign(n, d.id, a);
      }
    }
  }
  // Japanese divisions already in China take part in the war there.
  if (alive('JAP')) for (const d of M.divs.values()) if (d.n === N('JAP').id && M.ctrl(d.tile) !== d.n && !M.allied(d.n, M.ctrl(d.tile))) M.sendHome(d);
  const SHIPS = { GER: { bb: 2, ss: 30, dd: 10 }, JAP: { cv: 2, dd: 10, ss: 10 }, ENG: { cv: 1, dd: 20, cl: 6 }, USA: { cv: 2, dd: 20 }, ITA: { bb: 2, dd: 10 }, FRA: { bb: 2, dd: 8 }, SOV: { ss: 30, dd: 10 } };
  for (const [tag, add] of Object.entries(SHIPS)) {
    const n = N(tag);
    if (!n?.alive || !n.fleets.length) continue;
    for (const [t, c] of Object.entries(add)) n.fleets[0].ships[t] = (n.fleets[0].ships[t] || 0) + c;
  }
  const PLANES = { GER: { ftr: 600, cas: 300, tac: 300 }, SOV: { ftr: 600, cas: 200, tac: 300 }, ENG: { ftr: 300, tac: 150, strat: 50 }, FRA: { ftr: 150, tac: 100 }, ITA: { ftr: 200, tac: 150 }, JAP: { ftr: 200, navb: 150 }, USA: { ftr: 150, tac: 100 } };
  for (const [tag, add] of Object.entries(PLANES)) {
    const n = N(tag);
    if (!n?.alive) continue;
    for (const [type, c] of Object.entries(add)) { const v = E.bestVersion(n, type) || type + '1'; n.stock[v] = (n.stock[v] || 0) + c; }
    g.air.commission(n);
  }
  for (const n of g.nations) {
    if (!n.alive) continue;
    const v = E.bestVersion(n, 'inf') || 'inf1';
    n.stock[v] = (n.stock[v] || 0) + Math.round(n.divCount * 120);
    g.refreshModifiers(n);
  }
  E.recount(true);
  M.computeFronts();
  g.start1939 = true;
}
