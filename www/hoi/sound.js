// hoi/sound.js
// Sound for the Hearts of 67 mode: the Sandbox's audio engine (adaptive score, map effects,
// stingers, button clicks) driven by this mode's events. The score follows the number of wars and
// the fighting on screen; declarations and capitulations of great powers get stingers; battles,
// landings and sunk capital ships get map effects placed where they happen.

import { AudioEngine } from '../audio.js';
import { GRID_W } from '../map.js';

export function attachHoiAudio(game) {
  // The engine reads a few fields of the Sandbox game object; this view maps them onto ours.
  const view = {
    get map() { return game.map; },
    get paused() { return game.paused; },
    get speed() { return game.speed; },
    wars: { get size() { return game.wars.length * 2; } },
  };
  const audio = new AudioEngine(view);
  game.audio = audio;
  const at = (tile) => { const t = game.tiles[tile]; return t ? { x: t.cx, y: t.cy } : {}; };
  const cell = (tile) => { const t = game.tiles[tile]; return t ? (t.cy | 0) * GRID_W + (t.cx | 0) : -1; };
  const mine = (n) => n && n.id === game.player;

  game.on('war', ({ n, t }) => { if (n.major || t.major || mine(n) || mine(t)) audio.play('war'); });
  game.on('capitulated', ({ t, winners }) => {
    if (t.major || mine(t)) audio.play('capital');
    else if ((winners || []).some((w) => mine(w) || w === game.player)) audio.play('peace');
  });
  game.on('tileCaptured', ({ tile }) => { const c = cell(tile); if (c >= 0) audio.noteCapture(c); });
  game.on('battle', ({ b }) => { if (b && b.tile >= 0) audio.play('cannon', at(b.tile)); });
  game.on('landed', ({ inv }) => { if (inv) audio.play('landing', at(inv.target)); });
  game.on('shipSunk', () => audio.play('bomb'));
  game.on('playerGone', () => audio.play('death'));
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('button, .seg button, [role="tab"]');
    if (b && !b.disabled) audio.play('click');
  }, true);
  return audio;
}
