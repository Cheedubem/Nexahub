/* ---------------------------------------------------------------------------
 * layout/nav.js
 * Header: floating nav, sliding indicator, hide-on-scroll and the mobile menu sheet.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

/* ---------- Header: floating pill nav, sliding indicator, hide on scroll, mobile sheet ---------- */
var topBar = $("#top"), burger = $("#burger"), menu = $("#menu"), ind = $("#ind"), sheet = $("#sheet");
$("#sheet-foot").innerHTML = '<a class="link-u" href="mailto:' + esc(C.site.email) + '">' + esc(C.site.email) + '</a><div class="sheet-soc">' +
  C.socials.map(function (x) { return '<a href="' + esc(safeHref(x.href)) + '" target="_blank" rel="noopener noreferrer">' + esc(x.label) + "</a>"; }).join("") + "</div>";
function curLink() { return menu.querySelector('[aria-current="page"]'); }
function placeInd(el) {
  if (!el) { ind.style.opacity = "0"; return; }
  ind.style.opacity = "1"; ind.style.width = el.offsetWidth + "px"; ind.style.transform = "translateX(" + el.offsetLeft + "px)";
}
function syncInd() { placeInd(curLink()); }
/* Letter-roll effect: each letter rolls up and its lime twin takes its place (hover on desktop, auto-plays when the mobile menu opens) */
function rollify(a) {
  var label = a.textContent.replace(/^\d+/, "").trim(); a.setAttribute("aria-label", label);
  var out = "", k = 0;
  Array.prototype.slice.call(a.childNodes).forEach(function (nd) {
    if (nd.nodeType !== 3) return;
    var t = nd.textContent.trim(), h = '<span class="roll" aria-hidden="true">';
    t.split("").forEach(function (ch) { h += '<i style="--k:' + (k++) + '" data-c="' + esc(ch) + '">' + (ch === " " ? "&nbsp;" : esc(ch)) + "</i>"; });
    var w = document.createElement("span"); w.innerHTML = h + "</span>"; a.replaceChild(w.firstChild, nd);
  });
}
$$("a", menu).concat($$(".sheet-nav a")).forEach(rollify);
$$("a", menu).forEach(function (a) {
  a.addEventListener("pointerenter", function () { placeInd(a); });
  a.addEventListener("focus", function () { placeInd(a); });
});
menu.addEventListener("pointerleave", syncInd);
menu.addEventListener("focusout", function () { setTimeout(function () { if (!menu.contains(document.activeElement)) syncInd(); }, 0); });
window.addEventListener("resize", syncInd);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncInd);

var lastY = 0, sheetOpen = false;
function onScroll() {
  var y = window.scrollY, dy = y - lastY;
  topBar.classList.toggle("solid", y > 24);
  if (!sheetOpen) {
    if (y > 240 && dy > 6) topBar.classList.add("hide");
    else if (dy < -6 || y <= 240) topBar.classList.remove("hide");
  }
  lastY = y;
}
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
topBar.addEventListener("focusin", function () { topBar.classList.remove("hide"); });

function setSheet(open) {
  sheetOpen = open;
  sheet.classList.toggle("open", open); topBar.classList.toggle("menu-open", open); topBar.classList.remove("hide");
  sheet.setAttribute("aria-hidden", String(!open));
  burger.setAttribute("aria-expanded", String(open)); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
}
function closeMenu() { if (sheetOpen) setSheet(false); }
burger.addEventListener("click", function () { setSheet(!sheetOpen); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape" && sheetOpen) { setSheet(false); burger.focus(); } });
window.addEventListener("resize", function () { if (window.innerWidth > 780) closeMenu(); });
