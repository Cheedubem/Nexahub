/* ---------------------------------------------------------------------------
 * core/router.js
 * Hash router (#/work/slug...), per-route title and meta tags.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

/* Stop the browser restoring an old scroll position on reload; the router decides where the page starts */
try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}

/* ---------- Router ---------- */
/* Search/share metadata per route */
function metaFor(id, parts) {
  var M = C.meta || {};
  if (id === "blog" && parts[1]) { var po = C.posts.filter(function (x) { return x.slug === decodeURIComponent(parts[1]); })[0]; if (po) return po.excerpt; }
  if (id === "work" && parts[1]) { var pr = C.projects.filter(function (x) { return x.slug === decodeURIComponent(parts[1]); })[0]; if (pr && pr.overview) return pr.overview; }
  return M[id] || M.home || "";
}
function setMeta(desc, title) {
  function put(sel, attr, val) { var el = document.querySelector(sel); if (el) el.setAttribute(attr, val); }
  put('meta[name="description"]', "content", desc);
  put('meta[property="og:title"]', "content", title);
  put('meta[property="og:description"]', "content", desc);
  put('meta[name="twitter:title"]', "content", title);
  put('meta[name="twitter:description"]', "content", desc);
}

var TITLES = { home: "NexaHub", work: "Work", services: "Services", contact: "Contact", faq: "FAQ", blog: "Blog", pricing: "Pricing" };
function route() {
  if (homeCleanup) { homeCleanup(); homeCleanup = null; }
  var parts = (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  var id = parts[0] || "home", html, title;
  if (id === "work" && parts[1]) {
    var slug = decodeURIComponent(parts[1]);
    html = views.project(slug);
    var pr = C.projects.filter(function (p) { return p.slug === slug; })[0];
    title = pr ? pr.name : "Not found";
  } else if (id === "blog" && parts[1]) {
    var ps = decodeURIComponent(parts[1]); html = views.post(ps);
    var po = C.posts.filter(function (x) { return x.slug === ps; })[0]; title = po ? po.title : "Not found";
  } else if (id === "home" || id === "work" || id === "services" || id === "contact" || id === "faq" || id === "blog" || id === "pricing") { html = views[id](); title = TITLES[id]; }
  else { html = views.notfound(); title = "Not found"; id = ""; }
  main.innerHTML = html;
  $("#foot").hidden = false;
  document.title = (id === "home" ? "" : title + " · ") + "NexaHub";
  setMeta(metaFor(id, parts), document.title);
  if (id === "blog" && parts[1] && $("#read-bar")) bindProgress();
  $$("[data-nav]").forEach(function (a) { if (a.getAttribute("data-nav") === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  syncInd(); closeMenu(); hidePeek();
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  main.focus({ preventScroll: true });
  if (id === "work" && !parts[1]) refreshIndex();
  if (id === "contact") bindContact();
  if (id === "faq") bindFaq();
  if (id === "pricing") bindPricing();
  if (id === "home") { bindHero(); bindHome(); } else if (id === "work" || id === "services" || id === "contact" || id === "faq" || id === "pricing" || (id === "blog" && !parts[1])) bindHero();
  observe();
}
window.addEventListener("hashchange", route);
