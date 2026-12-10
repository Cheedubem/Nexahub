/* ---------------------------------------------------------------------------
 * extras.js
 * Small add-ons: back-to-top button, footer motion on/off switch, optional analytics loader.
 * ------------------------------------------------------------------------- */
/* Back-to-top button with scroll progress ring */
(function () {
  "use strict";
  var btn = document.createElement("button");
  btn.className = "totop"; btn.type = "button"; btn.setAttribute("aria-label", "Back to top"); btn.hidden = true;
  btn.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="trk" cx="24" cy="24" r="21"/><circle class="bar" id="totop-bar" cx="24" cy="24" r="21"/></svg><span aria-hidden="true">↑</span>';
  document.body.appendChild(btn);
  var bar = btn.querySelector("#totop-bar"), C = 2 * Math.PI * 21, ticking = false;
  bar.style.strokeDasharray = C;
  function update() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight, y = window.scrollY, p = max > 0 ? Math.min(1, y / max) : 0;
    bar.style.strokeDashoffset = C * (1 - p);
    var show = y > 700;
    if (show) { btn.hidden = false; requestAnimationFrame(function () { btn.classList.add("on"); }); }
    else { btn.classList.remove("on"); setTimeout(function () { if (!btn.classList.contains("on")) btn.hidden = true; }, 250); }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("hashchange", function () { setTimeout(update, 60); });
  btn.addEventListener("click", function () {
    var reduce = false;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    var m = document.getElementById("main"); if (m) m.focus({ preventScroll: true });
  });
  update();
})();

/* Privacy-friendly analytics (Plausible): only loads when C.analytics.domain is set in js/data/settings.js */
(function () {
  var A = window.CONTENT && window.CONTENT.analytics;
  if (!A || !A.domain) return;
  var s = document.createElement("script");
  s.defer = true; s.setAttribute("data-domain", A.domain); s.src = "https://plausible.io/js/script.js";
  document.head.appendChild(s);
})();

/* Motion toggle (footer). On by default; choice is remembered. Footer is rebuilt per route, so listen on the document. */
(function () {
  var root = document.documentElement;
  function off() { return root.getAttribute("data-motion") === "off"; }
  function paint() {
    var b = document.getElementById("motion-t"); if (!b) return;
    b.setAttribute("aria-pressed", String(!off()));
    var s = b.querySelector("span"), t = off() ? "Motion: off" : "Motion: on";
    if (s && s.textContent !== t) s.textContent = t; /* only write when changed, or the observer below would loop */
  }
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#motion-t")) return;
    if (off()) root.removeAttribute("data-motion"); else root.setAttribute("data-motion", "off");
    try { localStorage.setItem("nx-motion", off() ? "off" : "on"); } catch (x) {}
    paint();
    window.dispatchEvent(new Event("nx-motion"));
  });
  new MutationObserver(paint).observe(document.body, { childList: true, subtree: true });
  paint();
})();
