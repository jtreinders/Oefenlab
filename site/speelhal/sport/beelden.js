/* Speelhal — losse spelerbeelden voor de sportkasten (Modern). Opt-in per kast; de motor (motor.js) verandert niet.
   Een set: { frames: { personage: { frame: { png, voet: [x, y], balhand: [x, y] } } } } met cellen van 160 × 160,
   pixels vanaf linksboven, personages naar rechts gericht. Positie, sprong, bal, camera en regels komen uit het spel:
   dit tekent alleen het beeld op de spelpositie en geeft het handanker terug.
   Gebruik: const B = SportBeelden.laad(set, 'map/');  B.ok wordt true als ALLES geladen is (anders oude figuren). */
(function () {
  'use strict';
  function laad(set, basis) {
    const st = { ok: false, fout: false, set, img: {}, n: 0, nodig: 0 };
    if (!set || !set.frames) return st;
    for (const pers in set.frames) for (const f in set.frames[pers]) {
      st.nodig++;
      const im = new Image();
      im.onload = () => { st.n++; if (st.n === st.nodig && !st.fout) st.ok = true; };
      im.onerror = () => { st.fout = true; st.ok = false; };
      im.src = basis + set.frames[pers][f].png; st.img[pers + '/' + f] = im;
    }
    /* Teken personage `pers` in pose `frame` op de spelpositie van p. r = 1 (naar rechts) of -1 (gespiegeld rond de voet).
       u = de eenheid van de getekende figuren (motor: 2,1 × schaal × zoom); hoogte = figuurhoogte in u (standaard 29).
       Geeft { x, y, top, hand, grond, u } terug, of null als het beeld (nog) niet kan. */
    st.teken = (g, cam, p, pers, frame, r, o) => {
      o = o || {};
      const a = set.frames[pers] && set.frames[pers][frame], im = st.img[pers + '/' + frame];
      if (!a || !im || !im.complete || !im.naturalWidth) return null;
      const grond = cam.punt(p.x, p.z, 0), q = cam.punt(p.x, p.z, p.h || 0), u = 2.1 * q.s * (cam.zoom || 1);
      const sch = (o.hoogte || 29) * u / (o.figuur || 101);
      g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(grond.x, grond.y, 6.5 * u, 2.2 * u, 0, 0, 7); g.fill();
      if (o.rand) { g.strokeStyle = o.rand; g.lineWidth = Math.max(1.5, u * 0.6); g.beginPath(); g.ellipse(grond.x, grond.y, 8.5 * u, 3 * u, 0, 0, 7); g.stroke(); }
      const [vx, vy] = a.voet, [hx, hy] = a.balhand;
      g.save(); g.imageSmoothingEnabled = false; g.translate(Math.round(q.x), Math.round(q.y)); g.scale(r * sch, sch);
      g.drawImage(im, -vx, -vy); g.restore();
      return { x: q.x, y: q.y, top: q.y - (vy - 35) * sch, hand: { x: q.x + r * (hx - vx) * sch, y: q.y + (hy - vy) * sch }, grond: grond.y, u };
    };
    return st;
  }
  /* Kijkrichting zoals de getekende figuren van de motor: bewegen, anders de kijkrichting. 1 = rechts, -1 = links. */
  function richting(p, cam) {
    const zij = cam.zij ? -(p.vz || 0) : (p.vx || 0);
    return (zij < -0.3 || (Math.abs(zij) <= 0.3 && (cam.zij ? -(p.kijkZ || 0) : (p.kijkX || 0)) < 0)) ? -1 : 1;
  }
  /* Bal in de hand tekenen (alleen beeld). stuit: 0..1 tussen hand (1) en vloer (0), voor dribbelen. */
  function balInHand(g, S, cam, info, stuit) {
    const r = 3.6 * (info.u / 2.1);
    let y = info.hand.y; if (stuit != null) y = info.hand.y + (info.grond - r - info.hand.y) * (1 - stuit);
    const x = info.hand.x, s = r / 3.6 / (cam.zoom || 1);
    S.tekenBal(g, { x: 0, z: 0, h: 1 }, { zoom: cam.zoom, punt: (xx, zz, hh) => hh ? { x, y, s } : { x, y: info.grond, s } }, false);
  }
  /* Frame uit een lijst: doorlopend (cyclisch) of eenmalig (blijft op het laatste beeld staan). */
  function frame(lijst, t, ms, eenmalig) { const k = Math.floor(t * 1000 / ms); return lijst[eenmalig ? Math.min(lijst.length - 1, k) : ((k % lijst.length) + lijst.length) % lijst.length]; }
  window.SportBeelden = { laad, richting, balInHand, frame };
})();
