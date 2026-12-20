/* ---------------------------------------------------------------------------
 * pages/home.js
 * Home page: hero, featured work, capabilities, process, toolkit, testimonials, side rail and their scroll behaviour.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

views.home = function () {
  var parts = C.site.headline.split(" "), last = parts.pop(), half = Math.ceil(parts.length / 2);
  var h1 = '<span class="line"><span style="--d:.05s">' + esc(parts.slice(0, half).join(" ")) + "</span></span>" +
    '<span class="line"><span style="--d:.14s">' + esc(parts.slice(half).join(" ")) + "</span></span>" +
    '<span class="line"><span style="--d:.23s"><em class="serif acc">' + esc(last) + "</em></span></span>";
  var row = function (words, cls) {
    var one = words.map(function (w, i) { return '<span class="mq-w' + (i % 2 ? " o" : "") + '">' + esc(w) + '</span><i class="mq-s" aria-hidden="true"></i>'; }).join("");
    return '<div class="mq-row ' + cls + '"><div class="mq-track">' + one + one + one + one + "</div></div>";
  };
  var reel = row(["Brand identity", "UI/UX design", "Websites", "Web apps", "Social media", "Illustration", "Prototypes", "Design systems", "Front end", "Back end", "Accessibility", "Launch"], "");
  var feat = C.projects.filter(function (p) { return p.featured; });
  var cats = Object.keys(C.categories).filter(function (k) { return C.projects.some(function (p) { return p.category === k; }); }).length;
  return '<section class="hero" id="hero"><div class="hero-inner">' +
    '<div class="hero-main"><span class="eyebrow status">' + esc(C.site.availability.note || "") + "</span><h1 class=\"h-xl\">" + h1 + "</h1>" +
    '<p class="lead hero-lead">' + esc(C.site.tagline) + "</p></div>" +
    '<div class="hero-art" aria-hidden="false">' + ART.hero() + "</div>" +
    '<div class="hero-foot">' +
    '<dl class="facts"><div><dt>' + C.projects.length + '</dt><dd>Projects</dd></div><div><dt>' + cats + '</dt><dd>Disciplines</dd></div></dl>' +
    '<div class="hero-actions"><a class="btn solid" href="#/work">View work ↗</a><a class="btn" href="#/contact">Start a project</a></div></div></div></section>' +

    '<div class="marquee" aria-hidden="true">' + reel + "</div>" +

    introHtml() +

    '<section class="section wrap" id="sec-work">' + head("01 · Work", 'Selected <span class="serif">work</span>', '<a class="link-u" href="#/work">All ' + C.projects.length + " projects →</a>", "A closer look at recent brands, interfaces and websites, each designed and built end to end.") + featHtml(feat) + "</section>" +

    '<section class="section wrap" id="sec-capabilities">' + head("02 · Capabilities", 'What we <span class="serif">do</span>', "", "Four disciplines, one team. Pick what you need or bring us the whole project.") + capsHtml() + "</section>" +

    '<section class="section proc" id="sec-process">' + processHtml() + "</section>" +

    '<section class="section wrap" id="sec-technology">' + techHtml() + "</section>" + testimonialsHtml() + faqHome() +

    ctaHtml() + railHtml();
};

function featHtml(feat) {
  return '<div class="feat">' + feat.map(function (p, i) {
    return '<a class="card rv" data-cursor href="#/work/' + esc(p.slug) + '" style="--d:' + (i * 0.08) + 's">' + cover(p, "", true) +
      '<div class="card-meta"><h3>' + esc(p.name) + '</h3><span class="mono mut">' + pad(i + 1) + " / " + pad(feat.length) + "</span></div>" +
      '<p class="card-sum">' + esc(p.summary) + "</p>" +
      '<span class="card-go">View project <i aria-hidden="true">→</i></span></a>';
  }).join("") + "</div>";
}

/* Capabilities explorer (tabs) */
/* Small facts row under the deliverables: best for, typical timeline, tools (fields are optional) */
function capFacts(c) {
  var f = [["Best for", c.bestFor], ["Typical timeline", c.timeline], ["Tools", c.tools]].filter(function (x) { return x[1]; });
  return f.length ? '<dl class="cap-facts">' + f.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" : "";
}
function capPanel(c) {
  return '<div class="caps-body"><span class="mono acc">' + esc(c.label) + '</span><p class="lead2">' + esc(c.blurb) + '</p><ul class="ticks">' +
    c.deliverables.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + '</ul>' + capFacts(c) + '<a class="btn" href="#/contact">Discuss this ↗</a></div>' +
    '<div class="caps-art">' + ART.mock(c.id) + "</div>";
}
function capsHtml() {
  var cs = C.capabilities;
  return '<div class="caps rv"><div class="caps-tabs" role="tablist" aria-label="Capabilities" aria-orientation="vertical">' +
    cs.map(function (c, i) {
      return '<button type="button" role="tab" id="cap-tab-' + c.id + '" data-cap="' + c.id + '" aria-selected="' + (i === 0) + '" aria-controls="cap-panel" tabindex="' + (i === 0 ? 0 : -1) + '"><span class="n">' + pad(i + 1) + '</span><span class="t">' + esc(c.label) + '</span><span class="ar" aria-hidden="true">→</span></button>';
    }).join("") + '</div><div class="caps-panel swap" id="cap-panel" role="tabpanel" aria-labelledby="cap-tab-' + cs[0].id + '">' + capPanel(cs[0]) + "</div></div>";
}

/* Process: sticky list on the left, scene per step on the right */
function processHtml() {
  return '<div class="wrap">' + head("03 · Process", 'How we <span class="serif">work</span>', "", "Four clear steps from first conversation to launch. You always know what is happening and what comes next.") +
    '<ol class="steps" id="steps"><li class="steps-line" aria-hidden="true"><i></i></li>' +
    C.process.map(function (st, i) {
      return '<li class="step"><span class="step-node mono">' + pad(i + 1) + '</span><div class="step-card"><span class="step-time mono">' + esc(st.time || "") + "</span><h3>" + esc(st.title) + "</h3><p>" + esc(st.text) + "</p>" +
        (st.gets ? '<ul class="step-gets">' + st.gets.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul>" : "") + "</div></li>";
    }).join("") + "</ol></div>";
}

function toolBoard() {
  return '<div class="toolboard">' + C.stack.map(function (g, gi) {
    return '<div class="tpanel g' + gi + ' rv"><h3 class="mono"><span>' + pad(gi + 1) + '</span>' + esc(g.title) + '</h3><div class="tcards">' + g.items.map(function (t) {
      return '<div class="tc"><span class="tmark">' + esc(t.mark || t.name.slice(0, 2)) + '</span><b>' + esc(t.name) + '</b><small>' + esc(t.role || "") + '</small></div>';
    }).join("") + "</div></div>";
  }).join("") + "</div>";
}

/* Technology: orbit diagram + grouped list */
function techHtml() {
  var tools = [];
  C.stack.forEach(function (g) { g.items.forEach(function (t) { tools.push({ name: t.name, grp: g.title }); }); });
  var n = tools.length, s0 = Math.min(2, n), s1 = Math.min(4, Math.max(0, n - s0)), s2 = n - s0 - s1, sizes = [s0, s1, s2], k = 0, orbs = "";
  sizes.forEach(function (size, r) {
    for (var i = 0; i < size; i++) { var t = tools[k++]; orbs += '<span class="orb' + (t.grp === C.stack[0].title ? " fe" : "") + '" data-ring="' + r + '" data-i="' + i + '" data-n="' + size + '">' + esc(t.name) + "</span>"; }
  });
  var board = toolBoard();
  return '<div class="tech"><div class="tech-copy rv"><span class="eyebrow">04 · Technology</span><h2 class="h-lg">Tools we <span class="serif">use</span></h2>' +
    '<p class="lead" style="margin-top:20px">The tools we reach for, from layout and interaction to data and version control. Chosen for speed, accessibility and easy handover.</p>' +
    "</div>" +
    '<div class="orbit rv" aria-hidden="true"><i class="ring r1"></i><i class="ring r2"></i><i class="ring r3"></i><div class="core"><span class="logo-mark"></span><b>NexaHub</b></div>' + orbs + "</div></div>" + board;
}

/* Side rail that shows where you are on the home page */
function railHtml() {
  var L = [["sec-work", "Work"], ["sec-capabilities", "Capabilities"], ["sec-process", "Process"], ["sec-technology", "Technology"], ["sec-faq", "FAQ"]];
  return '<nav class="rail" aria-label="Page sections"><ul>' + L.map(function (x) { return '<li><a href="#/" data-target="#' + x[0] + '"><span class="rl">' + x[1] + "</span><i></i></a></li>"; }).join("") + "</ul></nav>";
}

/* Testimonials: renders nothing until C.testimonials has real entries */
function testimonialsHtml() {
  var T = C.testimonials || [];
  if (!T.length) return "";
  var initials = function (n) { return n.split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase(); };
  var stars = '<span class="tq-stars" role="img" aria-label="5 out of 5">' + new Array(6).join('<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L10 14.2 5 17l1.2-5.6L2 7.6l5.6-.6z"/></svg>') + "</span>";
  return '<section class="section wrap" id="sec-testimonials">' + head("Kind words", 'What clients <span class="serif">say</span>', "", "Honest words from the people we have built with, on what it was like to work together and what changed afterwards.") + '<div class="testi">' + T.map(function (t, i) {
    return '<figure class="tq' + "" + ' rv" style="--d:' + (i * 0.08) + 's"><div class="tq-top">' + stars + (t.project ? '<span class="tq-tag mono">' + esc(t.project) + "</span>" : "") + (t.sample ? '<span class="tq-tag sample mono">Sample</span>' : "") + "</div>" +
      "<blockquote>" + esc(t.quote) + '</blockquote><figcaption><span class="tq-av" aria-hidden="true">' + esc(initials(t.name)) + '</span><span><b>' + esc(t.name) + "</b>" + (t.role ? "<small>" + esc(t.role) + "</small>" : "") + "</span></figcaption></figure>";
  }).join("") + "</div></section>";
}

/* ---------- Home: capability tabs, process scroll, orbit, side rail ---------- */
var homeCleanup = null;
function bindHome() {
  var offs = [];

  var tabs = $$("[data-cap]", main), panel = $("#cap-panel");
  function selectCap(id, focus) {
    var c = C.capabilities.filter(function (x) { return x.id === id; })[0]; if (!c || !panel) return;
    tabs.forEach(function (t) { var on = t.getAttribute("data-cap") === id; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    panel.setAttribute("aria-labelledby", "cap-tab-" + id);
    panel.innerHTML = capPanel(c);
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectCap(t.getAttribute("data-cap")); });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = tabs.length, j = -1;
      if (k === "ArrowDown" || k === "ArrowRight") j = (i + 1) % n;
      else if (k === "ArrowUp" || k === "ArrowLeft") j = (i - 1 + n) % n;
      else if (k === "Home") j = 0; else if (k === "End") j = n - 1;
      if (j > -1) { e.preventDefault(); selectCap(tabs[j].getAttribute("data-cap"), true); }
    });
  });

  var stepsEl = $("#steps", main), stepEls = $$(".step", main), compact = window.matchMedia("(max-width: 560px)");
  var railEl = $(".rail", main), railLinks = $$(".rail a", main), secs = railLinks.map(function (a) { return $(a.getAttribute("data-target"), main); }), cta = $(".cta", main);
  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    if (stepsEl) {
      /* Progress line fills as the steps scroll into view; each node lights up when the line reaches it */
      var r = stepsEl.getBoundingClientRect();
      var p = compact.matches ? (vh * 0.75 - r.top) / r.height : (vh * 0.8 - r.top) / (vh * 0.45);
      p = Math.min(1, Math.max(0, p));
      stepsEl.style.setProperty("--p", p.toFixed(3));
      stepEls.forEach(function (st, i) { st.classList.toggle("done", p > i / stepEls.length); });
    }
    if (railEl) {
      var ctaTop = cta ? cta.getBoundingClientRect().top : 1e9;
      railEl.classList.toggle("show", window.scrollY > vh * 0.7 && ctaTop > vh * 0.55);
      var act = -1;
      secs.forEach(function (sec, i) { if (sec && sec.getBoundingClientRect().top < vh * 0.45) act = i; });
      railLinks.forEach(function (a, i) { a.classList.toggle("on", i === act); if (i === act) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }
  }
  function onS() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onS, { passive: true }); window.addEventListener("resize", onS);
  offs.push(function () { window.removeEventListener("scroll", onS); window.removeEventListener("resize", onS); });
  if (railEl) railEl.addEventListener("click", function (e) {
    var a = e.target.closest("a"); if (!a) return;
    e.preventDefault();
    var t = $(a.getAttribute("data-target"), main); if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
  update();

  var orbit = $(".orbit", main);
  if (orbit) {
    var os = $$(".orb", orbit), R = [0.24, 0.36, 0.47], P = [60000, -90000, 130000], off = [0, 0, 0];
    var base = os.map(function (el) { return (+el.getAttribute("data-i") / +el.getAttribute("data-n")) * Math.PI * 2 + (+el.getAttribute("data-ring")) * 0.7; });
    var hover = false, vis = true, last = performance.now(), raf = 0;
    var place = function () {
      var w = orbit.clientWidth;
      os.forEach(function (el, k) {
        var r = +el.getAttribute("data-ring"), a = base[k] + off[r];
        el.style.transform = "translate(" + (w / 2 + Math.cos(a) * R[r] * w) + "px," + (w / 2 + Math.sin(a) * R[r] * w) + "px) translate(-50%,-50%)";
      });
    };
    place();
    window.addEventListener("resize", place); offs.push(function () { window.removeEventListener("resize", place); });
    if (!reduce) {
      var tick = function (now) {
        var dt = Math.min(now - last, 100); last = now;
        if (!hover && vis) { for (var r = 0; r < 3; r++) off[r] += dt * 2 * Math.PI / P[r]; place(); }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      orbit.addEventListener("pointerenter", function () { hover = true; });
      orbit.addEventListener("pointerleave", function () { hover = false; });
      if ("IntersectionObserver" in window) { var vio = new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }); vio.observe(orbit); offs.push(function () { vio.disconnect(); }); }
      offs.push(function () { cancelAnimationFrame(raf); });
    }
  }
  homeCleanup = function () { offs.forEach(function (f) { f(); }); };
}
