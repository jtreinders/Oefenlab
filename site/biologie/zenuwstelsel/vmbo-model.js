/* Zenuwstelsel en reflexen, vmbo – gegevens (geen DOM). */
/** Delen van het zenuwstelsel. */
export const DEEL = {
  hersenen: { n: 'hersenen', doet: 'Verwerken alle informatie en geven opdrachten.', c: true }, merg: { n: 'ruggenmerg', doet: 'Dikke bundel zenuwen in je wervelkolom. Verbindt je hersenen met de rest van je lichaam.', c: true },
  zenuwen: { n: 'zenuwen', doet: 'Brengen impulsen naar het centrale zenuwstelsel en ervandaan.' }
};
/** Delen van de hersenen. */
export const HERSEN = {
  groot: { n: 'grote hersenen', doet: 'Hier denk je, voel je en beslis je. Alles wat je bewust merkt en doet, gaat via dit deel.', stuk: 'Bewust voelen, zien, praten of bewegen lukt dan slechter.' },
  klein: { n: 'kleine hersenen', doet: 'Zorgen dat je bewegingen soepel gaan en dat je je evenwicht houdt.', stuk: 'Je beweegt schokkerig en je loopt wankel.' },
  stam: { n: 'hersenstam', doet: 'Verbindt de hersenen met het ruggenmerg. Regelt ademhaling en hartslag en de reflexen van je hoofd.', stuk: 'Ademhaling en hartslag kunnen stoppen. Dat is levensgevaarlijk.' }
};
/** Centra in de grote hersenen; de sleutel is de naam van het gebied in beeld.js. */
export const CENTRUM = {
  motor: { n: 'bewegingscentrum', doet: 'Stuurt impulsen naar je spieren als je bewust beweegt.', stuk: 'Je kunt een deel van je lichaam niet meer bewust bewegen.' }, sens: { n: 'gevoelscentrum', doet: 'Hier merk je dat iets je huid aanraakt.', stuk: 'Je voelt een deel van je lichaam niet meer.' },
  visueel: { n: 'gezichtscentrum', doet: 'Hier merk je wat je ziet. Het ligt achter in je hoofd.', stuk: 'Je ziet slecht, ook al zijn je ogen gezond.' }, gehoor: { n: 'gehoorcentrum', doet: 'Hier merk je wat je hoort.', stuk: 'Je hoort slecht, ook al zijn je oren gezond.' }
};
/** Drie soorten zenuwcellen. */
export const CEL = { s: { n: 'gevoelszenuwcel', doet: 'Brengt impulsen van een zintuig naar het centrale zenuwstelsel.' }, k: { n: 'schakelcel', doet: 'Ligt in het centrale zenuwstelsel en geeft impulsen door aan andere zenuwcellen.' }, m: { n: 'bewegingszenuwcel', doet: 'Brengt impulsen van het centrale zenuwstelsel naar een spier of klier.' } };
/** Tijd in ms voor een weg van l meter zenuw met n schakelplekken. Zenuw 50 m/s, 1 ms per schakelplek. */
export const wegTijd = (l, n) => l / 50 * 1000 + n;
export const WEG = { reflex: { n: 'reflex', t: wegTijd(1.5, 2) }, bewust: { n: 'bewuste reactie', t: 200 } };
