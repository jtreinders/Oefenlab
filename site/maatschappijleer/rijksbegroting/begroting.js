/* Rekenkern Rijksbegroting (Oefenlab, Maatschappijleer).
 * Cijfers: Miljoenennota 2027 (Prinsjesdag 15 september 2026), in miljarden euro, afgerond.
 *  - Inkomsten 481,2 mld; uitgaven 516,8 mld; tekort Rijk 35,6 mld.
 *  - bbp 2027: 1.278 mld; EMU-schuld 2027: 46,9% bbp (≈ 599 mld).
 *  Bronnen: rijksfinancien.nl (Bijlagen bij de Miljoenennota 2027, tabel 1.1 en 1.2) en
 *  rijksoverheid.nl (Inkomsten en uitgaven Rijksbegroting 2027).
 * Dit is een rekenmodel om de opbouw te snappen, geen voorspelling: gedragseffecten
 * (mensen gaan minder werken, bedrijven vertrekken) en economische groei zitten er niet in.
 * Geen DOM, geen opslag; ook gebruikt door het spel Verkiezingen en coalitie.
 */
export const BRON = 'Miljoenennota 2027';
export const BBP = 1278;
export const SCHULD = 599;            // 46,9% van 1.278 mld
export const EU_TEKORT = 3, EU_SCHULD = 60;

/* Huishoudens voor het koopkrachtplaatje. */
export const HUISHOUDENS = [
  { id: 'bijstand', naam: 'Alleenstaande met bijstand' },
  { id: 'modaal', naam: 'Gezin, twee werkende ouders' },
  { id: 'hoog', naam: 'Huishouden met een hoog inkomen' },
  { id: 'aow', naam: 'Gepensioneerde met AOW' },
];

/* Elke post: id, naam, bedrag (mld), vmbo-groep, wie het merkt (gevoeligheid per huishouden, −2..+2)
 * en wat meer/minder geld betekent. Voor inkomsten: een hogere opbrengst = hogere belasting = minder in je portemonnee. */
export const INKOMSTEN = [
  { id: 'ib', naam: 'Inkomstenbelasting', bedrag: 116.4, vmbo: 'ib', wie: [0, -1, -2, -0.5], uitleg: 'Belasting op loon en ander inkomen. Wie meer verdient, betaalt een hoger percentage.' },
  { id: 'volks', naam: 'Premies volksverzekeringen', bedrag: 49.7, vmbo: 'ib', wie: [0, -1, -1, 0], uitleg: 'Premies voor onder andere de AOW. Werkenden betalen ze mee via hun loon.' },
  { id: 'werkn', naam: 'Premies werknemersverzekeringen', bedrag: 48.3, vmbo: 'ib', wie: [0, -1, -1, 0], uitleg: 'Premies voor de WW en arbeidsongeschiktheid. Werkgevers betalen ze over het loon.' },
  { id: 'zorgp', naam: 'Zorgpremies', bedrag: 65.6, vmbo: 'zorgp', wie: [-0.3, -1, -1, -1], uitleg: 'De inkomensafhankelijke bijdrage voor de zorgverzekering.' },
  { id: 'btw', naam: 'Btw', bedrag: 93.5, vmbo: 'btw', wie: [-1.5, -1, -0.6, -1.2], uitleg: 'Belasting op wat je koopt. Mensen met weinig geld geven bijna alles uit, dus voor hen weegt btw zwaarder.' },
  { id: 'vpb', naam: 'Vennootschapsbelasting', bedrag: 51.3, vmbo: 'vpb', wie: [0, 0, -0.3, 0], uitleg: 'Belasting op de winst van bedrijven. Huishoudens merken het niet direct.' },
  { id: 'accijns', naam: 'Accijnzen en milieubelastingen', bedrag: 19.1, vmbo: 'overig', wie: [-1, -1, -0.5, -1], uitleg: 'Belasting op brandstof, alcohol, tabak en energie.' },
  { id: 'overig', naam: 'Overige belastingen', bedrag: 37.3, vmbo: 'overig', wie: [-0.2, -0.4, -1, -0.4], uitleg: 'Onder andere overdrachtsbelasting, dividendbelasting, invoerrechten, motorrijtuigenbelasting en erfbelasting.' },
];
export const UITGAVEN = [
  { id: 'soc', naam: 'Sociale zekerheid', bedrag: 132.4, vmbo: 'soc', wie: [2, 0.5, 0, 2], meer: 'Hogere uitkeringen, AOW en toeslagen.', minder: 'Lagere of kortere uitkeringen; meer prikkel om te werken.' },
  { id: 'zorg', naam: 'Zorg', bedrag: 125.6, vmbo: 'zorg', wie: [1, 0.5, 0.3, 1.5], meer: 'Kortere wachtlijsten, meer personeel, lager eigen risico.', minder: 'Minder vergoed, langere wachttijden.' },
  { id: 'onderwijs', naam: 'Onderwijs, cultuur en wetenschap', bedrag: 58.4, vmbo: 'onderwijs', wie: [0, 1, 0.3, 0], meer: 'Kleinere klassen, hogere salarissen voor leraren.', minder: 'Grotere klassen, minder onderzoek.' },
  { id: 'gemeente', naam: 'Gemeenten en provincies', bedrag: 59.7, vmbo: 'gemeente', wie: [0.5, 0.5, 0.2, 0.5], meer: 'Gemeenten kunnen meer doen: jeugdzorg, hulp in huis, sport.', minder: 'Gemeenten moeten bezuinigen of hun eigen belastingen verhogen.' },
  { id: 'defensie', naam: 'Defensie', bedrag: 28.5, vmbo: 'defensie', wie: [0, 0, 0, 0], meer: 'Meer militairen en materieel; NAVO-afspraken nakomen.', minder: 'Minder militairen en materieel.' },
  { id: 'justitie', naam: 'Justitie en veiligheid', bedrag: 26.5, vmbo: 'defensie', wie: [0, 0, 0, 0], meer: 'Meer politie, snellere rechtszaken.', minder: 'Minder politie, langere wachttijden bij de rechter.' },
  { id: 'buitenland', naam: 'Buitenland en ontwikkelingshulp', bedrag: 19.8, vmbo: 'overig', wie: [0, 0, 0, 0], meer: 'Meer hulp aan arme landen en meer bijdragen aan internationale organisaties.', minder: 'Minder ontwikkelingshulp.' },
  { id: 'infra', naam: 'Infrastructuur en water', bedrag: 15.4, vmbo: 'overig', wie: [0, 0, 0, 0], meer: 'Meer onderhoud aan wegen, spoor en dijken.', minder: 'Minder onderhoud, meer files en vertraging.' },
  { id: 'binnenland', naam: 'Binnenlandse zaken en wonen', bedrag: 13.0, vmbo: 'overig', wie: [0, 0, 0, 0], meer: 'Meer geld voor woningbouw en de overheid zelf.', minder: 'Minder woningbouwgeld.' },
  { id: 'klimaat', naam: 'Economie en klimaat', bedrag: 9.2, vmbo: 'overig', wie: [0, 0, 0, 0], meer: 'Meer subsidie voor bedrijven en klimaatmaatregelen.', minder: 'Minder subsidies.' },
  { id: 'landbouw', naam: 'Landbouw en natuur', bedrag: 4.2, vmbo: 'overig', wie: [0, 0, 0, 0], meer: 'Meer geld voor boeren en natuur.', minder: 'Minder geld voor natuur en landbouw.' },
  { id: 'rest', naam: 'Overige uitgaven', bedrag: 11.2, vmbo: 'overig', wie: [0, 0, 0, 0], meer: 'Overige ministeries en fondsen.', minder: 'Overige ministeries en fondsen.' },
  { id: 'rente', naam: 'Rente op de staatsschuld', bedrag: 12.9, vmbo: 'rente', vast: true, wie: [0, 0, 0, 0], meer: '', minder: '' },
];
/* De vmbo-versie bundelt posten. */
export const VMBO_NAMEN = {
  ib: 'Inkomstenbelasting en premies', zorgp: 'Zorgpremies', btw: 'Btw', vpb: 'Winstbelasting bedrijven', overig: 'Overige belastingen',
};
export const VMBO_UIT = {
  soc: 'Sociale zekerheid', zorg: 'Zorg', onderwijs: 'Onderwijs', gemeente: 'Gemeenten en provincies', defensie: 'Defensie en veiligheid', overig: 'Overige uitgaven', rente: 'Rente op de staatsschuld',
};

/** Posten per niveau. Bij vmbo worden posten samengevoegd tot groepen. */
export function posten(niv) {
  const groepeer = (lijst, namen, soort) => {
    if (niv === 'havo') return lijst.map(p => ({ ...p, soort, delen: [p.id] }));
    const g = {};
    lijst.forEach(p => {
      const k = p.vmbo;
      if (!g[k]) g[k] = { id: k, naam: namen[k], bedrag: 0, soort, delen: [], wieSom: [0, 0, 0, 0], vast: !!p.vast, uitleg: '', meer: '', minder: '' };
      g[k].bedrag += p.bedrag; g[k].delen.push(p.id);
      p.wie.forEach((w, i) => { g[k].wieSom[i] += w * p.bedrag; });
      if (!g[k].uitleg) { g[k].uitleg = p.uitleg || ''; g[k].meer = p.meer || ''; g[k].minder = p.minder || ''; }
    });
    return Object.values(g).map(x => ({ ...x, bedrag: Math.round(x.bedrag * 10) / 10, wie: x.wieSom.map(v => v / x.bedrag) }));
  };
  return { inkomsten: groepeer(INKOMSTEN, VMBO_NAMEN, 'in'), uitgaven: groepeer(UITGAVEN, VMBO_UIT, 'uit') };
}

/**
 * Bereken de begroting.
 * @param {string} niv 'vmbo' | 'havo'
 * @param {Object<string,number>} wijz verandering per post-id in procenten (−25 … +25)
 */
export function bereken(niv, wijz = {}) {
  const P = posten(niv);
  const rij = p => { const pct = p.vast ? 0 : (wijz[p.id] || 0); return { ...p, pct, nieuw: p.bedrag * (1 + pct / 100), delta: p.bedrag * pct / 100 }; };
  const ink = P.inkomsten.map(rij), uit = P.uitgaven.map(rij);
  const som = a => a.reduce((s, p) => s + p.nieuw, 0);
  const inkomsten = som(ink), uitgaven = som(uit), saldo = inkomsten - uitgaven;
  const saldoPct = saldo / BBP * 100;
  // Rekenvoorbeeld schuld na 4 jaar: elk jaar hetzelfde saldo, bbp groeit 3% per jaar (nominaal). Alleen om de richting te laten zien.
  const schuld4 = SCHULD - 4 * saldo, bbp4 = BBP * Math.pow(1.03, 4);
  const schuldPct = SCHULD / BBP * 100, schuld4Pct = schuld4 / bbp4 * 100;
  // Koopkrachtrichting per huishouden: som van (verandering in mld × gevoeligheid), geschaald.
  const hh = HUISHOUDENS.map((h, i) => {
    let s = 0;
    ink.forEach(p => { s += (p.delta) * p.wie[i]; });     // meer belasting × negatieve gevoeligheid = minder geld
    uit.forEach(p => { s += (p.delta) * p.wie[i]; });
    return { ...h, score: s / 10 };
  });
  return { ink, uit, inkomsten, uitgaven, saldo, saldoPct, schuldPct, schuld4Pct, hh,
    teHoogTekort: -saldoPct > EU_TEKORT, teHogeSchuld: schuld4Pct > EU_SCHULD };
}

/** Woorden bij een koopkrachtscore (geen percentages: dit is een rekenmodel, geen CPB-berekening). */
export function koopkrachtWoord(score) {
  if (score >= 1.5) return { t: 'flink erop vooruit', p: '▲▲' };
  if (score >= 0.4) return { t: 'iets erop vooruit', p: '▲' };
  if (score > -0.4) return { t: 'merkt weinig verschil', p: '=' };
  if (score > -1.5) return { t: 'iets erop achteruit', p: '▼' };
  return { t: 'flink erop achteruit', p: '▼▼' };
}
