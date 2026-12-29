// Все звуки синтезируются на лету — сторонних аудиофайлов нет.
let ac, out, nb, drone; export const audio = { on: true };
export function unlock() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
    out = ac.createDynamicsCompressor(); const g = ac.createGain(); g.gain.value = .9; out.connect(g).connect(ac.destination);
    nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; ambient(); }
  if (ac.state === 'suspended') ac.resume();
}
export function hush(h) { if (ac) h ? ac.suspend() : audio.on && ac.resume(); }
export function setSound(v) { audio.on = v; if (drone) drone.gain.setTargetAtTime(v ? .05 : 0, ac.currentTime, .3); }
const env = (g, t, a, v, d) => { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
function noise(t, v, d, type, f0, f1, q = 1, a = .003) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); env(g, t, a, v, d); s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + a + d + .05); }
function tone(t, v, d, type, f0, f1 = f0, a = .003) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); env(g, t, a, v, d); o.connect(g).connect(out); o.start(t); o.stop(t + a + d + .05); }
function ambient() { drone = ac.createGain(); drone.gain.value = audio.on ? .05 : 0; drone.connect(ac.destination); const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 240; f.connect(drone); for (const [h, v] of [[55, .5], [82.4, .3], [110.3, .2], [130.8, .12]]) { const o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = h; g.gain.value = v; l.frequency.value = .05 + Math.random() * .08; lg.gain.value = v * .6; l.connect(lg).connect(g.gain); o.connect(g).connect(f); o.start(); l.start(); } }
const R = (a, b) => a + Math.random() * (b - a);
const FX = {
  step: t => { noise(t, .35, .14, 'lowpass', 420, 90); tone(t, .4, .13, 'sine', R(75, 95), 42); },
  drag: t => { noise(t, .16, .5, 'bandpass', 300, 180, 1.2, .08); },
  hoof: t => { noise(t, .3, .06, 'bandpass', 1300, 700, 2); tone(t, .3, .08, 'sine', 170, 70); },
  swing: t => noise(t, .3, .22, 'bandpass', 500, 1900, 1.4, .07),
  clang: t => { for (const f of [523, 1187, 1723, 2741, 3890]) tone(t, .09, R(.25, .6), 'triangle', f * R(.94, 1.06)); noise(t, .35, .05, 'highpass', 2500, 2500); },
  thud: t => { tone(t, .8, .28, 'sine', 120, 34); noise(t, .5, .16, 'lowpass', 900, 120); },
  crack: t => { for (let i = 0; i < 5; i++) noise(t + i * R(.012, .04), .35, .05, 'bandpass', R(900, 3000), 500, 2); },
  crash: t => { tone(t, .9, .5, 'sine', 100, 28); noise(t, .8, .55, 'lowpass', 2600, 120); for (let i = 0; i < 14; i++) noise(t + .05 + Math.random() ** 2 * 1.1, R(.08, .3), .06, 'bandpass', R(500, 2600), 350, 2.5); },
  roll: t => { for (let i = 0; i < 6; i++) { tone(t + i * .13, .25 / (1 + i * .4), .07, 'sine', 190, 90); noise(t + i * .13, .15 / (1 + i * .4), .04, 'bandpass', 900, 500, 2); } },
  thunder: t => { noise(t, 1, .12, 'highpass', 1800, 700); noise(t + .03, .9, 1.5, 'lowpass', 1300, 60); tone(t, .7, .9, 'sawtooth', 90, 26); },
  magic: t => { [392, 523, 659, 988].forEach((f, i) => tone(t + i * .07, .12, .7, 'sine', f, f * 1.02, .05)); noise(t, .1, .8, 'bandpass', 1500, 5000, 5, .2); },
  ice: t => { for (let i = 0; i < 9; i++) tone(t + i * .035, .08, .4, 'sine', R(1800, 4800)); noise(t, .18, .5, 'highpass', 3000, 7000, 1, .1); },
  roar: t => { tone(t, .4, .8, 'sawtooth', 130, 62, .1); noise(t, .5, .8, 'bandpass', 420, 210, 2.5, .1); },
  trumpet: t => { tone(t, .25, .7, 'sawtooth', 330, 620, .08); tone(t, .16, .7, 'square', 335, 600, .08); },
  neigh: t => { for (let i = 0; i < 9; i++) tone(t + i * .06, .13, .07, 'sawtooth', 900 - i * 45 + (i % 2) * 160, 720 - i * 40, .01); },
  heart: t => { tone(t, .9, .16, 'sine', 64, 40); tone(t + .23, .65, .18, 'sine', 56, 36); },
  arrow: t => { noise(t, .3, .2, 'highpass', 1500, 5000, 1, .01); tone(t, .12, .1, 'triangle', 300, 140); },
  select: t => { tone(t, .14, .16, 'sine', 220, 330); noise(t, .1, .15, 'bandpass', 600, 300, 2); },
  win: t => [196, 247, 294, 392, 494].forEach((f, i) => { tone(t + i * .14, .2, 1.4, 'triangle', f, f, .03); tone(t + i * .14, .08, 1.2, 'sawtooth', f / 2, f / 2, .05); }),
  lose: t => [294, 277, 233, 196, 147].forEach((f, i) => tone(t + i * .26, .2, 1, 'triangle', f, f * .99, .04)),
};
export function play(n, delay = 0) { if (ac && audio.on && ac.state === 'running') FX[n](ac.currentTime + delay + .005); }
