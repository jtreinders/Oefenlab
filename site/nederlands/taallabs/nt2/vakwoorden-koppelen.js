import { esc, schud, knop, acties, feedback } from '../taal.js';

export const begrippen = {
  'vak-zorg': [
    ['desinfecteren', 'ziektekiemen doden met een middel'],
    ['cliënt', 'iemand die zorg of hulp krijgt'],
    ['geduldig', 'rustig blijven, ook als iets lang duurt'],
    ['stagebegeleider', 'iemand die jou tijdens je stage helpt'],
  ],
  'vak-economie': [
    ['voorraad', 'producten die de winkel nog heeft'],
    ['kassabon', 'bewijs waarop staat wat je hebt betaald'],
    ['wisselgeld', 'geld dat je terugkrijgt als je te veel geeft'],
    ['vacature', 'baan waarvoor een bedrijf iemand zoekt'],
  ],
  'vak-media': [
    ['opslaan', 'je werk bewaren op je apparaat'],
    ['downloaden', 'een bestand van internet op je apparaat zetten'],
    ['doelgroep', 'mensen voor wie je iets maakt'],
    ['lay-out', 'de manier waarop tekst en beeld op een pagina staan'],
  ],
};

export function beginKoppelen(les) {
  const paren = schud(begrippen[les]);
  return { paren, opties: schud(paren.map((_, i) => i)), keuzes: paren.map(() => ''), gecontroleerd: false };
}

export function tekenKoppelen(ronde, titel) {
  if (!ronde) {
    return `<section class="card"><h2 tabindex="-1">${esc(titel)} · Koppelen</h2>
      <p>Kies bij elk woord de betekenis. Controleer daarna alle koppels.</p>${acties(knop('start','Start',true))}</section>`;
  }
  const goed = ronde.keuzes.filter((k, i) => k === String(i)).length;
  return `<section class="card"><h2 tabindex="-1">Welk woord hoort bij welke betekenis?</h2>
    ${ronde.paren.map(([woord, betekenis], i) => `<p><label for="koppel-${i}"><b>${esc(woord)}</b></label><br>
      <select id="koppel-${i}" data-koppel="${i}"><option value="">Kies de betekenis</option>
      ${ronde.opties.map(j => `<option value="${j}"${ronde.keuzes[i] === String(j) ? ' selected' : ''}>${esc(ronde.paren[j][1])}</option>`).join('')}</select>
      ${ronde.gecontroleerd ? `<br><span>${ronde.keuzes[i] === String(i) ? '✓ Goed.' : `✗ ${esc(woord)} betekent: ${esc(betekenis)}.`}</span>` : ''}</p>`).join('')}
    ${acties(knop('controle','Controleer',true),knop('start','Opnieuw'),knop('stop','Stoppen'))}
    ${ronde.melding ? feedback('info',ronde.melding) : ronde.gecontroleerd
      ? feedback(goed === ronde.paren.length ? 'good' : 'hint',`<b>${goed} van de ${ronde.paren.length} goed.</b> Maak daarna met één woord zelf een zin.`) : ''}
  </section>`;
}
