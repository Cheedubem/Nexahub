/* ---------------------------------------------------------------------------
 * pages/faq.js
 * FAQ page and the short FAQ on the home page.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

/* ---------- FAQ ---------- */
function faqItem(f, i) {
  return '<details class="qa rv" style="--d:' + (i % 6) * 0.04 + 's"><summary><span class="qa-q">' + esc(f.q) + '</span><i class="qa-i" aria-hidden="true"></i></summary><div class="qa-a"><p>' + esc(f.a) + "</p></div></details>";
}
function faqHome() {
  var items = C.faqHome.map(function (i) { return C.faq[i]; });
  return '<section class="section wrap" id="sec-faq"><div class="faq-grid"><div class="faq-side rv"><span class="eyebrow">FAQ</span><h2 class="h-lg">Questions, <span class="serif">answered</span></h2><p class="lead">The short answers to what people ask us most. Anything else, just ask.</p>' +
    '<div class="faq-ctas"><a class="btn solid" href="#/faq">All questions <span aria-hidden="true">→</span></a><a class="btn" href="#/contact">Ask us directly</a></div></div>' +
    '<div class="faq-list">' + items.map(faqItem).join("") + "</div></div></section>";
}
views.faq = function () {
  var groups = C.faqCats.map(function (c, ci) {
    var items = C.faq.filter(function (f) { return f.cat === c; });
    return items.length ? '<section class="faq-grp" data-grp="' + esc(c) + '" id="faq-' + ci + '"><h2 class="mono"><span>' + pad(ci + 1) + "</span>" + esc(c) + '</h2><div class="faq-list">' + items.map(faqItem).join("") + "</div></section>" : "";
  }).join("");
  var pills = '<button class="chip" type="button" data-fc="all" aria-pressed="true">All</button>' + C.faqCats.map(function (c) { return '<button class="chip" type="button" data-fc="' + esc(c) + '" aria-pressed="false">' + esc(c) + "</button>"; }).join("");
  return pageHero("FAQ", 'Questions, <em class="serif acc">answered</em>', "Everything people usually ask before starting a project. If yours is not here, we are one message away.", ART.pageFaq(), '<a class="btn solid" href="#/contact">Ask us directly <span aria-hidden="true">↗</span></a>') +
    '<div class="wrap faq-page"><div class="faq-tools"><div class="faq-pills" role="group" aria-label="Filter questions">' + pills + '</div><input class="search" id="fq" type="search" placeholder="Search questions" aria-label="Search questions"></div>' +
    '<p class="count" id="fq-count" role="status" aria-live="polite"></p><div id="faq-groups">' + groups + '</div><p class="faq-none" id="fq-none" hidden>No questions match. <a class="link-u" href="#/contact">Ask us directly</a>.</p>' +
    '<div class="faq-more rv"><h3>Still have a question?</h3><p>Send us a quick brief and we will pick it up on a call.</p><a class="btn solid" href="#/contact">Start a project <span aria-hidden="true">↗</span></a></div></div>';
};
function bindFaq() {
  var cat = "all", q = "", root = $("#faq-groups"); if (!root) return;
  function apply() {
    var shown = 0;
    $$(".faq-grp", root).forEach(function (g) {
      var any = 0;
      $$(".qa", g).forEach(function (d) {
        var ok = (cat === "all" || g.getAttribute("data-grp") === cat) && (!q || d.textContent.toLowerCase().indexOf(q) > -1);
        d.hidden = !ok; if (ok) { any++; shown++; d.classList.add("in"); }
      });
      g.hidden = !any;
    });
    $("#fq-count").textContent = shown + (shown === 1 ? " question" : " questions");
    $("#fq-none").hidden = shown > 0;
  }
  $$("[data-fc]").forEach(function (b) { b.addEventListener("click", function () { cat = b.getAttribute("data-fc"); $$("[data-fc]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); apply(); }); });
  $("#fq").addEventListener("input", function (e) { q = e.target.value.trim().toLowerCase(); apply(); });
  apply();
}
