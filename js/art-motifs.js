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


    /* ---- Social-media projects: each shows its own style of post ---- */

    /* Real Estate Community: a listing post with a house, a map pin and a neighbours strip */
    estate: { tone: 6, draw: function (x) {
      var c = x.c, o = '';
      o += '<g transform="translate(78 112) rotate(5 120 140)" opacity=".5">' + x.P(0, 0, 250, 270, 18) + '</g>';
      o += '<g transform="translate(58 96) rotate(-4 130 140)">' + x.P(0, 0, 260, 290, 18, SH) +
        '<circle cx="24" cy="26" r="10" fill="' + c + '"/>' + x.bar(42, 18, 80, WHITE, 6) + x.bar(42, 30, 52, "rgba(255,255,255,.25)", 5) +
        '<rect x="14" y="52" width="232" height="168" rx="12" fill="#0e1613" stroke="rgba(255,255,255,.1)"/>' +
        '<path d="M30 200H230" stroke="' + c + '" stroke-opacity=".5"/>' +
        '<path d="M70 200V132L130 86L190 132V200Z" fill="url(#' + x.id + 'a)"/><path d="M58 138L130 78L202 138" fill="none" stroke="' + WHITE + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<rect x="112" y="156" width="36" height="44" rx="4" fill="#0b0c0d"/><rect x="82" y="146" width="20" height="20" rx="3" fill="#0b0c0d" opacity=".6"/><rect x="158" y="146" width="20" height="20" rx="3" fill="#0b0c0d" opacity=".6"/>' +
        '<rect x="196" y="172" width="38" height="28" rx="4" fill="#0e1613" stroke="rgba(255,255,255,.18)"/><rect x="40" y="170" width="26" height="30" rx="4" fill="#0e1613" stroke="rgba(255,255,255,.18)"/>' +
        '<text x="14" y="248" font-family="Instrument Serif,Georgia,serif" font-style="italic" font-size="22" fill="' + WHITE + '">Find your people.</text>' + x.bar(14, 262, 120, "rgba(255,255,255,.25)", 5) + '</g>';
      o += '<g transform="translate(286 96)"><path d="M0 0C-22 0 -34 16 -34 34C-34 58 0 88 0 88S34 58 34 34C34 16 22 0 0 0Z" fill="' + c + '"/><circle cy="32" r="12" fill="#0b0c0d"/></g>';
      o += chip(34, 430, 110, "Community", c, 10) + chip(156, 430, 84, "For sale", "rgba(255,255,255,.45)", 10);
      return o;
    } },

    /* PrestingeHub: an agent profile / "sold" announcement */
    agent: { tone: 1, draw: function (x) {
      var c = x.c, o = '<g transform="translate(66 78)">' + x.P(0, 0, 268, 340, 20, SH);
      o += '<circle cx="134" cy="84" r="46" fill="url(#' + x.id + 'a)"/><circle cx="134" cy="72" r="16" fill="#0b0c0d"/><path d="M100 118C104 96 164 96 168 118" fill="#0b0c0d"/>';
      o += '<circle cx="134" cy="84" r="54" fill="none" stroke="' + c + '" stroke-opacity=".5" stroke-dasharray="3 6"/>';
      o += '<text x="134" y="168" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-style="italic" font-size="24" fill="' + WHITE + '">Agent of the month</text>' + x.bar(84, 182, 100, "rgba(255,255,255,.22)", 5);
      [["24", "Sold"], ["8", "Listed"], ["4.9", "Rating"]].forEach(function (s, i) {
        o += '<g transform="translate(' + (20 + i * 82) + ' 214)"><rect width="74" height="64" rx="12" fill="#0e0f13" stroke="rgba(255,255,255,.12)"/><text x="37" y="31" text-anchor="middle" font-family="Inter Tight,sans-serif" font-size="20" font-weight="700" fill="' + (i === 0 ? c : WHITE) + '">' + s[0] + '</text><text x="37" y="50" text-anchor="middle" ' + MONO + ' font-size="8" letter-spacing="1.2" fill="' + INK + '">' + s[1].toUpperCase() + '</text></g>';
      });
      o += '<rect x="20" y="294" width="228" height="26" rx="13" fill="' + c + '"/><text x="134" y="311" text-anchor="middle" ' + MONO + ' font-size="9.5" letter-spacing="1.6" fill="#0b0c0d">BOOK A VIEWING</text></g>';
      o += '<g transform="translate(262 108) rotate(14)"><rect width="104" height="40" rx="6" fill="none" stroke="' + c + '" stroke-width="3"/><text x="52" y="28" text-anchor="middle" font-family="Inter Tight,sans-serif" font-weight="800" font-size="22" letter-spacing="3" fill="' + c + '">SOLD</text></g>';
      o += '<g transform="translate(40 396)" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M22 12H52M42 12V22M50 12V18"/></g>';
      return o;
    } },

    /* Living Homes: an interior-styling post with sofa, lamp and plant */
    living: { tone: 4, draw: function (x) {
      var c = x.c, o = '<g transform="translate(52 100)">' + x.P(0, 0, 296, 300, 20, SH);
      o += '<rect x="14" y="14" width="268" height="208" rx="14" fill="#16130c"/><rect x="14" y="170" width="268" height="52" rx="0" fill="#1c170d"/>';
      o += '<rect x="40" y="36" width="64" height="48" rx="3" fill="none" stroke="' + c + '" stroke-opacity=".7" stroke-width="2"/><path d="M48 76L64 58L76 70L88 54L98 76Z" fill="' + c + '" fill-opacity=".5"/>';
      o += '<g transform="translate(60 118)"><rect x="0" y="22" width="130" height="50" rx="14" fill="url(#' + x.id + 'a)"/><rect x="-10" y="34" width="26" height="50" rx="12" fill="' + c + '" fill-opacity=".8"/><rect x="114" y="34" width="26" height="50" rx="12" fill="' + c + '" fill-opacity=".8"/><rect x="14" y="0" width="102" height="34" rx="12" fill="' + c + '" fill-opacity=".65"/><path d="M8 84V96M122 84V96" stroke="' + WHITE + '" stroke-width="4" stroke-linecap="round"/></g>';
      o += '<g transform="translate(226 70)"><path d="M0 0V100" stroke="' + WHITE + '" stroke-width="3"/><path d="M-22 6L-8 -20H8L22 6Z" fill="' + c + '"/><ellipse cx="0" cy="104" rx="18" ry="5" fill="' + WHITE + '" fill-opacity=".5"/><path d="M0 -4V4" stroke="#0b0c0d"/></g>';
      o += '<g transform="translate(36 160)"><path d="M0 62L4 36H28L32 62Z" fill="' + WHITE + '" fill-opacity=".8"/><path d="M16 36C4 20 6 4 16 -8C26 4 28 20 16 36Z" fill="#7bd68f"/><path d="M16 34C30 24 36 12 34 2C24 8 18 20 16 34Z" fill="#5cba72"/></g>';
      o += '<text x="16" y="254" font-family="Instrument Serif,Georgia,serif" font-style="italic" font-size="23" fill="' + WHITE + '">Home, but better.</text>' + x.bar(16, 268, 110, "rgba(255,255,255,.22)", 5);
      [0, 1, 2].forEach(function (i) { o += '<circle cx="' + (236 + i * 14) + '" cy="272" r="' + (i ? 3 : 4) + '" fill="' + (i ? "rgba(255,255,255,.3)" : c) + '"/>'; });
      return o + '</g>' + chip(212, 62, 128, "Now selling", c, 10);
    } },

    /* NexaHub Social: a profile with a 3 x 3 feed grid */
    feed: { tone: 0, draw: function (x) {
      var c = x.c, o = '<g transform="translate(52 90)">' + x.P(0, 0, 296, 332, 22, SH);
      o += '<circle cx="42" cy="42" r="24" fill="' + c + '"/><text x="42" y="52" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-style="italic" font-size="30" fill="#0b0c0d">N</text><circle cx="42" cy="42" r="29" fill="none" stroke="' + c + '" stroke-opacity=".5"/>';
      [["20", "posts"], ["4.2k", "followers"], ["180", "following"]].forEach(function (s, i) { o += '<g transform="translate(' + (96 + i * 64) + ' 30)"><text x="0" y="12" font-family="Inter Tight,sans-serif" font-weight="700" font-size="15" fill="' + WHITE + '">' + s[0] + '</text><text x="0" y="28" ' + MONO + ' font-size="7.5" fill="' + INK + '">' + s[1].toUpperCase() + '</text></g>'; });
      o += '<rect x="16" y="78" width="264" height="22" rx="11" fill="' + c + '"/><text x="148" y="93" text-anchor="middle" ' + MONO + ' font-size="9" letter-spacing="1.6" fill="#0b0c0d">FOLLOW</text>';
      var tiles = [["#1d2a10", 0], ["#1a1d2e", 1], ["#2a1a14", 2], ["#10252a", 3], [c, 4], ["#2a1a2a", 5], ["#162a1c", 6], ["#2a2510", 7], ["#161a22", 8]];
      tiles.forEach(function (t, i) {
        var tx = 16 + (i % 3) * 90, ty = 116 + Math.floor(i / 3) * 70, hot = i === 4;
        o += '<rect x="' + tx + '" y="' + ty + '" width="84" height="64" rx="8" fill="' + t[0] + '" stroke="rgba(255,255,255,.1)"/>';
        var s = i % 3;
        o += s === 0 ? '<circle cx="' + (tx + 42) + '" cy="' + (ty + 32) + '" r="14" fill="none" stroke="' + (hot ? "#0b0c0d" : c) + '" stroke-opacity=".8" stroke-width="3"/>' : s === 1 ? '<rect x="' + (tx + 22) + '" y="' + (ty + 18) + '" width="40" height="28" rx="5" fill="none" stroke="' + (hot ? "#0b0c0d" : WHITE) + '" stroke-opacity=".6" stroke-width="2.5"/>' : x.bar(tx + 14, ty + 24, 56, hot ? "#0b0c0d" : "rgba(255,255,255,.4)", 6) + x.bar(tx + 14, ty + 38, 34, hot ? "#0b0c0d" : "rgba(255,255,255,.2)", 5);
      });
      return o + '</g>';
    } },

    /* Gadget Store: a product ad with a phone, earbuds and a sale burst */
    gadget: { tone: 3, draw: function (x) {
      var c = x.c, o = '<g transform="translate(56 92)">' + x.P(0, 0, 288, 330, 20, SH) + '<circle cx="144" cy="150" r="96" fill="' + c + '" fill-opacity=".14"/><circle cx="144" cy="150" r="70" fill="none" stroke="' + c + '" stroke-opacity=".35" stroke-dasharray="2 6"/>';
      o += '<g transform="translate(112 62) rotate(-8 32 80)"><rect width="76" height="150" rx="14" fill="#0b0c0d" stroke="' + WHITE + '" stroke-opacity=".7" stroke-width="2.5"/><rect x="6" y="8" width="64" height="134" rx="9" fill="url(#' + x.id + 'a)"/><rect x="28" y="12" width="20" height="5" rx="2.5" fill="#0b0c0d"/><circle cx="52" cy="40" r="9" fill="#0b0c0d" opacity=".55"/><circle cx="52" cy="40" r="4" fill="' + WHITE + '" opacity=".5"/></g>';
      o += '<g transform="translate(34 176)"><rect x="0" y="0" width="34" height="44" rx="17" fill="' + WHITE + '"/><circle cx="17" cy="18" r="6" fill="#0b0c0d" opacity=".25"/><rect x="14" y="38" width="8" height="24" rx="4" fill="' + WHITE + '"/><rect x="48" y="0" width="34" height="44" rx="17" fill="' + WHITE + '" opacity=".75"/><rect x="62" y="38" width="8" height="24" rx="4" fill="' + WHITE + '" opacity=".75"/></g>';
      o += '<g transform="translate(206 186) rotate(10)"><circle r="40" fill="' + c + '"/><path d="M0 -40L9 -30L22 -34L24 -20L37 -13L30 -1L37 11L24 18L22 32L9 28L0 38L-9 28L-22 32L-24 18L-37 11L-30 -1L-37 -13L-24 -20L-22 -34L-9 -30Z" fill="' + c + '" stroke="#0b0c0d" stroke-opacity=".25"/><text y="-3" text-anchor="middle" font-family="Inter Tight,sans-serif" font-weight="800" font-size="19" fill="#0b0c0d">-30%</text><text y="13" text-anchor="middle" ' + MONO + ' font-size="7.5" letter-spacing="1.4" fill="#0b0c0d">THIS WEEK</text></g>';
      o += '<text x="20" y="276" font-family="Inter Tight,sans-serif" font-weight="700" font-size="21" fill="' + WHITE + '">New arrivals</text>' + x.bar(20, 290, 100, "rgba(255,255,255,.22)", 5) + '<rect x="196" y="272" width="72" height="30" rx="15" fill="' + c + '"/><text x="232" y="291" text-anchor="middle" ' + MONO + ' font-size="9" letter-spacing="1.4" fill="#0b0c0d">SHOP NOW</text>';
      return o + '</g>';
    } },

    /* Outech Secure: car tracking, a route, a pin and a shield */
    secure: { tone: 2, draw: function (x) {
      var c = x.c, o = '<g transform="translate(52 96)">' + x.P(0, 0, 296, 320, 20, SH) + '<rect x="14" y="14" width="268" height="170" rx="12" fill="#0b1417"/>';
      for (var i = 1; i < 6; i++) o += '<path d="M' + (14 + i * 45) + ' 14V184" stroke="rgba(255,255,255,.06)"/>';
      for (var j = 1; j < 4; j++) o += '<path d="M14 ' + (14 + j * 42) + 'H282" stroke="rgba(255,255,255,.06)"/>';
      o += '<path d="M34 160C80 160 70 84 128 92S190 60 220 42" fill="none" stroke="' + c + '" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 8"/><circle cx="34" cy="160" r="6" fill="none" stroke="' + WHITE + '" stroke-width="2.5"/>';
      o += '<g transform="translate(220 38)"><circle r="24" fill="' + c + '" fill-opacity=".18"><animate attributeName="r" values="14;28;14" dur="2.6s" repeatCount="indefinite"/></circle><path d="M0 -14C-10 -14 -16 -7 -16 2C-16 14 0 28 0 28S16 14 16 2C16 -7 10 -14 0 -14Z" fill="' + c + '"/><circle cy="1" r="6" fill="#0b0c0d"/></g>';
      o += '<g transform="translate(20 204)"><path d="M16 0L34 6V22C34 34 26 42 16 46C6 42 -2 34 -2 22V6Z" transform="translate(0 0)" fill="url(#' + x.id + 'a)"/><path d="M8 22L14 28L25 15" fill="none" stroke="#0b0c0d" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>';
      o += '<text x="70" y="224" font-family="Inter Tight,sans-serif" font-weight="700" font-size="19" fill="' + WHITE + '">Know where it is.</text>' + x.bar(70, 238, 120, "rgba(255,255,255,.22)", 5);
      o += '<rect x="20" y="268" width="256" height="32" rx="16" fill="none" stroke="' + c + '"/><text x="148" y="289" text-anchor="middle" ' + MONO + ' font-size="9.5" letter-spacing="1.8" fill="' + c + '">TRACK YOUR CAR 24/7</text>';
      return o + '</g>' + chip(44, 52, 120, "Live tracking", c, 10);
    } },

    /* Swift Exchange: a rate card with two currencies and swap arrows */
    swap: { tone: 5, draw: function (x) {
      var c = x.c, o = '<g transform="translate(54 108)">' + x.P(0, 0, 292, 300, 22, SH);
      o += '<text x="20" y="34" ' + MONO + ' font-size="9.5" letter-spacing="2" fill="' + INK + '">TODAY\'S RATE</text><circle cx="262" cy="30" r="5" fill="' + c + '"/>';
      o += '<g transform="translate(20 52)"><rect width="252" height="74" rx="14" fill="#0e0f13" stroke="rgba(255,255,255,.12)"/><circle cx="38" cy="37" r="20" fill="' + WHITE + '"/><text x="38" y="44" text-anchor="middle" font-family="Inter Tight,sans-serif" font-weight="800" font-size="19" fill="#0b0c0d">$</text><text x="72" y="32" ' + MONO + ' font-size="9" fill="' + INK + '">USD</text><text x="72" y="54" font-family="Inter Tight,sans-serif" font-weight="700" font-size="21" fill="' + WHITE + '">1,000</text></g>';
      o += '<g transform="translate(240 129)"><circle r="17" fill="' + c + '"/><path d="M-6 -6H7M3 -10L8 -6L3 -2M6 6H-7M-3 2L-8 6L-3 10" fill="none" stroke="#0b0c0d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>';
      o += '<g transform="translate(20 132)"><rect width="252" height="74" rx="14" fill="url(#' + x.id + 'a)"/><circle cx="38" cy="37" r="20" fill="#0b0c0d" fill-opacity=".85"/><text x="38" y="44" text-anchor="middle" font-family="Inter Tight,sans-serif" font-weight="800" font-size="19" fill="' + WHITE + '">₦</text><text x="72" y="32" ' + MONO + ' font-size="9" fill="#0b0c0d" fill-opacity=".7">NGN</text><text x="72" y="54" font-family="Inter Tight,sans-serif" font-weight="800" font-size="21" fill="#0b0c0d">Best rate</text></g>';
      o += '<path d="M20 252L56 232L88 244L124 214L160 226L200 190L240 200L272 176" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 252L56 232L88 244L124 214L160 226L200 190L240 200L272 176V282H20Z" fill="' + c + '" fill-opacity=".08"/>';
      return o + '</g>' + chip(246, 78, 110, "Fast · Fair", c, 10);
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
