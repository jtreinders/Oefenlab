/* De koershoekmeter en de geodriehoek van Oefenlab als svg-tekst, voor de animaties onder de hulpknoppen (wens JT, 27 december 2026; issue #2276).
     WisMeet.geodriehoek({ x, y, rot, m, o })          0 van de liniaal op (x, y); rot = draaiing in graden met de klok mee; bij 0 wijst de punt omlaag
     WisMeet.koershoekmeter({ x, y, rot, a, m, o })     midden op (x, y); rot = koers van de noordpijl, a = stand van de rode lijn (zoals in het lab)
   m = schaal, o = zichtbaarheid. De koershoekmeter is het echte instrument uit koershoekmeter-instrument.js (laad dat bestand ervoor).
   De geodriehoek heeft dezelfde maten en getallen als buildScale in geodriehoek.html. Verandert het instrument daar, pas het dan hier ook aan.
   De schaalcijfers zijn klein, net als in het echt: zet de uitkomst altijd groot ernaast. Daarom staat hun maat in style. */
(function () {
  if (globalThis.WisMeet) return;
  const H = 250, CM = H / 8, G = Math.PI / 180, INKT = '#17324a', BLAUW = '#1565a8', f = x => (Math.abs(x) < .005 ? 0 : +x).toFixed(1);
  const pt = (a, r) => [r * Math.cos(a * G), r * Math.sin(a * G)], lijn = (p, q) => `M${p.map(f).join(' ')}L${q.map(f).join(' ')}`;
  const wissel = ({ x = 0, y = 0, rot = 0, m = 1, o = 1 }, inhoud) => o < .01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${m})"${o < .995 ? ` opacity="${o.toFixed(2)}"` : ''}>${inhoud}</g>`;
  const cijfer = (r, a, maat, kleur, t) => { const [x, y] = pt(a, r); return `<text transform="translate(${f(x)} ${f(y)}) rotate(${a - 90})" y="3.4" text-anchor="middle" style="font-size:${maat}px" font-weight="700" fill="${kleur}">${t}</text>`; };
  let geo = '', koers = '';
  function maakGeo() {
    let cm = '', stralen = 'M0 30V124M0 178V' + (H - 3), boog = '', uit = `<polygon points="${-H},0 ${H},0 0,${H}" fill="#8fa3b3" fill-opacity=".25" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`;
    for (let i = -70; i <= 70; i++) cm += `M${f(i * CM / 10)} 0V${i % 10 === 0 ? 11 : i % 5 === 0 ? 8 : 5}`;
    for (let a = 10; a <= 170; a += 10) { const rand = H / (Math.abs(Math.cos(a * G)) + Math.sin(a * G)) - 4; if (a !== 90 && rand >= 186) stralen += lijn(pt(a, 178), pt(a, rand)); }
    for (let a = 5; a <= 175; a++) boog += lijn(pt(a, 131), pt(a, 131 + (a % 10 === 0 ? 11 : a % 5 === 0 ? 8 : 5)));
    const [s, e] = [pt(8.5, 166), pt(171.5, 166)];
    uit += `<path d="M${s.map(f).join(' ')}A166 166 0 0 1 ${e.map(f).join(' ')}" fill="none" stroke="#ffe84a" stroke-width="15"/><path d="${cm}" stroke="${INKT}" stroke-width=".8" fill="none"/><path d="${stralen}${lijn(pt(45, 30), pt(45, 126))}${lijn(pt(135, 30), pt(135, 126))}" stroke="${BLAUW}" stroke-width="1" fill="none"/><path d="${boog}" stroke="${BLAUW}" stroke-width=".8" fill="none"/>`;
    for (let n = -7; n <= 7; n++) uit += `<text x="${f(n * CM)}" y="19.5" text-anchor="middle" style="font-size:9px" fill="${INKT}">${Math.abs(n)}</text>`;
    for (let a = 10; a <= 170; a += 10) uit += cijfer(151, a, 9.5, BLAUW, a) + cijfer(166, a, 9, INKT, 180 - a);
    return uit + '<circle r="4" fill="#d1124e"/>';
  }
  function maakKoers() {
    if (!globalThis.OefenlabKoershoekmeter || !document.createElementNS) return '';   // zonder browser (controle.mjs) of zonder het instrument
    const bak = document.createElementNS('http://www.w3.org/2000/svg', 'g'), m = globalThis.OefenlabKoershoekmeter.maak(bak);
    m.arm.setAttribute('transform', 'rotate(12345)');
    return bak.innerHTML.replace(/ class="[^"]*"/g, '').replace(/font-size="([\d.]+)"/g, 'style="font-size:$1px"');
  }
  globalThis.WisMeet = {
    H, CM,
    geodriehoek: o => wissel(o, geo = geo || maakGeo()),
    koershoekmeter: o => wissel(o, (koers = koers || maakKoers()).replace('12345', f(o.a || 0)))
  };
})();
