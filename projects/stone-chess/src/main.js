import * as THREE from 'three';
import { Position, P, N, B, R, Q, K, START, mk, mFrom, mTo, mPromo, mFlag, name, think } from './engine.js';
import { ARMIES, Figure } from './figures.js';
import { Stage } from './stage.js';
import { FX } from './fx.js';
import { Director } from './battle.js';
import { play, unlock, setSound, hush, audio } from './sound.js';
/* global WORKER_SRC */
const $ = i => document.getElementById(i), V3 = THREE.Vector3, L = ' PNBRQK', RU = ['', 'Пешка', 'Конь', 'Слон', 'Ладья', 'Ферзь', 'Король'];
const PATH = { P: 'M24 8a7 7 0 0 1 4 12.7c5 3 6 8 6.500 13.300H38v6H10v-6h3.500C14 28.700 15 23.700 20 20.700A7 7 0 0 1 24 8z', R: 'M10 8h6v5h5V8h6v5h5V8h6v11l-4 3v12h4v6H10v-6h4V22l-4-3z', N: 'M14 40v-6c0-6 8-9 9-15l-6 4-5 4-4-4 4-9 8-6 1-4 4 4c9 1 14 10 14 20v12z', B: 'M24 5a3 3 0 0 1 2 5c5 4 8 8 8 13 0 4-2 7-5 9h-10c-3-2-5-5-5-9 0-5 3-9 8-13a3 3 0 0 1 2-5zM12 34h24v6H12z', Q: 'M8 14l8 8 3-13 5 12 5-12 3 13 8-8-4 20H12zM12 36h24v5H12z', K: 'M22 5h4v4h4v4h-4v4c8-3 14 1 14 7 0 4-3 7-5 10H13c-2-3-5-6-5-10 0-6 6-10 14-7v-4h-4V9h4zM12 36h24v5H12z' };
const svg = (t, c = '') => `<svg viewBox="0 0 48 48" class="${c}" aria-hidden="true"><path d="${PATH[t]}"/></svg>`;
const native = window.AndroidGame; // мост к Android: реклама и выход

// ---------- Настройки ----------
const KEY = 'stone-chess-1', load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const mem = load(), cfg = Object.assign({ me: 'rus', foe: 'europe', mode: 'ai', level: 1, color: 0, battles: 'full', sound: true, icons: false, turn: true }, mem.cfg); let saved = mem.game || null;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ cfg, game: saved })); } catch { /* память недоступна */ } };

// ---------- Сцена ----------
const stage = new Stage($('c')), fx = new FX(stage), dir = new Director(stage, fx), at = s => new V3((s & 7) - 3.5, 0, 3.5 - (s >> 4));
let pos = new Position(), map = new Map(), epoch = 0, sel = -1, legal = [], busy = false, over = null, playing = false, my = 0, taken = [[], []], dueling = false, top = false, lastCap = null;
const armyOf = side => side === my ? cfg.me : cfg.foe;
const icons = {}; function iconTex(t, side) { return icons[t + side] ??= (() => { const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'); g.beginPath(); g.arc(48, 48, 44, 0, 7); g.fillStyle = side ? 'rgba(24,26,34,.92)' : 'rgba(240,228,203,.95)'; g.fill(); g.lineWidth = 4; g.strokeStyle = side ? '#d07a3c' : '#7a5a2a'; g.stroke(); g.translate(14, 14); g.scale(1.42, 1.42); g.fillStyle = side ? '#f0a767' : '#33261a'; g.fill(new Path2D(PATH[t])); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; return x; })(); }
function spawn(s, code) {
  const t = L[code & 7], side = code >> 3, f = new Figure(armyOf(side), t, side); f.g.position.copy(at(s)); f.code = code;
  const i = new THREE.Sprite(new THREE.SpriteMaterial({ map: iconTex(t, side), depthTest: false, fog: false, toneMapped: false })); i.scale.setScalar(.5); i.position.y = f.height + .3; i.renderOrder = 9; f.icon = i; i.visible = cfg.icons || top; f.g.add(i);
  stage.s.add(f.g); map.set(s, f); dir.figs.push(f); return f;
}
function clearFigs() { for (const f of dir.figs) { f.icon.material.dispose(); f.dispose(); } dir.figs = []; map.clear(); }
function sync() { clearFigs(); for (let s = 0; s < 120; s++) if (!(s & 0x88) && pos.b[s]) spawn(s, pos.b[s]); stage.dirty = true; }
const showIcons = () => { for (const f of dir.figs) f.icon.visible = cfg.icons || top; };
function abort() { epoch++; dir.cancel(); dir.skipping = false; dir.slow = 1; dir.rate = 1; fx.fireOff?.(); fx.reset(); stage.free(); stage.redTo = 0; busy = dueling = false; $('skip').hidden = true; $('title').className = ''; }
function view() { stage.o.th = cfg.mode === 'duo' ? (cfg.turn && pos.t ? Math.PI : 0) : my ? Math.PI : 0; const a = stage.view.th, d = stage.o.th - a; stage.view.th = stage.o.th - Math.atan2(Math.sin(d), Math.cos(d)); Object.assign(stage.o, top ? { ph: 1.5, r: 12.6 } : { ph: .93, r: 12 }, { x: 0, y: .2, z: 0, lift: 0 }); }

// ---------- Соперник ----------
let worker, wid = 0, wait = {};
try { worker = new Worker(URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }))); worker.onmessage = e => { wait[e.data.id]?.(e.data.move); delete wait[e.data.id]; }; worker.onerror = () => { worker = null; for (const k in wait) wait[k](null); wait = {}; }; } catch { worker = null; }
const moves = () => pos.st.map(s => s[0]);
async function ask() { const h = moves(), lv = cfg.level; let m = null; if (worker) m = await new Promise(r => { wait[++wid] = r; worker.postMessage({ id: wid, fen: START, history: h, level: lv }); }); if (m == null) { await new Promise(r => setTimeout(r, 30)); m = think(START, h, Math.min(lv, 3)); } return m; }

// ---------- Ход ----------
const marks = () => { const l = pos.st.at(-1); stage.mark('last', l ? [mFrom(l[0]), mTo(l[0])] : []); stage.mark('check', playing && !over && pos.inCheck() ? [pos.kings[pos.t]] : []); };
function select(s) {
  if (sel >= 0 && map.get(sel)) map.get(sel).u.uGlow.value = .5; sel = s; const mv = s < 0 ? [] : legal.filter(m => mFrom(m) === s), hit = m => pos.b[mTo(m)] || mFlag(m) === 1;
  stage.mark('sel', s < 0 ? [] : [s]); stage.mark('move', [...new Set(mv.filter(m => !hit(m)).map(mTo))]); stage.mark('hit', [...new Set(mv.filter(hit).map(mTo))]);
  if (s >= 0) { const f = map.get(s); f.u.uGlow.value = 1.6; play('select'); if (f.kind === 'human' || f.kind === 'rider') dir.to(f, { head: [-.12, 0, 0], spine: [-.05, 0, 0] }, .15).then(() => dir.idle(f, .3)); }
}
async function exec(m) {
  const ep = epoch, me = pos.t, f = map.get(mFrom(m)), to = mTo(m), cs = mFlag(m) === 1 ? to + (me ? 16 : -16) : to, v = map.get(cs), dead = () => ep !== epoch; let bot = null;
  busy = true; select(-1); stage.mark('check', []); stage.redTo = 0; const prev = lastCap; pos.make(m); map.delete(mFrom(m)); if (v) map.delete(cs); map.set(to, f); over = pos.result(); store(); hud();
  if (playing && !over && cfg.mode === 'ai' && pos.t !== my) bot = ask();
  if (v) {
    taken[me].push(v.type); const rev = prev === v; lastCap = f; f.icon.visible = v.icon.visible = false;
    if (cfg.battles === 'off') { const d = at(cs).sub(f.g.position).setY(0).normalize(); await dir.face(f, at(cs), .15); if (dead()) return; await dir.slide(f, at(cs).addScaledVector(d, -.5), .25, 'in', f.type === 'N' ? .8 : 0); if (dead()) return; fx.shatter(v, d, 1); await dir.slide(f, at(to), .2); if (dead()) return; await dir.turn(f, dir.home(f), .2); }
    else { dueling = true; $('skip').hidden = false; document.body.classList.add('duel'); dir.rate = cfg.battles === 'short' ? 1.9 : 1; title(`${who(f)} — ${who(v)}`, 'names'); await dir.duel(f, v, { revenge: rev, short: cfg.battles === 'short' }); if (dead()) return; dueling = false; dir.skipping = false; dir.rate = 1; $('skip').hidden = true; document.body.classList.remove('duel'); if (cs !== to) await dir.walk(f, at(to)); }
    if (dead()) return; dir.figs = dir.figs.filter(x => x !== v); v.icon.material.dispose(); v.dispose();
  } else { lastCap = null; if (mFlag(m) === 2) { const [a, z] = to > mFrom(m) ? [to + 1, to - 1] : [to - 2, to + 1], r = map.get(a); map.delete(a); map.set(z, r); await Promise.all([dir.move(f, at(to)), dir.wait(.35).then(() => dir.slide(r, at(z), .8, 'io', f.army === 'rus' ? 0 : 0))]); } else await dir.move(f, at(to)); }
  if (dead()) return;
  if (mPromo(m)) { const n = await dir.promote(f, () => spawn(to, mPromo(m) | me << 3)); if (dead()) return; dir.figs = dir.figs.filter(x => x !== f); f.icon.material.dispose(); f.dispose(); lastCap = v ? n : null; }
  showIcons(); marks(); hud();
  if (over) return finish(ep);
  if (pos.inCheck()) { stage.redTo = 1; title('Шах!', 'big'); await dir.alarm(map.get(pos.kings[pos.t])); if (dead()) return; }
  if (cfg.mode === 'duo') view();
  busy = false; next(bot);
}
const who = f => ARMIES[f.army].who['PNBRQK'.indexOf(f.type)].replace(/^./, c => c.toUpperCase());
async function next(bot) {
  legal = pos.legal(); hud(); if (cfg.mode !== 'ai' || pos.t === my || !playing) return;
  const ep = epoch; busy = true; const m = await (bot || ask()); if (ep !== epoch) return; exec(legal.includes(m) ? m : legal[0]);
}
async function finish(ep) {
  busy = true; const win = pos.t ^ 1; saved = null; save();
  if (over === 'mate') { title('Мат!', 'big'); await dir.mate(map.get(pos.kings[pos.t]), dir.figs.filter(f => f.side === pos.t)); if (ep !== epoch) return; play(cfg.mode === 'duo' || win === my ? 'win' : 'lose'); }
  const t = { stalemate: 'Пат: у соперника нет ходов', repeat: 'Позиция повторилась трижды', fifty: '50 ходов без взятий и ходов пешками', material: 'Не хватает фигур для мата' }[over];
  $('eh').textContent = over !== 'mate' ? 'Ничья' : cfg.mode === 'duo' ? (win ? 'Победили чёрные' : 'Победили белые') : win === my ? 'Победа!' : 'Поражение';
  $('et').textContent = t || `${ARMIES[armyOf(win)].name} побеждает на ${Math.ceil(pos.st.length / 2)}-м ходу`; panel('end');
}
let tt; function title(s, c = '') { const e = $('title'); e.textContent = s; e.className = ''; void e.offsetWidth; e.className = 'on ' + c; clearTimeout(tt); tt = setTimeout(() => { e.className = ''; }, 2100); }
dir.onTitle = s => title(s, 'big rage');
function store() { saved = over ? null : { m: moves(), me: cfg.me, foe: cfg.foe, mode: cfg.mode, level: cfg.level, my }; save(); }

// ---------- Партия ----------
function start(resume) {
  abort(); unlock(); if (resume) { Object.assign(cfg, { me: resume.me, foe: resume.foe, mode: resume.mode, level: resume.level }); my = resume.my; } else my = cfg.mode === 'duo' ? 0 : cfg.color === 2 ? Math.random() * 2 | 0 : cfg.color;
  pos = new Position(); taken = [[], []]; lastCap = null; over = null; for (const m of resume?.m || []) { const c = mFlag(m) === 1 ? P : pos.b[mTo(m)] & 7; if (c) taken[pos.t].push(L[c]); if (!pos.make(m)) break; }
  playing = true; sync(); marks(); select(-1); view(); panel(null); save(); play('thud'); if (pos.inCheck()) stage.redTo = 1; next();
}
function undo() {
  if (!playing || !pos.st.length || (cfg.mode === 'ai' && pos.st.length < 2 && pos.t !== my)) return; const n = cfg.mode === 'ai' ? (pos.t === my ? 2 : 1) : 1; if (pos.st.length < n) return;
  abort(); const h = moves().slice(0, -n); pos = new Position(); taken = [[], []]; for (const m of h) { const c = mFlag(m) === 1 ? P : pos.b[mTo(m)] & 7; if (c) taken[pos.t].push(L[c]); pos.make(m); } over = null; lastCap = null; sync(); marks(); select(-1); view(); panel(null); store(); next();
}
// Меню: обе выбранные армии стоят друг против друга, каждая тройкой
const HEROES = [['K', .5, .3], ['N', 1.42, -.75], ['P', 1.3, .62], ['Q', .62, -1.05], ['R', 2.55, -.5], ['B', 2.3, .85]];
function showcase() { clearFigs(); for (const side of [0, 1]) HEROES.forEach(([t, x, z], i) => { const f = spawn(side * 16 + i, L.indexOf(t) | side << 3), k = side ? 1 : -1; f.detail(true); f.g.position.set(k * x, 0, z); f.g.rotation.y = -k * .55; }); stage.dirty = true; }
function toMenu() { abort(); playing = false; over = null; select(-1); pos = new Position(); my = 0; showcase(); marks(); view(); const nw = innerWidth < innerHeight; Object.assign(stage.o, nw ? { ph: .16, r: 8.5 / stage.fit, y: .86, lift: .28, th: 0 } : { r: 6.4, x: 1.5, y: .6, ph: .2 }); panel('menu'); menu(); }

// ---------- Интерфейс ----------
const panels = ['menu', 'end', 'promo', 'opts', 'priv']; let shown = null;
function panel(p) { shown = p; for (const x of panels) $(x).hidden = x !== p; $('hud').hidden = !playing; document.body.classList.remove('duel'); native?.banner?.(p === 'menu'); }
function hud() {
  const val = { P: 1, N: 3, B: 3, R: 5, Q: 9 }, ord = 'QRBNP', d = [0, 1].map(s => taken[s].reduce((a, t) => a + val[t], 0)), b = cfg.mode === 'duo' && cfg.turn ? pos.t : my;
  for (const [id, s] of [['rowT', b ^ 1], ['rowB', b]]) { const on = playing && !over && pos.t === s; $(id).className = 'row' + (on ? ' on' : ''); $(id).innerHTML = `<i class="s${s}"></i><b>${ARMIES[armyOf(s)].name}</b><span>${on ? (cfg.mode === 'ai' && s !== my ? 'обдумывает ход' : 'ваш ход') : ''}</span><em class="s${s ^ 1}">${[...taken[s]].sort((x, y) => ord.indexOf(x) - ord.indexOf(y)).map(t => svg(t)).join('')}${d[s] > d[s ^ 1] ? '+' + (d[s] - d[s ^ 1]) : ''}</em>`; }
}
const seg = (id, key, list) => { $(id).innerHTML = list.map(([v, t]) => `<button type="button" data-k="${key}" data-v="${v}" aria-pressed="${cfg[key] === v}">${t}</button>`).join(''); };
function menu() {
  const a = Object.entries(ARMIES).map(([k, x]) => [k, `<i style="background:${x.cloth[0]}"></i>${x.name}`]); seg('mMe', 'me', a); seg('mFoe', 'foe', a); seg('mMode', 'mode', [['ai', 'С компьютером'], ['duo', 'Вдвоём']]);
  seg('mLevel', 'level', [[0, 'Новичок'], [1, 'Любитель'], [2, 'Игрок'], [3, 'Мастер'], [4, 'Гроссмейстер']]); seg('mColor', 'color', [[0, 'Белыми'], [1, 'Чёрными'], [2, 'Случайно']]); $('aiOnly').hidden = cfg.mode !== 'ai'; $('cont').hidden = !saved; $('meL').textContent = cfg.mode === 'ai' ? 'Ваша армия' : 'Белые'; $('foeL').textContent = cfg.mode === 'ai' ? 'Армия соперника' : 'Чёрные';
}
function opts() { seg('oBat', 'battles', [['full', 'Полные'], ['short', 'Быстрые'], ['off', 'Без боёв']]); const yn = [[true, 'Да'], [false, 'Нет']]; seg('oSnd', 'sound', yn); seg('oIco', 'icons', yn); seg('oTurn', 'turn', yn); }
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; unlock();
  if (b.dataset.k) { const k = b.dataset.k; let v = b.dataset.v; v = v === 'true' ? true : v === 'false' ? false : k === 'level' || k === 'color' ? +v : v; cfg[k] = v; save(); play('select'); if (shown === 'menu') { menu(); if (k === 'me' || k === 'foe') { showcase(); play('thud'); fx.dust(new V3(k === 'me' ? -1.2 : 1.2, .1, 0), 14, 1.6); } } else opts(); if (k === 'sound') setSound(v); if (k === 'icons') showIcons(); if (k === 'turn' && playing) view(); return; }
  if (b.dataset.p) return promoPick?.(+b.dataset.p);
  ({ go: () => start(), cont: () => start(saved), again: () => { native?.pause?.(); start(); }, home: () => { native?.pause?.(); toMenu(); }, bMenu: () => toMenu(), bUndo: undo, uEnd: undo, bView: () => { top = !top; b.setAttribute('aria-pressed', top); view(); showIcons(); }, bOpts: () => { opts(); panel(shown === 'opts' ? null : 'opts'); }, oOpen: () => { opts(); panel('opts'); }, oPriv: () => { panel('priv'); $('priv').scrollTop = 0; }, pClose: () => { opts(); panel('opts'); }, oClose: () => panel(playing ? (over ? 'end' : null) : 'menu'), skip: () => { dir.skipping = true; } })[b.id]?.();
});
let promoPick = null;
async function choose(list) {
  if (list.length === 1) return exec(list[0]); $('pList').innerHTML = [Q, N, R, B].map(t => `<button type="button" data-p="${t}">${svg(L[t])}${RU[t]}</button>`).join(''); panel('promo');
  const ep = epoch, t = await new Promise(r => { promoPick = r; }); promoPick = null; if (ep !== epoch) return; panel(null); exec(list.find(m => mPromo(m) === t));
}
// ---------- Касания: выбор, вращение, масштаб ----------
const pt = new Map(); let drag = 0, pinch = 0;
// Ближайшая к пальцу цель на экране: своя фигура или доступная клетка (высокие статуи не перехватывают касание)
function pick(x, y) {
  const scr = (s, h) => { const v = at(s).setY(h).project(stage.cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }, can = new Set(legal.map(mFrom)), goal = new Set(sel < 0 ? [] : legal.filter(m => mFrom(m) === sel).map(mTo)); let best = -1, bd = 1e9;
  for (const s of new Set([...goal, ...map.keys()])) {
    const f = map.get(s), own = f && f.side === pos.t; if (!own && !goal.has(s)) continue;
    const p = scr(s, f ? f.height * .3 : 0), u = Math.abs(scr(s + ((s & 7) < 7 ? 1 : -1), 0)[0] - scr(s, 0)[0]) || 40, w = Math.abs(scr(s + (s < 112 ? 16 : -16), 0)[1] - scr(s, 0)[1]) || 40, d = Math.hypot((x - p[0]) / Math.max(u, 24), (y - p[1]) / Math.max(w, 24)) * (goal.has(s) ? .85 : can.has(s) ? 1 : 1.4);
    if (d < bd) { bd = d; best = s; }
  }
  return bd < .95 ? best : -1;
}
function tap(x, y) {
  if (dueling) { dir.skipping = true; return; } if (!playing || busy || over || shown) return; const s = pick(x, y);
  const l = sel < 0 ? [] : legal.filter(m => mFrom(m) === sel && mTo(m) === s); if (l.length) return choose(l);
  select(s === sel ? -1 : s);
}
const cv = $('c');
cv.addEventListener('pointerdown', e => { unlock(); pt.set(e.pointerId, [e.clientX, e.clientY]); cv.setPointerCapture?.(e.pointerId); if (pt.size === 1) drag = 0; else drag = 99; pinch = 0; });
cv.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; drag += Math.abs(dx) + Math.abs(dy); if (pt.size === 1 && drag > 9 && !shown) { const v = stage.o; v.th -= dx * .006; v.ph = Math.min(1.5, Math.max(.28, v.ph + dy * .005)); } p[0] = e.clientX; p[1] = e.clientY; if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) stage.o.r = Math.min(17, Math.max(5, stage.o.r * pinch / d)); pinch = d; } });
const up = e => { if (pt.delete(e.pointerId) && drag <= 9 && e.type === 'pointerup') tap(e.clientX, e.clientY); pinch = 0; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('wheel', e => { e.preventDefault(); stage.o.r = Math.min(17, Math.max(5, stage.o.r * (1 + e.deltaY * .001))); }, { passive: false });
addEventListener('resize', () => stage.resize()); document.addEventListener('visibilitychange', () => { hush(document.hidden); last = performance.now(); });
// Кнопка «Назад» в Android: true — обработано игрой
window.onBack = () => { if (dueling) dir.skipping = true; else if (shown === 'priv') $('pClose').click(); else if (shown === 'opts') $('oClose').click(); else if (shown === 'promo') { epoch++; promoPick?.(0); panel(null); busy = false; select(-1); } else if (playing) toMenu(); else return false; return true; };
window.onPauseGame = h => hush(h);

// ---------- Цикл ----------
let last = performance.now(), slowN = 0, frames = 0;
function frame(now) {
  requestAnimationFrame(frame); if (document.hidden) return; const active = dir.busy || shown === 'menu' || stage.cine || stage.mix || pt.size || fx.on || Math.abs(stage.o.th - stage.view.th) > .002; if (!active && now - last < 30) return; // в покое 30 кадров — бережём батарею
  const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; if (shown === 'menu') stage.o.th += dt * .12; dir.update(dt); fx.on = fx.update(dt * (dir.skipping ? 1 : dir.slow)); if (fx.on) stage.dirty = true; stage.update(dt); stage.render();
  if (active && ++frames > 20) { slowN = slowN * .95 + raw * .05; if (slowN > .034 && stage.dpr > .9 && frames > 90) { stage.dpr = Math.max(.85, stage.dpr * .85); stage.resize(); frames = 20; slowN = .02; } }
}
audio.on = cfg.sound; toMenu(); stage.view = { ...stage.o }; { const f = dir.figs[0], m = new THREE.Mesh(f.bp.pieces[0].geo, fx.stone(f)); m.scale.setScalar(.001); stage.s.add(m); stage.render(); stage.s.remove(m); } // прогрев шейдеров
$('load').remove(); requestAnimationFrame(frame);
window.__g = { get pos() { return pos; }, get busy() { return busy; }, get dueling() { return dueling; }, get over() { return over; }, get map() { return map; }, stage, fx, dir, cfg, start, exec, tap, at, sq: name, legalMoves: () => pos.legal(), setPos(fen) { abort(); pos = new Position(fen); over = null; playing = true; sync(); marks(); panel(null); legal = pos.legal(); view(); }, spawn, armies: (a, b) => { cfg.me = a; cfg.foe = b; } };
