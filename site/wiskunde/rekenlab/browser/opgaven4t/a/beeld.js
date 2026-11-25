// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
const maak = (tag, tekst, klasse) => {
  const node = document.createElement(tag);
  if (tekst) node.textContent = tekst;
  if (klasse) node.className = klasse;
  return node;
};
function verzameling(v, { selectie = [], vast = false, onDraft = () => {}, onCount = () => {} }) {
  const deel = maak('div', '', 'verzameling');
  const symbolen = { driehoek: '▲', vierkant: '■', fiche: '●' };
  const symbool = soort => symbolen[soort] ?? '·';
  if (v.objecten) {
    const vakjes = v.objecten.map((soort, i) => {
      const item = maak('li', symbool(soort));
      item.replaceChildren(maak('span', symbool(soort)), maak('span', `Vakje ${i + 1}: ${soort ?? 'leeg'}`, 'ol-sr'));
      item.firstChild.setAttribute('aria-hidden', 'true');
      return item;
    });
    const lijst = maak('ol', '', 'vakjes');
    lijst.setAttribute('aria-label', 'Inhoud van de vakjes');
    lijst.append(...vakjes);
    deel.append(lijst);
    return deel;
  }
  const vlak = maak('div', '', 'vakjes');
  const melding = maak('p', vast ? 'De verzameling is vastgelegd.' : 'Kies vakjes en leg je verzameling vast.');
  melding.setAttribute('role', 'status');
  const vastleggen = maak('button', 'Leg deze verzameling vast');
  vastleggen.type = 'button';
  const gekozen = new Set(selectie);
  for (let i = 0; i < v.vakken; i++) {
    const vak = maak('button', gekozen.has(i) ? symbool(v.doelSymbool) : '·');
    vak.type = 'button';
    vak.setAttribute('aria-pressed', String(gekozen.has(i)));
    vak.setAttribute('aria-label', `Vakje ${i + 1}`);
    vak.onclick = () => {
      if (!gekozen.delete(i)) gekozen.add(i);
      vak.setAttribute('aria-pressed', String(gekozen.has(i)));
      vak.textContent = gekozen.has(i) ? symbool(v.doelSymbool) : '·';
      onDraft({ selectie: [...gekozen], vast: false });
      onCount('');
      melding.textContent = 'Je hebt de verzameling veranderd.';
    };
    vlak.append(vak);
  }
  vastleggen.onclick = () => {
    onDraft({ selectie: [...gekozen], vast: true });
    onCount(gekozen.size);
    melding.textContent = 'De verzameling is vastgelegd.';
  };
  deel.append(vlak, vastleggen, melding);
  return deel;
}

function strook(v) {
  const node = maak('div', '', 'breukmodel');
  const aantal = maak('span', `Geheel: ${v.geheel} ${v.eenheid}`);
  const delen = maak('div', '', 'strook');
  delen.style.setProperty('--delen', v.noemer);
  for (let i = 0; i < v.noemer; i++) delen.append(maak('span', String(i + 1), i < v.teller ? 'gekozen' : undefined));
  delen.setAttribute('aria-hidden', 'true');
  node.append(aantal, delen, maak('p', `${v.teller} van de ${v.noemer} gelijke delen zijn gemarkeerd.`));
  return node;
}


export function maakBeeld(v, bediening = {}) {
  if (v.soort === 'verzameling') return verzameling(v, bediening);
  if (v.soort === 'breukstrook') return strook(v);
  return maak('p', `${v.links} ${v.rechts.startsWith('≈') ? '' : '↔ '}${v.rechts}`, 'uitdrukking');
}
