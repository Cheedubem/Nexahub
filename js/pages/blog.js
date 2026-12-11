/* ---------------------------------------------------------------------------
 * pages/blog.js
 * Blog list, filters, article page, visual article blocks (steps, vs, stats...), reading-progress bar.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

/* ---------- Blog ---------- */
/* Count words in any block (text, lists and the visual blocks) */
function words(v) { return typeof v === "string" ? v.split(/\s+/).length : Array.isArray(v) ? v.reduce(function (n, y) { return n + words(y); }, 0) : v && typeof v === "object" ? Object.keys(v).reduce(function (n, k) { return n + words(v[k]); }, 0) : 0; }
function readMins(p) { return Math.max(2, Math.round(words(p.body) / 200)); }

/* Visual blocks used inside articles: steps, vs (do and don't), swatches, stats, tip */
function vsCol(c, cls) { return '<div class="vs-c ' + cls + '"><b>' + esc(c.t) + "</b><ul>" + c.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>"; }
function lum(h) { h = h.replace("#", ""); var c = [0, 2, 4].map(function (i) { var v = parseInt(h.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function visualBlock(b) {
  if (b.steps) return '<ol class="bx-steps">' + b.steps.map(function (s) { return "<li><b>" + esc(s.t) + "</b><span>" + esc(s.d) + "</span></li>"; }).join("") + "</ol>";
  if (b.vs) return '<div class="bx-vs">' + vsCol(b.vs.no, "no") + vsCol(b.vs.yes, "yes") + "</div>";
  if (b.swatches) return '<figure class="bx-sw"><div class="sw-row">' + b.swatches.items.map(function (s) {
    return '<div class="sw"><i style="background:' + esc(s[0]) + '"></i><b>' + esc(s[1]) + '</b><span class="mono">' + esc(s[0]) + "</span><small>" + esc(s[2] || "") + "</small></div>";
  }).join("") + "</div><figcaption>" + esc(b.swatches.title || "") + "</figcaption></figure>";
  if (b.stats) return '<div class="bx-stats">' + b.stats.map(function (s) { return "<div><b>" + esc(s.n) + "</b><span>" + esc(s.l) + "</span></div>"; }).join("") + "</div>";
  if (b.table) return '<div class="bx-tbl-w"><table class="bx-tbl"><thead><tr>' + b.table.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
    b.table.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return '<td data-l="' + esc(b.table.head[i]) + '">' + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  if (b.checklist) return '<fieldset class="bx-ck"><legend>' + esc(b.checklist.title) + "</legend>" + b.checklist.items.map(function (t) { return '<label><input type="checkbox"><i aria-hidden="true"></i><span>' + esc(t) + "</span></label>"; }).join("") + "</fieldset>";
  if (b.timeline) return '<ol class="bx-tl">' + b.timeline.map(function (s) { return "<li><b>" + esc(s.t) + "</b><span>" + esc(s.d) + "</span></li>"; }).join("") + "</ol>";
  if (b.proportion) { var tot = b.proportion.items.reduce(function (n, i) { return n + i[1]; }, 0);
    return '<figure class="bx-pr"><figcaption>' + esc(b.proportion.title) + '</figcaption><div class="pr-bar">' + b.proportion.items.map(function (i) { return '<span style="flex:' + i[1] + ";background:" + esc(i[2]) + '"><b>' + Math.round(i[1] / tot * 100) + "%</b></span>"; }).join("") +
      '</div><ul class="pr-key">' + b.proportion.items.map(function (i) { return '<li><i style="background:' + esc(i[2]) + '"></i>' + esc(i[0]) + "</li>"; }).join("") + "</ul></figure>"; }
  if (b.contrast) return '<figure class="bx-ct"><figcaption>' + esc(b.contrast.title) + '</figcaption><div class="ct-row">' + b.contrast.items.map(function (i) {
    var r = ratio(i.fg, i.bg), ok = r >= 4.5;
    return '<div class="ct" style="background:' + esc(i.bg) + ";color:" + esc(i.fg) + '"><strong>Aa</strong><span>' + esc(i.label) + '</span><em class="' + (ok ? "ok" : "bad") + '">' + r.toFixed(1) + ":1 · " + (ok ? "Pass" : "Fail") + "</em></div>";
  }).join("") + "</div></figure>";
  if (b.example) return '<figure class="bx-ex"><figcaption>' + esc(b.example.title) + '</figcaption><div class="ex-row">' + b.example.items.map(function (i) {
    return '<div class="ex ' + (i.good ? "good" : "bad") + '"><div class="ex-h"><span class="ex-av" aria-hidden="true"></span><b>yourbrand</b><em>' + esc(i.label) + "</em></div><p>" + esc(i.text) + '</p><div class="ex-f" aria-hidden="true"><i></i><i></i><i></i></div></div>';
  }).join("") + "</div></figure>";
  /* ---- v2 layouts: each article type has its own block ---- */
  if (b.ranked) return '<ol class="bx-rk">' + b.ranked.map(function (r, n) { return '<li><span class="rk-n" aria-hidden="true">' + pad(n + 1) + "</span><div><b>" + esc(r.t) + "</b><p>" + esc(r.d) + "</p></div></li>"; }).join("") + "</ol>";
  if (b.qa) return '<div class="bx-qa">' + b.qa.map(function (r) { return '<div class="qa"><p class="qa-q"><i aria-hidden="true">Q</i>' + esc(r.q) + '</p><p class="qa-a"><i aria-hidden="true">A</i>' + esc(r.a) + "</p></div>"; }).join("") + "</div>";
  if (b.myths) return '<div class="bx-my">' + b.myths.map(function (r) { return '<div class="my"><div class="my-m"><span class="mono">Myth</span><p>' + esc(r.myth) + '</p></div><div class="my-t"><span class="mono">Reality</span><p>' + esc(r.truth) + "</p></div></div>"; }).join("") + "</div>";
  if (b.terms) return '<dl class="bx-gl">' + b.terms.map(function (r) { return "<div><dt>" + esc(r.t) + "</dt><dd>" + esc(r.d) + "</dd></div>"; }).join("") + "</dl>";
  if (b.rewrite) return '<div class="bx-rw">' + b.rewrite.map(function (r) { return '<div class="rw"><p class="rw-b"><span class="mono">Before</span>' + esc(r.before) + '</p><p class="rw-a"><span class="mono">After</span>' + esc(r.after) + "</p>" + (r.why ? '<p class="rw-w">' + esc(r.why) + "</p>" : "") + "</div>"; }).join("") + "</div>";
  if (b.fact) return '<figure class="bx-fact"><b>' + esc(b.fact.n) + "</b><figcaption><strong>" + esc(b.fact.l) + "</strong>" + (b.fact.d ? "<span>" + esc(b.fact.d) + "</span>" : "") + "</figcaption></figure>";
  if (b.cards) return '<div class="bx-cd">' + b.cards.map(function (r, n) { return '<div class="cd"><span class="mono">' + esc(r.tag || pad(n + 1)) + "</span><b>" + esc(r.t) + "</b><p>" + esc(r.d) + "</p></div>"; }).join("") + "</div>";
  if (b.week) return '<div class="bx-wk" role="list">' + b.week.map(function (r) { return '<div class="wk" role="listitem"><span class="mono">' + esc(r.day) + "</span><b>" + esc(r.t) + "</b><p>" + esc(r.d) + "</p></div>"; }).join("") + "</div>";
  if (b.slides) return '<div class="bx-sl" tabindex="0" aria-label="Carousel slides, scroll sideways">' + b.slides.map(function (r, n) { return '<div class="sl"><span class="mono">' + (n + 1) + " / " + b.slides.length + "</span><b>" + esc(r.t) + "</b><p>" + esc(r.d) + "</p></div>"; }).join("") + "</div>";
  if (b.metrics) return '<div class="bx-mt">' + b.metrics.map(function (r) { return '<div class="mt"><b>' + esc(r.t) + "</b><p>" + esc(r.d) + '</p><span class="mt-do"><i class="mono">Do this</i>' + esc(r.do) + "</span></div>"; }).join("") + "</div>";
  if (b.pull) return '<p class="bx-pull">' + esc(b.pull) + "</p>";
  if (b.tip) return '<aside class="bx-tip"><span class="mono">Tip</span><p>' + esc(b.tip) + "</p></aside>";
  return "";
}
function fmtDate(d) { try { return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return d; } }
function postCover(p, cls) {
  var img = p.img ? '<img class="fade" onload="this.classList.add(\'ok\')" referrerpolicy="no-referrer" loading="lazy" decoding="async" src="' + esc(p.img) + '" alt="">' : "";
  return '<span class="pcv ' + (cls || "") + '"><span class="pcv-art">' + ART.thumb({ slug: p.slug, category: p.cat }) + "</span>" + img + '<span class="pcv-tag mono">' + esc(p.tag) + "</span></span>";
}
function postCard(p, i, big) {
  return '<a class="pc ' + (big ? "big " : "") + 'rv" style="--d:' + (i * 0.08) + 's" href="#/blog/' + esc(p.slug) + '">' + postCover(p) +
    '<span class="pc-b"><span class="pc-m mono">' + esc(fmtDate(p.date)) + " · " + readMins(p) + ' min read</span><h3>' + esc(p.title) + "</h3><p>" + esc(p.excerpt) + '</p><span class="card-go">Read article <i aria-hidden="true">→</i></span></span></a>';
}
function blogFilters() {
  var used = [];
  C.posts.forEach(function (p) { if (used.indexOf(p.cat) < 0) used.push(p.cat); });
  return '<div class="filters" role="group" aria-label="Filter articles"><button class="chip" type="button" data-bc="all" aria-pressed="true">All</button>' +
    used.map(function (k) { return '<button class="chip" type="button" data-bc="' + k + '" aria-pressed="false">' + esc(C.categories[k] || k) + "</button>"; }).join("") + "</div>";
}
function blogGrid(cat) {
  var list = C.posts.filter(function (p) { return cat === "all" || p.cat === cat; });
  return list.map(function (p, i) { return postCard(p, i, i === 0 && cat === "all"); }).join("");
}
views.blog = function () {
  return pageHero("Blog", 'Notes on <em class="serif acc">design</em>', "Short, practical articles on branding, interfaces and building websites that last.", ART.pageBlog(C.posts)) +
    '<div class="wrap blog-body">' + blogFilters() + '<div class="pc-grid" id="pc-grid">' + blogGrid("all") + "</div></div>" + ctaHtml();
};
views.post = function (slug) {
  var i = C.posts.findIndex(function (p) { return p.slug === slug; });
  if (i < 0) return views.notfound();
  var p = C.posts[i], others = C.posts.filter(function (x) { return x !== p; }).sort(function (x, y) { return (y.cat === p.cat) - (x.cat === p.cat); }).slice(0, 2);
  var body = p.body.map(function (b) {
    if (b.h) return "<h2>" + esc(b.h) + "</h2>";
    if (b.q) return "<blockquote>" + esc(b.q) + "</blockquote>";
    if (b.ul) return "<ul>" + b.ul.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    if (b.p === undefined) return visualBlock(b);
    return "<p>" + esc(b.p) + "</p>";
  }).join("");
  var toc = "";
  if (p.layout === "guide") {
    var hs = p.body.filter(function (b) { return b.h; });
    toc = '<nav class="toc" aria-label="In this guide"><span class="mono">In this guide</span>' + hs.map(function (b, n) { return '<a href="#/blog/' + esc(p.slug) + '" data-sec="' + n + '"><i>' + pad(n + 1) + "</i>" + esc(b.h) + "</a>"; }).join("") + "</nav>";
  }
  var hn = 0;
  body = body.replace(/<h2>/g, function () { return '<h2 id="sec-' + (hn++) + '">'; });
  return '<div class="read-bar" id="read-bar" aria-hidden="true"><i></i></div><article class="post' + (p.layout ? " lay-" + esc(p.layout) : "") + '"><header class="post-h wrap"><a class="back" href="#/blog">← All articles</a><span class="pcv-tag mono inline">' + esc(p.tag) + '</span><h1 class="post-t">' + esc(p.title) + '</h1><p class="post-ex">' + esc(p.excerpt) + '</p><div class="post-m mono"><span>NexaHub</span><i></i><span>' + esc(fmtDate(p.date)) + "</span><i></i><span>" + readMins(p) + " min read</span></div></header>" +
    '<div class="wrap"><div class="post-cover">' + postCover(p, "wide") + (p.credit ? '<small class="credit">Photo by ' + esc(p.credit) + ' on Unsplash</small>' : "") + '</div><div class="post-grid">' + toc + '<div class="prose">' + body + "</div></div></div></article>" +
    '<section class="wrap related"><div class="sec-head rv"><div><span class="eyebrow">Keep reading</span><h2 class="h-lg">More <span class="serif">articles</span></h2><p class="sec-sub">More short, practical reads on branding, interfaces and building for the web.</p></div><a class="link-u" href="#/blog">All articles →</a></div><div class="pc-grid two">' + others.map(function (x, k) { return postCard(x, k, false); }).join("") + "</div></section>" + ctaHtml();
};

/* Reading progress bar on article pages */
function bindProgress() {
  var bar = $("#read-bar i"), art = $(".prose");
  function upd() {
    if (!art) return;
    var r = art.getBoundingClientRect(), total = r.height - innerHeight * 0.6;
    var p = total > 0 ? Math.min(1, Math.max(0, (-r.top + innerHeight * 0.2) / total)) : 0;
    bar.style.transform = "scaleX(" + p.toFixed(3) + ")";
  }
  window.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd); upd();
  homeCleanup = function () { window.removeEventListener("scroll", upd); window.removeEventListener("resize", upd); };
}
