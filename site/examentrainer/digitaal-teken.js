/* Digitaal examen oefenen – tekenen en invullen op een uitwerkbijlage (of op een leeg raster).
   Coördinaten zijn pixels van de originele afbeelding (150 dpi). De afbeelding staat op examengrootte
   (× 0,64 = 96 px per inch), zodat de meetlat klopt. Er gaat niets naar een server.
   Gebruik: DGTeken.maak(houder, { src, breed, hoog, vormen, schakel, raster, alleenLezen, wijzig(vormen) })
   - schakel: elektrische symbolen beschikbaar (palet zoals bij het digitale examen);
   - raster: hokjes van 1 cm; symbolen en draadstukken vallen in een hokje en sluiten op elkaar aan. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var SCHAAL = 0.64;             // weergave op examengrootte
  var MM = 150 / 25.4;           // pixels per mm in de originele afbeelding
  var CEL = 60;                  // hokje = symboolbreedte ≈ 1 cm
  var VANG = 2 * MM;             // lijnen klikken vast binnen 2 mm
  var KLEUR = "#0b3fb3";         // pen

  /* Elektrische symbolen in een hokje van 60 × 60 (−30…30); aansluitingen standaard op (±30, 0).
     Volgorde en keuze zoals het palet van het digitale examen NaSk1. */
  var D = "M-30 0H-13M13 0H30";              // aansluitdraden bij een rond symbool (r = 13)
  var R = "M-30 0H-16M16 0H30M-16-6H16V6H-16Z";   // weerstandshuisje
  var SYMBOLEN = {
    batterij: { naam: "Spanningsbron (batterij)", d: "M-30 0H-4M4 0H30M-4-15V15M-13-19h6M-10-22v6M7-19h6", dik: "M4-8V8" },
    zoemer: { naam: "Zoemer", d: "M-30 6H-12M12 6H30M-12 6A12 12 0 0 1 12 6ZM0-6V-10" },
    wissel: { naam: "Wisselspanningsbron", d: "M-30 0H-15M15 0H30M-6 0c1.5-5 4.5-5 6 0s4.5 5 6 0M-17 5l6-10M11 5l6-10", rondjes: [[-12, 0], [12, 0]] },
    gelijk: { naam: "Aansluitpunten spanningsbron", d: "M-30 0H-15M15 0H30M-17 5l6-10M11 5l6-10", rondjes: [[-12, 0], [12, 0]] },
    condensator: { naam: "Condensator", d: "M-30 0H-4M4 0H30M-4-13V13M4-13V13" },
    schakelaar: { naam: "Schakelaar", d: "M-30 0H-15M15 0H30M-10-2L12-11", rondjes: [[-12, 0], [12, 0]] },
    drukknop: { naam: "Drukschakelaar", d: "M-30 0H-15M15 0H30M-14-7H14M0-7V-20M-3-12l3 5 3-5", rondjes: [[-12, 0], [12, 0]] },
    omschakelaar: { naam: "Wisselschakelaar", d: "M-30 0H-15M-10-2L10-12M12-12V-30M12 9V30", rondjes: [[-12, 0], [12, -14], [12, 6]], aans: [[-30, 0], [12, -30], [12, 30]] },
    reed: { naam: "Reedcontact", d: "M-30 0H-17M17 0H30M-10 7H10A7 7 0 0 0 10-7H-10A7 7 0 0 0-10 7ZM-13 0H-5L6-4M13 0H6" },
    relaisspoel: { naam: "Relaisspoel", d: "M0-30V-10M0 10V30M-11-10H11V10H-11ZM-11 10L11-10", aans: [[0, -30], [0, 30]] },
    transistor: { naam: "Transistor", d: "M-30 0H-7M-7-10V10M-7-4L9-14V-30M-7 4L9 14V30M3 7l6 7-9 1", cirkel: 17, aans: [[-30, 0], [9, -30], [9, 30]] },
    weerstand: { naam: "Weerstand", d: R },
    potmeter: { naam: "Regelbare weerstand (schuif)", d: R + "M0-22V-6M-4-11l4 5 4-5", aans: [[-30, 0], [30, 0], [0, -30]], extra: "M0-22V-30" },
    variabel: { naam: "Variabele weerstand", d: R + "M-14 14L14-14M8-14h6v6" },
    ldr: { naam: "LDR", d: R + "M-16-22l7 9m-6-1 6 1-1-6M-4-22l7 9m-6-1 6 1-1-6" },
    ntc: { naam: "NTC", d: R + "M-16 14L10-12h8", rondjes: [[-16, 14]] },
    zekering: { naam: "Zekering", d: "M-30 0H30M-15-6H15V6H-15Z" },
    ampere: { naam: "Stroommeter (A)", d: D, cirkel: 13, letter: "A" },
    volt: { naam: "Spanningsmeter (V)", d: D, cirkel: 13, letter: "V" },
    lamp: { naam: "Lampje", d: D + "M-9.2-9.2L9.2 9.2M-9.2 9.2L9.2-9.2", cirkel: 13 },
    led: { naam: "Led", d: "M-30 0H-8M8 0H30M-8-9V9L8 0ZM8-9V9M0-12l6-9m-4 1 4-1 0 4M6-11l6-9m-4 1 4-1 0 4" },
    diode: { naam: "Diode", d: "M-30 0H-8M8 0H30M-8-9V9L8 0ZM8-9V9" },
    motor: { naam: "Motor", d: D, cirkel: 13, letter: "M" },
    generator: { naam: "Generator (dynamo)", d: D, cirkel: 13, letter: "G" },
    spoel: { naam: "Spoel", d: "M-30 4H-20a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0H30" },
    draad: { naam: "Draad (recht)", d: "M-30 0H30", draad: true },
    hoek: { naam: "Draad (hoek)", d: "M-30 0H0V-30", aans: [[-30, 0], [0, -30]], draad: true },
    tsplitsing: { naam: "Draad (splitsing)", d: "M-30 0H30M0 0V-30", aans: [[-30, 0], [30, 0], [0, -30]], draad: true, knoop: true },
    kruis: { naam: "Draad (kruising, verbonden)", d: "M-30 0H30M0-30V30", aans: [[-30, 0], [30, 0], [0, -30], [0, 30]], draad: true, knoop: true },
    relais: { naam: "Relais", d: "M-30 0H-11M11 0H30M-11-10H11V10H-11ZM-11 10L11-10M0-10V-30M0 10V30", aans: [[-30, 0], [30, 0], [0, -30], [0, 30]] },
    relaisschakelaar: { naam: "Relaisschakelaar", d: "M-30 0H-15M15 0H30M-10-2L12-11M0-6V30", rondjes: [[-12, 0], [12, 0]], streep: true }
  };
  var VOLGORDE = Object.keys(SYMBOLEN);

  function el(naam, attr, ouder) {
    var e = document.createElementNS(NS, naam);
    for (var k in attr) e.setAttribute(k, attr[k]);
    if (ouder) ouder.appendChild(e);
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function r1(n) { return Math.round(n * 10) / 10; }

  /* teken een symbool in groep g (lokale coördinaten) */
  function symboolInhoud(g, s, draai) {
    if (s.cirkel) el("circle", { r: s.cirkel, fill: "#fff" }, g);
    el("path", { d: s.d }, g);
    if (s.extra) el("path", { d: s.extra }, g);
    if (s.dik) el("path", { d: s.dik, "stroke-width": 6 }, g);
    if (s.streep) el("path", { d: "M0-6V30", "stroke-dasharray": "4 4" }, g);
    (s.rondjes || []).forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 3, fill: "#fff" }, g); });
    if (s.knoop) el("circle", { r: 3.5, fill: "currentColor", stroke: "none" }, g);
    if (s.letter) {
      var l = el("text", { "font-size": 16, "text-anchor": "middle", "dominant-baseline": "central", fill: "currentColor", stroke: "none",
        "font-family": "Arial,sans-serif", "font-weight": "700", transform: "rotate(" + -(draai || 0) + ")" }, g);
      l.textContent = s.letter;
    }
  }
  /* aansluitpunten van een geplaatst symbool, in tekencoördinaten */
  function aansluitingen(v) {
    var s = SYMBOLEN[v.naam]; if (!s) return [];
    var a = (v.r || 0) * Math.PI / 180, g = v.g || 1, c = Math.cos(a) * g, si = Math.sin(a) * g;
    return (s.aans || [[-30, 0], [30, 0]]).map(function (p) { return [v.x + p[0] * c - p[1] * si, v.y + p[0] * si + p[1] * c]; });
  }

  var GEREEDSCHAP = [
    ["kies", "Selecteren en verplaatsen", '<path d="M6 3v16l4-4 3 7 3-1-3-7h6z" fill="currentColor" stroke="none"/>'],
    ["punt", "Punt", '<circle cx="12" cy="12" r="4" fill="currentColor"/>'],
    ["lijn", "Rechte lijn (draad)", '<path d="M4 19 20 5"/><circle cx="4" cy="19" r="1.8" fill="currentColor"/><circle cx="20" cy="5" r="1.8" fill="currentColor"/>'],
    ["pijl", "Pijl (kracht)", '<path d="M4 19 19 6M12 6h7v7"/>'],
    ["kromme", "Vrije lijn", '<path d="M3 18c4-12 8 4 11-4s4-8 7-7"/>'],
    ["tekst", "Tekst of kruisje", '<path d="M6 6h12M12 6v13"/>'],
    ["symbool", "Elektrische symbolen", '<path d="M2 12h5M17 12h5M7 8h10v8H7z"/>'],
    ["gum", "Gum (klik op iets om het weg te halen)", '<path d="M14 4l6 6-9 9H6l-3-3z M9 9l6 6"/>']
  ];

  function maak(houder, o) {
    var vormen = (o.vormen || []).slice(), lezen = !!o.alleenLezen;
    var tool = "pijl", symbool = "batterij", draai = 0, raster = !!o.raster, gekozen = -1;
    var HOK = o.cel || CEL, GROOT = HOK / CEL;   // hokjesmaat; symbolen in hokjes worden even groot als een hokje
    var B = o.breed, H = o.hoog, cursor = { x: B / 2, y: H / 2 }, bezig = null;
    var wrap = document.createElement("div");
    wrap.className = "dg-teken" + (lezen ? " is-lezen" : "");
    var balk = "";
    if (!lezen) {
      balk = '<div class="dg-tekenbalk" role="toolbar" aria-label="Tekengereedschap">' + GEREEDSCHAP.filter(function (g) {
        return g[0] !== "symbool" || o.schakel;
      }).map(function (g) {
        return '<button type="button" class="dg-tk" data-tool="' + g[0] + '" aria-pressed="false" title="' + g[1] + '" aria-label="' + g[1] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + g[2] + "</svg></button>";
      }).join("") +
        '<span class="dg-tkscheid" aria-hidden="true"></span>' +
        (o.schakel ? '<label class="ol-check dg-tkraster"><input type="checkbox"' + (raster ? " checked" : "") + "> <span>Hokjes</span></label>" : "") +
        '<button type="button" class="dg-klein" data-actie="terug">Ongedaan maken</button>' +
        '<button type="button" class="dg-klein" data-actie="wis">Wis alles</button></div>' +
        (o.schakel ? '<div class="dg-palet" role="group" aria-label="Kies een symbool">' + VOLGORDE.map(function (k) {
          return '<button type="button" data-sym="' + k + '" aria-pressed="false" title="' + SYMBOLEN[k].naam + '" aria-label="' + SYMBOLEN[k].naam + '"><svg viewBox="-33 -33 66 66" aria-hidden="true"></svg></button>';
        }).join("") + "</div>" : "");
    }
    wrap.innerHTML = balk + '<div class="dg-tekenvlak"><div class="dg-doek" style="width:' + Math.round(B * SCHAAL) + "px;height:" + Math.round(H * SCHAAL) + 'px"' +
      (lezen ? "" : ' tabindex="0" role="application" aria-label="Tekenvlak. Gebruik de pijltjes om het kruis te verplaatsen en Enter om te tekenen."') + ">" +
      (o.src ? '<img src="' + esc(o.src) + '" alt="Uitwerkbijlage" draggable="false">' : '<div class="dg-raster-leeg" aria-hidden="true"></div>') +
      '<div class="dg-hokjes" aria-hidden="true"></div></div></div>' +
      (lezen ? "" : '<p class="dg-tekenhint" aria-live="polite"></p>');
    houder.appendChild(wrap);
    var doek = wrap.querySelector(".dg-doek");
    var svg = el("svg", { viewBox: "0 0 " + B + " " + H, class: "dg-tekensvg", "aria-hidden": "true" }, doek);
    var defs = el("defs", {}, svg);
    var mk = el("marker", { id: "pk" + Math.random().toString(36).slice(2), markerWidth: "8", markerHeight: "8", refX: "7", refY: "4", orient: "auto", markerUnits: "strokeWidth" }, defs);
    el("path", { d: "M0 0 8 4 0 8 2 4z", fill: KLEUR }, mk);
    var laag = el("g", {}, svg), voorbeeld = el("g", { class: "dg-voorbeeld" }, svg), keuze = el("g", { class: "dg-keuze" }, svg);
    var kruis = el("g", { class: "dg-kruis" }, svg);
    el("path", { d: "M-12 0H12M0-12V12", stroke: "#c00", "stroke-width": "2" }, kruis);
    var hint = wrap.querySelector(".dg-tekenhint");
    var hokjes = wrap.querySelector(".dg-hokjes");
    hokjes.hidden = !raster; hokjes.style.backgroundSize = (HOK * SCHAAL) + "px " + (HOK * SCHAAL) + "px";
    doek.classList.toggle("met-hokjes", raster);

    /* palet: symbolen tekenen */
    wrap.querySelectorAll(".dg-palet svg").forEach(function (s) {
      var k = s.parentNode.getAttribute("data-sym"), g = el("g", { stroke: "currentColor", "stroke-width": 3.4, fill: "none", "stroke-linecap": "round" }, s);
      symboolInhoud(g, SYMBOLEN[k], 0);
    });

    function tekenVorm(v, i, ouder) {
      var g = el("g", { "data-i": i }, ouder), sw = 3.2;
      if (v.t === "p") el("circle", { cx: v.x, cy: v.y, r: 5.5, fill: KLEUR }, g);
      else if (v.t === "l" || v.t === "a") {
        el("line", { x1: v.x1, y1: v.y1, x2: v.x2, y2: v.y2, stroke: KLEUR, "stroke-width": sw, "stroke-linecap": "round", "marker-end": v.t === "a" ? "url(#" + mk.id + ")" : "" }, g);
        el("line", { x1: v.x1, y1: v.y1, x2: v.x2, y2: v.y2, stroke: "transparent", "stroke-width": 18, class: "dg-raak" }, g);
      } else if (v.t === "k") {
        var d = v.pts.map(function (p, j) { return (j ? "L" : "M") + p[0] + " " + p[1]; }).join("");
        el("path", { d: d, fill: "none", stroke: KLEUR, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        el("path", { d: d, fill: "none", stroke: "transparent", "stroke-width": 18, class: "dg-raak" }, g);
      } else if (v.t === "x") {
        var t = el("text", { x: v.x, y: v.y, fill: KLEUR, "font-size": 30, "font-family": "Atkinson Hyperlegible, Verdana, sans-serif", "dominant-baseline": "middle" }, g);
        t.textContent = v.tekst;
      } else if (v.t === "s") {
        var s = SYMBOLEN[v.naam]; if (!s) return g;
        var sg = el("g", { transform: "translate(" + v.x + " " + v.y + ") rotate(" + (v.r || 0) + ")" + (v.g ? " scale(" + v.g + ")" : ""), stroke: KLEUR, color: KLEUR, "stroke-width": 2.8, fill: "none", "stroke-linecap": "round" }, g);
        el("rect", { x: -30, y: -30, width: 60, height: 60, fill: "transparent", stroke: "none", class: "dg-raak" }, sg);
        symboolInhoud(sg, s, v.r);
      }
      return g;
    }
    function teken() {
      laag.innerHTML = "";
      vormen.forEach(function (v, i) { tekenVorm(v, i, laag); });
      tekenKeuze();
    }
    function wijzig() { teken(); if (o.wijzig) o.wijzig(vormen.slice()); }

    /* ---------- selectie met draaiknoppen (zoals bij het digitale examen) ---------- */
    var knoppen = null;
    function tekenKeuze() {
      keuze.innerHTML = "";
      if (knoppen) { knoppen.remove(); knoppen = null; }
      if (lezen || gekozen < 0 || !vormen[gekozen]) { gekozen = -1; return; }
      var g = laag.querySelector('g[data-i="' + gekozen + '"]'); if (!g) return;
      var b = g.getBBox();
      el("rect", { x: b.x - 6, y: b.y - 6, width: b.width + 12, height: b.height + 12, fill: "none", stroke: "#2b8fd6", "stroke-width": 2, "stroke-dasharray": "6 4" }, keuze);
      var v = vormen[gekozen];
      knoppen = document.createElement("div");
      knoppen.className = "dg-keuzeknoppen";
      knoppen.innerHTML = (v.t === "s" ? '<button type="button" data-k="links" aria-label="Draai linksom" title="Draai linksom">↶</button><button type="button" data-k="rechts" aria-label="Draai rechtsom" title="Draai rechtsom">↷</button>' : "") +
        '<button type="button" data-k="weg" aria-label="Weghalen" title="Weghalen">✕</button>';
      var f = doek.getBoundingClientRect().width / B;
      knoppen.style.left = Math.max(0, Math.round((b.x + b.width / 2) * f) - (v.t === "s" ? 66 : 22)) + "px";
      knoppen.style.top = Math.max(0, Math.round((b.y - 6) * f) - 48) + "px";
      doek.appendChild(knoppen);
      knoppen.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
      knoppen.querySelectorAll("button").forEach(function (k) {
        k.onclick = function () {
          var w = k.getAttribute("data-k");
          if (w === "weg") verwijder(gekozen);
          else { draaiSymbool(w === "links" ? -90 : 90); var nb = knoppen && knoppen.querySelector('[data-k="' + w + '"]'); if (nb) nb.focus(); }
        };
      });
    }
    function kiesVorm(i) { gekozen = i; tekenKeuze(); if (i >= 0) hint.textContent = vormen[i].t === "s" ? "Gekozen: " + SYMBOLEN[vormen[i].naam].naam + ". Draai met ↶ ↷ of R; verschuif met slepen of de pijltjes." : "Gekozen. Verschuif met slepen of de pijltjes; Delete haalt het weg."; }
    function draaiSymbool(dg) {
      var v = vormen[gekozen]; if (!v || v.t !== "s") return;
      v.r = (((v.r || 0) + dg) % 360 + 360) % 360; draai = v.r; wijzig();
    }
    function verwijder(i) { vormen.splice(i, 1); gekozen = -1; wijzig(); doek.focus({ preventScroll: true }); }
    function verschuif(v, dx, dy) {
      if (v.t === "p" || v.t === "x" || v.t === "s") { v.x = r1(v.x + dx); v.y = r1(v.y + dy); }
      else if (v.t === "l" || v.t === "a") { v.x1 = r1(v.x1 + dx); v.y1 = r1(v.y1 + dy); v.x2 = r1(v.x2 + dx); v.y2 = r1(v.y2 + dy); }
      else if (v.t === "k") v.pts = v.pts.map(function (p) { return [r1(p[0] + dx), r1(p[1] + dy)]; });
    }

    teken();
    if (lezen) return { vormen: function () { return vormen.slice(); } };

    /* ---------- hokjes en vastklikken ---------- */
    function zetRaster(aan) {
      raster = aan; hokjes.hidden = !aan; doek.classList.toggle("met-hokjes", aan);
    }
    zetRaster(raster);
    var rk = wrap.querySelector(".dg-tkraster input");
    if (rk) rk.onchange = function () { zetRaster(rk.checked); hint.textContent = rk.checked ? "Hokjes aan: symbolen en draden vallen in een hokje." : "Hokjes uit: je zet symbolen waar je wilt."; };
    function inHokje(p) { return { x: r1((Math.floor(p.x / HOK) + 0.5) * HOK), y: r1((Math.floor(p.y / HOK) + 0.5) * HOK) }; }
    /* eindpunten van lijnen klikken vast aan aansluitingen van symbolen, eindpunten en (bij hokjes) hoeken */
    function vang(p) {
      var best = null, d0 = VANG;
      vormen.forEach(function (v) {
        var pts = v.t === "s" ? aansluitingen(v) : v.t === "l" ? [[v.x1, v.y1], [v.x2, v.y2]] : v.t === "p" ? [[v.x, v.y]] : [];
        pts.forEach(function (q) { var d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < d0) { d0 = d; best = { x: q[0], y: q[1] }; } });
      });
      if (best) return best;
      if (raster) {
        var gx = Math.round(p.x / (HOK / 2)) * HOK / 2, gy = Math.round(p.y / (HOK / 2)) * HOK / 2;
        if (Math.hypot(gx - p.x, gy - p.y) < VANG * 1.5) return { x: gx, y: gy };
      }
      return p;
    }

    /* ---------- gereedschap ---------- */
    var HINT = {
      kies: "Klik op iets om het te kiezen. Sleep om het te verplaatsen.",
      punt: "Klik waar het punt moet komen.",
      lijn: "Sleep van begin naar eind, of klik op het begin en daarna op het eind. Een draad klikt vast aan een symbool.",
      pijl: "Sleep vanaf het aangrijpingspunt in de richting van de kracht. Meet de lengte met de meetlat.",
      kromme: "Teken met ingedrukte muisknop of vinger. Met het toetsenbord: Enter zet een punt, Esc maakt de lijn af.",
      tekst: "Klik waar de tekst moet komen, typ en druk op Enter. Een kruisje is de letter x.",
      symbool: "Kies een symbool en klik waar het moet komen. Daarna draai je het met ↶ ↷.",
      gum: "Klik op een lijn, punt, tekst of symbool om het weg te halen."
    };
    var palet = wrap.querySelector(".dg-palet");
    function kies(t) {
      tool = t; bezig = null; voorbeeld.innerHTML = ""; sluitInvoer();
      if (t !== "kies" && t !== "symbool") { gekozen = -1; tekenKeuze(); }
      wrap.querySelectorAll(".dg-tk").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-tool") === t)); });
      doek.className = doek.className.replace(/\bis-\w+/g, "").trim() + " is-" + t;
      kiesSymbool(symbool);
      hint.textContent = HINT[t];
    }
    function kiesSymbool(k) {
      symbool = k;
      if (palet) palet.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(tool === "symbool" && b.getAttribute("data-sym") === k)); });
    }
    wrap.querySelectorAll(".dg-tk").forEach(function (b) { b.onclick = function () { kies(b.getAttribute("data-tool")); }; });
    if (palet) palet.querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { kiesSymbool(b.getAttribute("data-sym")); if (tool !== "symbool") kies("symbool"); hint.textContent = SYMBOLEN[symbool].naam + ": klik in het tekenvlak waar het moet komen."; };
    });
    wrap.querySelector('[data-actie="terug"]').onclick = function () { if (vormen.length) { vormen.pop(); gekozen = -1; wijzig(); } };
    var wisKnop = wrap.querySelector('[data-actie="wis"]');
    wisKnop.onclick = function () {
      if (!vormen.length) return;
      if (wisKnop.getAttribute("data-zeker")) { vormen = []; gekozen = -1; wijzig(); wisKnop.removeAttribute("data-zeker"); wisKnop.textContent = "Wis alles"; }
      else { wisKnop.setAttribute("data-zeker", "1"); wisKnop.textContent = "Zeker? Klik nog eens"; setTimeout(function () { wisKnop.removeAttribute("data-zeker"); wisKnop.textContent = "Wis alles"; }, 3000); }
    };
    kiesSymbool("batterij");
    kies(o.schakel ? "symbool" : "pijl");

    /* ---------- tekst invoeren ---------- */
    var invoer = null;
    function sluitInvoer() { if (invoer) { invoer.remove(); invoer = null; } }
    function vraagTekst(x, y) {
      sluitInvoer();
      invoer = document.createElement("input");
      invoer.className = "dg-tkinvoer"; invoer.setAttribute("aria-label", "Tekst op de uitwerkbijlage");
      invoer.style.left = Math.round(x * SCHAAL) + "px"; invoer.style.top = Math.round(y * SCHAAL - 16) + "px";
      doek.appendChild(invoer); invoer.focus();
      var klaar = function () { if (!invoer) return; var t = invoer.value.trim(); sluitInvoer(); if (t) { vormen.push({ t: "x", x: r1(x), y: r1(y), tekst: t }); wijzig(); } };
      invoer.addEventListener("keydown", function (e) {
        e.stopPropagation();
        if (e.key === "Enter") { klaar(); doek.focus(); }
        else if (e.key === "Escape") { sluitInvoer(); doek.focus(); }
      });
      invoer.addEventListener("blur", function () { setTimeout(klaar, 0); });
    }

    /* ---------- klikken en slepen ---------- */
    function punt(e) {
      var r = doek.getBoundingClientRect();
      return { x: Math.max(0, Math.min(B, (e.clientX - r.left) / r.width * B)), y: Math.max(0, Math.min(H, (e.clientY - r.top) / r.height * H)) };
    }
    function zetSymbool(p) {
      var q = raster ? inHokje(p) : { x: r1(p.x), y: r1(p.y) };
      if (raster) vormen = vormen.filter(function (v) { return !(v.t === "s" && Math.abs(v.x - q.x) < 1 && Math.abs(v.y - q.y) < 1); });
      var nieuw = { t: "s", naam: symbool, x: q.x, y: q.y, r: draai };
      if (raster && GROOT !== 1) nieuw.g = GROOT;
      vormen.push(nieuw);
      gekozen = vormen.length - 1; wijzig(); kiesVorm(gekozen);
    }
    function plaats(p) {       // één klik (of Enter) op punt p
      if (tool === "punt") { var v = vang(p); vormen.push({ t: "p", x: r1(v.x), y: r1(v.y) }); wijzig(); }
      else if (tool === "tekst") vraagTekst(p.x, p.y);
      else if (tool === "symbool") zetSymbool(p);
      else if (tool === "lijn" || tool === "pijl") {
        var q = tool === "lijn" ? vang(p) : p;
        if (!bezig) { bezig = { x: q.x, y: q.y }; toonVoorbeeld(q); hint.textContent = "Kies nu het eindpunt."; }
        else { maakLijn(bezig, q); bezig = null; voorbeeld.innerHTML = ""; hint.textContent = HINT[tool]; }
      } else if (tool === "kromme") {
        if (!bezig) bezig = { pts: [] };
        bezig.pts.push([r1(p.x), r1(p.y)]); toonVoorbeeld(p);
      } else if (tool === "kies") {
        var dichtst = -1, dmin = 6 * MM;
        vormen.forEach(function (v, i) {
          var c = v.t === "l" || v.t === "a" ? [(v.x1 + v.x2) / 2, (v.y1 + v.y2) / 2] : v.t === "k" ? v.pts[0] : [v.x, v.y];
          var d = Math.hypot(c[0] - p.x, c[1] - p.y); if (d < dmin) { dmin = d; dichtst = i; }
        });
        kiesVorm(dichtst);
      }
    }
    function maakLijn(a, b) {
      if (Math.hypot(b.x - a.x, b.y - a.y) < 4) return;
      vormen.push({ t: tool === "pijl" ? "a" : "l", x1: r1(a.x), y1: r1(a.y), x2: r1(b.x), y2: r1(b.y) }); wijzig();
    }
    function toonVoorbeeld(p) {
      voorbeeld.innerHTML = "";
      if (!bezig) return;
      if (bezig.pts) tekenVorm({ t: "k", pts: bezig.pts.concat([[p.x, p.y]]) }, -1, voorbeeld);
      else tekenVorm({ t: tool === "pijl" ? "a" : "l", x1: bezig.x, y1: bezig.y, x2: p.x, y2: p.y }, -1, voorbeeld);
    }
    function maakKrommeAf() {
      if (bezig && bezig.pts && bezig.pts.length > 1) { vormen.push({ t: "k", pts: bezig.pts }); wijzig(); }
      bezig = null; voorbeeld.innerHTML = "";
    }
    var sleep = null;
    doek.addEventListener("pointerdown", function (e) {
      if (e.target === invoer || e.button) return;
      e.preventDefault(); doek.focus({ preventScroll: true });
      var p = punt(e); kruis.style.display = "none";
      var g = e.target.closest && e.target.closest("g[data-i]");
      var raak = g && laag.contains(g) ? +g.getAttribute("data-i") : -1;
      if (tool === "gum") { if (raak >= 0) { vormen.splice(raak, 1); gekozen = -1; wijzig(); } return; }
      if (tool === "kies" || (tool === "symbool" && raak >= 0 && vormen[raak].t === "s")) {
        kiesVorm(raak);
        if (raak >= 0) { sleep = { verplaats: raak, van: p, oud: JSON.stringify(vormen[raak]) }; doek.setPointerCapture(e.pointerId); }
        return;
      }
      if (tool === "kromme") { bezig = { pts: [[r1(p.x), r1(p.y)]] }; sleep = { kromme: true }; }
      else if ((tool === "lijn" || tool === "pijl") && !bezig) { var q = tool === "lijn" ? vang(p) : p; bezig = { x: q.x, y: q.y }; sleep = { start: q }; }
      else { plaats(p); return; }
      doek.setPointerCapture(e.pointerId);
    });
    doek.addEventListener("pointermove", function (e) {
      var p = punt(e);
      if (sleep && sleep.verplaats != null) {
        var v = vormen[sleep.verplaats], basis = JSON.parse(sleep.oud);
        vormen[sleep.verplaats] = basis; verschuif(basis, p.x - sleep.van.x, p.y - sleep.van.y);
        if (raster && basis.t === "s") { var h = inHokje(basis); basis.x = h.x; basis.y = h.y; }
        void v; teken(); return;
      }
      if (!bezig) return;
      if (sleep && sleep.kromme) {
        var l = bezig.pts[bezig.pts.length - 1];
        if (Math.hypot(p.x - l[0], p.y - l[1]) > 3) bezig.pts.push([r1(p.x), r1(p.y)]);
      }
      toonVoorbeeld(tool === "lijn" ? vang(p) : p);
    });
    doek.addEventListener("pointerup", function (e) {
      if (!sleep) {
        if (bezig && !bezig.pts && (tool === "lijn" || tool === "pijl")) plaats(punt(e));   // tweede klik
        return;
      }
      var p = punt(e), s = sleep; sleep = null;
      if (s.verplaats != null) { if (JSON.stringify(vormen[s.verplaats]) !== s.oud) wijzig(); return; }
      if (s.kromme) { if (bezig.pts.length < 2) bezig.pts.push([r1(p.x) + 0.1, r1(p.y)]); maakKrommeAf(); return; }
      var eind = tool === "lijn" ? vang(p) : p;
      if (Math.hypot(eind.x - s.start.x, eind.y - s.start.y) > 6) { maakLijn(bezig, eind); bezig = null; voorbeeld.innerHTML = ""; }
      else hint.textContent = "Kies nu het eindpunt.";   // klik-klik
    });

    /* ---------- toetsenbord: kruis verplaatsen, Enter tekent; gekozen vorm verschuiven/draaien ---------- */
    function zetKruis() { kruis.style.display = ""; kruis.setAttribute("transform", "translate(" + cursor.x + " " + cursor.y + ")"); toonVoorbeeld(cursor); }
    doek.addEventListener("focus", function () { if (doek.matches(":focus-visible")) zetKruis(); });
    doek.addEventListener("blur", function () { kruis.style.display = "none"; });
    doek.addEventListener("keydown", function (e) {
      if (e.target !== doek) return;
      var st = raster && gekozen >= 0 && vormen[gekozen].t === "s" ? HOK : e.shiftKey ? 10 * MM : MM;
      var dx = e.key === "ArrowLeft" ? -st : e.key === "ArrowRight" ? st : 0, dy = e.key === "ArrowUp" ? -st : e.key === "ArrowDown" ? st : 0;
      if (gekozen >= 0 && (dx || dy)) { e.preventDefault(); verschuif(vormen[gekozen], dx, dy); wijzig(); return; }
      if (gekozen >= 0 && (e.key === "r" || e.key === "R")) { draaiSymbool(e.shiftKey ? -90 : 90); return; }
      if (gekozen >= 0 && (e.key === "Delete" || e.key === "Backspace")) { e.preventDefault(); verwijder(gekozen); return; }
      if (dx || dy) { cursor.x = Math.max(0, Math.min(B, cursor.x + dx)); cursor.y = Math.max(0, Math.min(H, cursor.y + dy)); e.preventDefault(); zetKruis(); return; }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (tool === "gum") { if (vormen.length) { vormen.pop(); wijzig(); } }
        else plaats(cursor);
      } else if (e.key === "Escape") {
        if (gekozen >= 0) { kiesVorm(-1); hint.textContent = HINT[tool]; }
        else if (tool === "kromme") maakKrommeAf(); else { bezig = null; voorbeeld.innerHTML = ""; }
      }
    });
    kruis.style.display = "none";
    return { vormen: function () { return vormen.slice(); }, kies: kies };
  }

  window.DGTeken = { maak: maak, SYMBOLEN: SYMBOLEN, SCHAAL: SCHAAL, CEL: CEL };
})();
