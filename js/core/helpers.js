/* ---------------------------------------------------------------------------
 * core/helpers.js
 * Shared globals: CONTENT alias (C), DOM helpers ($, $$), escaping, cover tiles, the views table.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

var C = window.CONTENT;
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var main = $("#main");
/* Motion is ON by default and ignores the OS reduced-motion setting on purpose.
   Visitors can switch it off with the footer button (stored in localStorage as nx-motion). */
var reduce = document.documentElement.getAttribute("data-motion") === "off";
window.addEventListener("nx-motion", function () {
  reduce = document.documentElement.getAttribute("data-motion") === "off";
  if (reduce) $$(".rv").forEach(function (e) { e.classList.add("in"); });
});

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function safeHref(h) { return /^(https?:|mailto:|#)/i.test(h) ? h : "#"; }
function tone(slug) { var n = 0; for (var i = 0; i < slug.length; i++) n += slug.charCodeAt(i); return "t" + (n % 4); }
function pad(n) { return (n < 10 ? "0" : "") + n; }

/* Project cover image.
   Drop a file named after the project's slug into img/projects/ (1600x2000 JPG, e.g. img/projects/wakaa.jpg)
   and it is used automatically. If that file is missing, the optional `cover` URL from data/projects.js is
   tried next, and if that fails too the generated artwork underneath simply stays visible. */
function showCover(p) { return p.useCover === true; }
function coverLocal(p) { return "img/projects/" + p.slug + ".jpg"; }
function coverFallback(p) { return p.cover || ""; }

/* Cover tile: gradient + category artwork always underneath; the real image fades in on top when it loads. */
function cover(p, cls, tag) {
  var img = !showCover(p) ? "" : '<img class="fade" onload="this.classList.add(\'ok\')" referrerpolicy="no-referrer" loading="lazy" decoding="async" src="' + esc(coverLocal(p)) + '"' +
    (coverFallback(p) ? ' data-fb="' + esc(coverFallback(p)) + '"' : "") + ' alt="' + esc(p.name) + ' cover">';
  return '<div class="cv ' + ART.toneClass(p) + " " + (cls || "") + '"><span class="cv-th">' + ART.thumb(p) + '</span><span class="cv-name">' + esc(p.name) + "</span>" + img +
    (tag ? '<span class="cv-tag">' + esc(C.categories[p.category]) + "</span>" : "") + (p.inProgress ? '<span class="cv-wip mono">In progress</span>' : "") + "</div>";
}
/* A cover that fails to load: try the fallback URL once, then remove it so the artwork shows. */
document.addEventListener("error", function (e) {
  var t = e.target;
  if (!t || t.tagName !== "IMG" || !t.closest || !t.closest(".cv, .pcv")) return;
  if (t.getAttribute("data-fb")) { var u = t.getAttribute("data-fb"); t.removeAttribute("data-fb"); t.src = u; }
  else t.remove();
}, true);

/* ---------- Views ---------- */
var views = {};
