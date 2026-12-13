/* ---------------------------------------------------------------------------
 * art-motifs.js
 * One-off thumbnail scenes for individual projects, so cards do not all look alike.
 * A project opts in with `art: "<name>"` in js/data/projects.js. Projects without it
 * keep the generic scene for their category (see thumb() in art.js).
 *
 * Each motif is { tone, draw }:
 *   tone  index into TONES in art.js (0 lime, 1 violet, 2 cyan, 3 orange, 4 amber, 5 pink, 6 sage)
 *   draw  function(ctx) returning SVG markup for a 400 x 500 canvas.
 *         ctx = { c, c2 (accent colours), id (gradient id prefix "…a" = accent gradient),
 *                 k (seeded random), P(x,y,w,h,r,extra) panel, bar(x,y,w,fill,h) pill }
 * ------------------------------------------------------------------------- */
"use strict";

(function () {
  var SH = 'style="filter:drop-shadow(0 18px 30px rgba(0,0,0,.5))"';
  var LINE = "rgba(255,255,255,.07)", SOFT = "rgba(255,255,255,.12)", INK = "rgba(255,255,255,.55)", SURF = "#14161b", DARK = "#0b0c0d", WHITE = "#f2f0ea";
  var MONO = 'font-family="JetBrains Mono,monospace"';
  function chip(x, y, w, label, c, size) {
    return '<g transform="translate(' + x + " " + y + ')"><rect width="' + w + '" height="28" rx="14" fill="' + SURF + '" stroke="' + c + '"/><text x="' + w / 2 + '" y="18.5" text-anchor="middle" ' + MONO + ' font-size="' + (size || 11) + '" fill="' + c + '">' + label + "</text></g>";
  }

  window.ART_MOTIFS = {

    /* Wakaa: booking and tracking transport */
    tracker: { tone: 4, draw: function (x) {
      var c = x.c, o = '<g transform="translate(44 138)">' + x.P(0, 0, 312, 200, 16, SH);
      [49, 98, 147].forEach(function (y) { o += '<path d="M0 ' + y + 'H312" stroke="' + LINE + '"/>'; });
      [78, 156, 234].forEach(function (v) { o += '<path d="M' + v + ' 0V200" stroke="' + LINE + '"/>'; });
      o += '<path d="M28 164C100 164 96 78 168 96S262 70 288 44" fill="none" stroke="' + SOFT + '" stroke-width="12" stroke-linecap="round"/>' +
        '<path d="M28 164C100 164 96 78 168 96S262 70 288 44" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 9"/>' +
        '<circle cx="28" cy="164" r="8" fill="' + SURF + '" stroke="' + c + '" stroke-width="2"/>' +
        '<circle cx="288" cy="44" r="10" fill="' + c + '"/><circle cx="288" cy="44" r="4" fill="' + DARK + '"/>' +
        '<g transform="translate(150 80)"><rect width="34" height="18" rx="4" fill="url(#' + x.id + 'a)"/><rect x="34" y="5" width="12" height="13" rx="3" fill="' + c + '"/><circle cx="9" cy="19" r="4" fill="' + DARK + '" stroke="' + WHITE + '"/><circle cx="38" cy="19" r="4" fill="' + DARK + '" stroke="' + WHITE + '"/></g></g>';
      o += '<g transform="translate(70 356)">' + x.P(0, 0, 260, 84, 14);
      for (var i = 0; i < 4; i++) {
        if (i < 3) o += '<path d="M' + (28 + i * 68) + " 26H" + (96 + i * 68) + '" stroke="' + (i < 2 ? c : SOFT) + '" stroke-width="2"/>';
        o += '<circle cx="' + (28 + i * 68) + '" cy="26" r="7" fill="' + (i < 3 ? c : SURF) + '" stroke="' + c + '"/>' + x.bar(14 + i * 68, 48, 32, "rgba(255,255,255,.28)", 5) + x.bar(14 + i * 68, 60, 22, "rgba(255,255,255,.14)", 5);
      }
      return o + "</g>" + chip(262, 112, 90, "ETA 2h 10m", c, 10.5);
    } },

    /* Apologia: Catholic apologetics, an open book and a question answered */
    scripture: { tone: 1, draw: function (x) {
      var c = x.c, o = '<g transform="translate(40 190)">' +
        '<path d="M160 22Q110 4 28 14V168Q110 158 160 180Z" fill="' + SURF + '" stroke="rgba(255,255,255,.22)" ' + SH + '/>' +
        '<path d="M160 22Q210 4 292 14V168Q210 158 160 180Z" fill="' + SURF + '" stroke="rgba(255,255,255,.22)"/>' +
        '<path d="M160 22V180" stroke="' + c + '" stroke-opacity=".6"/>';
      for (var i = 0; i < 6; i++) o += x.bar(48, 40 + i * 17, i % 3 === 2 ? 60 : 92, "rgba(255,255,255,.22)", 5) + x.bar(178, 40 + i * 17, i % 3 === 1 ? 64 : 96, "rgba(255,255,255,.22)", 5);
      o += x.bar(48, 126, 40, c, 6) + "</g>";
      o += '<g transform="translate(184 100)"><rect x="12" width="10" height="64" rx="3" fill="url(#' + x.id + 'a)"/><rect y="16" width="34" height="10" rx="3" fill="url(#' + x.id + 'a)"/></g>';
      o += '<g transform="translate(46 134) rotate(-5)">' + x.P(0, 0, 110, 56, 12) + '<circle cx="22" cy="28" r="12" fill="' + SURF + '" stroke="' + c + '"/><text x="22" y="33" text-anchor="middle" ' + MONO + ' font-size="13" fill="' + c + '">Q</text>' + x.bar(42, 20, 56, "rgba(255,255,255,.7)", 6) + x.bar(42, 34, 38, "rgba(255,255,255,.3)", 5) + "</g>";
      o += '<g transform="translate(246 138) rotate(5)">' + x.P(0, 0, 112, 56, 12) + '<circle cx="22" cy="28" r="12" fill="' + c + '"/><text x="22" y="33" text-anchor="middle" ' + MONO + ' font-size="13" fill="' + DARK + '">A</text>' + x.bar(42, 20, 58, "rgba(255,255,255,.7)", 6) + x.bar(42, 34, 40, "rgba(255,255,255,.3)", 5) + "</g>";
      return o + '<g transform="translate(70 400)">' + x.P(0, 0, 260, 44, 12) + '<text x="16" y="30" font-family="Instrument Serif,serif" font-style="italic" font-size="17" fill="' + WHITE + '">“Always be ready to give an answer.”</text></g>';
    } },

    /* Sabitax: bank statement in, tax calculation out */
    calc: { tone: 0, draw: function (x) {
      var c = x.c, o = '<g transform="translate(40 168) rotate(-5 65 90)">' + x.P(0, 0, 138, 190, 12, SH) + x.bar(14, 16, 60, "rgba(255,255,255,.8)", 8);
      for (var i = 0; i < 7; i++) o += x.bar(14, 40 + i * 20, 46 + (i * 13) % 26, "rgba(255,255,255,.2)", 5) + x.bar(88, 40 + i * 20, 36, i === 2 || i === 5 ? c : "rgba(255,255,255,.35)", 5);
      o += "</g>";
      o += '<path d="M186 262h30" stroke="' + c + '" stroke-width="2" stroke-dasharray="3 5"/><path d="M212 256l8 6-8 6" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round"/>';
      o += '<g transform="translate(206 150)">' + x.P(0, 0, 160, 226, 16, SH) + '<rect x="12" y="12" width="136" height="62" rx="10" fill="' + DARK + '" stroke="rgba(255,255,255,.14)"/>' +
        '<text x="22" y="30" ' + MONO + ' font-size="8.5" fill="' + INK + '">TAX DUE</text><text x="22" y="60" font-family="Inter Tight,sans-serif" font-size="26" font-weight="600" fill="' + WHITE + '">184,500</text><text x="136" y="30" text-anchor="end" ' + MONO + ' font-size="9" fill="' + c + '">NGN</text>';
      for (var r = 0; r < 4; r++) for (var q = 0; q < 3; q++) o += '<rect x="' + (12 + q * 47) + '" y="' + (88 + r * 31) + '" width="42" height="25" rx="7" fill="' + (r === 3 && q === 2 ? c : "rgba(255,255,255,.08)") + '"/>';
      o += "</g>";
      return o + chip(48, 372, 118, "2026 tax rules", c, 10);
    } },

    /* Day One: a short video every day to track fitness progress */
    video: { tone: 5, draw: function (x) {
      var c = x.c, o = '<g transform="translate(52 142)">' + x.P(0, 0, 296, 184, 16, SH) + '<rect x="10" y="10" width="276" height="136" rx="9" fill="url(#' + x.id + 'a)" opacity=".85"/>' +
        '<circle cx="204" cy="62" r="22" fill="rgba(0,0,0,.28)"/><path d="M150 146C150 100 172 88 204 88S258 100 258 146Z" fill="rgba(0,0,0,.28)"/>' +
        '<circle cx="86" cy="78" r="26" fill="' + DARK + '" stroke="' + WHITE + '" stroke-width="2"/><path d="M80 66l16 12-16 12z" fill="' + WHITE + '"/>' +
        '<rect x="10" y="156" width="276" height="6" rx="3" fill="rgba(255,255,255,.14)"/><rect x="10" y="156" width="170" height="6" rx="3" fill="' + c + '"/><circle cx="180" cy="159" r="6" fill="' + WHITE + '"/>' +
        '<rect x="20" y="20" width="62" height="20" rx="10" fill="rgba(0,0,0,.45)"/><text x="51" y="34" text-anchor="middle" ' + MONO + ' font-size="9.5" fill="' + WHITE + '">DAY 24</text></g>';
      o += '<g transform="translate(52 346)">' + x.P(0, 0, 296, 78, 14);
      for (var i = 0; i < 14; i++) { var on = i < 11; o += '<circle cx="' + (24 + i * 19.5) + '" cy="28" r="7" fill="' + (on ? c : "none") + '" fill-opacity="' + (0.35 + i * 0.06) + '" stroke="' + (i === 11 ? WHITE : on ? c : "rgba(255,255,255,.18)") + '"/>'; }
      o += x.bar(16, 52, 90, "rgba(255,255,255,.4)", 6) + x.bar(210, 52, 70, "rgba(255,255,255,.16)", 6) + "</g>";
      return o + chip(268, 112, 92, "24 day streak", c, 10);
    } },

    /* Stash: share files between devices with a link */
    share: { tone: 2, draw: function (x) {
      var c = x.c;
      function file(px, py, rot, ext, col) {
        return '<g transform="translate(' + px + " " + py + ") rotate(" + rot + ' 36 46)">' + x.P(0, 0, 72, 92, 10, SH) + '<path d="M52 0l20 20H52z" fill="rgba(255,255,255,.12)"/>' +
          '<rect x="10" y="30" width="52" height="22" rx="6" fill="' + col + '"/><text x="36" y="45" text-anchor="middle" ' + MONO + ' font-size="10" font-weight="700" fill="' + DARK + '">' + ext + "</text>" + x.bar(10, 64, 44, "rgba(255,255,255,.3)", 5) + x.bar(10, 75, 28, "rgba(255,255,255,.16)", 5) + "</g>";
      }
      var o = '<path d="M150 230C190 190 214 190 252 230" fill="none" stroke="' + c + '" stroke-width="2" stroke-dasharray="3 7"/><path d="M150 290C190 330 214 330 252 290" fill="none" stroke="' + SOFT + '" stroke-width="2" stroke-dasharray="3 7"/>';
      o += file(40, 190, -10, "PDF", c) + file(88, 270, 6, "MP4", "#ff8f5c") + file(36, 330, -4, "ZIP", WHITE);
      o += '<g transform="translate(256 170)">' + x.P(0, 0, 100, 188, 18, SH) + '<rect x="38" y="8" width="24" height="6" rx="3" fill="rgba(255,255,255,.14)"/>' + x.bar(14, 34, 54, "rgba(255,255,255,.8)", 8);
      for (var i = 0; i < 3; i++) o += '<rect x="14" y="' + (58 + i * 38) + '" width="72" height="30" rx="8" fill="rgba(255,255,255,.07)"/><rect x="20" y="' + (66 + i * 38) + '" width="14" height="14" rx="4" fill="' + (i === 0 ? c : "rgba(255,255,255,.25)") + '"/>' + x.bar(40, 68 + i * 38, 36, "rgba(255,255,255,.5)", 5) + '<rect x="40" y="' + (78 + i * 38) + '" width="40" height="4" rx="2" fill="rgba(255,255,255,.14)"/><rect x="40" y="' + (78 + i * 38) + '" width="' + (i === 0 ? 40 : i === 1 ? 24 : 8) + '" height="4" rx="2" fill="' + c + '"/>';
      o += "</g>";
      return o + '<g transform="translate(76 420)"><rect width="248" height="34" rx="17" fill="' + SURF + '" stroke="' + c + '"/><path d="M20 17h12M26 11h-4a6 6 0 000 12h4M32 11h4a6 6 0 010 12h-4" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" transform="translate(2 0)"/><text x="52" y="22" ' + MONO + ' font-size="12" fill="' + WHITE + '">stash.link/x7k2</text></g>';
    } },

    /* Vantage Ventures: investment dashboard */
    dash: { tone: 3, draw: function (x) {
      var c = x.c, o = '<g transform="translate(46 140)">' + x.P(0, 0, 308, 196, 16, SH) + x.bar(18, 18, 70, "rgba(255,255,255,.8)", 8) + x.bar(250, 18, 40, "rgba(255,255,255,.2)", 8) +
        '<text x="18" y="56" font-family="Inter Tight,sans-serif" font-size="24" font-weight="600" fill="' + WHITE + '">$128,400</text>' +
        '<path d="M18 160L62 134 104 146 150 100 196 118 244 70 290 84V172H18Z" fill="url(#' + x.id + 'a)" opacity=".22"/>' +
        '<path d="M18 160L62 134 104 146 150 100 196 118 244 70 290 84" fill="none" stroke="' + c + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<circle cx="244" cy="70" r="6" fill="' + DARK + '" stroke="' + c + '" stroke-width="2"/>' +
        [80, 120, 160].map(function (y) { return '<path d="M18 ' + y + 'H290" stroke="' + LINE + '"/>'; }).join("") + "</g>";
      o += '<g transform="translate(46 356)">' + x.P(0, 0, 148, 92, 14) + x.bar(14, 14, 50, "rgba(255,255,255,.5)", 6) + x.bar(14, 30, 80, "rgba(255,255,255,.2)", 5);
      for (var i = 0; i < 6; i++) o += '<rect x="' + (14 + i * 21) + '" y="' + (80 - (14 + ((i * 17) % 34))) + '" width="14" height="' + (14 + ((i * 17) % 34)) + '" rx="3" fill="' + (i === 4 ? c : "rgba(255,255,255,.18)") + '"/>';
      o += "</g>";
      o += '<g transform="translate(210 356)">' + x.P(0, 0, 144, 92, 14) + '<circle cx="46" cy="46" r="26" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="10"/><circle cx="46" cy="46" r="26" fill="none" stroke="' + c + '" stroke-width="10" stroke-dasharray="100 164" transform="rotate(-90 46 46)"/><circle cx="46" cy="46" r="26" fill="none" stroke="' + x.c2 + '" stroke-width="10" stroke-dasharray="38 164" stroke-dashoffset="-104" transform="rotate(-90 46 46)"/>' + x.bar(90, 30, 40, "rgba(255,255,255,.5)", 6) + x.bar(90, 46, 30, "rgba(255,255,255,.2)", 5) + x.bar(90, 60, 36, "rgba(255,255,255,.2)", 5) + "</g>";
      return o + chip(268, 112, 84, "+12.4%", c, 12);
    } },

    /* Afrihire: a remote-jobs board that shows pay and eligibility up front */
    jobs: { tone: 4, draw: function (x) {
      var c = x.c, o = '';
      var rows = [["Product Designer", "$4,200", "Nigeria OK", "5h overlap"], ["Backend Engineer", "$5,600", "Nigeria OK", "4h overlap"], ["Support Lead", "$2,900", "Africa only", "6h overlap"]];
      rows.forEach(function (r, i) {
        var y = 124 + i * 104, hot = i === 0;
        o += '<g transform="translate(40 ' + y + ')">' + x.P(0, 0, 320, 90, 16, hot ? SH : "") +
          '<rect x="14" y="14" width="30" height="30" rx="9" fill="' + (hot ? c : SURF) + '" stroke="rgba(255,255,255,.18)"/>' +
          '<text x="56" y="28" font-family="Inter Tight,sans-serif" font-size="13" font-weight="600" fill="' + WHITE + '">' + r[0] + '</text>' +
          x.bar(56, 36, 70, "rgba(255,255,255,.22)", 5) +
          '<text x="306" y="29" text-anchor="end" font-family="Inter Tight,sans-serif" font-size="15" font-weight="700" fill="' + c + '">' + r[1] + '</text>' +
          chip(14, 56, 80, r[2], c, 9) + chip(102, 56, 84, r[3], "rgba(255,255,255,.55)", 9) + '</g>';
      });
      o += '<g transform="translate(300 60)"><circle r="30" fill="' + SURF + '" stroke="rgba(255,255,255,.2)"/><ellipse rx="12" ry="30" fill="none" stroke="' + c + '" stroke-opacity=".7"/><path d="M-30 0H30M-26 -14H26M-26 14H26" stroke="' + c + '" stroke-opacity=".5" fill="none"/></g>';
      o += '<text x="40" y="80" ' + MONO + ' font-size="10" letter-spacing="1.6" fill="' + INK + '">REMOTE · PAID IN USD</text>';
      return o;
    } },

    /* Rejuven Glow and Wellness: a spa. Lotus on water, stacked stones, treatment menu */
    spa: { tone: 6, draw: function (x) {
      var c = x.c, o = '';
      for (var i = 0; i < 3; i++) o += '<ellipse cx="200" cy="' + (292 + i * 6) + '" rx="' + (104 + i * 34) + '" ry="' + (26 + i * 9) + '" fill="none" stroke="' + c + '" stroke-opacity="' + (0.5 - i * 0.14) + '"/>';
      var petals = [[-62, 0], [-31, 1], [0, 2], [31, 1], [62, 0]];
      o += '<g transform="translate(200 284)">';
      petals.forEach(function (q) {
        var h = 96 - q[1] * 0 - Math.abs(q[0]) * 0.5;
        o += '<g transform="rotate(' + q[0] + ')"><path d="M0 0C-26 -' + (h * 0.45) + ' -22 -' + (h * 0.85) + ' 0 -' + h + 'C22 -' + (h * 0.85) + ' 26 -' + (h * 0.45) + ' 0 0Z" fill="' + (q[0] === 0 ? "url(#" + x.id + "a)" : SURF) + '" stroke="' + c + '" stroke-opacity="' + (q[0] === 0 ? 1 : 0.7) + '"/></g>';
      });
      o += '<circle r="6" fill="' + c + '"/></g>';
      o += '<g transform="translate(60 368)"><ellipse cx="34" cy="62" rx="40" ry="12" fill="' + SURF + '" stroke="rgba(255,255,255,.22)"/><ellipse cx="34" cy="40" rx="30" ry="10" fill="' + SURF + '" stroke="rgba(255,255,255,.22)"/><ellipse cx="34" cy="22" rx="20" ry="8" fill="url(#' + x.id + 'a)"/></g>';
      o += '<g transform="translate(176 340)">' + x.P(0, 0, 176, 108, 14, SH) + '<text x="14" y="26" ' + MONO + ' font-size="8.5" fill="' + INK + '">TREATMENTS</text>';
      for (var r = 0; r < 3; r++) o += x.bar(14, 40 + r * 22, 78 + (r * 17) % 30, "rgba(255,255,255,.7)", 6) + x.bar(138, 40 + r * 22, 24, r === 1 ? c : "rgba(255,255,255,.3)", 6);
      o += '<rect x="14" y="88" width="148" height="12" rx="6" fill="' + c + '"/></g>';
      o += '<g transform="translate(300 160)"><path d="M0 70Q-14 40 0 14Q14 40 0 70Z" fill="' + c + '"/><rect x="-14" y="70" width="28" height="30" rx="6" fill="' + SURF + '" stroke="rgba(255,255,255,.22)"/></g>';
      [[62, 150, 3], [336, 118, 2.2], [92, 214, 2], [318, 232, 3.2], [250, 96, 1.8]].forEach(function (q) {
        o += '<path transform="translate(' + q[0] + ' ' + q[1] + ') scale(' + q[2] + ')" d="M0 -3.6Q.5 -.5 3.6 0Q.5 .5 0 3.6Q-.5 .5 -3.6 0Q-.5 -.5 0 -3.6Z" fill="' + c + '" fill-opacity=".85"/>';
      });
      o += '<g transform="translate(36 52)"><circle cx="9" cy="9" r="9" fill="' + c + '"/><path d="M9 4.5Q13.5 9 9 13.5Q4.5 9 9 4.5Z" fill="#0b0c0d"/><text x="26" y="13" ' + MONO + ' font-size="10" fill="' + INK + '" letter-spacing="1.6">GLOW · WELLNESS</text></g>';
      return o;
    } }
  };
})();
