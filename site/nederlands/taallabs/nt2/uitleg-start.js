// Alleen Nederlandstalige steun bij de eerste bestaande voorbeeldkaart van iedere route.
// Vertalingen en audio blijven ongewijzigd; die moeten apart door moedertaalsprekers worden nagekeken.
export const steunwoorden = {
  alfabet: ['a','appel'],
  klinkers: ['aa','maan'],
  woorden: ['schrijf','pen'],
  lidwoorden: ['het raam','open'],
  voornaamwoorden: ['Zij','leest','een boek'],
  werkwoorden: ['Ik','loop','elke dag'],
  volgorde: ['Ik','ga','morgen naar school'],
  vragen: ['Kom','je','morgen'],
  tijd: ['begint','om','half negen'],
  school: ['Licht','keuze','één reden'],
  dagelijks: ['trein','Leiden','spoor vijf'],
  verband: ['eerder','omdat','minder vaak'],
  schoolgesprek: ['woensdag','opdracht','uiterlijk vrijdag'],
  'vak-zorg': ['desinfecteer','tafel','na het eten'],
  'vak-zorg-zinnen': ['Ik','was','mijn handen voor het eten'],
  'vak-economie': ['pakken melk','op voorraad'],
  'vak-economie-zinnen': ['De klant','betaalt','met zijn pinpas'],
  'vak-media': ['sla','werk','op'],
  'vak-media-zinnen': ['Ik','maak','een logo voor het bedrijf']
};

export function uitlegStart(les, kaart, esc, audioPlus) {
  const woorden = steunwoorden[les.id] ?? [];
  const zinsbouw = les.soort === 'bouw';
  const steun = woorden.map((w,i) => `<span class="taal-strook">${zinsbouw ? `<small>${['1 · Eerste deel','2 · Persoonsvorm','Rest van de zin'][i]}</small>` : ''}${esc(w)}</span>`).join('');
  const zelf = les.id === 'alfabet' || les.id === 'klinkers' ? 'Zeg het woord zelf.' : les.soort === 'lees'
    ? 'Lees de hele voorbeeldzin zelf, hardop of stil.' : 'Zeg de voorbeeldzin of mededeling zelf, op jouw tempo.';
  return `<div class="taal-paneel" style="padding:0">
    <p><b>1. Luister</b></p>${audioPlus(kaart.id)}
    <p class="small">Nederlandse computerstem, bij een gemaakt lesvoorbeeld. Geen echte gespreksopname.</p>
    <p><b>2. Kijk</b></p><p><strong>${esc(kaart.voorbeeld)}</strong></p>
    <div class="taal-stroken" aria-label="${zinsbouw ? 'Volgorde van de zinsdelen' : 'Steunwoorden'}">${steun}</div>
    <p><b>3. Doe zelf</b></p><p>${zelf} Luister daarna nog een keer. Je hoeft niets op te nemen.</p>
  </div>`;
}
