const begin = {X: 0, Y: 0, Z: 5};
const grenzen = {X: [0, 100], Y: [0, 70], Z: [-5, 15]};
export const voorbeeld = `G90
G00 X15 Y15
G01 Z-2 F100
G01 X65
G03 X80 Y30 I0 J15
G01 Y50
G91
G01 X-45
G90
G00 Z5`;

function blok(tekst) {
  const woorden = tekst.replace(/;.*$/, '').trim().toUpperCase();
  if (!woorden) return null;
  const tokens = [...woorden.matchAll(/([GXYZIJF])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))/g)];
  if (woorden.replace(/([GXYZIJF])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))/g, '').trim()) {
    throw new Error('Gebruik woorden zoals G01, X20 en F100.');
  }
  const waarden = Object.fromEntries(tokens.map(([, letter, waarde]) => [letter, Number(waarde)]));
  if (Object.keys(waarden).length !== tokens.length || Object.values(waarden).some(n => !Number.isFinite(n))) {
    throw new Error('Geef elke letter één eindige waarde per regel.');
  }
  return waarden;
}

function baan(van, naar, w, code) {
  if (code < 2) {
    if ('I' in w || 'J' in w) throw new Error('I en J horen alleen bij bogen.');
    return (t) => Object.fromEntries(Object.keys(begin).map(as => [as, van[as] + (naar[as] - van[as]) * t]));
  }
  const i = w.I ?? 0, j = w.J ?? 0;
  const straal = Math.hypot(i, j);
  const x = van.X + i, y = van.Y + j;
  if (straal === 0 || Math.abs(Math.hypot(naar.X - x, naar.Y - y) - straal) > 0.02 || naar.Z !== van.Z) {
    throw new Error('Een XY-boog vraagt gelijke begin- en eindstraal, I/J ten opzichte van het begin en een vaste Z.');
  }
  const start = Math.atan2(-j, -i);
  const eind = Math.atan2(naar.Y - y, naar.X - x);
  const richting = code === 2 ? -1 : 1;
  const cirkel = 2 * Math.PI;
  const hoek = ((richting * (eind - start) % cirkel + cirkel) % cirkel || cirkel) * richting;
  return t => ({X: x + straal * Math.cos(start + t * hoek), Y: y + straal * Math.sin(start + t * hoek), Z: van.Z});
}

export function simuleerCnc(tekst) {
  const punten = [{...begin, ijlgang: false, tijd: 0}];
  let positie = begin, absoluut = true, voeding = 100;
  const regels = tekst.split('\n');
  if (tekst.length > 10000 || regels.length > 120) return {punten, fout: 'Gebruik maximaal 120 regels en 10.000 tekens.'};
  for (const [index, regel] of regels.entries()) {
    try {
      const w = blok(regel);
      if (!w) continue;
      if ([90, 91].includes(w.G) && Object.keys(w).length === 1) {
        absoluut = w.G === 90;
        continue;
      }
      if (![0, 1, 2, 3].includes(w.G)) throw new Error('Begin elke beweging met G00, G01, G02 of G03.');
      const naar = Object.fromEntries(Object.keys(begin).map(as => [as, as in w ? w[as] + (absoluut ? 0 : positie[as]) : positie[as]]));
      if (w.F !== undefined) {
        if (w.F <= 0 || w.F > 1000) throw new Error('Kies F tussen 0 en 1.000 mm/min.');
        voeding = w.F;
      }
      const punt = baan(positie, naar, w, w.G);
      const stappen = Math.min(1200, Math.max(12, Math.ceil(w.G >= 2 ? Math.hypot(w.I ?? 0, w.J ?? 0) * 4 * Math.PI : Math.hypot(naar.X - positie.X, naar.Y - positie.Y, naar.Z - positie.Z) * 2)));
      if (punten.length + stappen > 12000) throw new Error('De baan is te lang voor deze simulatie. Verkort het programma.');
      for (let stap = 1; stap <= stappen; stap++) {
        const p = punt(stap / stappen);
        const vorig = punten.at(-1);
        const buiten = Object.entries(grenzen).some(([as,[min,max]]) => p[as] < min - 1e-6 || p[as] > max + 1e-6);
        if (buiten) throw new Error('Botsing met de grens van het virtuele werkgebied.');
        if (w.G === 0 && p.Z < 0 && (Math.abs(p.X - vorig.X) > 1e-6 || Math.abs(p.Y - vorig.Y) > 1e-6 || p.Z < vorig.Z)) {
          throw new Error('Botsing door ijlgang in het materiaal.');
        }
        const tijd = vorig.tijd + 60 * Math.hypot(p.X - vorig.X, p.Y - vorig.Y, p.Z - vorig.Z) / (w.G === 0 ? 600 : voeding);
        punten.push({...p, ijlgang: w.G === 0, tijd});
      }
      positie = naar;
    } catch (error) {
      return {punten, fout: `Regel ${index + 1} — ${error.message}`};
    }
  }
  return {punten, fout: ''};
}

// Vierkante cellen van 2 × 2 mm. De frees heeft in het model een diameter van 4 mm.
export function cncAfname(punten) {
  const dieptes = new Float32Array(50*35);
  const sneden = [];
  for (const [index,p] of punten.entries()) {
    if(p.Z>=0||p.ijlgang) continue;
    for(let i=Math.max(0,Math.floor((p.X-2)/2));i<=Math.min(49,Math.floor((p.X+2)/2));i++){
      for(let j=Math.max(0,Math.floor((p.Y-2)/2));j<=Math.min(34,Math.floor((p.Y+2)/2));j++){
        if(Math.hypot(i*2+1-p.X,j*2+1-p.Y)>2) continue;
        const cel=j*50+i, diepte=-p.Z;
        if(diepte<=dieptes[cel]+1e-6) continue;
        sneden.push({index,x:i*2,y:j*2,diepte,afname:4*(diepte-dieptes[cel])});
        dieptes[cel]=diepte;
      }
    }
  }
  return sneden;
}
