/* Digitaal examen oefenen – tekenen en invullen op een uitwerkbijlage (of op een leeg raster).
   Coördinaten zijn pixels van de originele afbeelding (150 dpi). De afbeelding staat op examengrootte
   (× 0,64 = 96 px per inch), zodat de meetlat klopt. Er gaat niets naar een server.
   Gebruik: DGTeken.maak(houder, { src, breed, hoog, vormen, schakel, alleenLezen, wijzig(vormen) }) */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var SCHAAL = 0.64;             // weergave op examengrootte
  var MM = 150 / 25.4;           // pixels per mm in de originele afbeelding
  var KLEUR = "#0b3fb3";         // pen

  /* elektrische symbolen, 60 px breed (≈ 1 cm), aansluitingen op x = ±30 */
  var SYMBOLEN = {
    batterij: { naam: "Spanningsbron (batterij)", d: "M-30 0H-4M4 0H30M-4-16V16", dik: "M4-8V8" },
    lamp: { naam: "Lampje", d: "M-30 0H-13M13 0H30M-9.2-9.2L9.2 9.2M-9.2 9.2L9.2-9.2", cirkel: 13 },
    weerstand: { naam: "Weerstand", d: "M-30 0H-16M16 0H30M-16-6H16V6H-16Z" },
    variabel: { naam: "Variabele weerstand", d: "M-30 0H-16M16 0H30M-16-6H16V6H-16ZM-14 12L14-12M14-12l-7 1M14-12l-1 7" },
    schakelaar: { naam: "Schakelaar", d: "M-30 0H-14M14 0H30M-12 0L12-11", punten: [[-13, 0], [13, 0]] },
    led: { naam: "Led", d: "M-30 0H-8M8 0H30M-8-9V9L8 0ZM8-9V9M2-12l7-7m-4 0h4v4M8-9l7-7m-4 0h4v4" },
    diode: { naam: "Diode", d: "M-30 0H-8M8 0H30M-8-9V9L8 0ZM8-9V9" },
    zoemer: { naam: "Zoemer", d: "M-30 0H30M-14 0A14 14 0 0 1 14 0M-7 0V-14M7 0V-14" },
    motor: { naam: "Motor", d: "M-30 0H-13M13 0H30", cirkel: 13, letter: "M" },
    ampere: { naam: "Stroommeter (A)", d: "M-30 0H-13M13 0H30", cirkel: 13, letter: "A" },
    volt: { naam: "Spanningsmeter (V)", d: "M-30 0H-13M13 0H30", cirkel: 13, letter: "V" },
    zekering: { naam: "Zekering", d: "M-30 0H30M-15-6H15V6H-15Z" },
    ldr: { naam: "LDR", d: "M-30 0H-16M16 0H30M-16-6H16V6H-16ZM-12-22l7 9m-1-5 1 5-5-1M2-22l7 9m-1-5 1 5-5-1" },
    ntc: { naam: "NTC", d: "M-30 0H-16M16 0H30M-16-6H16V6H-16ZM-18 12L12-12H20" }
  };

  function el(naam, attr, ouder) {
    var e = document.createElementNS(NS, naam);
    for (var k in attr) e.setAttribute(k, attr[k]);
    if (ouder) ouder.appendChild(e);
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var GEREEDSCHAP = [
    ["punt", "Punt", '<circle cx="12" cy="12" r="4" fill="currentColor"/>'],
    ["lijn", "Rechte lijn", '<path d="M4 19 20 5"/><circle cx="4" cy="19" r="1.8" fill="currentColor"/><circle cx="20" cy="5" r="1.8" fill="currentColor"/>'],
    ["pijl", "Pijl (kracht)", '<path d="M4 19 19 6M12 6h7v7"/>'],
    ["kromme", "Vrije lijn", '<path d="M3 18c4-12 8 4 11-4s4-8 7-7"/>'],
    ["tekst", "Tekst of kruisje", '<path d="M6 6h12M12 6v13"/>'],
    ["symbool", "Symbool", '<path d="M2 12h5M17 12h5M7 8h10v8H7z"/>'],
    ["gum", "Gum (klik op iets om het weg te halen)", '<path d="M14 4l6 6-9 9H6l-3-3z M9 9l6 6"/>']
  ];

  function maak(houder, o) {
    var vormen = (o.vormen || []).slice(), lezen = !!o.alleenLezen, tool = "pijl", symbool = "batterij", draai = 0;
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
        (o.schakel ? '<label class="dg-tksym" hidden><span class="ol-sr">Kies een symbool</span><select>' + Object.keys(SYMBOLEN).map(function (k) {
          return '<option value="' + k + '">' + SYMBOLEN[k].naam + "</option>";
        }).join("") + '</select></label><button type="button" class="dg-klein dg-tkdraai" hidden>Draai ↻</button>' : "") +
        '<span class="dg-tkscheid" aria-hidden="true"></span>' +
        '<button type="button" class="dg-klein" data-actie="terug">Ongedaan maken</button>' +
        '<button type="button" class="dg-klein" data-actie="wis">Wis alles</button></div>';
    }
    wrap.innerHTML = balk + '<div class="dg-tekenvlak"><div class="dg-doek" style="width:' + Math.round(B * SCHAAL) + "px;height:" + Math.round(H * SCHAAL) + 'px"' +
      (lezen ? "" : ' tabindex="0" role="application" aria-label="Tekenvlak. Gebruik de pijltjes om het kruis te verplaatsen en Enter om te tekenen."') + ">" +
      (o.src ? '<img src="' + esc(o.src) + '" alt="Uitwerkbijlage" draggable="false">' : '<div class="dg-raster-leeg" aria-hidden="true"></div>') + "</div></div>" +
      (lezen ? "" : '<p class="dg-tekenhint" aria-live="polite"></p>');
    houder.appendChild(wrap);
    var doek = wrap.querySelector(".dg-doek");
    var svg = el("svg", { viewBox: "0 0 " + B + " " + H, class: "dg-tekensvg", "aria-hidden": "true" }, doek);
    var defs = el("defs", {}, svg);
    var mk = el("marker", { id: "pk" + Math.random().toString(36).slice(2), markerWidth: "8", markerHeight: "8", refX: "7", refY: "4", orient: "auto", markerUnits: "strokeWidth" }, defs);
    el("path", { d: "M0 0 8 4 0 8 2 4z", fill: KLEUR }, mk);
    var laag = el("g", {}, svg), voorbeeld = el("g", { class: "dg-voorbeeld" }, svg);
    var kruis = el("g", { class: "dg-kruis" }, svg);
    el("path", { d: "M-12 0H12M0-12V12", stroke: "#c00", "stroke-width": "2" }, kruis);
    var hint = wrap.querySelector(".dg-tekenhint");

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
        var s = SYMBOLEN[v.naam]; if (!s) return;
        var sg = el("g", { transform: "translate(" + v.x + " " + v.y + ") rotate(" + (v.r || 0) + ")", stroke: KLEUR, "stroke-width": 2.6, fill: "none" }, g);
        el("rect", { x: -32, y: -24, width: 64, height: 48, fill: "transparent", stroke: "none", class: "dg-raak" }, sg);
        if (s.cirkel) el("circle", { r: s.cirkel, fill: "#fff" }, sg);
        el("path", { d: s.d }, sg);
        if (s.dik) el("path", { d: s.dik, "stroke-width": 6 }, sg);
        (s.punten || []).forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 2.5, fill: "#fff" }, sg); });
        if (s.letter) { var l = el("text", { "font-size": 17, "text-anchor": "middle", "dominant-baseline": "central", fill: KLEUR, stroke: "none", "font-family": "Arial,sans-serif", transform: "rotate(" + -(v.r || 0) + ")" }, sg); l.textContent = s.letter; }
      }
    }
    function teken() {
      laag.innerHTML = "";
      vormen.forEach(function (v, i) { tekenVorm(v, i, laag); });
    }
    function wijzig() { teken(); if (o.wijzig) o.wijzig(vormen.slice()); }
    teken();
    if (lezen) return { vormen: function () { return vormen.slice(); } };

    /* ---------- gereedschap ---------- */
    var HINT = {
      punt: "Klik waar het punt moet komen.",
      lijn: "Sleep van begin naar eind. Of klik op het begin en daarna op het eind.",
      pijl: "Sleep vanaf het aangrijpingspunt in de richting van de kracht. Meet de lengte met de meetlat.",
      kromme: "Teken met ingedrukte muisknop of vinger. Met het toetsenbord: Enter zet een punt, Esc maakt de lijn af.",
      tekst: "Klik waar de tekst moet komen, typ en druk op Enter. Een kruisje is de letter x.",
      symbool: "Kies een symbool en klik waar het moet komen. Met Draai zet je het rechtop.",
      gum: "Klik op een lijn, punt, tekst of symbool om het weg te halen."
    };
    function kies(t) {
      tool = t; bezig = null; voorbeeld.innerHTML = ""; sluitInvoer();
      wrap.querySelectorAll(".dg-tk").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-tool") === t)); });
      var sym = wrap.querySelector(".dg-tksym"), dr = wrap.querySelector(".dg-tkdraai");
      if (sym) { sym.hidden = t !== "symbool"; dr.hidden = t !== "symbool"; }
      doek.className = "dg-doek is-" + t;
      hint.textContent = HINT[t];
    }
    wrap.querySelectorAll(".dg-tk").forEach(function (b) { b.onclick = function () { kies(b.getAttribute("data-tool")); }; });
    if (o.schakel) {
      wrap.querySelector(".dg-tksym select").onchange = function (e) { symbool = e.target.value; };
      wrap.querySelector(".dg-tkdraai").onclick = function () { draai = (draai + 90) % 360; hint.textContent = "Symbool gedraaid: " + draai + " graden."; };
    }
    wrap.querySelector('[data-actie="terug"]').onclick = function () { if (vormen.length) { vormen.pop(); wijzig(); } };
    var wisKnop = wrap.querySelector('[data-actie="wis"]');
    wisKnop.onclick = function () {
      if (!vormen.length) return;
      if (wisKnop.getAttribute("data-zeker")) { vormen = []; wijzig(); wisKnop.removeAttribute("data-zeker"); wisKnop.textContent = "Wis alles"; }
      else { wisKnop.setAttribute("data-zeker", "1"); wisKnop.textContent = "Zeker? Klik nog eens"; setTimeout(function () { wisKnop.removeAttribute("data-zeker"); wisKnop.textContent = "Wis alles"; }, 3000); }
    };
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
      invoer.addEventListener("keydown", function (e) {
        e.stopPropagation();
        if (e.key === "Enter") { var t = invoer.value.trim(); sluitInvoer(); if (t) { vormen.push({ t: "x", x: r1(x), y: r1(y), tekst: t }); wijzig(); } doek.focus(); }
        else if (e.key === "Escape") { sluitInvoer(); doek.focus(); }
      });
      invoer.addEventListener("blur", function () {
        setTimeout(function () { if (!invoer) return; var t = invoer.value.trim(); sluitInvoer(); if (t) { vormen.push({ t: "x", x: r1(x), y: r1(y), tekst: t }); wijzig(); } }, 0);
      });
    }
    function r1(n) { return Math.round(n * 10) / 10; }

    /* ---------- klikken en slepen ---------- */
    function punt(e) {
      var r = doek.getBoundingClientRect();
      return { x: Math.max(0, Math.min(B, (e.clientX - r.left) / r.width * B)), y: Math.max(0, Math.min(H, (e.clientY - r.top) / r.height * H)) };
    }
    function plaats(p) {       // één klik (of Enter) op punt p
      if (tool === "punt") { vormen.push({ t: "p", x: r1(p.x), y: r1(p.y) }); wijzig(); }
      else if (tool === "tekst") vraagTekst(p.x, p.y);
      else if (tool === "symbool") { vormen.push({ t: "s", naam: symbool, x: r1(p.x), y: r1(p.y), r: draai }); wijzig(); }
      else if (tool === "lijn" || tool === "pijl") {
        if (!bezig) { bezig = { x: p.x, y: p.y }; toonVoorbeeld(p); hint.textContent = "Kies nu het eindpunt."; }
        else { maakLijn(bezig, p); bezig = null; voorbeeld.innerHTML = ""; hint.textContent = HINT[tool]; }
      } else if (tool === "kromme") {
        if (!bezig) bezig = { pts: [] };
        bezig.pts.push([r1(p.x), r1(p.y)]); toonVoorbeeld(p);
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
      if (e.target === invoer) return;
      if (e.button) return;
      e.preventDefault(); doek.focus({ preventScroll: true });
      var p = punt(e); kruis.style.display = "none";
      if (tool === "gum") {
        var g = e.target.closest && e.target.closest("g[data-i]");
        if (g && laag.contains(g)) { vormen.splice(+g.getAttribute("data-i"), 1); wijzig(); }
        return;
      }
      if (tool === "kromme") { bezig = { pts: [[r1(p.x), r1(p.y)]] }; sleep = { kromme: true }; }
      else if ((tool === "lijn" || tool === "pijl") && !bezig) { bezig = { x: p.x, y: p.y }; sleep = { start: p }; }
      else { plaats(p); return; }
      doek.setPointerCapture(e.pointerId);
    });
    doek.addEventListener("pointermove", function (e) {
      if (!bezig) return;
      var p = punt(e);
      if (sleep && sleep.kromme) {
        var l = bezig.pts[bezig.pts.length - 1];
        if (Math.hypot(p.x - l[0], p.y - l[1]) > 3) bezig.pts.push([r1(p.x), r1(p.y)]);
      }
      toonVoorbeeld(p);
    });
    doek.addEventListener("pointerup", function (e) {
      if (!sleep) {
        if (bezig && !bezig.pts && (tool === "lijn" || tool === "pijl")) plaats(punt(e));   // tweede klik
        return;
      }
      var p = punt(e), s = sleep; sleep = null;
      if (s.kromme) { if (bezig.pts.length < 2) bezig.pts.push([r1(p.x) + 0.1, r1(p.y)]); maakKrommeAf(); return; }
      if (Math.hypot(p.x - s.start.x, p.y - s.start.y) > 6) { maakLijn(bezig, p); bezig = null; voorbeeld.innerHTML = ""; }
      else hint.textContent = "Kies nu het eindpunt.";   // klik-klik
    });

    /* ---------- toetsenbord: kruis verplaatsen, Enter tekent ---------- */
    function zetKruis() { kruis.style.display = ""; kruis.setAttribute("transform", "translate(" + cursor.x + " " + cursor.y + ")"); toonVoorbeeld(cursor); }
    doek.addEventListener("focus", function () { if (doek.matches(":focus-visible")) zetKruis(); });
    doek.addEventListener("blur", function () { kruis.style.display = "none"; });
    doek.addEventListener("keydown", function (e) {
      var st = e.shiftKey ? 10 * MM : MM;
      if (e.key === "ArrowLeft") cursor.x = Math.max(0, cursor.x - st);
      else if (e.key === "ArrowRight") cursor.x = Math.min(B, cursor.x + st);
      else if (e.key === "ArrowUp") cursor.y = Math.max(0, cursor.y - st);
      else if (e.key === "ArrowDown") cursor.y = Math.min(H, cursor.y + st);
      else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (tool === "gum") { if (vormen.length) { vormen.pop(); wijzig(); } }
        else plaats(cursor);
        return;
      } else if (e.key === "Escape") { if (tool === "kromme") maakKrommeAf(); else { bezig = null; voorbeeld.innerHTML = ""; } return; }
      else return;
      e.preventDefault(); zetKruis();
    });
    kruis.style.display = "none";
    return { vormen: function () { return vormen.slice(); }, kies: kies };
  }

  window.DGTeken = { maak: maak, SYMBOLEN: SYMBOLEN, SCHAAL: SCHAAL };
})();
