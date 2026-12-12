/* ---------------------------------------------------------------------------
 * pages/work.js
 * Work index (search + filters), project case-study page, gallery, next/previous and related projects.
 * Classic script (no modules, no build step): top-level names are shared across
 * the files listed in index.html, so keep that load order.
 * ------------------------------------------------------------------------- */
"use strict";

/* Work index */
var W = { q: "", cat: "all" };
function filtered() {
  var q = W.q.trim().toLowerCase();
  return C.projects.filter(function (p) {
    if (W.cat !== "all" && p.category !== W.cat) return false;
    return (
      !q ||
      (p.name + " " + p.summary + " " + C.categories[p.category])
        .toLowerCase()
        .indexOf(q) > -1
    );
  });
}
/* One card per project: cover, category, name, a one-line description and what it is built with,
   so a first-time visitor can tell what each project is without opening it. */
function projectCard(p, i) {
  var tech = (p.technologies || []).slice(0, 3);
  var meta = p.inProgress
    ? '<span class="pj-chip pj-wip mono">In progress</span>'
    : tech
        .map(function (t) {
          return '<span class="pj-chip mono">' + esc(t) + "</span>";
        })
        .join("");
  return (
    '<a class="pjcard rv" data-cursor href="#/work/' +
    esc(p.slug) +
    '" style="--d:' +
    (i % 4) * 0.06 +
    's">' +
    cover(p, "", false) +
    '<div class="pj-body"><span class="pj-cat mono">' +
    esc(C.categories[p.category]) +
    (p.date ? " · " + esc(p.date) : "") +
    "</span><h3>" +
    esc(p.name) +
    "</h3><p>" +
    esc(p.summary) +
    "</p>" +
    '<div class="pj-foot"><span class="pj-meta">' +
    meta +
    '</span><span class="pj-go" aria-hidden="true">→</span></div></div></a>'
  );
}
function indexHtml() {
  var list = filtered();
  if (!list.length)
    return '<div class="empty"><strong>No projects match.</strong><button class="btn" type="button" data-reset>Clear filters</button></div>';
  return list.map(projectCard).join("");
}
views.work = function () {
  var used = Object.keys(C.categories).filter(function (k) {
    return C.projects.some(function (p) {
      return p.category === k;
    });
  });
  var arts = C.projects.filter(function (p) {
    return p.featured;
  });
  arts.total = C.projects.length;
  var count = function (k) {
    return C.projects.filter(function (p) {
      return k === "all" || p.category === k;
    }).length;
  };
  var chip = function (k, label) {
    return (
      '<button class="chip" type="button" data-cat="' +
      k +
      '" aria-pressed="' +
      (W.cat === k) +
      '">' +
      esc(label) +
      "<i>" +
      count(k) +
      "</i></button>"
    );
  };
  return (
    pageHero(
      "Work",
      'Selected <em class="serif acc">projects</em>',
      "Websites, brands and products we have designed and built. Each card says what the project is and what it is built with. Filter by type or search.",
      ART.pageWork(arts),
    ) +
    '<div class="work-body">' +
    '<div class="filters" role="group" aria-label="Filter projects">' +
    chip("all", "All") +
    used
      .map(function (k) {
        return chip(k, C.categories[k]);
      })
      .join("") +
    '<input class="search" id="q" type="search" placeholder="Search projects" aria-label="Search projects" value="' +
    esc(W.q) +
    '"></div>' +
    '<p class="count" id="count" role="status" aria-live="polite"></p><div class="pjgrid" id="index"></div></div>'
  );
};
function refreshIndex() {
  var list = filtered();
  $("#index").innerHTML = indexHtml();
  observe();
  $("#count").textContent =
    list.length + (list.length === 1 ? " project" : " projects");
  $$("[data-cat]", main).forEach(function (b) {
    b.setAttribute(
      "aria-pressed",
      String(b.getAttribute("data-cat") === W.cat),
    );
  });
}

/* Optional project gallery: add `gallery: ["url", …]` to a project in data.js. Nothing renders without it. */
function galleryHtml(p) {
  if (!p.gallery || !p.gallery.length) return "";
  return (
    '<div class="wrap gal">' +
    p.gallery
      .map(function (u, i) {
        return (
          '<img class="fade rv" style="--d:' +
          i * 0.06 +
          's" onload="this.classList.add(\'ok\')" onerror="this.remove()" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="' +
          esc(u) +
          '" alt="' +
          esc(p.name) +
          " screen " +
          (i + 1) +
          '">'
        );
      })
      .join("") +
    "</div>"
  );
}
views.project = function (slug) {
  var i = C.projects.findIndex(function (p) {
    return p.slug === slug;
  });
  if (i < 0) return views.notfound();
  var p = C.projects[i],
    next = C.projects[(i + 1) % C.projects.length];
  var secs = [
    ["Overview", p.overview],
    ["Problem", p.problem],
    ["Design process", p.designProcess],
    ["Engineering", p.engineering],
    ["Challenges", p.challenges],
    ["Outcome", p.outcome],
  ].filter(function (s) {
    return s[1];
  });
  var links = p.links
    .map(function (l) {
      if (!l.href)
        return (
          '<span class="btn solid is-soon" role="link" aria-disabled="true" title="Link coming soon">' +
          esc(l.label) +
          " <small>· coming soon</small></span>"
        );
      return (
        '<a class="btn solid" href="' +
        esc(safeHref(l.href)) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(l.label) +
        " ↗</a>"
      );
    })
    .join(" ");
  return (
    '<div class="case-top"><a class="back" href="#/work">← All work</a><h1 class="h-xl"><span class="line"><span>' +
    esc(p.name) +
    "</span></span></h1>" +
    '<dl class="case-meta"><div><dt>Category</dt><dd>' +
    esc(C.categories[p.category]) +
    "</dd></div>" +
    (p.date ? "<div><dt>Date</dt><dd>" + esc(p.date) + "</dd></div>" : "") +
    (p.technologies.length
      ? "<div><dt>Technologies</dt><dd>" +
        p.technologies.map(esc).join(", ") +
        "</dd></div>"
      : "") +
    "</dl></div>" +
    '<div class="case-hero rv">' +
    cover(p) +
    "</div>" +
    galleryHtml(p) +
    '<div class="case-body"><div class="rv">' +
    (links
      ? '<div style="display:flex;gap:10px;flex-wrap:wrap">' + links + "</div>"
      : "") +
    '</div><div class="rv">' +
    secs
      .map(function (s) {
        return (
          '<section class="cs"><h3 class="mono">' +
          esc(s[0]) +
          "</h3><p>" +
          esc(s[1]) +
          "</p></section>"
        );
      })
      .join("") +
    (secs.length < 2
      ? '<p class="case-note">A full write-up (problem, process, outcome) has not been added for this project yet.</p>'
      : "") +
    "</div></div>" +
    explore(i) +
    related(p)
  );
};

/* "Keep exploring": big previous/next cards, then a swipeable row of every other project */
function explore(i) {
  var n = C.projects.length,
    prev = C.projects[(i - 1 + n) % n],
    next = C.projects[(i + 1) % n];
  var nav = function (x, dir) {
    return (
      '<a class="xp-c xp-' +
      dir +
      ' rv" data-cursor href="#/work/' +
      esc(x.slug) +
      '"><span class="xp-th">' +
      cover(x) +
      '</span><span class="xp-t"><span class="mono">' +
      (dir === "prev" ? "← Previous project" : "Next project →") +
      "</span><b>" +
      esc(x.name) +
      "</b><em>" +
      esc(x.summary) +
      "</em></span></a>"
    );
  };
  /* every other project, starting with the ones after this one so the row feels like "what is next" */
  var rest = [];
  for (var k = 1; k < n; k++) rest.push(C.projects[(i + k) % n]);
  var tiles = rest
    .map(function (x) {
      return (
        '<a class="xp-tile" data-cursor href="#/work/' +
        esc(x.slug) +
        '">' +
        cover(x) +
        '<span class="xp-tn"><b>' +
        esc(x.name) +
        "</b><em>" +
        esc(C.categories[x.category]) +
        "</em></span></a>"
      );
    })
    .join("");
  return (
    '<section class="wrap xp"><div class="xp-top rv"><div><span class="eyebrow">Keep exploring</span><h2 class="h-lg">More <span class="serif">projects</span></h2>' +
    '<p class="sub">Step through them one by one, or pick any project from the row below.</p></div><a class="btn" href="#/work">All projects <span aria-hidden="true">→</span></a></div>' +
    '<div class="xp-nav">' +
    nav(prev, "prev") +
    nav(next, "next") +
    "</div>" +
    '<div class="xp-railwrap rv"><div class="xp-railhead"><span class="mono">All projects</span><span class="xp-btns"><button type="button" class="xp-arrow" data-rail="-1" aria-label="Scroll projects left">←</button><button type="button" class="xp-arrow" data-rail="1" aria-label="Scroll projects right">→</button></span></div>' +
    '<div class="xp-rail" id="xp-rail" tabindex="0" aria-label="All projects">' +
    tiles +
    "</div></div></section>"
  );
}

function related(p) {
  var r = C.projects
    .filter(function (x) {
      return x.category === p.category && x.slug !== p.slug;
    })
    .slice(0, 3);
  if (!r.length) return "";
  return (
    '<section class="wrap related"><div class="sec-head rv"><div><span class="eyebrow">More in ' +
    esc(C.categories[p.category]) +
    '</span></div></div><div class="rel-grid">' +
    r
      .map(function (x, i) {
        return (
          '<a class="card sm rv" data-cursor href="#/work/' +
          esc(x.slug) +
          '" style="--d:' +
          i * 0.07 +
          's">' +
          cover(x) +
          '<div class="card-meta"><h3>' +
          esc(x.name) +
          '</h3></div><span class="card-go">View project <i aria-hidden="true">→</i></span></a>'
        );
      })
      .join("") +
    "</div></section>"
  );
}
