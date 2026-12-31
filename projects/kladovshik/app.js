/* Связь с Android-приложением: сохранение и реклама. На сайте window.Native нет, и всё это молчит. */
(function () {
  'use strict';
  const A = window.Native, on = !!A;
  let cb = null, wins = 0, last = Date.now();
  const EVERY = 3, FROM = 6, PAUSE = 120000; // реклама между уровнями: раз в 3 победы, с 6-го уровня, не чаще раза в 2 минуты
  function ask(call, fn) { // ответ приходит из Java через App.done; второй раз не сработает
    cb = r => { cb = null; fn(r); }; call();
  }
  window.App = {
    on,
    load: () => on ? A.load() : '',
    save: s => { if (on) A.save(s); },
    color: c => { if (on) A.color(c); },
    between(n, go) {
      wins++;
      if (!on || n < FROM || wins < EVERY || Date.now() - last < PAUSE || !A.interstitialReady()) return go();
      ask(() => A.interstitial(), () => { wins = 0; last = Date.now(); go(); });
    },
    rewarded(fn) { ask(() => A.rewarded(), r => { if (r === 'ok') last = Date.now(); fn(r); }); },
    done: r => { if (cb) cb(r); }
  };
})();
