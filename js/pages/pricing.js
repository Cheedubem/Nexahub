/* ---------------------------------------------------------------------------
 * pages/pricing.js
 * Monthly social media estimate (#/pricing): pick a plan, add extras and a commitment length
 * and get a live estimate. Rates come from js/data/pricing.js.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

function money(n) { return C.pricing.currency + Math.round(n).toLocaleString("en-US"); }

/* The maths in one place. `sel` = { plan, addons: [ids], packs, term } -> numbers and lines for the summary */
function priceEstimate(sel) {
  var P = C.pricing, plan = P.plans.filter(function (p) { return p.id === sel.plan; })[0] || P.plans[0];
  var term = P.terms.filter(function (t) { return t.months === sel.term; })[0] || P.terms[0];
  var lines = [{ label: plan.name, amount: plan.price }], monthly = plan.price, once = 0, onceLines = [];
  if (P.extra && sel.packs > 0) { var ex = sel.packs * P.extra.price; monthly += ex; lines.push({ label: sel.packs * P.extra.pack + " extra designs", amount: ex }); }
  (P.addons || []).forEach(function (a) {
    if (sel.addons.indexOf(a.id) < 0) return;
    if (a.once) { once += a.price; onceLines.push({ label: a.label, amount: a.price }); } else { monthly += a.price; lines.push({ label: a.label, amount: a.price }); }
  });
  var off = monthly * term.discount, after = monthly - off;
  return { plan: plan, term: term, lines: lines, onceLines: onceLines, monthly: monthly, off: off, perMonth: after, once: once, total: after * term.months + once };
}

function estimateText(e) {
  var t = ["Monthly social media estimate (from the website calculator)", "Pack: " + e.plan.name + " (" + money(e.plan.price) + " per month)"];
  e.lines.slice(1).forEach(function (l) { t.push("+ " + l.label + " (" + money(l.amount) + "/month)"); });
  e.onceLines.forEach(function (l) { t.push("+ " + l.label + " (one-time " + money(l.amount) + ")"); });
  t.push("Length: " + e.term.label + (e.term.discount ? " (" + Math.round(e.term.discount * 100) + "% off)" : ""));
  t.push("Estimate: " + money(e.perMonth) + " per month" + (e.term.months > 1 || e.once ? ", " + money(e.total) + " in total" : ""));
  return t.join("\n");
}

views.pricing = function () {
  var P = C.pricing, n = 0;
  var plans = P.plans.map(function (p) {
    return '<label class="pp"><input type="radio" name="plan" value="' + esc(p.id) + '"' + (p.id === P.defaultPlan ? " checked" : "") + '><span class="pp-in"><span class="pp-dot" aria-hidden="true"></span><span class="pp-name"><b>' + esc(p.name) + "</b><small>" + esc(p.tag || "") + '</small></span><ul class="pp-list">' +
      p.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><span class="pp-cost"><strong>' + money(p.price) + "<small> / month</small></strong>" + (p.designs ? '<em class="mono">' + esc(p.designs) + "</em>" : "") + "</span></span></label>";
  }).join("");
  var addon = function (a) {
    return '<label class="ao"><input type="checkbox" name="addon" value="' + esc(a.id) + '"><span class="ao-in"><span class="ao-box" aria-hidden="true"></span><span class="ao-t"><b>' + esc(a.label) + "</b><small>" + esc(a.desc) + '</small></span><span class="ao-p mono">+' + money(a.price) + (a.once ? "" : "/mo") + "</span></span></label>";
  };
  var terms = P.terms.map(function (t, i) {
    return '<label class="tm"><input type="radio" name="term" value="' + t.months + '"' + (i === 0 ? " checked" : "") + '><span><b>' + esc(t.label) + "</b><small>" + (t.discount ? Math.round(t.discount * 100) + "% off" : t.months === 1 ? "No commitment" : "Pay monthly") + "</small></span></label>";
  }).join("");
  var fs = function (t, body) { n++; return '<fieldset class="est-fs rv"><legend><span class="mono">' + pad(n) + "</span>" + esc(t) + "</legend>" + body + "</fieldset>"; };
  var sampleTag = P.extrasSample ? '<p class="est-sample mono"><span>Sample</span> Extras and multi-month discounts are placeholder rates for now.</p>' : "";
  var stepper = P.extra ? fs("Need more designs?", sampleTag + '<div class="stepper"><div class="stepper-t"><b>' + esc(P.extra.label) + "</b><small>" + esc(P.extra.desc) + " " + money(P.extra.price) + ' per pack.</small></div><div class="stepper-c"><button type="button" class="st-b" data-step="-1" aria-label="Fewer extra design packs">−</button><output id="packs-out" aria-live="polite">0</output><button type="button" class="st-b" data-step="1" aria-label="More extra design packs">+</button></div></div>') : "";
  return pageHero("Pricing", 'Monthly <em class="serif acc">social media</em> packages', "Pick the pack that fits your business and see what it costs, per month or over a few months. Scope is confirmed with you before we start.", ART.pageServices(),
      '<a class="btn solid" href="#/pricing" data-goto="est">Build my estimate <span aria-hidden="true">↓</span></a><a class="btn" href="#/contact">Talk to us first</a>') +
    '<div class="wrap est-wrap" id="est">' + (P.sample ? '<p class="est-sample mono"><span>Sample rates</span> These numbers are placeholders until the real rates are added.</p>' : "") +
    (P.intro && P.intro.length ? '<div class="est-intro rv">' + P.intro.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div>" : "") +
    '<form class="est" id="est-form" novalidate><div class="est-main">' +
    fs("Choose a monthly pack", '<div class="pp-list-wrap">' + plans + "</div>") + stepper +
    (P.addons && P.addons.length ? fs("Add extras", '<div class="ao-grid">' + P.addons.map(addon).join("") + "</div>") : "") +
    fs("How many months?", '<div class="tm-row">' + terms + "</div>") +
    '</div><aside class="est-sum" aria-label="Your estimate"><div class="est-card"><span class="mono est-k">Your estimate</span><div id="est-out" aria-live="polite"></div>' +
    '<a class="btn solid est-cta" id="est-send" href="#/contact">Request this pack <span aria-hidden="true">↗</span></a><button type="button" class="btn est-copy" id="est-copy">Copy summary</button>' +
    '<p class="est-fine">An estimate, not a final quote. We confirm scope and price with you before any work starts.</p></div></aside></form></div>';
};

function bindPricing() {
  var form = $("#est-form"); if (!form) return;
  var packs = 0, out = $("#est-out"), last = null;
  function sel() {
    var d = new FormData(form);
    return { plan: d.get("plan"), addons: d.getAll("addon"), packs: packs, term: parseInt(d.get("term"), 10) || 1 };
  }
  function row(l, sign) { return '<li><span>' + esc(l.label) + '</span><span class="mono">' + sign + money(l.amount) + "</span></li>"; }
  function render() {
    var e = last = priceEstimate(sel());
    var po = $("#packs-out"); if (po) po.textContent = String(packs);
    out.innerHTML = '<div class="est-big"><b>' + money(e.perMonth) + "</b><span>per month</span></div>" +
      '<ul class="est-lines">' + e.lines.map(function (l, i) { return row(l, i ? "+" : ""); }).join("") +
      (e.off ? '<li class="off"><span>' + esc(e.term.label) + " discount</span><span class=\"mono\">−" + money(e.off) + "</span></li>" : "") + "</ul>" +
      (e.onceLines.length ? '<div class="est-once"><span class="mono">One-time</span><ul class="est-lines">' + e.onceLines.map(function (l) { return row(l, "+"); }).join("") + "</ul></div>" : "") +
      ((e.term.months > 1 || e.once) ? '<div class="est-total"><span>Total for ' + (e.term.months > 1 ? e.term.months + " months" : "the first month") + "</span><b>" + money(e.total) + "</b></div>" : "");
  }
  form.addEventListener("change", render);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  form.addEventListener("click", function (e) {
    var b = e.target.closest(".st-b"); if (!b) return;
    packs = Math.min(10, Math.max(0, packs + parseInt(b.getAttribute("data-step"), 10))); render();
  });
  /* Send the estimate to the contact form (it pre-fills the note) */
  $("#est-send").addEventListener("click", function () { try { sessionStorage.setItem("nx-estimate", estimateText(last)); } catch (err) { } });
  $("#est-copy").addEventListener("click", function (e) {
    var btn = e.currentTarget, txt = estimateText(last);
    function done(m) { btn.textContent = m; setTimeout(function () { btn.textContent = "Copy summary"; }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { done("Copied"); }, function () { done("Copy failed"); });
    else done("Copy not supported");
  });
  /* "Build my estimate" scrolls to the calculator (a plain #est link would trigger the router) */
  $$("[data-goto]", main).forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); var t = $("#" + a.getAttribute("data-goto")); if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); });
  });
  render();
}
