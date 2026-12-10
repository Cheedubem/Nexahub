/* ---------------------------------------------------------------------------
 * pages/contact.js
 * Contact page: click-first brief form (FormSubmit with mailto fallback).
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

views.contact = function () {
  var f = function (id, label, input) { return '<div class="field"><label for="' + id + '">' + label + "</label>" + input + '<div class="err" id="' + id + '-err" aria-live="polite"></div></div>'; };
  var needs = [["Website or web app", "web", "Fast, accessible builds"], ["UI/UX design", "ui", "Flows and interfaces"], ["Branding", "brand", "Logo and identity"], ["Social media design", "social", "Posts and campaigns"], ["Not sure yet", "search", "We will work it out"]];
  var fs = function (n, t, hint, body) { return '<fieldset class="fs"><legend><span class="mono">' + pad(n) + '</span>' + esc(t) + (hint ? '<small>' + esc(hint) + "</small>" : "") + "</legend>" + body + "</fieldset>"; };
  var radios = function (name, opts, def) { return '<div class="chip-row">' + opts.map(function (t, i) { return '<label class="opt"><input type="radio" name="' + name + '" value="' + esc(t) + '"' + (i === def ? " checked" : "") + "><span>" + esc(t) + "</span></label>"; }).join("") + "</div>"; };
  var steps = [["Send your brief", "Tell us what you are building and what you need."], ["We reply", "You get a personal reply with questions or next steps."], ["We plan it together", "Scope and timeline agreed before any work begins."]];
  return pageHero(C.site.availability.note || "Contact", 'Let’s <em class="serif acc">talk.</em>', "Tell us about your project. A few clicks is plenty to get started, and we can cover the details on a call.", ART.pageContact(), "", true) +
    '<div class="contact contact2">' +
    '<div class="contact-grid"><aside class="c-side">' +
    '<a class="c-mail" href="mailto:' + esc(C.site.email) + '"><span class="mono">Email</span><b>' + esc(C.site.email) + '</b><i aria-hidden="true">↗</i></a>' +
    '<ol class="c-steps">' + steps.map(function (s, i) { return '<li><span class="mono acc">' + pad(i + 1) + "</span><div><b>" + s[0] + "</b><p>" + s[1] + "</p></div></li>"; }).join("") + "</ol>" +
    '<div class="socials">' + C.socials.map(function (s) { return '<a href="' + esc(safeHref(s.href)) + '" target="_blank" rel="noopener noreferrer"><span>' + esc(s.label) + "</span><span>↗</span></a>"; }).join("") + "</div></aside>" +
    '<form class="form panel-f" id="cf" novalidate>' +
    fs(1, "What do you need?", "Pick all that apply.", '<div class="picks">' + needs.map(function (n) { return '<label class="pick"><input type="checkbox" name="need" value="' + esc(n[0]) + '"><span class="pk-b"><span class="pk-i">' + ART.icon(n[1], 30) + '</span><b>' + esc(n[0]) + '</b><small>' + esc(n[2]) + '</small><i class="pk-ok" aria-hidden="true">✓</i></span></label>'; }).join("") + '</div><div class="err" id="cf-need-err" aria-live="polite"></div>') +
    fs(2, "Where are you at?", "", radios("stage", ["Starting from scratch", "Redesigning something", "Ongoing support", "Not sure yet"], 3)) +
    fs(3, "When do you need it?", "", radios("when", ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"], 3)) +
    fs(4, "How should we reach you?", "", radios("how", ["Email", "WhatsApp", "Phone call"], 0) +
      '<div class="two">' + f("cf-name", "Name", '<input id="cf-name" name="name" autocomplete="name" placeholder="Your name" required>') + f("cf-email", "Email", '<input id="cf-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required>') + "</div>" +
      '<div class="field ph" id="ph-wrap" hidden><label for="cf-phone">Phone or WhatsApp number</label><input id="cf-phone" name="phone" type="tel" autocomplete="tel" placeholder="+234 …"><div class="err" id="cf-phone-err" aria-live="polite"></div></div>') +
    '<div class="note-wrap"><button type="button" class="note-t" id="note-t" aria-expanded="false" aria-controls="note-box">+ Add a note <span>(optional, we can cover details on the call)</span></button><div id="note-box" hidden><textarea id="cf-msg" name="message" rows="4" placeholder="Anything we should know?"></textarea></div></div>' +
    '<div class="hp" aria-hidden="true"><label>Leave empty<input name="website" tabindex="-1" autocomplete="off"></label></div>' +
    '<div class="sum" aria-live="polite"><span class="mono">Your brief</span><div id="sum-chips"></div></div>' +
    '<div id="cf-status" role="status" aria-live="polite"></div><div class="f-act"><button class="btn solid" id="cf-btn" type="submit">Send brief ↗</button><span class="mono f-note">Goes straight to ' + esc(C.site.email) + "</span></div></form></div></div>";
};
function bindContact() {
  var form = $("#cf"); if (!form) return;
  var status = $("#cf-status"), btn = $("#cf-btn");
  function setErr(id, m) { var e = $("#" + id + "-err"); if (e) e.textContent = m || ""; var el = $("#" + id); if (el) { if (m) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid"); } }
  function vals() { var d = new FormData(form); return { needs: d.getAll("need"), stage: d.get("stage"), when: d.get("when"), how: d.get("how"), name: (d.get("name") || "").trim(), email: (d.get("email") || "").trim(), phone: (d.get("phone") || "").trim(), note: (d.get("message") || "").trim(), trap: d.get("website") }; }
  function summary() {
    var v = vals(), parts = v.needs.concat([v.stage, v.when, "Via " + v.how]);
    $("#sum-chips").innerHTML = (v.needs.length ? "" : '<span class="sc empty">Pick what you need to start</span>') + parts.filter(function (x, i) { return v.needs.length || i >= v.needs.length; }).map(function (x) { return '<span class="sc">' + esc(x) + "</span>"; }).join("");
    $("#ph-wrap").hidden = v.how === "Email";
  }
  form.addEventListener("change", function () { summary(); if (vals().needs.length) $("#cf-need-err").textContent = ""; }); summary();
  /* Arriving from the pricing calculator: tick "Social media design" and put the estimate in the note */
  try {
    var est = sessionStorage.getItem("nx-estimate");
    if (est) {
      sessionStorage.removeItem("nx-estimate");
      var soc = form.querySelector('input[name="need"][value="Social media design"]'); if (soc) soc.checked = true;
      $("#cf-msg").value = est; $("#note-box").hidden = false; $("#note-t").setAttribute("aria-expanded", "true");
      form.dispatchEvent(new Event("change", { bubbles: true }));
    }
  } catch (err) { }
  var nt = $("#note-t"); nt.addEventListener("click", function () { var open = nt.getAttribute("aria-expanded") === "true"; nt.setAttribute("aria-expanded", String(!open)); $("#note-box").hidden = open; if (!open) $("#cf-msg").focus(); });
  function compose(v) { return "Needs: " + (v.needs.join(", ") || "-") + "\nStage: " + v.stage + "\nTimeline: " + v.when + "\nPrefers: " + v.how + (v.phone ? " (" + v.phone + ")" : "") + (v.note ? "\n\nNote: " + v.note : ""); }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = vals(), ok = true;
    $("#cf-need-err").textContent = v.needs.length ? "" : "Please pick at least one."; if (!v.needs.length) ok = false;
    setErr("cf-name", v.name ? "" : "Please enter your name."); if (!v.name) ok = false;
    var eok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email);
    setErr("cf-email", eok ? "" : "Please enter a valid email."); if (!eok) ok = false;
    var needPhone = v.how !== "Email" && v.phone.replace(/\D/g, "").length < 7;
    setErr("cf-phone", needPhone ? "Please add a number so we can reach you." : ""); if (needPhone) ok = false;
    status.innerHTML = "";
    if (!ok) { var first = form.querySelector("[aria-invalid='true']") || form.querySelector(".picks input"); if (first) first.focus(); return; }
    if (v.trap) return; // honeypot
    if (!C.site.formEndpoint) {
      status.innerHTML = '<div class="notice error">The form is not connected to a service yet, so nothing was sent. Please email <a class="link-u" href="mailto:' + esc(C.site.email) + '">' + esc(C.site.email) + "</a> directly.</div>";
      return;
    }
    var subject = "NexaHub enquiry: " + v.needs.join(", ");
    btn.disabled = true; btn.textContent = "Sending…";
    fetch(C.site.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ _subject: subject, _template: "table", name: v.name, email: v.email, needs: v.needs.join(", "), stage: v.stage, timeline: v.when, contact_via: v.how, phone: v.phone, note: v.note }) })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json().catch(function () { return {}; }); })
      .then(function (j) { if (j && (j.success === false || j.success === "false")) throw new Error(j.message || "rejected"); form.reset(); summary(); status.innerHTML = '<div class="notice ok">Brief sent. Thank you, we will reach out by ' + esc(v.how.toLowerCase()) + " soon.</div>"; })
      .catch(function () {
        var href = "mailto:" + C.site.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(compose(v) + "\n\n" + v.name + " (" + v.email + ")");
        status.innerHTML = '<div class="notice error">The brief could not be sent from here and nothing was delivered. <a class="link-u" href="' + esc(href) + '">Open it in your email app instead</a>.</div>';
      })
      .then(function () { btn.disabled = false; btn.textContent = "Send brief ↗"; });
  });
}
