import { think } from './engine.js';
onmessage = e => { const { id, fen, history, level } = e.data; postMessage({ id, move: think(fen, history, level) }); };
