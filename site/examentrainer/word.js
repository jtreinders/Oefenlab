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
      s.src = "lib/docx.iife.js";
      s.onload = function () { ok(window.docx); };
      s.onerror = function () { laden = null; fout(new Error("docx")); };
      document.head.appendChild(s);
    });
    return laden;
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

  function maak(bank, vak, vragen, minuten) {
    var cache = {};
    var paden = {};
    vragen.forEach(function (q) {
      var c = K.ctxOf(bank, q);
      [q.tekst, q.cv, c ? c.tekst : ""].forEach(function (t) {
        K.imgNames(t).forEach(function (n) { paden[q.ex + "|" + n] = K.imgPath(q.ex, n); });
      });
    });
    return laadDocx().then(function () {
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
      return runs.map(function (x) { return x.img ? imgRun(ex, x.img, maxW) : run(x.t, { bold: !!x.b, italics: !!x.i }); });
    };
    var blokken = function (ex, text, indent) {
      indent = indent || 0;
      return K.parseBlocks(text).map(function (b) {
        if (b.kind === "p") return new D.Paragraph({ children: runsOf(ex, b.runs, PAGEW - indent), spacing: { after: 60 }, indent: { left: indent * 15 } });
        var ncol = Math.max.apply(null, b.rows.map(function (r) { return r.length; }));
        return new D.Table({
          rows: b.rows.map(function (cells) {
            return new D.TableRow({ children: Array.apply(null, { length: ncol }).map(function (_, i) {
              return new D.TableCell({ children: [new D.Paragraph({ children: runsOf(ex, cells[i] || [], (PAGEW - indent) / ncol - 10) })],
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
