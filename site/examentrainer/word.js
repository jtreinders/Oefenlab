/* Examentrainer – oefentoets als Word-bestand, gemaakt in de browser (zonder server).
   Opbouw: voorblad, de vragen met contexten en afbeeldingen, daarna op een nieuwe pagina alle correctievoorschriften.
   Bij elke vraag en elk correctievoorschrift staat de bronvermelding.
   Gebruikt docx 9.5.1 uit lib/ (lokaal, MIT-licentie); die wordt pas geladen als iemand op Word klikt.
   Het opbouwen van de runs en tabellen komt uit exportWord in de toetsgenerator van de Toetsenbank. */
(function () {
  "use strict";
  var K = window.ETKern;
  var laden = null;
  function laadDocx() {
    if (window.docx) return Promise.resolve(window.docx);
    if (!laden) laden = new Promise(function (ok, fout) {
      var s = document.createElement("script");
      s.src = "lib/docx.iife.js?v=bb2908d72f";
      s.onload = function () { ok(window.docx); };
      s.onerror = function () { laden = null; fout(new Error("docx")); };
      document.head.appendChild(s);
    });
    return laden;
  }

  /* KaTeX is nodig om formules om te zetten; normaal heeft de trainer het al geladen */
  var katexLaden = null;
  function laadKatex() {
    if (window.katex) return Promise.resolve();
    if (!katexLaden) katexLaden = new Promise(function (ok) {
      var s = document.createElement("script");
      s.src = "lib/katex/katex.min.js?v=e8d8855059";
      s.onload = function () { ok(); };
      s.onerror = function () { katexLaden = null; ok(); };
      document.head.appendChild(s);
    });
    return katexLaden;
  }

  /* afbeelding ophalen: bytes en afmetingen (op ca. 150 dpi gemaakt → × 0,64 voor de examengrootte).
     Word kent geen WebP: zo'n afbeelding wordt in de browser omgezet naar PNG. */
  function naarPng(blob) {
    return createImageBitmap(blob).then(function (bmp) {
      var c = document.createElement("canvas"); c.width = bmp.width; c.height = bmp.height;
      var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0);
      return new Promise(function (ok) { c.toBlob(ok, "image/png"); }).then(function (png) {
        return png.arrayBuffer().then(function (buf) { return { data: new Uint8Array(buf), type: "png", w: bmp.width * 0.64, h: bmp.height * 0.64 }; });
      });
    });
  }
  function haalAfbeelding(pad) {
    return fetch(pad).then(function (r) { if (!r.ok) throw new Error(pad); return r.blob(); }).then(function (blob) {
      if (/\.webp$/i.test(pad)) return naarPng(blob);
      return blob.arrayBuffer().then(function (buf) {
        var data = new Uint8Array(buf), type = /\.png$/i.test(pad) ? "png" : /\.jpe?g$/i.test(pad) ? "jpg" : /\.gif$/i.test(pad) ? "gif" : null;
        var w = 300, h = 200;
        if (type === "png" && data.length > 24) {
          w = ((data[16] << 24) | (data[17] << 16) | (data[18] << 8) | data[19]) >>> 0;
          h = ((data[20] << 24) | (data[21] << 16) | (data[22] << 8) | data[23]) >>> 0;
        }
        return { data: data, type: type, w: w * 0.64, h: h * 0.64 };
      });
    });
  }


  /* ---------- formules naar Word-vergelijkingen (OMML) ----------
     KaTeX maakt van de LaTeX eerst MathML; die zetten we hier om naar Office Math (OMML),
     zodat Word een echte, bewerkbare vergelijking toont. */
  var NS_M = "http://schemas.openxmlformats.org/officeDocument/2006/math";
  var NS_W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  var GROOT = { "\u222B": 1, "\u222C": 1, "\u222E": 1, "\u2211": 1, "\u220F": 1 };
  function x(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function mr(t, rechtop) {
    if (!t) return "";
    return "<m:r>" + (rechtop ? '<m:rPr><m:sty m:val="p"/></m:rPr>' : "") +
      '<w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr><m:t xml:space="preserve">' + x(t) + "</m:t></m:r>";
  }
  function kids(el) { return Array.prototype.filter.call(el.childNodes, function (n) { return n.nodeType === 1; }); }
  function alle(el) { return reeks(kids(el)); }
  /* Een integraal of som krijgt de uitdrukking erachter als inhoud (m:e), anders toont Word een leeg vakje.
     Integraal: tot en met "d" + variabele. Som: tot het volgende +, − of =. Altijd hoogstens tot een =, < of >. */
  var RELATIE = /^[=<>\u2264\u2265\u2248\u2260]$/;
  function narySoort(el) {
    if (!el) return null;
    var basis = el.localName === "mo" ? el : (/^(msub|msup|msubsup|munder|mover|munderover)$/.test(el.localName) ? kids(el)[0] : null);
    if (!basis || basis.localName !== "mo") return null;
    var t = tekstVan(basis).trim();
    return GROOT[t] ? t : null;
  }
  function reeks(lijst) {
    var uit = "";
    for (var i = 0; i < lijst.length; i++) {
      var soort = narySoort(lijst[i]);
      if (!soort) { uit += omml(lijst[i]); continue; }
      var inhoud = [], j = i + 1, integraal = soort !== "\u2211" && soort !== "\u220F";
      for (; j < lijst.length; j++) {
        var c = lijst[j], t = tekstVan(c).trim();
        if (c.localName === "mo" && RELATIE.test(t)) break;
        if (!integraal && inhoud.length && c.localName === "mo" && /^[+\u2212-]$/.test(t)) break;
        inhoud.push(c);
        if (integraal && c.localName === "mi" && t === "d" && lijst[j + 1]) { inhoud.push(lijst[j + 1]); j += 2; break; }
      }
      uit += nary(lijst[i], reeks(inhoud));
      i = j - 1;
    }
    return uit;
  }
  function tekstVan(el) { return (el.textContent || "").replace(/\u2061/g, ""); }
  function omml(el) {
    var tag = el.localName, k = kids(el);
    switch (tag) {
      case "math": case "mrow": case "mstyle": case "mpadded": case "menclose": case "mphantom": return alle(el);
      case "semantics": return k.length ? omml(k[0]) : "";
      case "annotation": case "annotation-xml": return "";
      case "mi": { var t = tekstVan(el); return mr(t, t.length > 1 || el.getAttribute("mathvariant") === "normal"); }
      case "mn": return mr(tekstVan(el), true);
      case "mo": return mr(tekstVan(el), true);
      case "mtext": return mr(tekstVan(el).replace(/\u00a0/g, " "), true);
      case "ms": return mr('"' + tekstVan(el) + '"', true);
      case "mspace": { var w = parseFloat(el.getAttribute("width") || "0"); return w > 0.15 ? mr(" ", true) : ""; }
      case "mfrac": {
        var geenStreep = el.getAttribute("linethickness") === "0px" || el.getAttribute("linethickness") === "0";
        return "<m:f>" + (geenStreep ? '<m:fPr><m:type m:val="noBar"/></m:fPr>' : "") +
          "<m:num>" + omml(k[0]) + "</m:num><m:den>" + omml(k[1]) + "</m:den></m:f>";
      }
      case "msup": return "<m:sSup><m:e>" + omml(k[0]) + "</m:e><m:sup>" + omml(k[1]) + "</m:sup></m:sSup>";
      case "msub": return "<m:sSub><m:e>" + omml(k[0]) + "</m:e><m:sub>" + omml(k[1]) + "</m:sub></m:sSub>";
      case "msubsup": return (
        "<m:sSubSup><m:e>" + omml(k[0]) + "</m:e><m:sub>" + omml(k[1]) + "</m:sub><m:sup>" + omml(k[2]) + "</m:sup></m:sSubSup>");
      case "msqrt": return '<m:rad><m:radPr><m:degHide m:val="1"/></m:radPr><m:deg/><m:e>' + alle(el) + "</m:e></m:rad>";
      case "mroot": return "<m:rad><m:deg>" + omml(k[1]) + "</m:deg><m:e>" + omml(k[0]) + "</m:e></m:rad>";
      case "munderover": return (
        "<m:limUpp><m:e><m:limLow><m:e>" + omml(k[0]) + "</m:e><m:lim>" + omml(k[1]) + "</m:lim></m:limLow></m:e><m:lim>" + omml(k[2]) + "</m:lim></m:limUpp>");
      case "munder": return "<m:limLow><m:e>" + omml(k[0]) + "</m:e><m:lim>" + omml(k[1]) + "</m:lim></m:limLow>";
      case "mover": {
        var boven = tekstVan(k[1]);
        if (/^[\u2192\u20D7\u27F6]$/.test(boven)) return '<m:acc><m:accPr><m:chr m:val="\u20D7"/></m:accPr><m:e>' + omml(k[0]) + "</m:e></m:acc>";
        if (/^[\u00AF\u203E\u0305_]$/.test(boven)) return '<m:bar><m:barPr><m:pos m:val="top"/></m:barPr><m:e>' + omml(k[0]) + "</m:e></m:bar>";
        if (/^[\^\u02C6\u0302~\u02DC\u0303\u02D9\u0307]$/.test(boven)) return '<m:acc><m:accPr><m:chr m:val="' + x(boven) + '"/></m:accPr><m:e>' + omml(k[0]) + "</m:e></m:acc>";
        return "<m:limUpp><m:e>" + omml(k[0]) + "</m:e><m:lim>" + omml(k[1]) + "</m:lim></m:limUpp>";
      }
      case "mtable": return "<m:m>" + k.map(function (rij) {
        return "<m:mr>" + kids(rij).map(function (cel) { return "<m:e>" + alle(cel) + "</m:e>"; }).join("") + "</m:mr>";
      }).join("") + "</m:m>";
      case "mtr": case "mtd": return alle(el);
      default: return alle(el);
    }
  }
  function groot(el) { return el && el.localName === "mo" && GROOT[tekstVan(el).trim()]; }
  function nary(el, inhoud) {
    var k = el.localName === "mo" ? [el] : kids(el), op = k[0], onder = null, boven = null;
    if (el.localName === "msub" || el.localName === "munder") onder = k[1];
    if (el.localName === "msup" || el.localName === "mover") boven = k[1];
    if (el.localName === "msubsup" || el.localName === "munderover") { onder = k[1]; boven = k[2]; }
    return '<m:nary><m:naryPr><m:chr m:val="' + x(tekstVan(op).trim()) + '"/><m:limLoc m:val="' + (el.localName.indexOf("under") >= 0 ? "undOvr" : "subSup") + '"/>' +
      (onder ? "" : '<m:subHide m:val="1"/>') + (boven ? "" : '<m:supHide m:val="1"/>') + "</m:naryPr>" +
      "<m:sub>" + (onder ? omml(onder) : "") + "</m:sub><m:sup>" + (boven ? omml(boven) : "") + "</m:sup><m:e>" + (inhoud || "") + "</m:e></m:nary>";
  }
  function texNaarOmml(tex) {
    var mathml = window.katex.renderToString(tex, { throwOnError: false, strict: false, output: "mathml" });
    var doc = new DOMParser().parseFromString(mathml, "text/html");
    var math = doc.querySelector("math");
    return '<m:oMath xmlns:m="' + NS_M + '" xmlns:w="' + NS_W + '">' + (math ? omml(math) : mr(tex, true)) + "</m:oMath>";
  }
  function formuleWord(D, tex) {
    try {
      if (window.katex) { var c = D.ImportedXmlComponent.fromXmlString(texNaarOmml(tex)); return (c.root && c.root[0]) || c; }
    } catch (e) {}
    return new D.TextRun({ text: tex, font: "Cambria Math", size: 22 });
  }
  window.ETFormule = { texNaarOmml: texNaarOmml };

  function maak(bank, vak, vragen, minuten) {
    var cache = {};
    var paden = {};
    vragen.forEach(function (q) {
      var c = K.ctxOf(bank, q);
      [q.tekst, q.cv, c ? c.tekst : ""].forEach(function (t) {
        K.imgNames(t).forEach(function (n) { paden[q.ex + "|" + n] = K.imgPath(q.ex, n); });
      });
    });
    return laadDocx().then(function () { return bank.formules ? laadKatex() : null; }).then(function () {
      return Promise.all(Object.keys(paden).map(function (k) {
        return haalAfbeelding(paden[k]).then(function (im) { cache[k] = im; }, function () { cache[k] = null; });
      }));
    }).then(function () { return bouw(window.docx, bank, vak, vragen, minuten, cache); });
  }

  function bouw(D, bank, vak, vragen, minuten, cache) {
    var FONT = "Arial", PAGEW = 600;
    var run = function (t, x) { var o = { text: t, font: FONT, size: 22 }; for (var k in x || {}) o[k] = x[k]; return new D.TextRun(o); };
    var imgRun = function (ex, naam, maxW) {
      var im = cache[ex + "|" + naam];
      if (!im || !im.type) return run("[afbeelding ontbreekt]", { italics: true, color: "8A5A00" });
      var w = im.w, h = im.h; if (w > maxW) { h = h * maxW / w; w = maxW; }
      return new D.ImageRun({ type: im.type, data: im.data, transformation: { width: Math.round(w), height: Math.round(h) } });
    };
    var runsOf = function (ex, runs, maxW) {
      return runs.map(function (x) {
        if (x.math) return formuleWord(D, x.math);
        return x.img ? imgRun(ex, x.img, maxW) : run(x.t, { bold: !!x.b, italics: !!x.i });
      });
    };
    var blokken = function (ex, text, indent) {
      indent = indent || 0;
      return K.parseBlocks(text, bank.formules).map(function (b) {
        if (b.kind === "p") return new D.Paragraph({ children: runsOf(ex, b.runs, PAGEW - indent), spacing: { after: 60 }, indent: { left: indent * 15 } });
        var ncol = Math.max.apply(null, b.rows.map(function (r) { return r.length; }));
        /* vaste breedtes (in twips), anders klapt de tabel in sommige programma's in elkaar.
           Is de laatste kolom kort (zoals de punten in een correctievoorschrift), dan krijgt die een smalle kolom. */
        var totaal = Math.round((PAGEW - indent) * 15);
        var lengte = function (runs) { return runs.reduce(function (n, r) { return n + (r.t ? r.t.length : r.math ? r.math.length : 8); }, 0); };
        var kortLaatst = ncol > 1 && b.rows.every(function (r) { return lengte(r[ncol - 1] || []) <= 6; });
        var breedtes = Array.apply(null, { length: ncol }).map(function () { return Math.floor(totaal / ncol); });
        if (kortLaatst) {
          breedtes = breedtes.map(function () { return Math.floor((totaal - 900) / (ncol - 1)); });
          breedtes[ncol - 1] = 900;
        }
        return new D.Table({
          width: { size: totaal, type: D.WidthType.DXA },
          columnWidths: breedtes,
          rows: b.rows.map(function (cells) {
            return new D.TableRow({ children: breedtes.map(function (bw, i) {
              return new D.TableCell({ children: [new D.Paragraph({ children: runsOf(ex, cells[i] || [], bw / 15 - 12) })],
                width: { size: bw, type: D.WidthType.DXA },
                margins: { top: 40, bottom: 40, left: 80, right: 80 } });
            }) });
          }),
          indent: { size: indent * 15, type: D.WidthType.DXA }
        });
      });
    };
    var H = function (t, groot) {
      return new D.Paragraph({ heading: groot ? D.HeadingLevel.HEADING_1 : D.HeadingLevel.HEADING_2,
        children: [new D.TextRun({ text: t, font: FONT, bold: true, size: groot ? 32 : 24 })], spacing: { before: 200, after: 120 } });
    };
    var P = function (t, x) { return new D.Paragraph({ children: [run(t, x)], spacing: { after: 60 } }); };
    var bronP = function (q) { return new D.Paragraph({ children: [run(K.bronregel(bank, q), { size: 16, color: "55647E" })], spacing: { after: 120 }, indent: { left: 450 } }); };
    var totaal = vragen.reduce(function (a, q) { return a + q.p; }, 0);

    var deel1 = [H("Oefentoets " + vak.naam + " " + vak.niveau, true),
      P("Aantal vragen: " + vragen.length + "    Totaal aantal punten: " + totaal + (minuten ? "    Tijd: " + minuten + " minuten" : "")),
      P("Schrijf je antwoorden op. Kijk daarna zelf na met de correctievoorschriften achteraan."),
      P("Vragen: Centraal Examen © Staat der Nederlanden, via Examenblad.nl. Ongewijzigd overgenomen.", { italics: true, size: 18, color: "55647E" })];
    var laatste = null;
    vragen.forEach(function (q, i) {
      var ck = K.ctxKey(q);
      if (ck && ck !== laatste) {
        var c = bank.contexten[ck] || {};
        deel1.push(H(c.titel || "Bron"));
        Array.prototype.push.apply(deel1, blokken(q.ex, c.tekst));
      }
      laatste = ck;
      deel1.push(new D.Paragraph({ children: [run(q.p + "p   ", { size: 18, color: "55647E" }), run(String(i + 1), { bold: true, size: 24 })],
        spacing: { before: 200, after: 60 }, keepNext: true }));
      Array.prototype.push.apply(deel1, blokken(q.ex, q.tekst, 30));
      deel1.push(bronP(q));
    });
    deel1.push(new D.Paragraph({ children: [run("Einde van de oefentoets", { bold: true })], alignment: D.AlignmentType.CENTER, spacing: { before: 300 } }));

    var deel2 = [H("Correctievoorschriften", true)];
    vragen.forEach(function (q, i) {
      deel2.push(new D.Paragraph({ children: [run("Vraag " + (i + 1), { bold: true }), run("   maximaal " + q.p + (q.p === 1 ? " punt" : " punten"), { size: 18, color: "55647E" })],
        spacing: { before: 160, after: 40 }, keepNext: true }));
      Array.prototype.push.apply(deel2, blokken(q.ex, q.cv, 30));
      deel2.push(bronP(q));
    });

    var props = { page: { margin: { top: 1000, bottom: 1000, left: 1100, right: 1100 } } };
    var doc = new D.Document({ creator: "Examentrainer – jtreinders.nl", title: "Oefentoets " + vak.naam,
      styles: { default: { document: { run: { font: FONT, size: 22 } } } },
      sections: [{ properties: props, children: deel1 }, { properties: props, children: deel2 }] });
    return D.Packer.toBlob(doc).then(function (blob) {
      window.__laatsteWord = blob;   // voor de browsertest
      var naam = "Oefentoets " + vak.naam + ".docx";
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = naam;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
      return naam;
    });
  }

  window.ETWord = { maak: maak };
})();
