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
    '<div class="dtab rv" data-dtab-root><div class="dt-left">' +
      '<div class="dt-switch" role="tablist" aria-label="Design or engineering"><button class="dt-b on" role="tab" aria-selected="true" data-dtab="design">Design</button><button class="dt-b" role="tab" aria-selected="false" data-dtab="eng">Engineering</button><i class="dt-pill" aria-hidden="true"></i></div>' +
      '<div class="dt-copy" data-dtab-copy="design"><h3>What it looks like.</h3><p>Identity, interface and illustration.</p><div class="dt-chips">' + A.design.slice(0, 3).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div></div>" +
      '<div class="dt-copy" data-dtab-copy="eng" hidden><h3>How it works.</h3><p>Fast, accessible, built to last.</p><div class="dt-chips">' + A.engineering.slice(0, 3).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div></div>" +
    '</div><div class="dt-stage" aria-hidden="true">' +
      '<div class="dt-win"><div class="dt-bar"><i></i><i></i><i></i><span class="mono">nexahub.app</span></div>' +
        '<div class="dt-body" data-dtab-pane="design"><div class="dt-nav"><b></b><s></s><s></s><s></s></div><div class="dt-hero"><div class="dt-h"><u></u><u class="s"></u></div><em class="dt-btn">Get started</em></div>' +
          '<div class="dt-tokens"><span class="dot a"></span><span class="dot b"></span><span class="dot c"></span><span class="aa">Aa</span></div>' +
          '<span class="dt-guide g1"></span><span class="dt-guide g2"></span><span class="dt-tag t1 mono">24px</span><span class="dt-tag t2 mono">#c6ff3d</span></div>' +
        '<div class="dt-body dt-code" data-dtab-pane="eng" hidden><pre><code><i class="k">const</i> <i class="f">Hero</i> = () =&gt; (\n  &lt;<i class="t">section</i> <i class="a">className</i>=<i class="s">"hero"</i>&gt;\n    &lt;<i class="t">h1</i>&gt;Get started&lt;/<i class="t">h1</i>&gt;\n    &lt;<i class="t">Button</i> <i class="a">primary</i> /&gt;\n  &lt;/<i class="t">section</i>&gt;\n)</code></pre>' +
          '<div class="dt-metrics"><div><b>98</b><span class="mono">SPEED</span></div><div><b>100</b><span class="mono">ACCESS</span></div><div><b>0.9s</b><span class="mono">LOAD</span></div></div></div>' +
      '</div></div></div>' +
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
