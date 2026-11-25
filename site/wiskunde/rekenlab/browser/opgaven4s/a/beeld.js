// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.

const NS = 'http://www.w3.org/2000/svg';
const nl = waarde => String(waarde).replace('.', ',');

function svg(tag, attributen, tekst) {
  const element = document.createElementNS(NS, tag);
  for (const [naam, waarde] of Object.entries(attributen)) element.setAttribute(naam, waarde);
  if (tekst !== undefined) element.textContent = tekst;
  return element;
}

function lijn([x1, y1], [x2, y2], klasse) {
  return svg('line', { x1, y1, x2, y2, class: klasse });
}

function label([x, y], tekst) {
  return svg('text', { x, y, class: 'maat' }, tekst);
}

function kader(viewBox) {
  return svg('svg', { viewBox, 'aria-hidden': 'true', class: 'rekenbeeld' });
}

export function wijzerpunt(stand, omloop, lengte) {
  const hoek = stand / omloop * 2 * Math.PI;
  return [100 + Math.sin(hoek) * lengte, 100 - Math.cos(hoek) * lengte];
}

export function klokSvg(stand) {
  const beeld = kader('0 0 200 200');
  beeld.classList.add('klok');
  beeld.append(svg('circle', { cx: 100, cy: 100, r: 96, class: 'wijzerplaat' }));
  for (let minuut = 0; minuut < 60; minuut++) {
    const uurstreep = minuut % 5 === 0;
    beeld.append(lijn(wijzerpunt(minuut, 60, uurstreep ? 85 : 89), wijzerpunt(minuut, 60, 93),
      uurstreep ? 'uurstreep' : 'minuutstreep'));
    if (uurstreep) beeld.append(label(wijzerpunt(minuut, 60, 73), String(minuut / 5 || 12)));
  }
  beeld.append(lijn([100, 100], wijzerpunt(stand, 720, 48), 'uurwijzer'));
  beeld.append(lijn([100, 100], wijzerpunt(stand % 60, 60, 66), 'minuutwijzer'));
  beeld.append(svg('circle', { cx: 100, cy: 100, r: 4, class: 'as' }));
  return beeld;
}

export function wijzertekst(stand) {
  const uur = Math.floor(stand / 60);
  const minuut = stand % 60;
  const begin = uur || 12;
  const einde = (uur + 1) % 12 || 12;
  const kort = minuut ? `tussen ${begin} en ${einde}` : `op de ${begin}`;
  const lang = minuut % 5 === 0 ? `op de ${minuut / 5 || 12}`
    : `bij het ${minuut % 5}e kleine streepje na de ${Math.floor(minuut / 5) || 12}`;
  return `De korte wijzer staat ${kort}. De lange wijzer staat ${lang}.`;
}

function projectie(punten, graden) {
  const hoek = graden * Math.PI / 180;
  const draai = ([x, y]) => [x * Math.cos(hoek) + y * Math.sin(hoek), x * Math.sin(hoek) - y * Math.cos(hoek)];
  const gedraaid = punten.map(draai);
  const links = Math.min(...gedraaid.map(p => p[0]));
  const rechts = Math.max(...gedraaid.map(p => p[0]));
  const top = Math.min(...gedraaid.map(p => p[1]));
  const bodem = Math.max(...gedraaid.map(p => p[1]));
  const schaal = Math.min(240 / (rechts - links), 135 / (bodem - top));
  return punt => {
    const [x, y] = draai(punt);
    return [155 + (x - (links + rechts) / 2) * schaal, 108 + (y - (top + bodem) / 2) * schaal];
  };
}

const midden = (a, b) => a.map((x, i) => (x + b[i]) / 2);
const poly = punten => punten.map(p => p.join(',')).join(' ');

function hoogteSvg(visual) {
  const { figuur, lijnen, draai, eenheid } = visual;
  const projecteer = projectie([...figuur, ...lijnen.flatMap(l => l.punten)], draai);
  const beeld = kader('0 0 310 240');
  const [a, b] = figuur.map(projecteer);
  const basis = figuur[1][0] - figuur[0][0];
  beeld.append(svg('polygon', { points: poly(figuur.map(projecteer)), class: 'vlak' }));
  const haaks = lijnen.find(l => l.markering === 'haaks');
  const [voet, top] = haaks.punten;
  if (voet[0] > basis) beeld.append(lijn(b, projecteer(voet), 'hulplijn'));
  beeld.append(lijn(a, b, 'grondlijn'));
  for (const segment of lijnen) {
    const [begin, eind] = segment.punten.map(projecteer);
    beeld.append(lijn(begin, eind, segment.markering ? 'hoogtelijn' : 'schuine-lijn'));
    const [x, y] = midden(begin, eind);
    const richting = segment.markering ? 1 : -1;
    const norm = Math.hypot(eind[0] - begin[0], eind[1] - begin[1]);
    const offset = 29 * richting / norm;
    beeld.append(label([x - (eind[1] - begin[1]) * offset, y + (eind[0] - begin[0]) * offset], segment.label));
  }
  const [x, y] = projecteer(voet);
  const [hx, hy] = projecteer(top);
  const hoogte = Math.hypot(hx - x, hy - y);
  const [dx, dy] = [(hx - x) / hoogte * 10, (hy - y) / hoogte * 10];
  const richting = voet[0] > basis ? -1 : 1;
  const [bx, by] = [-dy * richting, dx * richting];
  beeld.append(svg('polyline', { points: poly([[x + dx, y + dy], [x + dx + bx, y + dy + by], [x + bx, y + by]]), class: 'hoek' }));
  beeld.append(label([155, 196], `Grondlijn: ${nl(basis)} ${eenheid}`));
  beeld.append(label([155, 219], lijnen.map(({label: code, maat}) => `${code}: ${nl(maat)} ${eenheid}`).join('    ·    ')));
  return beeld;
}

function inkepingSvg(visual, gekozenId) {
  const { geheel: [, , b, h], uitsparing: [ux, uy, ub, uh], spiegel, ondersteboven, rooster } = visual;
  const schaal = Math.min(235 / b, 139 / h);
  const links = 155 - b * schaal / 2;
  const boven = 98 - h * schaal / 2;
  const projecteer = ([x, y]) => [links + (spiegel ? b - x : x) * schaal, boven + (ondersteboven ? h - y : y) * schaal];
  const beeld = kader('0 0 310 215');
  function rechthoek([x, y, dx, dy], klasse) {
    const [x1, y1] = projecteer([x, y]);
    const [x2, y2] = projecteer([x + dx, y + dy]);
    return svg('rect', { x: Math.min(x1, x2), y: Math.min(y1, y2), width: dx * schaal, height: dy * schaal, class: klasse });
  }
  beeld.append(svg('polygon', {
    points: poly([[0, 0], [ux, 0], [ux, uh], [b, uh], [b, h], [0, h]].map(projecteer)),
    class: 'vlak',
  }));
  if (rooster) {
    for (let x = 1; x < b; x++) beeld.append(lijn(projecteer([x, x <= ux ? 0 : uh]), projecteer([x, h]), 'rooster'));
    for (let y = 1; y < h; y++) beeld.append(lijn(projecteer([0, y]), projecteer([y < uh ? ux : b, y]), 'rooster'));
  }
  beeld.append(rechthoek([ux, uy, ub, uh], 'hulplijn'));
  const plan = visual.plannen.find(p => p.id === gekozenId);
  if (plan) {
    for (const naam of ['a', 'b']) {
      const [xp, yp, bp, hp] = plan[naam];
      beeld.append(rechthoek(plan[naam], `deel-${naam}`));
      const plek = naam === 'a' ? [xp + bp / 2, yp + hp / 4] : [xp + bp * 0.75, yp + hp * 0.65];
      beeld.append(label(projecteer(plek), naam.toUpperCase()));
    }
  }
  beeld.append(label([155, 181], `Hele rechthoek: ${b} × ${h} ${visual.eenheid}`));
  beeld.append(label([155, 203], `Uitsparing: ${ub} × ${uh} ${visual.eenheid}`));
  return beeld;
}

export function figuurSvg(visual, gekozenId) {
  return visual.soort === 'hoogte' ? hoogteSvg(visual) : inkepingSvg(visual, gekozenId);
}

export function maakTabellen(tabellen) {
  return tabellen.map(({ caption, columns, rows }) => {
    const tabel = document.createElement('table');
    tabel.createCaption().textContent = caption;
    const kop = tabel.createTHead().insertRow();
    for (const kolom of columns) {
      const cel = document.createElement('th');
      cel.scope = 'col';
      cel.textContent = kolom;
      kop.append(cel);
    }
    const lijf = tabel.createTBody();
    const ritten = columns[0] === 'Rit';
    for (const rij of rows) {
      const regel = lijf.insertRow();
      rij.forEach((waarde, i) => {
        if (ritten && i === 0) {
          const cel = document.createElement('th');
          cel.scope = 'row';
          cel.textContent = waarde;
          regel.append(cel);
        } else {
          regel.insertCell().textContent = waarde;
        }
      });
    }
    return tabel;
  });
}

export function beschrijving(visual, indeling) {
  if (visual.soort === 'hoogte') {
    const basis = visual.figuur[1][0];
    const regels = visual.lijnen.map(lijnstuk => `Lijn ${lijnstuk.label} is ${nl(lijnstuk.maat)} ${visual.eenheid}.${lijnstuk.markering ? ' Bij de voet staat een hoekvierkantje.' : ''}`);
    return [`De grondlijn is ${nl(basis)} ${visual.eenheid}.`, ...regels].join(' ');
  }
  const [, , b, h] = visual.geheel;
  const [, , ub, uh] = visual.uitsparing;
  const verticaal = visual.ondersteboven ? 'onder' : 'boven';
  const horizontaal = visual.spiegel ? 'links' : 'rechts';
  const plan = visual.plannen.find(p => p.id === indeling);
  const maten = ([rx, ry, w, hh]) => {
    const kolom = visual.spiegel ? b - rx - w : rx;
    const rij = visual.ondersteboven ? h - ry - hh : ry;
    return `${w} × ${hh} ${visual.eenheid}, vanaf kolom ${kolom + 1} en rij ${rij + 1}`;
  };
  return `Een rechthoek van ${b} × ${h} ${visual.eenheid} met ${horizontaal}${verticaal} een uitsparing van ${ub} × ${uh} ${visual.eenheid}.`
    + (plan ? ` Deel A: ${maten(plan.a)}. Deel B: ${maten(plan.b)}. Tel rijen van boven en kolommen van links.` : '');
}

export function klokBediening(visual, onChange, invoer) {
  const groep = document.createElement('div');
  let stand = invoer ?? 0;
  const beeld = document.createElement('div');
  const beschrijf = document.createElement('p');
  beschrijf.setAttribute('role', 'status');
  beschrijf.className = 'wijzertekst';
  const knoppen = document.createElement('div');
  knoppen.className = 'klokknoppen';

  function toon() {
    beeld.replaceChildren(klokSvg(stand));
    beschrijf.textContent = wijzertekst(stand);
  }
  const instellingen = [['Uur terug', -60], ['Uur verder', 60]];
  if (visual.stap !== 60) instellingen.push([`−${visual.stap} min`, -visual.stap], [`+${visual.stap} min`, visual.stap]);
  if (visual.stap === 1) instellingen.push(['−10 min', -10], ['+10 min', 10]);
  instellingen.push(['Zet beide op 12', null]);
  for (const [tekst, delta] of instellingen) {
    const knop = document.createElement('button');
    knop.type = 'button';
    knop.textContent = tekst;
    knop.addEventListener('click', () => {
      stand = delta === null ? 0 : (stand + delta + 720) % 720;
      onChange(stand);
      toon();
    });
    knoppen.append(knop);
  }
  toon();
  groep.append(beeld, beschrijf, knoppen);
  return groep;
}
