/* ---------------------------------------------------------------------------
 * preloader.js
 * Drives the loading screen: fills the ring while fonts and the page load (minimum ~1.1s),
 * then the screen collapses into the dot. Change MIN_MS to make it shorter or longer.
 * ------------------------------------------------------------------------- */
"use strict";

(function () {
  var loader = document.getElementById("loader"), num = document.getElementById("ld-num"), bar = document.getElementById("ld-bar");
  var root = document.documentElement;
  if (!loader || !num || !bar) { root.classList.remove("is-loading"); return; }

  var MIN_MS = 1100, MAX_MS = 6000, t0 = Date.now(), val = 0, ready = false, finished = false;
  function markReady() { ready = true; }
  var fontsOk = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  var pageOk = document.readyState === "complete" ? Promise.resolve() : new Promise(function (res) { window.addEventListener("load", res, { once: true }); });
  Promise.all([fontsOk, pageOk]).then(markReady, markReady);

  function finish() {
    if (finished) return; finished = true;
    bar.style.strokeDashoffset = "0";
    setTimeout(function () {
      loader.classList.add("done");
      root.classList.remove("is-loading");
      setTimeout(function () { loader.style.display = "none"; }, 1200);
    }, 280);
  }

  function tick() {
    if (finished) return;
    var el = Date.now() - t0;
    var cap = (ready && el >= MIN_MS) || el >= MAX_MS ? 100 : Math.min(92, (el / MIN_MS) * 92);
    val += (cap - val) * 0.09 + 0.15;
    if (val > cap) val = cap;
    bar.style.strokeDashoffset = String(100 - val);
    if (val >= 99.6 && cap === 100) { finish(); return; }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
