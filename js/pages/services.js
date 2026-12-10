/* ---------------------------------------------------------------------------
 * pages/services.js
 * Services page: service rows, packages (what is included) and the toolkit.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

var SVC_ICONS = ["web", "ui", "social"];
function servicesHtml() {
  return '<div class="svc">' + C.services.map(function (s, i) {
    return '<article class="svc-row rv"><span class="n">' + pad(i + 1) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + '</p><span class="svc-ico">' + ART.icon(SVC_ICONS[i % 3], 52) + "</span></article>";
  }).join("") + "</div>";
}

/* Packages: what is included per service (Services page) */
function packagesHtml() {
  var P = C.packages || [];
  if (!P.length) return "";
  return '<div class="section">' + head("Packages", 'What’s <span class="serif">included</span>', "", "A clear starting point for each kind of project. Every one is shaped around your goals, so scope and price are agreed on a short call.") + '<div class="pkgs">' + P.map(function (p, i) {
    return '<article class="pkg rv" style="--d:' + (i * 0.07) + 's"><h3>' + esc(p.name) + "</h3><p class=\"pkg-for\">" + esc(p.forWho) + "</p><ul>" +
      p.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><div class="pkg-f"><span class="mono">' + esc(p.time) + "</span><b>" + (p.price ? esc(p.price) : "Quote after a short call") +
      '</b></div><a class="btn" href="' + (p.link ? p.link.href : "#/contact") + '">' + (p.link ? esc(p.link.label) : "Ask about this") + ' <span aria-hidden="true">↗</span></a></article>';
  }).join("") + "</div></div>";
}

views.services = function () {
  var groups = C.stack;
  return pageHero("Services", 'What we <em class="serif acc">build</em>', C.site.tagline, ART.pageServices(), '<a class="btn solid" href="#/contact">Start a project <span aria-hidden="true">↗</span></a><a class="btn" href="#/work">See our work</a>') +
    '<div class="wrap"><div style="margin-top:32px">' + servicesHtml() + "</div>" +
    packagesHtml() + '<div class="section">' + head("Toolkit", 'Tools we <span class="serif">use</span>', "", "The tools we reach for to design, build and ship, chosen for speed, accessibility and easy handover.") +
    toolBoard() + "</div></div>" + ctaHtml();
};
