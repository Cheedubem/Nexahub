/* ---------------------------------------------------------------------------
 * pages/notfound.js
 * 404 page.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

views.notfound = function () {
  return '<section class="nf wrap"><span class="eyebrow">404</span><h1 class="h-xl">Page not <em class="serif acc">found.</em></h1><p class="lead">That page does not exist, or it has moved. Try one of these instead.</p>' +
    '<div class="nf-links"><a class="btn solid" href="#/">Back home <span aria-hidden="true">→</span></a><a class="btn" href="#/work">See our work</a><a class="btn" href="#/blog">Read the blog</a><a class="btn" href="#/contact">Contact us</a></div></section>';
};
