/* ---------------------------------------------------------------------------
 * layout/footer.js
 * Site footer (rendered once into #foot).
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

/* ---------- Footer ---------- */
(function () {
  var soc = C.socials.map(function (s) { return '<a href="' + esc(safeHref(s.href)) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '<i aria-hidden="true">↗</i></a>'; }).join("");
  $("#foot").innerHTML = '<div class="foot-inner"><div class="foot-grid">' +
    '<div class="foot-brand"><a class="logo" href="#/" aria-label="NexaHub home"><span class="logo-mark" aria-hidden="true"></span>NexaHub</a>' +
    '<p>' + esc(C.site.title) + ' for brands, interfaces and websites. One team from first sketch to launch.</p>' +
    '<a class="foot-mail" href="mailto:' + esc(C.site.email) + '"><span>Email us</span><b>' + esc(C.site.email) + '</b></a></div>' +
    '<nav class="foot-col" aria-label="Footer pages"><h3 class="mono">Navigate</h3><a href="#/">Home</a><a href="#/work">Work</a><a href="#/services">Services</a><a href="#/pricing">Pricing</a><a href="#/blog">Blog</a><a href="#/faq">FAQ</a><a href="#/contact">Contact</a></nav>' +
    '<div class="foot-col"><h3 class="mono">Services</h3><a href="#/services">Web development</a><a href="#/services">UI/UX design</a><a href="#/services">Branding</a><a href="#/pricing">Social media design</a></div>' +
    '<div class="foot-col"><h3 class="mono">Elsewhere</h3>' + soc + '</div></div>' +
    '<div class="foot-bot"><span>© ' + new Date().getFullYear() + ' NexaHub. All rights reserved.</span><span class="foot-st"><i></i>' + esc(C.site.availability.note) + '</span><span class="foot-r"><button class="motion-t" id="motion-t" type="button" aria-pressed="true"><i aria-hidden="true"></i><span>Motion: on</span></button><span>' + esc(C.site.location || "") + '</span></span></div>' +
    '<div class="wordmark" aria-hidden="true">NexaHub</div></div>';
})();
