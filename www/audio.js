// audio.js
// Sound for Hearts of 67, synthesized live with the Web Audio API: no sound files, nothing to
// download, nothing to license.
//  - Music: an adaptive, generative score. Slow string pads, a soft bass and a sparse mallet
//    melody in peacetime; as wars spread it moves to minor keys, a faster tempo, war drums, a
//    low string ostinato, horn lines and snare rolls. A nuclear strike drops it into a dark drone
//    for a while. Chord progressions, voicings, keys and melodies are generated as it plays.
//  - Effects: bombs, naval guns, flak, dogfights, beach landings, cities catching fire, nuclear
//    launches (air-raid siren) and detonations, plus short stingers for wars, peace, alliances,
//    revolts, fallen capitals and destroyed nations. Map sounds are placed left/right by where
//    they happen on screen and fade with distance and zoom.
//  - Ambience: distant gunfire and artillery that follow the fighting on screen, the crackle of
//    burning cities in view, and a quiet sea-wind bed.
// Browsers (and the Android WebView) only start audio after a tap, so the engine wakes on the
// first touch. It stops when the app goes to the background. Volumes and mute are saved on the
// device (separately from the World Settings, so presets never touch them).

const STORE_KEY = 'hoc.audio.v1';
const DEFAULTS = { music: 0.55, sfx: 0.8, muted: false };

const SCALES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  minor: [0, 2, 3, 5, 7, 8, 10],
  harmonic: [0, 2, 3, 5, 7, 8, 11],
};
// Chord roots as scale degrees (0 = tonic), four chords per progression.
const PROGRESSIONS = {
  calm: [[0, 4, 5, 3], [0, 5, 3, 4], [3, 4, 0, 0], [0, 3, 5, 4], [5, 3, 0, 4]],
  tension: [[0, 5, 2, 6], [0, 3, 5, 4], [0, 6, 5, 6], [5, 6, 0, 0], [0, 2, 3, 4]],
  war: [[0, 5, 3, 4], [0, 6, 5, 4], [0, 3, 6, 4], [0, 5, 6, 4], [0, 0, 5, 4]],
  dread: [[0, 0, 1, 0], [0, 6, 0, 1]],
};
const RHYTHMS = [
  [1, 0.5, 0.5, 2], [1.5, 0.5, 1, 1], [2, 1, 1], [0.5, 0.5, 1, 2], [1, 1, 2], [1.5, 0.5, 2], [0.5, 0.5, 0.5, 0.5, 2],
];
// Minimum seconds between two plays of the same sound, and its base level.
const SFX = {
  bomb: [0.09, 0.9], cannon: [0.12, 0.55], flak: [0.18, 0.35], dogfight: [0.6, 0.4], landing: [0.5, 0.8],
  fireStart: [0.4, 0.5], nukeLaunch: [2.5, 0.8], nuke: [1.5, 1.0],
  war: [7, 0.55], peace: [5, 0.5], alliance: [5, 0.5], capital: [3, 0.65], death: [3, 0.6], revolt: [5, 0.5],
  click: [0.05, 0.22], select: [0.08, 0.3], open: [0.15, 0.25], close: [0.15, 0.22],
};
// Voice budget. Every effect, distant gunshot and crackle counts as a voice until its sound has
// died away; when the budget is full, routine sounds are skipped instead of piling up. At high
// game speeds events arrive many times faster, so the gaps between repeats of a sound widen with
// the speed. This keeps the audio thread light enough that it never crackles or drops out.
const VOICE_MAX = 14;
const VOICE_DUR = { bomb: 1.6, cannon: 0.7, flak: 0.6, dogfight: 1.3, landing: 2.3, fireStart: 1.8, nukeLaunch: 6, nuke: 8 };
const PRIORITY = new Set(['nuke', 'nukeLaunch', 'war', 'peace', 'alliance', 'capital', 'death', 'revolt', 'click', 'select', 'open', 'close']);

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function loadPrefs() {
  try {
    const raw = window.localStorage?.getItem(STORE_KEY);
    const d = raw ? JSON.parse(raw) : {};
    return {
      music: clamp(Number.isFinite(d.music) ? d.music : DEFAULTS.music, 0, 1),
      sfx: clamp(Number.isFinite(d.sfx) ? d.sfx : DEFAULTS.sfx, 0, 1),
      muted: !!d.muted,
    };
  } catch (_) {
    return { ...DEFAULTS };
  }
}

export class AudioEngine {
  constructor(game) {
    this.game = game;
    this.prefs = loadPrefs();
    this.ctx = null;
    this.ready = false;
    this.lastPlay = new Map();
    this.voices = [];               // end times (audio clock) of the effect voices still sounding
    this.intensity = 0;
    this.viewCaptures = 0;
    this.combat = 0;
    this.dreadBars = 0;
    this.listeners = new Set();
    this.view = null;
    const wake = () => this.unlock();
    for (const ev of ['pointerdown', 'touchend', 'keydown', 'click']) window.addEventListener(ev, wake, { capture: true, passive: true });
    this.removeWake = () => { for (const ev of ['pointerdown', 'touchend', 'keydown', 'click']) window.removeEventListener(ev, wake, { capture: true }); };
    document.addEventListener('visibilitychange', () => this.onVisibility());
  }

  // --- preferences ----------------------------------------------------------------------
  setPref(key, value) {
    if (!(key in this.prefs)) return;
    this.prefs[key] = key === 'muted' ? !!value : clamp(+value, 0, 1);
    try { window.localStorage?.setItem(STORE_KEY, JSON.stringify(this.prefs)); } catch (_) { /* storage unavailable */ }
    this.applyVolumes(0.08);
    for (const fn of this.listeners) fn(this.prefs);
  }
  onChange(fn) { this.listeners.add(fn); }

  applyVolumes(ramp = 0.05) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const p = this.prefs;
    this.master.gain.setTargetAtTime(p.muted ? 0 : 1, t, ramp);
    this.musicBus.gain.setTargetAtTime(p.music * p.music * 0.9, t, ramp);
    this.musicWet.gain.setTargetAtTime(p.music * p.music * 0.9, t, ramp);
    this.sfxBus.gain.setTargetAtTime(p.sfx * p.sfx, t, ramp);
  }

  // --- lifecycle ------------------------------------------------------------------------
  unlock() {
    if (this.ready) {
      if (this.ctx.state === 'suspended' && !document.hidden) this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { this.removeWake(); return; }
    try {
      // 'playback' asks for the largest audio buffer: a little more latency (fine for a strategy
      // game), far fewer dropouts when the phone is busy simulating at high speed.
      this.ctx = new AC({ latencyHint: 'playback' });
    } catch (_) {
      this.removeWake();
      return;
    }
    this.build();
    this.ready = true;
    this.ctx.resume().catch(() => {});
    this.applyVolumes(0.01);
    this.startMusic();
    this.startAmbience();
    this.timer = setInterval(() => this.tick(), 50);
  }

  onVisibility() {
    if (!this.ready) return;
    if (document.hidden) this.ctx.suspend().catch(() => {});
    else this.ctx.resume().catch(() => {});
  }

  build() {
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.25;
    // A fast limiter after the compressor catches peaks when many sounds land at once, so the
    // output never clips (clipping is heard as crackle).
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -2; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.12;
    this.master.connect(comp).connect(lim).connect(ctx.destination);
    this.musicBus = ctx.createGain(); this.musicBus.gain.value = 0;
    this.sfxBus = ctx.createGain(); this.sfxBus.gain.value = 0;
    // Music voices feed a dry path and a reverb send, each with its own duck (nuclear strikes)
    // and each scaled by the music volume; one shared hall reverb serves music and effects.
    this.duck = ctx.createGain();
    this.duckWet = ctx.createGain();
    this.musicWet = ctx.createGain(); this.musicWet.gain.value = 0;
    this.duck.connect(this.musicBus);
    this.musicBus.connect(this.master);
    this.sfxBus.connect(this.master);
    this.verb = ctx.createConvolver();
    this.verb.buffer = this.impulse(2.4, 2.4);
    const verbOut = ctx.createGain(); verbOut.gain.value = 0.9;
    this.verb.connect(verbOut).connect(this.master);
    this.duckWet.connect(this.musicWet).connect(this.verb);
    this.sfxVerb = ctx.createGain(); this.sfxVerb.gain.value = 0.22;
    this.sfxBus.connect(this.sfxVerb).connect(this.verb);
    // Noise sources shared by every sound.
    this.white = this.noise(2, 'white');
    this.brown = this.noise(4, 'brown');
  }

  impulse(seconds, decay) {
    const ctx = this.ctx, rate = ctx.sampleRate, len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (i < rate * 0.012 ? i / (rate * 0.012) : 1);
      }
    }
    return buf;
  }

  noise(seconds, kind) {
    const ctx = this.ctx, len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    return buf;
  }

  // --- small building blocks --------------------------------------------------------------
  osc(type, freq, t, stop, detune = 0) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (detune) o.detune.setValueAtTime(detune, t);
    o.start(t);
    o.stop(stop);
    return o;
  }

  src(buf, t, stop, loop = false) {
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    s.loop = loop;
    s.start(t, loop ? Math.random() * (buf.duration - 0.1) : Math.random() * Math.max(0, buf.duration - (stop - t) - 0.05));
    if (stop) s.stop(stop);
    return s;
  }

  filter(type, freq, q = 0.7) {
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    return f;
  }

  // Gain with an attack / exponential decay envelope.
  env(t, peak, attack, decay) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    return g;
  }

  // --- music ------------------------------------------------------------------------------
  startMusic() {
    this.mood = 'calm';
    this.key = 50;                 // D3
    this.scaleName = 'major';
    this.tempo = 64;
    this.bar = 0;
    this.section = 0;
    this.prog = PROGRESSIONS.calm[0];
    this.chordIdx = 0;
    this.voicing = [57, 62, 66];
    this.nextBar = this.ctx.currentTime + 0.4;
    this.newSection();
  }

  barDur() { return (60 / this.tempo) * 4; }

  // The mood the score should be in, with some hysteresis so it does not flip back and forth.
  wantedMood() {
    const I = this.intensity, m = this.mood;
    if (this.dreadBars > 0) return 'dread';
    if (m === 'war') return I < 0.45 ? (I < 0.18 ? 'calm' : 'tension') : 'war';
    if (m === 'tension') return I >= 0.62 ? 'war' : I < 0.18 ? 'calm' : 'tension';
    return I >= 0.62 ? 'war' : I >= 0.3 ? 'tension' : 'calm';
  }

  newSection() {
    const prevMood = this.mood;
    this.mood = this.wantedMood();
    const r = Math.random();
    if (this.mood !== prevMood) {
      // Moving between moods lands on a related key: relative minor or major, or a fourth away.
      if (this.mood === 'calm') this.key += prevMood === 'dread' ? 0 : 3;
      else if (prevMood === 'calm') this.key -= 3;
    } else if (r < 0.3) this.key += [5, -5, 7, -2, 2][Math.floor(Math.random() * 5)];
    while (this.key > 55) this.key -= 12;
    while (this.key < 45) this.key += 12;
    this.scaleName = { calm: Math.random() < 0.7 ? 'major' : 'dorian', tension: 'minor', war: Math.random() < 0.6 ? 'harmonic' : 'minor', dread: 'minor' }[this.mood];
    this.tempo = { calm: 62 + Math.random() * 6, tension: 70 + Math.random() * 6, war: 82 + Math.random() * 8, dread: 52 }[this.mood];
    const list = PROGRESSIONS[this.mood];
    this.prog = list[Math.floor(Math.random() * list.length)];
    this.chordBars = this.mood === 'war' ? 1 : 2;
    this.melodyOn = this.mood !== 'dread' && Math.random() < (this.mood === 'calm' ? 0.65 : 0.8);
    this.melodyVoice = this.mood === 'calm' ? 'mallet' : Math.random() < 0.55 ? 'horn' : 'mallet';
    this.motif = this.makeMotif();
    this.secondHalf = Math.random() < 0.45;
  }

  scale() { return SCALES[this.scaleName]; }
  degreeToMidi(deg, base) {
    const sc = this.scale(), n = sc.length;
    const o = Math.floor(deg / n), d = ((deg % n) + n) % n;
    return base + sc[d] + o * 12;
  }

  makeMotif() {
    const rhythm = RHYTHMS[Math.floor(Math.random() * RHYTHMS.length)];
    const steps = [];
    let deg = [0, 2, 4][Math.floor(Math.random() * 3)];
    for (let k = 0; k < rhythm.length; k++) {
      steps.push(deg);
      const r = Math.random();
      deg += r < 0.35 ? 1 : r < 0.65 ? -1 : r < 0.78 ? 2 : r < 0.88 ? -2 : r < 0.95 ? 0 : 4;
      deg = clamp(deg, -2, 9);
    }
    return { rhythm, steps };
  }

  // Chord tones (MIDI) for a scale-degree root, voiced close to the previous chord.
  chordFor(rootDeg) {
    const base = this.key + 12;
    const tones = [0, 2, 4].map((k) => this.degreeToMidi(rootDeg + k, base));
    if (this.mood === 'calm' && Math.random() < 0.45) tones.push(this.degreeToMidi(rootDeg + 6, base));
    if (this.mood === 'dread') return [base + this.scale()[rootDeg % 7] - 12, base + this.scale()[rootDeg % 7] - 11, base + 7];
    const prevCenter = this.voicing.reduce((a, b) => a + b, 0) / this.voicing.length;
    const out = tones.map((m) => {
      let best = m, bd = Infinity;
      for (let o = -2; o <= 2; o++) {
        const v = m + o * 12;
        const d = Math.abs(v - prevCenter) + (v < 52 ? 6 : 0) + (v > 76 ? 6 : 0);
        if (d < bd) { bd = d; best = v; }
      }
      return best;
    }).sort((a, b) => a - b);
    this.voicing = out;
    return out;
  }

  tick() {
    if (!this.ready || this.ctx.state !== 'running') return;
    this.view = this.game.map ? this.game.map.view(0) : null;
    this.updateIntensity();
    const ahead = this.ctx.currentTime + 0.7;
    while (this.nextBar < ahead) {
      this.scheduleBar(this.nextBar);
      this.nextBar += this.barDur();
    }
    this.updateAmbience();
  }

  // How tense the score should be: mostly the fighting on screen (so zooming into a quiet corner
  // calms it), plus a little for the number of wars anywhere. Paused worlds drift back to calm.
  updateIntensity() {
    const g = this.game;
    const target = g.paused ? 0 : clamp(0.3 * Math.min(1, g.wars.size / 14) + 0.75 * (this.fight || 0), 0, 1);
    const k = target > this.intensity ? 0.02 : 0.006;
    this.intensity += (target - this.intensity) * k;
  }

  scheduleBar(t) {
    const bd = this.barDur(), beat = bd / 4;
    // Sections run 8 bars; at every 4-bar phrase the score may move on early if the mood changed.
    if (this.bar > 0 && (this.bar % 8 === 0 || (this.bar % 4 === 0 && this.wantedMood() !== this.mood))) {
      this.section++;
      this.secStart = this.bar;
      this.newSection();
    }
    if (this.dreadBars > 0) this.dreadBars--;
    const inSection = (this.bar - (this.secStart || 0)) % 8;
    const I = this.intensity, mood = this.mood;
    if (inSection % this.chordBars === 0) {
      const idx = Math.floor(inSection / this.chordBars) % this.prog.length;
      const root = this.prog[idx];
      this.chordRoot = root;
      const chord = this.chordFor(root);
      this.chord = chord;
      const dur = bd * this.chordBars;
      const padGain = mood === 'dread' ? 0.06 : mood === 'calm' ? 0.046 : 0.062;
      for (const m of chord) this.pad(t, m, dur + 0.25, padGain / Math.sqrt(chord.length / 3), mood === 'war' ? 1.2 : 1);
      const bassNote = this.degreeToMidi(root, this.key - 12);
      if (mood === 'calm' || mood === 'dread') this.bass(t, bassNote, dur, 0.13);
      else if (mood === 'tension') for (let b = 0; b < 4 * this.chordBars; b++) this.bassPulse(t + b * beat, bassNote, beat * 0.9, b % 4 === 0 ? 0.2 : 0.13);
      if (mood === 'war' || (mood === 'tension' && Math.random() < 0.4)) this.brassSwell(t, bassNote + 12, dur, mood === 'war' ? 0.09 : 0.06);
    }
    // War: a driving low-string ostinato in eighths.
    if (mood === 'war') {
      const root = this.degreeToMidi(this.chordRoot, this.key - 12);
      const pat = [0, 0, 12, 0, 7, 0, 12, 7];
      for (let e = 0; e < 8; e++) this.ostinato(t + e * beat / 2, root + pat[e], beat * 0.42, e % 2 ? 0.07 : 0.1);
    }
    // Drums.
    if (mood === 'tension' || mood === 'war') {
      const v = mood === 'war' ? 0.6 : 0.4;
      this.taiko(t, v);
      if (mood === 'war') { this.taiko(t + beat * 1.5, v * 0.55); this.taiko(t + beat * 2, v * 0.8); if (inSection % 2 === 1) this.taiko(t + beat * 3.5, v * 0.6); } else if (inSection % 2 === 1) this.taiko(t + beat * 2, v * 0.7);
      if (mood === 'war' && (inSection === 3 || inSection === 7)) this.snareRoll(t + beat * 2, beat * 2, 0.09);
      if (mood === 'war' && inSection === 7) this.reverseCymbal(t + beat * 1.2, beat * 2.8, 0.06);
    } else if (mood === 'dread' && inSection % 4 === 0) {
      this.taiko(t, 0.35);
      this.eerie(t, this.key + 31, bd * 3.5, 0.025);
    } else if (mood === 'calm' && I > 0.12 && inSection % 4 === 0) this.taiko(t, 0.14);
    // Melody: a motif and its answer over the first half of the section, sometimes repeated
    // higher in the second half.
    if (this.melodyOn && inSection % 2 === 0 && (inSection < 4 || this.secondHalf)) {
      this.playMotif(t, beat, inSection >= 4 ? 2 : 0, inSection % 4 === 2);
    }
    this.bar++;
  }

  playMotif(t, beat, shift, answer) {
    const { rhythm, steps } = this.motif;
    const base = this.melodyVoice === 'mallet' ? this.key + 24 : this.key + 12;
    let at = 0;
    for (let k = 0; k < rhythm.length && at < 8; k++) {
      const deg = steps[k] + shift + (answer ? (k === rhythm.length - 1 ? -1 : 1) : 0);
      let m = this.degreeToMidi(deg, base);
      // Strong beats land on a chord tone.
      if (at % 2 === 0 && this.chord) {
        let best = m, bd = 99;
        for (const c of this.chord) for (let o = -2; o <= 3; o++) { const v = c + o * 12; const d = Math.abs(v - m); if (d < bd) { bd = d; best = v; } }
        m = best;
      }
      const dur = rhythm[k] * beat;
      if (this.melodyVoice === 'mallet') this.mallet(t + at * beat, m, 0.11);
      else this.horn(t + at * beat, m, dur * 0.95, 0.06);
      at += rhythm[k];
    }
  }

  out(node, verb = 0.3) {
    node.connect(this.duck);
    if (verb > 0) {
      const s = this.ctx.createGain();
      s.gain.value = verb;
      node.connect(s).connect(this.duckWet);
    }
  }

  pad(t, m, dur, gain, bright) {
    const f = mtof(m), end = t + dur + 2.2;
    const fl = this.filter('lowpass', 700 * bright, 0.6);
    fl.frequency.setValueAtTime(520 * bright, t);
    fl.frequency.linearRampToValueAtTime(1150 * bright, t + dur * 0.5);
    fl.frequency.linearRampToValueAtTime(700 * bright, t + dur + 1);
    const a = this.ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(gain, t + Math.min(1.8, dur * 0.4));
    a.gain.setValueAtTime(gain, t + dur);
    a.gain.exponentialRampToValueAtTime(0.0001, end);
    this.osc('sawtooth', f, t, end, -7).connect(fl);
    this.osc('sawtooth', f, t, end, 8).connect(fl);
    const sub = this.ctx.createGain(); sub.gain.value = 0.5;
    this.osc('triangle', f / 2, t, end).connect(sub).connect(fl);
    fl.connect(a);
    this.out(a, 0.5);
  }

  bass(t, m, dur, gain) {
    const f = mtof(m), end = t + dur + 1.2;
    const a = this.ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(gain, t + 0.6);
    a.gain.setValueAtTime(gain, t + dur - 0.2);
    a.gain.exponentialRampToValueAtTime(0.0001, end);
    const fl = this.filter('lowpass', 420);
    this.osc('sine', f, t, end).connect(a);
    this.osc('triangle', f, t, end).connect(fl).connect(a);
    this.out(a, 0.12);
  }

  bassPulse(t, m, dur, gain) {
    const f = mtof(m);
    const a = this.env(t, gain, 0.015, dur);
    const fl = this.filter('lowpass', 500);
    this.osc('sine', f, t, t + dur + 0.1).connect(a);
    this.osc('sawtooth', f, t, t + dur + 0.1).connect(fl).connect(a);
    this.out(a, 0.1);
  }

  ostinato(t, m, dur, gain) {
    const f = mtof(m);
    const a = this.env(t, gain, 0.01, dur);
    const fl = this.filter('lowpass', 900, 1.2);
    fl.frequency.setValueAtTime(1300, t);
    fl.frequency.exponentialRampToValueAtTime(450, t + dur);
    this.osc('sawtooth', f, t, t + dur + 0.05).connect(fl);
    this.osc('sawtooth', f, t, t + dur + 0.05, 9).connect(fl);
    fl.connect(a);
    this.out(a, 0.18);
  }

  brassSwell(t, m, dur, gain) {
    for (const iv of [0, 7]) {
      const f = mtof(m + iv), end = t + dur + 0.8;
      const fl = this.filter('lowpass', 300, 1.1);
      fl.frequency.setValueAtTime(260, t);
      fl.frequency.linearRampToValueAtTime(1300, t + dur * 0.45);
      fl.frequency.linearRampToValueAtTime(500, t + dur + 0.6);
      const a = this.ctx.createGain();
      a.gain.setValueAtTime(0.0001, t);
      a.gain.linearRampToValueAtTime(gain * (iv ? 0.7 : 1), t + dur * 0.45);
      a.gain.exponentialRampToValueAtTime(0.0001, end);
      this.osc('sawtooth', f, t, end).connect(fl);
      this.osc('sawtooth', f * 1.004, t, end).connect(fl);
      fl.connect(a);
      this.out(a, 0.5);
    }
  }

  mallet(t, m, gain) {
    const f = mtof(m);
    const a = this.env(t, gain, 0.004, 1.8);
    const b = this.env(t, gain * 0.35, 0.002, 0.35);
    this.osc('sine', f, t, t + 2).connect(a);
    this.osc('triangle', f * 2, t, t + 0.6).connect(b);
    this.osc('sine', f * 4, t, t + 0.4).connect(b);
    this.out(a, 0.65);
    this.out(b, 0.65);
  }

  horn(t, m, dur, gain) {
    const f = mtof(m), end = t + dur + 0.45;
    const fl = this.filter('lowpass', 500, 0.9);
    fl.frequency.setValueAtTime(420, t);
    fl.frequency.linearRampToValueAtTime(1700, t + 0.18);
    fl.frequency.linearRampToValueAtTime(1100, t + dur);
    const a = this.ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(gain, t + 0.1);
    a.gain.setValueAtTime(gain, t + dur);
    a.gain.exponentialRampToValueAtTime(0.0001, end);
    const vib = this.osc('sine', 5.2, t, end);
    const vg = this.ctx.createGain();
    vg.gain.setValueAtTime(0, t);
    vg.gain.linearRampToValueAtTime(5, t + Math.min(0.5, dur));
    vib.connect(vg);
    const o1 = this.osc('sawtooth', f, t, end), o2 = this.osc('sawtooth', f, t, end, 6);
    vg.connect(o1.detune); vg.connect(o2.detune);
    o1.connect(fl); o2.connect(fl);
    fl.connect(a);
    this.out(a, 0.55);
  }

  taiko(t, gain) {
    const o = this.osc('sine', 115, t, t + 1);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.28);
    const a = this.env(t, gain, 0.004, 0.85);
    o.connect(a);
    const n = this.src(this.white, t, t + 0.2);
    const nf = this.filter('lowpass', 900);
    const na = this.env(t, gain * 0.35, 0.002, 0.12);
    n.connect(nf).connect(na);
    this.out(a, 0.25);
    this.out(na, 0.25);
  }

  snareRoll(t, dur, gain) {
    const hits = Math.floor(dur / 0.06);
    for (let k = 0; k < hits; k++) {
      const at = t + k * (dur / hits);
      const v = gain * (0.35 + 0.65 * (k / hits));
      const n = this.src(this.white, at, at + 0.09);
      const bp = this.filter('bandpass', 1900, 0.8);
      const a = this.env(at, v, 0.002, 0.07);
      n.connect(bp).connect(a);
      this.out(a, 0.2);
    }
  }

  reverseCymbal(t, dur, gain) {
    const n = this.src(this.white, t, t + dur + 0.1);
    const hp = this.filter('highpass', 5000);
    const a = this.ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.exponentialRampToValueAtTime(gain, t + dur);
    a.gain.linearRampToValueAtTime(0.0001, t + dur + 0.08);
    n.connect(hp).connect(a);
    this.out(a, 0.4);
  }

  eerie(t, m, dur, gain) {
    const f = mtof(m), end = t + dur;
    const o = this.osc('sine', f, t, end);
    const lfo = this.osc('sine', 0.3, t, end);
    const lg = this.ctx.createGain(); lg.gain.value = 18;
    lfo.connect(lg).connect(o.detune);
    const a = this.ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(gain, t + dur * 0.4);
    a.gain.linearRampToValueAtTime(0.0001, end);
    o.connect(a);
    this.out(a, 0.8);
  }

  // --- effects ----------------------------------------------------------------------------
  // Where a map sound sits: stereo pan from its screen position, level from distance and zoom.
  placement(o) {
    const g = this.game, m = g.map;
    if (!m || o.x === undefined) return { pan: 0, level: 1 };
    const [sx, sy] = m.worldToScreen(o.x, o.y);
    const vw = m.vw || 1, vh = m.vh || 1;
    const dx = sx < 0 ? -sx : sx > vw ? sx - vw : 0, dy = sy < 0 ? -sy : sy > vh ? sy - vh : 0;
    const off = Math.hypot(dx, dy) / Math.max(vw, vh);
    if (off > 0.9 && !o.global) return null;
    const zoom = clamp(0.32 + m.cam.scale * 0.11, 0.35, 1);
    return { pan: clamp((sx / vw) * 2 - 1, -0.85, 0.85), level: zoom * Math.max(o.global ? 0.35 : 0, 1 - off * 1.1) };
  }

  play(name, o = {}) {
    if (!this.ready || this.ctx.state !== 'running' || this.prefs.muted || this.prefs.sfx <= 0) return;
    const spec = SFX[name];
    if (!spec) return;
    const now = this.ctx.currentTime;
    const vip = PRIORITY.has(name);
    const gap = vip ? spec[0] : spec[0] * (1 + 0.45 * (this.speedFactor() - 1));
    if (now - (this.lastPlay.get(name) || -9) < gap) return;
    if (!vip && this.liveVoices(now) >= VOICE_MAX) return;
    const pl = o.x === undefined ? { pan: 0, level: 1 } : this.placement({ ...o, global: name === 'nuke' || name === 'nukeLaunch' });
    if (!pl || pl.level < 0.04) return;
    this.lastPlay.set(name, now);
    this.voices.push(now + (VOICE_DUR[name] || 1.5));
    const out = this.ctx.createGain();
    out.gain.value = spec[1] * pl.level * (o.size ? clamp(0.6 + o.size * 0.25, 0.6, 1.4) : 1);
    if (this.ctx.createStereoPanner && pl.pan) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = pl.pan;
      out.connect(p).connect(this.sfxBus);
    } else out.connect(this.sfxBus);
    const t = now + 0.01;
    this[`sfx_${name}`]?.(t, out, o);
  }

  // Effect voices still sounding at audio time `now` (ended ones are dropped in place).
  liveVoices(now) {
    const v = this.voices;
    let k = 0;
    for (let i = 0; i < v.length; i++) if (v[i] > now) v[k++] = v[i];
    v.length = k;
    return k;
  }

  speedFactor() {
    const g = this.game;
    return g.paused ? 1 : Math.max(1, g.speed || 1);
  }

  boomCore(t, out, size, low = 1) {
    const o = this.osc('sine', 72 * low, t, t + 1.2);
    o.frequency.exponentialRampToValueAtTime(30 * low, t + 0.4);
    const a = this.env(t, 0.9, 0.004, 0.65 + size * 0.15);
    o.connect(a).connect(out);
    const n = this.src(this.white, t, t + 1.6);
    const lp = this.filter('lowpass', 3200, 0.5);
    lp.frequency.setValueAtTime(3200, t);
    lp.frequency.exponentialRampToValueAtTime(160, t + 0.75 + size * 0.1);
    const na = this.env(t, 0.75, 0.003, 1.1 + size * 0.2);
    n.connect(lp).connect(na).connect(out);
  }

  sfx_bomb(t, out, o) {
    const size = o.size || 1;
    this.boomCore(t, out, size);
    const c = this.src(this.white, t + 0.05, t + 0.7);
    const bp = this.filter('bandpass', 2600, 1.6);
    const ca = this.env(t + 0.05, 0.12, 0.01, 0.5);
    c.connect(bp).connect(ca).connect(out);
  }

  sfx_landing(t, out) {
    this.boomCore(t, out, 1.2);
    const s = this.src(this.brown, t, t + 2.2);
    const lp = this.filter('lowpass', 700);
    const a = this.env(t, 0.5, 0.25, 1.6);
    s.connect(lp).connect(a).connect(out);
  }

  sfx_cannon(t, out) {
    for (const [d, v] of [[0, 1], [0.17, 0.35]]) {
      const n = this.src(this.white, t + d, t + d + 0.5);
      const bp = this.filter('bandpass', 650, 0.7);
      const a = this.env(t + d, 0.8 * v, 0.003, 0.32);
      n.connect(bp).connect(a).connect(out);
      const o = this.osc('sine', 95, t + d, t + d + 0.5);
      o.frequency.exponentialRampToValueAtTime(42, t + d + 0.25);
      const oa = this.env(t + d, 0.8 * v, 0.003, 0.35);
      o.connect(oa).connect(out);
    }
  }

  sfx_flak(t, out) {
    for (let k = 0; k < 4; k++) {
      const at = t + Math.random() * 0.45;
      const n = this.src(this.white, at, at + 0.12);
      const bp = this.filter('bandpass', 1300 + Math.random() * 700, 1.2);
      const a = this.env(at, 0.6, 0.002, 0.07);
      n.connect(bp).connect(a).connect(out);
    }
  }

  sfx_dogfight(t, out) {
    const n = this.src(this.white, t, t + 1.2);
    const bp = this.filter('bandpass', 700, 2.2);
    bp.frequency.setValueAtTime(700, t);
    bp.frequency.exponentialRampToValueAtTime(2600, t + 0.45);
    bp.frequency.exponentialRampToValueAtTime(800, t + 1.05);
    const a = this.ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(0.35, t + 0.4);
    a.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
    n.connect(bp).connect(a).connect(out);
    for (let k = 0; k < 7; k++) {
      const at = t + 0.25 + k * 0.055;
      const c = this.src(this.white, at, at + 0.05);
      const cf = this.filter('bandpass', 2100, 1.5);
      const ca = this.env(at, 0.28, 0.001, 0.03);
      c.connect(cf).connect(ca).connect(out);
    }
  }

  sfx_fireStart(t, out) {
    const n = this.src(this.brown, t, t + 1.8);
    const lp = this.filter('lowpass', 200, 0.8);
    lp.frequency.setValueAtTime(200, t);
    lp.frequency.exponentialRampToValueAtTime(2200, t + 0.5);
    lp.frequency.exponentialRampToValueAtTime(600, t + 1.6);
    const a = this.ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(0.7, t + 0.35);
    a.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
    n.connect(lp).connect(a).connect(out);
  }

  sfx_nukeLaunch(t, out) {
    // Distant air-raid siren over a rising rocket rumble.
    const s1 = this.osc('sawtooth', 320, t, t + 5.2), s2 = this.osc('sine', 322, t, t + 5.2);
    for (const s of [s1, s2]) {
      s.frequency.setValueAtTime(320, t);
      s.frequency.linearRampToValueAtTime(720, t + 1.8);
      s.frequency.setValueAtTime(720, t + 2.6);
      s.frequency.linearRampToValueAtTime(330, t + 5);
    }
    const sl = this.filter('lowpass', 1400);
    const sa = this.ctx.createGain();
    sa.gain.setValueAtTime(0.0001, t);
    sa.gain.linearRampToValueAtTime(0.16, t + 0.8);
    sa.gain.setValueAtTime(0.16, t + 3.6);
    sa.gain.linearRampToValueAtTime(0.0001, t + 5.1);
    s1.connect(sl); s2.connect(sl);
    sl.connect(sa).connect(out);
    const r = this.src(this.brown, t, t + 3.5);
    const rl = this.filter('lowpass', 150);
    rl.frequency.setValueAtTime(150, t);
    rl.frequency.exponentialRampToValueAtTime(900, t + 2.4);
    const ra = this.ctx.createGain();
    ra.gain.setValueAtTime(0.0001, t);
    ra.gain.linearRampToValueAtTime(0.6, t + 1.2);
    ra.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
    r.connect(rl).connect(ra).connect(out);
  }

  sfx_nuke(t, out) {
    const crack = this.src(this.white, t, t + 0.3);
    const hp = this.filter('highpass', 1800);
    crack.connect(hp).connect(this.env(t, 0.8, 0.002, 0.22)).connect(out);
    const sub = this.osc('sine', 52, t, t + 5);
    sub.frequency.exponentialRampToValueAtTime(21, t + 3.5);
    sub.connect(this.env(t, 1, 0.02, 4.2)).connect(out);
    const rum = this.src(this.brown, t, t + 8);
    const rl = this.filter('lowpass', 1100, 0.5);
    rl.frequency.setValueAtTime(1100, t);
    rl.frequency.exponentialRampToValueAtTime(55, t + 7);
    rum.connect(rl).connect(this.env(t, 1, 0.05, 7.5)).connect(out);
    // The score drops away, then returns into a dark drone for a while.
    for (const d of [this.duck.gain, this.duckWet.gain]) {
      d.cancelScheduledValues(t);
      d.setValueAtTime(d.value, t);
      d.linearRampToValueAtTime(0.15, t + 0.08);
      d.linearRampToValueAtTime(1, t + 7);
    }
    this.dreadBars = Math.max(this.dreadBars, 12);
  }

  // Stingers: short musical cues in the current key, played through the effects bus.
  stingTone(t, out, m, dur, gain, kind) {
    const f = mtof(m), end = t + dur + 0.6;
    if (kind === 'bell') {
      const a = this.env(t, gain, 0.003, dur + 0.5);
      this.osc('sine', f, t, end).connect(a);
      const b = this.env(t, gain * 0.3, 0.002, 0.5);
      this.osc('sine', f * 2.76, t, t + 0.6).connect(b);
      a.connect(out); b.connect(out);
      return;
    }
    const fl = this.filter('lowpass', 500, 1);
    fl.frequency.setValueAtTime(400, t);
    fl.frequency.linearRampToValueAtTime(kind === 'stab' ? 2000 : 1400, t + 0.12);
    fl.frequency.exponentialRampToValueAtTime(600, end);
    const a = this.ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(gain, t + 0.05);
    a.gain.setValueAtTime(gain, t + dur * 0.6);
    a.gain.exponentialRampToValueAtTime(0.0001, end);
    this.osc('sawtooth', f, t, end).connect(fl);
    this.osc('sawtooth', f, t, end, 7).connect(fl);
    fl.connect(a).connect(out);
  }

  hit(t, out, gain) {
    const o = this.osc('sine', 110, t, t + 1.2);
    o.frequency.exponentialRampToValueAtTime(44, t + 0.3);
    o.connect(this.env(t, gain, 0.004, 1)).connect(out);
  }

  sfx_war(t, out) {
    const k = (this.key || 50) - 12;
    this.hit(t, out, 0.8);
    for (const iv of [0, 7, 12, 15]) this.stingTone(t, out, k + iv, 0.9, 0.12, 'stab');
  }

  sfx_peace(t, out) {
    const k = (this.key || 50) + 24;
    this.stingTone(t, out, k + 7, 1.2, 0.18, 'bell');
    this.stingTone(t + 0.22, out, k + 12, 1.6, 0.16, 'bell');
  }

  sfx_alliance(t, out) {
    const k = (this.key || 50) + 24;
    [0, 4, 7, 12].forEach((iv, i) => this.stingTone(t + i * 0.11, out, k + iv, 1.2, 0.13, 'bell'));
  }

  sfx_capital(t, out) {
    const k = (this.key || 50);
    this.hit(t, out, 0.9);
    this.sfx_gongCore(t, out, 0.35);
    [7, 5, 0].forEach((iv, i) => this.stingTone(t + 0.15 + i * 0.38, out, k + iv, 0.5, 0.12, 'horn'));
  }

  sfx_gongCore(t, out, gain) {
    const f = 92;
    [[1, 1], [1.48, 0.6], [2.0, 0.45], [2.76, 0.35], [3.9, 0.2]].forEach(([r, v]) => {
      const a = this.env(t, gain * v, 0.01, 3.5 / r);
      this.osc('sine', f * r, t, t + 4).connect(a).connect(out);
    });
  }

  sfx_death(t, out) { this.sfx_gongCore(t, out, 0.6); }

  sfx_revolt(t, out) {
    const k = (this.key || 50);
    const trem = this.osc('sine', 9, t, t + 1.8);
    const tg = this.ctx.createGain(); tg.gain.value = 0.5;
    const a = this.ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(0.12, t + 0.6);
    a.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
    const mod = this.ctx.createGain(); mod.gain.value = 0.5;
    trem.connect(tg).connect(mod.gain);
    for (const iv of [0, 1, 6]) {
      const fl = this.filter('lowpass', 1600);
      this.osc('sawtooth', mtof(k + 12 + iv), t, t + 1.8).connect(fl).connect(mod);
    }
    mod.connect(a).connect(out);
  }

  sfx_click(t, out) {
    const o = this.osc('sine', 1500, t, t + 0.05);
    o.frequency.exponentialRampToValueAtTime(900, t + 0.04);
    o.connect(this.env(t, 0.5, 0.001, 0.035)).connect(out);
  }

  sfx_select(t, out) {
    const o = this.osc('triangle', 520, t, t + 0.2);
    o.frequency.exponentialRampToValueAtTime(780, t + 0.06);
    o.connect(this.env(t, 0.5, 0.003, 0.16)).connect(out);
  }

  sfx_open(t, out) {
    const n = this.src(this.white, t, t + 0.3);
    const bp = this.filter('bandpass', 600, 1.4);
    bp.frequency.setValueAtTime(500, t);
    bp.frequency.exponentialRampToValueAtTime(1800, t + 0.2);
    n.connect(bp).connect(this.env(t, 0.35, 0.05, 0.18)).connect(out);
  }

  sfx_close(t, out) {
    const n = this.src(this.white, t, t + 0.3);
    const bp = this.filter('bandpass', 1600, 1.4);
    bp.frequency.setValueAtTime(1600, t);
    bp.frequency.exponentialRampToValueAtTime(500, t + 0.2);
    n.connect(bp).connect(this.env(t, 0.3, 0.04, 0.16)).connect(out);
  }

  // --- ambience ---------------------------------------------------------------------------
  startAmbience() {
    const ctx = this.ctx, t = ctx.currentTime;
    // Battle bed: low rumble of distant guns.
    this.battleGain = ctx.createGain(); this.battleGain.gain.value = 0;
    this.src(this.brown, t, 0, true).connect(this.filter('lowpass', 240)).connect(this.battleGain).connect(this.sfxBus);
    // Fire bed: hiss and crackle of burning cities.
    this.fireGain = ctx.createGain(); this.fireGain.gain.value = 0;
    const fh = this.filter('highpass', 1400);
    this.src(this.white, t, 0, true).connect(fh).connect(this.filter('bandpass', 3200, 0.6)).connect(this.fireGain).connect(this.sfxBus);
    // Sea wind: a soft, slowly swelling bed so the world never sounds dead.
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
    const wl = this.filter('lowpass', 420, 0.4);
    const swell = this.osc('sine', 0.07, t, t + 1e6);
    const sg = ctx.createGain(); sg.gain.value = 160;
    swell.connect(sg).connect(wl.frequency);
    this.src(this.brown, t, 0, true).connect(wl).connect(this.windGain).connect(this.sfxBus);
  }

  noteCapture(cell) {
    const v = this.view;
    if (!v || !this.ready) return;
    const x = (cell % 640) + 0.5, y = ((cell / 640) | 0) + 0.5;
    if (x >= v.x0 && x <= v.x1 && y >= v.y0 && y <= v.y1) this.viewCaptures++;
  }

  updateAmbience() {
    const g = this.game, ctx = this.ctx, t = ctx.currentTime, m = g.map;
    if (!m) return;
    const scale = m.cam.scale;
    const dt = Math.min(0.5, t - (this.lastAmb || t));
    this.lastAmb = t;
    const rate = this.viewCaptures / Math.max(0.05, dt);
    this.viewCaptures = 0;
    this.combat = this.combat * 0.9 + (g.paused ? 0 : rate) * 0.1;
    const zoom = clamp(0.3 + scale * 0.1, 0.3, 1);
    const speed = Math.max(1, g.speed || 1);
    const fight = clamp((this.combat / speed) / 40, 0, 1);
    this.fight = fight;
    this.battleGain.gain.setTargetAtTime(0.32 * fight * zoom, t, 0.6);
    // Distant artillery and rifle fire while fighting is on screen.
    if (fight > 0.05 && Math.random() < fight * 0.22 && this.liveVoices(t) < VOICE_MAX - 4) {
      this.voices.push(t + 0.9);
      this.distantGun(t + Math.random() * 0.05, fight * zoom);
    }
    let heat = 0;
    if (g.cities && this.view) {
      const v = this.view;
      for (const c of g.cities.burning) {
        if (c.x < v.x0 - 3 || c.x > v.x1 + 3 || c.y < v.y0 - 3 || c.y > v.y1 + 3) continue;
        heat += (c.fire / 3) * g.cities.heat(c);
      }
    }
    const fire = clamp(heat * 0.5, 0, 1) * clamp(0.2 + scale * 0.09, 0.2, 1);
    this.fireGain.gain.setTargetAtTime(0.14 * fire, t, 0.5);
    if (fire > 0.05 && Math.random() < fire * 0.3 && this.liveVoices(t) < VOICE_MAX - 6) {
      this.voices.push(t + 0.15);
      this.crackle(t, fire);
    }
    this.windGain.gain.setTargetAtTime(0.05 + 0.03 * clamp(scale / 6, 0, 1), t, 2);

  }

  distantGun(t, level) {
    const out = this.ctx.createGain();
    const pan = Math.random() * 1.4 - 0.7;
    if (this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = pan; out.connect(p).connect(this.sfxBus); } else out.connect(this.sfxBus);
    if (Math.random() < 0.55) {
      const o = this.osc('sine', 60 + Math.random() * 25, t, t + 0.9);
      o.frequency.exponentialRampToValueAtTime(32, t + 0.4);
      o.connect(this.env(t, 0.32 * level, 0.01, 0.7)).connect(out);
      const n = this.src(this.brown, t, t + 0.9);
      n.connect(this.filter('lowpass', 320)).connect(this.env(t, 0.35 * level, 0.01, 0.8)).connect(out);
    } else {
      const shots = 2 + Math.floor(Math.random() * 4);
      for (let k = 0; k < shots; k++) {
        const at = t + k * (0.07 + Math.random() * 0.12);
        const n = this.src(this.white, at, at + 0.08);
        n.connect(this.filter('bandpass', 900 + Math.random() * 600, 1.4)).connect(this.env(at, 0.12 * level, 0.001, 0.06)).connect(out);
      }
    }
  }

  crackle(t, level) {
    const pops = 1 + Math.floor(Math.random() * 3);
    for (let k = 0; k < pops; k++) {
      const at = t + Math.random() * 0.08;
      const n = this.src(this.white, at, at + 0.04);
      n.connect(this.filter('highpass', 2500)).connect(this.env(at, 0.18 * level, 0.001, 0.02 + Math.random() * 0.03)).connect(this.sfxBus);
    }
  }
}

// Wire the engine to the game: stingers for world events, a click for every button, a pluck
// when a country is selected.
export function attachAudio(game) {
  const audio = new AudioEngine(game);
  game.audio = audio;
  game.on('war', (war) => {
    const big = Math.max(game.nations[war.a]?.cells || 0, game.nations[war.b]?.cells || 0);
    if (big >= 120 || war.reason === 'god') audio.play('war');
  });
  game.on('peace', () => audio.play('peace'));
  game.on('alliance', (e) => { if (e.type === 'create') audio.play('alliance'); });
  game.on('capitalCaptured', ({ loser }) => { if (loser.cells >= 40) audio.play('capital'); });
  game.on('nationDied', ({ nation }) => { if ((nation.peakCells || 0) >= 60) audio.play('death'); });
  game.on('log', (e) => { if (e.type === 'revolt') audio.play('revolt'); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('button, .switch, [role="tab"]');
    if (b && !b.disabled) audio.play('click');
  }, true);
  return audio;
}
