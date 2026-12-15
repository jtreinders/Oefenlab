// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';

const punttekst = ([x, y]) => `(${x}; ${y})`;
const puntlabel = ([x, y], i) => String.fromCharCode(65 + i) + punttekst([x, y]);
const lijst = punten => punten.map(puntlabel).join(', ');
const assen = (punten, extra = {}) => ({ soort: 'coordinaten', punten, ...extra });

function taak(variant, { prompt, velden, oplossingen, hint, uitleg, visual }) {
  return { prompt, velden, oplossingen, uitleg, ...(visual ? { visual } : {}), hints: [hint], signalen: [variant] };
}

function puntvelden(hint) {
  return [getal('x', 'x-coördinaat', hint), getal('y', 'y-coördinaat', hint)];
}

const spiegeling = kandidaat('rk.m.034', ['as-herkennen', 'spiegelen'], (tier, variant, trek) => {
  const verticaal = trek(0, 1) === 1;
  const as = tier === 1 ? 0 : trek(-tier, tier);
  const a = as + trek(1, tier + 1);
  const b = trek(-2, tier + 2);
  const s = trek(2, 4);
  const bron = verticaal ? [a, b] : [b, a];
  const beeld = verticaal ? [2 * as - a, b] : [b, 2 * as - a];
  const vergelijking = (verticaal ? 'x' : 'y') + ' = ' + as;
  if (variant === 'spiegelen') {
    const hint = `Teken een loodrechte lijn vanuit P naar ${vergelijking}. Ga daarna even ver door aan de andere kant.`;
    return taak(variant, {
      prompt: `Spiegel P${punttekst(bron)} in de lijn ${vergelijking}. Plaats P′.`,
      velden: puntvelden(hint), oplossingen: { x: beeld[0], y: beeld[1] },
      hint, uitleg: `P′ ligt op dezelfde loodlijn en op afstand ${a - as} van de as. P′ is ${punttekst(beeld)}.`,
      visual: assen([{ naam: 'P', positie: bron }], { spiegelas: { verticaal, as }, plaatsen: true }),
    });
  }
  const punten = verticaal ? [[as - s, b], [as + s, b], [as, b + s + 1]]
    : [[b, as - s], [b, as + s], [b + s + 1, as]];
  const opties = [`x = ${as}`, `y = ${as}`, `${verticaal ? 'x' : 'y'} = ${as + 1}`];
  const hint = 'Zoek een lijn die de top met het midden van de tegenoverliggende zijde verbindt en loodrecht op die zijde staat.';
  return taak(variant, {
    prompt: `Driehoek ${lijst(punten)} heeft één symmetrieas. Welke lijn is de as?`,
    velden: [keuze('as', 'Symmetrieas', hint, opties)], oplossingen: { as: vergelijking },
    hint, uitleg: `Twee hoekpunten spiegelen naar elkaar. De derde ligt op ${vergelijking}.`,
    visual: assen(punten.map((p, i) => ({ naam: 'ABC'[i], positie: p })), { gesloten: true }),
  });
});

const bewegen = kandidaat('rk.m.035', ['verschuiven', 'draaien'], (tier, variant, trek) => {
  const centrum = tier <= 2 ? [0, 0] : [trek(-tier, tier), trek(-tier, tier)];
  const dx = trek(1, tier + 3);
  const dy = trek(1, tier + 2) * (tier > 2 && trek(0, 1) ? -1 : 1);
  const p = [centrum[0] + dx, centrum[1] + dy];
  if (variant === 'verschuiven') {
    const v = [(trek(0, 1) ? 1 : -1) * trek(1, tier + 2), trek(-tier - 2, tier + 2)];
    const resultaat = [p[0] + v[0], p[1] + v[1]];
    const hint = 'De eerste component van de vector telt op bij x. De tweede telt op bij y.';
    return taak(variant, {
      prompt: `Verschuif P${punttekst(p)} met vector ${punttekst(v)}. Plaats P′.`,
      velden: puntvelden(hint), oplossingen: { x: resultaat[0], y: resultaat[1] }, hint,
      uitleg: `Tel de twee componenten afzonderlijk op. P′ is ${punttekst(resultaat)}.`,
      visual: assen([{ naam: 'P', positie: p }], { plaatsen: true }),
    });
  }

  const kwart = trek(1, tier > 3 ? 3 : 2);
  const rechtsom = trek(0, 1) === 1;
  const aantal = rechtsom ? 4 - kwart : kwart;
  const [nx, ny] = [[dx, dy], [-dy, dx], [-dx, -dy], [dy, -dx]][aantal];
  const beeld = [centrum[0] + nx, centrum[1] + ny];
  const richting = rechtsom ? 'met de klok mee' : 'tegen de klok in';
  const hint = 'Kijk eerst hoe P ligt ten opzichte van het draaipunt. Draai die pijl een kwartslag per 90 graden.';
  return taak(variant, {
    prompt: `Draai P${punttekst(p)} om M${punttekst(centrum)} over ${90 * kwart}° ${richting}. Plaats P′.`,
    velden: puntvelden(hint), oplossingen: { x: beeld[0], y: beeld[1] }, hint,
    uitleg: `De afstand tot M blijft gelijk. De gedraaide pijl wijst naar P′${punttekst(beeld)}.`,
    visual: assen([{ naam: 'M', positie: centrum }, { naam: 'P', positie: p }], { verbinden: true, plaatsen: true }),
  });
});

const gelijkvormig = kandidaat('rk.m.036', ['beeld-kiezen', 'vervorming-beoordelen'], (tier, variant, trek) => {
  const h = trek(2, tier + 5);
  const b = h + trek(1, tier + 2);
  const factor = tier >= 3 && trek(0, 1) ? 0.5 : trek(2, tier + 2);
  const goed = [factor * b, factor * h];
  const fout = [factor * b, factor * h + trek(1, tier + 1)];
  const hint = 'Controleer of beide zijden met dezelfde factor zijn vermenigvuldigd.';
  const opties = [goed, fout, [goed[0] + 1, goed[1]]];
  const verschuiving = trek(0, 2);
  const ordening = [...opties.slice(verschuiving), ...opties.slice(0, verschuiving)];
  const afmetingen = ([w, hoogte]) => `${String(w).replace('.', ',')} cm bij ${String(hoogte).replace('.', ',')} cm`;
  if (variant === 'beeld-kiezen') {
    return taak(variant, {
      prompt: `Een rechthoek is ${afmetingen([b, h])}. Welke rechthoek is een gelijkvormige vergroting of verkleining? Vergelijk de maten in dezelfde volgorde.`,
      velden: [keuze('beeld', 'Gelijkvormige rechthoek', hint, ordening.map(afmetingen))],
      oplossingen: { beeld: afmetingen(goed) }, hint,
      uitleg: `Bij ${afmetingen(goed)} zijn beide zijden vermenigvuldigd met ${String(factor).replace('.', ',')}.`,
    });
  }
  const vervormd = trek(0, 1) === 1;
  return taak(variant, {
    prompt: `Een rechthoek van ${afmetingen([b, h])} verandert in een rechthoek van ${afmetingen(vervormd ? fout : goed)}. Vergelijk de maten in dezelfde volgorde. Blijft de figuur gelijkvormig?`,
    velden: [keuze('beeld', 'Gelijkvormig?', hint, ['Ja', 'Nee'])],
    oplossingen: { beeld: vervormd ? 'Nee' : 'Ja' }, hint,
    uitleg: vervormd ? 'De breedte en de hoogte veranderen met verschillende factoren. Daardoor verandert de vorm.' : 'Beide zijden veranderen met dezelfde factor. De hoeken blijven recht.',
  });
});

const construeren = kandidaat('rk.m.042', ['loodrecht-construeren', 'maakbaarheid'], (tier, variant, trek, herzien) => {
  if (variant === 'loodrecht-construeren') {
    const a = [trek(-tier, tier), trek(-tier, tier)];
    if (herzien && tier >= 4) {
      const dx = (trek(0, 1) ? 1 : -1) * 3;
      const dy = (trek(0, 1) ? 1 : -1) * 4;
      const b = [a[0] + dx, a[1] + dy];
      const factor = tier === 5 ? 2 : 1;
      const boven = trek(0, 1) === 1;
      const draai = (boven ? 1 : -1) * Math.sign(dx);
      const c = [b[0] - draai * factor * dy, b[1] + draai * factor * dx];
      const richting = boven ? 'boven' : 'onder';
      const hint = 'Draai de stap van A naar B een kwartslag. Wissel de horizontale en verticale stap en keer één teken om.';
      return taak(variant, {
        prompt: `Bouw driehoek ABC. A is ${punttekst(a)}, B is ${punttekst(b)}. De hoek bij B is recht. BC is ${5 * factor} eenheden lang en C ligt ${richting} B. Plaats C.`,
        velden: puntvelden(tier === 5 ? hint + ' Neem daarna twee keer de gedraaide stap.' : hint),
        oplossingen: { x: c[0], y: c[1] }, hint,
        uitleg: `Een kwartslag geeft een loodrechte richting. Ga vanuit B ${c[0] - b[0]} in x en ${c[1] - b[1]} in y. C is ${punttekst(c)}.`,
        visual: assen([{ naam: 'A', positie: a }, { naam: 'B', positie: b }], { plaatsen: true, verbinden: true, nieuwPunt: 'C' }),
      });
    }
    const verticaal = trek(0, 1) === 1;
    const lengte = trek(2, tier + 4);
    const breedte = trek(2, tier + 4);
    const naar = trek(0, 1) ? 1 : -1;
    const b = verticaal ? [a[0], a[1] + lengte] : [a[0] + lengte, a[1]];
    const c = verticaal ? [b[0] + naar * breedte, b[1]] : [b[0], b[1] + naar * breedte];
    const richting = verticaal ? (naar > 0 ? 'rechts' : 'links') : (naar > 0 ? 'boven' : 'onder');
    const hint = verticaal ? 'AB is verticaal. BC moet horizontaal zijn.' : 'AB is horizontaal. BC moet verticaal zijn.';
    return taak(variant, {
      prompt: `Bouw driehoek ABC. A is ${punttekst(a)}, B is ${punttekst(b)}. De hoek bij B is recht. BC is ${breedte} eenheden lang en C ligt ${richting} van B. Plaats C.`,
      velden: puntvelden(hint), oplossingen: { x: c[0], y: c[1] }, hint,
      uitleg: `Ga vanuit B ${breedte} eenheden naar ${richting}. C is ${punttekst(c)}.`,
      visual: assen([{ naam: 'A', positie: a }, { naam: 'B', positie: b }], { plaatsen: true, verbinden: true, nieuwPunt: 'C' }),
    });
  }
  const a = trek(3, 5 + tier);
  const b = a + trek(1, tier + 2);
  const c = a + b + trek(-Math.min(tier + 1, a - 1), tier + 1);
  const hint = 'Tel de twee kortste zijden op. Samen moeten ze langer zijn dan de langste zijde.';
  return taak(variant, {
    prompt: `Kun je een driehoek maken met zijden van ${a} cm, ${b} cm en ${c} cm?`,
    velden: [keuze('mogelijk', 'Driehoek mogelijk?', hint, ['Ja', 'Nee'])],
    oplossingen: { mogelijk: a + b > c ? 'Ja' : 'Nee' }, hint,
    uitleg: `${a} + ${b} = ${a + b}. Dat is ${a + b > c ? 'meer' : a + b === c ? 'precies even veel' : 'minder'} dan ${c} cm.`,
  });
});

export const kandidaten = [spiegeling, bewegen, gelijkvormig, construeren];
