// Витрина фигур для test/figs.mjs
import * as THREE from 'three'; import { Figure } from '../src/figures.js';
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(innerWidth, innerHeight); document.body.append(r.domElement); r.shadowMap.enabled = true; r.toneMapping = THREE.ACESFilmicToneMapping;
const s = new THREE.Scene(); s.background = new THREE.Color('#2a2c35'); const c = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 50);
s.add(new THREE.HemisphereLight('#9fb4d8', '#3a2a1c', 1.6)); const d = new THREE.DirectionalLight('#ffe2b8', 4); d.position.set(3, 5, 5); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); d.shadow.bias = -.0006; d.shadow.normalBias = .02; s.add(d); const k = new THREE.DirectionalLight('#7fa4ff', 1.8); k.position.set(-5, 3, -4); s.add(k);
const f = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: '#555' })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; s.add(f);
const q = new URLSearchParams(location.search), A = q.get('a').split(','), all = [];
A.forEach((a, j) => [...'PNBRQK'].forEach((t, i) => { const x = new Figure(a, t, +(q.get('side') ?? j % 2)); x.g.position.set((i - 2.5) * 1.15, 0, -j * 1.6); x.g.rotation.y = +(q.get('r') || .45); x.u.uDmg.value = +(q.get('d') || 0); if (q.get('hi')) x.detail(true); s.add(x.g); all.push(x); }));
const z = +(q.get('z') || 8.2), X = +(q.get('x') || 0); c.position.set(X, z * .15 + .6, z); c.lookAt(X, .66, 0); s.environment = null; r.render(s, c); window.stat = r.info.render; window.done = 1;
