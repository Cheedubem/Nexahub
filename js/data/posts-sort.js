/* ---------------------------------------------------------------------------
 * data/posts-sort.js
 * Runs after every post file has loaded: newest first.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
