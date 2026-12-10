/* ---------------------------------------------------------------------------
 * core/ui.js
 * Reusable page parts: section heading, intro block, page hero, closing call-to-action.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

/* Section heading: eyebrow, title, optional subtext (4th argument) and optional right-hand extra (3rd) */
function head(eyebrow, titleHtml, extra, sub) {
  return '<div class="sec-head rv"><div><span class="eyebrow">' + esc(eyebrow) + '</span><h2 class="h-lg">' + titleHtml + "</h2>" + (sub ? '<p class="sec-sub">' + esc(sub) + "</p>" : "") + "</div>" + (extra || "") + "</div>";
}

function introHtml() {
  var A = C.about, li = function (arr) { return arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); };
  return '<section class="section wrap intro"><div class="split"><p class="statement rv">We combine <span class="serif acc">design</span> and <span class="serif acc">engineering</span> <span class="dim">under one roof, so what is designed is what gets built.</span></p>' +
    "</div>" +
    '<div class="duo">' +
    '<article class="duo-c rv"><span class="duo-ico">' + ART.icon("brand", 44) + '</span><h3>Design</h3><p>Identity, interface and illustration that make a business instantly recognisable.</p><ul>' + li(A.design) + "</ul></article>" +
    '<article class="duo-c mid rv" style="--d:.08s"><span class="duo-ico">' + ART.icon("launch", 44) + '</span><h3>Where they meet</h3><p>The hand-off is where most projects lose quality, so we remove it.</p><ul>' + li(A.shared) + "</ul></article>" +
    '<article class="duo-c rv" style="--d:.16s"><span class="duo-ico">' + ART.icon("web", 44) + '</span><h3>Engineering</h3><p>Fast, accessible builds with the back end and tooling to keep them running.</p><ul>' + li(A.engineering) + "</ul></article></div>" +
    '<div class="story"><div class="story-copy rv"><span class="eyebrow">Our story</span>' + A.story.map(function (t, i) { return '<p class="' + (i ? "" : "lead-s") + '">' + esc(t) + "</p>"; }).join("") + "</div>" +
    '<ol class="princ">' + A.principles.map(function (p, i) { return '<li class="rv" style="--d:' + (i * 0.08) + 's"><span class="mono acc">' + pad(i + 1) + "</span><div><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></div></li>"; }).join("") + "</ol></div></section>";
}

function pageHero(eyebrow, titleHtml, lead, art, actions, status) {
  return '<section class="hero sub" id="hero"><div class="hero-inner"><div class="hero-main"><span class="eyebrow' + (status ? " status" : "") + '">' + esc(eyebrow) + '</span><h1 class="h-xl"><span class="line"><span>' + titleHtml + "</span></span></h1>" +
    (lead ? '<p class="lead sub-lead">' + esc(lead) + "</p>" : "") + (actions ? '<div class="hero-actions">' + actions + "</div>" : "") + '</div><div class="hero-art">' + art + "</div></div></section>";
}

function ctaHtml() {
  return '<section class="cta"><div class="cta-rings" aria-hidden="true">' + ART.cta() + '</div><div class="wrap"><span class="eyebrow rv">Available for new projects</span><h2 class="h-xl rv">Let’s make something <span class="serif acc">great.</span></h2><a class="btn solid rv" href="#/contact">Start a project ↗</a></div></section>';
}
