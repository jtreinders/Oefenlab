/* Hulpteksten bij Uitleg van Oefenen in Binas (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De vier stappen van "Doe mee" staan in
   renderUitleg() in index.html. De getallen in de animaties zijn verzonnen of komen uit het dagelijks leven, niet uit Binas. */
import { film, beeld, rij, WIT, VAK, BLAUW, GRIJS, GEEL } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], K = (x, y, t, b, k = WIT, r = {}) => ['blok', x, y, { b, h: 30, t, k, ...r }];
film('bi-woorden', 'Uit een vraag worden twee zoekwoorden gehaald: de stof en de grootheid.', 170, { v: T(180, 34, 'Wat is het kookpunt van kwik?', { m: 18 }) },
  ['Lees de vraag. Er zitten twee zoekwoorden in.', {}],
  ['Waar gaat het over? Over kwik. Dat is de stof.', { a: K(90, 100, 'kwik', 100, VAK), at: T(90, 136, 'stof') }],
  ['Wat wil je ervan weten? Het kookpunt. Dat is de grootheid. Met deze twee woorden ga je zoeken.', { a: K(90, 100, 'kwik', 100, VAK), at: T(90, 136, 'stof'), b: K(260, 100, 'kookpunt', 110, BLAUW), bt: T(260, 136, 'grootheid') }]);
const woorden = ['kabel', 'katrol', 'kilogram', 'kookpunt', 'kracht', 'kwik'];
film('bi-register', 'Een vinger loopt langs de woorden in het register, op alfabet, en stopt bij kookpunt.', 200, { boek: ['blok', 150, 98, { b: 250, h: 180, k: WIT }], ...rij(6, i => ['w' + i, T(40, 34 + i * 28, woorden[i], { a: 'start', m: 16 })]) },
  ['Achterin je Binas staat het register: een lijst met woorden op alfabet.', { p: ['pijl', 330, 28, { dx: -40, dy: 0 }] }],
  ['Ga langs de k tot je bij kookpunt bent.', { p: ['pijl', 330, 112, { dx: -40, dy: 0 }], m: ['blok', 82, 112, { b: 96, h: 24, k: 'none', rond: 6 }] }],
  ['Achter het woord staat het nummer van de tabel. Sla die tabel open.', { p: ['pijl', 330, 112, { dx: -40, dy: 0 }], m: ['blok', 82, 112, { b: 96, h: 24, k: 'none', rond: 6 }], n: ['blok', 226, 112, { b: 76, h: 26, k: GEEL, t: 'tabel …' }] }]);
const rooster = rij(16, i => ['c' + i, ['blok', 110 + (i % 4) * 52, 62 + Math.floor(i / 4) * 34, { b: 50, h: 32, k: WIT, rond: 1 }]]), kopjes = { ...rij(4, i => ['k' + i, T(110 + i * 52, 34, 'ABCD'[i])]), ...rij(4, i => ['r' + i, T(66, 67 + i * 34, String(i + 1))]) };
film('bi-zeeslag', 'Zeeslag: ga langs rij 3 en omlaag langs kolom C. Waar ze kruisen, staat je antwoord.', 206, { ...rooster, ...kopjes },
  ['Ken je zeeslag? Daar zoek je een vakje met een rij en een kolom.', {}],
  ['De stof is de rij. Ga met je vinger naar rechts.', { h: ['blok', 188, 130, { b: 208, h: 32, k: VAK, rond: 1 }] }],
  ['De grootheid is de kolom. Ga van de kop omlaag. Waar ze kruisen, lees je het getal.', { h: ['blok', 188, 130, { b: 208, h: 32, k: VAK, rond: 1 }], v: ['blok', 214, 113, { b: 50, h: 134, k: BLAUW, rond: 1 }], x: ['blok', 214, 130, { b: 50, h: 32, k: GEEL, t: 'C3', rond: 1 }] }]);
film('bi-factor', 'Een prijslijst waarin duizend euro in de kop staat. Van 300 wordt 300 000 euro.', 180, { tab: ['blok', 130, 88, { b: 220, h: 120, k: WIT }], kop: ['blok', 130, 44, { b: 220, h: 32, k: GRIJS, t: 'prijs (× 1000 euro)' }], r1: T(40, 92, 'huis', { a: 'start', m: 16 }), r2: T(40, 126, 'garage', { a: 'start', m: 16 }), g1: T(220, 92, '300', { a: 'end', m: 16 }), g2: T(220, 126, '25', { a: 'end', m: 16 }) },
  ['Een huis kost in deze lijst 300. Is dat 300 euro?', {}],
  ['Kijk in de kop: keer 1000 euro. Dat geldt voor de hele kolom.', { m: ['blok', 130, 44, { b: 224, h: 36, k: 'none', rond: 6 }], p: ['pijl', 340, 44, { dx: -88, dy: 0 }] }],
  ['Het huis kost dus 300 × 1000 = 300 000 euro. In Binas werkt een factor in de kop net zo.', { p: ['pijl', 236, 87, { dx: 30, dy: 0 }], u: T(312, 92, '300 000', { m: 17 }), e: T(312, 114, 'euro') }]);

export const HULP = {
  'bi-zoekwoord': { snap: `<p>Een opzoekvraag bestaat bijna altijd uit <b>twee</b> zoekwoorden: waar gaat het over, en wat wil je ervan weten? Haal die twee eerst uit de vraag.</p>${beeld('bi-woorden')}` },
  'bi-tabel': { snap: `<p>Ga niet bladeren tot je iets ziet. Dat kost veel tijd. Gebruik het <b>register</b> achterin. Zoek daar op de grootheid, niet op de stof. Achter het woord staat de tabel.</p>${beeld('bi-register')}` },
  'bi-regel': { voorkennis: [{ naar: '../../rekenen/tabellen.html', tekst: 'Tabellen', waarom: 'Daar oefen je het aflezen van een rij en een kolom.' }], snap: `<p>Een tabel lees je net als het spel zeeslag. Je hebt een <b>rij</b> en een <b>kolom</b> nodig. Pak er een liniaal bij, dan schuif je niet naar de verkeerde regel.</p>${beeld('bi-zeeslag')}` },
  'bi-antwoord': { snap: `<p>Een getal zonder eenheid is geen antwoord. De eenheid staat in de <b>kop</b> van de kolom. Soms staat daar ook een factor. Die hoort bij elk getal eronder.</p>${beeld('bi-factor')}` },
  vervolg: [{ naar: '../rekenen-met-formules/index.html', tekst: 'Rekenen met formules', waarom: 'Gebruik wat je in Binas vindt om opgaven uit te rekenen.' }]
};
