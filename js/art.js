/* Original SVG illustrations for NexaHub. One visual language: thin strokes, dark surfaces, lime accent. */
(function () {
  "use strict";
  var LIME = "#c6ff3d";

  function pts(a) { return a.map(function (p) { return p[0] + "," + p[1]; }).join(" "); }
  function slab(cx, cy, a, b, t, f) {
    var top = [[cx, cy - b], [cx + a, cy], [cx, cy + b], [cx - a, cy]];
    var left = [[cx - a, cy], [cx, cy + b], [cx, cy + b + t], [cx - a, cy + t]];
    var right = [[cx, cy + b], [cx + a, cy], [cx + a, cy + t], [cx, cy + b + t]];
    var s = ' stroke="' + f.stroke + '" stroke-width="1.2" stroke-linejoin="round"';
    return '<polygon points="' + pts(left) + '" fill="' + f.left + '"' + s + "/>" +
      '<polygon points="' + pts(right) + '" fill="' + f.right + '"' + s + "/>" +
      '<polygon points="' + pts(top) + '" fill="' + f.top + '"' + s + "/>";
  }
  function spark(x, y, s) {
    return '<path d="M' + (x - s) + " " + y + "H" + (x + s) + "M" + x + " " + (y - s) + "V" + (y + s) + '" stroke="' + LIME + '" stroke-width="1.5" stroke-linecap="round"/>';
  }

  /* Hero scene: a layered "hub" with floating design and code cards */
  function hero() {
    var cx = 260, a = 124, b = 62, t = 20, ys = [372, 318, 264];
    var dark = { top: "#1b1d22", left: "#14161a", right: "#0f1013", stroke: "rgba(255,255,255,.24)" };
    var mid = { top: "#22252b", left: "#171a1e", right: "#111316", stroke: "rgba(255,255,255,.28)" };
    var hi = { top: "url(#hg-top)", left: "#7fb016", right: "#5f8a0f", stroke: "rgba(10,13,2,.5)" };
    var links = "";
    for (var i = 0; i < 2; i++) {
      var lo = ys[i], up = ys[i + 1];
      links += '<path d="M' + (cx - a) + " " + (up + t) + "V" + lo + "M" + cx + " " + (up + b + t) + "V" + (lo + b) + "M" + (cx + a) + " " + (up + t) + "V" + lo + '" stroke="rgba(255,255,255,.28)" stroke-dasharray="3 5" fill="none"/>';
    }
    var labels = [["DISCOVER", 372], ["DESIGN", 318], ["BUILD", 264]].map(function (l) {
      return '<path d="M' + (cx + a + 8) + " " + (l[1] + 10) + 'h22" stroke="rgba(255,255,255,.3)"/><text x="' + (cx + a + 36) + '" y="' + (l[1] + 14) + '" class="art-lbl">' + l[0] + "</text>";
    }).join("");
    return '<svg viewBox="0 0 540 520" role="img" aria-label="Illustration: a layered stack representing discover, design and build, surrounded by a browser wireframe, color swatches, code and a vector curve" xmlns="http://www.w3.org/2000/svg">' +
      "<defs>" +
      '<radialGradient id="hg-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + LIME + '" stop-opacity=".30"/><stop offset="1" stop-color="' + LIME + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="hg-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2ff8a"/><stop offset="1" stop-color="#b6f01e"/></linearGradient>' +
      "</defs>" +
      '<ellipse cx="260" cy="300" rx="250" ry="210" fill="url(#hg-glow)"/>' +
      '<ellipse cx="260" cy="316" rx="236" ry="92" transform="rotate(-14 260 316)" fill="none" stroke="rgba(255,255,255,.14)" stroke-dasharray="2 7"/>' +
      '<ellipse cx="260" cy="316" rx="190" ry="72" transform="rotate(-14 260 316)" fill="none" stroke="rgba(255,255,255,.1)"/>' +
      // connectors from cards
      '<g fill="none" stroke="rgba(198,255,61,.55)" stroke-dasharray="3 5"><path d="M150 150 C190 170 200 200 236 244"/><path d="M386 178 C360 196 330 214 306 246"/><path d="M150 410 C176 392 196 372 226 352"/></g>' +
      '<g fill="' + LIME + '"><circle cx="150" cy="150" r="3.5"/><circle cx="386" cy="178" r="3.5"/><circle cx="150" cy="410" r="3.5"/></g>' +
      links +
      slab(cx, ys[0], a, b, t, dark) + slab(cx, ys[1], a, b, t, mid) + slab(cx, ys[2], a, b, t, hi) +
      '<g transform="matrix(.866 .5 -.866 .5 260 264)"><text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-family="Inter Tight, Inter, sans-serif" font-weight="700" font-size="56" fill="#0a0d02">N</text></g>' +
      '<g fill="none">' + labels + "</g>" +
      // browser card
      '<g class="fl"><rect x="22" y="62" width="136" height="94" rx="10" fill="#14161a" stroke="rgba(255,255,255,.22)"/>' +
      '<path d="M22 84H158" stroke="rgba(255,255,255,.16)"/><circle cx="36" cy="73" r="3" fill="rgba(255,255,255,.35)"/><circle cx="47" cy="73" r="3" fill="rgba(255,255,255,.35)"/><circle cx="58" cy="73" r="3" fill="' + LIME + '"/>' +
      '<rect x="34" y="96" width="52" height="10" rx="2" fill="' + LIME + '"/><rect x="34" y="114" width="92" height="5" rx="2.5" fill="rgba(255,255,255,.22)"/><rect x="34" y="126" width="74" height="5" rx="2.5" fill="rgba(255,255,255,.14)"/><rect x="34" y="138" width="40" height="8" rx="4" fill="none" stroke="rgba(255,255,255,.4)"/></g>' +
      // swatch card
      '<g class="fl d2"><rect x="372" y="94" width="130" height="96" rx="10" fill="#14161a" stroke="rgba(255,255,255,.22)"/>' +
      '<circle cx="396" cy="122" r="13" fill="' + LIME + '"/><circle cx="428" cy="122" r="13" fill="#f2f0ea"/><circle cx="460" cy="122" r="13" fill="#7b6cff"/><circle cx="492" cy="122" r="0" fill="none"/>' +
      '<path d="M388 158H486" stroke="rgba(255,255,255,.2)" stroke-width="3" stroke-linecap="round"/><path d="M388 158H440" stroke="' + LIME + '" stroke-width="3" stroke-linecap="round"/><circle cx="440" cy="158" r="6" fill="#0b0c0d" stroke="' + LIME + '" stroke-width="2"/>' +
      '<rect x="388" y="172" width="44" height="5" rx="2.5" fill="rgba(255,255,255,.2)"/></g>' +
      // code card
      '<g class="fl d3"><rect x="16" y="398" width="156" height="88" rx="10" fill="#14161a" stroke="rgba(255,255,255,.22)"/>' +
      '<text x="32" y="428" font-family="JetBrains Mono, monospace" font-size="15" fill="' + LIME + '">&lt;/&gt;</text>' +
      '<rect x="32" y="440" width="70" height="5" rx="2.5" fill="rgba(255,255,255,.3)"/><rect x="44" y="452" width="92" height="5" rx="2.5" fill="rgba(255,255,255,.18)"/><rect x="44" y="464" width="52" height="5" rx="2.5" fill="rgba(255,255,255,.18)"/></g>' +
      // vector curve
      '<g class="fl d4" fill="none"><path d="M352 462C388 400 440 500 500 428" stroke="' + LIME + '" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M352 462L376 426M500 428L476 466" stroke="rgba(255,255,255,.35)"/><rect x="346" y="456" width="12" height="12" fill="#0b0c0d" stroke="#f2f0ea"/><rect x="494" y="422" width="12" height="12" fill="#0b0c0d" stroke="#f2f0ea"/>' +
      '<circle cx="376" cy="426" r="3.5" fill="#f2f0ea"/><circle cx="476" cy="466" r="3.5" fill="#f2f0ea"/></g>' +
      spark(104, 36, 6) + spark(470, 40, 5) + spark(520, 290, 4) + spark(36, 330, 5) +
      "</svg>";
  }

  /* 64x64 line icons */
  var ICONS = {
    web: '<rect x="8" y="12" width="48" height="40" rx="5"/><path d="M8 23H56"/><circle cx="15" cy="17.5" r="1.4" class="a"/><circle cx="21" cy="17.5" r="1.4"/><path class="a" d="M26 31 20 37l6 6M38 31l6 6-6 6M34 29l-4 16"/>',
    ui: '<rect x="9" y="9" width="46" height="46" rx="4" stroke-dasharray="3 3"/><path d="M15 46C21 18 41 18 49 46"/><rect x="12" y="43" width="6" height="6" class="a"/><rect x="46" y="43" width="6" height="6"/><path class="a" d="M30 26l12 5-5 2-2 5z"/>',
    brand: '<circle cx="26" cy="26" r="13"/><circle cx="38" cy="26" r="13" class="a"/><path d="M12 52H40M12 58H28"/><path d="M46 46l8 8M54 46l-8 8"/>',
    social: '<rect x="10" y="8" width="44" height="48" rx="6"/><circle cx="23" cy="24" r="6" class="a"/><path d="M10 40l13-9 12 8 8-5 11 8"/><path d="M18 49H34"/><path class="a" d="M43 18c-1.5-3 3-5 4-2 1-3 5-1 4 2-1 2-4 4-4 4s-3-2-4-4z"/>',
    search: '<circle cx="27" cy="27" r="15"/><path class="a" d="M38 38l15 15"/><path d="M20 27h14M27 20v14"/>',
    design: '<path d="M12 52l4-13 24-24 9 9-24 24z"/><path class="a" d="M34 21l9 9M12 52l13-4"/>',
    build: '<path d="M24 12c-8 0-5 18-13 20 8 2 5 20 13 20"/><path class="a" d="M40 12c8 0 5 18 13 20-8 2-5 20-13 20"/>',
    launch: '<path d="M8 30L56 10 42 54 31 38z"/><path class="a" d="M31 38L56 10"/><path d="M31 38l-3 12 8-8"/>'
  };
  function icon(kind, size, cls) {
    return '<svg class="ico ' + (cls || "") + '" width="' + (size || 40) + '" height="' + (size || 40) + '" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[kind] || ICONS.web) + "</svg>";
  }
  function catIcon(cat) { return { "web-development": "web", "full-stack": "web", "ui-ux": "ui", "product-design": "ui", "branding": "brand", "social-media": "social", "experiments": "design" }[cat] || "web"; }

  /* Venn: where design and engineering overlap */
  function venn() {
    var chips = [["Identity", 70, 50], ["Interface", 40, 252], ["Front end", 372, 46], ["Back end", 392, 250]], c = "";
    chips.forEach(function (x, i) {
      c += '<g class="vn-chip" style="animation-delay:-' + i * 1.4 + 's"><rect x="' + (x[1] - 38) + '" y="' + (x[2] - 12) + '" width="76" height="24" rx="12" fill="#14161a" stroke="rgba(255,255,255,.22)"/><text x="' + x[1] + '" y="' + (x[2] + 4) + '" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#f2f0ea">' + x[0] + "</text></g>";
    });
    var ticks = "";
    for (var t = 0; t < 36; t++) { var an = t * Math.PI / 18; ticks += '<path d="M' + (220 + Math.cos(an) * 150).toFixed(1) + " " + (170 + Math.sin(an) * 150).toFixed(1) + "L" + (220 + Math.cos(an) * (t % 3 ? 154 : 160)).toFixed(1) + " " + (170 + Math.sin(an) * (t % 3 ? 154 : 160)).toFixed(1) + '"/>'; }
    return '<svg viewBox="0 0 440 340" role="img" aria-label="Venn diagram: design and engineering overlap at NexaHub" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><clipPath id="vn-c"><circle cx="168" cy="170" r="112"/></clipPath><radialGradient id="vn-g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + LIME + '" stop-opacity=".25"/><stop offset="1" stop-color="' + LIME + '" stop-opacity="0"/></radialGradient></defs>' +
      '<circle class="vn-glow" cx="220" cy="170" r="170" fill="url(#vn-g)"/>' +
      '<g stroke="rgba(255,255,255,.2)" stroke-width="1">' + ticks + "</g>" +
      '<g class="vn-orbit"><circle cx="220" cy="170" r="150" fill="none" stroke="rgba(255,255,255,.14)" stroke-dasharray="2 7"/><circle cx="370" cy="170" r="5" fill="' + LIME + '"/><circle cx="70" cy="170" r="3" fill="#f2f0ea"/></g>' +
      '<g class="vn-a"><circle cx="168" cy="170" r="112" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.34)"/></g>' +
      '<g class="vn-b"><circle cx="272" cy="170" r="112" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.34)"/></g>' +
      '<circle class="vn-lens" cx="272" cy="170" r="112" fill="' + LIME + '" clip-path="url(#vn-c)"/>' +
      // design glyph: bezier with handles
      '<g fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.4"><path d="M84 244C100 190 132 190 148 228" /><path d="M84 244L96 216M148 228L160 206" stroke-dasharray="2 3" opacity=".6"/></g><rect x="80" y="240" width="8" height="8" fill="#14161a" stroke="#f2f0ea"/><rect x="144" y="224" width="8" height="8" fill="#14161a" stroke="#f2f0ea"/>' +
      // engineering glyph
      '<text x="318" y="226" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="26" fill="rgba(255,255,255,.55)">{ }</text><path d="M296 128h44M296 140h30" stroke="rgba(255,255,255,.3)" stroke-width="2" stroke-linecap="round"/>' +
      '<text x="108" y="170" text-anchor="middle" class="art-lbl big">DESIGN</text>' +
      '<text x="338" y="170" text-anchor="middle" class="art-lbl big">ENGINEERING</text>' +
      '<text x="220" y="166" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="700" font-size="22" fill="#0a0d02" letter-spacing="-.5">NexaHub</text>' +
      '<text x="220" y="186" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#0a0d02" letter-spacing="1">ONE TEAM</text>' + c + "</svg>";
  }



  /* ---- Page hero scenes (Work, Services, Contact) ---- */
  var PS = "#14161a", PE = "rgba(255,255,255,.22)";
  function pgBase(id) {
    return '<defs><radialGradient id="' + id + 'g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + LIME + '" stop-opacity=".22"/><stop offset="1" stop-color="' + LIME + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + LIME + '"/><stop offset="1" stop-color="#7fb016"/></linearGradient></defs>' +
      '<circle class="pg-glow" cx="260" cy="230" r="230" fill="url(#' + id + 'g)"/>' +
      '<ellipse cx="260" cy="236" rx="226" ry="112" fill="none" stroke="rgba(255,255,255,.1)"/><ellipse cx="260" cy="236" rx="176" ry="86" fill="none" stroke="rgba(255,255,255,.12)" stroke-dasharray="2 7"/>';
  }
  function pgBar(x, y, w, f, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h || 6) + '" rx="3" fill="' + (f || "rgba(255,255,255,.2)") + '"/>'; }
  function nest(svg, x, y, w, h) { return svg.replace("<svg ", '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" '); }

  function pageWork(list) {
    var pick = (list || []).slice(0, 3), card = function (p, x, y, w, rot, hi, cls, id) {
      var h = w * 1.22;
      return '<g class="fl ' + cls + '"><g transform="translate(' + x + " " + y + ") rotate(" + rot + " " + w / 2 + " " + h / 2 + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '" rx="14"/></clipPath>' +
        '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PS + '"/><g clip-path="url(#' + id + ')">' + (p ? nest(thumb(p), 0, 0, w, h) : "") + '</g><rect width="' + w + '" height="' + h + '" rx="14" fill="none" stroke="' + (hi ? LIME : PE) + '" stroke-width="' + (hi ? 2 : 1) + '"/></g></g>';
    };
    var o = '<svg viewBox="0 0 520 460" role="img" aria-label="A fanned stack of NexaHub project cards" xmlns="http://www.w3.org/2000/svg">' + pgBase("pw");
    o += card(pick[1], 40, 120, 170, -9, false, "d3", "pwc1") + card(pick[2], 310, 110, 170, 8, false, "d4", "pwc2") + card(pick[0], 160, 70, 210, 0, true, "d2", "pwc3");
    // cursor + count badge
    o += '<path class="th-cur" d="M352 292l0 28 8-7 6 13 6-3-6-13 10-1z" fill="#f2f0ea" stroke="#0b0c0d" stroke-width="1.2"/>';
    o += '<g class="fl d4"><g transform="translate(48 380)"><rect width="150" height="46" rx="14" fill="' + PS + '" stroke="' + PE + '"/><text x="16" y="31" font-family="Inter Tight,sans-serif" font-weight="700" font-size="24" fill="' + LIME + '">' + ((list && list.total) || 15) + '</text><text x="52" y="29" font-family="JetBrains Mono,monospace" font-size="10.5" fill="rgba(255,255,255,.6)">PROJECTS</text></g></g>';
    o += '<g class="fl d2"><g transform="translate(330 378)"><rect width="150" height="46" rx="23" fill="' + PS + '" stroke="' + LIME + '" stroke-opacity=".6"/><circle cx="24" cy="23" r="6" fill="' + LIME + '"/>' + pgBar(40, 17, 80, "rgba(255,255,255,.7)", 6) + pgBar(40, 28, 52, "rgba(255,255,255,.3)", 5) + "</g></g>";
    return o + "</svg>";
  }

  function pageServices() {
    var o = '<svg viewBox="0 0 520 460" role="img" aria-label="Four disciplines connected to one NexaHub hub" xmlns="http://www.w3.org/2000/svg">' + pgBase("ps");
    o += '<g class="pg-spin"><ellipse cx="260" cy="230" rx="200" ry="200" fill="none" stroke="' + LIME + '" stroke-width="1.5" stroke-dasharray="60 1200" stroke-linecap="round"/><circle cx="460" cy="230" r="5" fill="' + LIME + '"/></g>';
    var sat = [["web", 70, 70, "WEB"], ["ui", 366, 70, "UI/UX"], ["brand", 70, 306, "BRAND"], ["social", 366, 306, "SOCIAL"]];
    o += '<g fill="none" stroke="rgba(198,255,61,.45)" stroke-dasharray="3 6" class="ct-flow"><path d="M150 150L222 200"/><path d="M370 150L298 200"/><path d="M150 330L222 262"/><path d="M370 330L298 262"/></g>';
    sat.forEach(function (s, i) {
      o += '<g class="fl d' + (2 + i % 3) + '"><g transform="translate(' + s[1] + " " + s[2] + ')"><rect width="84" height="84" rx="20" fill="' + PS + '" stroke="' + PE + '" style="filter:drop-shadow(0 14px 22px rgba(0,0,0,.5))"/>' +
        '<g style="color:' + LIME + '">' + nest(icon(s[0], 40), 22, 14, 40, 40) + '</g><text x="42" y="73" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" letter-spacing="1" fill="rgba(255,255,255,.7)">' + s[3] + "</text></g></g>";
    });
    // hub
    o += '<g class="fl"><g transform="translate(260 230)"><polygon points="0,-62 54,-31 54,31 0,62 -54,31 -54,-31" fill="url(#psa)" style="filter:drop-shadow(0 18px 30px rgba(198,255,61,.25))"/><polygon points="0,-62 54,-31 0,0 -54,-31" fill="rgba(255,255,255,.22)"/><polygon points="0,0 54,-31 54,31 0,62" fill="rgba(0,0,0,.16)"/><circle r="17" fill="#0b0c0d"/><circle r="6" fill="' + LIME + '"/></g></g>';
    o += '<g class="fl d3"><g transform="translate(206 392)"><rect width="108" height="30" rx="15" fill="' + PS + '" stroke="' + LIME + '" stroke-opacity=".6"/><text x="54" y="19.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" fill="#f2f0ea">ONE TEAM</text></g></g>';
    return o + "</svg>";
  }

  function pageContact() {
    var o = '<svg viewBox="0 0 520 460" role="img" aria-label="An intro call with NexaHub, with a brief checklist and a calendar" xmlns="http://www.w3.org/2000/svg">' + pgBase("pc");
    o += '<defs><clipPath id="pc-t1"><rect x="116" y="146" width="140" height="112" rx="12"/></clipPath><clipPath id="pc-t2"><rect x="264" y="146" width="140" height="112" rx="12"/></clipPath>' +
      '<linearGradient id="pc-v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2540"/><stop offset="1" stop-color="#17152a"/></linearGradient></defs>';
    o += '<g fill="none" stroke="rgba(198,255,61,.45)" stroke-dasharray="3 6" class="ct-flow"><path d="M150 140C130 160 120 170 116 190"/><path d="M370 320C380 300 392 290 404 270"/></g>';
    // call window
    o += '<g class="fl"><g>' +
      '<rect x="100" y="96" width="320" height="236" rx="20" fill="' + PS + '" stroke="' + PE + '" style="filter:drop-shadow(0 22px 36px rgba(0,0,0,.55))"/>' +
      '<path d="M100 126H420" stroke="rgba(255,255,255,.1)"/><circle cx="120" cy="111" r="3.5" fill="#ff6b5e"/><circle cx="132" cy="111" r="3.5" fill="#ffc34d"/><circle cx="144" cy="111" r="3.5" fill="#4ede7a"/>' +
      '<circle class="th-tw" cx="352" cy="111" r="3.5" fill="#ff6b5e"/><text x="362" y="115" font-family="JetBrains Mono,monospace" font-size="9.5" letter-spacing="1" fill="rgba(255,255,255,.65)">INTRO CALL</text>' +
      // tile 1 (you)
      '<rect x="116" y="146" width="140" height="112" rx="12" fill="url(#pca)"/><g clip-path="url(#pc-t1)"><circle cx="186" cy="192" r="19" fill="#0a0d02"/><path d="M146 262c0-26 18-40 40-40s40 14 40 40Z" fill="#0a0d02"/></g>' +
      '<rect class="pc-ring" x="116" y="146" width="140" height="112" rx="12" fill="none" stroke="' + LIME + '" stroke-width="2"/>' +
      // tile 2 (NexaHub)
      '<rect x="264" y="146" width="140" height="112" rx="12" fill="url(#pc-v)" stroke="rgba(255,255,255,.14)"/><g clip-path="url(#pc-t2)"><circle cx="334" cy="192" r="19" fill="#f2f0ea"/><path d="M294 262c0-26 18-40 40-40s40 14 40 40Z" fill="#f2f0ea"/></g>' +
      '<rect x="272" y="238" width="58" height="14" rx="7" fill="rgba(10,12,16,.7)"/><text x="301" y="248" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" fill="#f2f0ea">NEXAHUB</text>' +
      '<rect x="124" y="238" width="30" height="14" rx="7" fill="rgba(10,13,2,.7)"/><text x="139" y="248" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" fill="' + LIME + '">YOU</text>';
    // waveform + controls
    for (var b = 0; b < 14; b++) o += '<rect class="pc-bar" style="animation-delay:-' + (b * 0.17).toFixed(2) + 's" x="' + (122 + b * 7) + '" y="292" width="3.5" height="20" rx="1.75" fill="' + (b % 4 ? "rgba(198,255,61,.85)" : LIME) + '"/>';
    o += '<g transform="translate(300 302)"><circle r="14" fill="rgba(255,255,255,.08)"/><rect x="-3" y="-7" width="6" height="10" rx="3" fill="#f2f0ea"/><path d="M-6 0a6 6 0 0 0 12 0M0 6v3" fill="none" stroke="#f2f0ea" stroke-width="1.4" stroke-linecap="round"/></g>' +
      '<g transform="translate(340 302)"><circle r="14" fill="rgba(255,255,255,.08)"/><rect x="-8" y="-5" width="11" height="10" rx="2.5" fill="#f2f0ea"/><path d="M5 -2l5 -3v10l-5 -3Z" fill="#f2f0ea"/></g>' +
      '<g transform="translate(380 302)"><circle r="14" fill="#ff5f56"/><path d="M-6 2c3 -4 9 -4 12 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></g></g>';
    // checklist card
    o += '<g class="fl d3"><g transform="translate(6 -4)"><rect width="150" height="104" rx="16" fill="' + PS + '" stroke="' + PE + '" style="filter:drop-shadow(0 16px 26px rgba(0,0,0,.5))"/><text x="16" y="24" font-family="JetBrains Mono,monospace" font-size="9.5" letter-spacing="1" fill="' + LIME + '">YOUR BRIEF</text>' +
      [0, 1, 2].map(function (n) { return '<g transform="translate(16 ' + (38 + n * 20) + ')"><circle cx="7" cy="7" r="7" fill="' + (n < 2 ? LIME : "none") + '" stroke="' + (n < 2 ? LIME : "rgba(255,255,255,.3)") + '"/>' + (n < 2 ? '<path d="M3.5 7l2.5 2.5 4.5-5" fill="none" stroke="#0a0d02" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' : "") + pgBar(22, 4, 84 - n * 14, n < 2 ? "rgba(255,255,255,.75)" : "rgba(255,255,255,.3)", 6) + "</g>"; }).join("") + "</g></g>";
    // calendar card
    o += '<g class="fl d4"><g transform="translate(336 316)"><rect width="156" height="116" rx="16" fill="' + PS + '" stroke="' + PE + '" style="filter:drop-shadow(0 16px 26px rgba(0,0,0,.5))"/><text x="16" y="24" font-family="JetBrains Mono,monospace" font-size="9.5" letter-spacing="1" fill="rgba(255,255,255,.65)">PICK A TIME</text><circle cx="136" cy="20" r="4" fill="' + LIME + '"/>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 7; c++) { var on = r === 1 && c === 3; o += on ? '<rect x="' + (13 + c * 19) + '" y="' + (38 + r * 22) + '" width="18" height="18" rx="6" fill="' + LIME + '"/>' : '<circle cx="' + (22 + c * 19) + '" cy="' + (47 + r * 22) + '" r="2.4" fill="rgba(255,255,255,' + ((r + c) % 3 ? ".3" : ".5") + ')"/>'; }
    o += '<rect x="16" y="98" width="62" height="10" rx="5" fill="rgba(255,255,255,.12)"/></g></g>';
    [[470, 70], [70, 300], [40, 420], [488, 220], [250, 40]].forEach(function (p, i) { o += '<path class="th-tw" style="animation-delay:-' + i * 0.7 + 's" d="M' + (p[0] - 6) + " " + p[1] + "h12M" + p[0] + " " + (p[1] - 6) + 'v12" stroke="' + LIME + '" stroke-width="1.5" stroke-linecap="round"/>'; });
    return o + "</svg>";
  }


  function pageFaq() {
    var o = '<svg viewBox="0 0 520 460" role="img" aria-label="Questions and answers" xmlns="http://www.w3.org/2000/svg">' + pgBase("pf");
    o += '<g class="pg-spin"><ellipse cx="260" cy="230" rx="200" ry="200" fill="none" stroke="' + LIME + '" stroke-width="1.5" stroke-dasharray="50 1200" stroke-linecap="round"/><circle cx="460" cy="230" r="5" fill="' + LIME + '"/></g>';
    o += '<g fill="none" stroke="rgba(198,255,61,.45)" stroke-dasharray="3 6" class="ct-flow"><path d="M170 130L226 190"/><path d="M350 140L296 190"/><path d="M170 340L226 280"/><path d="M360 330L296 276"/></g>';
    var bub = function (x, y, w, lbl, hi, cls) {
      return '<g class="fl ' + cls + '"><g transform="translate(' + x + " " + y + ')"><rect width="' + w + '" height="70" rx="16" fill="' + (hi ? "url(#pfa)" : PS) + '" stroke="' + (hi ? "none" : PE) + '" style="filter:drop-shadow(0 14px 22px rgba(0,0,0,.5))"/>' +
        '<circle cx="24" cy="24" r="12" fill="' + (hi ? "#0a0d02" : "rgba(255,255,255,.1)") + '"/><text x="24" y="28.5" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700" fill="' + (hi ? LIME : "#f2f0ea") + '">' + lbl + '</text>' +
        pgBar(46, 18, w - 70, hi ? "#0a0d02" : "rgba(255,255,255,.8)", 8) + pgBar(46, 36, w - 96, hi ? "rgba(10,13,2,.5)" : "rgba(255,255,255,.35)", 6) + pgBar(18, 54, w - 60, hi ? "rgba(10,13,2,.3)" : "rgba(255,255,255,.2)", 5) + "</g></g>";
    };
    o += bub(20, 70, 170, "Q", false, "d2") + bub(330, 80, 170, "Q", false, "d3") + bub(14, 320, 176, "A", true, "d4") + bub(330, 330, 176, "A", true, "d2");
    o += '<g class="fl d3"><g transform="translate(260 230)"><polygon points="0,-62 54,-31 54,31 0,62 -54,31 -54,-31" fill="url(#pfa)" style="filter:drop-shadow(0 18px 30px rgba(198,255,61,.25))"/><polygon points="0,-62 54,-31 0,0 -54,-31" fill="rgba(255,255,255,.22)"/><polygon points="0,0 54,-31 54,31 0,62" fill="rgba(0,0,0,.16)"/>' +
      '<text y="20" text-anchor="middle" font-family="Instrument Serif,serif" font-style="italic" font-size="68" fill="#0a0d02">?</text></g></g>';
    [[470, 60], [60, 220], [490, 410], [250, 30]].forEach(function (p, i) { o += '<path class="th-tw" style="animation-delay:-' + i * 0.7 + 's" d="M' + (p[0] - 6) + " " + p[1] + "h12M" + p[0] + " " + (p[1] - 6) + 'v12" stroke="' + LIME + '" stroke-width="1.5" stroke-linecap="round"/>'; });
    return o + "</svg>";
  }

  function pageBlog(posts) {
    var pick = (posts || []).slice(0, 3);
    var card = function (p, x, y, w, rot, hi, cls, id) {
      var h = w * 1.22;
      return '<g class="fl ' + cls + '"><g transform="translate(' + x + " " + y + ") rotate(" + rot + " " + w / 2 + " " + h / 2 + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '" rx="14"/></clipPath>' +
        '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PS + '" style="filter:drop-shadow(0 16px 26px rgba(0,0,0,.5))"/>' +
        '<g clip-path="url(#' + id + ')">' + (p ? nest(thumb({ slug: p.slug, category: p.cat }), 0, 0, w, h * 0.55) : "") + '</g>' +
        pgBar(14, h * 0.6, w - 40, "rgba(255,255,255,.85)", 9) + pgBar(14, h * 0.6 + 18, w - 70, "rgba(255,255,255,.85)", 9) + pgBar(14, h * 0.6 + 42, w - 30, "rgba(255,255,255,.3)", 5) + pgBar(14, h * 0.6 + 54, w - 60, "rgba(255,255,255,.2)", 5) +
        '<rect x="14" y="' + (h - 30) + '" width="54" height="16" rx="8" fill="' + (hi ? LIME : "rgba(255,255,255,.1)") + '"/>' +
        '<rect width="' + w + '" height="' + h + '" rx="14" fill="none" stroke="' + (hi ? LIME : PE) + '" stroke-width="' + (hi ? 2 : 1) + '"/></g></g>';
    };
    var o = '<svg viewBox="0 0 520 460" role="img" aria-label="A stack of blog article cards" xmlns="http://www.w3.org/2000/svg">' + pgBase("pb");
    o += card(pick[1], 36, 110, 168, -9, false, "d3", "pbc1") + card(pick[2], 316, 100, 168, 8, false, "d4", "pbc2") + card(pick[0], 150, 56, 220, 0, true, "d2", "pbc3");
    o += '<g class="fl d4"><g transform="translate(40 380)"><rect width="150" height="44" rx="14" fill="' + PS + '" stroke="' + PE + '"/><circle cx="24" cy="22" r="7" fill="none" stroke="' + LIME + '" stroke-width="1.8"/><path d="M24 17v5l3 2" stroke="' + LIME + '" stroke-width="1.8" fill="none" stroke-linecap="round"/><text x="42" y="26" font-family="JetBrains Mono,monospace" font-size="10.5" letter-spacing="1" fill="#f2f0ea">ARTICLES</text></g></g>';
    o += '<g class="fl d2"><g transform="translate(350 376)"><rect width="130" height="44" rx="22" fill="' + PS + '" stroke="' + LIME + '" stroke-opacity=".6"/><text x="26" y="33" font-family="Instrument Serif,serif" font-style="italic" font-size="34" fill="' + LIME + '">“</text>' + pgBar(52, 16, 56, "rgba(255,255,255,.7)", 6) + pgBar(52, 27, 38, "rgba(255,255,255,.3)", 5) + "</g></g>";
    [[470, 40], [30, 330], [260, 30]].forEach(function (p, i) { o += '<path class="th-tw" style="animation-delay:-' + i * 0.8 + 's" d="M' + (p[0] - 6) + " " + p[1] + "h12M" + p[0] + " " + (p[1] - 6) + 'v12" stroke="' + LIME + '" stroke-width="1.5" stroke-linecap="round"/>'; });
    return o + "</svg>";
  }

  /* Closing call-to-action scene: orbits, floating work cards, connecting lines */
  function cta() {
    var L = LIME, S2 = "#14161a", E = "rgba(255,255,255,.2)";
    var bar = function (x, y, w, f, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h || 6) + '" rx="3" fill="' + (f || "rgba(255,255,255,.2)") + '"/>'; };
    var card = function (x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + S2 + '" stroke="' + E + '"/>'; };
    var o = '<svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs>' +
      '<radialGradient id="ct-g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + L + '" stop-opacity=".18"/><stop offset="1" stop-color="' + L + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="ct-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + L + '"/><stop offset="1" stop-color="#7fb016"/></linearGradient>' +
      '<pattern id="ct-p" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.045)"/></pattern></defs>' +
      '<rect width="1200" height="640" fill="url(#ct-p)" class="ct-grid"/><ellipse cx="600" cy="320" rx="560" ry="300" fill="url(#ct-g)" class="ct-glow"/>';
    for (var r = 0; r < 5; r++) o += '<ellipse cx="600" cy="320" rx="' + (150 + r * 105) + '" ry="' + (70 + r * 52) + '" fill="none" stroke="rgba(255,255,255,' + (r < 2 ? ".14" : ".07") + ')"' + (r % 2 ? ' stroke-dasharray="3 8"' : "") + "/>";
    o += '<g class="ct-orb a"><ellipse cx="600" cy="320" rx="255" ry="122" fill="none" stroke="' + L + '" stroke-width="1.6" stroke-dasharray="70 1500" stroke-linecap="round"/><circle cx="855" cy="320" r="6" fill="' + L + '"/></g>' +
      '<g class="ct-orb b"><ellipse cx="600" cy="320" rx="465" ry="226" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.3" stroke-dasharray="40 2400" stroke-linecap="round"/><circle cx="135" cy="320" r="4" fill="#f2f0ea"/></g>';
    // connecting curves to cards
    o += '<g fill="none" stroke="rgba(198,255,61,.35)" stroke-dasharray="3 6" class="ct-flow"><path d="M280 170C380 190 430 250 470 290"/><path d="M290 470C380 440 430 380 470 345"/><path d="M920 170C820 190 770 250 730 290"/><path d="M910 470C820 440 770 380 730 345"/></g>';
    // left: browser window
    o += '<g class="ct-fl" style="animation-delay:-1s"><g transform="translate(40 110)">' + card(0, 0, 220, 150) + '<path d="M0 22H220" stroke="' + E + '"/><circle cx="14" cy="11" r="3" fill="#ff6b5e"/><circle cx="25" cy="11" r="3" fill="#ffc34d"/><circle cx="36" cy="11" r="3" fill="#4ede7a"/>' +
      bar(16, 40, 90, "rgba(255,255,255,.85)", 9) + bar(16, 56, 70, "rgba(255,255,255,.85)", 9) + bar(16, 78, 100) + bar(16, 90, 80) + '<rect x="16" y="108" width="52" height="18" rx="9" fill="url(#ct-a)"/><rect x="130" y="38" width="76" height="90" rx="8" fill="url(#ct-a)" opacity=".9"/><circle cx="168" cy="72" r="16" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2"/></g></g>';
    // left bottom: palette + type
    o += '<g class="ct-fl" style="animation-delay:-3s"><g transform="translate(110 430)">' + card(0, 0, 190, 110) + '<circle cx="30" cy="32" r="14" fill="' + L + '"/><circle cx="64" cy="32" r="14" fill="#9b8cff"/><circle cx="98" cy="32" r="14" fill="#3dd8e6"/><circle cx="132" cy="32" r="14" fill="#ff8f5c"/><text x="18" y="92" font-family="Instrument Serif,serif" font-style="italic" font-size="42" fill="#f2f0ea">Aa</text>' + bar(96, 76, 70, "rgba(255,255,255,.3)", 5) + bar(96, 88, 50, "rgba(255,255,255,.18)", 5) + '</g></g>';
    // right: phone
    o += '<g class="ct-fl" style="animation-delay:-2s"><g transform="translate(1000 90) rotate(5 70 130)">' + card(0, 0, 140, 270) + '<rect x="50" y="9" width="40" height="8" rx="4" fill="rgba(255,255,255,.12)"/><rect x="14" y="34" width="112" height="70" rx="10" fill="url(#ct-a)"/><path d="M14 104L56 70 86 94 126 64V104Z" fill="rgba(0,0,0,.2)"/>' +
      [0, 1, 2].map(function (j) { return '<circle cx="28" cy="' + (134 + j * 34) + '" r="9" fill="rgba(255,255,255,.1)"/>' + bar(46, 129 + j * 34, 64 - j * 10) + bar(46, 141 + j * 34, 44); }).join("") + '<circle cx="70" cy="248" r="4" fill="' + L + '"/></g></g>';
    // right bottom: code snippet
    o += '<g class="ct-fl" style="animation-delay:-4s"><g transform="translate(960 440)">' + card(0, 0, 220, 112) + '<g font-family="JetBrains Mono,monospace" font-size="11"><text x="16" y="28" fill="' + L + '">const</text><text x="58" y="28" fill="#f2f0ea">brand</text><text x="100" y="28" fill="rgba(255,255,255,.4)">=</text><text x="16" y="52" fill="rgba(255,255,255,.55)">design(idea)</text><text x="16" y="76" fill="#9b8cff">.build()</text><text x="16" y="98" fill="' + L + '">.launch();</text></g><rect x="150" y="84" width="8" height="14" fill="' + L + '" class="ct-caret"/></g></g>';
    // top/bottom small chips + sparkles
    o += '<g class="ct-fl" style="animation-delay:-5s"><g transform="translate(520 40)"><rect width="160" height="30" rx="15" fill="' + S2 + '" stroke="' + L + '" stroke-opacity=".6"/><circle cx="18" cy="15" r="5" fill="' + L + '"/><text x="32" y="19" font-family="JetBrains Mono,monospace" font-size="11" fill="#f2f0ea">shipped on time</text></g></g>';
    [[330, 80], [880, 70], [420, 560], [780, 580], [60, 330], [1140, 300], [200, 60], [1010, 560]].forEach(function (p, i) { o += '<path class="ct-tw" style="animation-delay:-' + i * 0.6 + 's" d="M' + (p[0] - 6) + " " + p[1] + "h12M" + p[0] + " " + (p[1] - 6) + 'v12" stroke="' + L + '" stroke-width="1.5" stroke-linecap="round"/>'; });
    return o + "</svg>";
  }

  /* Concentric rings for the closing call to action */
  function rings() {
    var c = "";
    for (var r = 70; r <= 410; r += 68) c += '<circle cx="450" cy="450" r="' + r + '" fill="none" stroke="rgba(255,255,255,' + (r < 200 ? ".14" : ".08") + ')"/>';
    return '<svg viewBox="0 0 900 900" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' + c +
      '<g class="spin"><circle cx="450" cy="450" r="274" fill="none" stroke="' + LIME + '" stroke-width="2" stroke-dasharray="90 1630" stroke-linecap="round"/><circle cx="724" cy="450" r="6" fill="' + LIME + '"/></g>' +
      '<g class="spin r"><circle cx="450" cy="450" r="138" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.5" stroke-dasharray="40 827" stroke-linecap="round"/></g></svg>';
  }


  /* ---- Shared drawing bits ---- */
  var PANEL = "#14161a", EDGE = "rgba(255,255,255,.2)", SOFT = "rgba(255,255,255,.18)", SOFT2 = "rgba(255,255,255,.1)";
  function panel(x, y, w, h, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + PANEL + '" stroke="' + EDGE + '"/>'; }
  function bar(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h / 2 + '" fill="' + (c || SOFT) + '"/>'; }
  function svgOpen(vb, label) { return '<svg viewBox="' + vb + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">'; }

  /* ---- Capability mock-ups (480 x 340) ---- */
  function mock(kind) {
    var o = svgOpen("0 0 480 340", "Illustration for " + kind);
    var g = '<defs><radialGradient id="mk-g" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="' + LIME + '" stop-opacity=".22"/><stop offset="1" stop-color="' + LIME + '" stop-opacity="0"/></radialGradient></defs><ellipse cx="240" cy="180" rx="230" ry="150" fill="url(#mk-g)"/>';
    var body = "";
    if (kind === "web") {
      body = panel(24, 34, 320, 214) + '<path d="M24 62H344" stroke="' + EDGE + '"/><circle cx="42" cy="48" r="4" fill="' + SOFT + '"/><circle cx="56" cy="48" r="4" fill="' + SOFT + '"/><circle cx="70" cy="48" r="4" fill="' + LIME + '"/>' + bar(100, 42, 150, 12, SOFT2) +
        '<rect x="44" y="86" width="104" height="14" rx="3" fill="' + LIME + '"/>' + bar(44, 112, 150, 6) + bar(44, 126, 118, 6, SOFT2) + '<rect x="44" y="146" width="62" height="20" rx="10" fill="none" stroke="rgba(255,255,255,.5)"/>' +
        '<rect x="214" y="82" width="112" height="86" rx="8" fill="#1d2026" stroke="' + SOFT + '"/><path d="M214 150l34-34 28 26 20-16 30 24" fill="none" stroke="' + LIME + '" stroke-width="1.6"/><circle cx="296" cy="102" r="8" fill="none" stroke="' + SOFT + '"/>' +
        '<rect x="44" y="184" width="86" height="48" rx="6" fill="#1a1c21" stroke="' + SOFT2 + '"/><rect x="140" y="184" width="86" height="48" rx="6" fill="#1a1c21" stroke="' + SOFT2 + '"/><rect x="236" y="184" width="90" height="48" rx="6" fill="#1a1c21" stroke="' + SOFT2 + '"/>' +
        // phone
        '<g class="fl d2">' + panel(366, 74, 92, 190, 18) + '<rect x="380" y="92" width="64" height="9" rx="3" fill="' + LIME + '"/>' + bar(380, 110, 64, 5) + bar(380, 122, 44, 5, SOFT2) + '<rect x="380" y="140" width="64" height="48" rx="6" fill="#1d2026" stroke="' + SOFT + '"/><rect x="380" y="198" width="64" height="20" rx="10" fill="none" stroke="rgba(255,255,255,.4)"/><circle cx="412" cy="246" r="5" fill="none" stroke="' + SOFT + '"/></g>' +
        // code card
        '<g class="fl d3">' + panel(60, 238, 214, 84) + '<text x="76" y="262" font-family="JetBrains Mono, monospace" font-size="11" fill="' + LIME + '">&lt;section class="hero"&gt;</text>' + bar(92, 274, 120, 5, SOFT) + bar(92, 286, 84, 5, SOFT2) + '<text x="76" y="311" font-family="JetBrains Mono, monospace" font-size="11" fill="' + LIME + '">&lt;/section&gt;</text></g>' +
        '<path d="M344 164C356 164 356 164 366 164" stroke="' + LIME + '" stroke-dasharray="3 4" fill="none"/>';
    } else if (kind === "ui") {
      var screen = function (x, y, tint) {
        return panel(x, y, 118, 196, 12) + bar(x + 12, y + 14, 50, 7, tint) + '<rect x="' + (x + 12) + '" y="' + (y + 34) + '" width="94" height="58" rx="6" fill="#1d2026" stroke="' + SOFT2 + '"/>' + bar(x + 12, y + 106, 94, 5) + bar(x + 12, y + 118, 70, 5, SOFT2) + '<rect x="' + (x + 12) + '" y="' + (y + 150) + '" width="94" height="26" rx="13" fill="' + (tint === LIME ? LIME : "none") + '" stroke="' + (tint === LIME ? LIME : SOFT) + '"/>';
      };
      body = screen(26, 70, SOFT) + '<g class="fl d2">' + screen(180, 44, LIME) + '</g>' + screen(334, 70, SOFT) +
        '<path d="M144 168C158 168 160 150 178 150M298 150C316 150 318 168 332 168" fill="none" stroke="' + LIME + '" stroke-dasharray="3 4"/><path d="M174 146l6 4-6 4M328 164l6 4-6 4" fill="none" stroke="' + LIME + '"/>' +
        '<rect x="174" y="38" width="130" height="208" fill="none" stroke="' + LIME + '" stroke-dasharray="4 4"/><g fill="#0b0c0d" stroke="' + LIME + '"><rect x="170" y="34" width="8" height="8"/><rect x="300" y="34" width="8" height="8"/><rect x="170" y="242" width="8" height="8"/><rect x="300" y="242" width="8" height="8"/></g>' +
        '<rect x="174" y="18" width="62" height="16" rx="3" fill="' + LIME + '"/><text x="182" y="30" font-family="JetBrains Mono, monospace" font-size="9" fill="#0a0d02">Frame 02</text>' +
        '<path d="M262 196l14 34 6-14 14-6z" fill="#f2f0ea" stroke="#0b0c0d" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<g transform="translate(30 276)">' + panel(0, 0, 420, 48, 10) + '<circle cx="24" cy="24" r="10" fill="' + LIME + '"/><circle cx="52" cy="24" r="10" fill="#f2f0ea"/><circle cx="80" cy="24" r="10" fill="#7b6cff"/><circle cx="108" cy="24" r="10" fill="#2b2e35"/>' + '<text x="150" y="29" font-family="Inter Tight, sans-serif" font-size="14" font-weight="600" fill="#f2f0ea">Aa</text>' + bar(190, 20, 90, 6) + bar(190, 32, 60, 5, SOFT2) + '<path d="M330 24h70" stroke="' + SOFT + '" stroke-width="3" stroke-linecap="round"/><path d="M330 24h40" stroke="' + LIME + '" stroke-width="3" stroke-linecap="round"/><circle cx="370" cy="24" r="6" fill="#0b0c0d" stroke="' + LIME + '" stroke-width="2"/></g>';
    } else if (kind === "brand") {
      body = panel(24, 30, 250, 280, 14) +
        '<g fill="none" stroke="' + SOFT2 + '"><circle cx="149" cy="150" r="96"/><circle cx="149" cy="150" r="62"/><path d="M149 40V260M39 150H259M71 72l156 156M227 72L71 228"/></g>' +
        '<g class="fl"><circle cx="128" cy="150" r="50" fill="' + LIME + '"/><circle cx="172" cy="150" r="50" fill="none" stroke="#f2f0ea" stroke-width="2"/><path d="M150 112l38 38-38 38-38-38z" fill="#0b0c0d" opacity=".92"/></g>' +
        '<text x="149" y="284" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="2" fill="#8e9096">LOGO CONSTRUCTION</text>' +
        panel(298, 30, 158, 130, 14) + '<text x="316" y="108" font-family="Instrument Serif, Georgia, serif" font-style="italic" font-size="64" fill="#f2f0ea">Aa</text><path d="M316 122H440M316 84H440" stroke="' + SOFT2 + '"/>' + bar(316, 134, 80, 5, SOFT) +
        '<g class="fl d2">' + '<rect x="298" y="178" width="34" height="50" rx="8" fill="' + LIME + '"/><rect x="338" y="178" width="34" height="50" rx="8" fill="#f2f0ea"/><rect x="378" y="178" width="34" height="50" rx="8" fill="#7b6cff"/><rect x="418" y="178" width="38" height="50" rx="8" fill="#2b2e35" stroke="' + SOFT + '"/></g>' +
        '<g class="fl d3" transform="rotate(-6 376 270)">' + panel(298, 242, 156, 76, 8) + '<rect x="310" y="254" width="18" height="18" rx="9" fill="' + LIME + '"/>' + bar(336, 258, 60, 6, "#f2f0ea") + bar(310, 288, 100, 5) + bar(310, 300, 70, 5, SOFT2) + '</g>';
    } else {
      var post = function (x, y, s, bg, fg, shape) {
        return '<g>' + panel(x, y, s, s + 34, 12) + '<circle cx="' + (x + 16) + '" cy="' + (y + 16) + '" r="7" fill="' + LIME + '"/>' + bar(x + 30, y + 12, s * .36, 5) +
          '<rect x="' + (x + 10) + '" y="' + (y + 32) + '" width="' + (s - 20) + '" height="' + (s - 24) + '" rx="8" fill="' + bg + '"/>' + shape +
          '<path d="M' + (x + 14) + " " + (y + s + 18) + 'c-4-5 4-9 6-3 2-6 10-2 6 3-3 4-6 6-6 6s-3-2-6-6z" fill="none" stroke="' + fg + '" opacity=".8"/>' + bar(x + s - 44, y + s + 14, 30, 5, SOFT2) + '</g>';
      };
      body = '<g class="fl">' + post(34, 70, 138, LIME, "#f2f0ea", '<circle cx="103" cy="123" r="34" fill="#0a0d02" opacity=".9"/><rect x="62" y="162" width="90" height="8" rx="4" fill="#0a0d02" opacity=".9"/><rect x="62" y="176" width="58" height="6" rx="3" fill="#0a0d02" opacity=".5"/>') + '</g>' +
        '<g class="fl d2">' + post(198, 30, 138, "#1f2229", "#f2f0ea", '<path d="M208 150l32-40 26 28 18-18 34 36" fill="none" stroke="' + LIME + '" stroke-width="2"/><circle cx="296" cy="96" r="10" fill="none" stroke="#f2f0ea"/>') + '</g>' +
        '<g class="fl d3">' + post(330, 96, 126, "#f2f0ea", "#f2f0ea", '<rect x="346" y="140" width="94" height="14" rx="3" fill="#0a0d02"/><rect x="346" y="162" width="70" height="7" rx="3.5" fill="#0a0d02" opacity=".5"/><rect x="346" y="176" width="50" height="22" rx="11" fill="' + LIME + '"/>') + '</g>' +
        '<g transform="translate(34 268)">' + panel(0, 0, 150, 56, 10) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (12 + (i % 3) * 44) + '" y="' + (10 + Math.floor(i / 3) * 24) + '" width="38" height="20" rx="4" fill="' + (i === 1 ? LIME : "#23262d") + '"/>'; }).join("") + "</g>" + '<text x="204" y="300" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="2" fill="#8e9096">ONE BRAND, EVERY FEED</text>';
    }
    return o + g + body + "</svg>";
  }

  /* ---- Process scenes (440 x 300) ---- */
  /* Project thumbnails: seeded, layered compositions per category */
  var TONES = [["#c6ff3d", "#7fb016"], ["#9b8cff", "#5b4bd6"], ["#3dd8e6", "#0f8f9c"], ["#ff8f5c", "#c4521f"], ["#ffc34d", "#c78a10"], ["#ff6fa8", "#c23a78"], ["#9be0b4", "#3f9a68"]];
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var t = seed; return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
  var SURF = "#14161b", EDGE = "rgba(255,255,255,.2)", SOFT = "rgba(255,255,255,.12)", INK = "rgba(255,255,255,.55)";

  function thumb(p) {
    var h = hash(p.slug), R = rng(h), M = (window.ART_MOTIFS || {})[p.art], tone = TONES[M ? M.tone : h % 4], c = tone[0], c2 = tone[1], id = "th" + (h % 100000), k = R;
    var kind = { "web-development": "web", "full-stack": "web", "ui-ux": "ui", "product-design": "ui", "branding": "brand", "social-media": "social", "experiments": "lab" }[p.category] || "web";
    var o = '<svg class="th" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>' +
      '<radialGradient id="' + id + 'g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + c + '" stop-opacity=".38"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<pattern id="' + id + 'p" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="rgba(255,255,255,.06)"/></pattern></defs>' +
      '<rect width="400" height="500" fill="url(#' + id + 'p)"/>' +
      '<circle class="th-pulse" cx="' + (120 + k() * 160) + '" cy="' + (200 + k() * 80) + '" r="210" fill="url(#' + id + 'g)"/>' +
      '<circle class="th-spin" cx="200" cy="230" r="150" fill="none" stroke="' + SOFT + '" stroke-dasharray="2 7"/><circle cx="200" cy="230" r="200" fill="none" stroke="rgba(255,255,255,.07)"/>';
    for (var i = 0; i < 9; i++) { var x = 20 + k() * 360, y = 40 + k() * 400; o += i % 3 ? '<circle class="th-tw" style="animation-delay:-' + i * 0.7 + 's" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="1.6" fill="' + INK + '"/>' : '<path class="th-tw" style="animation-delay:-' + i * 0.7 + 's" d="M' + (x - 4).toFixed(0) + " " + y.toFixed(0) + "h8M" + x.toFixed(0) + " " + (y - 4).toFixed(0) + 'v8" stroke="' + c + '" stroke-width="1.3" stroke-linecap="round"/>'; }
    var P = function (x, y, w, hh, r, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + r + '" fill="' + SURF + '" stroke="' + EDGE + '" ' + (extra || "") + "/>"; };
    var bar = function (x, y, w, f, hh) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (hh || 6) + '" rx="3" fill="' + (f || "rgba(255,255,255,.2)") + '"/>'; };

    if (M) {
      o += M.draw({ c: c, c2: c2, id: id, k: k, P: P, bar: bar });
    } else if (kind === "web") {
      o += '<g transform="translate(70 168) rotate(-5 120 90)" opacity=".55">' + P(0, 0, 250, 170, 12) + bar(16, 18, 80, c, 7) + bar(16, 38, 150) + bar(16, 52, 110) + '</g>';
      o += '<g transform="translate(58 140)">' + P(0, 0, 284, 190, 14, 'style="filter:drop-shadow(0 18px 30px rgba(0,0,0,.5))"') +
        '<path d="M0 26H284" stroke="' + SOFT + '"/><circle cx="16" cy="13" r="3.5" fill="#ff6b5e"/><circle cx="29" cy="13" r="3.5" fill="#ffc34d"/><circle cx="42" cy="13" r="3.5" fill="#4ede7a"/>' +
        '<rect x="82" y="7" width="120" height="12" rx="6" fill="rgba(255,255,255,.08)"/>' +
        bar(20, 44, 24, c, 5) + bar(176, 46, 22) + bar(206, 46, 22) + bar(236, 46, 28) +
        bar(20, 76, 130, "rgba(255,255,255,.85)", 11) + bar(20, 96, 96, "rgba(255,255,255,.85)", 11) + bar(20, 120, 120) + bar(20, 132, 100) +
        '<rect x="20" y="150" width="62" height="22" rx="11" fill="url(#' + id + 'a)"/>' +
        '<rect x="168" y="70" width="96" height="100" rx="9" fill="url(#' + id + 'a)" opacity=".9"/><circle cx="216" cy="112" r="22" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="2"/><path d="M168 170L216 130 264 170Z" fill="rgba(0,0,0,.18)"/></g>';
      o += '<g transform="translate(250 300)">' + P(0, 0, 118, 62, 10) + bar(12, 14, 60, c, 6) + bar(12, 30, 90) + bar(12, 42, 70) + '</g>';
      o += '<path class="th-cur" d="M300 236l0 26 7-6 5 12 5-2-5-12 9-1z" fill="#f2f0ea" stroke="#0b0c0d" stroke-width="1.2"/>';
      o += '<g transform="translate(40 318)"><rect width="64" height="28" rx="14" fill="' + SURF + '" stroke="' + c + '"/><text x="32" y="19" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" fill="' + c + '">&lt;/&gt;</text></g>';
    } else if (kind === "ui") {
      var phone = function (x, y, rot, ph) {
        var s = '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ' 62 120)">' + P(0, 0, 124, 250, 22, 'style="filter:drop-shadow(0 18px 28px rgba(0,0,0,.5))"') + '<rect x="42" y="8" width="40" height="8" rx="4" fill="rgba(255,255,255,.12)"/>';
        if (ph) {
          s += bar(14, 32, 50, "rgba(255,255,255,.8)", 9) + '<rect x="14" y="52" width="96" height="62" rx="10" fill="url(#' + id + 'a)"/><path d="M14 114L50 80 80 104 110 76V114Z" fill="rgba(0,0,0,.2)"/>';
          for (var j = 0; j < 3; j++) s += '<circle cx="24" cy="' + (136 + j * 30) + '" r="8" fill="rgba(255,255,255,.1)"/>' + bar(40, 131 + j * 30, 60 - j * 8) + bar(40, 142 + j * 30, 40);
          s += '<rect x="14" y="224" width="96" height="14" rx="7" fill="rgba(255,255,255,.08)"/><circle cx="62" cy="231" r="3" fill="' + c + '"/>';
        } else {
          s += bar(14, 32, 70, "rgba(255,255,255,.8)", 9) + '<circle cx="62" cy="90" r="34" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="9"/><path d="M62 56A34 34 0 1 1 30 102" fill="none" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/>' +
            '<text x="62" y="95" text-anchor="middle" font-family="Inter Tight,sans-serif" font-size="15" font-weight="600" fill="#f2f0ea">' + (60 + Math.floor(k() * 35)) + '%</text>';
          for (var q = 0; q < 4; q++) s += '<rect x="' + (14 + q * 25) + '" y="' + (190 - (10 + k() * 40)) + '" width="16" height="' + (10 + k() * 40) + '" rx="4" fill="' + (q === 2 ? c : "rgba(255,255,255,.16)") + '"/>';
          s += '<rect x="14" y="204" width="96" height="30" rx="9" fill="url(#' + id + 'a)"/>';
        }
        return s + "</g>";
      };
      o += phone(76, 150, -6, true) + phone(204, 190, 6, false);
      o += '<g transform="translate(40 330)"><rect width="76" height="34" rx="17" fill="' + SURF + '" stroke="' + EDGE + '"/><rect x="42" y="6" width="28" height="22" rx="11" fill="' + c + '"/><circle cx="59" cy="17" r="8" fill="#0b0c0d"/></g>';
      o += '<g transform="translate(300 150)"><rect width="70" height="30" rx="8" fill="' + SURF + '" stroke="' + EDGE + '"/><circle cx="18" cy="15" r="7" fill="' + c + '"/><circle cx="40" cy="15" r="7" fill="' + c2 + '"/><circle cx="58" cy="15" r="4" fill="rgba(255,255,255,.4)"/></g>';
    } else if (kind === "brand") {
      var shape = Math.floor(k() * 3);
      var mark = shape === 0 ? '<circle cx="85" cy="82" r="34" fill="url(#' + id + 'a)"/><circle cx="108" cy="82" r="34" fill="none" stroke="#f2f0ea" stroke-width="3"/>' :
        shape === 1 ? '<path d="M85 40L125 112H45Z" fill="url(#' + id + 'a)"/><path d="M85 66L108 104H62Z" fill="#0b0c0d"/>' :
          '<rect x="52" y="50" width="66" height="66" rx="18" fill="url(#' + id + 'a)" transform="rotate(14 85 83)"/><circle cx="85" cy="83" r="14" fill="#0b0c0d"/>';
      o += '<g transform="translate(54 150)">' + P(0, 0, 170, 170, 16, 'style="filter:drop-shadow(0 18px 30px rgba(0,0,0,.5))"') + mark + bar(46, 140, 78, "rgba(255,255,255,.85)", 8) + '</g>';
      var sw = [c, c2, "#f2f0ea", "#23262d"];
      sw.forEach(function (col, i) { o += '<g transform="translate(246 ' + (150 + i * 42) + ')"><rect width="104" height="34" rx="9" fill="' + col + '" stroke="' + EDGE + '"/><rect x="10" y="13" width="42" height="5" rx="2.5" fill="' + (i === 2 ? "rgba(0,0,0,.5)" : i === 3 ? "rgba(255,255,255,.4)" : "rgba(0,0,0,.45)") + '"/></g>'; });
      o += '<g transform="translate(60 300) rotate(-6)">' + P(0, 0, 150, 82, 8) + '<circle cx="24" cy="26" r="10" fill="' + c + '"/>' + bar(44, 21, 62, "rgba(255,255,255,.8)", 7) + bar(16, 52, 90) + bar(16, 64, 60) + '</g>';
      o += '<g transform="translate(230 320)">' + P(0, 0, 124, 66, 10) + '<text x="16" y="48" font-family="Instrument Serif,serif" font-style="italic" font-size="44" fill="#f2f0ea">Aa</text><text x="84" y="26" font-family="JetBrains Mono,monospace" font-size="9" fill="' + INK + '">Grotesk</text><text x="84" y="42" font-family="JetBrains Mono,monospace" font-size="9" fill="' + c + '">Serif</text></g>';
    } else if (kind === "social") {
      var post = function (x, y, rot, v) {
        var s = '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ' 70 70)">' + P(0, 0, 140, 140, 14, 'style="filter:drop-shadow(0 16px 26px rgba(0,0,0,.5))"');
        if (v === 0) s += '<rect x="10" y="10" width="120" height="120" rx="8" fill="url(#' + id + 'a)"/><circle cx="100" cy="42" r="22" fill="rgba(0,0,0,.2)"/>' + bar(20, 92, 70, "#0b0c0d", 11) + bar(20, 110, 44, "rgba(0,0,0,.5)", 7);
        else if (v === 1) s += '<circle cx="70" cy="62" r="34" fill="none" stroke="' + c + '" stroke-width="3"/><circle cx="70" cy="62" r="18" fill="' + c + '"/>' + bar(30, 112, 80, "rgba(255,255,255,.7)", 8);
        else s += bar(18, 22, 70, "rgba(255,255,255,.85)", 12) + bar(18, 42, 100, "rgba(255,255,255,.85)", 12) + bar(18, 70, 90) + bar(18, 84, 60) + '<rect x="18" y="104" width="54" height="20" rx="10" fill="url(#' + id + 'a)"/>';
        return s + "</g>";
      };
      o += post(48, 150, -8, 0) + post(206, 168, 7, 1) + post(120, 262, -2, 2);
      o += '<g transform="translate(300 132)"><rect width="62" height="26" rx="13" fill="' + SURF + '" stroke="' + c + '"/><path d="M16 9c-2-3-7-1-5 3 1 2 5 5 5 5s4-3 5-5c2-4-3-6-5-3z" fill="' + c + '" transform="translate(0 -1)"/><text x="34" y="18" font-family="JetBrains Mono,monospace" font-size="11" fill="#f2f0ea">2.4k</text></g>';
      o += '<g transform="translate(46 352)">' + P(0, 0, 78, 30, 15) + '<circle cx="15" cy="15" r="7" fill="' + c + '"/>' + bar(28, 12, 38, "rgba(255,255,255,.7)", 6) + '</g>';
    } else {
      for (var m = 0; m < 5; m++) o += '<circle cx="200" cy="240" r="' + (36 + m * 26) + '" fill="none" stroke="' + (m === 2 ? c : SOFT) + '" stroke-width="' + (m === 2 ? 1.6 : 1) + '" stroke-dasharray="' + (m % 2 ? "3 6" : "none") + '"/>';
      o += '<polygon points="200,170 262,276 138,276" fill="url(#' + id + 'a)" opacity=".9"/><circle cx="200" cy="250" r="26" fill="#0b0c0d" stroke="' + c + '"/>';
      for (var n = 0; n < 4; n++) { var ang = n * 1.57 + 0.6; o += '<circle cx="' + (200 + Math.cos(ang) * 114).toFixed(0) + '" cy="' + (240 + Math.sin(ang) * 114).toFixed(0) + '" r="7" fill="' + SURF + '" stroke="' + c + '"/>'; }
    }
    var gi = 0;
    o = o.replace(/<g transform="/g, function () { gi++; return '<g class="th-fl" style="animation-delay:-' + ((gi * 1.7) % 6).toFixed(1) + "s;animation-duration:" + (5 + (gi % 3)) + 's" transform="'; });
    return o + '</svg>';
  }

  /* Background tint class for a cover tile; follows the motif tone when the project has one */
  function toneClass(p) { var M = (window.ART_MOTIFS || {})[p.art]; if (M) return "t" + M.tone; var n = 0; for (var i = 0; i < p.slug.length; i++) n += p.slug.charCodeAt(i); return "t" + (n % 4); }

  window.ART = { toneClass: toneClass, pageFaq: pageFaq, pageBlog: pageBlog, pageWork: pageWork, pageServices: pageServices, pageContact: pageContact, cta: cta, thumb: thumb, mock: mock, hero: hero, icon: icon, catIcon: catIcon, venn: venn, rings: rings };
})();
