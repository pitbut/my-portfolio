/* Игра: ход партии, анимация, управление, сохранение. Правила — в engine.js. */
(function () {
  'use strict';
  const $ = i => document.getElementById(i), E = Engine, N = LEVELS.length;
  const WORLDS = [
    { n: 'Склад', bg: '#e9774b', floor: '#f8e2c4', floor2: '#f1d5b0', wall: '#7c2f22', cap: '#a8452f', tips: ['Стрелки или свайп двигают робота. Толкните ящик на метку, потом выйдите в открытую дверь.', 'Тянуть ящик нельзя, только толкать. Ошиблись — отмените ход.', 'Ящик в углу уже не достать: думайте на шаг вперёд.'] },
    { n: 'Ледник', bg: '#2f7fb8', floor: '#e9f1f3', floor2: '#dbe8ec', wall: '#17486f', cap: '#226392', tips: ['Лёд: и ящик, и робот скользят, пока не упрутся.', 'На льду остановиться помогает стена или другой ящик.'] },
    { n: 'Кузница', bg: '#7a2a2c', floor: '#d8c3b4', floor2: '#ccb4a4', wall: '#34151a', cap: '#54232a', tips: ['Огонь опасен для робота и сжигает ящики. Потушите его: толкните туда бочку с водой.', 'Тушить придётся не каждый огонь. Не потратьте бочку зря.'] },
    { n: 'Шахта', bg: '#8a6a4c', floor: '#dcc8a6', floor2: '#d0ba95', wall: '#43342a', cap: '#614b3b', tips: ['Яму можно засыпать: столкните в неё ящик и идите по нему.', 'Лишний ящик нужен для ямы, остальные — для меток.'] },
    { n: 'Конвейер', bg: '#dcae2a', floor: '#eceee8', floor2: '#dfe2da', wall: '#4a4a46', cap: '#66665f', tips: ['Лента везёт робота и ящики по стрелкам до конца.', 'Против ленты не пойти, но её можно пересечь или занять ящиком.'] },
    { n: 'Шлюзы', bg: '#1f8a86', floor: '#e2eee6', floor2: '#d3e4da', wall: '#11504f', cap: '#1b6b69', tips: ['Решётка открыта, пока на кнопке стоит ящик или робот.', 'Оставьте ящик на кнопке, чтобы пройти за решётку самому.'] },
    { n: 'Красильня', bg: '#d9678f', floor: '#fdeee6', floor2: '#f8e0d6', wall: '#7c2a55', cap: '#a03c70', tips: ['Красный ящик с треугольником — на красную метку, синий с кругом — на синюю.', 'На метку с ромбом подойдёт любой ящик.'] },
    { n: 'Телепорты', bg: '#5a4db5', floor: '#e6e2f6', floor2: '#d9d3f0', wall: '#2b2366', cap: '#40368a', tips: ['Телепорт переносит робота и ящик ко второму кольцу.', 'Если второе кольцо занято, перенос не сработает.'] },
    { n: 'Руины', bg: '#7d9a5b', floor: '#ece6cc', floor2: '#e0d9ba', wall: '#4c5c3b', cap: '#677a50', tips: ['Треснувшая плита выдержит робота один раз. Шипы выходят на каждый третий ход.', 'Стойте на шипах, только когда они спрятаны.'] },
    { n: 'Хранилище', bg: '#39414f', floor: '#d3d8de', floor2: '#c5cbd3', wall: '#14181f', cap: '#262d38', tips: ['Здесь вместе всё, что вы уже видели.'] }
  ];
  const STAR = '<path d="m12 2.500 2.900 6.100 6.700.8-5 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600-5-4.600 6.700-.8z"/>';
  const DV = [[0, -1], [1, 0], [0, 1], [-1, 0]];

  /* ---------- сохранение ---------- */
  const KEY = 'kladovshik-v1';
  let save = { best: {}, stars: {}, last: 1, path: '', hinted: false, view: '3d', mute: false };
  try { save = Object.assign(save, JSON.parse(App.load() || localStorage.getItem(KEY)) || {}); } catch (e) { /* без сохранения */ }
  const store = () => { const s = JSON.stringify(save); App.save(s); try { localStorage.setItem(KEY, s); } catch (e) { /* хранилище закрыто */ } };
  const opened = () => Math.min(N, Math.max(0, ...Object.keys(save.best).map(Number)) + 3); // можно пропустить пару трудных

  /* ---------- звук ---------- */
  let ac = null;
  function tone(f, to, dur, type, vol) { if (save.mute || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(vol || .1, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(ac.destination); o.start(); o.stop(t + dur); }
  function noise(dur, fr, vol) { if (save.mute || !ac) return; const n = ac.sampleRate * dur | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = fr; g.gain.value = vol; s.connect(f).connect(g).connect(ac.destination); s.start(); }
  const SND = {
    step: () => tone(190, 150, .05, 'triangle', .05), push: () => noise(.12, 500, .25), slide: () => noise(.1, 2400, .05), fill: () => { noise(.3, 260, .6); tone(110, 50, .25, 'sine', .25); },
    douse: () => noise(.6, 3800, .2), burn: () => noise(.5, 1100, .3), tp: () => tone(280, 1100, .2, 'sine', .1), crack: () => noise(.2, 800, .3), die: () => tone(330, 60, .5, 'sawtooth', .09),
    goal: () => { tone(520, 525, .12, 'triangle', .12); setTimeout(() => tone(780, 785, .18, 'triangle', .12), 90); }, door: () => [392, 494, 587, 784].forEach((f, i) => setTimeout(() => tone(f, f, .22, 'triangle', .11), i * 80)), bump: () => tone(90, 70, .06, 'square', .04)
  };
  const wake = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { /* без звука */ } };

  /* ---------- модель сцены, общая для 2D и 3D ---------- */
  let n = 1, L, S, hist = [], path = '', segs = [], clock = 0, busy = false, queue = [], over = false, yaw = 0, hinted = false, solve = null, solPath = null, turns = 0;
  const v = { time: 0, gate: 0, door: 0, spike: 0, parts: [], hint: null, crates: [], robot: null, m: null };
  v.tile = i => { const k = L.mi[i], c = L.t[i]; if (k < 0) return c; const q = v.m[k]; return q === 0 ? c : q === 1 ? '.' : 'O'; };
  v.pressed = i => S[0] === i || E.crateAt(L, S, i) >= 0;
  const X = i => i % L.w, Y = i => i / L.w | 0;
  function sync() { // поставить картинку точно по состоянию
    segs = []; busy = false; v.m = S.slice(2 + L.nc);
    v.crates.forEach((e, k) => { const p = S[2 + k]; e.gone = p === E.GONE; if (!e.gone) { e.x = X(p); e.y = Y(p); } e.h = 0; e.s = 1; e.on = !e.gone && L.goals.includes(p) && E.goalOk(L, S, p); });
    Object.assign(v.robot, { x: X(S[0]), y: Y(S[0]), h: 0, s: 1, moving: false });
  }
  function burst(x, y, cols, k, up) { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; for (let i = 0; i < k; i++) v.parts.push({ x: x + (Math.random() - .5) * .6, y: y + (Math.random() - .5) * .6, h: .1 + Math.random() * .4, vx: (Math.random() - .5) * 2, vy: (Math.random() - .5) * 2, vh: Math.random() * up, life: .4 + Math.random() * .6, size: .06 + Math.random() * .1, col: cols[i % cols.length], g: up > 2.5 ? 6 : 0 }); }

  const views = { '2d': new View2D($('c2')) };
  try { if (window.THREE) views['3d'] = new View3D($('c3')); } catch (e) { /* нет WebGL */ }
  let view = null;
  function setView(k) {
    if (k === '3d' && !views['3d']) { k = '2d'; toast('Этот браузер не показывает 3D, включён вид сверху.'); }
    save.view = k; store(); view = views[k]; $('c3').hidden = k !== '3d'; $('c2').hidden = k !== '2d'; $('btn-view').textContent = k === '3d' ? '2D' : '3D'; $('btn-view').setAttribute('aria-label', k === '3d' ? 'Включить вид 2D' : 'Включить вид 3D'); $('btn-rot').hidden = k !== '3d'; view.resize();
  }

  function open(k, keep) {
    n = Math.min(N, Math.max(1, k)); L = E.load(LEVELS[n - 1]); S = L.start.slice(); hist = []; path = ''; queue = []; over = false; hinted = false; solve = null; v.hint = null; v.parts = []; yaw = turns = 0;
    const w = WORLDS[(n - 1) / 10 | 0], i = (n - 1) % 10; v.L = L; v.pal = w;
    v.wall = L.t.map((c, q) => { if (c === 'D') return true; if (c !== '#') return false; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const x = X(q) + dx, y = Y(q) + dy; if (x >= 0 && y >= 0 && x < L.w && y < L.h && L.t[y * L.w + x] !== '#') return true; } return false; });
    v.crates = L.types.map(type => ({ type })); v.robot = { ang: Math.PI }; v.gate = v.door = v.spike = 0;
    // Состояния вдоль готового решения: подсказка по ним мгновенная
    solPath = new Map(); let s = L.start; for (const ch of LEVELS[n - 1].sol) { solPath.set(s.join(), 'URDL'.indexOf(ch)); s = E.step(L, s, 'URDL'.indexOf(ch)); }
    if (keep) for (const ch of keep) { const q = E.step(L, S, 'URDL'.indexOf(ch)); if (!q || L.res) break; hist.push(S); S = q; path += ch; }
    sync(); document.body.style.setProperty('--bg', w.bg); App.color(w.bg);
    $('num').textContent = n; $('world').textContent = w.n; $('tip').textContent = w.tips[i] || '';
    for (const q in views) views[q].build(v); if (views['3d']) views['3d'].setYaw(0); view && view.resize(); hud();
  }
  function hud() { $('moves').textContent = path.length; const b = save.best[n]; $('par').textContent = 'ходов, минимум ' + LEVELS[n - 1].sol.length + (b ? ', ваш рекорд ' + b : ''); $('btn-undo').disabled = !hist.length; if (!over) { save.last = n; save.path = path; save.hinted = hinted; store(); } }

  /* ---------- ход ---------- */
  function press(d) { wake(); if (!$('intro').hidden) { start(); return; } if (over || document.querySelector('dialog[open]')) return; if (save.view === '3d') d = (d + yaw) % 4; if (busy) { if (queue.length < 2) queue.push(d); } else go(d); }
  function go(d) {
    const ev = [], q = E.step(L, S, d, ev); v.robot.want = d; v.hint = null; solve = null;
    if (!q) { SND.bump(); segs = [{ e: v.robot, k: 'bump', t: 0, x: v.robot.x, y: v.robot.y, d, len: .8 }]; clock = 0; busy = true; return; }
    const res = L.res, was = E.done(L, S); hist.push(S); S = q; path += 'URDL'[d]; hud();
    segs = ev.map(e => ({ ...e, e: e.id < 0 ? v.robot : v.crates[e.id], len: e.k === 'm' ? 1 : e.k === 'die' ? 3 : e.k === 'crack' ? .5 : 1.6 })); clock = 0; busy = true;
    // Телепорт и падение длиннее шага: сдвигаем следующие отрезки того же предмета
    for (const e of new Set(segs.map(x => x.e))) { let at = 0; for (const x of segs.filter(x => x.e === e && x.k !== 'crack')) { x.t = Math.max(x.t, at); at = x.t + x.len; } }
    if (!was && E.done(L, S)) segs.after = () => { SND.door(); burst(X(L.door), Y(L.door), ['#5fe08d', '#ffc531', '#fff'], 24, 4); };
    segs.res = res;
  }
  const ease = t => t * t * (3 - 2 * t);
  function begin(x) {
    x.x0 = x.e.x; x.y0 = x.e.y; x.on = true;
    if (x.k === 'm') { if (x.slide) SND.slide(); else if (x.push && x.id >= 0) SND.push(); else if (x.id < 0 && !x.push) SND.step(); if (x.id >= 0) x.e.on = false; } else if (SND[x.k]) SND[x.k]();
    if (x.k === 'crack') { v.m[L.mi[x.to]] = 2; burst(X(x.to), Y(x.to), ['#8b7a66', '#5b4b3d'], 10, 2); }
    if (x.k === 'burn') burst(x.x0, x.y0, ['#ff7a1c', '#ffd34a', '#3a2a22'], 26, 3); if (x.k === 'douse') burst(x.x0, x.y0, ['#ffffff', '#c8f1ff', '#8fe6df'], 30, 2.4); if (x.k === 'tp') burst(x.x0, x.y0, ['#b07bff', '#f0e4ff'], 12, 2);
  }
  function animate(dt) {
    if (!busy) return;
    clock += dt / (queue.length ? .055 : .105); let end = 0;
    v.robot.moving = false;
    for (const x of segs) {
      end = Math.max(end, x.t + x.len); if (clock < x.t || x.fin) continue; if (!x.on) begin(x);
      const f = Math.min(1, (clock - x.t) / x.len), e = x.e;
      if (x.k === 'm') { const q = x.slide ? f : ease(f); e.x = x.x0 + (X(x.to) - x.x0) * q; e.y = x.y0 + (Y(x.to) - x.y0) * q; if (e === v.robot) e.moving = f < 1; }
      else if (x.k === 'bump') { const q = Math.sin(f * Math.PI) * .09; e.x = x.x + DV[x.d][0] * q; e.y = x.y + DV[x.d][1] * q; }
      else if (x.k === 'fill') { e.h = -.98 * f * f; if (f === 1) { v.m[L.mi[x.to]] = 1; e.gone = true; burst(e.x, e.y, ['#b69a78', '#8b7a66'], 12, 2); } }
      else if (x.k === 'douse' || x.k === 'burn') { e.s = 1 - f; if (f > .6 && x.k === 'douse') v.m[L.mi[x.to]] = 1; if (f === 1) e.gone = true; }
      else if (x.k === 'tp') { e.s = Math.abs(1 - 2 * f); if (f > .5) { e.x = X(x.to); e.y = Y(x.to); } }
      else if (x.k === 'die') { if (x.by === 'O') e.h = -1.1 * f * f; else if (x.by === 'f') { e.s = 1 - .9 * f; if (Math.random() < .3) burst(e.x, e.y, ['#ff7a1c', '#ffd34a'], 2, 3); } else e.h = Math.sin(f * Math.PI) * .9; if (x.by !== 'O') e.ang += dt * 14; }
      if (f === 1) x.fin = true;
    }
    if (clock >= end) {
      const { res, after } = segs, moved = new Set(segs.map(x => x.id));
      if (res === 2) { toast('Робот погиб. Ход отменён.'); S = hist.pop(); path = path.slice(0, -1); queue = []; sync(); hud(); return; }
      sync(); v.crates.forEach((c, k) => { if (c.on && moved.has(k)) { SND.goal(); burst(c.x, c.y, ['#5fe08d', '#fff'], 10, 3); } });
      if (after) after(); if (res === 1) return win();
      if (queue.length) go(queue.shift());
    }
  }

  function undo() { wake(); if (over || !hist.length) return; queue = []; S = hist.pop(); path = path.slice(0, -1); v.hint = null; solve = null; sync(); hud(); }
  function restart() { wake(); if (over) return; const h = hinted; open(n); hinted = h; hud(); }
  function win() {
    over = true; const best = LEVELS[n - 1].sol.length, m = path.length; let st = m <= Math.ceil(best * 1.15) + 1 ? 3 : m <= best * 1.6 + 2 ? 2 : 1; if (hinted) st = Math.min(2, st);
    const old = save.best[n]; save.best[n] = Math.min(old || 1e9, m); save.stars[n] = Math.max(save.stars[n] || 0, st); save.last = Math.min(N, n + 1); save.path = ''; save.hinted = false; store();
    burst(v.robot.x, v.robot.y, ['#ffc531', '#5fe08d', '#ff4d3d', '#fff'], 40, 5);
    $('win-title').textContent = n === N ? 'Все сто комнат!' : 'Комната ' + n + ' пройдена';
    $('win-stars').innerHTML = [1, 2, 3].map(i => '<svg viewBox="0 0 24 24" class="' + (i <= st ? 'got' : '') + '">' + STAR + '</svg>').join(''); $('win-stars').setAttribute('aria-label', 'Звёзды: ' + st + ' из 3');
    $('win-text').textContent = 'Ходов: ' + m + '. Кратчайшее решение: ' + best + '.' + (old && m < old ? ' Новый рекорд!' : '') + (hinted ? ' С подсказкой — не больше двух звёзд.' : ''); $('btn-next').textContent = n === N ? 'К уровням' : 'Дальше';
    setTimeout(() => { if (over) $('dlg-win').showModal(); }, 650);
  }

  /* ---------- подсказка ---------- */
  function hint() {
    wake(); if (over || busy || solve || v.hint) return; if (!$('intro').hidden) start();
    if (App.on && save.hints < 1) { $('ad-n').textContent = PACK + ' подсказок'; return $('dlg-ad').showModal(); }
    const d = solPath.get(S.join()); if (d !== undefined) return showHint(d);
    toast('Ищу решение…', true); const s = E.solver(L, S, 350000), my = solve = { };
    const work = () => {
      if (solve !== my) return; const t = performance.now(); let r = null; while (r === null && performance.now() - t < 24) r = s.run(400);
      if (r === null) return setTimeout(work); solve = null;
      if (r) { let q = S; for (const ch of r) { solPath.set(q.join(), 'URDL'.indexOf(ch)); q = E.step(L, q, 'URDL'.indexOf(ch)); } showHint('URDL'.indexOf(r[0])); }
      else toast(s.capped ? 'Решение отсюда не нашлось быстро. Отмените несколько ходов.' : 'Отсюда комнату уже не пройти. Отмените несколько ходов.');
    }; setTimeout(work, 30);
  }
  // В приложении подсказки считаются: запас пополняет реклама с вознаграждением. На сайте они без счёта
  const FREE = 10, PACK = 5;
  if (App.on && save.hints === undefined) save.hints = FREE;
  function hintsHud() { $('hints').hidden = !App.on; $('hints').textContent = save.hints; }
  function buyHints() {
    $('dlg-ad').close(); toast('Загружаю рекламу…', true);
    App.rewarded(r => { // 'ok' — досмотрел, 'closed' — закрыл раньше, 'none' — рекламы нет: игрок не виноват, даём одну
      $('toast').classList.remove('show'); if (r === 'closed') return toast('Реклама не досмотрена, подсказки не добавлены.');
      save.hints += r === 'ok' ? PACK : 1; store(); hintsHud(); toast(r === 'ok' ? 'Добавлено подсказок: ' + PACK : 'Рекламы сейчас нет. Держите одну подсказку просто так.');
    });
  }
  function showHint(d) { if (App.on) { save.hints--; hintsHud(); } hinted = true; const x = X(S[0]) + DV[d][0], y = Y(S[0]) + DV[d][1]; v.hint = { x, y, d }; $('toast').classList.remove('show'); hud(); }
  let tt = 0; function toast(s, stay) { $('toast').textContent = s; $('toast').classList.add('show'); clearTimeout(tt); if (!stay) tt = setTimeout(() => $('toast').classList.remove('show'), 2600); }

  /* ---------- окна ---------- */
  function start() { $('intro').hidden = true; }
  function levels() {
    const max = opened(); let sum = 0; for (const k in save.stars) sum += save.stars[k]; $('total').textContent = 'Пройдено ' + Object.keys(save.best).length + ' из ' + N + ', звёзд ' + sum;
    $('worlds').innerHTML = WORLDS.map((w, i) => '<section class="w" style="background:' + w.wall + '"><h3>' + w.n + '</h3><div>' + Array.from({ length: 10 }, (_, j) => { const k = i * 10 + j + 1, s = save.stars[k] || 0; return '<button data-n="' + k + '"' + (k > max ? ' disabled' : '') + (k === n ? ' class="cur"' : '') + ' aria-label="Уровень ' + k + (k > max ? ', закрыт' : ', звёзд ' + s) + '">' + k + '<small>' + '★'.repeat(s) + '</small></button>'; }).join('') + '</div></section>').join('');
    if (!$('dlg-levels').open) $('dlg-levels').showModal(); const c = $('worlds').querySelector('.cur'); if (c) c.scrollIntoView({ block: 'center' });
  }
  function help() {
    if (!$('legend').children.length) {
      const items = [['o', 'Метка: поставьте сюда ящик'], ['r', 'Красная метка: только красный ящик'], ['b', 'Синяя метка: только синий ящик'], ['~', 'Лёд: скольжение до упора'], ['f', 'Огонь: губит робота и ящики'], ['#3', 'Бочка: тушит огонь'], ['O', 'Яма: засыпается ящиком или бочкой'], ['>', 'Лента: везёт по стрелке'], ['p', 'Кнопка: держит решётки открытыми. Если кнопок две, нажать надо обе'], ['g', 'Решётка: закрыта, пока кнопка не нажата'], ['t', 'Телепорт: переносит ко второму кольцу'], ['c', 'Треснувшая плита: провалится, когда робот сойдёт'], ['s', 'Шипы: выходят на каждый третий ход']];
      for (const [c, s] of items) { const li = document.createElement('li'), cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = cv.height = 112; Draw2D.tile(g, c[0] === '#' ? '.' : c, 0, 0, 112, WORLDS[0], { t: .4, spike: 1 }); if (c === '#3') Draw2D.crate(g, 3, 0, 0, 112); li.append(cv, s); $('legend').append(li); }
    }
    $('dlg-help').showModal();
  }
  function next() { $('dlg-win').close(); const go = () => { if (n === N) levels(); else open(n + 1); }; App.between(n, go); }
  function mute(t) { if (t) { save.mute = !save.mute; store(); } $('btn-mute').classList.toggle('muted', save.mute); $('btn-mute').setAttribute('aria-pressed', save.mute); }
  function rotate() { if (save.view !== '3d') return; yaw = (yaw + 1) % 4; turns++; views['3d'].setYaw(turns); }

  const on = (i, f) => $(i).addEventListener('click', f);
  on('btn-ad', buyHints); on('btn-noad', () => $('dlg-ad').close());
  on('btn-play', () => { wake(); start(); }); on('btn-play-levels', () => { wake(); start(); levels(); }); on('btn-levels', levels); on('btn-help', help); on('btn-undo', undo); on('btn-restart', restart); on('btn-hint', hint); on('btn-view', () => setView(save.view === '3d' ? '2d' : '3d')); on('btn-rot', rotate); on('btn-mute', () => mute(true)); on('btn-next', next); on('btn-again', () => { $('dlg-win').close(); open(n); });
  $('dlg-win').addEventListener('cancel', e => { e.preventDefault(); $('dlg-win').close(); open(n); });
  $('worlds').addEventListener('click', e => { const b = e.target.closest('button[data-n]'); if (b) { $('dlg-levels').close(); open(+b.dataset.n); } });
  document.querySelectorAll('.close').forEach(b => b.addEventListener('click', () => { b.closest('dialog').close(); if (over) open(n); }));
  document.querySelectorAll('.pad button').forEach(b => { let id = 0; const stop = () => clearInterval(id); b.addEventListener('pointerdown', e => { e.preventDefault(); press(+b.dataset.d); stop(); id = setInterval(() => { if (!busy) press(+b.dataset.d); }, 170); }); for (const k of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(k, stop); b.addEventListener('click', e => { if (e.detail === 0) press(+b.dataset.d); }); });
  const KEYS = { ArrowUp: 0, KeyW: 0, ArrowRight: 1, KeyD: 1, ArrowDown: 2, KeyS: 2, ArrowLeft: 3, KeyA: 3 };
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (e.code in KEYS) { e.preventDefault(); if (!e.repeat || !busy) press(KEYS[e.code]); return; }
    const f = { KeyZ: undo, Backspace: undo, KeyR: restart, KeyH: hint, KeyV: () => setView(save.view === '3d' ? '2d' : '3d'), KeyE: rotate, KeyM: () => mute(true), KeyL: levels }[e.code]; if (f) { e.preventDefault(); f(); }
  });
  let drag = null; const st = $('stage');
  st.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; try { st.setPointerCapture(e.pointerId); } catch (_) { /* не важно */ } });
  st.addEventListener('pointermove', e => { if (!drag) return; const x = e.clientX - drag.x, y = e.clientY - drag.y; if (Math.max(Math.abs(x), Math.abs(y)) < 38) return; drag = { x: e.clientX, y: e.clientY }; press(Math.abs(x) > Math.abs(y) ? (x > 0 ? 1 : 3) : (y > 0 ? 2 : 0)); });
  for (const k of ['pointerup', 'pointercancel']) st.addEventListener(k, () => { drag = null; });

  const ro = new ResizeObserver(() => view && view.resize()); ro.observe(st);
  let last = 0;
  function frame(t) {
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; v.time += dt; animate(dt);
    const k = 1 - Math.exp(-dt * 12); v.gate += ((L.plates.length && E.gatesOpen(L, S, -1, true) ? 1 : 0) - v.gate) * k; if (!busy) v.door += ((E.done(L, S) ? 1 : 0) - v.door) * k; v.spike += ([0, .35, 1][S[1]] - v.spike) * Math.min(1, k * 2);
    const r = v.robot; if (r.want !== undefined) { let a = r.want * Math.PI / 2 - r.ang; a = Math.atan2(Math.sin(a), Math.cos(a)); r.ang += a * Math.min(1, k * 2); }
    for (const q of v.parts) { q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vh -= q.g * dt; q.h = Math.max(.03, q.h + q.vh * dt); } v.parts = v.parts.filter(q => q.life > 0);
    view.draw(v, dt); requestAnimationFrame(frame);
  }
  mute(false); { const h = save.hinted; open(save.last, save.path); hinted = h; hud(); } setView(save.view);
  if (Object.keys(save.best).length || path || n > 1) { // возвращаем игрока туда, где он остановился
    $('btn-play').textContent = 'Продолжить: уровень ' + n;
    document.querySelector('#intro p').textContent = 'Пройдено комнат: ' + Object.keys(save.best).length + ' из ' + N + '.' + (path ? ' Комната ' + n + ' ждёт в том виде, в каком вы её оставили.' : '');
  }
  hintsHud(); $('app-ads').hidden = !App.on; $('more').hidden = App.on;
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
  // Кнопка «Назад» на Android: закрывает окно, иначе приложение сворачивается
  window.onBack = () => { const d = document.querySelector('dialog[open]'); if (!d) return false; if (d.id === 'dlg-win') { d.close(); open(n); } else d.close(); return true; };
  requestAnimationFrame(frame);
  window.__game = { get state() { return { n, path, busy, over, S: Array.from(S) }; }, press, open: k => open(k) }; // для автотеста
})();
