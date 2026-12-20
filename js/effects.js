/* ---------------------------------------------------------------------------
 * effects.js
 * Behaviour: reveal on scroll, hero glow, hover preview + cursor, delegated click and input events.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

/* ---------- Reveal on scroll ---------- */
var io = null;
function observe() {
  var els = $$(".rv", main).concat($$(".rv", $("#foot")));
  if (!("IntersectionObserver" in window) || reduce) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  if (io) io.disconnect();
  io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });
  els.forEach(function (e) { io.observe(e); });
}

/* ---------- Hero glow follows the pointer ---------- */
function bindHero() {
  var h = $("#hero"); if (!h || reduce) return;
  h.addEventListener("pointermove", function (e) {
    var r = h.getBoundingClientRect();
    h.style.setProperty("--mx", (e.clientX - r.left) + "px");
    h.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
}

/* ---------- Work index: hover preview + cursor label ---------- */
var peek = $("#peek"), peekImg = $("#peek-img"), peekName = $("#peek-name"), cur = $("#cursor");
var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
function hidePeek() { peek.classList.remove("on"); cur.classList.remove("on"); }
if (fine) {
  document.addEventListener("pointermove", function (e) {
    peek.style.left = e.clientX + "px"; peek.style.top = e.clientY + "px";
    cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px";
  });
  main.addEventListener("pointerover", function (e) {
    var row = e.target.closest && e.target.closest("[data-peek]");
    if (row) {
      var p = C.projects.filter(function (x) { return x.slug === row.getAttribute("data-peek"); })[0];
      if (p) {
        peekName.textContent = p.name;
        /* Same rule as cover(): local file first, then the optional cover URL, otherwise hide the image */
        var tries = showCover(p) ? [coverLocal(p), coverFallback(p)].filter(Boolean) : [];
        peekImg.style.display = "none"; peekImg.referrerPolicy = "no-referrer";
        peekImg.onload = function () { peekImg.style.display = ""; };
        peekImg.onerror = function () { if (tries.length) peekImg.src = tries.shift(); else peekImg.style.display = "none"; };
        peekImg.removeAttribute("src"); if (tries.length) peekImg.src = tries.shift();
        peek.classList.add("on");
      }
    }
    if (e.target.closest && e.target.closest("[data-cursor]")) cur.classList.add("on");
  });
  main.addEventListener("pointerout", function (e) {
    var to = e.relatedTarget;
    if (!to || !to.closest || !to.closest("[data-peek]")) peek.classList.remove("on");
    if (!to || !to.closest || !to.closest("[data-cursor]")) cur.classList.remove("on");
  });
}

/* ---------- Delegated events: filters ---------- */
main.addEventListener("input", function (e) { if (e.target.id === "q") { W.q = e.target.value; refreshIndex(); } });
main.addEventListener("click", function (e) {
  var bc = e.target.closest("[data-bc]");
  if (bc) {
    var k = bc.getAttribute("data-bc");
    $$("[data-bc]", main).forEach(function (b) { b.setAttribute("aria-pressed", String(b === bc)); });
    $("#pc-grid").innerHTML = blogGrid(k); observe(); return;
  }
  var ts = e.target.closest("[data-sec]");
  if (ts) { e.preventDefault(); var th = document.getElementById("sec-" + ts.getAttribute("data-sec")); if (th) th.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  var dt = e.target.closest("[data-dtab]");
  if (dt) {
    var root = dt.closest("[data-dtab-root]"), which = dt.getAttribute("data-dtab");
    $$("[data-dtab]", root).forEach(function (b) { var on = b === dt; b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
    $$("[data-dtab-copy],[data-dtab-pane]", root).forEach(function (p) { p.hidden = (p.getAttribute("data-dtab-copy") || p.getAttribute("data-dtab-pane")) !== which; });
    root.setAttribute("data-on", which); return;
  }
  var ra = e.target.closest("[data-rail]");
  if (ra) { var rail = $("#xp-rail"); if (rail) rail.scrollBy({ left: parseInt(ra.getAttribute("data-rail"), 10) * rail.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" }); return; }
  var c = e.target.closest("[data-cat]"); if (c) { W.cat = c.getAttribute("data-cat"); refreshIndex(); return; }
  if (e.target.closest("[data-reset]")) { W.q = ""; W.cat = "all"; var q = $("#q"); if (q) q.value = ""; refreshIndex(); }
});
