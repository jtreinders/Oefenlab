/* Examentrainer – kern: opmaak, weergave, context en afbeelding, selectie.
   De parser (parseInline, parseBlocks, imgNames) komt uit de toetsgenerator van de Toetsenbank (generator/app.js).
   Dit bestand werkt in de browser (window.ETKern) en in Node (module.exports), zodat de tests dezelfde code gebruiken. */
(function (root) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- opmaak-parser: regels -> blokken ----------
     {kind:'p', runs:[...]} of {kind:'table', rows:[[runs]]}; runs: {t, b, i}, {img} of {math}
     metFormules: $…$ is een formule in LaTeX (alleen bij vakken met formules; bij economie is $ de dollar). */
  function parseInline(s, metFormules) {
    var runs = [];
    /* ook vet met cursief erin: ***tijd* (min)** = vet "tijd" cursief + vet " (min)" (#977) */
    var re = metFormules ? /\$([^$]+)\$|\{img:([^}]+)\}|\*\*\*([^*]+)\*([^*]*)\*\*|\*\*([^*]+)\*\*|\*([^*]+)\*/g
                         : /()\{img:([^}]+)\}|\*\*\*([^*]+)\*([^*]*)\*\*|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
    var last = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > last) runs.push({ t: s.slice(last, m.index) });
      if (m[1]) runs.push({ math: m[1] });
      else if (m[2]) runs.push({ img: m[2].trim() });
      else if (m[3]) { runs.push({ t: m[3], b: true, i: true }); if (m[4]) runs.push({ t: m[4], b: true }); }
      else if (m[5]) runs.push({ t: m[5], b: true });
      else runs.push({ t: m[6], i: true });
      last = re.lastIndex;
    }
    if (last < s.length) runs.push({ t: s.slice(last) });
    return runs;
  }
  /* splits een tabelregel op |, maar niet binnen een formule ($…$) */
  function cellen(line, metFormules) {
    if (!metFormules) return line.split("|");
    var uit = [], huidig = "", inFormule = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (c === "$") inFormule = !inFormule;
      if (c === "|" && !inFormule) { uit.push(huidig); huidig = ""; } else huidig += c;
    }
    uit.push(huidig);
    return uit;
  }
  function parseBlocks(text, metFormules) {
    var blocks = [];
    String(text || "").replace(/\r/g, "").split("\n").forEach(function (line) {
      var cs = cellen(line, metFormules);
      if (cs.length > 1) {
        var cells = cs.map(function (c) { return parseInline(c.trim(), metFormules); });
        var prev = blocks[blocks.length - 1];
        if (prev && prev.kind === "table") prev.rows.push(cells); else blocks.push({ kind: "table", rows: [cells] });
      } else if (line.trim()) blocks.push({ kind: "p", runs: parseInline(line, metFormules) });
    });
    return blocks;
  }
  /* Heeft een vak formules in LaTeX? Alleen als er tussen $…$ een LaTeX-opdracht staat (\frac, ^{…}). */
  function heeftFormules(bank) {
    var re = /\$[^$\n]*(\\[a-zA-Z]+|\^\{|_\{)[^$\n]*\$/;
    return bank.vragen.some(function (q) { return re.test(q.tekst) || re.test(q.cv); });
  }
  function formuleHtml(tex) {
    if (typeof window !== "undefined" && window.katex) {
      try { return window.katex.renderToString(tex, { throwOnError: false, strict: false, output: "htmlAndMathml" }); } catch (e) {}
    }
    return '<span class="et-formule">' + esc(tex) + "</span>";
  }
  function imgNames(text) {
    var out = [], re = /\{img:([^}]+)\}/g, m;
    while ((m = re.exec(String(text || "")))) out.push(m[1].trim());
    return out;
  }

  /* Een afbeelding hoort bij één examen: altijd Bron-ID + naam, nooit de naam alleen. */
  function imgPath(ex, naam) {
    return "data/afbeeldingen/" + encodeURIComponent(ex) + "/" + encodeURIComponent(naam);
  }
  function ctxKey(q) { return q.ctx ? q.ex + "|" + q.ctx : null; }
  function ctxOf(bank, q) { var k = ctxKey(q); return (k && bank.contexten[k]) || null; }

  function runsHtml(ex, runs) {
    return runs.map(function (r) {
      if (r.math) return formuleHtml(r.math);
      if (r.img) return '<img class="et-img" src="' + esc(imgPath(ex, r.img)) + '" alt="Afbeelding uit het examen" loading="lazy" decoding="async">';
      var t = esc(r.t);
      if (r.b) t = "<b>" + t + "</b>";
      if (r.i) t = "<i>" + t + "</i>";
      return t;
    }).join("");
  }
  function blocksHtml(ex, text, metFormules) {
    return parseBlocks(text, metFormules).map(function (b) {
      if (b.kind === "p") return "<p>" + runsHtml(ex, b.runs) + "</p>";
      return '<div class="et-tabel"><table>' + b.rows.map(function (r) {
        return "<tr>" + r.map(function (c) { return "<td>" + runsHtml(ex, c) + "</td>"; }).join("") + "</tr>";
      }).join("") + "</table></div>";
    }).join("");
  }

  /* ---------- bank voorbereiden ---------- */
  function prepare(bank) {
    /* Alleen vragen met een bron en een bruikbaar correctievoorschrift komen in de trainer.
       Digitale examens leveren hun antwoordregels en rubrics in q.f. */
    var voor = bank.vragen.length;
    bank.vragen = bank.vragen.filter(function (q) {
      var e = bank.examens[q.ex], cv = String(q.cv || "").trim();
      return !!(e && e.bron && (q.f || (cv && !/^\[(?:Concept-antwoord|Correctievoorschrift ontbreekt)\b/i.test(cv))));
    });
    bank.weggelaten = voor - bank.vragen.length;
    bank.formules = heeftFormules(bank);
    bank.byId = {};
    bank.vragen.forEach(function (q, i) { q._i = i; bank.byId[q.id] = q; });
    bank.groepVan = {};
    bank.groepen.forEach(function (g) { g.leerdoelen.forEach(function (l) { bank.groepVan[l] = g.id; }); bank.groepVan[g.id] = g.id; });
    bank.vragen.forEach(function (q) {
      q._groepen = [];
      q.ld.forEach(function (l) {
        var g = bank.groepVan[l] || (l.match(/^[A-Z0-9]+-[KV]\d+/) || [])[0];
        if (g && q._groepen.indexOf(g) < 0) q._groepen.push(g);
      });
      var ex = bank.examens[q.ex];
      q._jaar = ex ? ex.jaar : null;
      q._tijdvak = ex ? ex.tijdvak : null;
    });
    return bank;
  }

  function bronregel(bank, q) {
    var ex = bank.examens[q.ex];
    return "Bron: " + (ex ? ex.bron : q.ex) + ", vraag " + q.nr + " – © Staat der Nederlanden, via Examenblad.nl";
  }

  /* ---------- filteren ----------
     keuze = { leerdoelen: Set, groepen: Set, soort, vorm, medium, niv, punten: Set, jaarVan, jaarTot, tijdvak: Set }
     een lege set = alles */
  function puntenKlasse(p) { return p >= 4 ? "4" : String(p); }
  function past(q, k) {
    var heeftLd = k.leerdoelen && k.leerdoelen.size, heeftGr = k.groepen && k.groepen.size;
    if (heeftLd || heeftGr) {
      var ok = q.ld.some(function (l) { return heeftLd && k.leerdoelen.has(l); }) ||
               q._groepen.some(function (g) { return heeftGr && k.groepen.has(g); });
      if (!ok) return false;
    }
    if (k.soort && k.soort.size && !k.soort.has(q.soort)) return false;
    if (k.vorm && k.vorm.size && !k.vorm.has(q.vorm)) return false;
    if (k.medium && k.medium.size && !k.medium.has(q.medium)) return false;
    if (k.niv && k.niv.size && !k.niv.has(q.niv)) return false;
    if (k.punten && k.punten.size && !k.punten.has(puntenKlasse(q.p))) return false;
    if (k.jaarVan && q._jaar < k.jaarVan) return false;
    if (k.jaarTot && q._jaar > k.jaarTot) return false;
    if (k.tijdvak && k.tijdvak.size && !k.tijdvak.has(q._tijdvak)) return false;
    return true;
  }
  function kandidaten(bank, k) { return bank.vragen.filter(function (q) { return past(q, k); }); }

  /* ---------- kiezen en ordenen ----------
     willekeurig kiezen, nooit twee vragen uit dezelfde variantgroep;
     daarna de vragen van één bron (zelfde examen + context) bij elkaar, in de oorspronkelijke volgorde. */
  function schud(a, rnd) {
    a = a.slice(); rnd = rnd || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function kies(lijst, n, rnd) {
    var gekozen = [], vg = {};
    schud(lijst, rnd).some(function (q) {
      if (q.vg && vg[q.vg]) return false;
      gekozen.push(q); if (q.vg) vg[q.vg] = true;
      return gekozen.length >= n;
    });
    return orden(gekozen);
  }
  function orden(vragen) {
    var plek = {}, volg = 0;
    vragen.forEach(function (q) { var k = ctxKey(q) || q.id; if (!(k in plek)) plek[k] = volg++; });
    return vragen.slice().sort(function (a, b) {
      var ka = plek[ctxKey(a) || a.id], kb = plek[ctxKey(b) || b.id];
      return ka !== kb ? ka - kb : a._i - b._i;
    });
  }
  /* Examens die je als geheel kunt maken: geen verzameling losse vragen, met bron, en bij een vak met
     een niveau in de naam (bijv. nask1-kb) alleen de examens van dat niveau (een GT-examen in het KB-bestand
     bevat alleen de gezamenlijke vragen en is dus geen heel examen). */
  function heleExamens(bank, vakId) {
    var ids = Object.keys(bank.examens).filter(function (id) {
      var e = bank.examens[id];
      return !e.soort && e.bron && e.vragen && e.vragen.length &&
        e.vragen.every(function (vraag) { return !!bank.byId[vraag]; });
    });
    var niveau = String(vakId || "").split("-").pop().toUpperCase();
    var eigen = ids.filter(function (id) { return id.split("-")[1] === niveau; });
    return eigen.length ? eigen : ids;
  }
  function examenVragen(bank, ex) {
    var e = bank.examens[ex];
    return e ? e.vragen.map(function (id) { return bank.byId[id]; }).filter(Boolean) : [];
  }

  /* ---------- nakijken volgens het correctievoorschrift ---------- */
  /* Goede letters bij meerkeuze, met de latere aanvullingen: "D en/of B", "ook goed rekenen: B",
     "naast antwoord C ook antwoord D", "C vervangen door: A". Geeft bijv. "D" of "DB"; "" = geen letter gevonden. */
  function goedeLetters(cv) {
    var t = String(cv || "").replace(/\*/g, "").replace(/\s+/g, " ").trim(), m, uit;
    if ((m = t.match(/^Zowel antwoord ([A-H]) als antwoord ([A-H]) goed/))) return m[1] + m[2];
    if (!(m = t.match(/^([A-H])\b/))) return "";
    uit = m[1];
    if ((m = t.match(/^[A-H] (?:en\/of|of|\/) ([A-H])(?= \d| ?$)/))) uit += m[1];
    if ((m = t.match(/antwoord ([A-H]) onjuist\. ?\1 vervangen door: ([A-H])\b/)) && uit === m[1]) return m[2];
    [/ook goed rekenen: ([A-H])\b/, /naast (?:het gegeven )?(?:antwoord|alternatief) [A-H] (?:moet )?ook (?:voor )?(?:antwoord|alternatief) ([A-H])\b/i,
      /antwoord ([A-H]) (?:moet |mag )?ook (?:worden )?goed ?gerekend/, /ook antwoord ([A-H]) moet worden goed ?gerekend/].forEach(function (re) {
      var x = t.match(re); if (x && uit.indexOf(x[1]) < 0) uit += x[1];
    });
    return uit;
  }
  /* Krijgt iedereen alle punten, ook zonder antwoord? Alleen als het cv dat voor de hele vraag zegt
     ("bij vraag 9 moeten altijd 3 scorepunten worden toegekend"), niet bij één deelscore. */
  function altijdPunten(q) {
    var t = String(q.cv || "").replace(/\*/g, "").replace(/\s+/g, " ");
    var m = t.match(/bij (?:deze vraag|vraag (\d+)),? (?:moet(?:en)? )?altijd (\d+|een|één|twee|drie|vier|alle) (?:score)?punt(?:en)? (?:worden )?(?:toegekend|toekennen)([^.]*\.)( moet vervangen worden)?/i);
    /* oudere formulering: "voor vraag 5 moet aan alle kandidaten, ongeacht het antwoord, de maximumscore …" */
    if (/voor (?:deze vraag|vraag \d+) moet aan alle kandidaten, ongeacht het gegeven antwoord, de maximumscore/i.test(t)) return true;
    if (!m || m[4] || !/ongeacht/.test(m[3]) || (m[1] && +m[1] !== parseInt(q.nr, 10))) return false;
    if (m[2].toLowerCase() === "alle") return true;
    var n = { een: 1, "één": 1, twee: 2, drie: 3, vier: 4 }[m[2].toLowerCase()] || +m[2];
    return n === q.p;
  }

  var api = { esc: esc, parseInline: parseInline, parseBlocks: parseBlocks, heeftFormules: heeftFormules, formuleHtml: formuleHtml, imgNames: imgNames, imgPath: imgPath,
    ctxKey: ctxKey, ctxOf: ctxOf, runsHtml: runsHtml, blocksHtml: blocksHtml, prepare: prepare, bronregel: bronregel,
    past: past, kandidaten: kandidaten, kies: kies, orden: orden, schud: schud, examenVragen: examenVragen, heleExamens: heleExamens,
    puntenKlasse: puntenKlasse,
    goedeLetters: goedeLetters, altijdPunten: altijdPunten };
  if (typeof module === "object" && module.exports) module.exports = api; else root.ETKern = api;
})(typeof window !== "undefined" ? window : this);
