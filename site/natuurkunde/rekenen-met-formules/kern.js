// Rekenkern van "Rekenen met formules" (natuurkunde/NaSk 1).
// Bevat: niveaus en hun Binas, grootheden, eenheden, constanten per Binas, het formuleregister,
// de opgavengenerators (snelheid, versnelling, arbeid) en het nakijken.
// Geen DOM: dit bestand wordt ook getest met node (bronnen/tests/rekenen-met-formules.test.mjs).
import {getalGoed,leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';

/* ---------- niveaus en Binas-edities ---------- */
// Elk niveau gebruikt de Binas die bij het centrale examen hoort. Tabelnummers zijn nagekeken
// in de boeken die JT op 8-12-2026 aanleverde (zie Voor de docent in index.html).
export const BINAS={
  basis:{naam:'Binas vmbo-basis',grootheden:'tabel 6',voorvoegsels:'tabel 3',omrekenen:'tabel 2',constanten:'tabel 1',
    groothedenUitleg:'Daar staan de grootheid, het symbool en een voorbeeld met de eenheid.'},
  kgt:{naam:'Binas vmbo-kgt (2e editie)',grootheden:'tabel 6',voorvoegsels:'tabel 3',omrekenen:'tabel 2',constanten:'tabel 1',
    groothedenUitleg:'Daar staan de grootheid, het symbool en de eenheid.'},
  b7:{naam:'Binas havo/vwo (7e editie)',grootheden:'tabel 4',voorvoegsels:'tabel 2',omrekenen:'tabel 5',constanten:'tabel 7A',
    groothedenUitleg:'Daar staan alle grootheden op alfabet, met symbool en eenheid.'},
};
export const NIVEAUS=[
  {id:'bb',naam:'vmbo-basis',kort:'basis',binas:'basis',rang:0},
  {id:'kb',naam:'vmbo-kader',kort:'kader',binas:'kgt',rang:1},
  {id:'gt',naam:'vmbo-gl/tl',kort:'gl/tl',binas:'kgt',rang:2},
  {id:'havo',naam:'havo',kort:'havo',binas:'b7',rang:3},
  {id:'vwo',naam:'vwo',kort:'vwo',binas:'b7',rang:4},
];
export const niveau=id=>NIVEAUS.find(n=>n.id===id)||NIVEAUS[2];
const vanaf=(nv,min)=>niveau(nv).rang>=niveau(min).rang;
export const binasVan=nv=>BINAS[niveau(nv).binas];

/* ---------- eenheden ---------- */
// f = factor naar de SI-eenheid van de dimensie.
export const EENHEDEN={
  'm':{dim:'L',f:1},'km':{dim:'L',f:1000},'cm':{dim:'L',f:0.01},
  's':{dim:'T',f:1},'min':{dim:'T',f:60},'h':{dim:'T',f:3600},
  'm/s':{dim:'V',f:1},'km/h':{dim:'V',f:1/3.6},
  'm/s²':{dim:'A',f:1},
  'N':{dim:'F',f:1},'kN':{dim:'F',f:1000},
  'J':{dim:'E',f:1},'kJ':{dim:'E',f:1000},
  'kg':{dim:'M',f:1},'g':{dim:'M',f:0.001},
  '°C':{dim:'Temp',f:1},
  'kWh':{dim:'E',f:3.6e6},'MJ':{dim:'E',f:1e6},'GJ':{dim:'E',f:1e9},
  'kg/m³':{dim:'Rho',f:1},'g/cm³':{dim:'Rho',f:1000},
  'm³':{dim:'Vol',f:1},'dm³':{dim:'Vol',f:1e-3},'cm³':{dim:'Vol',f:1e-6},'L':{dim:'Vol',f:1e-3},'mL':{dim:'Vol',f:1e-6},
  'm²':{dim:'Ar',f:1},'dm²':{dim:'Ar',f:1e-2},'cm²':{dim:'Ar',f:1e-4},'mm²':{dim:'Ar',f:1e-6},
  'Pa':{dim:'Pr',f:1},'hPa':{dim:'Pr',f:100},'kPa':{dim:'Pr',f:1000},'bar':{dim:'Pr',f:1e5},
  'W':{dim:'Pw',f:1},'kW':{dim:'Pw',f:1000},
  'V':{dim:'U',f:1},'A':{dim:'I',f:1},'mA':{dim:'I',f:1e-3},'Ω':{dim:'R',f:1},'kΩ':{dim:'R',f:1000},
  // K alleen voor temperatuurverschillen (ΔT): een verschil van 1 K is een verschil van 1 °C.
  'K':{dim:'Temp',f:1},
  'J/(kg·K)':{dim:'C',f:1},'J/(g·K)':{dim:'C',f:1000},
  'ms':{dim:'T',f:1e-3},'Hz':{dim:'Freq',f:1},'kHz':{dim:'Freq',f:1000},'MHz':{dim:'Freq',f:1e6},
  '%':{dim:'Pct',f:1},
  'mm':{dim:'L',f:1e-3},'nm':{dim:'L',f:1e-9},'GHz':{dim:'Freq',f:1e9},
  'Nm':{dim:'Mom',f:1},
  'C':{dim:'Lad',f:1},'Ah':{dim:'Lad',f:3600},'mAh':{dim:'Lad',f:3.6},
  'windingen':{dim:'Nw',f:1},
  'Ω·m':{dim:'Rs',f:1},'Ω·mm²/m':{dim:'Rs',f:1e-6},
  '×':{dim:'Verg',f:1},
  'J/m³':{dim:'RV',f:1},'MJ/m³':{dim:'RV',f:1e6},'J/kg':{dim:'Rm',f:1},'MJ/kg':{dim:'Rm',f:1e6},
  'N/m':{dim:'Vc',f:1},'N·m²/kg²':{dim:'Gc',f:1},
  // toerental: kgt Binas tabel 7 nr. 6 rekent met n in omwentelingen per minuut
  'omw/min':{dim:'Tr',f:1},
  // hoek in graden: cos α rekent de rekenmachine in graden uit
  '°':{dim:'Hk',f:1},
  // impuls (havo/vwo 35A3, kolom overige)
  'kg·m/s':{dim:'Imp',f:1},
  // aantal tanden van een tandwiel (kgt tabel 7 nr. 7)
  'tanden':{dim:'Tnd',f:1},
  // getal zonder eenheid (wrijvingscoëfficiënt f, luchtweerstandscoëfficiënt C_w)
  'geen eenheid':{dim:'Gt',f:1},
  // straling en kernfysica (havo/vwo 35E1–E3)
  'dagen':{dim:'T',f:86400},'jaar':{dim:'T',f:365.25*86400},'mg':{dim:'M',f:1e-6},'µm':{dim:'L',f:1e-6},
  'Bq':{dim:'Act',f:1},'kBq':{dim:'Act',f:1e3},'MBq':{dim:'Act',f:1e6},
  'Gy':{dim:'Dos',f:1},'mGy':{dim:'Dos',f:1e-3},'Sv':{dim:'Deq',f:1},'mSv':{dim:'Deq',f:1e-3},'µSv':{dim:'Deq',f:1e-6},
  'J·s':{dim:'Js',f:1},'m·K':{dim:'mK',f:1},
  // velden, straling en golven (vwo 35B, 35D, 35E)
  'T':{dim:'Bv',f:1},'mT':{dim:'Bv',f:1e-3},'µC':{dim:'Lad',f:1e-6},'nC':{dim:'Lad',f:1e-9},'kV':{dim:'U',f:1000},
  'W/m²':{dim:'Int',f:1},'mW':{dim:'Pw',f:1e-3},
  // flux, debiet en warmtegeleiding (35C1, 35C4, 35D3)
  'MV':{dim:'U',f:1e6},
  // gaswet, condensator en smeltwarmte (35C3, 35C4, 35D2)
  'mol':{dim:'Mol',f:1},'ton':{dim:'M',f:1000},'mC':{dim:'Lad',f:1e-3},'J/(mol·K)':{dim:'Rgas',f:1},'F':{dim:'Fd',f:1},'mF':{dim:'Fd',f:1e-3},'µF':{dim:'Fd',f:1e-6},'kJ/kg':{dim:'Rm',f:1e3},'Wb':{dim:'Flux',f:1},'mWb':{dim:'Flux',f:1e-3},'m³/s':{dim:'Deb',f:1},'L/s':{dim:'Deb',f:1e-3},'L/min':{dim:'Deb',f:1e-3/60},'W/(m·K)':{dim:'Lw',f:1},'N·m²/C²':{dim:'fC',f:1},'W/(m²·K⁴)':{dim:'SB',f:1},'km/s':{dim:'V',f:1000},
  'mJ':{dim:'E',f:1e-3},'MW':{dim:'Pw',f:1e6},
};
export const SI={L:'m',T:'s',V:'m/s',A:'m/s²',F:'N',E:'J',M:'kg',Temp:'°C',Rho:'kg/m³',Vol:'m³',Ar:'m²',Pr:'Pa',Pw:'W',U:'V',I:'A',R:'Ω',C:'J/(kg·K)',Freq:'Hz',Pct:'%',Mom:'Nm',Lad:'C',Nw:'windingen',Rs:'Ω·m',Verg:'×',RV:'J/m³',Rm:'J/kg',Vc:'N/m',Gc:'N·m²/kg²',Tr:'omw/min',Hk:'°',Imp:'kg·m/s',Tnd:'tanden',Gt:'geen eenheid',Act:'Bq',Dos:'Gy',Deq:'Sv',Js:'J·s',mK:'m·K',Bv:'T',Int:'W/m²',fC:'N·m²/C²',SB:'W/(m²·K⁴)',Flux:'Wb',Deb:'m³/s',Lw:'W/(m·K)',Mol:'mol',Rgas:'J/(mol·K)',Fd:'F'};
// Namen van de soorten eenheden (voor de keuzelijst met groepen)
export const DIMNAAM={L:'lengte',T:'tijd',V:'snelheid',A:'versnelling',F:'kracht',E:'energie',M:'massa',Temp:'temperatuur',Rho:'dichtheid',Vol:'volume',Ar:'oppervlakte',Pr:'druk',Pw:'vermogen',U:'spanning',I:'stroomsterkte',R:'weerstand',C:'soortelijke warmte',Freq:'frequentie',Pct:'rendement',Mom:'moment',Lad:'lading en capaciteit',Nw:'aantal windingen',Rs:'soortelijke weerstand',Verg:'vergroting',RV:'stookwaarde per volume',Rm:'stookwaarde per massa',Vc:'veerconstante',Gc:'gravitatieconstante',Tr:'toerental',Hk:'hoek',Imp:'impuls',Tnd:'aantal tanden',Gt:'getal zonder eenheid',Act:'activiteit',Dos:'stralingsdosis',Deq:'dosisequivalent',Js:'J·s',mK:'m·K',Bv:'magnetische inductie',Int:'intensiteit',fC:'N·m²/C²',SB:'W/(m²·K⁴)',Flux:'magnetische flux',Deb:'debiet',Lw:'warmtegeleidingscoëfficiënt',Mol:'hoeveelheid stof',Rgas:'gasconstante',Fd:'capaciteit (condensator)'};
export const naarSI=(w,e)=>w*EENHEDEN[e].f;
export const vanSI=(w,e)=>w/EENHEDEN[e].f;

/* ---------- grootheden ---------- */
// sym = symbool zoals in Binas; html = met subscript.
export const GROOTHEDEN={
  s:{naam:'afstand (afgelegde weg)',sym:'s',html:'s',dim:'L'},
  t:{naam:'tijd',sym:'t',html:'t',dim:'T'},
  v:{naam:'snelheid',sym:'v',html:'v',dim:'V'},
  vb:{naam:'beginsnelheid',sym:'vb',html:'v<sub>b</sub>',dim:'V'},
  ve:{naam:'eindsnelheid',sym:'ve',html:'v<sub>e</sub>',dim:'V'},
  a:{naam:'versnelling',sym:'a',html:'a',dim:'A'},
  F:{naam:'kracht',sym:'F',html:'F',dim:'F'},
  W:{naam:'arbeid',sym:'W',html:'W',dim:'E'},
  m:{naam:'massa',sym:'m',html:'m',dim:'M'},
  Fz:{naam:'zwaartekracht (gewicht)',sym:'Fz',html:'F<sub>z</sub>',dim:'F'},
  h:{naam:'hoogte',sym:'h',html:'h',dim:'L'},
  T:{naam:'temperatuur',sym:'T',html:'T',dim:'Temp'},
  g:{naam:'valversnelling',sym:'g',html:'g',dim:'A'},
  rho:{naam:'dichtheid',sym:'ρ',html:'ρ',dim:'Rho'},
  V:{naam:'volume',sym:'V',html:'V',dim:'Vol'},
  A:{naam:'oppervlakte',sym:'A',html:'A',dim:'Ar'},
  l:{naam:'lengte',sym:'l',html:'l',dim:'L'},
  b:{naam:'breedte',sym:'b',html:'b',dim:'L'},
  p:{naam:'druk',sym:'p',html:'p',dim:'Pr'},
  P:{naam:'vermogen',sym:'P',html:'P',dim:'Pw'},
  E:{naam:'energie',sym:'E',html:'E',dim:'E'},
  U:{naam:'spanning',sym:'U',html:'U',dim:'U'},
  I:{naam:'stroomsterkte',sym:'I',html:'I',dim:'I'},
  R:{naam:'weerstand',sym:'R',html:'R',dim:'R'},
  Q:{naam:'warmte',sym:'Q',html:'Q',dim:'E'},
  c:{naam:'soortelijke warmte',sym:'c',html:'c',dim:'C'},
  Tb:{naam:'begintemperatuur',sym:'Tb',html:'T<sub>b</sub>',dim:'Temp'},
  Te:{naam:'eindtemperatuur',sym:'Te',html:'T<sub>e</sub>',dim:'Temp'},
  dT:{naam:'temperatuurverschil',sym:'ΔT',html:'ΔT',dim:'Temp'},
  Ek:{naam:'kinetische energie (bewegingsenergie)',sym:'Ek',html:'E<sub>k</sub>',dim:'E'},
  Ez:{naam:'zwaarte-energie',sym:'Ez',html:'E<sub>z</sub>',dim:'E'},
  eta:{naam:'rendement',sym:'η',html:'η',dim:'Pct'},
  // nuttige en opgenomen energie: elke Binas schrijft ze anders
  Enut:{naam:'nuttige energie',sym:'Enuttig',html:'E<sub>nuttig</sub>',dim:'E'},
  Etot:{naam:'totale energie',sym:'Etotaal',html:'E<sub>totaal</sub>',dim:'E'},
  Eaf:{naam:'afgegeven (nuttige) energie',sym:'Eaf',html:'E<sub>af</sub>',dim:'E'},
  Eop:{naam:'opgenomen energie',sym:'Eop',html:'E<sub>op</sub>',dim:'E'},
  Ein:{naam:'toegevoerde energie',sym:'Ein',html:'E<sub>in</sub>',dim:'E'},
  f:{naam:'frequentie',sym:'f',html:'f',dim:'Freq'},
  Tt:{naam:'trillingstijd',sym:'T',html:'T',dim:'T'},
  M:{naam:'moment',sym:'M',html:'M',dim:'Mom'},
  F1:{naam:'kracht 1',sym:'F1',html:'F<sub>1</sub>',dim:'F'},
  F2:{naam:'kracht 2',sym:'F2',html:'F<sub>2</sub>',dim:'F'},
  l1:{naam:'arm 1',sym:'l1',html:'l<sub>1</sub>',dim:'L'},
  l2:{naam:'arm 2',sym:'l2',html:'l<sub>2</sub>',dim:'L'},
  r1:{naam:'arm 1',sym:'r1',html:'r<sub>1</sub>',dim:'L'},
  r2:{naam:'arm 2',sym:'r2',html:'r<sub>2</sub>',dim:'L'},
  Cap:{naam:'capaciteit (lading)',sym:'C',html:'C',dim:'Lad'},
  Ql:{naam:'lading',sym:'Q',html:'Q',dim:'Lad'},
  Up:{naam:'primaire spanning',sym:'Up',html:'U<sub>p</sub>',dim:'U'},
  Us:{naam:'secundaire spanning',sym:'Us',html:'U<sub>s</sub>',dim:'U'},
  np:{naam:'windingen primaire spoel',sym:'np',html:'n<sub>p</sub>',dim:'Nw'},
  ns:{naam:'windingen secundaire spoel',sym:'ns',html:'n<sub>s</sub>',dim:'Nw'},
  Np:{naam:'windingen primaire spoel',sym:'Np',html:'N<sub>p</sub>',dim:'Nw'},
  Ns:{naam:'windingen secundaire spoel',sym:'Ns',html:'N<sub>s</sub>',dim:'Nw'},
  lam:{naam:'golflengte',sym:'λ',html:'λ',dim:'L'},
  fb:{naam:'brandpuntsafstand',sym:'f',html:'f',dim:'L'},
  vv:{naam:'voorwerpsafstand',sym:'v',html:'v',dim:'L'},
  bb:{naam:'beeldafstand',sym:'b',html:'b',dim:'L'},
  R1:{naam:'weerstand 1',sym:'R1',html:'R<sub>1</sub>',dim:'R'},
  R2:{naam:'weerstand 2',sym:'R2',html:'R<sub>2</sub>',dim:'R'},
  Rv:{naam:'vervangingsweerstand',sym:'Rv',html:'R<sub>v</sub>',dim:'R'},
  Rtot:{naam:'totale weerstand',sym:'Rtot',html:'R<sub>tot</sub>',dim:'R'},
  rhoR:{naam:'soortelijke weerstand',sym:'ρ',html:'ρ',dim:'Rs'},
  N:{naam:'lineaire vergroting',sym:'Nlin',html:'N<sub>lin</sub>',dim:'Verg'},
  Ech:{naam:'chemische energie',sym:'Ech',html:'E<sub>ch</sub>',dim:'E'},
  rV:{naam:'stookwaarde per volume',sym:'rV',html:'r<sub>V</sub>',dim:'RV'},
  rm:{naam:'stookwaarde per massa',sym:'rm',html:'r<sub>m</sub>',dim:'Rm'},
  Cv:{naam:'veerconstante',sym:'C',html:'C',dim:'Vc'},
  u:{naam:'uitrekking',sym:'u',html:'u',dim:'L'},
  Fg:{naam:'gravitatiekracht',sym:'Fg',html:'F<sub>g</sub>',dim:'F'},
  Mp:{naam:'massa van de planeet',sym:'M',html:'M',dim:'M'},
  r:{naam:'afstand tussen de middelpunten',sym:'r',html:'r',dim:'L'},
  G:{naam:'gravitatieconstante',sym:'G',html:'G',dim:'Gc'},
  p1:{naam:'druk 1',sym:'p1',html:'p<sub>1</sub>',dim:'Pr'},
  p2:{naam:'druk 2',sym:'p2',html:'p<sub>2</sub>',dim:'Pr'},
  V1:{naam:'volume 1',sym:'V1',html:'V<sub>1</sub>',dim:'Vol'},
  V2:{naam:'volume 2',sym:'V2',html:'V<sub>2</sub>',dim:'Vol'},
  d:{naam:'diameter',sym:'d',html:'d',dim:'L'},
  n:{naam:'toerental (omwentelingen per minuut)',sym:'n',html:'n',dim:'Tr'},
  alfa:{naam:'hoek tussen kracht en verplaatsing',sym:'α',html:'α',dim:'Hk'},
  // cirkelbeweging, veerenergie en impuls (havo/vwo 35A2, 35A4, 35A3)
  rc:{naam:'straal van de cirkelbaan',sym:'r',html:'r',dim:'L'},
  To:{naam:'omlooptijd',sym:'T',html:'T',dim:'T'},
  Fmpz:{naam:'middelpuntzoekende kracht',sym:'Fmpz',html:'F<sub>mpz</sub>',dim:'F'},
  Ev:{naam:'veerenergie',sym:'Ev',html:'E<sub>v</sub>',dim:'E'},
  pi:{naam:'impuls',sym:'p',html:'p',dim:'Imp'},
  // tandwieloverbrenging (kgt tabel 7 nr. 7): n₁ · d₁ = n₂ · d₂ en n₁ · z₁ = n₂ · z₂
  n1:{naam:'toerental 1 (aandrijvend)',sym:'n1',html:'n<sub>1</sub>',dim:'Tr'},
  n2:{naam:'toerental 2 (aangedreven)',sym:'n2',html:'n<sub>2</sub>',dim:'Tr'},
  d1:{naam:'diameter 1 (aandrijvend)',sym:'d1',html:'d<sub>1</sub>',dim:'L'},
  d2:{naam:'diameter 2 (aangedreven)',sym:'d2',html:'d<sub>2</sub>',dim:'L'},
  z1:{naam:'aantal tanden 1 (aandrijvend)',sym:'z1',html:'z<sub>1</sub>',dim:'Tnd'},
  z2:{naam:'aantal tanden 2 (aangedreven)',sym:'z2',html:'z<sub>2</sub>',dim:'Tnd'},
  // wrijving, luchtweerstand en arbeid-energie (havo/vwo 35A3 en 35A4)
  Fw:{naam:'maximale schuifwrijvingskracht',sym:'Fw,s,max',html:'F<sub>w,s,max</sub>',dim:'F'},
  Fn:{naam:'normaalkracht',sym:'Fn',html:'F<sub>n</sub>',dim:'F'},
  fw:{naam:'wrijvingscoëfficiënt',sym:'f',html:'f',dim:'Gt'},
  Fl:{naam:'luchtweerstand',sym:'Fw,l',html:'F<sub>w,l</sub>',dim:'F'},
  Cw:{naam:'luchtweerstandscoëfficiënt',sym:'Cw',html:'C<sub>w</sub>',dim:'Gt'},
  Wtot:{naam:'totale arbeid',sym:'Wtot',html:'W<sub>tot</sub>',dim:'E'},
  dEk:{naam:'verandering van de bewegingsenergie',sym:'ΔEk',html:'ΔE<sub>k</sub>',dim:'E'},
  // warmte uitwisselen (kgt tabel 10: Q_op = Q_af; havo/vwo 35A4: E_tot,in = E_tot,uit). Voorwerp 1 is warm, voorwerp 2 koud.
  Qaf:{naam:'afgestane warmte',sym:'Qaf',html:'Q<sub>af</sub>',dim:'E'},
  Qop:{naam:'opgenomen warmte',sym:'Qop',html:'Q<sub>op</sub>',dim:'E'},
  m1:{naam:'massa warm voorwerp',sym:'m1',html:'m<sub>1</sub>',dim:'M'},
  m2:{naam:'massa koud voorwerp',sym:'m2',html:'m<sub>2</sub>',dim:'M'},
  c1:{naam:'soortelijke warmte warm voorwerp',sym:'c1',html:'c<sub>1</sub>',dim:'C'},
  c2:{naam:'soortelijke warmte koud voorwerp',sym:'c2',html:'c<sub>2</sub>',dim:'C'},
  T1:{naam:'begintemperatuur warm voorwerp',sym:'T1',html:'T<sub>1</sub>',dim:'Temp'},
  T2:{naam:'begintemperatuur koud voorwerp',sym:'T2',html:'T<sub>2</sub>',dim:'Temp'},
  // straling en kernfysica (havo/vwo 35E1–E3)
  nh:{naam:'aantal halveringstijden',sym:'n',html:'n',dim:'Gt'},
  th:{naam:'halveringstijd',sym:'t½',html:'t<sub>½</sub>',dim:'T'},
  Nk:{naam:'aantal kernen',sym:'N',html:'N',dim:'Gt'},
  N0:{naam:'aantal kernen in het begin',sym:'N0',html:'N<sub>0</sub>',dim:'Gt'},
  Aa:{naam:'activiteit',sym:'A',html:'A',dim:'Act'},
  A0:{naam:'activiteit in het begin',sym:'A0',html:'A<sub>0</sub>',dim:'Act'},
  Dd:{naam:'stralingsdosis',sym:'D',html:'D',dim:'Dos'},
  Hd:{naam:'dosisequivalent',sym:'H',html:'H',dim:'Deq'},
  wR:{naam:'stralingsweegfactor',sym:'wR',html:'w<sub>R</sub>',dim:'Gt'},
  Ef:{naam:'energie van een foton',sym:'Ef',html:'E<sub>f</sub>',dim:'E'},
  hP:{naam:'constante van Planck',sym:'h',html:'h',dim:'Js'},
  lmax:{naam:'golflengte van het maximum',sym:'λmax',html:'λ<sub>max</sub>',dim:'L'},
  kW:{naam:'constante van Wien',sym:'kW',html:'k<sub>W</sub>',dim:'mK'},
  cl:{naam:'lichtsnelheid',sym:'c',html:'c',dim:'V'},
  // velden, straling en golven (vwo 35B2, B4, D2, D3, E1, E2)
  FL:{naam:'lorentzkracht',sym:'FL',html:'F<sub>L</sub>',dim:'F'},
  Bm:{naam:'magnetische inductie',sym:'B',html:'B',dim:'Bv'},
  qd:{naam:'lading van het deeltje',sym:'q',html:'q',dim:'Lad'},
  Fel:{naam:'elektrische kracht',sym:'Fel',html:'F<sub>el</sub>',dim:'F'},
  fC:{naam:'constante van Coulomb',sym:'f',html:'f',dim:'fC'},
  dEel:{naam:'toename van de elektrische energie',sym:'ΔEel',html:'ΔE<sub>el</sub>',dim:'E'},
  Pb:{naam:'uitgezonden vermogen van de bron',sym:'Pbron',html:'P<sub>bron</sub>',dim:'Pw'},
  sigma:{naam:'constante van Stefan-Boltzmann',sym:'σ',html:'σ',dim:'SB'},
  Iw:{naam:'intensiteit',sym:'I',html:'I',dim:'Int'},
  ra:{naam:'afstand tot de bron',sym:'r',html:'r',dim:'L'},
  dt:{naam:'tralieconstante (afstand tussen de spleten)',sym:'d',html:'d',dim:'L'},
  an:{naam:'hoek van het maximum',sym:'αn',html:'α<sub>n</sub>',dim:'Hk'},
  no:{naam:'nummer (orde) van het maximum of de toon',sym:'n',html:'n',dim:'Gt'},
  // flux, doppler, spanning, debiet, warmtestroom, slinger en Archimedes
  Phi:{naam:'magnetische flux',sym:'Φ',html:'Φ',dim:'Flux'},
  dlam:{naam:'verschuiving van de golflengte',sym:'Δλ',html:'Δλ',dim:'L'},
  dE:{naam:'energie die de lading krijgt',sym:'ΔE',html:'ΔE',dim:'E'},
  Qd:{naam:'debiet',sym:'Q',html:'Q',dim:'Deb'},
  lw:{naam:'warmtegeleidingscoëfficiënt',sym:'λ',html:'λ',dim:'Lw'},
  dk:{naam:'dikte',sym:'d',html:'d',dim:'L'},
  Fopw:{naam:'opwaartse kracht',sym:'Fopw',html:'F<sub>opw</sub>',dim:'F'},
  // impulsbehoud, gaswet, condensator en smeltwarmte
  ma:{naam:'massa voorwerp 1',sym:'m1',html:'m<sub>1</sub>',dim:'M'},
  mb:{naam:'massa voorwerp 2',sym:'m2',html:'m<sub>2</sub>',dim:'M'},
  v1:{naam:'snelheid voorwerp 1',sym:'v1',html:'v<sub>1</sub>',dim:'V'},
  v2:{naam:'snelheid voorwerp 2',sym:'v2',html:'v<sub>2</sub>',dim:'V'},
  nmol:{naam:'hoeveelheid gas (in mol)',sym:'n',html:'n',dim:'Mol'},
  Rg:{naam:'gasconstante',sym:'R',html:'R',dim:'Rgas'},
  Cc:{naam:'capaciteit van een condensator',sym:'C',html:'C',dim:'Fd'},
  Ec:{naam:'energie in de condensator',sym:'E',html:'E',dim:'E'},
  Qs:{naam:'smeltwarmte (energie)',sym:'Qs',html:'Q<sub>s</sub>',dim:'E'},
  rs:{naam:'soortelijke smeltwarmte',sym:'rs',html:'r<sub>s</sub>',dim:'Rm'},
};
// Symbolen die bij twee grootheden horen (T, f, v, b, Q): in een keuzelijst staat dan altijd de naam erbij.
export const DUBBEL=(()=>{const n={};Object.values(GROOTHEDEN).forEach(g=>n[g.sym]=(n[g.sym]||0)+1);return new Set(Object.keys(GROOTHEDEN).filter(k=>n[GROOTHEDEN[k].sym]>1));})();
// Rekeneenheid van een grootheid in deze opgave (standaard de SI-eenheid; bij vmbo-dichtheid g, cm³ en g/cm³; bij kWh-sommen kW, h en kWh).
export const rekenE=(q,k)=>(q.reken&&q.reken[k])||SI[GROOTHEDEN[k].dim];
export function rekenEenheden(q){
  const ks=new Set([...q.data.filter(d=>d.g).map(d=>d.g),...q.keten.map(s=>s.onb),...binasWaarden(q).map(b=>b.voor)]);
  return [...new Set([...ks].map(k=>rekenE(q,k)))];
}
// In de keuzelijst: naam en symbool, zonder eenheid (de eenheid zoekt de leerling zelf op).
export const grootheidTekst=k=>`${GROOTHEDEN[k].naam} (${GROOTHEDEN[k].sym})`;

/* ---------- constanten: elk Binas zijn eigen waarde ---------- */
export const CONSTANTEN={
  g:{naam:'valversnelling',sym:'g',voor:'g',eenheid:'m/s²',
    basis:{w:10,tabel:'tabel 1',tabellen:['1'],noot:'In tabel 1 staat 9,81 m/s², maar je rekent met 10 m/s².'},
    kgt:{w:10,tabel:'tabel 1',tabellen:['1']},
    b7:{w:9.81,tabel:'tabel 7A',tabellen:['7','30']}},
  vgeluid:{naam:'geluidssnelheid in lucht',sym:'v',voor:'v',eenheid:'m/s',
    basis:{w:343,tabel:'tabel 1',tabellen:['1','20']},kgt:{w:343,tabel:'tabel 1',tabellen:['1','27']},
    b7:{w:343,tabel:'tabel 15A',tabellen:['15'],noot:'Daar staat 0,343 · 10³ m/s (lucht, 293 K).'}},
};
Object.assign(CONSTANTEN,{
  G:{naam:'gravitatieconstante',sym:'G',voor:'G',eenheid:'N·m²/kg²',
    b7:{w:6.67430e-11,tabel:'tabel 7A',tabellen:['7'],noot:'Daar staat 6,67430 · 10⁻¹¹ N m² kg⁻².'}},
  clicht:{naam:'lichtsnelheid',sym:'c',voor:'v',eenheid:'m/s',
    basis:{w:3e8,tabel:'tabel 1',tabellen:['1'],noot:'Daar staat 300 000 km/s.'},kgt:{w:3e8,tabel:'tabel 1',tabellen:['1']},
    b7:{w:2.99792458e8,tabel:'tabel 7A',tabellen:['7'],noot:'Daar staat 2,99792458 · 10⁸ m/s.'}},
});
// Straling (havo/vwo): waarden uit Binas 7 tabel 7A, op de pagina gecontroleerd (9-12).
Object.assign(CONSTANTEN,{
  planck:{naam:'constante van Planck',sym:'h',voor:'hP',eenheid:'J·s',
    b7:{w:6.62607015e-34,tabel:'tabel 7A',tabellen:['7'],noot:'Daar staat 6,62607015 · 10⁻³⁴ J s.'}},
  wien:{naam:'constante van Wien',sym:'k<sub>W</sub>',voor:'kW',eenheid:'m·K',
    b7:{w:2.897771955e-3,tabel:'tabel 7A',tabellen:['7'],noot:'Daar staat 2,897771955 · 10⁻³ m K.'}},
  // dezelfde lichtsnelheid, maar dan als c in E = m · c²
  // Velden en straling (vwo): tabel 7A en 7B, op de pagina gecontroleerd (10-12).
  coulomb:{naam:'constante in de wet van Coulomb',sym:'f',voor:'fC',eenheid:'N·m²/C²',
    b7:{w:8.987551792e9,tabel:'tabel 7A',tabellen:['7'],noot:'Daar staat 8,987551792 · 10⁹ N m² C⁻².'}},
  elading:{naam:'elementair ladingsquantum',sym:'e',voor:'qd',eenheid:'C',
    b7:{w:1.602176634e-19,tabel:'tabel 7A',tabellen:['7'],noot:'Daar staat 1,602176634 · 10⁻¹⁹ C.'}},
  melektron:{naam:'rustmassa elektron',sym:'m<sub>e</sub>',voor:'m',eenheid:'kg',
    b7:{w:9.1093837015e-31,tabel:'tabel 7B',tabellen:['7'],noot:'Daar staat 9,1093837015 · 10⁻³¹ kg.'}},
  mproton:{naam:'rustmassa proton',sym:'m<sub>p</sub>',voor:'m',eenheid:'kg',
    b7:{w:1.67262192369e-27,tabel:'tabel 7B',tabellen:['7'],noot:'Daar staat 1,67262192369 · 10⁻²⁷ kg.'}},
  stefan:{naam:'constante van Stefan-Boltzmann',sym:'σ',voor:'sigma',eenheid:'W/(m²·K⁴)',
    b7:{w:5.670374419e-8,tabel:'tabel 7A',tabellen:['7'],noot:'Daar staat 5,670374419 · 10⁻⁸ W m⁻² K⁻⁴.'}},
  gas:{naam:'gasconstante',sym:'R',voor:'Rg',eenheid:'J/(mol·K)',
    b7:{w:8.31446261815324,tabel:'tabel 7A',tabellen:['7'],noot:'Daar staat 8,31446261815324 J mol⁻¹ K⁻¹.'}},
  cmc:{naam:'lichtsnelheid',sym:'c',voor:'cl',eenheid:'m/s',
    b7:{w:2.99792458e8,tabel:'tabel 7A',tabellen:['7'],noot:'Daar staat 2,99792458 · 10⁸ m/s.'}},
});
// voor = het symbool waarvoor de constante in de formule staat (de geluidssnelheid is v)
export const constVoor=k=>CONSTANTEN[k].voor||k;
// Alle waarden die de leerling in Binas opzoekt: constanten (g, geluidssnelheid) en stofgegevens (dichtheid van een metaal).
export function binasWaarden(q){
  return [...(q.constanten||[]).map(k=>{const c=constante(k,q.nv);return {voor:constVoor(k),w:c.w,e:c.eenheid,tabel:c.tabel,tabellen:c.tabellen,naam:c.naam,sym:c.sym};}),...(q.stoffen||[])];
}
// Dichtheid van metalen per Binas (basis tabel 13, kgt tabel 15: g/cm³; havo/vwo tabel 8: 10³ kg/m³).
export const METALEN={aluminium:[2.70,2.70,2.70],koper:[8.96,8.96,8.96],ijzer:[7.87,7.87,7.87],lood:[11.35,11.35,11.3],goud:[19.30,19.30,19.3],zilver:[10.50,10.50,10.50],tin:[7.28,7.28,7.31]};
export function metaalDichtheid(naam,nv){
  const bk=niveau(nv).binas,i={basis:0,kgt:1,b7:2}[bk],w=METALEN[naam][i];
  return bk==='b7'?{voor:'rho',w:w*1000,e:'kg/m³',tabel:'tabel 8',tabellen:['8'],naam:`dichtheid van ${naam}`,sym:'ρ'}
    :{voor:'rho',w,e:'g/cm³',tabel:bk==='basis'?'tabel 13':'tabel 15',tabellen:[bk==='basis'?'13':'15'],naam:`dichtheid van ${naam}`,sym:'ρ'};
}
// Soortelijke warmte per Binas: kgt tabel 15 (vaste stoffen) en 16 (vloeistoffen) in J/(g·K);
// havo/vwo tabel 8 (metalen) en 11 (vloeistoffen) in 10³ J/(kg·K). De basis-Binas heeft geen formule voor warmte.
export const WARMTE={water:[4.18,'16','11'],olijfolie:[1.65,'16','11'],alcohol:[2.43,'16','11'],aluminium:[0.88,'15','8'],koper:[0.387,'15','8'],ijzer:[0.46,'15','8']};
export function soortelijkeWarmte(naam,nv){
  const bk=niveau(nv).binas,[w,tk,tb]=WARMTE[naam];
  return bk==='b7'?{voor:'c',w:w*1000,e:'J/(kg·K)',tabel:`tabel ${tb}`,tabellen:[tb],naam:`soortelijke warmte van ${naam}`,sym:'c'}
    :{voor:'c',w,e:'J/(g·K)',tabel:`tabel ${tk}`,tabellen:[tk],naam:`soortelijke warmte van ${naam}`,sym:'c'};
}
// Soortelijke weerstand: kgt tabel 15 in Ω·mm²/m, havo/vwo tabel 8 in 10⁻⁹ Ω·m (constantaan staat niet in tabel 8).
export const SOORTELIJKE_WEERSTAND={koper:[0.017,17],aluminium:[0.027,27],ijzer:[0.105,105],zilver:[0.016,16],nikkel:[0.078,78],constantaan:[0.45,null]};
export function soortelijkeWeerstand(naam,nv){
  const [k,b]=SOORTELIJKE_WEERSTAND[naam];
  return niveau(nv).binas==='b7'?{voor:'rhoR',w:b*1e-9,e:'Ω·m',tabel:'tabel 8',tabellen:['8'],naam:`soortelijke weerstand van ${naam}`,sym:'ρ'}
    :{voor:'rhoR',w:k,e:'Ω·mm²/m',tabel:'tabel 15',tabellen:['15'],naam:`soortelijke weerstand van ${naam}`,sym:'ρ'};
}
// Dichtheid van vloeistoffen: kgt tabel 16 (g/cm³), havo/vwo tabel 11 (10³ kg/m³).
export const VLOEISTOF_RHO={water:[1.00,998.2],zeewater:[1.02,1024]};
export function vloeistofDichtheid(naam,nv){
  const [k,b]=VLOEISTOF_RHO[naam];
  return niveau(nv).binas==='b7'?{voor:'rho',w:b,e:'kg/m³',tabel:'tabel 11',tabellen:['11'],naam:`dichtheid van ${naam}`,sym:'ρ'}
    :{voor:'rho',w:k,e:'g/cm³',tabel:'tabel 16',tabellen:['16'],naam:`dichtheid van ${naam}`,sym:'ρ'};
}
// Stookwaarden: alleen in Binas havo/vwo, tabel 28B (vaste stoffen 10⁶ J/kg, vloeistoffen 10⁹ J/m³, gassen 10⁶ J/m³).
export const STOOK={benzine:['rV',33e9],gasolie:['rV',36e9],'alcohol (ethanol)':['rV',22e9],'aardgas (Gronings)':['rV',32e6],methaan:['rV',35.8e6],propaan:['rV',93.8e6],hout:['rm',16e6],steenkool:['rm',29e6],turf:['rm',11e6]};
export function stookwaarde(naam){const [voor,w]=STOOK[naam];return {voor,w,e:voor==='rV'?'J/m³':'J/kg',tabel:'tabel 28B',tabellen:['28'],naam:`stookwaarde van ${naam}`,sym:voor==='rV'?'r<sub>V</sub>':'r<sub>m</sub>'};}
// Massa van de aarde, maan en Mars: havo/vwo tabel 31.
export const HEMEL={aarde:5.972e24,maan:0.0735e24,Mars:0.642e24};
export const hemelMassa=naam=>({voor:'Mp',w:HEMEL[naam],e:'kg',tabel:'tabel 31',tabellen:['31'],naam:`massa van ${naam==='aarde'?'de aarde':naam==='maan'?'de maan':naam}`,sym:'M'});
// De tabellen die een leerling kan kiezen bij "zoek op in Binas" (titels zoals in het boek).
export const BINAS_TABELLEN={
  basis:[['1','Veel gebruikte waarden'],['2','Omrekenregels'],['3','Vermenigvuldigingsfactoren'],['5','Omtrek, oppervlakte en inhoud'],['6','Enkele grootheden'],['7','Beweging, kracht en dichtheid'],['8','Geluid'],['9','Energie'],['10','Elektriciteit'],['13','Gegevens van enkele vaste stoffen'],['14','Gegevens van enkele vloeistoffen'],['20','Voortplantingssnelheid van geluid in enkele stoffen']],
  kgt:[['1','Veel gebruikte waarden'],['2','Omrekenregels'],['3','Vermenigvuldigingsfactoren'],['5','Omtrek, oppervlakte en inhoud'],['6','Enkele grootheden'],['7','Beweging en kracht'],['8','Geluid'],['9','Vaste stoffen, vloeistoffen en gassen'],['10','Energie'],['11','Licht en beeld'],['12','Elektriciteit'],['15','Gegevens van enkele vaste stoffen'],['16','Gegevens van enkele vloeistoffen'],['17','Gegevens van enkele gassen en dampen'],['27','Voortplantingssnelheid van geluid in enkele stoffen']],
  b7:[['2','Vermenigvuldigingsfactoren'],['3','Basisgrootheden en grondeenheden in het SI'],['4','Grootheden en eenheden in het SI'],['5','Omrekenfactoren van eenheden'],['7','Waarden van enige constanten'],['8','Gegevens van metalen'],['10','Gegevens van vaste stoffen'],['11','Gegevens van vloeistoffen'],['12','Gegevens van gassen en dampen'],['15','Geluid'],['28','Fysica en milieu (B: stookwaarden)'],['30','De aarde'],['31','Zonnestelsel'],['35','Natuurkundeformules']],
};
export const constante=(k,nv)=>({...CONSTANTEN[k],...CONSTANTEN[k][niveau(nv).binas]});

/* ---------- getallen ---------- */
const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
export function nl(x,dec){
  if(!Number.isFinite(x))return '?';
  // heel kleine getallen in wetenschappelijke notatie: 5,0 · 10⁻⁵
  if(x!==0&&Math.abs(x)<0.001&&dec===undefined){const [m,e]=x.toExponential(2).split('e');return `${m.replace('.',',').replace(/,?0+$/,'')} · 10${String(Number(e)).split('').map(c=>SUP[c]).join('')}`;}
  // heel grote getallen (vanaf een miljard) ook: 2,4 · 10¹⁵
  if(Math.abs(x)>=1e9&&dec===undefined){const [m,e]=x.toExponential(2).split('e');return `${m.replace('.',',').replace(/,?0+$/,'')} · 10${String(Number(e)).split('').map(c=>SUP[c]).join('')}`;}
  if(dec===undefined){const a=Math.abs(x);dec=a>=100?0:a>=10?1:a>=1?2:a===0?0:Math.max(3,2-Math.floor(Math.log10(a)));}
  let s=(Math.round(x*10**dec)/10**dec).toFixed(dec);
  if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');
  const [h,d]=s.split('.');
  const hh=h.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  return d?`${hh},${d}`:hh;
}
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js (één punt is een decimaalteken, een eenheid erachter mag).
export const leesGetal=t=>leesGedeeld(t);
// Voor tussenstappen en het zoeken naar een denkfout: een vaste marge, zonder afrondregel. 0 is nooit goed bij een antwoord dat niet 0 is.
export const dichtbij=(x,doel,rel=0.015)=>Number.isFinite(x)&&(doel===0?Math.abs(x)<=1e-9:x!==0&&Math.abs(x-doel)<=rel*Math.abs(doel));
// Voor een uitkomst: goed afgerond (minstens twee cijfers) is ook goed; op het vmbo is de marge 5 %.
export const uitkomstGoed=(x,doel,nv,rel=0.015)=>getalGoed({antwoord:doel,tol:rel,niveau:niveau(nv).rang<3?'vmbo':'havo'},x);

/* ---------- formuleregister ---------- */
// Per formule: grootheden, vrijgemaakte vormen per notatie (basis gebruikt × en :), oplossers,
// vindplaats per Binas en examenstatus. 'examen' gaat over Binas havo/vwo tabel 35:
// kolom havo/vwo = 'havo/vwo', kolom vwo = 'vwo', kolom overige = 'overige'.
export const FORMULES={
  snelheid:{naam:'snelheid',vars:['s','v','t'],basis:'s',
    vorm:{
      basis:{s:'s = v × t',v:'v = s : t',t:'t = s : v'},
      kgt:{s:'s = v · t',v:'v = s / t',t:'t = s / v'},
      b7:{s:'s = v · t',v:'v = s / t',t:'t = s / v'}},
    fout:{basis:['v = t : s','t = v : s','s = v : t'],kgt:['v = t / s','t = v / s','s = v / t'],b7:['v = t / s','t = v / s','s = v / t']},
    los:{s:x=>x.v*x.t,v:x=>x.s/x.t,t:x=>x.s/x.v},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 1 en 2',b7:'tabel 35A1'},
    examen:{b7:'havo/vwo'}},
  versnelling:{naam:'versnelling',vars:['a','ve','vb','t'],basis:'a',
    vorm:{
      basis:{a:'a = (v<sub>eind</sub> − v<sub>begin</sub>) : t',t:'t = (v<sub>eind</sub> − v<sub>begin</sub>) : a',ve:'v<sub>eind</sub> = v<sub>begin</sub> + a × t'},
      kgt:{a:'a = (v<sub>e</sub> − v<sub>b</sub>) / t',t:'t = (v<sub>e</sub> − v<sub>b</sub>) / a',ve:'v<sub>e</sub> = v<sub>b</sub> + a · t'},
      b7:{a:'a = Δv / Δt',t:'Δt = Δv / a',ve:'v<sub>e</sub> = v<sub>b</sub> + a · Δt'}},
    fout:{basis:['a = t : (v<sub>eind</sub> − v<sub>begin</sub>)','a = v<sub>eind</sub> × t','t = a × (v<sub>eind</sub> − v<sub>begin</sub>)'],
      kgt:['a = t / (v<sub>e</sub> − v<sub>b</sub>)','a = v<sub>e</sub> · t','t = a · (v<sub>e</sub> − v<sub>b</sub>)'],
      b7:['a = Δt / Δv','a = v · Δt','Δt = a · Δv']},
    los:{a:x=>(x.ve-x.vb)/x.t,t:x=>(x.ve-x.vb)/x.a,ve:x=>x.vb+x.a*x.t},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 3',b7:'tabel 35A1'},
    examen:{b7:'havo/vwo'}},
  arbeid:{naam:'arbeid',vars:['W','F','s'],basis:'W',
    vorm:{
      basis:{W:'W = F × s',F:'F = W : s',s:'s = W : F'},
      kgt:{W:'W = F · s',F:'F = W / s',s:'s = W / F'},
      b7:{W:'W = F · s',F:'F = W / s',s:'s = W / F'}},
    fout:{basis:['W = F : s','F = s : W','s = F : W'],kgt:['W = F / s','F = s / W','s = F / W'],b7:['W = F / s','F = s / W','s = F / W']},
    los:{W:x=>x.F*x.s,F:x=>x.W/x.s,s:x=>x.W/x.F},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 11',b7:'tabel 35A4'},
    examen:{b7:'havo/vwo'}},
  zwaartekracht:{naam:'zwaartekracht (gewicht)',vars:['Fz','m','g'],basis:'Fz',
    vorm:{basis:{Fz:'F<sub>z</sub> = m × g',m:'m = F<sub>z</sub> : g'},kgt:{Fz:'F<sub>z</sub> = m · g',m:'m = F<sub>z</sub> / g'},b7:{Fz:'F<sub>z</sub> = m · g',m:'m = F<sub>z</sub> / g'}},
    fout:{basis:['F<sub>z</sub> = m : g','F<sub>z</sub> = g : m'],kgt:['F<sub>z</sub> = m / g','F<sub>z</sub> = g / m'],b7:['F<sub>z</sub> = m / g','F<sub>z</sub> = g / m']},
    los:{Fz:x=>x.m*x.g,m:x=>x.Fz/x.g},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 9',b7:'tabel 35A3'},
    examen:{b7:'havo/vwo'}},
};
const vf=(a,b)=>({basis:a,kgt:b,b7:b});
Object.assign(FORMULES,{
  dichtheid:{naam:'dichtheid',vars:['rho','m','V'],basis:'rho',
    vorm:vf({rho:'ρ = m : V',m:'m = ρ × V',V:'V = m : ρ'},{rho:'ρ = m / V',m:'m = ρ · V',V:'V = m / ρ'}),
    fout:vf(['ρ = V : m','m = ρ : V','V = ρ × m'],['ρ = V / m','m = ρ / V','V = ρ · m']),
    los:{rho:x=>x.m/x.V,m:x=>x.rho*x.V,V:x=>x.m/x.rho},
    binas:{basis:'tabel 7',kgt:'tabel 9, nr. 1',b7:'tabel 35C1'},examen:{b7:'havo/vwo'}},
  druk:{naam:'druk',vars:['p','F','A'],basis:'p',
    vorm:vf({p:'p = F : A',F:'F = p × A',A:'A = F : p'},{p:'p = F / A',F:'F = p · A',A:'A = F / p'}),
    fout:vf(['p = A : F','F = p : A','A = p × F'],['p = A / F','F = p / A','A = p · F']),
    los:{p:x=>x.F/x.A,F:x=>x.p*x.A,A:x=>x.F/x.p},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 10',b7:'tabel 35C1'},examen:{b7:'overige'}},
  vermogen:{naam:'vermogen (arbeid)',vars:['P','W','t'],basis:'P',
    vorm:vf({P:'P = W : t',W:'W = P × t',t:'t = W : P'},{P:'P = W / t',W:'W = P · t',t:'t = W / P'}),
    fout:vf(['P = t : W','W = P : t','t = P × W'],['P = t / W','W = P / t','t = P · W']),
    los:{P:x=>x.W/x.t,W:x=>x.P*x.t,t:x=>x.W/x.P},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 12',b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  energie:{naam:'energie en vermogen',vars:['E','P','t'],basis:'E',
    vorm:vf({E:'E = P × t',P:'P = E : t',t:'t = E : P'},{E:'E = P · t',P:'P = E / t',t:'t = E / P'}),
    fout:vf(['E = P : t','P = t : E','t = P × E'],['E = P / t','P = t / E','t = P · E']),
    los:{E:x=>x.P*x.t,P:x=>x.E/x.t,t:x=>x.E/x.P},
    binas:{basis:'tabel 9 en 10',kgt:'tabel 10, nr. 4 en tabel 12, nr. 3',b7:'tabel 35A4 en 35D1'},examen:{b7:'havo/vwo'}},
  elvermogen:{naam:'elektrisch vermogen',vars:['P','U','I'],basis:'P',
    vorm:vf({P:'P = U × I',U:'U = P : I',I:'I = P : U'},{P:'P = U · I',U:'U = P / I',I:'I = P / U'}),
    fout:vf(['P = U : I','U = I : P','I = U × P'],['P = U / I','U = I / P','I = U · P']),
    los:{P:x=>x.U*x.I,U:x=>x.P/x.I,I:x=>x.P/x.U},
    binas:{basis:'tabel 10',kgt:'tabel 12, nr. 2',b7:'tabel 35D1'},examen:{b7:'havo/vwo'}},
  weerstand:{naam:'weerstand (wet van Ohm)',vars:['R','U','I'],basis:{basis:'R',kgt:'R',b7:'U'},
    vorm:{basis:{R:'R = U : I',U:'U = I × R',I:'I = U : R'},kgt:{R:'R = U / I',U:'U = I · R',I:'I = U / R'},b7:{U:'U = I · R',R:'R = U / I',I:'I = U / R'}},
    fout:vf(['R = I : U','U = I : R','I = U × R'],['R = I / U','U = I / R','I = U · R']),
    los:{R:x=>x.U/x.I,U:x=>x.I*x.R,I:x=>x.U/x.R},
    binas:{basis:'tabel 10',kgt:'tabel 12, nr. 1',b7:'tabel 35D1'},examen:{b7:'havo/vwo'}},
  oppervlakte:{naam:'oppervlakte rechthoek',vars:['A','l','b'],basis:'A',hulp:true,
    vorm:vf({A:'A = l × b'},{A:'A = l · b'}),fout:vf(['A = l : b'],['A = l / b']),
    los:{A:x=>x.l*x.b},
    binas:{basis:'tabel 5',kgt:'tabel 5',b7:'tabel 36B'},examen:{b7:'wiskunde'}},
});
// Formules die niet in elke Binas staan: zonder 'basis' in vorm staan ze niet in de basis-Binas.
const dT=x=>x.dT??(x.Te-x.Tb);
const nut=x=>x.Enut??x.Eaf,opg=x=>x.Etot??x.Eop??x.Ein;
const kv=b=>({kgt:b,b7:b});
Object.assign(FORMULES,{
  warmte:{naam:'warmte (soortelijke warmte)',vars:['Q','m','c','Te','Tb','dT'],basis:'Q',
    vorm:{kgt:{Q:'Q = m · c · (T<sub>e</sub> − T<sub>b</sub>)',m:'m = Q / (c · (T<sub>e</sub> − T<sub>b</sub>))',Te:'T<sub>e</sub> = T<sub>b</sub> + Q / (m · c)'},
      b7:{Q:'Q = c · m · ΔT',m:'m = Q / (c · ΔT)',dT:'ΔT = Q / (c · m)'}},
    fout:{kgt:['Q = m · c / (T<sub>e</sub> − T<sub>b</sub>)','m = Q · c · (T<sub>e</sub> − T<sub>b</sub>)','T<sub>e</sub> = Q / (m · c)'],
      b7:['Q = c · m / ΔT','m = Q · c · ΔT','ΔT = c · m / Q']},
    los:{Q:x=>x.m*x.c*dT(x),m:x=>x.Q/(x.c*dT(x)),Te:x=>x.Tb+x.Q/(x.m*x.c),dT:x=>x.Q/(x.c*x.m)},
    binas:{kgt:'tabel 10, nr. 1',b7:'tabel 35C4'},examen:{b7:'havo/vwo'}},
  kinetisch:{naam:'kinetische energie (bewegingsenergie)',vars:['Ek','m','v'],basis:'Ek',
    vorm:{kgt:{Ek:'E<sub>k</sub> = 0,5 · m · v²',m:'m = E<sub>k</sub> / (0,5 · v²)',v:'v = √(E<sub>k</sub> / (0,5 · m))'},
      b7:{Ek:'E<sub>k</sub> = ½ · m · v²',m:'m = 2 · E<sub>k</sub> / v²',v:'v = √(2 · E<sub>k</sub> / m)'}},
    fout:{kgt:['E<sub>k</sub> = 0,5 · m · v','m = 0,5 · E<sub>k</sub> · v²','v = E<sub>k</sub> / (0,5 · m)'],
      b7:['E<sub>k</sub> = ½ · m · v','m = E<sub>k</sub> / (2 · v²)','v = 2 · E<sub>k</sub> / m']},
    los:{Ek:x=>0.5*x.m*x.v**2,m:x=>2*x.Ek/x.v**2,v:x=>Math.sqrt(2*x.Ek/x.m)},
    binas:{kgt:'tabel 7, nr. 13',b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  zwaarte:{naam:'zwaarte-energie',vars:['Ez','m','g','h'],basis:'Ez',
    vorm:kv({Ez:'E<sub>z</sub> = m · g · h',m:'m = E<sub>z</sub> / (g · h)',h:'h = E<sub>z</sub> / (m · g)'}),
    fout:kv(['E<sub>z</sub> = m · g / h','m = E<sub>z</sub> · g · h','h = m · g / E<sub>z</sub>']),
    los:{Ez:x=>x.m*x.g*x.h,m:x=>x.Ez/(x.g*x.h),h:x=>x.Ez/(x.m*x.g)},
    binas:{kgt:'tabel 7, nr. 14',b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  // Binas havo/vwo schrijft η = E_nuttig / E_in (een getal zonder eenheid). Het lab vraagt het rendement
  // op alle niveaus in procenten en schrijft daarom × 100% erbij.
  rendement:{naam:'rendement',vars:['eta','Enut','Etot','Eaf','Eop','Ein'],basis:'eta',
    vorm:{basis:{eta:'η = (E<sub>nuttig</sub> : E<sub>totaal</sub>) × 100%',Enut:'E<sub>nuttig</sub> = η × E<sub>totaal</sub> : 100%',Etot:'E<sub>totaal</sub> = E<sub>nuttig</sub> × 100% : η'},
      kgt:{eta:'η = E<sub>af</sub> / E<sub>op</sub> × 100%',Eaf:'E<sub>af</sub> = η · E<sub>op</sub> / 100%',Eop:'E<sub>op</sub> = E<sub>af</sub> / η × 100%'},
      b7:{eta:'η = E<sub>nuttig</sub> / E<sub>in</sub> × 100%',Enut:'E<sub>nuttig</sub> = η · E<sub>in</sub> / 100%',Ein:'E<sub>in</sub> = E<sub>nuttig</sub> / η × 100%'}},
    fout:{basis:['η = (E<sub>totaal</sub> : E<sub>nuttig</sub>) × 100%','E<sub>nuttig</sub> = E<sub>totaal</sub> : η × 100%','η = E<sub>nuttig</sub> × E<sub>totaal</sub> × 100%'],
      kgt:['η = E<sub>op</sub> / E<sub>af</sub> × 100%','E<sub>af</sub> = E<sub>op</sub> / η × 100%','η = E<sub>af</sub> · E<sub>op</sub> × 100%'],
      b7:['η = E<sub>in</sub> / E<sub>nuttig</sub> × 100%','E<sub>nuttig</sub> = E<sub>in</sub> / η × 100%','η = E<sub>nuttig</sub> · E<sub>in</sub> × 100%']},
    los:{eta:x=>nut(x)/opg(x)*100,Enut:x=>x.eta*opg(x)/100,Eaf:x=>x.eta*opg(x)/100,Etot:x=>nut(x)*100/x.eta,Eop:x=>nut(x)*100/x.eta,Ein:x=>nut(x)*100/x.eta},
    binas:{basis:'tabel 9',kgt:'tabel 10, nr. 5',b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  frequentie:{naam:'frequentie en trillingstijd',vars:['f','Tt'],basis:'f',
    vorm:vf({f:'f = 1 : T',Tt:'T = 1 : f'},{f:'f = 1 / T',Tt:'T = 1 / f'}),
    fout:vf(['f = T : 1','f = 1 × T','T = f : 1'],['f = T / 1','f = 1 · T','T = f / 1']),
    los:{f:x=>1/x.Tt,Tt:x=>1/x.f},
    binas:{basis:'tabel 8',kgt:'tabel 8, nr. 2 en 3',b7:'tabel 35B1'},examen:{b7:'havo/vwo'}},
});
// Derde reeks: kracht, moment en hefboom, capaciteit en lading, transformator, golven, lenzen.
// kaart = hoe de formule in Binas staat (als die niet als 'grootheid = …' geschreven is).
// tok = symbolen die in deze formule een andere grootheid zijn (f in de lenzenformule is de brandpuntsafstand).
const arm1=x=>x.l1??x.r1,arm2=x=>x.l2??x.r2,lad=x=>x.Cap??x.Ql,wp=x=>x.np??x.Np,ws=x=>x.ns??x.Ns;
Object.assign(FORMULES,{
  kracht:{naam:'kracht en versnelling',vars:['F','m','a'],basis:'F',
    vorm:{basis:{F:'F = m × a',m:'m = F : a',a:'a = F : m'},kgt:{F:'F = m · a',m:'m = F / a',a:'a = F / m'},
      b7:{F:'F<sub>res</sub> = m · a',m:'m = F<sub>res</sub> / a',a:'a = F<sub>res</sub> / m'}},
    fout:{basis:['F = m : a','m = F × a','a = m : F'],kgt:['F = m / a','m = F · a','a = m / F'],b7:['F<sub>res</sub> = m / a','m = F<sub>res</sub> · a','a = m / F<sub>res</sub>']},
    los:{F:x=>x.m*x.a,m:x=>x.F/x.a,a:x=>x.F/x.m},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 8',b7:'tabel 35A3'},examen:{b7:'havo/vwo'}},
  moment:{naam:'moment',vars:['M','F','l'],basis:'M',
    vorm:{basis:{M:'M = F × l',F:'F = M : l',l:'l = M : F'},kgt:{M:'M = F · l',F:'F = M / l',l:'l = M / F'}},
    fout:{basis:['M = F : l','F = M × l','l = F : M'],kgt:['M = F / l','F = M · l','l = F / M']},
    los:{M:x=>x.F*x.l,F:x=>x.M/x.l,l:x=>x.M/x.F},
    binas:{basis:'tabel 7',kgt:'tabel 7, nr. 15'},examen:{}},
  hefboom:{naam:'hefboom (evenwicht)',vars:['F1','F2','l1','l2','r1','r2'],basis:'F2',
    kaart:{basis:'F<sub>1</sub> × l<sub>1</sub> = F<sub>2</sub> × l<sub>2</sub>',kgt:'F<sub>1</sub> · l<sub>1</sub> = F<sub>2</sub> · l<sub>2</sub>',b7:'F<sub>1</sub> · r<sub>1</sub> = F<sub>2</sub> · r<sub>2</sub>'},
    vorm:{basis:{F2:'F<sub>2</sub> = F<sub>1</sub> × l<sub>1</sub> : l<sub>2</sub>',l2:'l<sub>2</sub> = F<sub>1</sub> × l<sub>1</sub> : F<sub>2</sub>',F1:'F<sub>1</sub> = F<sub>2</sub> × l<sub>2</sub> : l<sub>1</sub>'},
      kgt:{F2:'F<sub>2</sub> = F<sub>1</sub> · l<sub>1</sub> / l<sub>2</sub>',l2:'l<sub>2</sub> = F<sub>1</sub> · l<sub>1</sub> / F<sub>2</sub>',F1:'F<sub>1</sub> = F<sub>2</sub> · l<sub>2</sub> / l<sub>1</sub>'},
      b7:{F2:'F<sub>2</sub> = F<sub>1</sub> · r<sub>1</sub> / r<sub>2</sub>',r2:'r<sub>2</sub> = F<sub>1</sub> · r<sub>1</sub> / F<sub>2</sub>',F1:'F<sub>1</sub> = F<sub>2</sub> · r<sub>2</sub> / r<sub>1</sub>'}},
    fout:{basis:['F<sub>2</sub> = F<sub>1</sub> × l<sub>2</sub> : l<sub>1</sub>','F<sub>2</sub> = F<sub>1</sub> : l<sub>1</sub> × l<sub>2</sub>','l<sub>2</sub> = F<sub>2</sub> × l<sub>1</sub> : F<sub>1</sub>'],
      kgt:['F<sub>2</sub> = F<sub>1</sub> · l<sub>2</sub> / l<sub>1</sub>','F<sub>2</sub> = F<sub>1</sub> / (l<sub>1</sub> · l<sub>2</sub>)','l<sub>2</sub> = F<sub>2</sub> · l<sub>1</sub> / F<sub>1</sub>'],
      b7:['F<sub>2</sub> = F<sub>1</sub> · r<sub>2</sub> / r<sub>1</sub>','F<sub>2</sub> = F<sub>1</sub> / (r<sub>1</sub> · r<sub>2</sub>)','r<sub>2</sub> = F<sub>2</sub> · r<sub>1</sub> / F<sub>1</sub>']},
    los:{F2:x=>x.F1*arm1(x)/arm2(x),F1:x=>x.F2*arm2(x)/arm1(x),l2:x=>x.F1*arm1(x)/x.F2,r2:x=>x.F1*arm1(x)/x.F2},
    binas:{basis:'tabel 7 (evenwichtsvoorwaarde)',kgt:'tabel 7, nr. 15 en 16',b7:'tabel 35A7'},examen:{b7:'havo'}}, // ► in Binas: niet voor vwo
  lading:{naam:'capaciteit en lading',vars:['Cap','Ql','I','t'],basis:{basis:'Cap',kgt:'Cap',b7:'I'},tok:{Q:'Ql'},
    vorm:{basis:{Cap:'C = I × t',I:'I = C : t',t:'t = C : I'},kgt:{Cap:'C = I · t',I:'I = C / t',t:'t = C / I'},
      b7:{I:'I = Q / t',Ql:'Q = I · t',t:'t = Q / I'}},
    fout:{basis:['C = I : t','I = C × t','t = I : C'],kgt:['C = I / t','I = C · t','t = I / C'],b7:['I = Q · t','Q = I / t','t = I / Q']},
    los:{Cap:x=>x.I*x.t,Ql:x=>x.I*x.t,I:x=>lad(x)/x.t,t:x=>lad(x)/x.I},
    binas:{basis:'tabel 9',kgt:'tabel 10, nr. 3',b7:'tabel 35D1'},examen:{b7:'havo/vwo'}},
  transformator:{naam:'transformator',vars:['Up','Us','np','ns','Np','Ns'],basis:'Us',
    kaart:{kgt:'n<sub>p</sub> / n<sub>s</sub> = U<sub>p</sub> / U<sub>s</sub>',b7:'U<sub>p</sub> / U<sub>s</sub> = N<sub>p</sub> / N<sub>s</sub>'},
    vorm:{kgt:{Us:'U<sub>s</sub> = U<sub>p</sub> · n<sub>s</sub> / n<sub>p</sub>',Up:'U<sub>p</sub> = U<sub>s</sub> · n<sub>p</sub> / n<sub>s</sub>',ns:'n<sub>s</sub> = n<sub>p</sub> · U<sub>s</sub> / U<sub>p</sub>',np:'n<sub>p</sub> = n<sub>s</sub> · U<sub>p</sub> / U<sub>s</sub>'},
      b7:{Us:'U<sub>s</sub> = U<sub>p</sub> · N<sub>s</sub> / N<sub>p</sub>',Up:'U<sub>p</sub> = U<sub>s</sub> · N<sub>p</sub> / N<sub>s</sub>',Ns:'N<sub>s</sub> = N<sub>p</sub> · U<sub>s</sub> / U<sub>p</sub>',Np:'N<sub>p</sub> = N<sub>s</sub> · U<sub>p</sub> / U<sub>s</sub>'}},
    fout:{kgt:['U<sub>s</sub> = U<sub>p</sub> · n<sub>p</sub> / n<sub>s</sub>','n<sub>s</sub> = n<sub>p</sub> · U<sub>p</sub> / U<sub>s</sub>','U<sub>s</sub> = n<sub>s</sub> / (U<sub>p</sub> · n<sub>p</sub>)'],
      b7:['U<sub>s</sub> = U<sub>p</sub> · N<sub>p</sub> / N<sub>s</sub>','N<sub>s</sub> = N<sub>p</sub> · U<sub>p</sub> / U<sub>s</sub>','U<sub>s</sub> = N<sub>s</sub> / (U<sub>p</sub> · N<sub>p</sub>)']},
    los:{Us:x=>x.Up*ws(x)/wp(x),Up:x=>x.Us*wp(x)/ws(x),ns:x=>wp(x)*x.Us/x.Up,Ns:x=>wp(x)*x.Us/x.Up,np:x=>ws(x)*x.Up/x.Us,Np:x=>ws(x)*x.Up/x.Us},
    binas:{kgt:'tabel 12, nr. 8',b7:'tabel 35D4'},examen:{b7:'overige'}},
  golf:{naam:'golfsnelheid',vars:['v','f','lam'],basis:'v',
    vorm:{b7:{v:'v = f · λ',f:'f = v / λ',lam:'λ = v / f'}},
    fout:{b7:['v = f / λ','f = v · λ','λ = f / v']},
    los:{v:x=>x.f*x.lam,f:x=>x.v/x.lam,lam:x=>x.v/x.f},
    binas:{b7:'tabel 35B2'},examen:{b7:'havo/vwo'}},
  lens:{naam:'lenzenformule',vars:['fb','vv','bb'],basis:'bb',tok:{f:'fb',v:'vv',b:'bb'},
    kaart:{kgt:'1/f = 1/v + 1/b',b7:'1/f = 1/v + 1/b'},
    vorm:{kgt:{bb:'b = 1 / (1/f − 1/v)',fb:'f = 1 / (1/v + 1/b)',vv:'v = 1 / (1/f − 1/b)'},b7:{bb:'b = 1 / (1/f − 1/v)',fb:'f = 1 / (1/v + 1/b)',vv:'v = 1 / (1/f − 1/b)'}},
    fout:{kgt:['b = f − v','b = 1 / (1/f + 1/v)','f = v + b'],b7:['b = f − v','b = 1 / (1/f + 1/v)','f = v + b']},
    los:{bb:x=>1/(1/x.fb-1/x.vv),fb:x=>1/(1/x.vv+1/x.bb),vv:x=>1/(1/x.fb-1/x.bb)},
    binas:{kgt:'tabel 11, nr. 2',b7:'tabel 35B3'},examen:{b7:'overige'}},
});
// Vierde reeks: schakelingen, draadweerstand, vloeistofdruk, P = F · v en vergroting.
const rv=x=>x.Rv??x.Rtot;
Object.assign(FORMULES,{
  serie:{naam:'serieschakeling',vars:['Rv','Rtot','R1','R2'],basis:{basis:'Rv',kgt:'Rv',b7:'Rtot'},
    vorm:{basis:{Rv:'R<sub>v</sub> = R<sub>1</sub> + R<sub>2</sub>',R2:'R<sub>2</sub> = R<sub>v</sub> − R<sub>1</sub>'},kgt:{Rv:'R<sub>v</sub> = R<sub>1</sub> + R<sub>2</sub>',R2:'R<sub>2</sub> = R<sub>v</sub> − R<sub>1</sub>'},
      b7:{Rtot:'R<sub>tot</sub> = R<sub>1</sub> + R<sub>2</sub>',R2:'R<sub>2</sub> = R<sub>tot</sub> − R<sub>1</sub>'}},
    fout:{basis:['R<sub>v</sub> = R<sub>1</sub> × R<sub>2</sub>','R<sub>2</sub> = R<sub>v</sub> + R<sub>1</sub>'],kgt:['R<sub>v</sub> = R<sub>1</sub> · R<sub>2</sub>','R<sub>2</sub> = R<sub>v</sub> + R<sub>1</sub>'],b7:['R<sub>tot</sub> = R<sub>1</sub> · R<sub>2</sub>','R<sub>2</sub> = R<sub>tot</sub> + R<sub>1</sub>']},
    los:{Rv:x=>x.R1+x.R2,Rtot:x=>x.R1+x.R2,R2:x=>rv(x)-x.R1},
    binas:{basis:'tabel 10',kgt:'tabel 12, nr. 6',b7:'tabel 35D1'},examen:{b7:'havo/vwo'}},
  parallel:{naam:'parallelschakeling',vars:['Rv','Rtot','R1','R2'],basis:{kgt:'Rv',b7:'Rtot'},
    kaart:{kgt:'1/R<sub>v</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub>',b7:'1/R<sub>tot</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub>'},
    vorm:{kgt:{Rv:'R<sub>v</sub> = 1 / (1/R<sub>1</sub> + 1/R<sub>2</sub>)'},b7:{Rtot:'R<sub>tot</sub> = 1 / (1/R<sub>1</sub> + 1/R<sub>2</sub>)'}},
    fout:{kgt:['R<sub>v</sub> = R<sub>1</sub> + R<sub>2</sub>','R<sub>v</sub> = 1 / (R<sub>1</sub> + R<sub>2</sub>)'],b7:['R<sub>tot</sub> = R<sub>1</sub> + R<sub>2</sub>','R<sub>tot</sub> = 1 / (R<sub>1</sub> + R<sub>2</sub>)']},
    los:{Rv:x=>1/(1/x.R1+1/x.R2),Rtot:x=>1/(1/x.R1+1/x.R2)},
    binas:{kgt:'tabel 12, nr. 7',b7:'tabel 35D1'},examen:{b7:'havo/vwo'}},
  draad:{naam:'draadweerstand',vars:['R','rhoR','l','A'],basis:'R',tok:{'ρ':'rhoR'},
    kaart:{b7:'ρ = R · A / l'},
    vorm:kv({R:'R = ρ · l / A',l:'l = R · A / ρ',A:'A = ρ · l / R'}),
    fout:kv(['R = ρ · A / l','l = ρ · A / R','A = R · l / ρ']),
    los:{R:x=>x.rhoR*x.l/x.A,l:x=>x.R*x.A/x.rhoR,A:x=>x.rhoR*x.l/x.R},
    binas:{kgt:'tabel 12, nr. 4',b7:'tabel 35D1'},examen:{b7:'havo/vwo'}},
  vloeistofdruk:{naam:'vloeistofdruk',vars:['p','rho','g','h'],basis:'p',
    vorm:{kgt:{p:'p = ρ · h · g',h:'h = p / (ρ · g)'},b7:{p:'p = ρ · g · h',h:'h = p / (ρ · g)'}},
    fout:{kgt:['p = ρ · g / h','h = p · ρ · g'],b7:['p = ρ · g / h','h = p · ρ · g']},
    los:{p:x=>x.rho*x.g*x.h,h:x=>x.p/(x.rho*x.g)},
    binas:{kgt:'tabel 9, nr. 3',b7:'tabel 35C2'},examen:{b7:'overige'}},
  vermogenFv:{naam:'vermogen (kracht en snelheid)',vars:['P','F','v'],basis:'P',
    vorm:{b7:{P:'P = F · v',F:'F = P / v',v:'v = P / F'}},fout:{b7:['P = F / v','F = P · v','v = F / P']},
    los:{P:x=>x.F*x.v,F:x=>x.P/x.v,v:x=>x.P/x.F},
    binas:{b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  vergroting:{naam:'lineaire vergroting',vars:['N','bb','vv'],basis:'N',tok:{b:'bb',v:'vv'},
    vorm:kv({N:'N<sub>lin</sub> = b / v'}),fout:kv(['N<sub>lin</sub> = v / b','N<sub>lin</sub> = b · v']),
    los:{N:x=>x.bb/x.vv},
    binas:{kgt:'tabel 11, nr. 3',b7:'tabel 35B3'},examen:{b7:'overige'}},
});
// Vijfde reeks: chemische energie, veerconstante, gravitatie (havo/vwo) en de wet van Boyle (kgt).
Object.assign(FORMULES,{
  chemischV:{naam:'chemische energie (per volume)',vars:['Ech','rV','V'],basis:'Ech',
    vorm:{b7:{Ech:'E<sub>ch</sub> = r<sub>V</sub> · V',V:'V = E<sub>ch</sub> / r<sub>V</sub>'}},fout:{b7:['E<sub>ch</sub> = r<sub>V</sub> / V','V = E<sub>ch</sub> · r<sub>V</sub>']},
    los:{Ech:x=>x.rV*x.V,V:x=>x.Ech/x.rV},binas:{b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  chemischM:{naam:'chemische energie (per massa)',vars:['Ech','rm','m'],basis:'Ech',
    vorm:{b7:{Ech:'E<sub>ch</sub> = r<sub>m</sub> · m',m:'m = E<sub>ch</sub> / r<sub>m</sub>'}},fout:{b7:['E<sub>ch</sub> = r<sub>m</sub> / m','m = E<sub>ch</sub> · r<sub>m</sub>']},
    los:{Ech:x=>x.rm*x.m,m:x=>x.Ech/x.rm},binas:{b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  veer:{naam:'veerconstante',vars:['Cv','F','u'],basis:'Cv',tok:{C:'Cv'},
    vorm:{b7:{Cv:'C = F / u',F:'F = C · u',u:'u = F / C'}},fout:{b7:['C = F · u','F = C / u','u = C / F']},
    los:{Cv:x=>x.F/x.u,F:x=>x.Cv*x.u,u:x=>x.F/x.Cv},binas:{b7:'tabel 35A6'},examen:{b7:'havo/vwo'}},
  gravitatie:{naam:'gravitatiekracht',vars:['Fg','G','m','Mp','r'],basis:'Fg',tok:{M:'Mp'},
    vorm:{b7:{Fg:'F<sub>g</sub> = G · m · M / r²',m:'m = F<sub>g</sub> · r² / (G · M)',r:'r = √(G · m · M / F<sub>g</sub>)'}},
    fout:{b7:['F<sub>g</sub> = G · m · M / r','F<sub>g</sub> = G · m · M · r²','r = G · m · M / F<sub>g</sub>']},
    los:{Fg:x=>x.G*x.m*x.Mp/x.r**2,m:x=>x.Fg*x.r**2/(x.G*x.Mp),r:x=>Math.sqrt(x.G*x.m*x.Mp/x.Fg)},binas:{b7:'tabel 35A5'},examen:{b7:'havo/vwo'}},
  boyle:{naam:'wet van Boyle',vars:['p1','p2','V1','V2'],basis:'p2',
    kaart:{kgt:'p · V = constant'},
    vorm:{kgt:{p2:'p<sub>2</sub> = p<sub>1</sub> · V<sub>1</sub> / V<sub>2</sub>',V2:'V<sub>2</sub> = p<sub>1</sub> · V<sub>1</sub> / p<sub>2</sub>'}},
    fout:{kgt:['p<sub>2</sub> = p<sub>1</sub> · V<sub>2</sub> / V<sub>1</sub>','V<sub>2</sub> = p<sub>2</sub> · V<sub>1</sub> / p<sub>1</sub>']},
    los:{p2:x=>x.p1*x.V1/x.V2,V2:x=>x.p1*x.V1/x.p2},binas:{kgt:'tabel 9, nr. 2'},examen:{}},
});

// Zesde reeks: eenparig versnelde beweging (kgt en havo/vwo) en omtreksnelheid (kgt).
Object.assign(FORMULES,{
  eenparig:{naam:'eenparig versnelde beweging',vars:['s','vb','a','t'],basis:'s',
    kaart:{kgt:'s<sub>e</sub> = v<sub>b</sub> · t + ½ · a · t²',b7:'x(t) = x₀ + v₀ · t + ½ · a · t²'},
    vorm:{kgt:{s:'s = v<sub>b</sub> · t + ½ · a · t²',a:'a = 2 · (s − v<sub>b</sub> · t) / t²'},
      b7:{s:'s = v<sub>b</sub> · t + ½ · a · t²',a:'a = 2 · (s − v<sub>b</sub> · t) / t²'}},
    fout:{kgt:['s = v<sub>b</sub> · t + a · t²','s = v<sub>b</sub> + ½ · a · t²','a = (s − v<sub>b</sub> · t) / t²'],
      b7:['s = v<sub>b</sub> · t + a · t²','s = v<sub>b</sub> + ½ · a · t²','a = (s − v<sub>b</sub> · t) / t²']},
    los:{s:x=>x.vb*x.t+0.5*x.a*x.t**2,a:x=>2*(x.s-x.vb*x.t)/x.t**2},binas:{kgt:'tabel 7, nr. 4',b7:'tabel 35A1'},examen:{b7:'overige'}},
  omtrek:{naam:'omtreksnelheid',vars:['v','d','n'],basis:'v',
    vorm:{kgt:{v:'v = π · d · n / 60',d:'d = 60 · v / (π · n)',n:'n = 60 · v / (π · d)'}},
    fout:{kgt:['v = π · d · n','v = d · n / 60','n = π · d · v / 60']},
    los:{v:x=>Math.PI*x.d*x.n/60,d:x=>60*x.v/(Math.PI*x.n),n:x=>60*x.v/(Math.PI*x.d)},binas:{kgt:'tabel 7, nr. 6'},examen:{}},
  // havo/vwo 35A4, kolom vwo: voor havo staat de formule wel in Binas, maar is het geen examenformule
  arbeidHoek:{naam:'arbeid onder een hoek',vars:['W','F','s','alfa'],basis:'W',
    vorm:{b7:{W:'W = F · s · cos α',F:'F = W / (s · cos α)',s:'s = W / (F · cos α)'}},
    fout:{b7:['W = F · s · sin α','W = F · s / cos α','F = W · cos α / s']},
    los:{W:x=>x.F*x.s*Math.cos(x.alfa*Math.PI/180),F:x=>x.W/(x.s*Math.cos(x.alfa*Math.PI/180)),s:x=>x.W/(x.F*Math.cos(x.alfa*Math.PI/180))},
    binas:{b7:'tabel 35A4'},examen:{b7:'vwo'}},
});

// Zevende reeks: havo/vwo-mechanica (Binas 7e editie, tabel 35A2, A3, A4 en B1; kolommen op de pagina gecontroleerd).
Object.assign(FORMULES,{
  baan:{naam:'baansnelheid',vars:['v','rc','To'],basis:'v',tok:{r:'rc',T:'To'},
    vorm:{b7:{v:'v = 2π · r / T',rc:'r = v · T / (2π)',To:'T = 2π · r / v'}},
    fout:{b7:['v = π · r / T','v = 2π · r · T','T = v / (2π · r)']},
    los:{v:x=>2*Math.PI*x.rc/x.To,rc:x=>x.v*x.To/(2*Math.PI),To:x=>2*Math.PI*x.rc/x.v},binas:{b7:'tabel 35A2'},examen:{b7:'havo/vwo'}},
  mpz:{naam:'middelpuntzoekende kracht',vars:['Fmpz','m','v','rc'],basis:'Fmpz',tok:{r:'rc'},
    vorm:{b7:{Fmpz:'F<sub>mpz</sub> = m · v² / r',m:'m = F<sub>mpz</sub> · r / v²',v:'v = √(F<sub>mpz</sub> · r / m)',rc:'r = m · v² / F<sub>mpz</sub>'}},
    fout:{b7:['F<sub>mpz</sub> = m · v / r','F<sub>mpz</sub> = m · v² · r','v = F<sub>mpz</sub> · r / m']},
    los:{Fmpz:x=>x.m*x.v**2/x.rc,m:x=>x.Fmpz*x.rc/x.v**2,v:x=>Math.sqrt(x.Fmpz*x.rc/x.m),rc:x=>x.m*x.v**2/x.Fmpz},binas:{b7:'tabel 35A2'},examen:{b7:'havo/vwo'}},
  veerEnergie:{naam:'veerenergie',vars:['Ev','Cv','u'],basis:'Ev',tok:{C:'Cv'},
    vorm:{b7:{Ev:'E<sub>v</sub> = ½ · C · u²',Cv:'C = 2 · E<sub>v</sub> / u²',u:'u = √(2 · E<sub>v</sub> / C)'}},
    fout:{b7:['E<sub>v</sub> = ½ · C · u','E<sub>v</sub> = C · u²','u = 2 · E<sub>v</sub> / C']},
    los:{Ev:x=>0.5*x.Cv*x.u**2,Cv:x=>2*x.Ev/x.u**2,u:x=>Math.sqrt(2*x.Ev/x.Cv)},binas:{b7:'tabel 35A4'},examen:{b7:'vwo'}},
  massaVeer:{naam:'massa-veersysteem',vars:['Tt','m','Cv'],basis:'Tt',tok:{C:'Cv'},
    vorm:{b7:{Tt:'T = 2π · √(m / C)',m:'m = C · T² / (4π²)',Cv:'C = 4π² · m / T²'}},
    fout:{b7:['T = 2π · √(C / m)','T = 2π · m / C','m = C · T / (2π)']},
    los:{Tt:x=>2*Math.PI*Math.sqrt(x.m/x.Cv),m:x=>x.Cv*x.Tt**2/(4*Math.PI**2),Cv:x=>4*Math.PI**2*x.m/x.Tt**2},binas:{b7:'tabel 35B1'},examen:{b7:'havo/vwo'}},
  impuls:{naam:'impuls',vars:['pi','m','v'],basis:'pi',tok:{p:'pi'},
    vorm:{b7:{pi:'p = m · v',m:'m = p / v',v:'v = p / m'}},
    fout:{b7:['p = m / v','m = p · v','v = m / p']},
    los:{pi:x=>x.m*x.v,m:x=>x.pi/x.v,v:x=>x.pi/x.m},binas:{b7:'tabel 35A3'},examen:{b7:'overige'}},
});

// Achtste reeks: tandwieloverbrenging (alleen kgt, tabel 7 nr. 7; op de pagina gecontroleerd). z = aantal tanden.
const sb=(a,i)=>`${a}<sub>${i}</sub>`;
Object.assign(FORMULES,{
  tandwielZ:{naam:'tandwieloverbrenging (tanden)',vars:['n1','n2','z1','z2'],basis:'n2',
    kaart:{kgt:`${sb('n',1)} · ${sb('z',1)} = ${sb('n',2)} · ${sb('z',2)}`},
    vorm:{kgt:{n2:`${sb('n',2)} = ${sb('n',1)} · ${sb('z',1)} / ${sb('z',2)}`,n1:`${sb('n',1)} = ${sb('n',2)} · ${sb('z',2)} / ${sb('z',1)}`,z2:`${sb('z',2)} = ${sb('n',1)} · ${sb('z',1)} / ${sb('n',2)}`}},
    fout:{kgt:[`${sb('n',2)} = ${sb('n',1)} · ${sb('z',2)} / ${sb('z',1)}`,`${sb('n',2)} = ${sb('z',1)} / (${sb('n',1)} · ${sb('z',2)})`,`${sb('z',2)} = ${sb('n',2)} · ${sb('z',1)} / ${sb('n',1)}`]},
    los:{n2:x=>x.n1*x.z1/x.z2,n1:x=>x.n2*x.z2/x.z1,z2:x=>x.n1*x.z1/x.n2},binas:{kgt:'tabel 7, nr. 7'},examen:{}},
  tandwielD:{naam:'overbrenging met een riem of ketting (diameter)',vars:['n1','n2','d1','d2'],basis:'n2',
    kaart:{kgt:`${sb('n',1)} · ${sb('d',1)} = ${sb('n',2)} · ${sb('d',2)}`},
    vorm:{kgt:{n2:`${sb('n',2)} = ${sb('n',1)} · ${sb('d',1)} / ${sb('d',2)}`,n1:`${sb('n',1)} = ${sb('n',2)} · ${sb('d',2)} / ${sb('d',1)}`,d2:`${sb('d',2)} = ${sb('n',1)} · ${sb('d',1)} / ${sb('n',2)}`}},
    fout:{kgt:[`${sb('n',2)} = ${sb('n',1)} · ${sb('d',2)} / ${sb('d',1)}`,`${sb('n',2)} = ${sb('d',1)} / (${sb('n',1)} · ${sb('d',2)})`,`${sb('d',2)} = ${sb('n',2)} · ${sb('d',1)} / ${sb('n',1)}`]},
    los:{n2:x=>x.n1*x.d1/x.d2,n1:x=>x.n2*x.d2/x.d1,d2:x=>x.n1*x.d1/x.n2},binas:{kgt:'tabel 7, nr. 7'},examen:{}},
});

// Negende reeks: havo/vwo-mechanica deel 2 (Binas 7e editie, 35A3 en 35A4; kolommen op de pagina gecontroleerd).
Object.assign(FORMULES,{
  wrijving:{naam:'maximale schuifwrijvingskracht',vars:['Fw','fw','Fn'],basis:'Fw',tok:{f:'fw'},
    vorm:{b7:{Fw:'F<sub>w,s,max</sub> = f · F<sub>n</sub>',Fn:'F<sub>n</sub> = F<sub>w,s,max</sub> / f'}},
    fout:{b7:['F<sub>w,s,max</sub> = F<sub>n</sub> / f','F<sub>w,s,max</sub> = f / F<sub>n</sub>','F<sub>n</sub> = f · F<sub>w,s,max</sub>']},
    los:{Fw:x=>x.fw*x.Fn,Fn:x=>x.Fw/x.fw},binas:{b7:'tabel 35A3'},examen:{b7:'vwo'}},
  luchtweerstand:{naam:'luchtweerstand',vars:['Fl','rho','Cw','A','v'],basis:'Fl',
    vorm:{b7:{Fl:'F<sub>w,l</sub> = ½ · ρ · C<sub>w</sub> · A · v²',v:'v = √(2 · F<sub>w,l</sub> / (ρ · C<sub>w</sub> · A))',A:'A = 2 · F<sub>w,l</sub> / (ρ · C<sub>w</sub> · v²)'}},
    fout:{b7:['F<sub>w,l</sub> = ½ · ρ · C<sub>w</sub> · A · v','F<sub>w,l</sub> = ρ · C<sub>w</sub> · A · v²','v = 2 · F<sub>w,l</sub> / (ρ · C<sub>w</sub> · A)']},
    los:{Fl:x=>0.5*x.rho*x.Cw*x.A*x.v**2,v:x=>Math.sqrt(2*x.Fl/(x.rho*x.Cw*x.A)),A:x=>2*x.Fl/(x.rho*x.Cw*x.v**2)},binas:{b7:'tabel 35A3'},examen:{b7:'vwo'}},
  // het lab rekent met de grootte: bij remmen is ΔE_k negatief, de remkracht verricht dan negatieve arbeid
  arbeidEk:{naam:'arbeid en bewegingsenergie',vars:['Wtot','dEk'],basis:'Wtot',
    vorm:{b7:{Wtot:'W<sub>tot</sub> = ΔE<sub>k</sub>',dEk:'ΔE<sub>k</sub> = W<sub>tot</sub>'}},
    fout:{b7:['W<sub>tot</sub> = ½ · ΔE<sub>k</sub>','W<sub>tot</sub> = 2 · ΔE<sub>k</sub>']},
    los:{Wtot:x=>x.dEk,dEk:x=>x.Wtot},binas:{b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  wind:{naam:'windvermogen',vars:['P','rho','A','v'],basis:'P',
    vorm:{b7:{P:'P = ½ · ρ · A · v³',v:'v = ∛(2 · P / (ρ · A))'}},
    fout:{b7:['P = ½ · ρ · A · v²','P = ρ · A · v³','v = 2 · P / (ρ · A)']},
    los:{P:x=>0.5*x.rho*x.A*x.v**3,v:x=>Math.cbrt(2*x.P/(x.rho*x.A))},binas:{b7:'tabel 35A4'},examen:{b7:'overige'}},
});

// Tiende reeks: warmte uitwisselen tussen twee voorwerpen. Q = m · c · ΔT per voorwerp, met eigen grootheden (index 1 = warm, 2 = koud).
// afgeleid: staat als toepassing van Q = m · c · ΔT in Binas, niet als losse regel; niet op de formulekaart.
Object.assign(FORMULES,{
  balans:{naam:'warmte uitwisselen (Q_op = Q_af)',vars:['Qop','Qaf'],basis:'Qop',
    kaart:{b7:'E<sub>tot,in</sub> = E<sub>tot,uit</sub>'},
    vorm:{kgt:{Qop:'Q<sub>op</sub> = Q<sub>af</sub>',Qaf:'Q<sub>af</sub> = Q<sub>op</sub>'},b7:{Qop:'Q<sub>op</sub> = Q<sub>af</sub>',Qaf:'Q<sub>af</sub> = Q<sub>op</sub>'}},
    fout:{kgt:['Q<sub>op</sub> = 2 · Q<sub>af</sub>','Q<sub>op</sub> = ½ · Q<sub>af</sub>'],b7:['Q<sub>op</sub> = 2 · Q<sub>af</sub>','Q<sub>op</sub> = ½ · Q<sub>af</sub>']},
    los:{Qop:x=>x.Qaf,Qaf:x=>x.Qop},binas:{kgt:'tabel 10',b7:'tabel 35A4'},examen:{b7:'havo/vwo'}},
  warmteAf:{naam:'afgestane warmte (warm voorwerp)',vars:['Qaf','m1','c1','T1','Te'],basis:'Qaf',afgeleid:true,hulp:true,
    vorm:{kgt:{Qaf:'Q<sub>af</sub> = m<sub>1</sub> · c<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>)',c1:'c<sub>1</sub> = Q<sub>af</sub> / (m<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>))',m1:'m<sub>1</sub> = Q<sub>af</sub> / (c<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>))'},
      b7:{Qaf:'Q<sub>af</sub> = c<sub>1</sub> · m<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>)',c1:'c<sub>1</sub> = Q<sub>af</sub> / (m<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>))',m1:'m<sub>1</sub> = Q<sub>af</sub> / (c<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>))'}},
    fout:{kgt:['Q<sub>af</sub> = m<sub>1</sub> · c<sub>1</sub> · (T<sub>e</sub> − T<sub>2</sub>)','c<sub>1</sub> = Q<sub>af</sub> · m<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>)','c<sub>1</sub> = Q<sub>af</sub> / (m<sub>1</sub> · T<sub>1</sub>)'],
      b7:['Q<sub>af</sub> = c<sub>1</sub> · m<sub>1</sub> · (T<sub>e</sub> − T<sub>2</sub>)','c<sub>1</sub> = Q<sub>af</sub> · m<sub>1</sub> · (T<sub>1</sub> − T<sub>e</sub>)','c<sub>1</sub> = Q<sub>af</sub> / (m<sub>1</sub> · T<sub>1</sub>)']},
    los:{Qaf:x=>x.m1*x.c1*(x.T1-x.Te),c1:x=>x.Qaf/(x.m1*(x.T1-x.Te)),m1:x=>x.Qaf/(x.c1*(x.T1-x.Te))},binas:{kgt:'tabel 10, nr. 1',b7:'tabel 35C4'},examen:{b7:'havo/vwo'}},
  warmteOp:{naam:'opgenomen warmte (koud voorwerp)',vars:['Qop','m2','c2','T2','Te'],basis:'Qop',afgeleid:true,hulp:true,
    vorm:{kgt:{Qop:'Q<sub>op</sub> = m<sub>2</sub> · c<sub>2</sub> · (T<sub>e</sub> − T<sub>2</sub>)',m2:'m<sub>2</sub> = Q<sub>op</sub> / (c<sub>2</sub> · (T<sub>e</sub> − T<sub>2</sub>))',c2:'c<sub>2</sub> = Q<sub>op</sub> / (m<sub>2</sub> · (T<sub>e</sub> − T<sub>2</sub>))'},
      b7:{Qop:'Q<sub>op</sub> = c<sub>2</sub> · m<sub>2</sub> · (T<sub>e</sub> − T<sub>2</sub>)',m2:'m<sub>2</sub> = Q<sub>op</sub> / (c<sub>2</sub> · (T<sub>e</sub> − T<sub>2</sub>))',c2:'c<sub>2</sub> = Q<sub>op</sub> / (m<sub>2</sub> · (T<sub>e</sub> − T<sub>2</sub>))'}},
    fout:{kgt:['Q<sub>op</sub> = m<sub>2</sub> · c<sub>2</sub> · (T<sub>1</sub> − T<sub>e</sub>)','m<sub>2</sub> = Q<sub>op</sub> · c<sub>2</sub> · (T<sub>e</sub> − T<sub>2</sub>)','m<sub>2</sub> = Q<sub>op</sub> / (c<sub>2</sub> · T<sub>e</sub>)'],
      b7:['Q<sub>op</sub> = c<sub>2</sub> · m<sub>2</sub> · (T<sub>1</sub> − T<sub>e</sub>)','m<sub>2</sub> = Q<sub>op</sub> · c<sub>2</sub> · (T<sub>e</sub> − T<sub>2</sub>)','m<sub>2</sub> = Q<sub>op</sub> / (c<sub>2</sub> · T<sub>e</sub>)']},
    los:{Qop:x=>x.m2*x.c2*(x.Te-x.T2),m2:x=>x.Qop/(x.c2*(x.Te-x.T2)),c2:x=>x.Qop/(x.m2*(x.Te-x.T2))},binas:{kgt:'tabel 10, nr. 1',b7:'tabel 35C4'},examen:{b7:'havo/vwo'}},
  // alleen vwo, moeilijk: eindtemperatuur uit c₁ · m₁ · (T₁ − T_e) = c₂ · m₂ · (T_e − T₂); staat niet in Binas
  mengTe:{naam:'eindtemperatuur na mengen (zelf afleiden)',vars:['Te','m1','c1','T1','m2','c2','T2'],basis:'Te',afgeleid:true,hulp:true,
    vorm:{b7:{Te:'T<sub>e</sub> = (c<sub>1</sub> · m<sub>1</sub> · T<sub>1</sub> + c<sub>2</sub> · m<sub>2</sub> · T<sub>2</sub>) / (c<sub>1</sub> · m<sub>1</sub> + c<sub>2</sub> · m<sub>2</sub>)'}},
    fout:{b7:['T<sub>e</sub> = (T<sub>1</sub> + T<sub>2</sub>) / 2','T<sub>e</sub> = (m<sub>1</sub> · T<sub>1</sub> + m<sub>2</sub> · T<sub>2</sub>) / (c<sub>1</sub> · m<sub>1</sub> + c<sub>2</sub> · m<sub>2</sub>)','T<sub>e</sub> = (c<sub>1</sub> · m<sub>1</sub> · T<sub>1</sub> − c<sub>2</sub> · m<sub>2</sub> · T<sub>2</sub>) / (c<sub>1</sub> · m<sub>1</sub> − c<sub>2</sub> · m<sub>2</sub>)']},
    los:{Te:x=>(x.c1*x.m1*x.T1+x.c2*x.m2*x.T2)/(x.c1*x.m1+x.c2*x.m2)},binas:{b7:'zelf afleiden uit Q_op = Q_af (35C4)'},examen:{b7:'vwo'}},
});

// Elfde reeks: straling en kernfysica (Binas 7e editie 35E1–E3; kolommen op de pagina gecontroleerd).
Object.assign(FORMULES,{
  halveringen:{naam:'aantal halveringstijden',vars:['nh','t','th'],basis:'nh',tok:{n:'nh'},
    vorm:{b7:{nh:'n = t / t<sub>½</sub>',t:'t = n · t<sub>½</sub>',th:'t<sub>½</sub> = t / n'}},
    fout:{b7:['n = t<sub>½</sub> / t','n = t · t<sub>½</sub>','t<sub>½</sub> = t · n']},
    los:{nh:x=>x.t/x.th,t:x=>x.nh*x.th,th:x=>x.t/x.nh},binas:{b7:'tabel 35E3'},examen:{b7:'havo/vwo'}},
  halvering:{naam:'aantal moederkernen',vars:['Nk','N0','nh'],basis:'Nk',tok:{N:'Nk',n:'nh'},
    vorm:{b7:{Nk:'N = N<sub>0</sub> · (½)<sup>n</sup>',N0:'N<sub>0</sub> = N / (½)<sup>n</sup>'}},
    fout:{b7:['N = N<sub>0</sub> · ½ · n','N = N<sub>0</sub> / (½)<sup>n</sup>','N<sub>0</sub> = N · (½)<sup>n</sup>']},
    los:{Nk:x=>x.N0*0.5**x.nh,N0:x=>x.Nk/0.5**x.nh},binas:{b7:'tabel 35E3'},examen:{b7:'havo/vwo'}},
  activiteitHalf:{naam:'activiteit na een tijd',vars:['Aa','A0','nh'],basis:'Aa',tok:{A:'Aa',n:'nh'},
    vorm:{b7:{Aa:'A = A<sub>0</sub> · (½)<sup>n</sup>',A0:'A<sub>0</sub> = A / (½)<sup>n</sup>'}},
    fout:{b7:['A = A<sub>0</sub> · ½ · n','A = A<sub>0</sub> / (½)<sup>n</sup>','A<sub>0</sub> = A · (½)<sup>n</sup>']},
    los:{Aa:x=>x.A0*0.5**x.nh,A0:x=>x.Aa/0.5**x.nh},binas:{b7:'tabel 35E3'},examen:{b7:'havo/vwo'}},
  dosis:{naam:'stralingsdosis',vars:['Dd','E','m'],basis:'Dd',tok:{D:'Dd'},
    vorm:{b7:{Dd:'D = E / m',E:'E = D · m',m:'m = E / D'}},
    fout:{b7:['D = E · m','D = m / E','E = D / m']},
    los:{Dd:x=>x.E/x.m,E:x=>x.Dd*x.m,m:x=>x.E/x.Dd},binas:{b7:'tabel 35E3'},examen:{b7:'havo/vwo'}},
  dosisEq:{naam:'dosisequivalent',vars:['Hd','wR','Dd'],basis:'Hd',tok:{H:'Hd',D:'Dd'},
    vorm:{b7:{Hd:'H = w<sub>R</sub> · D',Dd:'D = H / w<sub>R</sub>'}},
    fout:{b7:['H = D / w<sub>R</sub>','H = w<sub>R</sub> / D','D = H · w<sub>R</sub>']},
    los:{Hd:x=>x.wR*x.Dd,Dd:x=>x.Hd/x.wR},binas:{b7:'tabel 35E3'},examen:{b7:'havo/vwo'}},
  foton:{naam:'energie van een foton',vars:['Ef','hP','f'],basis:'Ef',tok:{h:'hP'},
    vorm:{b7:{Ef:'E<sub>f</sub> = h · f',f:'f = E<sub>f</sub> / h'}},
    fout:{b7:['E<sub>f</sub> = h / f','E<sub>f</sub> = f / h','f = h · E<sub>f</sub>']},
    los:{Ef:x=>x.hP*x.f,f:x=>x.Ef/x.hP},binas:{b7:'tabel 35E2'},examen:{b7:'havo/vwo'}},
  wienwet:{naam:'wet van Wien',vars:['lmax','T','kW'],basis:'lmax',tok:{T:'T'},
    vorm:{b7:{lmax:'λ<sub>max</sub> = k<sub>W</sub> / T',T:'T = k<sub>W</sub> / λ<sub>max</sub>'}},
    kaart:{b7:'λ<sub>max</sub> · T = k<sub>W</sub>'},
    fout:{b7:['λ<sub>max</sub> = k<sub>W</sub> · T','λ<sub>max</sub> = T / k<sub>W</sub>','T = λ<sub>max</sub> / k<sub>W</sub>']},
    los:{lmax:x=>x.kW/x.T,T:x=>x.kW/x.lmax},binas:{b7:'tabel 35E1'},examen:{b7:'havo/vwo'}},
  massaEnergie:{naam:'massa-energierelatie',vars:['E','m','cl'],basis:'E',tok:{c:'cl'},
    vorm:{b7:{E:'E = m · c²',m:'m = E / c²'}},
    fout:{b7:['E = m · c','E = ½ · m · c²','m = E · c²']},
    los:{E:x=>x.m*x.cl**2,m:x=>x.E/x.cl**2},binas:{b7:'tabel 35E3'},examen:{b7:'vwo'}},
});

// Twaalfde reeks: vwo-formules voor velden, straling en golven (Binas 7e editie 35B2, B4, D2, D3, E1, E2; kolom vwo op de pagina gecontroleerd).
Object.assign(FORMULES,{
  lorentzI:{naam:'lorentzkracht op een stroomdraad',vars:['FL','Bm','I','l'],basis:'FL',tok:{B:'Bm'},
    vorm:{b7:{FL:'F<sub>L</sub> = B · I · l',Bm:'B = F<sub>L</sub> / (I · l)',I:'I = F<sub>L</sub> / (B · l)',l:'l = F<sub>L</sub> / (B · I)'}},
    fout:{b7:['F<sub>L</sub> = B · I / l','F<sub>L</sub> = I · l / B','B = F<sub>L</sub> · I · l']},
    los:{FL:x=>x.Bm*x.I*x.l,Bm:x=>x.FL/(x.I*x.l),I:x=>x.FL/(x.Bm*x.l),l:x=>x.FL/(x.Bm*x.I)},binas:{b7:'tabel 35D3'},examen:{b7:'vwo'}},
  lorentzQ:{naam:'lorentzkracht op een geladen deeltje',vars:['FL','Bm','qd','v'],basis:'FL',tok:{B:'Bm',q:'qd'},
    vorm:{b7:{FL:'F<sub>L</sub> = B · q · v',v:'v = F<sub>L</sub> / (B · q)',Bm:'B = F<sub>L</sub> / (q · v)'}},
    fout:{b7:['F<sub>L</sub> = B · q / v','F<sub>L</sub> = q · v / B','v = B · q / F<sub>L</sub>']},
    los:{FL:x=>x.Bm*x.qd*x.v,v:x=>x.FL/(x.Bm*x.qd),Bm:x=>x.FL/(x.qd*x.v)},binas:{b7:'tabel 35D3'},examen:{b7:'vwo'}},
  coulombwet:{naam:'wet van Coulomb',vars:['Fel','fC','qd','Ql','r'],basis:'Fel',tok:{f:'fC',q:'qd',Q:'Ql'},
    vorm:{b7:{Fel:'F<sub>el</sub> = f · q · Q / r²',r:'r = √(f · q · Q / F<sub>el</sub>)',Ql:'Q = F<sub>el</sub> · r² / (f · q)'}},
    fout:{b7:['F<sub>el</sub> = f · q · Q / r','F<sub>el</sub> = q · Q / (f · r²)','r = f · q · Q / F<sub>el</sub>']},
    los:{Fel:x=>x.fC*x.qd*x.Ql/x.r**2,r:x=>Math.sqrt(x.fC*x.qd*x.Ql/x.Fel),Ql:x=>x.Fel*x.r**2/(x.fC*x.qd)},binas:{b7:'tabel 35D2'},examen:{b7:'vwo'}},
  elEnergie:{naam:'toename van de elektrische energie',vars:['dEel','qd','U'],basis:'dEel',tok:{q:'qd'},
    vorm:{b7:{dEel:'ΔE<sub>el</sub> = q · U',U:'U = ΔE<sub>el</sub> / q'}},
    fout:{b7:['ΔE<sub>el</sub> = q / U','ΔE<sub>el</sub> = U / q','U = q · ΔE<sub>el</sub>']},
    los:{dEel:x=>x.qd*x.U,U:x=>x.dEel/x.qd},binas:{b7:'tabel 35D2'},examen:{b7:'vwo'}},
  stefanwet:{naam:'wet van Stefan-Boltzmann',vars:['Pb','sigma','A','T'],basis:'Pb',tok:{T:'T'},
    vorm:{b7:{Pb:'P<sub>bron</sub> = σ · A · T⁴',T:'T = ∜(P<sub>bron</sub> / (σ · A))',A:'A = P<sub>bron</sub> / (σ · T⁴)'}},
    fout:{b7:['P<sub>bron</sub> = σ · A · T²','P<sub>bron</sub> = σ · A · T','T = P<sub>bron</sub> / (σ · A)']},
    los:{Pb:x=>x.sigma*x.A*x.T**4,T:x=>(x.Pb/(x.sigma*x.A))**0.25,A:x=>x.Pb/(x.sigma*x.T**4)},binas:{b7:'tabel 35E1'},examen:{b7:'vwo'}},
  kwadratenwet:{naam:'intensiteit volgens de kwadratenwet',vars:['Iw','Pb','ra'],basis:'Iw',tok:{I:'Iw',r:'ra'},
    vorm:{b7:{Iw:'I = P<sub>bron</sub> / (4π · r²)',Pb:'P<sub>bron</sub> = 4π · r² · I',ra:'r = √(P<sub>bron</sub> / (4π · I))'}},
    fout:{b7:['I = P<sub>bron</sub> / (4π · r)','I = P<sub>bron</sub> / r²','I = 4π · r² / P<sub>bron</sub>']},
    los:{Iw:x=>x.Pb/(4*Math.PI*x.ra**2),Pb:x=>4*Math.PI*x.ra**2*x.Iw,ra:x=>Math.sqrt(x.Pb/(4*Math.PI*x.Iw))},binas:{b7:'tabel 35B2'},examen:{b7:'vwo'}},
  fotonLam:{naam:'energie van een foton uit de golflengte',vars:['Ef','hP','cl','lam'],basis:'Ef',tok:{h:'hP',c:'cl'},
    vorm:{b7:{Ef:'E<sub>f</sub> = h · c / λ',lam:'λ = h · c / E<sub>f</sub>'}},
    fout:{b7:['E<sub>f</sub> = h · λ / c','E<sub>f</sub> = h · c · λ','λ = E<sub>f</sub> / (h · c)']},
    los:{Ef:x=>x.hP*x.cl/x.lam,lam:x=>x.hP*x.cl/x.Ef},binas:{b7:'tabel 35E2'},examen:{b7:'vwo'}},
  tralie:{naam:'maxima van een tralie',vars:['dt','an','no','lam'],basis:'lam',tok:{d:'dt',n:'no'},
    kaart:{b7:'d · sin α<sub>n</sub> = n · λ'},
    vorm:{b7:{lam:'λ = d · sin α<sub>n</sub> / n',dt:'d = n · λ / sin α<sub>n</sub>',an:'α<sub>n</sub> = sin⁻¹(n · λ / d)'}},
    fout:{b7:['λ = d · cos α<sub>n</sub> / n','λ = n · d · sin α<sub>n</sub>','d = n · λ · sin α<sub>n</sub>']},
    los:{lam:x=>x.dt*Math.sin(x.an*Math.PI/180)/x.no,dt:x=>x.no*x.lam/Math.sin(x.an*Math.PI/180),an:x=>Math.asin(x.no*x.lam/x.dt)*180/Math.PI},binas:{b7:'tabel 35B4'},examen:{b7:'vwo'}},
  staand:{naam:'staande golf (twee vaste of twee open uiteinden)',vars:['l','no','lam'],basis:'lam',tok:{n:'no'},
    kaart:{b7:'l = n · ½λ'},
    vorm:{b7:{lam:'λ = 2 · l / n',l:'l = n · ½ · λ'}},
    fout:{b7:['λ = l / (2 · n)','λ = n · l / 2','λ = 4 · l / n']},
    los:{lam:x=>2*x.l/x.no,l:x=>x.no*0.5*x.lam},binas:{b7:'tabel 35B2'},examen:{b7:'vwo'}},
  staandHalf:{naam:'staande golf (een open en een gesloten uiteinde)',vars:['l','no','lam'],basis:'lam',tok:{n:'no'},
    kaart:{b7:'l = (2 · n − 1) · ¼λ'},
    vorm:{b7:{lam:'λ = 4 · l / (2 · n − 1)',l:'l = (2 · n − 1) · ¼ · λ'}},
    fout:{b7:['λ = 2 · l / (2 · n − 1)','λ = 4 · l / n','λ = l / (4 · (2 · n − 1))']},
    los:{lam:x=>4*x.l/(2*x.no-1),l:x=>(2*x.no-1)*0.25*x.lam},binas:{b7:'tabel 35B2'},examen:{b7:'vwo'}},
});

// Dertiende reeks: rest van de examenformules en twee nuttige 'overige' (Binas 7e editie; kolommen op de pagina gecontroleerd).
Object.assign(FORMULES,{
  flux:{naam:'magnetische flux',vars:['Phi','Bm','A'],basis:'Phi',tok:{B:'Bm'},
    vorm:{b7:{Phi:'Φ = B · A',Bm:'B = Φ / A',A:'A = Φ / B'}},
    fout:{b7:['Φ = B / A','Φ = A / B','B = Φ · A']},
    los:{Phi:x=>x.Bm*x.A,Bm:x=>x.Phi/x.A,A:x=>x.Phi/x.Bm},binas:{b7:'tabel 35D3'},examen:{b7:'vwo'}},
  doppler:{naam:'dopplerverschuiving van licht',vars:['v','dlam','lam','cl'],basis:'v',tok:{c:'cl'},
    vorm:{b7:{v:'v = Δλ / λ · c',dlam:'Δλ = v · λ / c'}},
    fout:{b7:['v = λ / Δλ · c','v = Δλ · λ · c','Δλ = v · c / λ']},
    los:{v:x=>x.dlam/x.lam*x.cl,dlam:x=>x.v*x.lam/x.cl},binas:{b7:'tabel 35E1'},examen:{b7:'vwo'}},
  spanningDef:{naam:'spanning',vars:['U','dE','Ql'],basis:'U',tok:{Q:'Ql'},
    vorm:{b7:{U:'U = ΔE / Q',dE:'ΔE = U · Q',Ql:'Q = ΔE / U'}},
    fout:{b7:['U = Q / ΔE','U = ΔE · Q','ΔE = U / Q']},
    los:{U:x=>x.dE/x.Ql,dE:x=>x.U*x.Ql,Ql:x=>x.dE/x.U},binas:{b7:'tabel 35D1'},examen:{b7:'vwo'}},
  debietV:{naam:'debiet uit volume en tijd',vars:['Qd','V','t'],basis:'Qd',tok:{Q:'Qd'},
    vorm:{b7:{Qd:'Q = ΔV / Δt',V:'ΔV = Q · Δt',t:'Δt = ΔV / Q'}},
    fout:{b7:['Q = Δt / ΔV','Q = ΔV · Δt','Δt = Q · ΔV']},
    los:{Qd:x=>x.V/x.t,V:x=>x.Qd*x.t,t:x=>x.V/x.Qd},binas:{b7:'tabel 35C1'},examen:{b7:'havo'}}, // ► in Binas: niet voor vwo
  debietA:{naam:'debiet uit doorsnede en snelheid',vars:['Qd','A','v'],basis:'Qd',tok:{Q:'Qd'},
    vorm:{b7:{Qd:'Q = A · v',v:'v = Q / A',A:'A = Q / v'}},
    fout:{b7:['Q = A / v','Q = v / A','v = Q · A']},
    los:{Qd:x=>x.A*x.v,v:x=>x.Qd/x.A,A:x=>x.Qd/x.v},binas:{b7:'tabel 35C1'},examen:{b7:'havo'}}, // ► in Binas: niet voor vwo
  warmtestroom:{naam:'warmtestroom door een wand',vars:['P','lw','A','dT','dk'],basis:'P',tok:{λ:'lw',d:'dk'},
    vorm:{b7:{P:'P = λ · A · ΔT / d',dk:'d = λ · A · ΔT / P',dT:'ΔT = P · d / (λ · A)'}},
    fout:{b7:['P = λ · A · d / ΔT','P = λ · ΔT / (A · d)','d = P / (λ · A · ΔT)']},
    los:{P:x=>x.lw*x.A*x.dT/x.dk,dk:x=>x.lw*x.A*x.dT/x.P,dT:x=>x.P*x.dk/(x.lw*x.A)},binas:{b7:'tabel 35C4'},examen:{b7:'havo'}}, // ► in Binas: niet voor vwo
  // impulsbehoud (35A3, kolom overige): Σp_voor = Σp_na. Het lab werkt met de grootte van de snelheden.
  behoudSamen:{naam:'impulsbehoud: samen verder',vars:['v','ma','v1','mb'],basis:'v',tok:{'m<sub>1</sub>':'ma','m<sub>2</sub>':'mb','v<sub>1</sub>':'v1'},
    kaart:{b7:'Σp<sub>voor</sub> = Σp<sub>na</sub>'},
    vorm:{b7:{v:'v = m<sub>1</sub> · v<sub>1</sub> / (m<sub>1</sub> + m<sub>2</sub>)',v1:'v<sub>1</sub> = (m<sub>1</sub> + m<sub>2</sub>) · v / m<sub>1</sub>'}},
    fout:{b7:['v = m<sub>1</sub> · v<sub>1</sub> / m<sub>2</sub>','v = (m<sub>1</sub> + m<sub>2</sub>) · v<sub>1</sub> / m<sub>1</sub>','v = v<sub>1</sub> / 2']},
    los:{v:x=>x.ma*x.v1/(x.ma+x.mb),v1:x=>(x.ma+x.mb)*x.v/x.ma},binas:{b7:'tabel 35A3'},examen:{b7:'overige'}},
  behoudUit:{naam:'impulsbehoud: uit elkaar vanuit stilstand',vars:['v2','ma','v1','mb'],basis:'v2',tok:{'m<sub>1</sub>':'ma','m<sub>2</sub>':'mb','v<sub>1</sub>':'v1','v<sub>2</sub>':'v2'},
    kaart:{b7:'Σp<sub>voor</sub> = Σp<sub>na</sub>'},
    vorm:{b7:{v2:'v<sub>2</sub> = m<sub>1</sub> · v<sub>1</sub> / m<sub>2</sub>',mb:'m<sub>2</sub> = m<sub>1</sub> · v<sub>1</sub> / v<sub>2</sub>'}},
    fout:{b7:['v<sub>2</sub> = m<sub>2</sub> · v<sub>1</sub> / m<sub>1</sub>','v<sub>2</sub> = m<sub>1</sub> · m<sub>2</sub> / v<sub>1</sub>','m<sub>2</sub> = m<sub>1</sub> · v<sub>2</sub> / v<sub>1</sub>']},
    los:{v2:x=>x.ma*x.v1/x.mb,mb:x=>x.ma*x.v1/x.v2},binas:{b7:'tabel 35A3'},examen:{b7:'overige'}},
  gaswet:{naam:'algemene gaswet',vars:['p','V','nmol','Rg','T'],basis:'p',tok:{n:'nmol',R:'Rg',T:'T'},
    kaart:{b7:'p · V = n · R · T'},
    vorm:{b7:{p:'p = n · R · T / V',V:'V = n · R · T / p',nmol:'n = p · V / (R · T)',T:'T = p · V / (n · R)'}},
    fout:{b7:['p = n · R / (V · T)','p = V · R · T / n','n = p · V · R · T']},
    los:{p:x=>x.nmol*x.Rg*x.T/x.V,V:x=>x.nmol*x.Rg*x.T/x.p,nmol:x=>x.p*x.V/(x.Rg*x.T),T:x=>x.p*x.V/(x.nmol*x.Rg)},binas:{b7:'tabel 35C3'},examen:{b7:'overige'}},
  condensator:{naam:'capaciteit van een condensator',vars:['Cc','Ql','U'],basis:'Cc',tok:{C:'Cc',Q:'Ql'},
    vorm:{b7:{Cc:'C = Q / U',Ql:'Q = C · U',U:'U = Q / C'}},
    fout:{b7:['C = U / Q','C = Q · U','Q = C / U']},
    los:{Cc:x=>x.Ql/x.U,Ql:x=>x.Cc*x.U,U:x=>x.Ql/x.Cc},binas:{b7:'tabel 35D2'},examen:{b7:'overige'}},
  condEnergie:{naam:'energie in een condensator',vars:['Ec','Cc','U'],basis:'Ec',tok:{C:'Cc',E:'Ec'},
    vorm:{b7:{Ec:'E = ½ · C · U²',U:'U = √(2 · E / C)'}},
    fout:{b7:['E = ½ · C · U','E = C · U²','U = 2 · E / C']},
    los:{Ec:x=>0.5*x.Cc*x.U**2,U:x=>Math.sqrt(2*x.Ec/x.Cc)},binas:{b7:'tabel 35D2'},examen:{b7:'overige'}},
  smelten:{naam:'smeltwarmte',vars:['Qs','rs','m'],basis:'Qs',
    kaart:{b7:'r<sub>s</sub> = Q<sub>s</sub> / m'},
    vorm:{b7:{Qs:'Q<sub>s</sub> = r<sub>s</sub> · m',m:'m = Q<sub>s</sub> / r<sub>s</sub>'}},
    fout:{b7:['Q<sub>s</sub> = r<sub>s</sub> / m','Q<sub>s</sub> = m / r<sub>s</sub>','m = r<sub>s</sub> · Q<sub>s</sub>']},
    los:{Qs:x=>x.rs*x.m,m:x=>x.Qs/x.rs},binas:{b7:'tabel 35C4'},examen:{b7:'overige'}},
  slinger:{naam:'slinger (mathematische slinger)',vars:['Tt','l','g'],basis:'Tt',
    vorm:{b7:{Tt:'T = 2π · √(l / g)',l:'l = g · T² / (4π²)'}},
    fout:{b7:['T = 2π · √(g / l)','T = 2π · l / g','l = g · T / (2π)']},
    los:{Tt:x=>2*Math.PI*Math.sqrt(x.l/x.g),l:x=>x.g*x.Tt**2/(4*Math.PI**2)},binas:{b7:'tabel 35B1'},examen:{b7:'overige'}},
  archimedes:{naam:'wet van Archimedes',vars:['Fopw','rho','g','V'],basis:'Fopw',
    vorm:{b7:{Fopw:'F<sub>opw</sub> = ρ · g · V',V:'V = F<sub>opw</sub> / (ρ · g)'}},
    fout:{b7:['F<sub>opw</sub> = ρ · V / g','F<sub>opw</sub> = m · g','V = F<sub>opw</sub> · ρ · g']},
    los:{Fopw:x=>x.rho*x.g*x.V,V:x=>x.Fopw/(x.rho*x.g)},binas:{b7:'tabel 35C2'},examen:{b7:'overige'}},
});
// Staat deze formule in de Binas van dit niveau?
export const inBinas=(f,nv)=>!!FORMULES[f].vorm[niveau(nv).binas];
export const basisVorm=(F,bk)=>(F.kaart&&F.kaart[bk])||F.vorm[bk][typeof F.basis==='object'?F.basis[bk]:F.basis];

// Formules die op de formulekaart staan maar nog niet in de oefeningen (eerste versie).
export const KAART_EXTRA=[
];
export const vorm=(f,onb,nv)=>FORMULES[f].vorm[niveau(nv).binas][onb];
export const examenTekst=(f,nv)=>{
  if(niveau(nv).binas!=='b7')return 'staat in jouw Binas';
  const e=(f.examen||{}).b7;
  if(e==='havo')return nv==='havo'?'examenformule havo':'geen examenformule vwo (► in Binas)';
  return e==='havo/vwo'?'examenformule havo en vwo':e==='vwo'?(nv==='vwo'?'examenformule vwo':'alleen vwo'):e==='wiskunde'?'wiskundeformule':'geen examenformule (kolom overige)';
};

/* ---------- toeval ---------- */
let rand=Math.random;
export function zetToeval(f){rand=f||Math.random;}
const kies=a=>a[Math.floor(rand()*a.length)];
const tussen=(a,b,stap=1)=>a+stap*Math.floor(rand()*(Math.round((b-a)/stap)+1));
const schud=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const rond=(x,d=3)=>Math.round(x*10**d)/10**d;

/* ---------- opgaven ---------- */
// Een opgave:
// { familie, nv, tekst (met {0},{1},… op de plek van de gegevens), slot (de vraagzin),
//   data:[{w,e,g}]  (g = grootheid of null als je het niet nodig hebt),
//   gevraagd:{g,e,vrij}  (vrij = de leerling mag zelf een passende eenheid kiezen),
//   keten:[{f,onb}]  (de formules in volgorde; bij twee formules is de eerste een tussenstap),
//   constanten:[k], antwoord (in eenheid gevraagd.e), tussen (SI-waarde van de tussenuitkomst),
//   omreken:[{i,naar,w}]  (welke gegevens je moet omrekenen) }

const BEWEGERS=[
  {wie:'Een fietser',naam:'Sem',voor:'hij',werk:'fietst',v:[4,7],t:[360,1800],dis:['De fiets heeft een massa van {k}.',12,18],
    vr:{s:'Bereken hoe ver Sem naar school fietst',v:'Bereken de gemiddelde snelheid van Sem op weg naar school',t:'Bereken hoe lang Sem deze keer over de rit naar school doet'},
    intro:'Sem fietst elke ochtend naar school.',sterk:[['De vorige keer deed {voor} er {k} over.','min',14,30],['Van school fietst {voor} daarna nog {k} door naar de sporthal.','km',1.5,4,0.5]]},
  {wie:'Een wandelaar',naam:'Lotte',voor:'ze',werk:'loopt',v:[1,2],t:[240,2700],dis:['In de rugzak zit {k}.',4,9],
    vr:{s:'Bereken hoe ver Lotte loopt tijdens de wandeling',v:'Bereken de gemiddelde snelheid van Lotte tijdens de wandeling',t:'Bereken hoe lang Lotte over de wandeling doet'},
    intro:'Lotte maakt een wandeling door de duinen.',sterk:[['Na de wandeling rust {voor} {k} uit op een bankje.','min',10,25,5],['Een andere route door de duinen is {k} lang.','km',12,20]]},
  {wie:'Een trein',naam:'De intercity',voor:'hij',werk:'rijdt',v:[25,40],t:[720,1440],dis:['De trein heeft {k} wagons.',4,9,true],
    vr:{s:'Bereken de afstand tussen de twee stations',v:'Bereken de gemiddelde snelheid van de intercity tussen de twee stations',t:'Bereken hoe lang de intercity over de rit tussen twee stations doet'},
    intro:'Een intercity rijdt tussen twee stations.',sterk:[['De trein is {k} lang.','m',160,260,20],['Op het eindstation staat de trein {k} stil.','min',2,6],['Op dit traject mag hij maximaal {k} rijden.','km/h',160,160]]},
  {wie:'Een auto',naam:'De auto',voor:'hij',werk:'rijdt',v:[20,32],t:[240,2700],dis:['De auto heeft een massa van {k}.',900,1400,false,50],
    vr:{s:'Bereken hoe ver de auto over de A28 rijdt',v:'Bereken de gemiddelde snelheid van de auto op de A28',t:'Bereken hoe lang de auto over dat stuk van de A28 doet'},
    intro:'Een auto rijdt over de A28.',sterk:[['De maximumsnelheid op deze weg is {k}.','km/h',130,130],['Daarna rijdt de auto nog {k} over een provinciale weg.','km',8,20]]},
  {wie:'Een hardloper',naam:'Daan',voor:'hij',werk:'rent',v:[2.5,4.5],t:[300,1200],dis:['Het is {k}.',12,24,false,1,'T'],
    vr:{s:'Bereken hoe ver Daan rent',v:'Bereken de gemiddelde snelheid van Daan bij het rennen',t:'Bereken hoe lang Daan deze keer over het rennen doet'},
    intro:'Daan traint voor een hardloopwedstrijd.',sterk:[['Voor de training doet {voor} {k} aan rekoefeningen.','min',5,15,5],['Voor een andere route is zijn beste tijd {k}.','min',10,40]]},
  {wie:'Een scooter',naam:'Mila',voor:'ze',werk:'rijdt',v:[8,12],t:[360,1680],dis:['De scooter heeft een massa van {k}.',80,110,false,5],
    vr:{s:'Bereken hoe ver Mila naar haar werk rijdt',v:'Bereken de gemiddelde snelheid van Mila op weg naar haar werk',t:'Bereken hoe lang Mila over de rit naar haar werk doet'},
    intro:'Mila rijdt op haar scooter naar haar werk.',sterk:[['Een scooter mag hier maximaal {k} rijden.','km/h',45,45],['Haar werk ligt nog {k} verder dan haar oude school.','km',2,6]]},
  {wie:'Een schaatser',naam:'De schaatser',voor:'hij',werk:'schaatst',v:[9,13],t:[24,30],dis:['Het ijs is {k}.',-6,-1,false,1,'T'],
    vr:{s:'Bereken hoe ver de schaatser schaatst',v:'Bereken de gemiddelde snelheid van de schaatser op de baan',t:'Bereken hoe lang de schaatser over deze rit op de baan doet'},
    intro:'Een schaatser schaatst een stuk van de 400 meterbaan.',sterk:[['Na de training fietst {voor} nog {k} naar huis.','km',3,9],['Tussen twee ritten rust {voor} {k}.','min',3,8]]},
];
const SNELHEID_SETS=[
  {s:'m',t:'s',v:'m/s',min:'bb'},
  {s:'km',t:'h',v:'km/h',min:'bb'},
  {s:'m',t:'min',v:'m/s',min:'bb'},
  {s:'km',t:'min',v:'m/s',min:'kb'},
  {s:'km',t:'s',v:'m/s',min:'kb'},
  {s:'m',t:'s',v:'km/h',min:'gt'},
  {s:'km',t:'min',v:'km/h',min:'gt'},
];
// Neem de duur van deze concrete rit als uitgangspunt, pas daarna de rekeneenheid.
const TIJDSTAPPEN = {s:5,min:60,h:360};
function duurOpties(wie,eenheid){
  const [min,max]=wie.t, stap=TIJDSTAPPEN[eenheid];
  const start=Math.ceil(min/stap)*stap;
  const opties=[];
  for(let t=start;t<=max;t+=stap)opties.push(t);
  return opties;
}
// een getal dat je zo in een opgave zet (geen 7 decimalen)
function netjes(x,e){
  const a=Math.abs(x);
  if(e==='km'||e==='h'||e==='kN'||e==='kJ')return rond(x,a<10?2:1);
  return a>=1000?Math.round(x/10)*10:a>=100?Math.round(x):rond(x,1);
}
function verstoorder(nv,lijst,kans){
  if(rand()>(kans??(nv==='bb'?0.35:0.6)))return null;
  return lijst;
}
// Sterke afleider (vanaf kader): een gegeven met een eenheid die ook in de som zou kunnen passen,
// zodat de leerling echt moet lezen wat hij nodig heeft. sterk = [[zin, eenheid, laag, hoog, stap]].
function sterkeAfleider(nv,data,zin,sterk,vervang={}){
  if(nv==='bb'||!sterk||!sterk.length||rand()>0.9)return false;
  for(const [tpl,e,lo,hi,stap=1] of schud(sterk)){
    const k=rond(tussen(lo,hi,stap),2);
    const botst=data.some(d=>d.e&&EENHEDEN[d.e]&&EENHEDEN[e]&&EENHEDEN[d.e].dim===EENHEDEN[e].dim&&dichtbij(naarSI(d.w,d.e),naarSI(k,e),0.02));
    if(botst)continue;
    data.push({w:k,e,g:null,los:true});
    let z=tpl.replace('{k}',`{${data.length-1}}`);for(const [a,b] of Object.entries(vervang))z=z.split(`{${a}}`).join(b);
    zin.push(z);return true;
  }
  return false;
}
const hoofd=t=>t.charAt(0).toUpperCase()+t.slice(1);

function genSnelheid(nv,onb){
  if(!onb&&rand()<0.25)return genGeluid(nv);
  const wie=kies(BEWEGERS);
  const sets=SNELHEID_SETS.filter(x=>vanaf(nv,x.min)&&duurOpties(wie,x.t).length),U=kies(sets);
  onb=onb||kies(nv==='bb'?['v','v','s','t']:['v','s','t']);
  let v_si=tussen(wie.v[0]*2,wie.v[1]*2)/2;               // nette snelheid in m/s
  if(U.v==='km/h')v_si=tussen(Math.round(wie.v[0]*3.6),Math.round(wie.v[1]*3.6))/3.6; // nette km/h
  const t_si=kies(duurOpties(wie,U.t)),tW=rond(vanSI(t_si,U.t),2);
  const sW=netjes(vanSI(v_si*t_si,U.s),U.s);
  const vW=rond(vanSI(v_si,U.v),2);
  const vals={s:{w:sW,e:U.s},t:{w:tW,e:U.t},v:{w:vW,e:U.v}};
  const data=[],zin=[];
  const lang=nv!=='bb',wie_=lang?wie.naam:wie.wie;
  if(lang)zin.push(wie.intro);
  // de gegevens in een vaste volgorde, de onbekende ontbreekt
  if(onb!=='s'&&onb!=='v'){data.push({...vals.s,g:'s'});data.push({...vals.v,g:'v'});zin.push(`${wie_} ${wie.werk} {0} met een snelheid van {1}.`);}
  else if(onb==='s'){data.push({...vals.v,g:'v'});data.push({...vals.t,g:'t'});zin.push(`${wie_} ${wie.werk} {1} lang met een snelheid van {0}.`);}
  else{data.push({...vals.s,g:'s'});data.push({...vals.t,g:'t'});zin.push(`${wie_} legt {0} af in {1}.`);}
  const sterk=sterkeAfleider(nv,data,zin,wie.sterk,{voor:wie.voor});
  const d=sterk?null:verstoorder(nv,wie.dis);
  if(d){const [tpl,lo,hi,heel,stap=1,g='m']=d,k=tussen(lo,hi,stap);data.push({w:k,e:g==='T'?'°C':heel?'':'kg',g:null,los:true});zin.push(tpl.replace('{k}',`{${data.length-1}}`));}
  // vanaf kader kan er een afleider met dezelfde grootheid in staan: noem dan in de vraag precies welke beweging bedoeld is
  const vraag=lang&&wie.vr?wie.vr[onb]:{s:`Bereken de afstand die ${lang?wie.naam.replace(/^De /,'de '):wie.wie.toLowerCase().replace(/^een /,'de ')} aflegt`,v:'Bereken de gemiddelde snelheid',t:'Bereken hoe lang dat duurt'}[onb];
  return maakOpgave({familie:'snelheid',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'snelheid',onb}],invul:{}});
}

const ONWEER=[
  {s:'Je ziet een bliksemflits. {t} later hoor je de donder.',t:'Je ziet een bliksemflits. De onweersbui is {s} van je vandaan.',vraagS:'Bereken hoe ver de onweersbui van je af is',
    intro:'Het onweert in de verte.',sterk:[['De bui trekt met {k} over het land.','km/h',20,50,5],['Het regent al {k}.','min',10,40,5]]},
  {s:'Bij een vuurwerkshow zie je een pijl ontploffen. Pas {t} later hoor je de knal.',t:'Bij een vuurwerkshow ontploft een pijl {s} van je vandaan.',vraagS:'Bereken hoe ver de pijl van je af ontplofte',
    intro:'Het is oudejaarsavond.',sterk:[['De pijl vloog in {k} omhoog.','s',2,4],['De hele show duurt {k}.','min',10,20,5]]},
  {s:'Een houthakker slaat aan de overkant van het meer met een bijl op een boom. Je hoort de klap {t} nadat je de bijl ziet raken.',t:'Een houthakker staat {s} van je vandaan aan de overkant van het meer en slaat met een bijl op een boom.',vraagS:'Bereken hoe breed het meer is',
    intro:'Je zit aan de rand van een meer.',sterk:[['De boom is {k} hoog.','m',12,25],['De houthakker slaat elke {k} een keer.','s',3,6]]},
];
function genGeluid(nv,onb){
  const O=kies(ONWEER),c=constante('vgeluid',nv);
  onb=onb||(nv==='bb'?'s':kies(['s','s','t']));
  const t=vanaf(nv,'havo')?rond(tussen(15,90)/10,1):tussen(2,12)*(nv==='bb'?1:0.5)+(nv==='bb'?0:1);
  const s_si=c.w*t,eS=vanaf(nv,'gt')&&s_si>=1000&&rand()<0.6?'km':'m';
  const sW=netjes(vanSI(s_si,eS),eS);
  const data=[],zin=[];
  if(nv!=='bb')zin.push(O.intro);
  if(onb==='s'){data.push({w:t,e:'s',g:'t'});zin.push(O.s.replace('{t}','{0}'));}
  else{data.push({w:sW,e:eS,g:'s'});zin.push(O.t.replace('{s}','{0}'));}
  sterkeAfleider(nv,data,zin,O.sterk);
  const vraag=onb==='s'?O.vraagS:'Bereken na hoeveel tijd je het geluid hoort';
  return maakOpgave({familie:'snelheid',nv,zin:zin.map(z=>z.charAt(0).toUpperCase()+z.slice(1)),data,onb,vraagzin:vraag,gevraagdE:onb==='s'?eS:'s',keten:[{f:'snelheid',onb}],constanten:['vgeluid'],invul:{}});
}

const STARTERS=[
  {wie:'Een auto',doet:'trekt op',vb:[0,0],ve:[12,28],t:[4,12],dis:['De auto heeft een massa van {k}.',900,1400,50],voor:'hij',
    intro:'Het stoplicht springt op groen.',sterk:[['Daarna rijdt {voor} nog {k} met constante snelheid.','s',20,60,5],['Bij het volgende kruispunt moet {voor} na {k} weer stoppen.','m',300,600,50]]},
  {wie:'Een sprinter',doet:'start',vb:[0,0],ve:[6,10],t:[2,4],dis:['De sprint is onderdeel van een wedstrijd met {k} deelnemers.',6,8,1,''],voor:'ze',
    intro:'Bij een sprintwedstrijd klinkt het startschot.',sterk:[['Ze loopt de hele sprint in {k}.','s',11,13,0.1]]},
  {wie:'Een trein',doet:'vertrekt uit het station',vb:[0,0],ve:[15,30],t:[20,60],dis:['De trein is {k} lang.',80,200,10,'s'],voor:'hij',
    intro:'Een sprinter van de NS staat klaar op spoor 3.',sterk:[['De trein is {k} lang.','m',80,200,10],['Hij stond {k} stil langs het perron.','min',2,5],['Het volgende station ligt {k} verder.','km',4,12]]},
  {wie:'Een scooter',doet:'trekt op bij het stoplicht',vb:[0,0],ve:[8,12],t:[3,6],dis:['De berijder heeft een massa van {k}.',55,85,1],voor:'hij',
    intro:'Een scooter staat te wachten voor een rood licht.',sterk:[['Hij heeft {k} gewacht voor het rode licht.','s',20,60,5]]},
  {wie:'Een vrachtwagen',doet:'versnelt op de oprit',vb:[10,16],ve:[20,25],t:[6,15],dis:['De vrachtwagen heeft een massa van {k}.',9000,18000,500],voor:'hij',
    intro:'Een vrachtwagen rijdt de snelweg op.',sterk:[['De oprit is {k} lang.','m',250,400,10],['De vrachtwagen heeft een massa van {k}.','kg',9000,18000,500]]},
  {wie:'Een vliegtuig',doet:'versnelt op de startbaan',vb:[0,0],ve:[60,80],t:[25,40],dis:['De startbaan is {k} lang.',2000,3500,100,'s'],voor:'het',
    intro:'Een vliegtuig staat klaar aan het begin van de startbaan.',sterk:[['De startbaan is {k} lang.','m',2000,3500,100],['Na het opstijgen vliegt het op {k} hoogte.','m',8000,11000,500],['Het vliegtuig wachtte {k} op toestemming om te starten.','min',3,10]]},
];
function genVersnelling(nv,onb){
  let S=kies(STARTERS);
  if(nv==='bb'||nv==='kb')S=kies(STARTERS.filter(x=>x.vb[1]===0||nv==='kb'));
  onb=onb||(nv==='bb'?'a':kies(vanaf(nv,'gt')?['a','a','t','ve']:['a','a','t']));
  const kmh=vanaf(nv,'gt')&&rand()<0.4;
  const e=kmh?'km/h':'m/s';
  let vb=tussen(S.vb[0],S.vb[1]),ve=tussen(S.ve[0],S.ve[1]);
  if(kmh){vb=Math.round(vb*3.6/5)*5;ve=Math.round(ve*3.6/5)*5;}
  const t=tussen(S.t[0],S.t[1]);
  if(!kmh){ // nette versnelling: vmbo op halven, havo/vwo op tienden
    const stap=vanaf(nv,'havo')?0.1:0.5;
    const an=Math.max(stap,Math.round((ve-vb)/t/stap)*stap);
    ve=rond(vb+an*t,2);
  }
  const vbS=naarSI(vb,e),veS=naarSI(ve,e),a=(veS-vbS)/t;
  const aW=rond(a,2);
  const data=[],zin=[];
  if(nv!=='bb')zin.push(S.intro);
  const vbTekst=vb===0?'vanuit stilstand':'';
  if(onb==='a'){
    if(vb===0){data.push({w:0,e,g:'vb',stil:true});data.push({w:ve,e,g:'ve'});data.push({w:t,e:'s',g:'t'});zin.push(`${S.wie} ${S.doet} {0}. Na {2} is de snelheid {1}.`);}
    else{data.push({w:vb,e,g:'vb'});data.push({w:ve,e,g:'ve'});data.push({w:t,e:'s',g:'t'});zin.push(`${S.wie} ${S.doet}. De snelheid gaat in {2} van {0} naar {1}.`);}
  }else if(onb==='t'){
    if(vb===0){data.push({w:0,e,g:'vb',stil:true});data.push({w:ve,e,g:'ve'});data.push({w:aW,e:'m/s²',g:'a'});zin.push(`${S.wie} ${S.doet} {0} met een versnelling van {2}. Uiteindelijk is de snelheid {1}.`);}
    else{data.push({w:vb,e,g:'vb'});data.push({w:ve,e,g:'ve'});data.push({w:aW,e:'m/s²',g:'a'});zin.push(`${S.wie} ${S.doet} van {0} naar {1}, met een versnelling van {2}.`);}
  }else{
    if(vb===0){data.push({w:0,e,g:'vb',stil:true});data.push({w:aW,e:'m/s²',g:'a'});data.push({w:t,e:'s',g:'t'});zin.push(`${S.wie} ${S.doet} {0} met een versnelling van {1}. Dat duurt {2}.`);}
    else{data.push({w:vb,e,g:'vb'});data.push({w:aW,e:'m/s²',g:'a'});data.push({w:t,e:'s',g:'t'});zin.push(`${S.wie} rijdt {0} en ${S.doet} {2} lang met een versnelling van {1}.`);}
  }
  const sterk=sterkeAfleider(nv,data,zin,S.sterk,{voor:S.voor});
  const d=sterk?null:verstoorder(nv,S.dis);
  if(d){const [tpl,lo,hi,stap=1,g='m']=d,k=tussen(lo,hi,stap);data.push({w:k,e:g==='s'?'m':g===''?'':'kg',g:null,los:true});zin.push(tpl.replace('{k}',`{${data.length-1}}`));}
  const vraag={a:'Bereken de versnelling',t:'Bereken hoe lang het versnellen duurt',ve:'Bereken de eindsnelheid'}[onb];
  const gevraagdE={a:'m/s²',t:'s',ve:e}[onb];
  return maakOpgave({familie:'versnelling',nv,zin,data,onb,vraagzin:vraag,gevraagdE,keten:[{f:'versnelling',onb}],invul:{}});
}

const DUWERS=[
  {W:'Je duwt een kast {s} over de vloer. Je duwt met een kracht van {F}.',F:'Je duwt een kast {s} over de vloer. Daarbij verricht je {W} arbeid.',s:'Je duwt een kast over de vloer met een kracht van {F}. Daarbij verricht je {W} arbeid.',
    dis:['De kast heeft een massa van {k}.',30,60,5,'kg'],s_:[1,5],F_:[80,250],intro:'Je helpt met verhuizen.',sterk:[['De kast heeft een massa van {k}.','kg',30,60,5],['De kast is {k} hoog.','m',1.6,2.2,0.1],['Je doet er {k} over.','s',5,15]]},
  {W:'Sanne trekt een slee {s} door de sneeuw. Ze trekt met een kracht van {F}.',F:'Sanne trekt een slee {s} door de sneeuw. Ze verricht daarbij {W} arbeid.',s:'Sanne trekt een slee met een kracht van {F} door de sneeuw. Ze verricht daarbij {W} arbeid.',
    dis:['Dat duurt {k}.',10,40,5,'s'],s_:[20,80],F_:[30,90],intro:'Het heeft gesneeuwd.',sterk:[['Haar broertje op de slee heeft een massa van {k}.','kg',20,35],['Dat duurt {k}.','s',30,90,5],['De sneeuw ligt {k} dik.','cm',10,30,5]]},
  {W:'Een sleepboot trekt een schip {s} door de haven. De trekkracht is {F}.',F:'Een sleepboot trekt een schip {s} door de haven. De sleepboot verricht {W} arbeid.',s:'Een sleepboot trekt een schip met een kracht van {F} door de haven. De sleepboot verricht {W} arbeid.',
    dis:['Het schip heeft een massa van {k}.',20000,60000,5000,'kg'],s_:[200,900],F_:[15000,40000],min:'gt',intro:'Een groot vrachtschip moet naar de kade.',sterk:[['Het schip heeft een massa van {k}.','kg',20000,60000,5000],['Het schip is {k} lang.','m',90,180,10],['Dat duurt {k}.','min',10,30,5]]},
  {W:'Een fietser trapt {s} tegen de wind in. Hij moet een kracht van {F} leveren.',F:'Een fietser trapt {s} tegen de wind in. Hij verricht {W} arbeid.',s:'Een fietser trapt tegen de wind in met een kracht van {F}. Hij verricht {W} arbeid.',
    dis:['Hij doet daar {k} over.',60,240,10,'s'],s_:[300,2000],F_:[15,40],intro:'Het waait hard.',sterk:[['Hij doet daar {k} over.','s',60,240,10],['De wind waait met {k}.','km/h',40,70,5],['Samen met zijn fiets heeft hij een massa van {k}.','kg',75,95]]},
  {W:'Een heftruck duwt een pallet {s} vooruit met een kracht van {F}.',F:'Een heftruck duwt een pallet {s} vooruit. De heftruck verricht {W} arbeid.',s:'Een heftruck duwt een pallet vooruit met een kracht van {F}. De heftruck verricht {W} arbeid.',
    dis:['Het is {k} in de hal.',5,20,1,'°C'],s_:[2,8],F_:[300,900],intro:'In een magazijn wordt een pallet verplaatst.',sterk:[['De pallet heeft een massa van {k}.','kg',300,800,50],['De pallet staat op {k} hoogte.','m',1,3,0.5],['De heftruck rijdt met {k}.','km/h',5,10]]},
];
const TILLERS=[
  {zin:'Een kraan tilt een betonblok van {m} {h} omhoog.',m:[400,1500,50],h:[5,25],intro:'Op een bouwplaats wordt een flat gebouwd.',sterk:[['De kraan zelf heeft een massa van {k}.','kg',20000,40000,1000],['Dat duurt {k}.','s',20,60,5],['Het betonblok is {k} lang.','m',2,4,0.5]]},
  {zin:'Een lift brengt een kist van {m} {h} omhoog.',m:[60,300,10],h:[3,20],intro:'In een winkel worden spullen naar de bovenste verdieping gebracht.',sterk:[['De lift heeft een massa van {k}.','kg',400,800,50],['Dat duurt {k}.','s',10,30,5]]},
  {zin:'Je tilt een tas van {m} {h} omhoog op een plank.',m:[3,12,1],h:[0.8,1.8],hs:0.1,intro:'Je ruimt je kamer op.',sterk:[['De plank is {k} lang.','m',0.6,1.2,0.1],['Je doet er {k} over.','s',1,3]]},
  {zin:'Een bouwvakker hijst een emmer cement van {m} {h} omhoog.',m:[10,25,1],h:[4,12],intro:'Op een steiger wordt gemetseld.',sterk:[['De bouwvakker zelf heeft een massa van {k}.','kg',70,95],['Dat duurt {k}.','s',10,30,5]]},
];
function genArbeid(nv,onb,metKeten){
  const keten=metKeten??(vanaf(nv,'kb')&&rand()<0.35);
  if(keten)return genTillen(nv);
  const D=kies(DUWERS.filter(x=>!x.min||vanaf(nv,x.min)));
  onb=onb||kies(nv==='bb'?['W','W','F','s']:['W','F','s']);
  const s=D.s_[1]>50?tussen(D.s_[0]/10,D.s_[1]/10)*10:tussen(D.s_[0],D.s_[1]);
  const F=D.F_[1]>1000?tussen(D.F_[0]/1000,D.F_[1]/1000)*1000:tussen(D.F_[0]/10,D.F_[1]/10)*10;
  const W=s*F;
  // eenheden: hoger niveau soms kN, kJ of km
  let eF='N',eS='m',eW='J';
  if(vanaf(nv,'gt')){if(F>=10000&&rand()<0.7)eF='kN';if(W>=1e6||(W>=10000&&rand()<0.6))eW='kJ';if(s>=1000&&rand()<0.5)eS='km';}
  const vals={W:{w:netjes(vanSI(W,eW),eW),e:eW,g:'W'},F:{w:netjes(vanSI(F,eF),eF),e:eF,g:'F'},s:{w:netjes(vanSI(s,eS),eS),e:eS,g:'s'}};
  const data=[];
  let tekst=D[onb];
  for(const k of ['s','F','W'])if(tekst.includes(`{${k}}`)){data.push(vals[k]);tekst=tekst.replace(`{${k}}`,`{${data.length-1}}`);}
  const zin=nv!=='bb'?[D.intro,tekst]:[tekst];
  const sterk=sterkeAfleider(nv,data,zin,D.sterk);
  const d=sterk?null:verstoorder(nv,D.dis);
  if(d){const [tpl,lo,hi,stap,g]=d,k=tussen(lo,hi,stap);data.push({w:k,e:g,g:null,los:true});zin.push(tpl.replace('{k}',`{${data.length-1}}`));}
  const vraag={W:'Bereken de arbeid',F:'Bereken de kracht',s:'Bereken de afstand'}[onb];
  return maakOpgave({familie:'arbeid',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,
    vrij:vanaf(nv,'havo')&&rand()<0.4,keten:[{f:'arbeid',onb}],invul:{}});
}
function genTillen(nv){
  const T=kies(TILLERS),m=tussen(T.m[0],T.m[1],T.m[2]);let h=rond(tussen(T.h[0],T.h[1],T.hs||1),1);if(h===1)h=1.2; // bij 1 m is W even groot als Fz
  const g=constante('g',nv).w,Fz=m*g,W=Fz*h;
  const eW=vanaf(nv,'gt')&&W>=10000?'kJ':'J';
  const data=[{w:m,e:'kg',g:'m'},{w:h,e:'m',g:'s'}];
  const zin=nv!=='bb'?[T.intro,T.zin.replace('{m}','{0}').replace('{h}','{1}')]:[T.zin.replace('{m}','{0}').replace('{h}','{1}')];
  if(!sterkeAfleider(nv,data,zin,T.sterk)){
    const d=verstoorder(nv,['Dat duurt {k}.',5,30,5,'s']);
    if(d){const k=tussen(1,6)*5;data.push({w:k,e:'s',g:null,los:true});zin.push(`Dat duurt {${data.length-1}}.`);}
  }
  return maakOpgave({familie:'arbeid',nv,zin,data,onb:'W',vraagzin:'Bereken de arbeid die daarvoor nodig is',gevraagdE:eW,
    keten:[{f:'zwaartekracht',onb:'Fz'},{f:'arbeid',onb:'W'}],constanten:['g'],invul:{F:'Fz'},tussenSI:Fz});
}


/* ---------- zwaartekracht ---------- */
const ZWAAR=[
  {ding:'een zak aardappelen',de:'de zak aardappelen',m:[5,25,5],intro:'In de supermarkt staat een pallet met aardappelen.',sterk:[['De pallet is {k} hoog.','m',1.2,1.8,0.1],['Er liggen {k} zakken op de pallet.','',40,80,10]]},
  {ding:'een rugzak',de:'de rugzak',m:[4,12,1],intro:'Je gaat op kamp.',sterk:[['De rugzak is {k} hoog.','cm',45,70,5],['Je loopt er {k} mee.','km',3,8]]},
  {ding:'een kist met boeken',de:'de kist met boeken',m:[15,40,1],intro:'In de bibliotheek wordt opgeruimd.',sterk:[['De kist staat {k} boven de grond.','m',0.5,1.5,0.1],['Een boek heeft een massa van {k}.','g',300,800,50]]},
  {ding:'een appel',de:'de appel',mg:[120,220,10],intro:'Je pakt een appel uit de fruitschaal.',sterk:[['De appel hangt {k} boven de grond.','m',2,4,0.5],['Je eet hem op in {k}.','min',3,6]]},
];
function genZwaartekracht(nv,onb){
  const Z=kies(ZWAAR),g=constante('g',nv).w;
  onb=onb||(nv==='bb'?'Fz':kies(['Fz','Fz','m']));
  let mW,mE;
  if(Z.mg){mW=tussen(Z.mg[0],Z.mg[1],Z.mg[2]);mE='g';if(nv==='bb'||nv==='kb'){mW=mW/1000;mE='kg';}}
  else{mW=tussen(Z.m[0],Z.m[1],Z.m[2]);mE='kg';}
  const m=naarSI(mW,mE),Fz=m*g;
  const data=[],zin=[];
  if(nv!=='bb')zin.push(Z.intro);
  if(onb==='Fz'){data.push({w:mW,e:mE,g:'m'});zin.push(hoofd(`${Z.ding} heeft een massa van {0}.`));}
  else{data.push({w:rond(Fz,2),e:'N',g:'Fz'});zin.push(hoofd(`${Z.ding} heeft een gewicht van {0}.`));}
  sterkeAfleider(nv,data,zin,Z.sterk);
  const vraag=onb==='Fz'?`Bereken de zwaartekracht op ${Z.de}`:`Bereken de massa van ${Z.de}`;
  return maakOpgave({familie:'zwaartekracht',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='Fz'?'N':(Z.mg&&vanaf(nv,'gt')?'g':'kg'),
    keten:[{f:'zwaartekracht',onb}],constanten:['g'],invul:{}});
}

/* ---------- dichtheid ---------- */
const VORMEN=[['Een blokje','het blokje'],['Een staafje','het staafje'],['Een kogel','de kogel'],['Een munt','de munt']];
const VLOEISTOFFEN=[{naam:'olijfolie',rho:0.92},{naam:'melk',rho:1.03},{naam:'benzine',rho:0.72},{naam:'glycerol',rho:1.26}];
function genDichtheid(nv,onb){
  const havo=vanaf(nv,'havo'),bk=niveau(nv).binas;
  const reken=havo?null:{rho:'g/cm³',m:'g',V:'cm³'};
  const metBinas=rand()<0.5;
  const data=[],zin=[];let stoffen=[],gE,vraag;
  if(metBinas){
    // een metaal: de dichtheid zoek je op in Binas
    const naam=kies(Object.keys(METALEN)),st=metaalDichtheid(naam,nv),[vorm,deVorm]=kies(VORMEN);
    stoffen=[st];
    onb=onb&&onb!=='rho'?onb:kies(['m','V']);
    const rho_gcm3=naarSI(st.w,st.e)/1000;
    const V=tussen(2,60);           // cm³
    const m=rond(rho_gcm3*V,1);      // g
    if(nv!=='bb')zin.push(kies(['In het practicumlokaal liggen blokjes van verschillende metalen.','Een juwelier werkt met verschillende metalen.','Bij techniek maak je een onderdeel van metaal.']));
    const Ve=havo&&rand()<0.5?'cm³':havo?'mL':'cm³';
    if(onb==='m'){data.push({w:V,e:Ve==='mL'?'cm³':Ve,g:'V'});zin.push(`${vorm} van ${naam} heeft een volume van {0}.`);gE='g';vraag=`Bereken de massa van ${deVorm}`;}
    else{const mE=vanaf(nv,'gt')&&m>=1000&&rand()<0.6?'kg':'g';data.push({w:mE==='kg'?rond(m/1000,3):m,e:mE,g:'m'});zin.push(`${vorm} van ${naam} heeft een massa van {0}.`);gE='cm³';vraag=`Bereken het volume van ${deVorm}`;}
    sterkeAfleider(nv,data,zin,[['Het is {k} in het lokaal.','°C',18,22],[`${hoofd(deVorm)} is {k} lang.`,'cm',2,6]]);
  }else{
    // een vloeistof: alles staat in de tekst
    const L=kies(VLOEISTOFFEN);
    onb=onb||kies(nv==='bb'?['rho','rho','m']:['rho','m','V']);
    const V=kies([50,100,150,200,250,500]);
    const m=rond(L.rho*V,1);
    const rhoW=havo?rond(L.rho*1000,0):L.rho,rhoE=havo?'kg/m³':'g/cm³';
    if(nv!=='bb')zin.push('Bij een practicum bepaal je de dichtheid van vloeistoffen.');
    const VE=vanaf(nv,'gt')&&rand()<0.4?'L':vanaf(nv,'kb')&&rand()<0.3?'mL':'cm³';
    const Vw=VE==='L'?V/1000:V;
    if(onb==='rho'){data.push({w:Vw,e:VE,g:'V'},{w:m,e:'g',g:'m'});zin.push(`In een maatcilinder zit {0} ${L.naam}. De ${L.naam} heeft een massa van {1}.`);gE=rhoE;vraag=`Bereken de dichtheid van ${L.naam}`;}
    else if(onb==='m'){data.push({w:Vw,e:VE,g:'V'},{w:rhoW,e:rhoE,g:'rho'});zin.push(`Je giet {0} ${L.naam} in een beker. De dichtheid van ${L.naam} is {1}.`);gE='g';vraag=`Bereken de massa van de ${L.naam}`;}
    else{data.push({w:m,e:'g',g:'m'},{w:rhoW,e:rhoE,g:'rho'});zin.push(`Je weegt {0} ${L.naam} af. De dichtheid van ${L.naam} is {1}.`);gE='cm³';vraag=`Bereken het volume van de ${L.naam}`;}
    if(!sterkeAfleider(nv,data,zin,[['De lege maatcilinder heeft een massa van {k}.','g',80,150,5],['Het is {k} in het lokaal.','°C',18,22]])){
      const d=verstoorder(nv,['Het is {k}.',18,22,1,'°C']);
      if(d){data.push({w:tussen(18,22),e:'°C',g:null,los:true});zin.push(`Het is {${data.length-1}}.`);}
    }
  }
  if(havo&&gE==='cm³'&&rand()<0.5)gE='m³';
  if(havo&&gE==='g'&&rand()<0.5)gE='kg';
  return maakOpgave({familie:'dichtheid',nv,zin,data,onb,vraagzin:vraag,gevraagdE:gE,keten:[{f:'dichtheid',onb}],stoffen,reken,invul:{}});
}

/* ---------- druk ---------- */
const DRUKKERS=[
  {zin:'Een olifant staat stil. Hij duwt met een kracht van {F} op de grond. Zijn vier voeten hebben samen een oppervlakte van {A}.',F:[40000,60000,1000],A:[0.4,0.7,0.05],Acm:false,
    intro:'In de dierentuin wordt een olifant gewogen.',sterk:[['De olifant is {k} hoog.','m',2.8,3.4,0.1],['Hij loopt met {k}.','km/h',3,6]]},
  {zin:'Een vrouw op naaldhakken duwt met {F} op de vloer. De punt van één hak heeft een oppervlakte van {A}.',F:[500,700,10],A:[0.5,1.5,0.1],Acm:true,
    intro:'Op een feest staat iemand op naaldhakken op een houten vloer.',sterk:[['De hakken zijn {k} hoog.','cm',8,12],['Ze staat daar al {k}.','min',10,30,5]]},
  {zin:'Een graafmachine drukt met {F} op de grond. De rupsbanden hebben samen een oppervlakte van {A}.',F:[150000,250000,10000],A:[3,5,0.5],Acm:false,
    intro:'Op een bouwterrein rijdt een graafmachine over zachte grond.',sterk:[['De graafmachine rijdt met {k}.','km/h',3,8],['De arm is {k} lang.','m',6,10]]},
  {zin:'Je duwt met {F} een punaise in een prikbord. De punt van de punaise heeft een oppervlakte van {A}.',F:[10,30,1],A:[0.1,0.5,0.05],Acm:'mm',
    intro:'Je hangt een poster op.',sterk:[['De poster is {k} breed.','cm',40,70,5],['Het prikbord is {k} dik.','cm',1,3]]},
];
const KISTEN=[
  {ding:'Een kist',m:[30,80,5],l:[40,80,5],b:[30,50,5],sterk:[['De kist is {k} hoog.','cm',40,70,5]]},
  {ding:'Een aquarium',m:[60,150,10],l:[60,120,10],b:[30,50,5],sterk:[['Het aquarium is {k} hoog.','cm',40,60,5],['Er zwemmen {k} vissen in.','',8,20]]},
  {ding:'Een wasmachine',m:[65,85,1],l:[55,65,5],b:[55,60,5],sterk:[['De wasmachine is {k} hoog.','cm',80,90,5],['Een wasbeurt duurt {k}.','min',60,120,10]]},
];
function genDruk(nv,onb){
  const keten=!onb&&(vanaf(nv,'gt')?rand()<0.4:nv==='kb'?rand()<0.2:false);
  if(keten){
    const K=kies(KISTEN),m=tussen(K.m[0],K.m[1],K.m[2]),cm=vanaf(nv,'gt');
    let l=tussen(K.l[0],K.l[1],K.l[2]),b=tussen(K.b[0],K.b[1],K.b[2]);
    const data=[{w:m,e:'kg',g:'m'},{w:cm?l:l/100,e:cm?'cm':'m',g:'l'},{w:cm?b:b/100,e:cm?'cm':'m',g:'b'}];
    const zin=[`${K.ding} van {0} staat op de vloer. De bodem is {1} lang en {2} breed.`];
    if(nv!=='bb')zin.unshift('Je wilt weten hoe hard iets op de vloer drukt.');
    sterkeAfleider(nv,data,zin,K.sterk);
    return maakOpgave({familie:'druk',nv,zin,data,onb:'p',vraagzin:`Bereken de druk van ${K.ding.toLowerCase().replace(/^een /,'de ').replace('de aquarium','het aquarium')} op de vloer`,gevraagdE:'Pa',
      keten:[{f:'zwaartekracht',onb:'Fz'},{f:'oppervlakte',onb:'A'},{f:'druk',onb:'p'}],constanten:['g'],invul:{F:'Fz'}});
  }
  const D=kies(DRUKKERS.filter(x=>vanaf(nv,'gt')||x.Acm===false));
  onb=onb||(nv==='bb'?'p':kies(['p','p','F','A']));
  const F=tussen(D.F[0],D.F[1],D.F[2]);
  let A=rond(tussen(D.A[0],D.A[1],D.A[2]),2),AE='m²';
  if(D.Acm===true){AE='cm²';}else if(D.Acm==='mm'){AE='mm²';}
  if((AE!=='m²')&&!vanaf(nv,'gt')){A=rond(naarSI(A,AE),6);AE='m²';}
  const p=naarSI(F,'N')/naarSI(A,AE);
  const pE=p>=1e5&&vanaf(nv,'havo')&&rand()<0.5?'kPa':'Pa';
  const FE=F>=10000&&vanaf(nv,'gt')&&rand()<0.5?'kN':'N';
  const vals={F:{w:netjes(vanSI(F,FE),FE),e:FE,g:'F'},A:{w:A,e:AE,g:'A'},p:{w:rond(vanSI(p,pE),pE==='kPa'?1:0),e:pE,g:'p'}};
  const data=[],zin=[];
  if(nv!=='bb')zin.push(D.intro);
  let tekst=D.zin;
  if(onb==='F')tekst=tekst.replace('met een kracht van {F}','').replace('met {F}','').replace('drukt  op','drukt op').replace(/\.$/,'')+'. De druk is {p}.';
  if(onb==='A')tekst=tekst.replace(/ (?:Zijn|De|De punt)[^.]*\{A\}\./,'')+' De druk is {p}.';
  for(const k of ['F','A','p'])if(tekst.includes(`{${k}}`)&&k!==onb){data.push(vals[k]);tekst=tekst.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(tekst.replace(/\s+/g,' ').replace(' .','.'));
  sterkeAfleider(nv,data,zin,D.sterk);
  const vraag={p:'Bereken de druk',F:'Bereken de kracht',A:'Bereken de oppervlakte'}[onb];
  return maakOpgave({familie:'druk',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'druk',onb}],invul:{}});
}

/* ---------- vermogen (P = W / t) ---------- */
const WERKERS=[
  {zin:'Een lift verricht {W} arbeid in {t}.',zW:'Een lift met een vermogen van {P} gaat {t} lang omhoog.',zt:'Een lift met een vermogen van {P} verricht {W} arbeid.',W:[20000,90000,1000],t:[15,45,5],intro:'In een flat gaat een lift naar boven.',sterk:[['De lift gaat {k} omhoog.','m',15,40,5],['In de lift staan {k} mensen.','',3,8]]},
  {zin:'Een kraan verricht {W} arbeid in {t}.',zW:'Een kraan met een vermogen van {P} tilt {t} lang.',zt:'Een kraan met een vermogen van {P} verricht {W} arbeid.',W:[100000,400000,10000],t:[20,60,5],intro:'Een bouwkraan tilt een stapel stenen.',sterk:[['De kraan is {k} hoog.','m',30,60,5],['De stenen hebben een massa van {k}.','kg',800,1500,100]]},
  {zin:'Een leerling loopt de trap op en verricht daarbij {W} arbeid in {t}.',zW:'Een leerling loopt in {t} de trap op. Hij levert een vermogen van {P}.',zt:'Een leerling loopt de trap op met een vermogen van {P}. Hij verricht daarbij {W} arbeid.',W:[2000,4000,100],t:[5,15,1],intro:'Bij gym doe je een traptest.',sterk:[['De trap heeft {k} treden.','',15,25],['De trap is {k} hoog.','m',3,6,0.5]]},
];
function genVermogen(nv,onb){
  if(niveau(nv).binas==='b7'&&(onb==='F'||onb==='v'||(!onb&&rand()<0.4)))return genVermogenFv(nv,onb);
  const Wk=kies(WERKERS);onb=onb||(nv==='bb'?'P':kies(['P','P','W','t']));
  const W=tussen(Wk.W[0],Wk.W[1],Wk.W[2]),t=tussen(Wk.t[0],Wk.t[1],Wk.t[2]),P=W/t;
  const WE=W>=10000&&vanaf(nv,'gt')&&rand()<0.5?'kJ':'J',PE=P>=1000&&vanaf(nv,'gt')&&rand()<0.5?'kW':'W';
  const vals={W:{w:netjes(vanSI(W,WE),WE),e:WE,g:'W'},t:{w:t,e:'s',g:'t'},P:{w:rond(vanSI(P,PE),2),e:PE,g:'P'}};
  const data=[],zin=[];if(nv!=='bb')zin.push(Wk.intro);
  let tekst={P:Wk.zin,W:Wk.zW,t:Wk.zt}[onb];
  for(const k of ['W','t','P'])if(tekst.includes(`{${k}}`)&&k!==onb){data.push(vals[k]);tekst=tekst.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(tekst);sterkeAfleider(nv,data,zin,Wk.sterk);
  const vraag={P:'Bereken het vermogen',W:'Bereken de arbeid',t:'Bereken hoe lang dat duurt'}[onb];
  return maakOpgave({familie:'vermogen',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'vermogen',onb}],invul:{}});
}

/* ---------- energie (E = P · t) ---------- */
const APPARATEN=[
  {naam:'waterkoker',P:[1800,2400,200],t:[2,5,1],te:'min'},
  {naam:'föhn',P:[1000,1600,100],t:[5,15,1],te:'min'},
  {naam:'ledlamp',P:[5,12,1],t:[3,8,1],te:'h'},
  {naam:'televisie',P:[60,150,10],t:[2,5,0.5],te:'h'},
  {naam:'laptop',P:[40,90,5],t:[2,6,1],te:'h'},
  {naam:'stofzuiger',P:[600,1200,100],t:[10,30,5],te:'min'},
];
function genEnergie(nv,onb){
  const Ap=kies(APPARATEN);onb=onb||(nv==='bb'?'E':kies(['E','E','P','t']));
  const kwh=rand()<(vanaf(nv,'havo')?0.3:0.5);
  const P=tussen(Ap.P[0],Ap.P[1],Ap.P[2]);let tW=rond(tussen(Ap.t[0],Ap.t[1],Ap.t[2]),1),tE=Ap.te;
  const reken=kwh?{E:'kWh',P:'kW',t:'h'}:null;
  if(!kwh&&nv==='bb'&&tE==='h'){tW=tW*60;tE='min';}
  if(kwh&&tE==='min')tW=kies([6,12,15,18,30]); // een nette fractie van een uur
  const E=P*naarSI(tW,tE);
  const EE=kwh?'kWh':E>=1e6&&vanaf(nv,'gt')?'kJ':E>=100000&&vanaf(nv,'gt')&&rand()<0.5?'kJ':'J';
  const PE=kwh&&rand()<0.4?'kW':'W';
  const vals={P:{w:PE==='kW'?P/1000:P,e:PE,g:'P'},t:{w:tW,e:tE,g:'t'},E:{w:rond(vanSI(E,EE),EE==='kWh'?3:0),e:EE,g:'E'}};
  const data=[],zin=[];
  if(nv!=='bb')zin.push(kies(['Thuis wil je weten hoeveel energie je apparaten gebruiken.','Op de energierekening zie je hoeveel energie je gebruikt.']));
  const tekst={E:`Een ${Ap.naam} met een vermogen van {P} staat {t} aan.`,P:`Een ${Ap.naam} staat {t} aan en gebruikt daarbij {E} energie.`,t:`Een ${Ap.naam} met een vermogen van {P} gebruikt {E} energie.`}[onb];
  let tt=tekst;for(const k of ['P','t','E'])if(tt.includes(`{${k}}`)){data.push(vals[k]);tt=tt.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(tt);
  sterkeAfleider(nv,data,zin,[['Het stopcontact levert een spanning van {k}.','V',230,230],['Eén kWh kost {k} euro.','',0.25,0.4,0.05]]);
  const vraag={E:'Bereken hoeveel energie de '+Ap.naam+' gebruikt',P:'Bereken het vermogen van de '+Ap.naam,t:'Bereken hoe lang de '+Ap.naam+' aan staat'}[onb];
  return maakOpgave({familie:'energie',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'energie',onb}],reken,invul:{}});
}

/* ---------- elektriciteit: wet van Ohm en elektrisch vermogen ---------- */
const STROOM=[
  {naam:'lampje',lw:'het',U:[3,12,1.5],I:[0.1,0.5,0.05]},
  {naam:'föhn',lw:'de',U:[230,230],I:[4,8,0.5]},
  {naam:'oplader',lw:'de',U:[5,5],I:[1,3,0.5]},
  {naam:'verwarmingselement',lw:'het',U:[230,230],I:[5,10,0.5]},
  {naam:'motortje',lw:'het',U:[6,12,3],I:[0.2,0.8,0.1]},
];
function genElektriciteit(nv,onb){
  const S=kies(STROOM),soort=onb?(['R'].includes(onb)?'weerstand':'elvermogen'):kies(['weerstand','elvermogen']);
  const U=rond(tussen(S.U[0],S.U[1],S.U[2]||1),1),I=rond(tussen(S.I[0],S.I[1],S.I[2]),2);
  const mA=I<1&&vanaf(nv,'gt')&&rand()<0.6;
  const IE=mA?'mA':'A',Iw=mA?rond(I*1000,0):I;
  const data=[],zin=[];
  if(nv!=='bb')zin.push(kies(['Bij een practicum meet je aan een schakeling.','Je onderzoekt een apparaat met een spanningsmeter en een stroommeter.']));
  if(soort==='weerstand'){
    const R=U/I;onb=onb||(nv==='bb'?'R':kies(['R','R','U','I']));
    const RE=R>=1000&&vanaf(nv,'gt')?'kΩ':'Ω';
    const vals={U:{w:U,e:'V',g:'U'},I:{w:Iw,e:IE,g:'I'},R:{w:rond(vanSI(R,RE),RE==='kΩ'?2:1),e:RE,g:'R'}};
    const T={R:`Over een ${S.naam} staat een spanning van {U}. Er loopt een stroom van {I} door.`,U:`Een ${S.naam} heeft een weerstand van {R}. Er loopt een stroom van {I} door.`,I:`Een ${S.naam} heeft een weerstand van {R}. Er staat een spanning van {U} over.`}[onb];
    let tt=T;for(const k of ['U','I','R'])if(tt.includes(`{${k}}`)){data.push(vals[k]);tt=tt.replace(`{${k}}`,`{${data.length-1}}`);}
    zin.push(tt);
    sterkeAfleider(nv,data,zin,[[`${hoofd(S.lw)} ${S.naam} staat {k} per dag aan.`,'h',2,6],[`Het vermogen van ${S.lw} ${S.naam} is {k}.`,'W',rond(U*I,1),rond(U*I,1)]]);
    const vraag={R:`Bereken de weerstand van ${S.lw} ${S.naam}`,U:'Bereken de spanning',I:'Bereken de stroomsterkte'}[onb];
    return maakOpgave({familie:'elektriciteit',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'weerstand',onb}],invul:{}});
  }
  const P=U*I;onb=onb||(nv==='bb'?'P':kies(['P','P','U','I']));
  const PE=P>=1000&&vanaf(nv,'gt')&&rand()<0.5?'kW':'W';
  const vals={U:{w:U,e:'V',g:'U'},I:{w:Iw,e:IE,g:'I'},P:{w:rond(vanSI(P,PE),2),e:PE,g:'P'}};
  const T={P:`Een ${S.naam} is aangesloten op {U}. Er loopt een stroom van {I}.`,U:`Een ${S.naam} heeft een vermogen van {P}. Er loopt een stroom van {I}.`,I:`Een ${S.naam} heeft een vermogen van {P} en is aangesloten op {U}.`}[onb];
  let tt=T;for(const k of ['U','I','P'])if(tt.includes(`{${k}}`)){data.push(vals[k]);tt=tt.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(tt);
  sterkeAfleider(nv,data,zin,[[`${hoofd(S.lw)} ${S.naam} staat {k} aan.`,'min',5,30,5],[`Het snoer is {k} lang.`,'m',1,2,0.5]]);
  const vraag={P:`Bereken het vermogen van ${S.lw} ${S.naam}`,U:'Bereken de spanning',I:'Bereken de stroomsterkte'}[onb];
  return maakOpgave({familie:'elektriciteit',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'elvermogen',onb}],invul:{}});
}

/* ---------- warmte: Q = m · c · ΔT (niet in de basis-Binas) ---------- */
// m in kg (kg) of g (g); Tb en Te in °C. kgt rekent met c in J/(g·K), dus met m in gram.
const VERWARMERS=[
  {stof:'water',zin:'Je verwarmt {m} water in een waterkoker van {Tb} tot {Te}.',m:[0.5,1.7,0.1],me:'kg',Tb:[12,20],Te:[100,100],intro:'Je zet thee.',
    sterk:[['De waterkoker heeft een vermogen van {k}.','W',1800,2400,200],['De waterkoker zelf heeft een massa van {k}.','kg',0.8,1.2,0.1],['Dat duurt {k}.','min',2,5]]},
  {stof:'water',zin:'Een pan met {m} water wordt verwarmd van {Tb} tot {Te}.',m:[1,3,0.5],me:'kg',Tb:[15,20],Te:[60,90,5],intro:'Je kookt pasta.',
    sterk:[['De pan heeft een massa van {k}.','kg',0.8,1.5,0.1],['Het gas brandt {k}.','min',5,12],['De pasta heeft een massa van {k}.','g',250,500,50]]},
  {stof:'water',zin:'In het bad komt {m} water. De boiler verwarmt het water van {Tb} tot {Te}.',m:[80,150,10],me:'kg',Tb:[10,15],Te:[37,40],intro:'Je laat een bad vollopen.',
    sterk:[['Het bad is {k} lang.','m',1.6,1.8,0.1],['Het vollopen duurt {k}.','min',8,15]]},
  {stof:'aluminium',zin:'Een aluminium blok van {m} wordt verwarmd van {Tb} tot {Te}.',m:[200,800,50],me:'g',Tb:[18,22],Te:[60,150,10],intro:'Bij een practicum verwarm je een metalen blok.',
    sterk:[['Het blok is {k} lang.','cm',4,8],['De brander staat {k} aan.','min',3,8]]},
  {stof:'koper',zin:'Een koperen pan van {m} wordt verwarmd van {Tb} tot {Te}.',m:[600,1500,100],me:'g',Tb:[18,22],Te:[80,180,10],intro:'Een kok verwarmt een lege pan.',
    sterk:[['In de pan past {k} water.','L',2,4],['De kookplaat heeft een vermogen van {k}.','W',1500,2500,500]]},
  {stof:'ijzer',zin:'Een smid verwarmt een ijzeren staaf van {m} van {Tb} tot {Te}.',m:[1,4,0.5],me:'kg',Tb:[15,20],Te:[600,900,50],intro:'In de smederij wordt een hoefijzer gemaakt.',min:'gt',
    sterk:[['De staaf is {k} lang.','cm',30,60,5],['Het vuur is {k} heet.','°C',1100,1300,50]]},
  {stof:'olijfolie',zin:'In een frituurpan zit {m} olijfolie. De olie wordt verwarmd van {Tb} tot {Te}.',m:[1,2.5,0.5],me:'kg',Tb:[18,22],Te:[170,180,5],intro:'Je bakt patat.',
    sterk:[['De frituurpan heeft een vermogen van {k}.','W',1800,2200,200],['De patat heeft een massa van {k}.','g',300,600,50]]},
];
function sig(x,n=3){if(x===0)return 0;const d=n-1-Math.floor(Math.log10(Math.abs(x)));return d>0?rond(x,d):Math.round(x/10**-d)*10**-d;}
function genWarmte(nv,onb){
  const b7=niveau(nv).binas==='b7';
  const V=kies(VERWARMERS.filter(x=>!x.min||vanaf(nv,x.min)));
  onb=onb||kies(b7?['Q','Q','m','dT']:vanaf(nv,'gt')?['Q','Q','m','Te']:['Q','Q','m']);
  const stof=soortelijkeWarmte(V.stof,nv);
  const reken=b7?null:{m:'g',c:'J/(g·K)'};
  const mW=rond(tussen(V.m[0],V.m[1],V.m[2]),2),Tb=tussen(V.Tb[0],V.Tb[1]),Te=tussen(V.Te[0],V.Te[1],V.Te[2]||1);
  const Qsi=naarSI(mW,V.me)*stof.w*(stof.e==='J/(g·K)'?1000:1)*(Te-Tb);
  const QE=Qsi>=5e6&&vanaf(nv,'gt')?'MJ':Qsi>=5e4&&vanaf(nv,'gt')?'kJ':'J';
  const Qw=sig(vanSI(Qsi,QE),3);
  const vals={m:{w:mW,e:V.me,g:'m'},Tb:{w:Tb,e:'°C',g:'Tb'},Te:{w:Te,e:'°C',g:'Te'},Q:{w:Qw,e:QE,g:'Q'}};
  const data=[],zin=[];
  if(nv!=='kb'||rand()<0.5)zin.push(V.intro);
  let tekst=V.zin;
  if(onb==='Q'){for(const k of ['m','Tb','Te']){data.push(vals[k]);tekst=tekst.replace(`{${k}}`,`{${data.length-1}}`);}zin.push(tekst);}
  else if(onb==='m'){
    tekst=tekst.replace(/ (?:van|met) \{m\}/,'').replace('{m} ','').replace(/^In het bad komt water\./,'In het bad komt water.');
    for(const k of ['Tb','Te']){data.push(vals[k]);tekst=tekst.replace(`{${k}}`,`{${data.length-1}}`);}
    zin.push(tekst);data.push(vals.Q);zin.push(`Daarvoor is {${data.length-1}} warmte nodig.`);
  }else if(onb==='Te'){
    tekst=tekst.replace(/ tot \{Te\}/,'');
    for(const k of ['m','Tb']){data.push(vals[k]);tekst=tekst.replace(`{${k}}`,`{${data.length-1}}`);}
    zin.push(tekst);data.push(vals.Q);zin.push(`Er wordt {${data.length-1}} warmte toegevoerd.`);
  }else{ // dT (havo/vwo): de begintemperatuur staat erbij, maar je hebt hem niet nodig
    tekst=tekst.replace(/ van \{Tb\} tot \{Te\}/,'').replace(/ het water van \{Tb\} tot \{Te\}/,' het water');
    data.push(vals.m);tekst=tekst.replace('{m}',`{${data.length-1}}`);zin.push(tekst);
    data.push({w:Tb,e:'°C',g:null,los:true});zin.push(`Eerst is de temperatuur {${data.length-1}}.`);
    data.push(vals.Q);zin.push(`Er wordt {${data.length-1}} warmte toegevoerd.`);
  }
  sterkeAfleider(nv,data,zin,V.sterk);
  const wat={water:'het water',olijfolie:'de olie'}[V.stof]||'het '+V.stof;
  const vraag={Q:`Bereken hoeveel warmte ${wat} opneemt`,m:`Bereken de massa van ${wat}`,Te:'Bereken de eindtemperatuur',dT:'Bereken hoeveel graden de temperatuur stijgt'}[onb];
  const gevraagdE={Q:QE,m:V.me,Te:'°C',dT:'°C'}[onb];
  return maakOpgave({familie:'warmte',nv,zin,data,onb,vraagzin:vraag,gevraagdE,vrij:onb==='dT',keten:[{f:'warmte',onb}],stoffen:[stof],reken,invul:{}});
}

/* ---------- bewegingsenergie en zwaarte-energie (niet in de basis-Binas) ---------- */
const RIJDERS=[
  {ding:'Een auto',de:'de auto',m:[900,1400,50],v:[30,100,10],ve:'km/h',intro:'Een auto rijdt over een provinciale weg.',sterk:[['De auto rijdt {k} ver.','km',5,20],['De motor heeft een vermogen van {k}.','kW',60,110,10]]},
  {ding:'Een fietser',de:'de fietser',m:[70,95,5],v:[4,8],ve:'m/s',intro:'Een fietser rijdt naar school. De massa is van fietser en fiets samen.',sterk:[['De school ligt {k} verderop.','km',2,6],['Hij doet er {k} over.','min',10,25,5]]},
  {ding:'Een voetbal',de:'de voetbal',m:[0.43,0.43],v:[15,30],ve:'m/s',intro:'Een speler neemt een strafschop.',sterk:[['De bal vliegt {k} ver.','m',11,11],['De keeper heeft een massa van {k}.','kg',75,90,5]]},
  {ding:'Een hardloper',de:'de hardloper',m:[55,80,5],v:[4,8],ve:'m/s',intro:'Een hardloper sprint naar de finish.',sterk:[['De wedstrijd is {k} lang.','m',400,400],['Zijn tijd is {k}.','s',55,70]]},
  {ding:'Een trein',de:'de trein',m:[200000,400000,50000],v:[80,140,10],ve:'km/h',min:'gt',intro:'Een intercity rijdt tussen twee steden.',sterk:[['De trein is {k} lang.','m',160,260,20],['De afstand tussen de steden is {k}.','km',30,60,5]]},
];
const HOOGTES=[
  {ding:'Een klimmer',de:'de klimmer',m:[55,85,5],h:[8,30,2],intro:'In een klimhal klimt iemand naar boven.',zin:'{ding} met een massa van {m} klimt {h} omhoog.',sterk:[['De klimwand is {k} breed.','m',4,8],['Het klimmen duurt {k}.','min',2,5]]},
  {ding:'Een karretje van een achtbaan',de:'het karretje',m:[400,700,50],h:[20,50,5],intro:'In een pretpark staat een hoge achtbaan.',zin:'{ding} met een massa van {m} wordt {h} omhoog getrokken.',sterk:[['De achtbaan is {k} lang.','m',600,1200,100],['Het karretje rijdt maximaal {k}.','km/h',80,100,10]]},
  {ding:'Een emmer cement',de:'de emmer',m:[10,25,1],h:[4,15],intro:'Op een bouwplaats wordt gemetseld.',zin:'{ding} met een massa van {m} wordt {h} omhoog gehesen.',sterk:[['Dat duurt {k}.','s',10,30,5],['De bouwvakker heeft een massa van {k}.','kg',70,95]]},
  {ding:'Een boek',de:'het boek',m:[0.4,1.2,0.1],h:[1.5,2.2,0.1],intro:'Je ruimt je boekenkast op.',zin:'{ding} met een massa van {m} leg je op een plank op {h} hoogte.',sterk:[['Het boek heeft {k} bladzijden.','',200,400,50],['De plank is {k} lang.','cm',60,120,10]]},
];
const VALLERS=[
  {ding:'Een appel',de:'de appel',m:[0.1,0.25,0.05],h:[2,5,0.5],zin:'{ding} met een massa van {m} valt uit een boom van {h} hoog.'},
  {ding:'Een steen',de:'de steen',m:[0.5,2,0.5],h:[5,20,5],zin:'{ding} met een massa van {m} valt {h} naar beneden.'},
  {ding:'Een duiker',de:'de duiker',m:[55,80,5],h:[3,10,1],zin:'{ding} met een massa van {m} springt van een duikplank van {h} hoog.'},
];
function vulDing(z,o){return z.replace('{ding}',o.ding);}
function genBewegingsenergie(nv,onb){
  const soort=onb?(['Ek','v'].includes(onb)?'ek':onb==='Ez'||onb==='h'?'ez':'ek'):kies(vanaf(nv,'gt')?['ek','ek','ez','ez','val']:['ek','ez']);
  const g=constante('g',nv).w,data=[],zin=[];
  if(soort==='val'){
    const V=kies(VALLERS),m=rond(tussen(V.m[0],V.m[1],V.m[2]),2),h=rond(tussen(V.h[0],V.h[1],V.h[2]),1);
    data.push({w:m,e:'kg',g:'m'},{w:h,e:'m',g:'h'});
    zin.push(vulDing(V.zin,V).replace('{m}','{0}').replace('{h}','{1}'),'Verwaarloos de luchtweerstand: alle zwaarte-energie wordt bewegingsenergie.');
    sterkeAfleider(nv,data,zin,[['Het vallen duurt ongeveer {k}.','s',1,2,0.5],['Het is buiten {k}.','°C',12,24]]);
    return maakOpgave({familie:'bewegingsenergie',nv,zin,data,onb:'v',vraagzin:`Bereken de snelheid waarmee ${V.de} beneden aankomt`,gevraagdE:'m/s',
      keten:[{f:'zwaarte',onb:'Ez'},{f:'kinetisch',onb:'v'}],constanten:['g'],invul:{Ek:'Ez'}});
  }
  if(soort==='ez'){
    const H=kies(HOOGTES);onb=onb||kies(vanaf(nv,'gt')?['Ez','Ez','m','h']:['Ez','Ez','h']);
    const m=rond(tussen(H.m[0],H.m[1],H.m[2]),2),h=rond(tussen(H.h[0],H.h[1],H.h[2]||1),1),Ez=m*g*h;
    const EE=Ez>=10000&&vanaf(nv,'gt')&&rand()<0.6?'kJ':'J';
    const vals={m:{w:m,e:'kg',g:'m'},h:{w:h,e:'m',g:'h'},Ez:{w:sig(vanSI(Ez,EE),3),e:EE,g:'Ez'}};
    if(nv!=='kb'||rand()<0.5)zin.push(H.intro);
    let t=vulDing(H.zin,H);
    if(onb==='m')t=t.replace(' met een massa van {m}','');
    if(onb==='h')t=t.replace(/ \{h\} omhoog/,' omhoog').replace(/ op \{h\} hoogte/,' hoog');
    for(const k of ['m','h'])if(k!==onb){data.push(vals[k]);t=t.replace(`{${k}}`,`{${data.length-1}}`);}
    zin.push(t);
    if(onb!=='Ez'){data.push(vals.Ez);zin.push(`De zwaarte-energie neemt toe met {${data.length-1}}.`);}
    sterkeAfleider(nv,data,zin,H.sterk);
    const vraag={Ez:`Bereken hoeveel zwaarte-energie ${H.de} erbij krijgt`,m:`Bereken de massa van ${H.de}`,h:`Bereken hoe hoog ${H.de} komt`}[onb];
    return maakOpgave({familie:'bewegingsenergie',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'zwaarte',onb}],constanten:['g'],invul:{}});
  }
  const B=kies(RIJDERS.filter(x=>!x.min||vanaf(nv,x.min)));onb=onb||kies(vanaf(nv,'gt')?['Ek','Ek','m','v']:['Ek','Ek','m']);
  const m=rond(tussen(B.m[0],B.m[1],B.m[2]||1),2);
  let vW=tussen(B.v[0],B.v[1],B.v[2]||1),vE=B.ve;
  if(vE==='km/h'&&!vanaf(nv,'gt')){vW=Math.round(vW/3.6);vE='m/s';}
  const v=naarSI(vW,vE),Ek=0.5*m*v*v;
  const EE=Ek>=1e6&&vanaf(nv,'gt')?'MJ':Ek>=10000&&vanaf(nv,'gt')&&rand()<0.6?'kJ':'J';
  const vals={m:{w:m,e:'kg',g:'m'},v:{w:vW,e:vE,g:'v'},Ek:{w:sig(vanSI(Ek,EE),3),e:EE,g:'Ek'}};
  const intro=nv!=='kb'||rand()<0.5;if(intro)zin.push(B.intro);
  const D=intro?hoofd(B.de):B.ding;
  const T={Ek:`${D} met een massa van {m} heeft een snelheid van {v}.`,m:`${D} heeft een snelheid van {v} en een bewegingsenergie van {Ek}.`,v:`${D} met een massa van {m} heeft een bewegingsenergie van {Ek}.`}[onb];
  let t=T;for(const k of ['m','v','Ek'])if(t.includes(`{${k}}`)){data.push(vals[k]);t=t.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(t);sterkeAfleider(nv,data,zin,B.sterk);
  const vraag={Ek:`Bereken de bewegingsenergie van ${B.de}`,m:`Bereken de massa van ${B.de}`,v:`Bereken de snelheid van ${B.de}`}[onb];
  return maakOpgave({familie:'bewegingsenergie',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='v'?'m/s':vals[onb].e,keten:[{f:'kinetisch',onb}],invul:{}});
}

/* ---------- rendement ---------- */
const OMZETTERS=[
  {ding:'Een ledlamp',de:'de ledlamp',in:'elektrische energie',uit:'licht',eta:[30,45,5],E:[600,3600,300]},
  {ding:'Een gloeilamp',de:'de gloeilamp',in:'elektrische energie',uit:'licht',eta:[4,6,1],E:[3000,9000,500]},
  {ding:'Een elektromotor',de:'de elektromotor',in:'elektrische energie',uit:'bewegingsenergie',eta:[70,90,5],E:[2000,10000,500]},
  {ding:'Een benzinemotor',de:'de motor',in:'chemische energie uit benzine',uit:'bewegingsenergie',eta:[20,35,5],E:[20000,80000,5000],groot:true},
  {ding:'Een waterkoker',de:'de waterkoker',in:'elektrische energie',uit:'warmte voor het water',eta:[80,95,5],E:[200000,500000,50000],groot:true},
  {ding:'Een zonnepaneel',de:'het zonnepaneel',in:'stralingsenergie van de zon',uit:'elektrische energie',eta:[15,22,1],E:[5000,20000,1000]},
];
function genRendement(nv,onb){
  const bk=niveau(nv).binas,[kN,kI]={basis:['Enut','Etot'],kgt:['Eaf','Eop'],b7:['Enut','Ein']}[bk];
  const O=kies(OMZETTERS);onb=onb||kies(nv==='bb'?['eta','eta','eta',kN]:['eta','eta',kN,kI]);
  const eta=tussen(O.eta[0],O.eta[1],O.eta[2]),Ein=tussen(O.E[0],O.E[1],O.E[2]);
  let eI='J',eN='J';
  if(O.groot&&vanaf(nv,'gt')){eI='kJ';eN=rand()<0.4?'J':'kJ';}
  const Enut=Ein*eta/100;
  const vals={[kI]:{w:sig(vanSI(Ein,eI),4),e:eI,g:kI},[kN]:{w:sig(vanSI(Enut,eN),4),e:eN,g:kN},eta:{w:eta,e:'%',g:'eta'}};
  // de energieën reken je in dezelfde eenheid; staan ze in J en kJ, dan reken je eerst om naar J
  const zelfde=eI===eN?eI:'J',reken={[kN]:zelfde,[kI]:zelfde};
  const data=[],zin=[];
  if(nv!=='bb')zin.push(kies(['Geen enkel apparaat zet alle energie om in nuttige energie.','Een deel van de energie gaat verloren als warmte.']));
  const T={eta:`${O.ding} krijgt {${kI}} ${O.in}. Daarvan wordt {${kN}} omgezet in ${O.uit}.`,
    [kN]:`${O.ding} krijgt {${kI}} ${O.in}. Het rendement is {eta}.`,
    [kI]:`${O.ding} levert {${kN}} ${O.uit}. Het rendement is {eta}.`}[onb];
  let t=T;for(const k of [kI,kN,'eta'])if(t.includes(`{${k}}`)){data.push(vals[k]);t=t.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(t);
  const verlies=naarSI(vals[kI].w,eI)-naarSI(vals[kN].w,eN);
  if(onb==='eta'||vanaf(nv,'gt'))sterkeAfleider(nv,data,zin,[...(onb==='eta'&&vanaf(nv,'gt')?[['De rest, {k}, wordt warmte.',eI,rond(vanSI(verlies,eI),1),rond(vanSI(verlies,eI),1)]]:[]),[`${hoofd(O.de)} staat {k} aan.`,'min',5,30,5],['De spanning is {k}.','V',230,230]]);
  const vraag={eta:`Bereken het rendement van ${O.de}`,[kN]:`Bereken hoeveel ${O.uit} ${O.de} levert`,[kI]:`Bereken hoeveel ${O.in} ${O.de} krijgt`}[onb];
  return maakOpgave({familie:'rendement',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='eta'?'%':vals[onb].e,keten:[{f:'rendement',onb}],reken,invul:{}});
}

/* ---------- trillingen: f = 1 / T ---------- */
const TRILLERS=[
  {ding:'Een stemvork',de:'de stemvork',f:[256,320,400,440,512],intro:'De muziekdocent slaat een stemvork aan.',sterk:[['De stemvork is {k} lang.','cm',10,15],['Het geluid gaat met {k} door de lucht.','m/s',343,343]]},
  {ding:'Een gitaarsnaar',de:'de snaar',f:[100,125,200,250,400],intro:'Je stemt je gitaar.',sterk:[['De snaar is {k} lang.','cm',60,65],['De gitaar heeft een massa van {k}.','kg',2,4,0.5]]},
  {ding:'Een luidspreker',de:'de luidspreker',f:[500,800,1000,1250,2000,2500],intro:'Op een toonhoogtetest hoor je een piep.',sterk:[['De luidspreker staat {k} van je af.','m',2,5],['Het geluid gaat met {k} door de lucht.','m/s',343,343]]},
  {ding:'Een hondenfluitje',de:'het fluitje',f:[20000,25000],intro:'Een hond hoort hogere tonen dan een mens.',min:'gt',sterk:[['Een mens hoort tot ongeveer {k}.','Hz',16000,20000,1000]]},
  {ding:'Een schommel',de:'de schommel',slinger:true,T:[2,2.5,3,4],intro:'Op het schoolplein schommelt een kind.',sterk:[['De touwen zijn {k} lang.','m',1.5,2.5,0.5],['Het kind heeft een massa van {k}.','kg',25,40,5]]},
  {ding:'Het hart van een sporter',de:'het hart',slinger:true,T:[0.8,1,1.25],intro:'Je meet de hartslag van een sporter in rust.',
    zf:'Tussen twee hartslagen zit {Tt}.',zT:'Het hart klopt met een frequentie van {f}.',sterk:[['De sporter heeft een massa van {k}.','kg',60,80,5],['De sporter is {k} oud.','',18,30]]},
];
function genTrilling(nv,onb){
  const Tr=kies(TRILLERS.filter(x=>!x.min||vanaf(nv,x.min)));onb=onb||kies(nv==='bb'?['f','f','Tt']:['f','Tt']);
  let f,TW,TE,fW,fE='Hz';
  if(Tr.slinger){const T=kies(Tr.T);f=1/T;TW=T;TE='s';fW=rond(f,3);}
  else{
    // in seconden alleen frequenties met een nette trillingstijd (0,004 s); in ms afgerond zoals in de tekst
    TE=nv==='bb'&&rand()<0.6?'s':'ms';
    const lijst=TE==='s'?Tr.f.filter(x=>Number.isInteger(1000/x)):Tr.f;
    f=kies(lijst.length?lijst:Tr.f);if(TE==='s'&&!Number.isInteger(1000/f))TE='ms';
    TW=TE==='s'?rond(1/f,3):rond(1000/f,2);
    fW=f;if(f>=10000&&vanaf(nv,'gt')&&rand()<0.6){fE='kHz';fW=f/1000;}
  }
  const vals={f:{w:fW,e:fE,g:'f'},Tt:{w:TW,e:TE,g:'Tt'}};
  const data=[],zin=[];
  if(nv!=='bb')zin.push(Tr.intro);
  const D=nv!=='bb'?hoofd(Tr.de):Tr.ding;
  const T=(Tr.zf?{f:Tr.zf,Tt:Tr.zT}:{f:Tr.slinger?`${D} maakt één heen-en-weerbeweging in {Tt}.`:`${D} trilt. Eén trilling duurt {Tt}.`,
    Tt:Tr.slinger?`${D} heeft een frequentie van {f}.`:`${D} trilt met een frequentie van {f}.`})[onb];
  let t=T;for(const k of ['Tt','f'])if(t.includes(`{${k}}`)){data.push(vals[k]);t=t.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(t);sterkeAfleider(nv,data,zin,Tr.sterk);
  const vraag={f:`Bereken de frequentie van ${Tr.de}`,Tt:`Bereken de trillingstijd van ${Tr.de}`}[onb];
  const gevraagdE=onb==='f'?'Hz':(Tr.slinger||nv==='bb'?'s':kies(['s','ms']));
  return maakOpgave({familie:'trilling',nv,zin,data,onb,vraagzin:vraag,gevraagdE,keten:[{f:'frequentie',onb}],invul:{}});
}

/* ---------- kracht en versnelling: F = m · a ---------- */
// Situaties zoals in centrale examens NaSk1 en natuurkunde (zelf geschreven, eigen getallen).
const VERSNELLERS=[
  {ding:'Een auto',de:'de auto',m:[900,1400,50],a:[1.5,3.5,0.5],intro:'Een auto trekt op bij een verkeerslicht.',vb:0,ve:[10,15],sterk:[['De motor heeft een vermogen van {k}.','kW',60,110,10],['Er zitten {k} mensen in de auto.','',2,5]]},
  {ding:'Een fietser',de:'de fietser',m:[75,95,5],a:[0.5,1.5,0.5],intro:'Een fietser trekt op na een kruispunt. De massa is van fietser en fiets samen.',vb:0,ve:[4,6],sterk:[['Het kruispunt ligt {k} van zijn huis.','km',1,3,0.5],['Hij fietst daarna nog {k} door.','km',2,5]]},
  {ding:'Een vrachtwagen',de:'de vrachtwagen',m:[12000,30000,2000],a:[0.5,1.5,0.5],intro:'Een volgeladen vrachtwagen rijdt weg van een stoplicht.',vb:0,ve:[6,10],min:'gt',sterk:[['De vrachtwagen is {k} lang.','m',12,18],['De lading heeft een massa van {k}.','kg',5000,10000,1000]]},
  {ding:'Een karretje van een lanceerachtbaan',de:'het karretje',m:[500,900,50],a:[6,12,1],intro:'Bij een lanceerachtbaan krijgt het karretje in korte tijd een hoge snelheid.',vb:0,ve:[25,35],sterk:[['De baan is {k} hoog.','m',30,50,5],['Er zitten {k} mensen in het karretje.','',8,12]]},
  {ding:'Een sprinter',de:'de sprinter',m:[60,85,5],a:[3,6,0.5],intro:'Bij de start van de 100 m schiet een sprinter uit de startblokken.',vb:0,ve:[6,9],sterk:[['Het record op de 100 m is {k}.','s',9.58,9.58],['De sprinter is {k} lang.','cm',175,195,5]]},
];
function genKracht(nv,onb){
  const V=kies(VERSNELLERS.filter(x=>!x.min||vanaf(nv,x.min))),b7=niveau(nv).binas==='b7';
  const m=rond(tussen(V.m[0],V.m[1],V.m[2]),2),data=[],zin=[];
  const intro=nv!=='bb';if(intro)zin.push(V.intro);
  const D=intro?hoofd(V.de):V.ding;
  // vanaf gl/tl soms eerst de versnelling uitrekenen uit de snelheid en de tijd
  if(!onb&&vanaf(nv,'gt')&&rand()<0.35){
    const ve=tussen(V.ve[0],V.ve[1]),a0=tussen(V.a[0]*2,V.a[1]*2)/2,t=Math.max(1,Math.round(ve/a0));
    data.push({w:m,e:'kg',g:'m'},{w:0,e:'m/s',g:'vb',stil:true},{w:ve,e:'m/s',g:'ve'},{w:t,e:'s',g:'t'});
    zin.push(`${D} heeft een massa van {0} en komt {1} in {3} op een snelheid van {2}.`);
    sterkeAfleider(nv,data,zin,V.sterk);
    return maakOpgave({familie:'kracht',nv,zin,data,onb:'F',vraagzin:b7?`Bereken de resulterende kracht op ${V.de}`:`Bereken de kracht die nodig is voor deze versnelling`,gevraagdE:'N',
      keten:[{f:'versnelling',onb:'a'},{f:'kracht',onb:'F'}],invul:{}});
  }
  onb=onb||kies(nv==='bb'?['F','F','a']:['F','F','m','a']);
  const a=tussen(V.a[0]*2,V.a[1]*2)/2,F=m*a;
  const FE=F>=10000&&vanaf(nv,'gt')&&rand()<0.6?'kN':'N';
  const vals={m:{w:m,e:'kg',g:'m'},a:{w:a,e:'m/s²',g:'a'},F:{w:sig(vanSI(F,FE),3),e:FE,g:'F'}};
  const naam=b7?'resulterende kracht':'kracht';
  const T={F:`${D} met een massa van {m} krijgt een versnelling van {a}.`,m:`Op ${V.de} werkt een ${naam} van {F}. De versnelling is {a}.`,a:`${D} met een massa van {m} krijgt een ${naam} van {F}.`}[onb];
  let t=T;for(const k of ['m','a','F'])if(t.includes(`{${k}}`)){data.push(vals[k]);t=t.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(hoofd(t));sterkeAfleider(nv,data,zin,V.sterk);
  const vraag={F:b7?`Bereken de resulterende kracht op ${V.de}`:'Bereken de kracht die nodig is voor deze versnelling',m:`Bereken de massa van ${V.de}`,a:`Bereken de versnelling van ${V.de}`}[onb];
  return maakOpgave({familie:'kracht',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,keten:[{f:'kracht',onb}],invul:{}});
}

/* ---------- moment en hefboom ---------- */
const DRAAIERS=[
  {zin:'Een monteur draait de wielbouten van een auto vast met een momentsleutel.',F:[100,250,10],l:[30,50,5],intro:'In de garage worden winterbanden onder een auto gezet.',sterk:[['Er zitten {k} bouten in elk wiel.','',4,5],['De auto heeft een massa van {k}.','kg',1000,1400,100]]},
  {zin:'Je duwt een deur open.',F:[10,30,2],l:[70,85,5],intro:'Je loopt de klas in.',sterk:[['De deur is {k} hoog.','m',2.1,2.3,0.1],['De deur heeft een massa van {k}.','kg',15,30,5]]},
  {zin:'Een fietsenmaker draait een moer los met een steeksleutel.',F:[80,200,10],l:[15,25,5],intro:'Bij de fietsenmaker wordt een wiel vervangen.',sterk:[['De moer heeft een diameter van {k}.','mm',13,17],['Het wiel heeft een massa van {k}.','kg',1.5,2.5,0.5]]},
];
const HEFBOMEN=[
  {ding:'een wip',intro:'Twee kinderen zitten op een wip. De wip is in evenwicht.',z1:'Daan zit {l1} van het draaipunt. Zijn gewicht is {F1}.',z2:'Lotte zit aan de andere kant, {l2} van het draaipunt.',z2F:'Lotte heeft een gewicht van {F2}.',
    F1:[300,450,10],l1:[100,180,10],l2:[100,200,10],vF:'Bereken het gewicht van Lotte',vl:'Bereken hoe ver Lotte van het draaipunt zit',sterk:[['De wip is {k} lang.','m',3.5,4,0.5]]},
  {ding:'een koevoet',intro:'Met een koevoet til je een zware kist een stukje op.',z1:'Je duwt met {F1} op de koevoet, {l1} van het draaipunt.',z2:'De kist drukt {l2} van het draaipunt op de koevoet.',z2F:'De kist drukt met {F2} op de koevoet.',
    F1:[150,300,10],l1:[80,120,10],l2:[5,15,5],vF:'Bereken de kracht waarmee de koevoet de kist omhoog duwt',vl:'Bereken de afstand van de kist tot het draaipunt',sterk:[['De kist heeft een massa van {k}.','kg',80,150,10],['De koevoet heeft een massa van {k}.','kg',2,4]]},
  {ding:'een kruiwagen',intro:'Je duwt een kruiwagen vol zand. Het draaipunt is de as van het wiel.',z1:'Het zand drukt met {F1} op de kruiwagen, {l1} van de as.',z2:'Je handen zitten {l2} van de as.',z2F:'Je tilt met {F2}.',
    F1:[500,900,50],l1:[30,50,5],l2:[120,150,10],vF:'Bereken de kracht waarmee je de handvatten optilt',vl:'Bereken de afstand van je handen tot de as',sterk:[['In de kruiwagen past {k} zand.','L',80,100,10],['Het wiel heeft een diameter van {k}.','cm',35,40,5]]},
  {ding:'een notenkraker',intro:'Je kraakt een walnoot met een notenkraker.',z1:'Je knijpt met {F1}, {l1} van het scharnier.',z2:'De noot zit {l2} van het scharnier.',z2F:'De noot breekt bij een kracht van {F2}.',
    F1:[30,60,5],l1:[12,18,1],l2:[2,4,1],vF:'Bereken de kracht op de noot',vl:'Bereken de afstand van de noot tot het scharnier',sterk:[['De noot heeft een massa van {k}.','g',8,15]]},
];
function genMoment(nv,onb){
  const b7=niveau(nv).binas==='b7',data=[],zin=[];
  if(!b7&&(onb==='M'||onb==='l'||(onb==null&&rand()<0.45))){
    const D=kies(DRAAIERS);onb=onb||kies(nv==='bb'?['M','M','F']:['M','F','l']);
    const F=tussen(D.F[0],D.F[1],D.F[2]),lcm=tussen(D.l[0],D.l[1],D.l[2]),M=F*lcm/100;
    const cm=vanaf(nv,'kb')&&rand()<0.6;
    const vals={F:{w:F,e:'N',g:'F'},l:{w:cm?lcm:lcm/100,e:cm?'cm':'m',g:'l'},M:{w:rond(M,2),e:'Nm',g:'M'}};
    if(nv!=='bb')zin.push(D.intro);
    const T={M:`${D.zin} Hij duwt met {F}, {l} van het draaipunt.`,F:`${D.zin} De kracht werkt {l} van het draaipunt. Het moment is {M}.`,l:`${D.zin} Hij duwt met {F}. Het moment is {M}.`}[onb];
    let t=T.replace('Je duwt een deur open. Hij duwt','Je duwt een deur open. Je duwt').replace('Je duwt een deur open. Hij','Je duwt een deur open. Je');
    for(const k of ['F','l','M'])if(t.includes(`{${k}}`)){data.push(vals[k]);t=t.replace(`{${k}}`,`{${data.length-1}}`);}
    zin.push(t);sterkeAfleider(nv,data,zin,D.sterk);
    const vraag={M:'Bereken het moment',F:'Bereken de kracht',l:'Bereken de afstand tot het draaipunt'}[onb];
    return maakOpgave({familie:'moment',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='l'?(cm?'cm':'m'):vals[onb].e,keten:[{f:'moment',onb}],invul:{}});
  }
  // hefboom: F1 · l1 = F2 · l2 (havo/vwo: r in plaats van l)
  const H=kies(HEFBOMEN),[L1,L2,KF2]=b7?['r1','r2','F2']:['l1','l2','F2'];
  onb=onb==='F2'||onb==='l2'||onb==='r2'?onb:kies(nv==='bb'?['F2','F2']:['F2','F2',L2]);if(onb==='l2'&&b7)onb='r2';
  const F1=tussen(H.F1[0],H.F1[1],H.F1[2]),l1=tussen(H.l1[0],H.l1[1],H.l1[2]);let l2=tussen(H.l2[0],H.l2[1],H.l2[2]);
  for(let i=0;i<20&&l2===l1;i++)l2=tussen(H.l2[0],H.l2[1],H.l2[2]);
  const F2=F1*l1/l2;
  const cm=vanaf(nv,'kb'),e=cm?'cm':'m',f=x=>cm?x:x/100;
  const vals={F1:{w:F1,e:'N',g:'F1'},l1:{w:f(l1),e,g:L1},l2:{w:f(l2),e,g:L2},F2:{w:sig(F2,3),e:'N',g:'F2'}};
  if(nv!=='bb')zin.push(H.intro);
  let z=H.z1+' '+(onb==='F2'?H.z2:H.z2F);
  for(const k of ['F1','l1','l2','F2'])if(z.includes(`{${k}}`)){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,H.sterk);
  return maakOpgave({familie:'moment',nv,zin,data,onb,vraagzin:onb==='F2'?H.vF:H.vl,gevraagdE:onb==='F2'?'N':e,keten:[{f:'hefboom',onb}],reken:{[L1]:e,[L2]:e},invul:{}});
}

/* ---------- capaciteit (vmbo) en lading (havo/vwo) ---------- */
const ACCUS=[
  {ding:'De batterij van een zoemer',de:'de zoemer',bat:'batterij',C:[220,600,20],Ce:'mAh',I:[20,60,5],intro:'Bij de voordeur hangt een zoemer op een batterij.',v:'werkt',sv:'gebruikt',sterk:[['De batterij heeft een spanning van {k}.','V',9,9],['De zoemer gaat {k} per keer.','s',3,8]]},
  {ding:'De accu van een telefoon',de:'de telefoon',bat:'accu',C:[3000,5000,500],Ce:'mAh',I:[200,500,50],intro:'Je gebruikt je telefoon de hele dag.',v:'werkt',sv:'gebruikt',sterk:[['De accu heeft een spanning van {k}.','V',3.7,3.7],['Het opladen duurt {k}.','min',60,120,30]]},
  {ding:'Een powerbank',de:'de powerbank',bat:'accu',C:[5000,20000,5000],Ce:'mAh',I:[1000,2000,500],intro:'Je laadt onderweg je telefoon op met een powerbank.',v:'levert',rest:'stroom',sv:'levert',sterk:[['De powerbank heeft een massa van {k}.','g',200,400,50],['Je telefoon heeft een accu van {k}.','mAh',3000,4500,500]]},
  {ding:'De accu van een elektrische fiets',de:'de fiets',bat:'accu',C:[10,20,2],Ce:'Ah',I:[4,8,1],intro:'Je fietst met trapondersteuning naar school.',v:'rijdt',sv:'gebruikt',sterk:[['De accu heeft een spanning van {k}.','V',36,36],['De fiets heeft een massa van {k}.','kg',22,28]]},
  {ding:'Het accupakket van een elektrisch bezorgvoertuig',de:'het voertuig',bat:'accu',C:[600,1200,100],Ce:'Ah',I:[100,200,25],intro:'In de binnenstad rijdt een elektrisch bezorgvoertuig.',v:'rijdt',sv:'gebruikt',min:'gt',sterk:[['Het voertuig rijdt met {k}.','km/h',15,25,5],['Op het dak liggen zonnepanelen van {k}.','m²',4,8]]},
];
function genLading(nv,onb){
  const b7=niveau(nv).binas==='b7',data=[],zin=[];
  if(b7){
    // I = Q / t: lading in coulomb (C); 1 Ah = 3600 C
    onb=onb||kies(['I','Ql','t']);
    const S=kies([
      {zin:'Door een lampje loopt {I}. Het lampje brandt {t}.',I:[0.1,0.5,0.05],t:[2,10,1],te:'min'},
      {zin:'Een accu wordt {t} opgeladen met {I}.',I:[2,5,0.5],t:[1,4,1],te:'h'},
      {zin:'Door een elektromotor loopt {t} lang een stroom van {I}.',I:[1,3,0.5],t:[30,120,10],te:'s'},
    ]);
    const I=rond(tussen(S.I[0],S.I[1],S.I[2]),2),tW=tussen(S.t[0],S.t[1],S.t[2]),Q=I*naarSI(tW,S.te);
    const QE=S.te==='h'&&rand()<0.5?'Ah':'C';
    const vals={I:{w:I,e:'A',g:'I'},t:{w:tW,e:S.te,g:'t'},Ql:{w:sig(vanSI(Q,QE),3),e:QE,g:'Ql'}};
    let z=onb==='Ql'?S.zin:onb==='I'?S.zin.replace(/met \{I\}|stroom van \{I\}|loopt \{I\}/,m=>m.startsWith('met')?'':m.startsWith('stroom')?'stroom':'loopt stroom')+' Er gaat {Ql} lading door.':S.zin.replace(/ \{t\}( lang)?/,'')+' Er gaat {Ql} lading door.';
    z=z.replace(/\s+/g,' ').replace(' .','.');
    for(const k of ['I','t','Ql'])if(z.includes(`{${k}}`)&&k!==onb){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
    zin.push(z);sterkeAfleider(nv,data,zin,[['De spanning is {k}.','V',6,12,6],['Het vermogen is {k}.','W',rond(I*12,1),rond(I*12,1)]]);
    const vraag={Ql:'Bereken de lading die erdoor gaat',I:'Bereken de stroomsterkte',t:'Bereken hoe lang dat duurt'}[onb];
    return maakOpgave({familie:'lading',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='Ql'?'C':onb==='t'?S.te:'A',keten:[{f:'lading',onb}],invul:{}});
  }
  const A=kies(ACCUS.filter(x=>!x.min||vanaf(nv,x.min)));onb=onb||kies(nv==='bb'?['t','t','Cap']:['t','t','Cap','I']);
  // de tijd moet een net getal zijn (zo staat hij ook in de tekst)
  let Cw,Iw;for(let i=0;i<40;i++){Cw=tussen(A.C[0],A.C[1],A.C[2]);Iw=tussen(A.I[0],A.I[1],A.I[2]);if(rond(Cw/Iw,1)===Cw/Iw)break;}
  const IeBasis=A.Ce==='mAh'?'mA':'A';
  // vanaf gl/tl soms de stroom in A bij een capaciteit in mAh: eerst omrekenen
  const Ie=vanaf(nv,'gt')&&A.Ce==='mAh'&&Iw>=500&&rand()<0.5?'A':IeBasis;
  const I=naarSI(Iw,IeBasis),t=Cw/Iw; // in uren
  const reken={Cap:A.Ce,I:IeBasis,t:'h'};
  const vals={Cap:{w:Cw,e:A.Ce,g:'Cap'},I:{w:rond(vanSI(I,Ie),3),e:Ie,g:'I'},t:{w:t,e:'h',g:'t'}};
  if(nv!=='bb')zin.push(A.intro);
  const T={t:`${A.ding} heeft een capaciteit van {Cap}. ${hoofd(A.de)} ${A.sv} een stroom van {I}.`,
    Cap:`Met een volle ${A.bat} ${A.v} ${A.de} {t} lang${A.rest?' '+A.rest:''}. De stroom is dan {I}.`,
    I:`${A.ding} heeft een capaciteit van {Cap}. Met een volle ${A.bat} ${A.v} ${A.de} {t} lang${A.rest?' '+A.rest:''}.`}[onb];
  let z=T;for(const k of ['Cap','I','t'])if(z.includes(`{${k}}`)){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,A.sterk);
  const vraag={t:`Bereken hoe lang ${A.de} het doet met een volle ${A.bat}`,Cap:`Bereken de capaciteit van de ${A.bat}`,I:'Bereken de stroomsterkte'}[onb];
  return maakOpgave({familie:'lading',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='t'?'h':onb==='Cap'?A.Ce:Ie,keten:[{f:'lading',onb}],reken,invul:{}});
}

/* ---------- transformator (niet in de basis-Binas) ---------- */
const TRAFO=[
  {ding:'de oplader van een telefoon',zin:'In de oplader zit een transformator. Die zet de netspanning van {Up} om naar {Us}.',Up:230,Us:[5,6,9,12],intro:'Je laadt je telefoon op aan het lichtnet.'},
  {ding:'een deurbel',zin:'Hij werkt via een transformator op {Us}. De transformator is aangesloten op {Up}.',Up:230,Us:[6,8,12],intro:'Een deurbel werkt niet op de netspanning.'},
  {ding:'een modeltrein',zin:'De trein krijgt {Us} uit een transformator die is aangesloten op {Up}.',Up:230,Us:[12,16,24],intro:'Je zet de modelbaan van je opa weer op.'},
  {ding:'een transformatorhuisje',zin:'In een transformatorhuisje wordt een spanning van {Up} omgezet naar {Us}.',Up:10000,Us:[230,400],intro:'In elke wijk staat een transformatorhuisje.',min:'gt'},
];
function genTransformator(nv,onb){
  const b7=niveau(nv).binas==='b7',[P,S]=b7?['Np','Ns']:['np','ns'];
  const T=kies(TRAFO.filter(x=>!x.min||vanaf(nv,x.min)));
  onb=onb||kies(['Us','Us',S,S,P]);if(onb==='ns'||onb==='Ns')onb=S;if(onb==='np'||onb==='Np')onb=P;
  const Us=kies(T.Us),Up=T.Up;
  // netjes: n_p een veelvoud van U_p / ggd, zodat n_s een heel getal is
  const ggd=(a,b)=>b?ggd(b,a%b):a,stap=Up/ggd(Up,Us);
  let np=stap*tussen(Math.ceil(400/stap),Math.max(Math.ceil(400/stap),Math.floor(5000/stap)));
  if(np<100)np=stap*Math.ceil(400/stap);
  const ns=np*Us/Up;
  const vals={Up:{w:Up,e:'V',g:'Up'},Us:{w:Us,e:'V',g:'Us'},[P]:{w:np,e:'windingen',g:P},[S]:{w:ns,e:'windingen',g:S}};
  const data=[],zin=[T.intro];
  let z;
  if(onb===S||onb===P){z=T.zin+(onb===S?' De primaire spoel heeft {'+P+'}.':' De secundaire spoel heeft {'+S+'}.');}
  else if(onb==='Us'){z=T.zin.replace(/ naar \{Us\}| op \{Us\}| \{Us\}/,m=>m.startsWith(' naar')?'':m.startsWith(' op')?'':' spanning').replace('krijgt spanning uit','krijgt spanning uit')+` De primaire spoel heeft {${P}}, de secundaire spoel {${S}}.`;}
  else z=T.zin+` De primaire spoel heeft {${P}}, de secundaire spoel {${S}}.`;
  z=z.replace('werkt via een transformator. De','werkt via een transformator. De').replace(/\s+/g,' ');
  for(const k of ['Up','Us',P,S])if(z.includes(`{${k}}`)&&k!==onb){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,[['De stroom door de secundaire spoel is {k}.','A',0.5,2,0.5],['Het lichtnet heeft een frequentie van {k}.','Hz',50,50]]);
  const vraag={Us:'Bereken de secundaire spanning',[S]:'Bereken het aantal windingen van de secundaire spoel',[P]:'Bereken het aantal windingen van de primaire spoel'}[onb];
  return maakOpgave({familie:'transformator',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb].e,vrij:onb!=='Us',keten:[{f:'transformator',onb}],invul:{}});
}

/* ---------- golven: v = f · λ (alleen havo/vwo) ---------- */
function genGolf(nv,onb){
  const soort=onb==='v'?'water':kies(['radio','radio','geluid','water','magnetron']);
  const data=[],zin=[];let cons=[],vraag,gE,o;
  if(soort==='radio'){
    const f=kies([88.5,92.6,94.3,98.9,100.7,104.4]);o=onb==='f'?'f':'lam';
    zin.push('Een radiozender zendt uit op de FM-band. Radiogolven gaan met de lichtsnelheid.');
    if(o==='lam'){data.push({w:f,e:'MHz',g:'f'});zin.push('De zender heeft een frequentie van {0}.');vraag='Bereken de golflengte';gE='m';}
    else{const lam=sig(2.99792458e8/(f*1e6),3);data.push({w:lam,e:'m',g:'lam'});zin.push('De golflengte is {0}.');vraag='Bereken de frequentie';gE='MHz';}
    cons=['clicht'];
  }else if(soort==='magnetron'){
    o=onb==='f'?'f':'lam';zin.push('Een magnetron verwarmt eten met elektromagnetische golven. Die gaan met de lichtsnelheid.');
    if(o==='lam'){data.push({w:2.45,e:'GHz',g:'f'});zin.push('De frequentie is {0}.');vraag='Bereken de golflengte';gE='cm';}
    else{data.push({w:12.2,e:'cm',g:'lam'});zin.push('De golflengte is {0}.');vraag='Bereken de frequentie';gE='GHz';}
    cons=['clicht'];
  }else if(soort==='geluid'){
    const f=kies([220,262,330,440,523,880]);o=onb==='f'?'f':'lam';
    zin.push('Een muzikant speelt een toon. Het geluid gaat door de lucht van 20 °C.');
    if(o==='lam'){data.push({w:f,e:'Hz',g:'f'});zin.push('De toon heeft een frequentie van {0}.');vraag='Bereken de golflengte van het geluid';gE='m';}
    else{data.push({w:sig(343/f,3),e:'m',g:'lam'});zin.push('De golflengte is {0}.');vraag='Bereken de frequentie';gE='Hz';}
    cons=['vgeluid'];
  }else{
    const lam=tussen(10,40,5),f=tussen(1,6)/2;o=onb||kies(['v','lam','f']);
    zin.push('In een golfbak maak je watergolven.');
    const vals={lam:{w:lam,e:'cm',g:'lam'},f:{w:f,e:'Hz',g:'f'},v:{w:rond(lam*f/100,3),e:'m/s',g:'v'}};
    const T={v:'De golven hebben een golflengte van {lam} en een frequentie van {f}.',lam:'De golven gaan met {v} en hebben een frequentie van {f}.',f:'De golven gaan met {v} en hebben een golflengte van {lam}.'}[o];
    let z=T;for(const k of ['v','lam','f'])if(z.includes(`{${k}}`)){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
    zin.push(z);vraag={v:'Bereken de snelheid van de golven',lam:'Bereken de golflengte',f:'Bereken de frequentie'}[o];gE={v:'m/s',lam:'cm',f:'Hz'}[o];
  }
  const AF={radio:[['De zendmast staat {k} van je huis.','km',5,30,5],['De zender heeft een vermogen van {k}.','kW',10,50,10]],
    magnetron:[['De magnetron heeft een vermogen van {k}.','W',700,900,100],['Het eten staat {k} in de magnetron.','min',2,5]],
    geluid:[['De muzikant staat {k} van je af.','m',3,10],['Het geluid is {k} hard.','dB',70,90,5]],
    water:[['De amplitude is {k}.','cm',1,3],['De golfbak is {k} lang.','cm',60,100,10]]}[soort];
  sterkeAfleider(nv,data,zin,AF);
  return maakOpgave({familie:'golf',nv,zin,data,onb:o,vraagzin:vraag,gevraagdE:gE,keten:[{f:'golf',onb:o}],constanten:cons,invul:{}});
}

/* ---------- lenzen: 1/f = 1/v + 1/b (niet in de basis-Binas) ---------- */
function genLens(nv,onb){
  const wilN=onb==='N';if(wilN)onb='bb';
  const vast=!!onb;onb=onb||kies(vanaf(nv,'gt')?['bb','bb','fb','vv']:['bb','bb','fb']);
  const S=kies([
    {zin:'Bij een practicum maak je met een positieve lens een scherp beeld van een lampje op een scherm.',e:'cm',f:[5,10,15,20],sterk:[['Het lampje is {k} hoog.','cm',1,3],['De lens heeft een diameter van {k}.','cm',4,6]]},
    {zin:'Een beamer maakt een scherp beeld van een klein schermpje op de muur.',e:'cm',f:[10,15,20],groot:true,sterk:[['Het beeld op de muur is {k} breed.','cm',120,200,20],['De beamer heeft een vermogen van {k}.','W',200,300,50]]},
    {zin:'Een fototoestel maakt een scherpe foto. Het beeld valt op de sensor.',e:'mm',f:[35,50],ver:true,sterk:[['De sensor is {k} breed.','mm',24,36,12],['De persoon op de foto is {k} lang.','cm',160,190,10]]},
  ].filter(x=>!(wilN&&x.ver)));
  const f=kies(S.f);
  // nette getallen: v = f + k met k een deler van f², dan is b = f + f²/k ook een heel getal
  const delers=[];for(let k=1;k<=f*f;k++)if((f*f)%k===0)delers.push(k);
  const k=S.ver?kies(delers.filter(d=>d>=f*10&&d<=f*f)):S.groot?kies(delers.filter(d=>d<f&&d>=f/10)):(l=>kies(l.length?l:delers.filter(d=>d!==f&&d>1)))(delers.filter(d=>d>=f/4&&d<=3*f&&d!==f)); // d = f geeft v = b = 2f: dan zijn de gegevens niet te onderscheiden
  const v=f+k,b=f+f*f/k;
  const vals={fb:{w:f,e:S.e,g:'fb'},vv:{w:v,e:S.e,g:'vv'},bb:{w:b,e:S.e,g:'bb'}};
  // vanaf gl/tl staat de afstand tot het voorwerp bij een foto in meter: eerst omrekenen naar mm
  if(S.ver&&vanaf(nv,'gt'))vals.vv={w:v/1000,e:'m',g:'vv'};
  const data=[],zin=[S.zin];
  const T={bb:'De lens heeft een brandpuntsafstand van {fb}. Het voorwerp staat {vv} van de lens.',fb:'Het voorwerp staat {vv} van de lens. Het beeld staat {bb} achter de lens.',vv:'De lens heeft een brandpuntsafstand van {fb}. Het beeld staat {bb} achter de lens.'}[onb];
  let z=T;for(const kk of ['fb','vv','bb'])if(z.includes(`{${kk}}`)){data.push(vals[kk]);z=z.replace(`{${kk}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,S.sterk);
  const vraag={bb:'Bereken de beeldafstand',fb:'Bereken de brandpuntsafstand van de lens',vv:'Bereken de voorwerpsafstand'}[onb];
  // soms de vergroting erbij: direct uit b en v, of (vanaf gl/tl) eerst b uitrekenen
  if(!S.ver&&(wilN||(!vast&&onb==='bb'&&rand()<0.3))){
    if(vanaf(nv,'gt')&&!wilN&&rand()<0.6){
      return maakOpgave({familie:'lens',nv,zin,data,onb:'N',vraagzin:'Bereken de lineaire vergroting',gevraagdE:'×',vrij:true,
        keten:[{f:'lens',onb:'bb'},{f:'vergroting',onb:'N'}],reken:{fb:S.e,vv:S.e,bb:S.e},invul:{}});
    }
    const d2=[vals.vv,vals.bb],z2=[S.zin,'Het voorwerp staat {0} van de lens. Het beeld staat {1} achter de lens.'];
    sterkeAfleider(nv,d2,z2,S.sterk);
    return maakOpgave({familie:'lens',nv,zin:z2,data:d2,onb:'N',vraagzin:'Bereken de lineaire vergroting',gevraagdE:'×',vrij:true,keten:[{f:'vergroting',onb:'N'}],reken:{fb:S.e,vv:S.e,bb:S.e},invul:{}});
  }
  return maakOpgave({familie:'lens',nv,zin,data,onb,vraagzin:vraag,gevraagdE:S.e,keten:[{f:'lens',onb}],reken:{fb:S.e,vv:S.e,bb:S.e},invul:{}});
}

/* ---------- serie- en parallelschakeling ---------- */
const PAREN=[[6,3],[12,6],[20,30],[30,60],[40,60],[100,25],[12,4],[30,15],[24,8],[60,40],[150,100],[200,300],[120,60]];
const SERIE_R=[10,22,33,47,56,68,100,120,150,220,330,470];
function genSchakeling(nv,onb){
  const b7=niveau(nv).binas==='b7',RK=b7?'Rtot':'Rv';
  const soort=nv==='bb'?'serie':kies(['serie','serie','parallel']);
  const keten=vanaf(nv,'gt')&&!onb&&rand()<0.35;
  const data=[],zin=[];
  let R1,R2;
  if(soort==='parallel'){[R1,R2]=schud(kies(PAREN));}else{R1=kies(SERIE_R);do{R2=kies(SERIE_R);}while(R2===R1);}
  const Rv=soort==='serie'?R1+R2:1/(1/R1+1/R2);
  const wat=kies([{een:'twee weerstanden',lw:'de weerstanden'},{een:'twee lampjes',lw:'de lampjes'}]);
  if(nv!=='bb')zin.push(kies(['Bij een practicum bouw je een schakeling.','Je onderzoekt een schakeling op het practicumbord.']));
  if(keten){
    const U=kies([6,9,12,24]),I=U/Rv,IE=I<1&&rand()<0.6?'mA':'A';
    data.push({w:R1,e:'Ω',g:'R1'},{w:R2,e:'Ω',g:'R2'},{w:U,e:'V',g:'U'});
    zin.push(`Je zet ${wat.een} van {0} en {1} ${soort==='serie'?'in serie':'parallel'} op een spanningsbron van {2}.`);
    sterkeAfleider(nv,data,zin,[['De draden zijn samen {k} lang.','cm',40,80,10]]);
    return maakOpgave({familie:'schakeling',nv,zin,data,onb:'I',vraagzin:'Bereken de stroomsterkte die de spanningsbron levert',gevraagdE:IE,
      keten:[{f:soort,onb:RK},{f:'weerstand',onb:'I'}],invul:{R:RK}});
  }
  onb=onb||(soort==='serie'&&vanaf(nv,'kb')&&rand()<0.3?'R2':RK);if(onb==='Rv'||onb==='Rtot')onb=RK;
  const kOhm=vanaf(nv,'gt')&&soort==='serie'&&R1>=100&&rand()<0.4;
  const vals={R1:{w:kOhm?R1/1000:R1,e:kOhm?'kΩ':'Ω',g:'R1'},R2:{w:R2,e:'Ω',g:'R2'},[RK]:{w:sig(Rv,3),e:'Ω',g:RK}};
  const T=onb==='R2'?`Je zet ${wat.een} in serie. De ene heeft een weerstand van {R1}. Samen hebben ze een weerstand van {${RK}}.`
    :`Je zet ${wat.een} ${soort==='serie'?'in serie':'parallel'}. Ze hebben een weerstand van {R1} en {R2}.`;
  let z=T;for(const k of ['R1','R2',RK])if(z.includes(`{${k}}`)){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,[['De spanningsbron levert {k}.','V',6,12,3],['Door de schakeling loopt {k}.','A',0.1,0.5,0.1]]);
  const vraag=onb==='R2'?`Bereken de weerstand van de andere`:`Bereken de ${b7?'totale weerstand':'vervangingsweerstand'} van de schakeling`;
  return maakOpgave({familie:'schakeling',nv,zin,data,onb,vraagzin:vraag,gevraagdE:'Ω',keten:[{f:onb==='R2'?'serie':soort,onb}],invul:{}});
}

/* ---------- draadweerstand: R = ρ · l / A (niet in de basis-Binas) ---------- */
const DRADEN=[
  {stof:'koper',zin:'Een verlengsnoer heeft koperen draden. Eén draad is {l} lang en heeft een doorsnede van {A}.',l:[10,50,5],le:'m',A:[1.5,2.5,1],intro:'Je gebruikt een lang verlengsnoer in de tuin.',sterk:[['Het snoer is aangesloten op {k}.','V',230,230],['De grasmaaier heeft een vermogen van {k}.','W',1200,1800,200]]},
  {stof:'aluminium',zin:'Een aluminium kabel is {l} lang en heeft een doorsnede van {A}.',l:[1,5,1],le:'km',A:[50,150,25],intro:'Een windmolen is met een kabel aangesloten op het net.',min:'gt',sterk:[['De windmolen is {k} hoog.','m',80,120,10],['De windmolen levert {k}.','kW',800,2000,200]]},
  {stof:'ijzer',zin:'Een ijzerdraad is {l} lang en heeft een doorsnede van {A}.',l:[2,10,1],le:'m',A:[0.5,1,0.25],intro:'Bij een practicum meet je aan draden van verschillende metalen.',sterk:[['De draad heeft een massa van {k}.','g',20,60,10],['Het is {k} in het lokaal.','°C',18,22]]},
  {stof:'constantaan',zin:'Een weerstandsdraad van constantaan is {l} lang en heeft een doorsnede van {A}.',l:[0.5,2,0.5],le:'m',A:[0.1,0.5,0.1],intro:'Bij een practicum maak je zelf een weerstand van een draad.',alleenKgt:true,sterk:[['Je windt de draad om een buis van {k}.','cm',10,20,5]]},
];
function genDraad(nv,onb){
  const b7=niveau(nv).binas==='b7';
  const D=kies(DRADEN.filter(x=>(!x.min||vanaf(nv,x.min))&&!(b7&&x.alleenKgt)));
  onb=onb||kies(vanaf(nv,'gt')?['R','R','l','A']:['R','R','l']);
  const stof=soortelijkeWeerstand(D.stof,nv);
  const lW=rond(tussen(D.l[0],D.l[1],D.l[2]),2),AW=rond(tussen(D.A[0]*100,D.A[1]*100,D.A[2]*100)/100,2);
  const Rsi=stof.w*(stof.e==='Ω·mm²/m'?1e-6:1)*naarSI(lW,D.le)/(AW*1e-6);
  const vals={l:{w:lW,e:D.le,g:'l'},A:{w:AW,e:'mm²',g:'A'},R:{w:sig(Rsi,3),e:'Ω',g:'R'}};
  const data=[],zin=[];if(nv!=='kb'||rand()<0.5)zin.push(D.intro);
  let z=D.zin;
  if(onb==='l')z=z.replace(' is {l} lang en heeft',' heeft')+' De weerstand van de draad is {R}.';
  else if(onb==='A')z=z.replace(/ en heeft een doorsnede van \{A\}/,'')+' De weerstand van de draad is {R}.';
  for(const k of ['l','A','R'])if(z.includes(`{${k}}`)&&k!==onb){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,D.sterk);
  const vraag={R:'Bereken de weerstand van de draad',l:'Bereken hoe lang de draad is',A:'Bereken de doorsnede van de draad'}[onb];
  return maakOpgave({familie:'draad',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{R:'Ω',l:D.le,A:'mm²'}[onb],keten:[{f:'draad',onb}],
    stoffen:[stof],reken:b7?null:{rhoR:'Ω·mm²/m',A:'mm²',l:'m'},invul:{}});
}

/* ---------- vloeistofdruk: p = ρ · g · h (niet in de basis-Binas) ---------- */
const DIEPTES=[
  {stof:'zeewater',zin:'Hij zwemt in zee op {h} diepte.',vh:'Bereken hoe diep de duiker zwemt',h:[5,30,1],he:'m',intro:'Een duiker bekijkt een scheepswrak.',wie:'op de duiker',sterk:[['De duiker heeft een massa van {k}.','kg',70,95,5],['Het water is {k}.','°C',12,18]]},
  {stof:'water',zin:'Het zwembad is {h} diep.',vh:'Bereken hoe diep het zwembad is',h:[180,400,20],he:'cm',intro:'In een zwembad ligt een duikring op de bodem.',wie:'op de bodem',sterk:[['Het zwembad is {k} lang.','m',25,50,25],['Het water is {k}.','°C',26,29]]},
  {stof:'water',zin:'Het water in de toren staat {h} boven de kraan.',vh:'Bereken hoe hoog het water boven de kraan staat',h:[20,45,5],he:'m',intro:'Een watertoren zorgt voor druk op de waterleiding.',wie:'bij de kraan',min:'gt',sterk:[['In de toren past {k} water.','m³',500,1000,100]]},
];
function genVloeistofdruk(nv,onb){
  const V=kies(DIEPTES.filter(x=>!x.min||vanaf(nv,x.min)));onb=onb||kies(vanaf(nv,'gt')?['p','p','h']:['p']);
  const stof=vloeistofDichtheid(V.stof,nv),g=constante('g',nv).w;
  const hW=tussen(V.h[0],V.h[1],V.h[2]),p=naarSI(stof.w,stof.e)*g*naarSI(hW,V.he);
  const pE=p>=10000&&vanaf(nv,'gt')&&rand()<0.6?'kPa':'Pa';
  const vals={h:{w:hW,e:V.he,g:'h'},p:{w:sig(vanSI(p,pE),3),e:pE,g:'p'}};
  const data=[],zin=[V.intro];
  let z=onb==='p'?V.zin:`De druk door het water ${V.wie} is {p}.`;
  for(const k of ['h','p'])if(z.includes(`{${k}}`)&&k!==onb){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,V.sterk);
  const vraag=onb==='p'?`Bereken de druk door het water ${V.wie} (zonder de luchtdruk)`:V.vh;
  return maakOpgave({familie:'vloeistofdruk',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='p'?pE:'m',keten:[{f:'vloeistofdruk',onb}],
    stoffen:[stof],constanten:['g'],reken:{rho:'kg/m³'},invul:{}});
}

/* ---------- P = F · v (alleen havo/vwo) ---------- */
const TREKKERS=[
  {ding:'Een auto',de:'de auto',v:[80,120,10],ve:'km/h',F:[400,800,50],intro:'Een auto rijdt met constante snelheid over de snelweg. De motor levert precies genoeg kracht om de wrijving te overwinnen.'},
  {ding:'Een wielrenner',de:'de wielrenner',v:[8,12],ve:'m/s',F:[20,40,5],intro:'Een wielrenner rijdt met constante snelheid tegen de wind in.'},
  {ding:'Een trein',de:'de trein',v:[100,140,10],ve:'km/h',F:[20000,60000,5000],intro:'Een trein rijdt met constante snelheid tussen twee stations.'},
];
function genVermogenFv(nv,onb){
  const T=kies(TREKKERS);onb=onb||kies(['P','P','F','v']);
  const vW=tussen(T.v[0],T.v[1],T.v[2]||1),F=tussen(T.F[0],T.F[1],T.F[2]),P=F*naarSI(vW,T.ve);
  const PE=P>=1000?'kW':'W';
  const vals={v:{w:vW,e:T.ve,g:'v'},F:{w:F,e:'N',g:'F'},P:{w:sig(vanSI(P,PE),3),e:PE,g:'P'}};
  const zin=[T.intro],data=[];
  const Z={P:`${hoofd(T.de)} rijdt met {v}. De voortstuwende kracht is {F}.`,F:`${hoofd(T.de)} rijdt met {v}. Het vermogen is {P}.`,v:`De voortstuwende kracht is {F}. Het vermogen is {P}.`}[onb];
  let z=Z;for(const k of ['v','F','P'])if(z.includes(`{${k}}`)){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,[['De rit duurt {k}.','min',20,60,10],[`${hoofd(T.de)} heeft een massa van {k}.`,'kg',70,1500,10]]);
  const vraag={P:'Bereken het vermogen',F:'Bereken de voortstuwende kracht',v:`Bereken de snelheid van ${T.de}`}[onb];
  return maakOpgave({familie:'vermogen',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='v'?'m/s':vals[onb].e,keten:[{f:'vermogenFv',onb}],invul:{}});
}

/* ---------- chemische energie (alleen havo/vwo): E_ch = r_V · V of r_m · m ---------- */
const BRANDERS=[
  {stof:'benzine',kort:'benzine',zin:'De auto verbruikt op de heenweg {V} benzine.',V:[4,40,2],Ve:'L',intro:'Je ouders rijden naar de camping.',eta:[20,30,5],nut:'bewegingsenergie',app:'de motor',sterk:[['De rit duurt {k}.','h',2,5],['De camping ligt {k} verderop.','km',200,600,50]]},
  {stof:'gasolie',kort:'diesel',zin:'De vrachtwagen verbruikt op een rit {V} diesel (gasolie).',V:[50,150,10],Ve:'L',intro:'Een vrachtwagen brengt groente naar de veiling.',eta:[30,40,5],nut:'bewegingsenergie',app:'de motor',sterk:[['De lading heeft een massa van {k}.','kg',8000,15000,1000],['De rit duurt {k}.','h',2,4]]},
  {stof:'aardgas (Gronings)',kort:'aardgas',zin:'De cv-ketel verbrandt op een koude dag {V} aardgas.',V:[3,12,1],Ve:'m³',intro:'Een huis wordt verwarmd met een cv-ketel.',eta:[90,95,5],nut:'warmte voor het huis',app:'de cv-ketel',sterk:[['Het is buiten {k}.','°C',-5,5],['Binnen is het {k}.','°C',19,21]]},
  {stof:'propaan',kort:'propaan',zin:'De terrasverwarmer verbrandt op een avond {V} propaan.',V:[0.5,2,0.5],Ve:'m³',intro:'Op een terras staat een terrasverwarmer op gas.',eta:[60,80,10],nut:'warmte',app:'de terrasverwarmer',sterk:[['De terrasverwarmer staat {k} aan.','h',3,5],['Het is buiten {k}.','°C',5,12]]},
  {stof:'hout',kort:'hout',zin:'In de kachel wordt op een avond {m} hout verbrand.',m:[5,20,1],me:'kg',intro:'In de woonkamer staat een houtkachel.',eta:[60,80,5],nut:'warmte',app:'de kachel',sterk:[['De kachel heeft een massa van {k}.','kg',90,150,10],['De kamer is {k} groot.','m²',30,50,5]]},
  {stof:'steenkool',kort:'steenkool',zin:'De centrale verbrandt per uur {m} steenkool.',m:[100,300,20],me:'ton',intro:'In een oude elektriciteitscentrale wordt steenkool verbrand.',eta:[35,45,5],nut:'elektrische energie',app:'de centrale',sterk:[['De schoorsteen is {k} hoog.','m',100,180,20]]},
];
function genChemisch(nv,onb){
  const B=kies(BRANDERS),stof=stookwaarde(B.stof),perV=stof.voor==='rV',f=perV?'chemischV':'chemischM',hoe=perV?'V':'m';
  const data=[],zin=[B.intro];
  let w,e;if(perV){w=rond(tussen(B.V[0]*2,B.V[1]*2,B.V[2]*2)/2,1);e=B.Ve;}else{w=tussen(B.m[0],B.m[1],B.m[2]);e=B.me==='ton'?'kg':B.me;if(B.me==='ton')w*=1000;}
  const hoeveelSI=naarSI(w,e),Ech=stof.w*hoeveelSI;
  const EEu=Ech>=1e11?'GJ':Ech>=1e7?'MJ':'kJ',Ew=sig(vanSI(Ech,EEu),3);
  const keten=!onb&&rand()<0.35;onb=onb||kies(['Ech','Ech',hoe]);
  if(keten){
    const eta=tussen(B.eta[0],B.eta[1],B.eta[2]);
    data.push({w,e,g:hoe});zin.push(B.zin.replace(`{${hoe}}`,'{0}'));
    data.push({w:eta,e:'%',g:'eta'});zin.push(`Het rendement van ${B.app} is {1}.`);
    sterkeAfleider(nv,data,zin,B.sterk);
    return maakOpgave({familie:'chemisch',nv,zin,data,onb:'Enut',vraagzin:`Bereken hoeveel ${B.nut} ${B.app} levert`,gevraagdE:EEu,
      keten:[{f,onb:'Ech'},{f:'rendement',onb:'Enut'}],stoffen:[stof],invul:{Ein:'Ech'}});
  }
  if(onb===hoe){
    data.push({w:Ew,e:EEu,g:'Ech'});
    zin.push(B.zin.replace(` {${hoe}}`,'')+` Daarbij komt {0} chemische energie vrij.`);
  }else{data.push({w,e,g:hoe});zin.push(B.zin.replace(`{${hoe}}`,'{0}'));}
  sterkeAfleider(nv,data,zin,[['Het rendement is {k}.','%',B.eta[0],B.eta[1],B.eta[2]]]);
  const vraag=onb==='Ech'?'Bereken hoeveel chemische energie daarbij vrijkomt':perV?`Bereken hoeveel ${B.kort} er wordt verbrand`:`Bereken de massa van de brandstof`;
  return maakOpgave({familie:'chemisch',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='Ech'?EEu:e,keten:[{f,onb}],stoffen:[stof],invul:{}});
}

/* ---------- veerconstante (alleen havo/vwo): C = F / u ---------- */
function genVeer(nv,onb){
  const data=[],zin=[];
  if(!onb&&rand()<0.4){
    // eerst de zwaartekracht op een hangend blokje
    const m=tussen(50,500,50),u=tussen(2,15);
    data.push({w:m,e:'g',g:'m'},{w:u,e:'cm',g:'u'});
    zin.push('Bij een practicum hang je een blokje aan een veer.',`Het blokje heeft een massa van {0}. De veer rekt daardoor {1} uit.`);
    sterkeAfleider(nv,data,zin,[['Zonder blokje is de veer {k} lang.','cm',8,15],['De veer heeft een massa van {k}.','g',10,30,5]]);
    return maakOpgave({familie:'veer',nv,zin,data,onb:'Cv',vraagzin:'Bereken de veerconstante',gevraagdE:'N/m',
      keten:[{f:'zwaartekracht',onb:'Fz'},{f:'veer',onb:'Cv'}],constanten:['g'],invul:{F:'Fz'}});
  }
  onb=onb||kies(['Cv','Cv','F','u']);
  const S=kies([
    {intro:'Een trampoline hangt aan veren.',zin:{Cv:'Een veer rekt {u} uit als er een kracht van {F} aan trekt.',F:'Een veer met een veerconstante van {Cv} rekt {u} uit.',u:'Aan een veer met een veerconstante van {Cv} trekt een kracht van {F}.'},C:[2000,8000,500],u:[5,20,1]},
    {intro:'Een unster is een weegschaal met een veer.',zin:{Cv:'Een kracht van {F} rekt de veer van de unster {u} uit.',F:'De veer van de unster heeft een veerconstante van {Cv} en rekt {u} uit.',u:'De veer van de unster heeft een veerconstante van {Cv}. Je hangt er een kracht van {F} aan.'},C:[200,800,50],u:[2,10,1]},
    {intro:'In een auto zitten veren in de vering.',zin:{Cv:'Een veer van de vering wordt {u} ingedrukt door een kracht van {F}.',F:'Een veer van de vering heeft een veerconstante van {Cv} en wordt {u} ingedrukt.',u:'Op een veer met een veerconstante van {Cv} drukt een kracht van {F}.'},C:[20000,40000,5000],u:[2,6,1]},
  ]);
  const C=tussen(S.C[0],S.C[1],S.C[2]),uCm=tussen(S.u[0],S.u[1],S.u[2]),F=C*uCm/100;
  const vals={Cv:{w:C,e:'N/m',g:'Cv'},u:{w:uCm,e:'cm',g:'u'},F:{w:sig(F,3),e:'N',g:'F'}};
  zin.push(S.intro);let z=S.zin[onb];
  for(const k of ['Cv','u','F'])if(z.includes(`{${k}}`)){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,[['De veer is {k} lang.','cm',10,30,5]]);
  const vraag={Cv:'Bereken de veerconstante',F:'Bereken de kracht op de veer',u:'Bereken hoeveel de veer uitrekt'}[onb];
  return maakOpgave({familie:'veer',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{Cv:'N/m',F:'N',u:'cm'}[onb],keten:[{f:'veer',onb}],invul:{}});
}

/* ---------- gravitatiekracht (alleen havo/vwo): F_g = G · m · M / r² ---------- */
function genGravitatie(nv,onb){
  onb=onb||kies(['Fg','Fg','Fg','m']);
  const S=kies([
    {intro:'Het ruimtestation ISS draait in een baan om de aarde.',ding:'het ISS',m:[420000,420000],me:'kg',r:[6770,6800,10],planeet:'aarde'},
    {intro:'Een weersatelliet hangt in een baan om de aarde.',ding:'de satelliet',m:[1500,3000,250],me:'kg',r:[42000,42200,100],planeet:'aarde'},
    {intro:'Een ruimtesonde draait in een baan om Mars.',ding:'de sonde',m:[600,1200,100],me:'kg',r:[3700,4200,100],planeet:'Mars'},
    {intro:'Een maanlander draait rond de maan voordat hij landt.',ding:'de maanlander',m:[10000,15000,1000],me:'kg',r:[1800,1900,10],planeet:'maan'},
  ]);
  const Mp=hemelMassa(S.planeet),G=CONSTANTEN.G.b7.w;
  const m=tussen(S.m[0],S.m[1],S.m[2]),rkm=tussen(S.r[0],S.r[1],S.r[2]),Fg=G*m*Mp.w/(rkm*1e3)**2;
  const vals={m:{w:m,e:'kg',g:'m'},r:{w:rkm,e:'km',g:'r'},Fg:{w:sig(Fg,3),e:'N',g:'Fg'}};
  const pl={aarde:'de aarde',maan:'de maan',Mars:'Mars'}[S.planeet];
  const data=[],zin=[S.intro];
  let z=onb==='Fg'?`${hoofd(S.ding)} heeft een massa van {m}. De afstand tot het middelpunt van ${pl} is {r}.`
    :`De afstand tot het middelpunt van ${pl} is {r}. ${hoofd(pl)} trekt met {Fg} aan ${S.ding}.`;
  for(const k of ['m','r','Fg'])if(z.includes(`{${k}}`)){data.push(vals[k]);z=z.replace(`{${k}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,[[`${hoofd(S.ding)} draait één rondje in {k}.`,'min',90,200,10],[`${hoofd(S.ding)} gaat met {k}.`,'km/h',5000,28000,1000]]);
  const vraag=onb==='Fg'?`Bereken de gravitatiekracht van ${pl} op ${S.ding}`:`Bereken de massa van ${S.ding}`;
  return maakOpgave({familie:'gravitatie',nv,zin,data,onb,vraagzin:vraag,gevraagdE:onb==='Fg'?'N':'kg',keten:[{f:'gravitatie',onb}],
    constanten:['G'],stoffen:[Mp],invul:{}});
}

/* ---------- wet van Boyle (alleen kgt): p · V = constant ---------- */
function genBoyle(nv,onb){
  onb=onb||kies(['p2','p2','V2']);
  const S=kies([
    {intro:'Je pompt een fietsband op.',z1:'In de fietspomp zit {V1} lucht met een druk van {p1}.',z2p:'Je duwt de pomp in tot er nog {V2} lucht over is.',z2V:'Je duwt de pomp in tot de druk {p2} is.',V:[200,400,50],Ve:'cm³',p:[1,1],pe:'bar',fac:[2,3,4],
      vp:'Bereken de druk in de pomp',vV:'Bereken het volume van de lucht in de pomp',sterk:[['De band is {k} lang.','cm',180,210,10]]},
    {intro:'Een injectiespuit zit vol lucht. Je houdt je vinger op de opening.',z1:'In de spuit zit {V1} lucht met een druk van {p1}.',z2p:'Je drukt de zuiger in tot {V2}.',z2V:'Je drukt de zuiger in tot de druk {p2} is.',V:[20,60,10],Ve:'mL',p:[100,100],pe:'kPa',fac:[2,4,5],
      vp:'Bereken de druk in de spuit',vV:'Bereken het volume van de lucht in de spuit',sterk:[['De spuit is {k} lang.','cm',8,12]]},
    {intro:'Een duiker blaast onder water een luchtbel uit.',z1:'Op de bodem heeft de bel een volume van {V1}. De druk is daar {p1}.',z2p:'Aan het wateroppervlak is de bel {V2} groot.',z2V:'Aan het wateroppervlak is de druk {p2}.',V:[5,20,5],Ve:'cm³',p:[200,400,100],pe:'kPa',fac:[2,3,4],omhoog:true,
      vp:'Bereken de druk aan het oppervlak',vV:'Bereken het volume van de bel aan het oppervlak',sterk:[['Het water is {k}.','°C',12,18]]},
  ]);
  const V1=tussen(S.V[0],S.V[1],S.V[2]),p1=tussen(S.p[0],S.p[1],S.p[2]||1),k=kies(S.fac);
  // indrukken: V2 = V1 / k en p2 = k · p1; de bel zet uit: p2 = p1 / k en V2 = k · V1
  const [V2,p2]=S.omhoog?[V1*k,p1/k]:[V1/k,p1*k];
  const vals={V1:{w:V1,e:S.Ve,g:'V1'},p1:{w:p1,e:S.pe,g:'p1'},V2:{w:rond(V2,2),e:S.Ve,g:'V2'},p2:{w:rond(p2,2),e:S.pe,g:'p2'}};
  if(S.omhoog&&p2<100){vals.p2.w=p2;}
  const data=[],zin=[S.intro];
  let z=S.z1+' '+(onb==='p2'?S.z2p:S.z2V)+' De temperatuur blijft gelijk.';
  for(const kk of ['V1','p1','V2','p2'])if(z.includes(`{${kk}}`)){data.push(vals[kk]);z=z.replace(`{${kk}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,S.sterk);
  return maakOpgave({familie:'boyle',nv,zin,data,onb,vraagzin:onb==='p2'?S.vp:S.vV,gevraagdE:onb==='p2'?S.pe:S.Ve,keten:[{f:'boyle',onb}],
    reken:{p1:S.pe,p2:S.pe,V1:S.Ve,V2:S.Ve},invul:{}});
}

/* ---------- eenparig versnelde beweging (kgt nr. 4; havo/vwo 35A1, kolom overige) ---------- */
const EENPARIG=[
  {intro:'Bij een stoplicht springt het licht op groen.',wie:'Een auto',voor:'hij',vb:[0,0],a:[1.5,3.5],t:[4,9],
    sterk:[['De auto heeft een massa van {k}.','kg',900,1400,50],['De maximumsnelheid is daar {k}.','km/h',50,50]]},
  {intro:'Een intercity vertrekt uit Utrecht Centraal.',wie:'De trein',voor:'hij',vb:[0,0],a:[0.5,1],t:[20,50,5],
    sterk:[['De trein is {k} lang.','m',160,260,20],['De trein heeft {k} reizigers aan boord.','',150,400,10]]},
  {intro:'Sem fietst naar school en moet een heuvel af.',wie:'Sem',voor:'hij',vb:[3,6],a:[0.5,1.5],t:[4,10],
    sterk:[['Sem en zijn fiets hebben samen een massa van {k}.','kg',70,90],['De heuvel is {k} hoog.','m',8,20]]},
  {intro:'Een vliegtuig maakt zich klaar voor de start.',wie:'Het vliegtuig',voor:'het',vb:[0,0],a:[2,3],t:[25,40,5],
    sterk:[['De startbaan is {k} lang.','m',2500,3500,100],['Het vliegtuig heeft een massa van {k}.','kg',60000,80000,5000]]},
  {intro:'Lotte skatet een lange helling af.',wie:'Lotte',voor:'ze',vb:[1,3],a:[0.5,2],t:[3,7],
    sterk:[['Haar skateboard heeft een massa van {k}.','kg',2,4],['De helling is {k} lang.','m',60,90,5]]},
];
function genEenparig(nv,onb){
  const S=kies(EENPARIG.filter(x=>nv!=='kb'||x.vb[1]===0));
  onb=onb||(nv==='kb'?'s':kies(['s','s','a']));
  // nette versnelling: vmbo op halven, havo/vwo op tienden
  const stap=vanaf(nv,'havo')?0.1:0.5;
  const a=rond(tussen(S.a[0],S.a[1],stap),2),vb=tussen(S.vb[0],S.vb[1]),t=tussen(S.t[0],S.t[1],S.t[2]||1);
  const sw=rond(vb*t+0.5*a*t*t,1);
  const data=[],zin=[S.intro];
  const vbD=vb===0?{w:0,e:'m/s',g:'vb',stil:true}:{w:vb,e:'m/s',g:'vb'};
  if(onb==='s'){
    data.push(vbD,{w:a,e:'m/s²',g:'a'},{w:t,e:'s',g:'t'});
    zin.push(vb===0?`${S.wie} trekt {0} op met een versnelling van {1}. Dat duurt {2}.`:`${S.wie} heeft een snelheid van {0} en versnelt {2} lang met een versnelling van {1}.`);
  }else{
    data.push(vbD,{w:sw,e:'m',g:'s'},{w:t,e:'s',g:'t'});
    zin.push(vb===0?`${S.wie} trekt {0} op en legt in {2} een afstand van {1} af. De versnelling is constant.`:`${S.wie} heeft een snelheid van {0} en versnelt gelijkmatig. In {2} legt ${S.voor} {1} af.`);
  }
  sterkeAfleider(nv,data,zin,S.sterk);
  const vraag={s:`Bereken de afstand die ${/^(De|Het|Een) /.test(S.wie)?S.wie.charAt(0).toLowerCase()+S.wie.slice(1):S.wie} in die tijd aflegt`,a:'Bereken de versnelling'}[onb];
  return maakOpgave({familie:'eenparig',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{s:'m',a:'m/s²'}[onb],keten:[{f:'eenparig',onb}],invul:{}});
}

/* ---------- omtreksnelheid (alleen kgt, tabel 7 nr. 6): v = π · d · n / 60 ---------- */
const OMTREKKERS=[
  {zin:'Het voorwiel van een fiets heeft een diameter van {d}. Het wiel draait met {n}.',d:[60,70,2],de:'cm',n:[150,250,10],ve:'m/s',
    intro:'Daan fietst naar de sporthal.',sterk:[['De fiets heeft {k} versnellingen.','',3,8],['Daan fietst {k} naar de sporthal.','km',3,8]],
    vv:'Bereken de snelheid van de buitenkant van het wiel',vd:'Bereken de diameter van het wiel',vn:'Bereken het toerental van het wiel'},
  {zin:'Een slijpschijf heeft een diameter van {d}. De schijf draait met {n}.',d:[115,230,5],de:'mm',n:[6000,11000,500],ve:'m/s',
    intro:'In de werkplaats wordt een metalen buis doorgeslepen.',sterk:[['De slijptol heeft een vermogen van {k}.','W',800,2000,100],['De buis is {k} lang.','m',1,3]],
    vv:'Bereken de snelheid van de rand van de schijf',vd:'Bereken de diameter van de schijf',vn:'Bereken het toerental van de schijf'},
  {zin:'De trommel van een wasmachine heeft een diameter van {d}. Bij het centrifugeren draait de trommel met {n}.',d:[44,52,2],de:'cm',n:[1000,1600,100],ve:'m/s',
    intro:'De was is bijna klaar.',sterk:[['Er zit {k} was in de trommel.','kg',4,8],['Het programma duurt nog {k}.','min',10,20,5]],
    vv:'Bereken de snelheid van de wand van de trommel',vd:'Bereken de diameter van de trommel',vn:'Bereken het toerental van de trommel'},
  {zin:'Op een draaibank draait een stalen as met een diameter van {d} met {n}.',d:[30,80,5],de:'mm',n:[300,1200,50],ve:'m/s',
    intro:'In de les metaaltechniek wordt een as afgedraaid.',sterk:[['De as is {k} lang.','cm',20,50,5],['De as heeft een massa van {k}.','kg',1,4]],
    vv:'Bereken de snijsnelheid aan de buitenkant van de as',vd:'Bereken de diameter van de as',vn:'Bereken het toerental van de as'},
];
function genOmtrek(nv,onb){
  const S=kies(OMTREKKERS);
  onb=onb||kies(['v','v','n','d']);
  const dW=tussen(S.d[0],S.d[1],S.d[2]),nW=tussen(S.n[0],S.n[1],S.n[2]);
  const dM=naarSI(dW,S.de),v=Math.PI*dM*nW/60,vW=rond(v,1);
  const vals={d:{w:dW,e:S.de,g:'d'},n:{w:nW,e:'omw/min',g:'n'},v:{w:vW,e:S.ve,g:'v'}};
  const data=[],zin=[S.intro];
  let z=S.zin;
  if(onb==='d')z=z.replace('heeft een diameter van {d}','heeft een onbekende diameter').replace('met een diameter van {d} ','')+' De snelheid aan de buitenkant is {v}.';
  if(onb==='n')z=z.replace(/ met \{n\}\./,'.').replace(' met {n}','')+' De snelheid aan de buitenkant is {v}.';
  for(const kk of ['d','n','v'])if(kk!==onb&&z.includes(`{${kk}}`)){data.push(vals[kk]);z=z.replace(`{${kk}}`,`{${data.length-1}}`);}
  zin.push(z);sterkeAfleider(nv,data,zin,S.sterk);
  return maakOpgave({familie:'omtrek',nv,zin,data,onb,vraagzin:{v:S.vv,d:S.vd,n:S.vn}[onb],gevraagdE:{v:'m/s',d:S.de,n:'omw/min'}[onb],
    keten:[{f:'omtrek',onb}],reken:{d:'m',v:'m/s',n:'omw/min'},invul:{}});
}

/* ---------- arbeid onder een hoek (havo/vwo 35A4, kolom vwo): W = F · s · cos α ---------- */
const HOEKTREKKERS=[
  {intro:'Sanne trekt haar broertje op een slee door de sneeuw.',wie:'Sanne',F:[40,90,5],s:[50,200,10],a:[20,40],
    W:'Ze trekt met een kracht van {F} aan het touw. Het touw maakt een hoek van {a} met de grond. Ze trekt de slee {s} ver.',
    F_:'Het touw maakt een hoek van {a} met de grond. Sanne trekt de slee {s} ver en verricht daarbij {W} arbeid.',
    s_:'Sanne trekt met een kracht van {F} aan het touw. Het touw maakt een hoek van {a} met de grond. Ze verricht {W} arbeid.',
    sterk:[['Haar broertje en de slee hebben samen een massa van {k}.','kg',25,40],['Ze doet er {k} over.','s',60,180,10]]},
  {intro:'Op het station trekt Ahmed zijn koffer op wieltjes achter zich aan.',wie:'Ahmed',F:[20,45,5],s:[100,400,20],a:[40,60],
    W:'Hij trekt met een kracht van {F} aan het handvat, dat een hoek van {a} met de vloer maakt. Hij loopt {s} naar het perron.',
    F_:'Het handvat maakt een hoek van {a} met de vloer. Ahmed loopt {s} naar het perron en verricht {W} arbeid op de koffer.',
    s_:'Ahmed trekt met een kracht van {F} aan het handvat, dat een hoek van {a} met de vloer maakt. Hij verricht {W} arbeid op de koffer.',
    sterk:[['De koffer heeft een massa van {k}.','kg',15,23],['Zijn trein vertrekt over {k}.','min',5,15]]},
  {intro:'Een sleepboot trekt een vrachtschip een haven in.',wie:'De sleepboot',F:[20,60,5],Fe:'kN',s:[300,900,50],a:[10,30,5],
    W:'De sleepboot trekt met een kracht van {F} aan de kabel. De kabel maakt een hoek van {a} met de vaarrichting. Het schip vaart {s} ver.',
    F_:'De kabel maakt een hoek van {a} met de vaarrichting. Het schip vaart {s} ver. De sleepboot verricht {W} arbeid.',
    s_:'De sleepboot trekt met een kracht van {F} aan de kabel, onder een hoek van {a} met de vaarrichting. De sleepboot verricht {W} arbeid.',
    sterk:[['Het vrachtschip heeft een massa van {k}.','kg',2e6,6e6,5e5],['Het schip is {k} lang.','m',90,135,5]]},
  {intro:'Mila duwt een grasmaaier over het gazon.',wie:'Mila',F:[40,80,5],s:[20,60,5],a:[30,50,5],
    W:'Ze duwt met een kracht van {F} langs de duwstang. De stang maakt een hoek van {a} met de grond. Ze duwt de maaier {s} ver.',
    F_:'De duwstang maakt een hoek van {a} met de grond. Mila duwt de maaier {s} ver en verricht {W} arbeid.',
    s_:'Mila duwt met een kracht van {F} langs de duwstang, die een hoek van {a} met de grond maakt. Ze verricht {W} arbeid.',
    sterk:[['De grasmaaier heeft een massa van {k}.','kg',18,30],['Het gazon is {k} breed.','m',6,12]]},
];
function genArbeidHoek(nv,onb){
  const S=kies(HOEKTREKKERS);
  onb=onb||kies(['W','W','F','s']);
  const eF=S.Fe||'N',Fw=tussen(S.F[0],S.F[1],S.F[2]||1),sw=tussen(S.s[0],S.s[1],S.s[2]||1),aw=tussen(S.a[0],S.a[1],S.a[2]||5);
  const W=naarSI(Fw,eF)*sw*Math.cos(aw*Math.PI/180);
  const eW=W>=1e7?'MJ':W>=1e5?'kJ':'J';
  const vals={F:{w:Fw,e:eF,g:'F'},s:{w:sw,e:'m',g:'s'},a:{w:aw,e:'°',g:'alfa'},W:{w:netjes(rond(vanSI(W,eW),3),eW),e:eW,g:'W'}};
  let z={W:S.W,F:S.F_,s:S.s_}[onb];
  const data=[];
  z=z.replace(/\{(F|s|a|W)\}/g,(_,k)=>{data.push(vals[k]);return `{${data.length-1}}`;});
  const zin=[S.intro,z];
  sterkeAfleider(nv,data,zin,S.sterk);
  const vraag={W:`Bereken de arbeid die ${S.wie==='De sleepboot'?'de sleepboot':S.wie} verricht`,F:'Bereken de kracht',s:'Bereken de afstand'}[onb];
  return maakOpgave({familie:'arbeidHoek',nv,zin,data,onb,vraagzin:vraag,gevraagdE:vals[onb==='W'?'W':onb].e,keten:[{f:'arbeidHoek',onb}],invul:{}});
}

// Zet de opgave in elkaar en reken het antwoord uit met de getallen zoals ze in de tekst staan.
/* ---------- cirkelbeweging (havo/vwo 35A2, kolom havo/vwo): v = 2π · r / T en F_mpz = m · v² / r ---------- */
// geenT: de omlooptijd is geen handig gegeven (een auto in een bocht); geenF: geen massa in de situatie (het ISS).
const CIRKELS=[
  {intro:'Lisa zit in een zweefmolen.',ding:'het stoeltje',m:[60,95,5],me:'kg',r:[5,8],re:'m',T:[4,7],Te:'s',
    zm:'Het stoeltje met Lisa heeft samen een massa van {m}.',zr:'Het stoeltje draait in een cirkel met een straal van {r}.',zT:'Eén rondje duurt {T}.',zv:'Het stoeltje gaat met een snelheid van {v}.',
    sterk:[['De zweefmolen staat op een plein van {k} breed.','m',20,40,5],['Een rit duurt {k}.','min',2,4]]},
  {intro:'Bij atletiek slingert Daan de kogel rond voordat hij loslaat.',ding:'de kogel',m:[4,7,1],me:'kg',r:[150,190,10],re:'cm',T:[0.45,0.6,0.05],Te:'s',
    zm:'De kogel heeft een massa van {m}.',zr:'De kogel draait in een cirkel met een straal van {r}.',zT:'Het laatste rondje duurt {T}.',zv:'In het laatste rondje gaat de kogel {v}.',
    sterk:[['Daan gooit de kogel {k} ver.','m',40,65,5],['Daan heeft een massa van {k}.','kg',85,110,5]]},
  {intro:'Een auto rijdt door een rotonde.',ding:'de auto',m:[900,1500,50],me:'kg',r:[12,25],re:'m',geenT:true,v:[20,35,5],ve:'km/h',
    zm:'De auto heeft een massa van {m}.',zr:'De auto rijdt in een cirkel met een straal van {r}.',zv:'De auto rijdt {v}.',
    sterk:[['De rotonde heeft {k} afslagen.','',4,4],['De motor van de auto levert {k}.','kW',60,90,5]]},
  {intro:'Het ruimtestation ISS draait in een cirkelbaan om de aarde.',ding:'het ISS',geenF:true,r:[6770,6800,10],re:'km',T:[91,93],Te:'min',ve:'m/s',
    zr:'De straal van de baan is {r}.',zT:'Eén rondje om de aarde duurt {T}.',zv:'Het ISS gaat met een snelheid van {v}.',
    sterk:[['Het ISS heeft een massa van {k}.','kg',420000,420000],['Er wonen {k} astronauten aan boord.','',6,7]]},
];
function genCirkel(nv,onb){
  let S=kies(CIRKELS);
  if(onb==='Fmpz'&&S.geenF)S=CIRKELS[0];
  if(onb==='To'&&S.geenT)S=CIRKELS[0];
  const modi=[];
  if(!S.geenT)modi.push('v','To');
  if(!S.geenF)modi.push('Fmpz','Fmpz');
  if(!['v','To','Fmpz'].includes(onb))onb=kies(modi);
  if(onb==='v'&&S.geenT)onb='Fmpz';
  const rW=rond(tussen(S.r[0],S.r[1],S.r[2]||1),2),rM=naarSI(rW,S.re);
  let TW,TS,vS;
  if(S.geenT){const vk=tussen(S.v[0],S.v[1],S.v[2]);vS=naarSI(vk,S.ve);TW=null;}
  else{TW=rond(tussen(S.T[0],S.T[1],S.T[2]||1),2);TS=naarSI(TW,S.Te);vS=2*Math.PI*rM/TS;}
  const ve=S.ve||'m/s';
  // keten: bij een gegeven omlooptijd reken je eerst de baansnelheid uit
  const keten=onb==='Fmpz'&&!S.geenT&&rand()<0.6;
  const vW=S.geenT?vanSI(vS,ve):sig(vanSI(vS,ve),2);
  const mW=S.geenF?null:tussen(S.m[0],S.m[1],S.m[2]||1);
  const vals={m:{w:mW,e:S.me,g:'m'},r:{w:rW,e:S.re,g:'rc'},T:{w:TW,e:S.Te,g:'To'},v:{w:vW,e:ve,g:'v'}};
  const welke=onb==='v'?['r','T']:onb==='To'?['r','v']:keten?['m','r','T']:['m','r','v'];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(S['z'+k].replace(`{${k}}`,`{${data.length-1}}`));}
  sterkeAfleider(nv,data,zin,S.sterk);
  const wie=S.ding;
  const vraag={v:`Bereken de snelheid van ${wie}`,To:`Bereken hoe lang één rondje duurt`,Fmpz:`Bereken de middelpuntzoekende kracht op ${wie}`}[onb];
  const gE={v:'m/s',To:S.Te||'s',Fmpz:'N'}[onb];
  const ketenL=onb==='v'?[{f:'baan',onb:'v'}]:onb==='To'?[{f:'baan',onb:'To'}]:keten?[{f:'baan',onb:'v'},{f:'mpz',onb:'Fmpz'}]:[{f:'mpz',onb:'Fmpz'}];
  return maakOpgave({familie:'cirkel',nv,zin,data,onb,vraagzin:vraag,gevraagdE:gE,keten:ketenL,invul:{}});
}

/* ---------- veerenergie (havo/vwo 35A4, kolom vwo): E_v = ½ · C · u² ---------- */
const VEREN=[
  {intro:'In een flipperkast schiet een veer de bal weg.',ding:'de bal',C:[200,600,50],u:[4,10],m:[80,80],sterk:[['De flipperkast is {k} lang.','cm',100,130,10],['Een spel duurt {k}.','min',3,6]]},
  {intro:'Een speelgoedpistool schiet een schuimpijltje weg met een veer.',ding:'het pijltje',C:[150,400,50],u:[3,6],m:[2,4],sterk:[['Het pistool is {k} lang.','cm',25,40,5],['Er passen {k} pijltjes in.','',6,12,2]]},
  {intro:'Een springstok (pogostick) heeft een stevige veer.',ding:'Joris',C:[8000,15000,1000],u:[5,12],m:null,sterk:[['Joris springt {k} keer achter elkaar.','',20,50,5],['De stok is {k} lang.','cm',90,110,5]]},
];
function genVeerEnergie(nv,onb){
  const S=kies(VEREN);
  if(!['Ev','Cv','u','v'].includes(onb))onb=kies(S.m?['Ev','Ev','Cv','u','v']:['Ev','Ev','Cv','u']);
  if(onb==='v'&&!S.m)onb='Ev';
  const C=tussen(S.C[0],S.C[1],S.C[2]||1),uCm=tussen(S.u[0],S.u[1]),E=0.5*C*(uCm/100)**2;
  const vals={Cv:{w:C,e:'N/m',g:'Cv'},u:{w:uCm,e:'cm',g:'u'},Ev:{w:sig(E,2),e:'J',g:'Ev'}};
  const data=[],zin=[S.intro];
  const zinnen={Cv:'De veer heeft een veerconstante van {Cv}.',u:'De veer wordt {u} ingedrukt.',Ev:'In de ingedrukte veer zit {Ev} veerenergie.'};
  const welke={Ev:['Cv','u'],Cv:['Ev','u'],u:['Ev','Cv'],v:['Cv','u']}[onb];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace(`{${k}}`,`{${data.length-1}}`));}
  if(onb==='v'){
    const mg=tussen(S.m[0],S.m[1]);data.push({w:mg,e:'g',g:'m'});
    zin.push(`${hoofd(S.ding)} heeft een massa van {${data.length-1}}. Alle veerenergie wordt bewegingsenergie.`);
    sterkeAfleider(nv,data,zin,S.sterk);
    return maakOpgave({familie:'veerenergie',nv,zin,data,onb:'v',vraagzin:`Bereken met welke snelheid ${S.ding} wegschiet`,gevraagdE:'m/s',
      keten:[{f:'veerEnergie',onb:'Ev'},{f:'kinetisch',onb:'v'}],invul:{Ek:'Ev'}});
  }
  sterkeAfleider(nv,data,zin,S.sterk);
  const vraag={Ev:'Bereken de veerenergie',Cv:'Bereken de veerconstante',u:'Bereken hoeveel de veer is ingedrukt'}[onb];
  return maakOpgave({familie:'veerenergie',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{Ev:'J',Cv:'N/m',u:'cm'}[onb],keten:[{f:'veerEnergie',onb}],invul:{}});
}

/* ---------- massa-veersysteem (havo/vwo 35B1, kolom havo/vwo): T = 2π · √(m / C) ---------- */
const TRILVEREN=[
  {intro:'Bij een practicum hang je een blokje aan een veer en laat je het op en neer trillen.',ding:'het blokje',m:[50,250,50],me:'g',C:[10,40,5],
    sterk:[['De veer is zonder blokje {k} lang.','cm',8,15],['Je laat het blokje {k} trillen.','s',10,30,5]]},
  {intro:'Een auto veert na een drempel op en neer.',ding:'de auto',m:[250,400,25],me:'kg',C:[15000,30000,1000],mtekst:'Op één veer rust {m} van de auto.',
    sterk:[['De drempel is {k} hoog.','cm',6,10],['De auto rijdt {k}.','km/h',25,30,5]]},
  {intro:'Een bungeejumper hangt na de sprong op en neer aan het elastiek.',ding:'de jumper',m:[60,90,5],me:'kg',C:[80,150,10],ctekst:'Het elastiek werkt als een veer met een veerconstante van {Cv}.',
    sterk:[['De brug is {k} hoog.','m',40,60,5],['Het elastiek is {k} lang.','m',15,25,5]]},
];
function genMassaVeer(nv,onb){
  const S=kies(TRILVEREN);
  if(!['Tt','m','Cv'].includes(onb))onb=kies(['Tt','Tt','m','Cv']);
  const mW=tussen(S.m[0],S.m[1],S.m[2]),C=tussen(S.C[0],S.C[1],S.C[2]),T=2*Math.PI*Math.sqrt(naarSI(mW,S.me)/C);
  // soms is de frequentie gegeven: dan reken je eerst de trillingstijd uit
  const metF=onb!=='Tt'&&rand()<0.35;
  const TW=sig(T,2),fW=sig(1/T,2);
  const vals={m:{w:mW,e:S.me,g:'m'},Cv:{w:C,e:'N/m',g:'Cv'},Tt:metF?{w:fW,e:'Hz',g:'f'}:{w:TW,e:'s',g:'Tt'}};
  const zinnen={m:S.mtekst||`${hoofd(S.ding)} heeft een massa van {m}.`,Cv:S.ctekst||'De veer heeft een veerconstante van {Cv}.',
    Tt:metF?'De frequentie van de trilling is {Tt}.':'Eén trilling duurt {Tt}.'};
  const welke={Tt:['m','Cv'],m:['Cv','Tt'],Cv:['m','Tt']}[onb];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace(`{${k}}`,`{${data.length-1}}`));}
  sterkeAfleider(nv,data,zin,S.sterk);
  const vraag={Tt:'Bereken de trillingstijd',m:`Bereken de massa ${S.mtekst?'die op één veer rust':`van ${S.ding}`}`,Cv:'Bereken de veerconstante'}[onb];
  const keten=metF?[{f:'frequentie',onb:'Tt'},{f:'massaVeer',onb}]:[{f:'massaVeer',onb}];
  return maakOpgave({familie:'massaveer',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{Tt:'s',m:S.me,Cv:'N/m'}[onb],keten,invul:{}});
}

/* ---------- impuls (havo/vwo 35A3, kolom overige): p = m · v ---------- */
const IMPULSEN=[
  {intro:'Bij een strafschop schiet Noa de bal hard weg.',ding:'de bal',m:[430,430],me:'g',v:[20,30],ve:'m/s',sterk:[['Het doel is {k} breed.','m',7.32,7.32],['De stip ligt {k} van de doellijn.','m',11,11]]},
  {intro:'Een tennisser slaat een snelle opslag.',ding:'de bal',m:[57,58],me:'g',v:[150,200,10],ve:'km/h',sterk:[['Het net is {k} hoog.','cm',91,91],['De wedstrijd duurt {k}.','h',2,3]]},
  {intro:'Een vrachtwagen rijdt over de snelweg.',ding:'de vrachtwagen',m:[12000,40000,2000],me:'kg',v:[70,85,5],ve:'km/h',sterk:[['De vrachtwagen is {k} lang.','m',12,18],['De motor levert {k}.','kW',300,400,20]]},
];
function genImpuls(nv,onb){
  const S=kies(IMPULSEN);
  if(!['pi','m','v'].includes(onb))onb=kies(['pi','pi','m','v']);
  const mW=tussen(S.m[0],S.m[1],S.m[2]||1),vW=tussen(S.v[0],S.v[1],S.v[2]||1),p=naarSI(mW,S.me)*naarSI(vW,S.ve);
  const vals={m:{w:mW,e:S.me,g:'m'},v:{w:vW,e:S.ve,g:'v'},pi:{w:sig(p,3),e:'kg·m/s',g:'pi'}};
  const zinnen={m:`${hoofd(S.ding)} heeft een massa van {m}.`,v:`${hoofd(S.ding)} gaat {v}.`,pi:`De impuls van ${S.ding} is {pi}.`};
  const welke={pi:['m','v'],m:['v','pi'],v:['m','pi']}[onb];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace(`{${k}}`,`{${data.length-1}}`));}
  sterkeAfleider(nv,data,zin,S.sterk);
  const vraag={pi:`Bereken de impuls van ${S.ding}`,m:`Bereken de massa van ${S.ding}`,v:`Bereken de snelheid van ${S.ding}`}[onb];
  return maakOpgave({familie:'impuls',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{pi:'kg·m/s',m:S.me,v:S.ve}[onb],keten:[{f:'impuls',onb}],invul:{}});
}

/* ---------- tandwieloverbrenging (kgt tabel 7 nr. 7): n₁ · z₁ = n₂ · z₂ en n₁ · d₁ = n₂ · d₂ ---------- */
const TANDWIELEN=[
  {soort:'z',intro:'Emma fietst naar school.',een:'het voortandwiel',twee:'het achtertandwiel',n2naam:'het achterwiel',z1:[38,48,2],z2:[14,24,2],n1:[60,90,5],fiets:true,
    z1t:'Het voortandwiel heeft {z1}.',z2t:'Het achtertandwiel heeft {z2}.',n1t:'Emma trapt met {n1}.',n2t:'Het achterwiel draait met {n2}.',
    sterk:[['De ketting is {k} lang.','cm',100,120,5],['Emma fietst {k} naar school.','km',3,8]]},
  {soort:'z',intro:'Met een handboor maak je een gat in een plank.',een:'het grote tandwiel',twee:'het kleine tandwiel',n2naam:'de boor',z1:[48,60,4],z2:[12,16,2],n1:[60,120,10],
    z1t:'Het grote tandwiel aan de slinger heeft {z1}.',z2t:'Het kleine tandwiel aan de boor heeft {z2}.',n1t:'Je draait de slinger met {n1}.',n2t:'De boor draait met {n2}.',
    sterk:[['De plank is {k} dik.','cm',2,4],['Het gat moet {k} diep worden.','mm',15,30,5]]},
  {soort:'d',intro:'Een kolomboormachine heeft een V-snaar tussen de motor en de boorspil.',een:'de schijf op de motor',twee:'de schijf op de boorspil',n1naam:'de motor',n2naam:'de boorspil',d1:[6,10,1],d2:[8,16,2],n1:[1400,1400],
    d1t:'De schijf op de motor heeft een diameter van {d1}.',d2t:'De schijf op de boorspil heeft een diameter van {d2}.',n1t:'De motor draait met {n1}.',n2t:'De boorspil draait met {n2}.',
    sterk:[['De motor heeft een vermogen van {k}.','W',350,550,50],['De boor heeft een diameter van {k}.','mm',6,12]]},
  {soort:'d',intro:'In een wasmachine drijft een riem de trommel aan.',een:'de schijf op de motor',twee:'de schijf op de trommel',n1naam:'de motor',n2naam:'de trommel',d1:[4,6,1],d2:[28,34,2],n1:[8000,12000,500],
    d1t:'De schijf op de motor heeft een diameter van {d1}.',d2t:'De schijf op de trommel heeft een diameter van {d2}.',n1t:'Bij het centrifugeren draait de motor met {n1}.',n2t:'De trommel draait met {n2}.',
    sterk:[['Er zit {k} was in de trommel.','kg',4,8],['Het programma duurt nog {k}.','min',10,20,5]]},
];
function genTandwiel(nv,onb){
  const S=kies(TANDWIELEN),z=S.soort==='z',k1=z?'z1':'d1',k2=z?'z2':'d2',e=z?'tanden':'cm';
  if(!['n2','n1',k2].includes(onb))onb=kies(['n2','n2','n1',k2]);
  // zoek nette getallen: het toerental van het tweede wiel is een heel getal
  let a1,a2,n1,n2;
  for(let i=0;i<60;i++){a1=tussen(S[k1][0],S[k1][1],S[k1][2]||1);a2=tussen(S[k2][0],S[k2][1],S[k2][2]||1);n1=tussen(S.n1[0],S.n1[1],S.n1[2]||1);n2=n1*a1/a2;if(a1!==a2&&Math.abs(n2-Math.round(n2))<1e-9)break;}
  n2=rond(n2,1);
  // fiets (vanaf gl/tl): daarna de snelheid met de omtreksnelheid
  const keten=S.fiets&&onb==='n2'&&vanaf(nv,'gt')&&rand()<0.5;
  const vals={[k1]:{w:a1,e,g:k1},[k2]:{w:a2,e,g:k2},n1:{w:n1,e:'omw/min',g:'n1'},n2:{w:n2,e:'omw/min',g:'n2'}};
  const welke={n2:[k1,k2,'n1'],n1:[k1,k2,'n2'],[k2]:[k1,'n1','n2']}[onb];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(S[k+'t'].replace(`{${k}}`,`{${data.length-1}}`));}
  const reken={n1:'omw/min',n2:'omw/min',[k1]:e,[k2]:e};
  if(keten){
    const dW=tussen(66,70,2);data.push({w:dW,e:'cm',g:'d'});zin.push(`Het achterwiel heeft een diameter van {${data.length-1}}.`);
    sterkeAfleider(nv,data,zin,S.sterk);
    return maakOpgave({familie:'tandwiel',nv,zin,data,onb:'v',vraagzin:'Bereken hoe snel Emma fietst',gevraagdE:'km/h',
      keten:[{f:'tandwielZ',onb:'n2'},{f:'omtrek',onb:'v'}],invul:{n:'n2'},reken:{...reken,n:'omw/min',d:'m',v:'m/s'}});
  }
  sterkeAfleider(nv,data,zin,S.sterk);
  const vraag={n2:`Bereken het toerental van ${S.n2naam||S.twee}`,n1:`Bereken het toerental van ${S.n1naam||S.een}`,
    [k2]:z?`Bereken hoeveel tanden ${S.twee} heeft`:`Bereken de diameter van ${S.twee}`}[onb];
  return maakOpgave({familie:'tandwiel',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{n2:'omw/min',n1:'omw/min',[k2]:e}[onb],
    keten:[{f:z?'tandwielZ':'tandwielD',onb}],invul:{},reken,vrij:onb==='z2'});
}

/* ---------- maximale schuifwrijvingskracht (havo/vwo 35A3, kolom vwo): F_w,s,max = f · F_n ---------- */
const WRIJVERS=[
  {intro:'Sem wil een kast over de vloer schuiven.',ding:'de kast',vlak:'De vloer is vlak',m:[40,90,5],f:[0.3,0.6,0.05],vraag:'Bereken hoe groot de kracht minstens moet zijn om de kast in beweging te krijgen',
    sterk:[['De kast is {k} hoog.','cm',180,220,10],['Sem moet de kast {k} verschuiven.','m',2,5]]},
  {intro:'Een krat met flessen staat in de laadbak van een busje.',ding:'het krat',vlak:'De laadbak is vlak',m:[15,25,1],f:[0.3,0.5,0.05],vraag:'Bereken de grootste wrijvingskracht op het krat',
    sterk:[['Het busje rijdt {k}.','km/h',30,50,5],['In het krat zitten {k} flessen.','',12,24,6]]},
];
function genWrijving(nv,onb){
  const S=kies(WRIJVERS);
  if(!['Fw','Fn'].includes(onb))onb=kies(['Fw','Fw','Fn']);
  const m=tussen(S.m[0],S.m[1],S.m[2]),f=rond(tussen(S.f[0],S.f[1],S.f[2]),2),g=constante('g',nv).w,Fz=m*g;
  const data=[],zin=[S.intro];
  const fz=()=>{data.push({w:f,e:'geen eenheid',g:'fw'});zin.push(`De wrijvingscoëfficiënt tussen ${S.ding} en de ondergrond is {${data.length-1}}.`);};
  if(onb==='Fw'&&rand()<0.6){
    // eerst de normaalkracht: op een vlakke vloer is F_n even groot als F_z
    data.push({w:m,e:'kg',g:'m'});zin.push(`${hoofd(S.ding)} heeft een massa van {0}.`);fz();
    zin.push(`${S.vlak}, dus de normaalkracht is even groot als de zwaartekracht.`);
    sterkeAfleider(nv,data,zin,S.sterk);
    return maakOpgave({familie:'wrijving',nv,zin,data,onb:'Fw',vraagzin:S.vraag,gevraagdE:'N',
      keten:[{f:'zwaartekracht',onb:'Fz'},{f:'wrijving',onb:'Fw'}],constanten:['g'],invul:{Fn:'Fz'}});
  }
  const Fn=sig(Fz,3),Fw=sig(f*Fz,3);
  if(onb==='Fw'){data.push({w:Fn,e:'N',g:'Fn'});zin.push(`De normaalkracht op ${S.ding} is {0}.`);fz();}
  else{fz();data.push({w:Fw,e:'N',g:'Fw'});zin.push(`Met een kracht van {1} komt ${S.ding} net in beweging.`);}
  sterkeAfleider(nv,data,zin,S.sterk);
  return maakOpgave({familie:'wrijving',nv,zin,data,onb,vraagzin:onb==='Fw'?S.vraag:`Bereken de normaalkracht op ${S.ding}`,gevraagdE:'N',keten:[{f:'wrijving',onb}],invul:{}});
}

/* ---------- luchtweerstand (havo/vwo 35A3, kolom vwo): F_w,l = ½ · ρ · C_w · A · v² ---------- */
// De dichtheid van lucht staat in de opgave, zodat de leerling niet hoeft te zoeken bij welke temperatuur.
const LUCHTERS=[
  {intro:'Een wielrenner rijdt een tijdrit.',ding:'de wielrenner',Cw:[0.8,0.9,0.05],A:[0.30,0.40,0.02],v:[30,45,1],ve:'km/h',Ae:'m²',
    sterk:[['De wielrenner en de fiets hebben samen een massa van {k}.','kg',75,90,5],['De tijdrit is {k} lang.','km',20,40,5]]},
  {intro:'Een auto rijdt over de snelweg.',ding:'de auto',Cw:[0.25,0.35,0.01],A:[2.0,2.4,0.1],v:[80,130,10],ve:'km/h',Ae:'m²',
    sterk:[['De auto heeft een massa van {k}.','kg',1100,1600,100],['De rit duurt {k}.','min',30,90,10]]},
  {intro:'Een parachutist valt met een constante snelheid voordat de parachute opengaat.',ding:'de parachutist',Cw:[1.0,1.2,0.1],A:[0.6,0.8,0.05],v:[45,60,1],ve:'m/s',Ae:'m²',geenP:true,
    sterk:[['Het vliegtuig vliegt op {k} hoogte.','m',3000,4000,500],['De parachute heeft een oppervlakte van {k}.','m²',20,30,2]]},
];
function genLuchtweerstand(nv,onb){
  const S=kies(LUCHTERS);
  if(!['Fl','v','P'].includes(onb))onb=kies(S.geenP?['Fl','Fl','v']:['Fl','Fl','v','P']);
  if(onb==='P'&&S.geenP)onb='Fl';
  const rho=1.2,Cw=rond(tussen(S.Cw[0],S.Cw[1],S.Cw[2]),2),A=rond(tussen(S.A[0],S.A[1],S.A[2]),2),vW=tussen(S.v[0],S.v[1],S.v[2]);
  const vS=naarSI(vW,S.ve),Fl=0.5*rho*Cw*A*vS**2;
  const data=[{w:rho,e:'kg/m³',g:'rho'},{w:Cw,e:'geen eenheid',g:'Cw'},{w:A,e:S.Ae,g:'A'}];
  const zin=[S.intro,'De dichtheid van de lucht is {0}.',`De luchtweerstandscoëfficiënt van ${S.ding} is {1} en de frontale oppervlakte is {2}.`];
  if(onb==='v'){data.push({w:sig(Fl,3),e:'N',g:'Fl'});zin.push(`De luchtweerstand op ${S.ding} is {3}.`);}
  else{data.push({w:vW,e:S.ve,g:'v'});zin.push(`${hoofd(S.ding)} gaat {3}.`);}
  sterkeAfleider(nv,data,zin,S.sterk);
  if(onb==='P')return maakOpgave({familie:'luchtweerstand',nv,zin,data,onb:'P',vraagzin:`Bereken het vermogen dat ${S.ding} levert om de luchtweerstand te overwinnen`,gevraagdE:'W',
    keten:[{f:'luchtweerstand',onb:'Fl'},{f:'vermogenFv',onb:'P'}],invul:{F:'Fl'}});
  return maakOpgave({familie:'luchtweerstand',nv,zin,data,onb,vraagzin:onb==='Fl'?`Bereken de luchtweerstand op ${S.ding}`:`Bereken de snelheid van ${S.ding}`,
    gevraagdE:onb==='Fl'?'N':S.ve,keten:[{f:'luchtweerstand',onb}],invul:{}});
}

/* ---------- arbeid en bewegingsenergie (havo/vwo 35A4, kolom havo/vwo): W_tot = ΔE_k ---------- */
const REMMERS=[
  {intro:'Een auto remt voor een overstekend kind tot stilstand.',ding:'de auto',m:[900,1500,50],v:[30,60,5],s:[10,30,1],vraag:'Bereken de remkracht',
    sterk:[['De bestuurder schrikt {k} voordat hij remt.','s',0.8,1.2,0.1],['De auto is {k} lang.','m',4,5]]},
  {intro:'Een fietser remt voor een stoplicht tot stilstand.',ding:'de fietser',m:[70,100,5],v:[15,25,1],s:[4,10,1],vraag:'Bereken de remkracht',
    sterk:[['Het stoplicht staat {k} op rood.','s',30,60,10],['De fiets heeft {k} versnellingen.','',3,8]]},
];
const OPTREKKERS=[
  {intro:'Een sprinter zet bij de start af.',ding:'de sprinter',m:[60,85,5],F:[400,700,50],s:[2,5,1],ve:'m/s',
    sterk:[['De race is {k} lang.','m',100,100],['De sprinter is {k} lang.','m',1.75,1.95,0.05]]},
  {intro:'Een elektrische auto trekt op vanuit stilstand.',ding:'de auto',m:[1500,2200,100],F:[4000,8000,500],s:[30,80,10],ve:'km/h',
    sterk:[['De accu heeft een capaciteit van {k}.','kWh',50,80,10],['De weg is {k} breed.','m',6,8]]},
];
function genArbeidEk(nv,onb){
  if(onb==='v'||(onb!=='F'&&rand()<0.4)){
    const S=kies(OPTREKKERS),m=tussen(S.m[0],S.m[1],S.m[2]),F=tussen(S.F[0],S.F[1],S.F[2]),s=tussen(S.s[0],S.s[1],S.s[2]);
    const data=[{w:m,e:'kg',g:'m'},{w:F,e:'N',g:'F'},{w:s,e:'m',g:'s'}];
    const zin=[S.intro,`${hoofd(S.ding)} heeft een massa van {0}.`,`De voorwaartse kracht is {1} over een afstand van {2}. Wrijving kun je verwaarlozen.`];
    sterkeAfleider(nv,data,zin,S.sterk);
    return maakOpgave({familie:'arbeidEk',nv,zin,data,onb:'v',vraagzin:`Bereken de snelheid van ${S.ding} na ${nl(s)} m`,gevraagdE:S.ve,
      keten:[{f:'arbeid',onb:'W'},{f:'arbeidEk',onb:'dEk'},{f:'kinetisch',onb:'v'}],invul:{Wtot:'W',Ek:'dEk'}});
  }
  const S=kies(REMMERS),m=tussen(S.m[0],S.m[1],S.m[2]),v=tussen(S.v[0],S.v[1],S.v[2]),s=tussen(S.s[0],S.s[1],S.s[2]);
  const data=[{w:m,e:'kg',g:'m'},{w:v,e:'km/h',g:'v'},{w:s,e:'m',g:'s'}];
  const zin=[S.intro,`${hoofd(S.ding)} heeft een massa van {0} en rijdt {1}.`,`De remweg is {2}. Alleen de remkracht verricht arbeid.`];
  sterkeAfleider(nv,data,zin,S.sterk);
  return maakOpgave({familie:'arbeidEk',nv,zin,data,onb:'F',vraagzin:S.vraag,gevraagdE:'N',
    keten:[{f:'kinetisch',onb:'Ek'},{f:'arbeidEk',onb:'Wtot'},{f:'arbeid',onb:'F'}],invul:{dEk:'Ek',W:'Wtot'}});
}

/* ---------- windvermogen (havo/vwo 35A4, kolom overige): P = ½ · ρ · A · v³ ---------- */
function genWind(nv,onb){
  const S=kies([
    {intro:'Een grote windturbine staat in de Noordzee.',A:[12000,20000,1000],v:[8,14],sterk:[['De mast is {k} hoog.','m',100,140,10],['Het park heeft {k} turbines.','',40,80,10]]},
    {intro:'Op het dak van een school staat een kleine windturbine.',A:[2,6,0.5],v:[5,10],sterk:[['Het dak is {k} hoog.','m',10,20,2],['De school heeft {k} leerlingen.','',600,1200,100]]},
  ]);
  if(!['P','v'].includes(onb))onb=kies(['P','P','v']);
  const rho=1.2,A=rond(tussen(S.A[0],S.A[1],S.A[2]),1),v=tussen(S.v[0],S.v[1]),P=0.5*rho*A*v**3;
  const PE=P>=1e3?'kW':'W';
  const data=[{w:rho,e:'kg/m³',g:'rho'},{w:A,e:'m²',g:'A'}];
  const zin=[S.intro,'De dichtheid van de lucht is {0}.','De wieken draaien rond in een cirkel met een oppervlakte van {1}.'];
  if(onb==='P'){data.push({w:v,e:'m/s',g:'v'});zin.push('Het waait {2}.');}
  else{data.push({w:sig(vanSI(P,PE),3),e:PE,g:'P'});zin.push('Er stroomt {2} aan windvermogen door die cirkel.');}
  sterkeAfleider(nv,data,zin,S.sterk);
  return maakOpgave({familie:'wind',nv,zin,data,onb,vraagzin:onb==='P'?'Bereken het vermogen van de wind door de cirkel van de wieken':'Bereken de windsnelheid',
    gevraagdE:onb==='P'?PE:'m/s',keten:[{f:'wind',onb}],invul:{}});
}

/* ---------- warmte uitwisselen: Q_op = Q_af (kgt tabel 10; havo/vwo 35A4 en 35C4) ---------- */
// Er gaat nooit warmte verloren naar de omgeving: dat staat in elke opgave (besluit JT 9-12).
const MENGERS=[
  // practicum: heet metaalblokje in water; de soortelijke warmte van het metaal is onbekend
  {soort:'metaal',intro:'Bij een practicum verwarm je een blokje metaal in kokend water tot 100 °C. Daarna leg je het snel in een bekerglas met water.',
    m1:[50,200,10],m1e:'g',T1:[100,100],m2:[100,250,50],m2e:'g',T2:[17,22],stof2:'water',zinM2:'In het bekerglas zit {} water.',metalen:['aluminium','koper','ijzer'],
    sterk:[['Het bekerglas heeft een inhoud van {k}.','mL',400,600,100],['Je wacht {k} voordat je de temperatuur afleest.','min',2,5]]},
  // heet en koud water mengen in een bad; de massa van het koude water is onbekend
  {soort:'bad',intro:'Je laat een bad vollopen met heet en koud water.',
    m1:[30,60,5],m1e:'kg',T1:[55,70,5],m2:[20,50,5],m2e:'kg',T2:[12,16],stof1:'water',stof2:'water',zinM2:'Er komt {} koud water bij.',
    sterk:[['Het bad is {k} lang.','cm',170,190,10],['Het vullen duurt {k}.','min',8,15]]},
  // een smid koelt een gloeiend hoefijzer af in een emmer water
  {soort:'smid',intro:'Een smid dompelt een gloeiend ijzeren hoefijzer in een emmer water.',
    m1:[400,800,50],m1e:'g',T1:[500,700,50],m2:[5,10,1],m2e:'kg',T2:[15,20],stof1:'ijzer',stof2:'water',zinM2:'In de emmer zit {} water.',
    sterk:[['De emmer heeft een inhoud van {k}.','L',12,12],['De smid werkt al {k} aan dit hoefijzer.','min',20,40,5]]},
];
function genMengen(nv,onb){
  const b7=niveau(nv).binas==='b7',vwo=nv==='vwo';
  if(onb==='Te'&&!vwo)onb=null;
  if(!['c1','m2','Te'].includes(onb))onb=vwo&&rand()<0.3?'Te':null;
  let S=kies(MENGERS);
  if(onb==='c1')S=MENGERS[0];
  if(onb==='m2'&&S.soort==='metaal')S=kies(MENGERS.slice(1));
  if(!onb)onb=S.soort==='metaal'?'c1':'m2';
  const metaal=S.metalen?kies(S.metalen):null;
  const st1=soortelijkeWarmte(metaal||S.stof1,nv),st2=soortelijkeWarmte(S.stof2,nv);
  const cSI=st=>naarSI(st.w,st.e);
  // twee gelijke massa's maken het nakijken van de gegevens dubbelzinnig
  const m1=tussen(S.m1[0],S.m1[1],S.m1[2]);let m2;do m2=tussen(S.m2[0],S.m2[1],S.m2[2]);while(m2===m1&&S.m1e===S.m2e);
  const T1=tussen(S.T1[0],S.T1[1],S.T1[2]||1),T2=tussen(S.T2[0],S.T2[1]);
  const k1=naarSI(m1,S.m1e)*cSI(st1),k2=naarSI(m2,S.m2e)*cSI(st2);
  const TeEcht=(k1*T1+k2*T2)/(k1+k2),TeW=rond(TeEcht,1);
  const wat1=metaal?(onb==='Te'?`het blokje ${metaal}`:'het blokje'):S.soort==='bad'?'het hete water':'het hoefijzer',wat2=S.soort==='bad'?'het koude water':'het water';
  const data=[],zin=[onb==='Te'&&metaal?S.intro.replace('een blokje metaal',`een blokje ${metaal}`):S.intro];
  const zet=(d,t)=>{data.push(d);zin.push(t.replace('{}',`{${data.length-1}}`));};
  zet({w:m1,e:S.m1e,g:'m1'},`${hoofd(wat1)} heeft een massa van {}.`);
  if(S.soort==='metaal'){data.push({w:T1,e:'°C',g:'T1'});zin[0]=zin[0].replace('100 °C',`{${data.length-1}}`);}
  else zet({w:T1,e:'°C',g:'T1'},`De temperatuur van ${wat1} is {}.`);
  if(onb!=='m2')zet({w:m2,e:S.m2e,g:'m2'},S.zinM2);
  zet({w:T2,e:'°C',g:'T2'},`De temperatuur van ${wat2} is eerst {}.`);
  if(onb!=='Te')zet({w:TeW,e:'°C',g:'Te'},'De eindtemperatuur wordt {}.');
  zin.push('Er gaat geen warmte verloren naar de omgeving.');
  sterkeAfleider(nv,data,zin,S.sterk);
  const reken=b7?null:{m1:'g',m2:'g',c1:'J/(g·K)',c2:'J/(g·K)'};
  const stoffen=[];
  const alsStof=(st,k)=>({...st,voor:k,sym:`c<sub>${k[1]}</sub>`});
  if(onb==='Te'){
    stoffen.push(alsStof(st1,'c1'),alsStof(st2,'c2'));
    return maakOpgave({familie:'mengen',nv,zin,data,onb:'Te',vraagzin:'Bereken de eindtemperatuur',gevraagdE:'°C',keten:[{f:'mengTe',onb:'Te'}],stoffen,reken,invul:{}});
  }
  if(onb==='c1'){
    stoffen.push(alsStof(st2,'c2'));
    return maakOpgave({familie:'mengen',nv,zin,data,onb:'c1',vraagzin:'Bereken de soortelijke warmte van het metaal',gevraagdE:b7?'J/(kg·K)':'J/(g·K)',
      keten:[{f:'warmteOp',onb:'Qop'},{f:'balans',onb:'Qaf'},{f:'warmteAf',onb:'c1'}],stoffen,reken,invul:{}});
  }
  stoffen.push(alsStof(st1,'c1'),alsStof(st2,'c2'));
  return maakOpgave({familie:'mengen',nv,zin,data,onb:'m2',vraagzin:`Bereken de massa van ${wat2}`,gevraagdE:S.m2e,
    keten:[{f:'warmteAf',onb:'Qaf'},{f:'balans',onb:'Qop'},{f:'warmteOp',onb:'m2'}],stoffen,reken,invul:{}});
}

/* ---------- halveringstijd (havo/vwo 35E3, kolom havo/vwo): n = t / t½ en N = N₀ · (½)ⁿ ---------- */
// De halveringstijd staat in de opgave (anders zoek je hem op in Binas tabel 25).
const ISOTOPEN=[
  {naam:'jodium-131',th:8.0,e:'dagen',gebruik:'Jodium-131 wordt gebruikt om een schildklier te behandelen.'},
  {naam:'technetium-99m',th:6.0,e:'h',gebruik:'Technetium-99m wordt in het ziekenhuis gebruikt voor een scan.'},
  {naam:'radon-222',th:3.8,e:'dagen',gebruik:'Radon-222 is een radioactief gas dat uit de bodem komt.'},
  {naam:'kobalt-60',th:5.3,e:'jaar',gebruik:'Kobalt-60 wordt gebruikt om voedsel te bestralen.'},
  {naam:'cesium-137',th:30,e:'jaar',gebruik:'Cesium-137 kwam vrij bij het ongeluk in Tsjernobyl.'},
];
function genHalvering(nv,onb){
  const I=kies(ISOTOPEN),k=kies(nv==='vwo'?[2,3,4,5,1.5,2.5]:[2,3,4,5]),t=rond(k*I.th,2);
  if(!['Nk','Aa','N0','A0'].includes(onb))onb=kies(['Nk','Aa','Aa','N0','A0']);
  const act=onb[0]==='A',zin=[I.gebruik,`De halveringstijd van ${I.naam} is {0}.`];
  // zin met de tijd staat bij de begin- of eindwaarde
  const data=[{w:I.th,e:I.e,g:'th'},{w:t,e:I.e,g:'t'}];
  let w0,eA='geen eenheid';
  if(act){eA=kies(['MBq','kBq']);w0=tussen(eA==='MBq'?20:200,eA==='MBq'?400:900,10);}
  else{w0=tussen(2,9)*10**tussen(12,20);}
  const w=sig(w0*0.5**k,3),naam=act?'de activiteit':'het aantal kernen '+I.naam;
  if(onb==='Nk'||onb==='Aa'){data.push({w:w0,e:eA,g:act?'A0':'N0'});zin.push(act?`De activiteit van een bron met ${I.naam} is eerst {2}.`:`Een bron bevat eerst {2} kernen ${I.naam}.`,'Daarna wacht je {1}.');}
  else{data.push({w,e:eA,g:act?'Aa':'Nk'});zin.push(act?`Na {1} is de activiteit van een bron met ${I.naam} nog {2}.`:`Na {1} zijn er nog {2} kernen ${I.naam} over.`);}
  sterkeAfleider(nv,data,zin,[['De bron heeft een massa van {k}.','g',2,10],['De bron ligt {k} van de stralingsmeter.','cm',10,50,10]]);
  const vraag={Nk:`Bereken hoeveel kernen ${I.naam} er dan nog over zijn`,Aa:'Bereken de activiteit na die tijd',N0:'Bereken hoeveel kernen er in het begin waren',A0:'Bereken de activiteit in het begin'}[onb];
  return maakOpgave({familie:'halvering',nv,zin,data,onb,vraagzin:vraag,gevraagdE:act?eA:'geen eenheid',vrij:!act,
    keten:[{f:'halveringen',onb:'nh'},{f:act?'activiteitHalf':'halvering',onb}],invul:{},reken:{t:I.e,th:I.e,A0:eA,Aa:eA}});
}

/* ---------- stralingsdosis (havo/vwo 35E3, kolom havo/vwo): D = E / m en H = w_R · D ---------- */
// De stralingsweegfactor staat in de opgave (röntgen, γ en β: 1; α: 20).
const BESTRALINGEN=[
  {intro:'Bij een röntgenfoto van een arm neemt het weefsel stralingsenergie op.',m:[1.5,3,0.5],E:[0.5,2,0.1],eE:'mJ',wR:1,soort:'röntgenstraling',
    sterk:[['De foto duurt {k}.','s',0.1,0.5,0.1],['De arm is {k} lang.','cm',60,75,5]]},
  {intro:'Een patiënt krijgt bestraling tegen een tumor.',m:[0.05,0.2,0.05],E:[0.1,0.4,0.05],eE:'J',wR:1,soort:'γ-straling',
    sterk:[['De behandeling duurt {k}.','min',2,5],['De patiënt weegt {k}.','kg',60,90,5]]},
  {intro:'In de longen van een mijnwerker vervallen radonkernen. Daarbij komt α-straling vrij.',m:[0.8,1.2,0.1],E:[0.02,0.1,0.01],eE:'mJ',wR:20,soort:'α-straling',
    sterk:[['De mijnwerker werkt {k} per dag in de mijn.','h',6,8],['De mijn is {k} diep.','m',300,600,100]]},
];
function genDosis(nv,onb){
  const S=kies(BESTRALINGEN);
  if(!['Dd','Hd','m'].includes(onb))onb=kies(['Dd','Hd','Hd','m']);
  const m=rond(tussen(S.m[0],S.m[1],S.m[2]),2),E=rond(tussen(S.E[0],S.E[1],S.E[2]),2),ES=naarSI(E,S.eE),D=ES/m;
  const data=[],zin=[S.intro];
  if(onb==='m'){const eD=D<0.1?'mGy':'Gy';data.push({w:E,e:S.eE,g:'E'},{w:sig(vanSI(D,eD),3),e:eD,g:'Dd'});
    zin.push('Het weefsel neemt {0} stralingsenergie op.','De stralingsdosis is {1}.');}
  else{data.push({w:m,e:'kg',g:'m'},{w:E,e:S.eE,g:'E'});zin.push('Het bestraalde weefsel heeft een massa van {0}.','Het weefsel neemt {1} stralingsenergie op.');}
  if(onb==='Hd'){data.push({w:S.wR,e:'geen eenheid',g:'wR'});zin.push(`De stralingsweegfactor van ${S.soort} is {${data.length-1}}.`);}
  sterkeAfleider(nv,data,zin,S.sterk);
  const eD=D<0.1?'mGy':'Gy',eH=S.wR*D<0.1?'mSv':'Sv';
  if(onb==='Hd')return maakOpgave({familie:'dosis',nv,zin,data,onb:'Hd',vraagzin:'Bereken het dosisequivalent',gevraagdE:eH,
    keten:[{f:'dosis',onb:'Dd'},{f:'dosisEq',onb:'Hd'}],invul:{}});
  return maakOpgave({familie:'dosis',nv,zin,data,onb,vraagzin:onb==='Dd'?'Bereken de stralingsdosis':'Bereken de massa van het bestraalde weefsel',
    gevraagdE:onb==='Dd'?eD:'kg',keten:[{f:'dosis',onb}],invul:{}});
}

/* ---------- energie van een foton (havo/vwo 35E2, kolom havo/vwo): E_f = h · f, eventueel eerst c = f · λ ---------- */
const LICHTEN=[
  {naam:'rood licht van een laserpen',lam:[630,680,10],e:'nm'},{naam:'groen licht',lam:[510,560,10],e:'nm'},
  {naam:'blauw licht van een ledlamp',lam:[440,480,10],e:'nm'},{naam:'uv-straling uit de zon',lam:[300,380,20],e:'nm'},
  {naam:'röntgenstraling',lam:[0.05,0.2,0.05],e:'nm'},
];
function genFoton(nv,onb){
  const L=kies(LICHTEN),lam=rond(tussen(L.lam[0],L.lam[1],L.lam[2]),2),f=2.99792458e8/naarSI(lam,L.e);
  if(!['Ef','f','lam'].includes(onb))onb=kies(['Ef','Ef','f','lam']);
  // vwo: soms in één stap met E_f = h · c / λ (35E2, kolom vwo)
  if(nv==='vwo'&&onb==='Ef'&&rand()<0.4){
    const data=[{w:lam,e:L.e,g:'lam'}],zin=[`Een foton van ${L.naam} heeft een golflengte van {0}.`];
    sterkeAfleider(nv,data,zin,[['De lamp heeft een vermogen van {k}.','W',1,5],['Het licht legt {k} af.','m',2,10]]);
    return maakOpgave({familie:'foton',nv,zin,data,onb:'Ef',vraagzin:'Bereken de energie van het foton',gevraagdE:'J',
      keten:[{f:'fotonLam',onb:'Ef'}],constanten:['planck','cmc'],invul:{}});
  }
  const data=[],zin=[`Een foton van ${L.naam}.`];
  if(onb==='lam'){
    // eerst E_f = h · f, dan via de lichtsnelheid naar de golflengte
    const Ef=sig(6.62607015e-34*f,3);data.push({w:Ef,e:'J',g:'Ef'});zin[0]=`Een foton van ${L.naam} heeft een energie van {0}.`;
    sterkeAfleider(nv,data,zin,[['De lamp heeft een vermogen van {k}.','W',1,5],['Het licht legt {k} af.','m',2,10]]);
    return maakOpgave({familie:'foton',nv,zin,data,onb:'lam',vraagzin:'Bereken de golflengte van het licht',gevraagdE:'nm',
      keten:[{f:'foton',onb:'f'},{f:'golf',onb:'lam'}],constanten:['planck','clicht'],invul:{}});
  }
  if(onb==='f'){data.push({w:sig(6.62607015e-34*f,3),e:'J',g:'Ef'});zin[0]=`Een foton van ${L.naam} heeft een energie van {0}.`;}
  else if(rand()<0.5){data.push({w:sig(f,3),e:'Hz',g:'f'});zin[0]=`Een foton van ${L.naam} heeft een frequentie van {0}.`;}
  else{data.push({w:lam,e:L.e,g:'lam'});zin[0]=`Een foton van ${L.naam} heeft een golflengte van {0}.`;
    sterkeAfleider(nv,data,zin,[['De lamp heeft een vermogen van {k}.','W',1,5],['Het licht legt {k} af.','m',2,10]]);
    return maakOpgave({familie:'foton',nv,zin,data,onb:'Ef',vraagzin:'Bereken de energie van het foton',gevraagdE:'J',
      keten:[{f:'golf',onb:'f'},{f:'foton',onb:'Ef'}],constanten:['clicht','planck'],invul:{}});}
  sterkeAfleider(nv,data,zin,[['De lamp heeft een vermogen van {k}.','W',1,5],['Het licht legt {k} af.','m',2,10]]);
  return maakOpgave({familie:'foton',nv,zin,data,onb,vraagzin:onb==='Ef'?'Bereken de energie van het foton':'Bereken de frequentie van het licht',
    gevraagdE:onb==='Ef'?'J':'Hz',keten:[{f:'foton',onb}],constanten:['planck'],invul:{}});
}

/* ---------- wet van Wien (havo/vwo 35E1, kolom havo/vwo): λ_max · T = k_W ---------- */
const STRALERS=[
  {intro:'De zon zendt het meeste licht uit bij één golflengte.',T:[5700,5900,100],e:'nm',sterk:[['Het licht doet er {k} over om de aarde te bereiken.','min',8,8]]},
  {intro:'De ster Rigel is blauwwit.',T:[11000,13000,500],e:'nm',sterk:[['De straal van de ster is {k} keer zo groot als die van de zon.','',70,80,5]]},
  {intro:'De ster Betelgeuze is rood.',T:[3300,3700,100],e:'nm',sterk:[['De straal van de ster is {k} keer zo groot als die van de zon.','',700,900,100]]},
  {intro:'Een mens zendt warmtestraling uit.',T:[305,310,1],e:'µm',sterk:[['Je huid heeft een oppervlakte van {k}.','m²',1.6,2.0,0.1]]},
  {intro:'De gloeidraad van een ouderwetse gloeilamp is erg heet.',T:[2500,3000,100],e:'nm',sterk:[['De lamp heeft een vermogen van {k}.','W',40,100,20]]},
];
function genWien(nv,onb){
  const S=kies(STRALERS),T=tussen(S.T[0],S.T[1],S.T[2]),lam=2.897771955e-3/T;
  if(!['lmax','T'].includes(onb))onb=kies(['lmax','T']);
  const data=[],zin=[S.intro];
  if(onb==='lmax'){data.push({w:T,e:'K',g:'T'});zin.push('De temperatuur van het oppervlak is {0}.');}
  else{data.push({w:sig(vanSI(lam,S.e),3),e:S.e,g:'lmax'});zin.push('Het maximum van de straling ligt bij een golflengte van {0}.');}
  sterkeAfleider(nv,data,zin,S.sterk);
  return maakOpgave({familie:'wien',nv,zin,data,onb,vraagzin:onb==='lmax'?'Bereken de golflengte waarbij de straling maximaal is':'Bereken de temperatuur van het oppervlak',
    gevraagdE:onb==='lmax'?S.e:'K',keten:[{f:'wienwet',onb}],constanten:['wien'],invul:{},reken:{T:'K',lmax:'m',kW:'m·K'}});
}

/* ---------- massa-energierelatie (havo/vwo 35E3, kolom vwo): E = m · c² ---------- */
function genMassaEnergie(nv,onb){
  if(!['E','m'].includes(onb))onb=kies(['E','E','m']);
  const S=kies([
    {intro:'In een kerncentrale splijten uraniumkernen. Daarbij verdwijnt een beetje massa.',m:[1,5],e:'mg',sterk:[['De centrale levert {k} elektrisch vermogen.','MW',400,1500,100],['Er ligt {k} uranium in de reactor.','kg',80000,100000,5000]]},
    {intro:'In de zon smelten waterstofkernen samen tot helium. Daarbij verdwijnt massa.',m:[4,4.4,0.1],e:'kg',schaal:1e9,sterk:[['De zon heeft een straal van {k}.','km',696000,696000],['Het licht doet er {k} over naar de aarde.','min',8,8]]},
  ]);
  let mW=rond(tussen(S.m[0],S.m[1],S.m[2]||1),1);const mS=naarSI(mW,S.e)*(S.schaal||1),E=mS*2.99792458e8**2;
  const data=[],zin=[S.intro];
  if(onb==='E'){data.push({w:sig(mS/(S.schaal?1:naarSI(1,S.e)),3),e:S.e,g:'m'});zin.push(S.schaal?'Elke seconde verdwijnt er {0}.':'Er verdwijnt {0} massa.');}
  else{data.push({w:sig(E,3),e:'J',g:'E'});zin.push(S.schaal?'Elke seconde komt er {0} energie vrij.':'Er komt {0} energie vrij.');}
  sterkeAfleider(nv,data,zin,S.sterk);
  return maakOpgave({familie:'massaEnergie',nv,zin,data,onb,vraagzin:onb==='E'?'Bereken hoeveel energie er vrijkomt':'Bereken hoeveel massa er verdwijnt',
    gevraagdE:onb==='E'?'J':S.e,keten:[{f:'massaEnergie',onb}],constanten:['cmc'],invul:{}});
}

/* ---------- lorentzkracht (vwo 35D3): F_L = B · I · l en F_L = B · q · v ---------- */
function genLorentz(nv,onb){
  if(onb==='v'||onb==='qd'||(onb!=='FL'&&onb!=='Bm'&&onb!=='I'&&rand()<0.4)){
    // geladen deeltje: elektron of proton, lading uit Binas tabel 7A
    const S=kies([{intro:'Een elektron beweegt loodrecht op een magnetisch veld.',v:[2,8],ve:'·10⁶'},{intro:'Een proton in een deeltjesversneller beweegt loodrecht op een magnetisch veld.',v:[2,9],ve:'·10⁶'}]);
    const B=rond(tussen(5,50,5),0),vW=tussen(S.v[0],S.v[1])*1e6,F=B*1e-3*1.602176634e-19*vW;
    if(onb!=='v')onb=kies(['FL','v']);
    const data=[{w:B,e:'mT',g:'Bm'}],zin=[S.intro,'De magnetische inductie is {0}.'];
    if(onb==='FL'){data.push({w:vW,e:'m/s',g:'v'});zin.push('Het deeltje gaat {1}.');}
    else{data.push({w:sig(F,3),e:'N',g:'FL'});zin.push('De lorentzkracht op het deeltje is {1}.');}
    zin.push('De lading van het deeltje is even groot als het elementair ladingsquantum.');
    sterkeAfleider(nv,data,zin,[['Het deeltje legt in het veld een kwart cirkel af met een straal van {k}.','cm',5,20,5]]);
    return maakOpgave({familie:'lorentz',nv,zin,data,onb,vraagzin:onb==='FL'?'Bereken de lorentzkracht op het deeltje':'Bereken de snelheid van het deeltje',
      gevraagdE:onb==='FL'?'N':'m/s',keten:[{f:'lorentzQ',onb}],constanten:['elading'],invul:{}});
  }
  const S=kies([{intro:'In een elektromotor ligt een stuk draad in het veld van een magneet.',B:[0.1,0.5,0.05],I:[1,5,0.5],l:[4,10],le:'cm'},
    {intro:'Bij een proef hangt een staafje tussen de polen van een hoefijzermagneet. Er loopt stroom door.',B:[20,80,10],Be:'mT',I:[2,6,0.5],l:[3,8],le:'cm'}]);
  const Be=S.Be||'T',Bw=rond(tussen(S.B[0],S.B[1],S.B[2]),2),I=rond(tussen(S.I[0],S.I[1],S.I[2]),1),l=tussen(S.l[0],S.l[1]);
  const F=naarSI(Bw,Be)*I*naarSI(l,S.le);
  if(!['FL','Bm','I'].includes(onb))onb=kies(['FL','FL','Bm','I']);
  const vals={Bm:{w:Bw,e:Be,g:'Bm'},I:{w:I,e:'A',g:'I'},l:{w:l,e:S.le,g:'l'},FL:{w:sig(F,3),e:'N',g:'FL'}};
  const zinnen={Bm:'De magnetische inductie is {}.',I:'De stroomsterkte is {}.',l:'Het stuk draad in het veld is {} lang.',FL:'De lorentzkracht op de draad is {}.'};
  const welke={FL:['Bm','I','l'],Bm:['FL','I','l'],I:['FL','Bm','l']}[onb];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace('{}',`{${data.length-1}}`));}
  zin.push('De draad staat loodrecht op het magnetisch veld.');
  sterkeAfleider(nv,data,zin,[['De magneet heeft een massa van {k}.','g',100,300,50],['De spanning van de bron is {k}.','V',6,12,2]]);
  const vraag={FL:'Bereken de lorentzkracht op de draad',Bm:'Bereken de magnetische inductie',I:'Bereken de stroomsterkte'}[onb];
  return maakOpgave({familie:'lorentz',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{FL:'N',Bm:Be,I:'A'}[onb],keten:[{f:'lorentzI',onb}],invul:{}});
}

/* ---------- wet van Coulomb (vwo 35D2): F_el = f · q · Q / r² ---------- */
function genCoulomb(nv,onb){
  if(!['Fel','r','Ql'].includes(onb))onb=kies(['Fel','Fel','r','Ql']);
  const S=kies([{intro:'Twee kleine geladen bolletjes hangen bij elkaar in de buurt.',q:[10,90,10],Q:[10,90,10],e:'nC',r:[2,10],re:'cm'},
    {intro:'Bij een proef met een bandgenerator zitten twee geladen bollen tegenover elkaar.',q:[1,5,0.5],Q:[1,5,0.5],e:'µC',r:[20,60,10],re:'cm',b:'bol'}]);
  const q=rond(tussen(S.q[0],S.q[1],S.q[2]),1);let Q;do Q=rond(tussen(S.Q[0],S.Q[1],S.Q[2]),1);while(Q===q);
  const r=tussen(S.r[0],S.r[1],S.r[2]||1),F=8.987551792e9*naarSI(q,S.e)*naarSI(Q,S.e)/naarSI(r,S.re)**2;
  const vals={qd:{w:q,e:S.e,g:'qd'},Ql:{w:Q,e:S.e,g:'Ql'},r:{w:r,e:S.re,g:'r'},Fel:{w:sig(F,3),e:'N',g:'Fel'}};
  const b=S.b||'bolletje',bn=b==='bol'?'bollen':'bolletjes';
  const zinnen={qd:`De ene ${b} heeft een lading van {}.`,Ql:`De andere ${b} heeft een lading van {}.`,r:'De middelpunten liggen {} uit elkaar.',Fel:`De elektrische kracht tussen de ${bn} is {}.`};
  const welke={Fel:['qd','Ql','r'],r:['qd','Ql','Fel'],Ql:['qd','r','Fel']}[onb];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace('{}',`{${data.length-1}}`));}
  sterkeAfleider(nv,data,zin,[[`Elke ${b} heeft een massa van {k}.`,'g',1,5]]);
  const vraag={Fel:`Bereken de elektrische kracht tussen de ${bn}`,r:'Bereken de afstand tussen de middelpunten',Ql:`Bereken de lading van de andere ${b}`}[onb];
  return maakOpgave({familie:'coulomb',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{Fel:'N',r:S.re,Ql:S.e}[onb],keten:[{f:'coulombwet',onb}],constanten:['coulomb'],invul:{}});
}

/* ---------- versnellen in een elektrisch veld (vwo 35D2): ΔE_el = q · U, daarna E_k = ½ · m · v² ---------- */
function genVersnellen(nv,onb){
  const D=kies([{naam:'elektron',m:'melektron',intro:'In een oude beeldbuis versnelt een spanning elektronen vanuit stilstand.',U:[1,25],Ue:'kV'},
    {naam:'proton',m:'mproton',intro:'In een deeltjesversneller versnelt een spanning protonen vanuit stilstand.',U:[10,100,10],Ue:'kV'},
    {naam:'elektron',m:'melektron',intro:'In een elektronenkanon versnelt een spanning elektronen vanuit stilstand.',U:[100,900,100],Ue:'V'}]);
  if(!['dEel','v','U'].includes(onb))onb=kies(['dEel','v','v','U']);
  const U=tussen(D.U[0],D.U[1],D.U[2]||1),E=1.602176634e-19*naarSI(U,D.Ue);
  const data=[],zin=[D.intro];
  if(onb==='U'){data.push({w:sig(E,3),e:'J',g:'dEel'});zin.push(`Een ${D.naam} krijgt daarbij {0} energie.`);}
  else{data.push({w:U,e:D.Ue,g:'U'});zin.push('De spanning is {0}.');}
  sterkeAfleider(nv,data,zin,[['De afstand tussen de platen is {k}.','cm',2,10],['De stroomsterkte in de bundel is {k}.','mA',1,5]]);
  if(onb==='v')return maakOpgave({familie:'versnellen',nv,zin,data,onb:'v',vraagzin:`Bereken de snelheid van het ${D.naam} na het versnellen`,gevraagdE:'m/s',
    keten:[{f:'elEnergie',onb:'dEel'},{f:'kinetisch',onb:'v'}],constanten:['elading',D.m],invul:{Ek:'dEel'}});
  return maakOpgave({familie:'versnellen',nv,zin,data,onb,vraagzin:onb==='dEel'?`Bereken hoeveel energie een ${D.naam} krijgt`:'Bereken de spanning',
    gevraagdE:onb==='dEel'?'J':D.Ue,keten:[{f:'elEnergie',onb}],constanten:['elading'],invul:{}});
}

/* ---------- wet van Stefan-Boltzmann (vwo 35E1): P_bron = σ · A · T⁴, soms daarna I = P_bron / (4π · r²) ---------- */
const STERREN=[
  {naam:'de zon',A:6.09e18,T:[5700,5900,100],afstand:1.496e11,waar:'de aarde',sterk:[['Het licht is {k} onderweg naar de aarde.','min',8,8]]},
  {naam:'de ster Sirius A',A:1.8e19,T:[9800,10000,100],sterk:[['De ster staat {k} lichtjaar van de aarde.','',8.6,8.6]]},
  {naam:'de ster Proxima Centauri',A:1.3e17,T:[3000,3100,50],sterk:[['De ster staat {k} lichtjaar van de aarde.','',4.2,4.2]]},
];
function genStefan(nv,onb){
  const S=kies(STERREN);
  if(onb==='Iw'&&!S.afstand)onb=null;
  if(!['Pb','T','Iw'].includes(onb))onb=kies(S.afstand?['Pb','T','Iw']:['Pb','Pb','T']);
  const T=tussen(S.T[0],S.T[1],S.T[2]),P=5.670374419e-8*S.A*T**4;
  const data=[{w:S.A,e:'m²',g:'A'}],zin=[`${hoofd(S.naam)} heeft een oppervlakte van {0}.`];
  if(onb==='T'){data.push({w:sig(P,3),e:'W',g:'Pb'});zin.push(`${hoofd(S.naam)} zendt {1} aan straling uit.`);}
  else{data.push({w:T,e:'K',g:'T'});zin.push('De temperatuur van het oppervlak is {1}.');}
  if(onb==='Iw'){data.push({w:S.afstand,e:'m',g:'ra'});zin.push(`De afstand tot ${S.waar} is {2}.`);}
  sterkeAfleider(nv,data,zin,S.sterk);
  if(onb==='Iw')return maakOpgave({familie:'stefan',nv,zin,data,onb:'Iw',vraagzin:`Bereken de intensiteit van de straling bij ${S.waar}`,gevraagdE:'W/m²',
    keten:[{f:'stefanwet',onb:'Pb'},{f:'kwadratenwet',onb:'Iw'}],constanten:['stefan'],invul:{},reken:{T:'K'}});
  return maakOpgave({familie:'stefan',nv,zin,data,onb,vraagzin:onb==='Pb'?`Bereken het vermogen dat ${S.naam} uitzendt`:'Bereken de temperatuur van het oppervlak',
    gevraagdE:onb==='Pb'?'W':'K',keten:[{f:'stefanwet',onb}],constanten:['stefan'],invul:{},reken:{T:'K'}});
}

/* ---------- kwadratenwet (vwo 35B2): I = P_bron / (4π · r²) ---------- */
function genKwadraat(nv,onb){
  const S=kies([{intro:'Een radioactieve bron zendt γ-straling uit in alle richtingen.',P:[2,8],Pe:'mW',r:[20,80,10],re:'cm',ding:'de bron'},
    {intro:'Een luidspreker op een festival zendt geluid uit in alle richtingen.',P:[20,100,10],Pe:'W',r:[10,50,5],re:'m',ding:'de luidspreker'},
    {intro:'Een lamp straalt licht uit in alle richtingen.',P:[5,20,5],Pe:'W',r:[1,4],re:'m',ding:'de lamp'}]);
  if(!['Iw','Pb','ra'].includes(onb))onb=kies(['Iw','Iw','Pb','ra']);
  const P=tussen(S.P[0],S.P[1],S.P[2]||1),r=tussen(S.r[0],S.r[1],S.r[2]||1),I=naarSI(P,S.Pe)/(4*Math.PI*naarSI(r,S.re)**2);
  const vals={Pb:{w:P,e:S.Pe,g:'Pb'},ra:{w:r,e:S.re,g:'ra'},Iw:{w:sig(I,3),e:'W/m²',g:'Iw'}};
  const zinnen={Pb:`${hoofd(S.ding)} zendt een vermogen van {} uit.`,ra:`Je staat {} van ${S.ding}.`,Iw:'Daar is de intensiteit {}.'};
  const welke={Iw:['Pb','ra'],Pb:['ra','Iw'],ra:['Pb','Iw']}[onb];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace('{}',`{${data.length-1}}`));}
  sterkeAfleider(nv,data,zin,[['Je staat er {k}.','min',5,20,5],['Je oor heeft een oppervlakte van {k}.','cm²',1,3]]);
  const vraag={Iw:'Bereken de intensiteit op die plek',Pb:`Bereken het vermogen van ${S.ding}`,ra:`Bereken de afstand tot ${S.ding}`}[onb];
  return maakOpgave({familie:'kwadraat',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{Iw:'W/m²',Pb:S.Pe,ra:S.re}[onb],keten:[{f:'kwadratenwet',onb}],invul:{}});
}

/* ---------- tralie (vwo 35B4): d · sin α_n = n · λ ---------- */
function genTralie(nv,onb){
  if(!['lam','dt','an'].includes(onb))onb=kies(['lam','lam','dt','an']);
  const S=kies([{naam:'een rode laser',lam:[630,670,10]},{naam:'een groene laser',lam:[520,540,10]},{naam:'een blauwe laser',lam:[440,460,10]}]);
  // het maximum moet bestaan: n · λ / d kleiner dan 0,9
  const lam=tussen(S.lam[0],S.lam[1],S.lam[2]);let d,n;do{d=kies([1.0,1.5,2.0,2.5,3.3]);n=kies([1,1,2]);}while(n*lam/1000/d>0.9);
  const sinA=n*lam*1e-9/(d*1e-6);
  const a=Math.asin(sinA)*180/Math.PI;
  const vals={lam:{w:lam,e:'nm',g:'lam'},dt:{w:d,e:'µm',g:'dt'},an:{w:rond(a,1),e:'°',g:'an'},no:{w:n,e:'geen eenheid',g:'no'}};
  const zinnen={lam:`Je schijnt met ${S.naam} met een golflengte van {} op een tralie.`,dt:'De afstand tussen de spleten van het tralie is {}.',
    an:`Het maximum van orde ${n} ligt onder een hoek van {} met de middellijn.`,no:'Je kijkt naar het maximum van orde {}.'};
  const welke={lam:['dt','no','an'],dt:['lam','no','an'],an:['lam','dt','no']}[onb];
  const data=[],zin=[onb==='lam'?`Je schijnt met ${S.naam} op een tralie.`:''];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace('{}',`{${data.length-1}}`));}
  sterkeAfleider(nv,data,zin,[['Het scherm staat {k} van het tralie.','m',1,3],['Het tralie is {k} breed.','cm',2,5]]);
  const vraag={lam:'Bereken de golflengte van het licht',dt:'Bereken de afstand tussen de spleten',an:`Bereken de hoek van het maximum van orde ${n}`}[onb];
  return maakOpgave({familie:'tralie',nv,zin:zin.filter(Boolean),data,onb,vraagzin:vraag,gevraagdE:{lam:'nm',dt:'µm',an:'°'}[onb],keten:[{f:'tralie',onb}],invul:{},reken:{an:'°',no:'geen eenheid'}});
}

/* ---------- staande golven (vwo 35B2): l = n · ½λ en l = (2n − 1) · ¼λ, daarna v = f · λ ---------- */
function genStaand(nv,onb){
  const S=kies([
    {soort:'snaar',intro:'Een gitaarsnaar zit aan beide kanten vast.',l:[60,66,2],v:[300,450,25],form:'staand',ding:'de snaar',sterk:[['De spankracht in de snaar is {k}.','N',50,80,10]]},
    {soort:'snaar',intro:'Een vioolsnaar zit aan beide kanten vast.',l:[32,33,1],v:[200,450,25],form:'staand',ding:'de snaar',sterk:[['De spankracht in de snaar is {k}.','N',50,80,10]]},
    {soort:'open',intro:'Een panfluitbuis is aan één kant dicht en aan de andere kant open.',l:[8,20,2],v:[343,343],form:'staandHalf',ding:'de lucht in de buis',sterk:[['De buis heeft een diameter van {k}.','cm',1,2]]},
    {soort:'open',intro:'Een orgelpijp is aan beide kanten open.',l:[50,200,50],v:[343,343],form:'staand',ding:'de lucht in de pijp',sterk:[['De pijp heeft een diameter van {k}.','cm',5,15,5]]},
  ]);
  if(!['lam','f'].includes(onb))onb=kies(['lam','f','f']);
  const l=tussen(S.l[0],S.l[1],S.l[2]),n=kies([1,1,2,3]),v=tussen(S.v[0],S.v[1],S.v[2]||1);
  const toon=n===1?'de grondtoon':`de ${n===2?'tweede':'derde'} ${S.form==='staandHalf'?'toon die kan klinken':'harmonische'}`;
  const data=[{w:l,e:'cm',g:'l'},{w:n,e:'geen eenheid',g:'no'}],zin=[S.intro,`De lengte is {0}.`,`${hoofd(S.ding)} trilt in ${toon} (n = {1}).`];
  if(onb==='f'){data.push({w:v,e:'m/s',g:'v'});zin.push(`De golfsnelheid in ${S.ding} is {2}.`);}
  sterkeAfleider(nv,data,zin,S.sterk);
  if(onb==='f')return maakOpgave({familie:'staand',nv,zin,data,onb:'f',vraagzin:'Bereken de frequentie van de toon',gevraagdE:'Hz',
    keten:[{f:S.form,onb:'lam'},{f:'golf',onb:'f'}],invul:{},reken:{no:'geen eenheid'}});
  return maakOpgave({familie:'staand',nv,zin,data,onb:'lam',vraagzin:'Bereken de golflengte',gevraagdE:'cm',keten:[{f:S.form,onb:'lam'}],invul:{},reken:{no:'geen eenheid'}});
}

/* ---------- magnetische flux (vwo 35D3): Φ = B · A ---------- */
function genFlux(nv,onb){
  if(!['Phi','Bm'].includes(onb))onb=kies(['Phi','Phi','Bm']);
  const S=kies([{intro:'Een vierkante winding staat loodrecht op het veld van een sterke magneet.',A:[4,25,1],Ae:'cm²',B:[0.2,0.8,0.1],Be:'T'},
    {intro:'Een spoel van een fietsdynamo draait in het veld van een magneet. Op één moment staat de winding loodrecht op het veld.',A:[2,6,1],Ae:'cm²',B:[50,200,25],Be:'mT'}]);
  const A=tussen(S.A[0],S.A[1],S.A[2]),B=rond(tussen(S.B[0],S.B[1],S.B[2]),2),P=naarSI(A,S.Ae)*naarSI(B,S.Be);
  const data=[{w:A,e:S.Ae,g:'A'}],zin=[S.intro,'De winding heeft een oppervlakte van {0}.'];
  if(onb==='Phi'){data.push({w:B,e:S.Be,g:'Bm'});zin.push('De magnetische inductie is {1}.');}
  else{data.push({w:sig(P,3),e:'Wb',g:'Phi'});zin.push('De flux door de winding is {1}.');}
  sterkeAfleider(nv,data,zin,[['De spoel heeft {k} windingen.','',100,500,100],['De magneet heeft een massa van {k}.','g',50,200,50]]);
  return maakOpgave({familie:'flux',nv,zin,data,onb,vraagzin:onb==='Phi'?'Bereken de flux door de winding':'Bereken de magnetische inductie',
    gevraagdE:onb==='Phi'?'Wb':S.Be,keten:[{f:'flux',onb}],invul:{}});
}

/* ---------- dopplerverschuiving (vwo 35E1): v = Δλ / λ · c ---------- */
function genDoppler(nv,onb){
  if(!['v','dlam'].includes(onb))onb=kies(['v','v','dlam']);
  const S=kies([{naam:'een ster',lijn:'de rode waterstoflijn',lam:656,v:[20,90,5]},{naam:'een sterrenstelsel',lijn:'de rode waterstoflijn',lam:656,v:[1000,9000,500]},
    {naam:'een sterrenstelsel',lijn:'een blauwe waterstoflijn',lam:486,v:[1500,6000,500]}]);
  const v=tussen(S.v[0],S.v[1],S.v[2]),dl=v*1000*S.lam/2.99792458e8;
  const data=[{w:S.lam,e:'nm',g:'lam'}],zin=[`In het licht van ${S.naam} kijk je naar ${S.lijn}. Op aarde heeft die lijn een golflengte van {0}.`];
  if(onb==='v'){data.push({w:sig(dl,3),e:'nm',g:'dlam'});zin.push(`In het licht van ${S.naam} is de lijn {1} naar rood verschoven.`);}
  else{data.push({w:v,e:'km/s',g:'v'});zin.push(`${hoofd(S.naam)} beweegt met {1} van ons af.`);}
  sterkeAfleider(nv,data,zin,[['Het licht is {k} jaar onderweg.','',100,900,100]]);
  return maakOpgave({familie:'doppler',nv,zin,data,onb,vraagzin:onb==='v'?`Bereken met welke snelheid ${S.naam} van ons af beweegt`:'Bereken de verschuiving van de lijn',
    gevraagdE:onb==='v'?'km/s':'nm',keten:[{f:'doppler',onb}],constanten:['cmc'],invul:{},reken:{lam:'nm',dlam:'nm'}});
}

/* ---------- spanning en energie (vwo 35D1): U = ΔE / Q ---------- */
function genSpanning(nv,onb){
  if(!['U','dE','Ql'].includes(onb))onb=kies(['U','dE','Ql']);
  const S=kies([{intro:'Een accu van een elektrische fiets pompt lading rond.',U:[24,48,12],Q:[3600,36000,3600]},
    {intro:'Een batterij in een zaklamp pompt lading rond.',U:[1.5,9,1.5],Q:[500,5000,500]},
    {intro:'Bij een onweer gaat er lading van een wolk naar de grond.',U:[10,50,10],Ue:'MV',Q:[5,25,5]}]);
  const Ue=S.Ue||'V',U=rond(tussen(S.U[0],S.U[1],S.U[2]),1),Q=tussen(S.Q[0],S.Q[1],S.Q[2]),E=naarSI(U,Ue)*Q;
  const EE=E>=1e6?'MJ':E>=1e3?'kJ':'J';
  const vals={U:{w:U,e:Ue,g:'U'},Ql:{w:Q,e:'C',g:'Ql'},dE:{w:sig(vanSI(E,EE),3),e:EE,g:'dE'}};
  const zinnen={U:'De spanning is {}.',Ql:'Er gaat {} lading door de stroomkring.',dE:'De lading krijgt daarbij {} energie.'};
  if(S.Ue){zinnen.Ql='Er gaat {} lading naar de grond.';zinnen.dE='Daarbij komt {} energie vrij.';zinnen.U='De spanning tussen wolk en grond is {}.';}
  const welke={U:['Ql','dE'],dE:['U','Ql'],Ql:['U','dE']}[onb];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace('{}',`{${data.length-1}}`));}
  sterkeAfleider(nv,data,zin,[['Dat duurt {k}.','min',10,60,10]]);
  return maakOpgave({familie:'spanning',nv,zin,data,onb,vraagzin:{U:'Bereken de spanning',dE:'Bereken de energie',Ql:'Bereken de lading'}[onb],
    gevraagdE:{U:Ue,dE:EE,Ql:'C'}[onb],keten:[{f:'spanningDef',onb}],invul:{}});
}

/* ---------- debiet (havo 35C1, ► niet voor vwo): Q = ΔV / Δt en Q = A · v ---------- */
function genDebiet(nv,onb){
  if(rand()<0.5||onb==='t'){
    if(!['Qd','t'].includes(onb))onb=kies(['Qd','t']);
    const S=kies([{intro:'Je vult een emmer onder de kraan.',V:[8,12,1],Q:[6,12,1],Qe:'L/min'},{intro:'Een brandweerpomp pompt een kelder leeg.',V:[20,60,5],Ve:'m³',Q:[10,40,5],Qe:'L/s'}]);
    const Ve=S.Ve||'L',V=tussen(S.V[0],S.V[1],S.V[2]),Q=tussen(S.Q[0],S.Q[1],S.Q[2]),t=naarSI(V,Ve)/naarSI(Q,S.Qe);
    const data=[{w:V,e:Ve,g:'V'}],zin=[S.intro,`Er moet {0} water ${Ve==='L'?'in':'uit'}.`];
    if(onb==='Qd'){const tE=t>=120?'min':'s';data.push({w:sig(vanSI(t,tE),3),e:tE,g:'t'});zin.push('Dat duurt {1}.');}
    else{data.push({w:Q,e:S.Qe,g:'Qd'});zin.push('Het debiet is {1}.');}
    sterkeAfleider(nv,data,zin,[[Ve==='L'?'De lege emmer heeft een massa van {k}.':'De kelder is {k} diep.',Ve==='L'?'g':'m',Ve==='L'?300:2,Ve==='L'?600:3,Ve==='L'?100:1]]);
    return maakOpgave({familie:'debiet',nv,zin,data,onb,vraagzin:onb==='Qd'?'Bereken het debiet':'Bereken hoe lang het duurt',
      gevraagdE:onb==='Qd'?S.Qe:(t>=120?'min':'s'),keten:[{f:'debietV',onb}],invul:{}});
  }
  if(!['Qd','v'].includes(onb))onb=kies(['Qd','v']);
  const S=kies([{intro:'Water stroomt door een tuinslang.',A:[1.5,3,0.5],v:[1,3,0.5],Qe:'L/min'},{intro:'Water stroomt door een waterleiding in huis.',A:[1,2,0.5],v:[0.5,2,0.5],Qe:'L/min'}]);
  const A=rond(tussen(S.A[0],S.A[1],S.A[2]),1),v=rond(tussen(S.v[0],S.v[1],S.v[2]),1),Q=naarSI(A,'cm²')*v;
  const data=[{w:A,e:'cm²',g:'A'}],zin=[S.intro,'De doorsnede van de slang of buis is {0}.'];
  if(onb==='Qd'){data.push({w:v,e:'m/s',g:'v'});zin.push('Het water stroomt met {1}.');}
  else{data.push({w:sig(vanSI(Q,S.Qe),3),e:S.Qe,g:'Qd'});zin.push('Het debiet is {1}.');}
  sterkeAfleider(nv,data,zin,[['De slang is {k} lang.','m',10,30,5]]);
  return maakOpgave({familie:'debiet',nv,zin,data,onb,vraagzin:onb==='Qd'?'Bereken het debiet':'Bereken de snelheid van het water',
    gevraagdE:onb==='Qd'?S.Qe:'m/s',keten:[{f:'debietA',onb}],invul:{}});
}

/* ---------- warmtestroom (havo 35C4, ► niet voor vwo): P = λ · A · ΔT / d ---------- */
// De warmtegeleidingscoëfficiënt staat in de opgave.
function genWarmtestroom(nv,onb){
  if(!['P','dk','dT'].includes(onb))onb=kies(['P','P','dk','dT']);
  const S=kies([{intro:'Op een koude dag lekt warmte door een enkel glazen raam.',ding:'het glas',lw:0.93,A:[1,3,0.5],d:[3,6,1],de:'mm',dT:[10,20,1]},
    {intro:'Warmte lekt door een muur van baksteen.',ding:'de muur',lw:0.6,A:[8,15,1],d:[20,30,5],de:'cm',dT:[10,20,1]},
    {intro:'Warmte lekt door een isolatieplaat van piepschuim.',ding:'de plaat',lw:0.035,A:[2,6,1],d:[4,10,2],de:'cm',dT:[15,25,5]}]);
  const A=rond(tussen(S.A[0],S.A[1],S.A[2]),1),d=tussen(S.d[0],S.d[1],S.d[2]),dT=tussen(S.dT[0],S.dT[1],S.dT[2]),P=S.lw*A*dT/naarSI(d,S.de);
  const vals={lw:{w:S.lw,e:'W/(m·K)',g:'lw'},A:{w:A,e:'m²',g:'A'},dk:{w:d,e:S.de,g:'dk'},dT:{w:dT,e:'K',g:'dT'},P:{w:sig(P,3),e:'W',g:'P'}};
  const zinnen={lw:`De warmtegeleidingscoëfficiënt van ${S.ding} is {}.`,A:'De oppervlakte is {}.',dk:`${hoofd(S.ding)} is {} dik.`,dT:'Binnen is het {} warmer dan buiten.',P:'Er stroomt {} warmte naar buiten.'};
  const welke={P:['lw','A','dk','dT'],dk:['lw','A','dT','P'],dT:['lw','A','dk','P']}[onb];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace('{}',`{${data.length-1}}`));}
  sterkeAfleider(nv,data,zin,[['Buiten is het {k}.','°C',2,8]]);
  return maakOpgave({familie:'warmtestroom',nv,zin,data,onb,vraagzin:{P:'Bereken de warmtestroom',dk:`Bereken hoe dik ${S.ding} is`,dT:'Bereken het temperatuurverschil'}[onb],
    gevraagdE:{P:'W',dk:S.de,dT:'K'}[onb],keten:[{f:'warmtestroom',onb}],invul:{},reken:{dT:'K'}});
}

/* ---------- slinger (havo/vwo 35B1, kolom overige): T = 2π · √(l / g) ---------- */
function genSlinger(nv,onb){
  if(!['Tt','l'].includes(onb))onb=kies(['Tt','Tt','l']);
  const S=kies([{intro:'Een kind zit op een schommel.',l:[150,250,10],le:'cm',m:[25,40,5]},{intro:'Een staande klok heeft een slinger.',l:[50,100,5],le:'cm',m:[1,3,1]},
    {intro:'Bij een practicum hang je een gewichtje aan een touwtje.',l:[30,80,10],le:'cm',m:[50,200,50],me:'g'}]);
  const l=tussen(S.l[0],S.l[1],S.l[2]),T=2*Math.PI*Math.sqrt(naarSI(l,S.le)/9.81);
  const data=[],zin=[S.intro];
  if(onb==='Tt'){data.push({w:l,e:S.le,g:'l'});zin.push('De slinger is {0} lang.');}
  else{data.push({w:sig(T,3),e:'s',g:'Tt'});zin.push('Eén heen-en-weer-beweging duurt {0}.');}
  data.push({w:tussen(S.m[0],S.m[1],S.m[2]),e:S.me||'kg',g:null,los:true});zin.push(`De massa aan de slinger is {${data.length-1}}.`);
  return maakOpgave({familie:'slinger',nv,zin,data,onb,vraagzin:onb==='Tt'?'Bereken de trillingstijd':'Bereken de lengte van de slinger',
    gevraagdE:onb==='Tt'?'s':S.le,keten:[{f:'slinger',onb}],constanten:['g'],invul:{}});
}

/* ---------- opwaartse kracht (havo/vwo 35C2, kolom overige): F_opw = ρ · g · V ---------- */
function genArchimedes(nv,onb){
  if(!['Fopw','V'].includes(onb))onb=kies(['Fopw','Fopw','V']);
  const S=kies([{intro:'Een blok hout drijft half onder water.',vl:'water',V:[2,8],Ve:'dm³'},{intro:'Een duiker zwemt helemaal onder water in de zee.',vl:'zeewater',V:[70,90,5],Ve:'dm³'},
    {intro:'Een steen hangt aan een krachtmeter, helemaal onder water.',vl:'water',V:[100,500,50],Ve:'cm³'}]);
  const st=vloeistofDichtheid(S.vl,nv),V=tussen(S.V[0],S.V[1],S.V[2]||1),F=naarSI(st.w,st.e)*9.81*naarSI(V,S.Ve);
  const data=[],zin=[S.intro];
  if(onb==='Fopw'){data.push({w:V,e:S.Ve,g:'V'});zin.push(S.vl==='water'&&S.Ve==='dm³'?'Het deel onder water heeft een volume van {0}.':'Het volume onder water is {0}.');}
  else{data.push({w:sig(F,3),e:'N',g:'Fopw'});zin.push('De opwaartse kracht is {0}.');}
  sterkeAfleider(nv,data,zin,[['Het water is {k} diep.','m',2,5]]);
  return maakOpgave({familie:'archimedes',nv,zin,data,onb,vraagzin:onb==='Fopw'?'Bereken de opwaartse kracht':'Bereken het volume onder water',
    gevraagdE:onb==='Fopw'?'N':S.Ve,keten:[{f:'archimedes',onb}],constanten:['g'],stoffen:[st],invul:{}});
}

/* ---------- impulsbehoud (havo/vwo 35A3, kolom overige): Σp_voor = Σp_na ---------- */
// Alleen situaties zonder tekenproblemen: samen verder in dezelfde richting, of vanuit stilstand uit elkaar (gevraagd: de grootte).
function genImpulsbehoud(nv,onb){
  const samen=onb==='v'||onb==='v1'||(onb!=='v2'&&onb!=='mb'&&rand()<0.5);
  if(samen){
    const S=kies([{intro:'Een rijdende treinwagon botst tegen een stilstaande wagon. Ze haken in elkaar en rijden samen verder.',een:'de rijdende wagon',twee:'de stilstaande wagon',m1:[20,40,5],m2:[20,40,5],me:'ton',v1:[2,6,0.5],ve:'m/s'},
      {intro:'Een kogel wordt in een stilstaand houten blok geschoten en blijft erin steken. Het blok schuift weg.',een:'de kogel',twee:'het blok',m1:[5,20,5],m1e:'g',m2:[1,3,0.5],me:'kg',v1:[300,500,50],ve:'m/s'},
      {intro:'Een schaatser vangt een stilstaande schaatser in haar armen. Samen glijden ze verder.',een:'de eerste schaatser',twee:'de tweede schaatser',m1:[50,70,5],m2:[45,65,5],me:'kg',v1:[3,6,0.5],ve:'m/s'}]);
    if(!['v','v1'].includes(onb))onb=kies(['v','v','v1']);
    const m1e=S.m1e||S.me;let m1,m2;do{m1=rond(tussen(S.m1[0],S.m1[1],S.m1[2]),1);m2=rond(tussen(S.m2[0],S.m2[1],S.m2[2]),1);}while(m1===m2&&m1e===S.me);
    const v1=rond(tussen(S.v1[0],S.v1[1],S.v1[2]),1),M1=naarSI(m1,m1e),M2=naarSI(m2,S.me),v=M1*v1/(M1+M2);
    const data=[{w:m1,e:m1e,g:'ma'},{w:m2,e:S.me,g:'mb'}],zin=[S.intro,`${hoofd(S.een)} heeft een massa van {0}.`,`${hoofd(S.twee)} heeft een massa van {1}.`];
    if(onb==='v'){data.push({w:v1,e:S.ve,g:'v1'});zin.push(`${hoofd(S.een)} heeft vóór de botsing een snelheid van {2}.`);}
    else{data.push({w:sig(v,3),e:S.ve,g:'v'});zin.push('Na de botsing gaan ze samen verder met {2}.');}
    zin.push('Wrijving kun je verwaarlozen.');
    sterkeAfleider(nv,data,zin,[['De botsing duurt {k}.','s',0.1,0.5,0.1]]);
    return maakOpgave({familie:'impulsbehoud',nv,zin,data,onb,vraagzin:onb==='v'?'Bereken de snelheid na de botsing':`Bereken de snelheid van ${S.een} vóór de botsing`,
      gevraagdE:S.ve,keten:[{f:'behoudSamen',onb}],invul:{}});
  }
  const S=kies([{intro:'Twee schaatsers staan stil op het ijs en duwen elkaar weg.',een:'de eerste schaatser',twee:'de tweede schaatser',m1:[50,70,5],m2:[60,85,5],me:'kg',v1:[1,3,0.5]},
    {intro:'Een kanon op wieltjes staat stil en schiet een kogel weg. Het kanon rolt terug.',een:'de kogel',twee:'het kanon',m1:[3,6,1],m2:[500,900,100],me:'kg',v1:[200,400,50]},
    {intro:'Een astronaut zweeft stil in de ruimte en gooit een gereedschapskist weg.',een:'de kist',twee:'de astronaut',m1:[5,15,1],m2:[100,130,10],me:'kg',v1:[2,5,0.5]}]);
  if(!['v2','mb'].includes(onb))onb=kies(['v2','v2','mb']);
  let m1,m2;do{m1=tussen(S.m1[0],S.m1[1],S.m1[2]);m2=tussen(S.m2[0],S.m2[1],S.m2[2]);}while(m1===m2);
  const v1=rond(tussen(S.v1[0],S.v1[1],S.v1[2]),1),v2=m1*v1/m2;
  const data=[{w:m1,e:S.me,g:'ma'},{w:v1,e:'m/s',g:'v1'}],zin=[S.intro,`${hoofd(S.een)} heeft een massa van {0}.`,`${hoofd(S.een)} krijgt een snelheid van {1}.`];
  if(onb==='v2'){data.push({w:m2,e:S.me,g:'mb'});zin.push(`${hoofd(S.twee)} heeft een massa van {2}.`);}
  else{data.push({w:sig(v2,3),e:'m/s',g:'v2'});zin.push(`${hoofd(S.twee)} krijgt een snelheid van {2} de andere kant op.`);}
  zin.push('Wrijving kun je verwaarlozen.');
  sterkeAfleider(nv,data,zin,[['Het duwen duurt {k}.','s',0.2,0.6,0.1]]);
  return maakOpgave({familie:'impulsbehoud',nv,zin,data,onb,vraagzin:onb==='v2'?`Bereken hoe snel ${S.twee} de andere kant op gaat`:`Bereken de massa van ${S.twee}`,
    gevraagdE:onb==='v2'?'m/s':S.me,keten:[{f:'behoudUit',onb}],invul:{}});
}

/* ---------- algemene gaswet (havo/vwo 35C3, kolom overige): p · V = n · R · T ---------- */
function genGaswet(nv,onb){
  if(!['p','V','nmol','T'].includes(onb))onb=kies(['p','p','V','nmol','T']);
  const S=kies([{intro:'In een gasfles zit helium.',V:[10,50,10],Ve:'L',p:[100,200,10],T:[288,298,1],pe:'bar'},
    {intro:'Een fietsband is opgepompt.',V:[1.5,2.5,0.5],Ve:'L',p:[3,6,0.5],T:[288,298,1],pe:'bar'},
    {intro:'Een ballon is gevuld met lucht.',V:[3,6,1],Ve:'L',p:[102,110,1],T:[290,300,1],pe:'kPa'}]);
  // kies eerst een realistische druk, dan een ronde hoeveelheid gas die daarbij past
  const V=rond(tussen(S.V[0],S.V[1],S.V[2]),2),T=tussen(S.T[0],S.T[1],S.T[2]),p0=naarSI(tussen(S.p[0],S.p[1],S.p[2]),S.pe);
  const n=sig(p0*naarSI(V,S.Ve)/(8.31446261815324*T),2),p=n*8.31446261815324*T/naarSI(V,S.Ve);
  const vals={V:{w:V,e:S.Ve,g:'V'},nmol:{w:n,e:'mol',g:'nmol'},T:{w:T,e:'K',g:'T'},p:{w:sig(vanSI(p,S.pe),3),e:S.pe,g:'p'}};
  const zinnen={V:'Het volume is {}.',nmol:'Er zit {} gas in.',T:'De temperatuur is {}.',p:'De druk is {}.'};
  const welke={p:['V','nmol','T'],V:['nmol','T','p'],nmol:['V','T','p'],T:['V','nmol','p']}[onb];
  const data=[],zin=[S.intro];
  for(const k of welke){data.push(vals[k]);zin.push(zinnen[k].replace('{}',`{${data.length-1}}`));}
  sterkeAfleider(nv,data,zin,[['De luchtdruk buiten is {k}.','kPa',100,103]]);
  return maakOpgave({familie:'gaswet',nv,zin,data,onb,vraagzin:{p:'Bereken de druk',V:'Bereken het volume',nmol:'Bereken hoeveel mol gas erin zit',T:'Bereken de temperatuur'}[onb],
    gevraagdE:{p:S.pe,V:S.Ve,nmol:'mol',T:'K'}[onb],keten:[{f:'gaswet',onb}],constanten:['gas'],invul:{},reken:{T:'K'}});
}

/* ---------- condensator (havo/vwo 35D2, kolom overige): C = Q / U en E = ½ · C · U² ---------- */
function genCondensator(nv,onb){
  if(!['Cc','Ql','Ec','U'].includes(onb))onb=kies(['Cc','Ql','Ec','Ec']);
  const S=kies([{intro:'In de flitser van een fototoestel zit een condensator.',C:[100,500,50],Ce:'µF',U:[200,330,10]},
    {intro:'Bij een practicum laad je een condensator op met een spanningsbron.',C:[1,10,1],Ce:'mF',U:[6,12,2]},
    {intro:'Een defibrillator gebruikt een grote condensator.',C:[100,200,20],Ce:'µF',U:[1000,2000,200]}]);
  const C=tussen(S.C[0],S.C[1],S.C[2]),U=tussen(S.U[0],S.U[1],S.U[2]),Cs=naarSI(C,S.Ce),Q=Cs*U,E=0.5*Cs*U**2;
  const data=[],zin=[S.intro];
  if(onb==='Cc'){data.push({w:U,e:'V',g:'U'},{w:sig(Q*1000,3),e:'mC',g:'Ql'});zin.push('De spanning is {0}.','Er zit {1} lading op de condensator.');}
  else{data.push({w:C,e:S.Ce,g:'Cc'},{w:U,e:'V',g:'U'});zin.push('De capaciteit is {0}.','De condensator is opgeladen tot {1}.');}
  sterkeAfleider(nv,data,zin,[['Het opladen duurt {k}.','s',2,10]]);
  const vraag={Cc:'Bereken de capaciteit',Ql:'Bereken de lading op de condensator',Ec:'Bereken de energie in de condensator'}[onb];
  return maakOpgave({familie:'condensator',nv,zin,data,onb,vraagzin:vraag,gevraagdE:{Cc:S.Ce,Ql:'mC',Ec:'J'}[onb],
    keten:[{f:onb==='Ec'?'condEnergie':'condensator',onb}],invul:{}});
}

/* ---------- smeltwarmte (havo/vwo 35C4, kolom overige): r_s = Q_s / m ---------- */
// De smeltwarmte van ijs zoekt de leerling op in Binas tabel 11: 334 · 10³ J/kg.
function genSmelten(nv,onb){
  if(!['Qs','m'].includes(onb))onb=kies(['Qs','Qs','m']);
  const S=kies([{intro:'Je doet ijsblokjes van 0 °C in je drinken. Ze smelten helemaal.',m:[20,80,10],me:'g'},{intro:'Een ijsbaan van 0 °C dooit.',m:[2,8,1],me:'ton'},
    {intro:'Een sneeuwpop van 0 °C smelt in de zon.',m:[20,60,5],me:'kg'}]);
  const st={voor:'rs',w:334e3,e:'J/kg',tabel:'tabel 11',tabellen:['11'],naam:'smeltwarmte van ijs',sym:'r<sub>s</sub>'};
  const m=tussen(S.m[0],S.m[1],S.m[2]),Q=334e3*naarSI(m,S.me),QE=Q>=1e9?'GJ':Q>=1e6?'MJ':'kJ';
  const data=[],zin=[S.intro];
  if(onb==='Qs'){data.push({w:m,e:S.me,g:'m'});zin.push('Er smelt {0} ijs.');}
  else{data.push({w:sig(vanSI(Q,QE),3),e:QE,g:'Qs'});zin.push('Daarvoor is {0} warmte nodig.');}
  sterkeAfleider(nv,data,zin,[['Het smelten duurt {k}.','min',10,60,10]]);
  return maakOpgave({familie:'smelten',nv,zin,data,onb,vraagzin:onb==='Qs'?'Bereken hoeveel warmte nodig is om het ijs te laten smelten':'Bereken hoeveel ijs er smelt',
    gevraagdE:onb==='Qs'?QE:S.me,keten:[{f:'smelten',onb}],stoffen:[st],invul:{}});
}

function maakOpgave(o){
  const q0={reken:o.reken||null};
  const RE=k=>rekenE(q0,k);
  const x={};
  o.data.forEach(d=>{if(d.g)x[d.g]=vanSI(naarSI(d.w,d.e),RE(d.g));});
  binasWaarden({constanten:o.constanten,stoffen:o.stoffen,nv:o.nv}).forEach(b=>{x[b.voor]=vanSI(naarSI(b.w,b.e),RE(b.voor));});
  let uit;
  o.keten.forEach((st,i)=>{
    const F=FORMULES[st.f],xx={...x};
    // invul: de uitkomst van een eerdere stap (Fz) is de kracht F van een volgende formule
    if(i>0&&o.invul)for(const [doel,bron] of Object.entries(o.invul))if(xx[doel]==null)xx[doel]=x[bron];
    uit=F.los[st.onb](xx);x[st.onb]=uit;
  });
  const omreken=o.data.map((d,i)=>({i,d})).filter(({d})=>d.g&&EENHEDEN[d.e]&&d.e!==RE(d.g)&&!d.stil)
    .map(({i,d})=>({i,naar:RE(d.g),w:vanSI(naarSI(d.w,d.e),RE(d.g))}));
  // ook een waarde uit Binas in een andere eenheid (ρ in g/cm³ bij vloeistofdruk) moet je eerst omrekenen
  binasWaarden({constanten:o.constanten,stoffen:o.stoffen,nv:o.nv}).forEach(b=>{if(b.e!==RE(b.voor))omreken.push({i:-1,binas:true,bw:b.w,tekst:`${nl(b.w)} ${b.e}`,naar:RE(b.voor),w:vanSI(naarSI(b.w,b.e),RE(b.voor))});});
  const gE=o.gevraagdE,last=o.keten.at(-1).onb,uitSI=naarSI(uit,RE(last));
  const tus=o.keten.length>1?naarSI(x[o.keten[0].onb],RE(o.keten[0].onb)):null;
  return {familie:o.familie,nv:o.nv,zin:o.zin,data:o.data,reken:o.reken||null,stoffen:o.stoffen||[],
    slot:o.vrij?`${o.vraagzin}.`:`${o.vraagzin} in ${gE}.`,
    gevraagd:{g:o.onb,e:gE,vrij:!!o.vrij},keten:o.keten,invul:o.invul||{},constanten:o.constanten||[],
    antwoord:vanSI(uitSI,gE),antwoordSI:uitSI,tussenSI:o.tussenSI??tus,omreken};
}

export const FAMILIES=[
  {id:'snelheid',titel:'Snelheid',formule:'snelheid',desc:'Afstand, tijd en snelheid. Soms zoek je de geluidssnelheid op in Binas.',gen:genSnelheid},
  {id:'versnelling',titel:'Versnelling',formule:'versnelling',desc:'Hoe snel wordt iets sneller? Let op de beginsnelheid.',gen:genVersnelling},
  {id:'zwaartekracht',titel:'Zwaartekracht',formule:'zwaartekracht',desc:'Massa en gewicht. De valversnelling g zoek je op in Binas.',gen:genZwaartekracht},
  {id:'arbeid',titel:'Arbeid',formule:'arbeid',desc:'Kracht maal afstand. Bij tillen reken je eerst de zwaartekracht uit.',gen:genArbeid},
  {id:'vermogen',titel:'Vermogen',formule:'vermogen',desc:'Hoeveel arbeid per seconde?',gen:genVermogen},
  {id:'energie',titel:'Energie en vermogen',formule:'energie',desc:'Hoeveel energie gebruikt een apparaat? Soms in kWh.',gen:genEnergie},
  {id:'elektriciteit',titel:'Spanning, stroom en weerstand',formule:'weerstand',desc:'Wet van Ohm en elektrisch vermogen.',gen:genElektriciteit},
  {id:'dichtheid',titel:'Dichtheid',formule:'dichtheid',desc:'Massa en volume. Soms zoek je de dichtheid op in Binas.',gen:genDichtheid},
  {id:'druk',titel:'Druk',formule:'druk',desc:'Kracht per oppervlakte. Soms reken je eerst de oppervlakte uit.',gen:genDruk},
  {id:'warmte',titel:'Warmte',formule:'warmte',desc:'Hoeveel warmte is nodig om iets op te warmen? De soortelijke warmte zoek je op in Binas.',gen:genWarmte},
  {id:'bewegingsenergie',titel:'Bewegings- en zwaarte-energie',formule:'kinetisch',desc:'E<sub>k</sub> en E<sub>z</sub>. Soms wordt zwaarte-energie bewegingsenergie.',gen:genBewegingsenergie},
  {id:'rendement',titel:'Rendement',formule:'rendement',desc:'Welk deel van de energie is nuttig?',gen:genRendement},
  {id:'trilling',titel:'Trillingstijd en frequentie',formule:'frequentie',desc:'Hoe vaak per seconde trilt iets?',gen:genTrilling},
  {id:'kracht',titel:'Kracht en versnelling',formule:'kracht',desc:'F = m · a. Soms reken je eerst de versnelling uit.',gen:genKracht},
  {id:'moment',titel:'Moment en hefboom',formule:'hefboom',desc:'Kracht maal arm. Bij een hefboom in evenwicht zijn de momenten gelijk.',gen:genMoment},
  {id:'lading',titel:'Capaciteit en lading',formule:'lading',desc:'Hoe lang doet een batterij of accu het?',gen:genLading},
  {id:'transformator',titel:'Transformator',formule:'transformator',desc:'Spanning en aantal windingen.',gen:genTransformator},
  {id:'golf',titel:'Golven',formule:'golf',desc:'Golfsnelheid, frequentie en golflengte.',gen:genGolf},
  {id:'lens',titel:'Lenzen',formule:'lens',desc:'Brandpuntsafstand, voorwerps- en beeldafstand, vergroting.',gen:genLens},
  {id:'schakeling',titel:'Serie en parallel',formule:'serie',desc:'De vervangingsweerstand van twee weerstanden. Soms reken je daarna de stroom uit.',gen:genSchakeling},
  {id:'draad',titel:'Draadweerstand',formule:'draad',desc:'Lengte, doorsnede en soortelijke weerstand uit Binas.',gen:genDraad},
  {id:'vloeistofdruk',titel:'Vloeistofdruk',formule:'vloeistofdruk',desc:'De druk onder water. De dichtheid zoek je op in Binas.',gen:genVloeistofdruk},
  {id:'chemisch',titel:'Chemische energie',formule:'chemischV',desc:'Energie uit brandstof. De stookwaarde zoek je op in Binas.',gen:genChemisch},
  {id:'veer',titel:'Veerconstante',formule:'veer',desc:'Hoe stug is een veer?',gen:genVeer},
  {id:'gravitatie',titel:'Gravitatiekracht',formule:'gravitatie',desc:'De aantrekkingskracht tussen een planeet en een satelliet.',gen:genGravitatie},
  {id:'boyle',titel:'Wet van Boyle',formule:'boyle',desc:'Druk en volume van een gas bij gelijke temperatuur.',gen:genBoyle},
  {id:'eenparig',titel:'Eenparig versnelde beweging',formule:'eenparig',desc:'Hoe ver kom je als je steeds sneller gaat?',gen:genEenparig},
  {id:'omtrek',titel:'Omtreksnelheid',formule:'omtrek',desc:'Hoe snel gaat de rand van een draaiend wiel of schijf?',gen:genOmtrek},
  {id:'arbeidHoek',titel:'Arbeid onder een hoek',formule:'arbeidHoek',desc:'Arbeid als je schuin aan een touw of stang trekt.',gen:genArbeidHoek},
  {id:'cirkel',titel:'Cirkelbeweging',formule:'baan',desc:'Baansnelheid en middelpuntzoekende kracht.',gen:genCirkel},
  {id:'veerenergie',titel:'Veerenergie',formule:'veerEnergie',desc:'Energie in een ingedrukte veer. Soms wordt die bewegingsenergie.',gen:genVeerEnergie},
  {id:'massaveer',titel:'Massa-veersysteem',formule:'massaVeer',desc:'Trillingstijd van een massa aan een veer.',gen:genMassaVeer},
  {id:'impuls',titel:'Impuls',formule:'impuls',desc:'Massa maal snelheid.',gen:genImpuls},
  {id:'wrijving',titel:'Wrijvingskracht',formule:'wrijving',desc:'De grootste schuifwrijvingskracht. Soms reken je eerst de normaalkracht uit.',gen:genWrijving},
  {id:'luchtweerstand',titel:'Luchtweerstand',formule:'luchtweerstand',desc:'Luchtweerstand van een fietser, auto of parachutist. Soms daarna het vermogen.',gen:genLuchtweerstand},
  {id:'arbeidEk',titel:'Arbeid en bewegingsenergie',formule:'arbeidEk',desc:'De totale arbeid is de verandering van de bewegingsenergie: remmen en optrekken.',gen:genArbeidEk},
  {id:'wind',titel:'Windvermogen',formule:'wind',desc:'Hoeveel vermogen zit er in de wind?',gen:genWind},
  {id:'mengen',titel:'Warmte uitwisselen',formule:'balans',desc:'Een warm en een koud voorwerp: de opgenomen warmte is gelijk aan de afgestane warmte.',gen:genMengen},
  {id:'halvering',titel:'Halveringstijd',formule:'halvering',desc:'Hoeveel kernen of activiteit zijn er na een tijd nog over?',gen:genHalvering},
  {id:'dosis',titel:'Stralingsdosis',formule:'dosis',desc:'Dosis en dosisequivalent bij bestraling.',gen:genDosis},
  {id:'foton',titel:'Energie van een foton',formule:'foton',desc:'Energie van een foton uit de frequentie of de golflengte.',gen:genFoton},
  {id:'wien',titel:'Wet van Wien',formule:'wienwet',desc:'Temperatuur en kleur van een ster of een lamp.',gen:genWien},
  {id:'massaEnergie',titel:'Massa en energie',formule:'massaEnergie',desc:'E = m · c² bij kernreacties.',gen:genMassaEnergie},
  {id:'lorentz',titel:'Lorentzkracht',formule:'lorentzI',desc:'Kracht van een magneetveld op een stroomdraad of een geladen deeltje.',gen:genLorentz},
  {id:'coulomb',titel:'Wet van Coulomb',formule:'coulombwet',desc:'Elektrische kracht tussen twee ladingen.',gen:genCoulomb},
  {id:'versnellen',titel:'Versnellen in een elektrisch veld',formule:'elEnergie',desc:'Een deeltje krijgt energie q · U en gaat sneller.',gen:genVersnellen},
  {id:'stefan',titel:'Wet van Stefan-Boltzmann',formule:'stefanwet',desc:'Uitgezonden vermogen van een ster. Soms daarna de intensiteit op afstand.',gen:genStefan},
  {id:'kwadraat',titel:'Kwadratenwet',formule:'kwadratenwet',desc:'Intensiteit van straling of geluid op een afstand van de bron.',gen:genKwadraat},
  {id:'tralie',titel:'Tralie',formule:'tralie',desc:'Golflengte, tralieconstante of hoek bij een tralie.',gen:genTralie},
  {id:'staand',titel:'Staande golven',formule:'staand',desc:'Snaren en buizen: golflengte en frequentie van een toon.',gen:genStaand},
  {id:'flux',titel:'Magnetische flux',formule:'flux',desc:'Flux door een winding of spoel in een magneetveld.',gen:genFlux},
  {id:'doppler',titel:'Dopplerverschuiving',formule:'doppler',desc:'Snelheid van een ster of sterrenstelsel uit de roodverschuiving.',gen:genDoppler},
  {id:'spanning',titel:'Spanning en energie',formule:'spanningDef',desc:'Spanning is energie per lading.',gen:genSpanning},
  {id:'debiet',titel:'Debiet',formule:'debietV',desc:'Hoeveel vloeistof per seconde door een buis of kraan stroomt.',gen:genDebiet},
  {id:'warmtestroom',titel:'Warmtestroom',formule:'warmtestroom',desc:'Warmte die door een raam of muur naar buiten lekt.',gen:genWarmtestroom},
  {id:'slinger',titel:'Slinger',formule:'slinger',desc:'Trillingstijd van een slinger.',gen:genSlinger},
  {id:'archimedes',titel:'Opwaartse kracht',formule:'archimedes',desc:'Wet van Archimedes: opwaartse kracht in water.',gen:genArchimedes},
  {id:'impulsbehoud',titel:'Impulsbehoud',formule:'behoudSamen',desc:'Botsen en samen verder, of vanuit stilstand uit elkaar.',gen:genImpulsbehoud},
  {id:'gaswet',titel:'Algemene gaswet',formule:'gaswet',desc:'Druk, volume, temperatuur en hoeveelheid gas.',gen:genGaswet},
  {id:'condensator',titel:'Condensator',formule:'condensator',desc:'Capaciteit, lading en energie van een condensator.',gen:genCondensator},
  {id:'smelten',titel:'Smeltwarmte',formule:'smelten',desc:'Energie die nodig is om ijs te laten smelten.',gen:genSmelten},
  {id:'tandwiel',titel:'Tandwielen en riemen',formule:'tandwielZ',desc:'Toerental bij tandwielen, een ketting of een riem.',gen:genTandwiel},
];
// Presentatiegroepering: familie-IDs en generatorvolgorde veranderen niet.
export const ONDERWERPBLOKKEN=[
  {titel:'Beweging en overbrengingen',ids:['snelheid','versnelling','eenparig','omtrek','cirkel','impuls','impulsbehoud','tandwiel']},
  {titel:'Krachten',ids:['zwaartekracht','kracht','moment','veer','wrijving','luchtweerstand','gravitatie','archimedes']},
  {titel:'Arbeid, energie en vermogen',ids:['arbeid','vermogen','energie','bewegingsenergie','rendement','chemisch','arbeidHoek','veerenergie','arbeidEk','wind']},
  {titel:'Stoffen, druk en stroming',ids:['dichtheid','druk','vloeistofdruk','boyle','debiet','gaswet']},
  {titel:'Warmte',ids:['warmte','mengen','warmtestroom','smelten']},
  {titel:'Elektriciteit en magnetisme',ids:['elektriciteit','lading','transformator','schakeling','draad','lorentz','coulomb','versnellen','flux','spanning','condensator']},
  {titel:'Trillingen, golven en licht',ids:['trilling','golf','lens','massaveer','tralie','staand','doppler','slinger']},
  {titel:'Straling en kernfysica',ids:['halvering','dosis','foton','wien','massaEnergie','stefan','kwadraat']},
];
// Kan dit onderwerp op dit niveau? (warmte en E_k/E_z staan niet in de basis-Binas)
export const beschikbaar=(fam,nv)=>{const f=FAMILIES.find(x=>x.id===fam);return !f||inBinas(f.formule,nv);};
// Is dit onderwerp een examenformule op dit niveau? (alleen havo/vwo kent het onderscheid; vmbo: alles in je Binas)
export const isExamen=(fam,nv)=>{
  if(niveau(nv).binas!=='b7')return true;
  const f=FAMILIES.find(x=>x.id===fam);const e=FORMULES[f.formule].examen.b7;
  // havo: formule met ► in Binas tabel 35, die hoort niet bij het examenprogramma vwo
  return e==='havo/vwo'||(e==='vwo'&&nv==='vwo')||(e==='havo'&&nv==='havo');
};
export function maakVraag(familie,nv,opties={}){
  // familie mag ook een lijst zijn: dan kiest het lab een van die onderwerpen (een eigen mix)
  if(Array.isArray(familie)){const l=familie.filter(id=>FAMILIES.some(f=>f.id===id)&&beschikbaar(id,nv)&&(!opties.examen||isExamen(id,nv)));familie=l.length?kies(l):'mix';}
  const fam=familie==='mix'?kies(FAMILIES.filter(f=>beschikbaar(f.id,nv)&&(!opties.examen||isExamen(f.id,nv)))).id:familie;
  if(fam==='arbeid')return genArbeid(nv,opties.onb,opties.keten);
  return FAMILIES.find(f=>f.id===fam).gen(nv,opties.onb);
}

/* ---------- tekst van de opgave ---------- */
export function gegevenTekst(d){
  if(d.stil)return 'vanuit stilstand';
  if(d.e==='°')return `${nl(d.w)}°`;
  return d.e&&d.e!=='geen eenheid'?`${nl(d.w)} ${d.e}`:nl(d.w);
}
// Geeft stukken: {t:'tekst'} of {i:index} zodat de pagina de getallen kan markeren.
export function stukken(q){
  const out=[];
  q.zin.join(' ').split(/(\{\d+\})/).forEach(p=>{const m=p.match(/^\{(\d+)\}$/);if(m)out.push({i:+m[1]});else if(p)out.push({t:p});});
  return out;
}
export const vraagTekst=q=>stukken(q).map(s=>s.t??gegevenTekst(q.data[s.i])).join('')+' '+q.slot;

/* ---------- keuzes voor de stappen ---------- */
// Welke grootheden staan in de keuzelijst bij Gegeven en Gevraagd.
export function groothedenKeuze(q){
  const basis={snelheid:['s','t','v','m'],versnelling:['vb','ve','a','t','s','m'],arbeid:['W','F','s','m','t'],zwaartekracht:['Fz','m','g','h'],dichtheid:['rho','m','V','l'],druk:['p','F','A','m','l','b'],vermogen:['P','W','t','s','m'],energie:['E','P','t','U'],elektriciteit:['U','I','R','P','t'],
    warmte:['Q','m','c','Tb','Te','dT','t','P'],bewegingsenergie:['Ek','Ez','m','v','h','g'],rendement:['eta','E','P','t'],trilling:['f','Tt','v','t'],
    kracht:['F','m','a','v','t','s'],moment:['M','F','l','F1','F2','l1','l2','m'],lading:['Cap','I','t','U','P'],transformator:['Up','Us','np','ns','I','f'],
    golf:['v','f','lam','Tt','s','t'],lens:['fb','vv','bb','N','h','l'],
    schakeling:['R1','R2','Rv','R','U','I'],draad:['R','rhoR','l','A','U','I'],vloeistofdruk:['p','rho','h','g','F','A','V'],
    chemisch:['Ech','rV','rm','V','m','eta','Enut','Ein','t'],veer:['Cv','F','Fz','u','m','l'],gravitatie:['Fg','m','Mp','r','G','v','t'],boyle:['p1','p2','V1','V2','T'],
    eenparig:['s','vb','ve','a','t','v','m'],omtrek:['v','d','n','f','l','t'],
    arbeidHoek:['W','F','s','alfa','Fz','m','t'],
    cirkel:['v','rc','To','Fmpz','m','s','t'],veerenergie:['Ev','Cv','u','F','Ek','m','v'],massaveer:['Tt','f','m','Cv','u','F'],impuls:['pi','m','v','Ek','F','t'],
    tandwiel:['n1','n2','z1','z2','d1','d2','d','v','t'],
    wrijving:['Fw','Fn','fw','Fz','m','g','F','s'],luchtweerstand:['Fl','rho','Cw','A','v','P','F','m'],arbeidEk:['Wtot','dEk','Ek','W','F','s','m','v','t'],wind:['P','rho','A','v','E','t'],
    mengen:['Qop','Qaf','m1','m2','c1','c2','T1','T2','Te','Q','m','c'],
    halvering:['Nk','N0','Aa','A0','nh','t','th'],dosis:['Dd','Hd','wR','E','m','t'],foton:['Ef','hP','f','lam','cl','E'],wien:['lmax','T','kW','lam','f'],massaEnergie:['E','m','cl','Ek','v'],
    lorentz:['FL','Bm','I','l','qd','v','m'],coulomb:['Fel','fC','qd','Ql','r','m'],versnellen:['dEel','qd','U','Ek','m','v'],
    stefan:['Pb','sigma','A','T','Iw','ra'],kwadraat:['Iw','Pb','ra','A','P'],tralie:['lam','dt','an','no','f'],staand:['lam','l','no','f','v'],
    flux:['Phi','Bm','A','I','l'],doppler:['v','dlam','lam','cl','f'],spanning:['U','dE','Ql','I','t','P'],debiet:['Qd','V','t','A','v','m'],
    warmtestroom:['P','lw','A','dT','dk','E','t'],slinger:['Tt','l','g','f','m'],archimedes:['Fopw','rho','g','V','m','Fz'],
    impulsbehoud:['v','v1','v2','ma','mb','pi','m'],gaswet:['p','V','nmol','Rg','T','m'],condensator:['Cc','Ql','U','Ec','I','t'],smelten:['Qs','rs','m','Q','c','P','t']}[q.familie];
  // havo/vwo schrijft r, N en Q waar de vmbo-Binas l, n en C schrijft
  if(niveau(q.nv).binas==='b7'){const om={l1:'r1',l2:'r2',np:'Np',ns:'Ns',Cap:'Ql',Rv:'Rtot'};basis.forEach((k,i)=>{if(om[k])basis[i]=om[k];});}
  if(q.familie==='rendement'){const bk=niveau(q.nv).binas;basis.push(...{basis:['Enut','Etot'],kgt:['Eaf','Eop'],b7:['Enut','Ein']}[bk]);}
  if(q.familie==='warmte'&&niveau(q.nv).binas!=='b7')basis.splice(basis.indexOf('dT'),1);
  const extra=q.data.map(d=>d.g).filter(Boolean);
  if(q.data.some(d=>d.los&&d.e==='°C'))extra.push('T');
  if(q.keten.length>1)extra.push('Fz','h');
  return [...new Set([...basis,...extra,q.gevraagd.g])];
}
// Formulekeuze: de goede vorm plus foute vormen (verkeerd omgeschreven en andere formules).
export function formuleKeuzes(q,stap,metAndere=true){
  const nv=q.nv,bk=niveau(nv).binas,st=q.keten[stap],F=FORMULES[st.f];
  const goed=F.vorm[bk][st.onb];
  const zelfde=Object.values(F.vorm[bk]).filter(v=>v!==goed);
  const fout=F.fout[bk].filter(v=>v!==goed);
  const andere=metAndere?Object.keys(FORMULES).filter(k=>k!==st.f&&k!=='zwaartekracht'&&!FORMULES[k].hulp&&FORMULES[k].vorm[bk]).map(k=>basisVorm(FORMULES[k],bk)):[];
  const lijst=[goed,...schud([...zelfde,...fout]).slice(0,2),...schud(andere).slice(0,1)];
  return {goed,lijst:schud([...new Set(lijst)])};
}
// Eenheden waaruit de leerling kiest bij het antwoord.
export function eenheidKeuze(q){
  const dim=GROOTHEDEN[q.gevraagd.g].dim;
  const zelfde=Object.keys(EENHEDEN).filter(e=>EENHEDEN[e].dim===dim);
  const anders={L:['m/s','s'],T:['m','m/s'],V:['m/s²','m','s'],A:['m/s','N'],F:['J','kg'],E:['N','W'],M:['N','g/cm³'],Rho:['g','cm³'],Vol:['cm²','g/cm³'],Pr:['N','m²'],Ar:['m³','Pa'],Pw:['J','kWh'],U:['A','Ω'],I:['V','W'],R:['V','A'],Freq:['s','m/s'],Pct:['J'],Temp:['J'],Mom:['N','J'],Lad:['A','h'],Nw:['V'],Rs:['Ω','m'],Verg:['cm'],RV:['J','m³'],Rm:['J','kg'],Vc:['N','m'],Gc:['N','kg'],Tr:['Hz','s'],Imp:['N','J','m/s'],Tnd:['omw/min','cm']}[dim]||[];
  return [...new Set([...zelfde,...anders.filter(e=>EENHEDEN[e])])];
}

/* ---------- nakijken ---------- */
export function kijkGegevenNa(q,keuzes){
  // keuzes[i] = grootheid-sleutel of 'nee' (niet nodig)
  return q.data.map((d,i)=>{
    const k=keuzes[i];
    const goed=d.g?(k===d.g||(q.keten.length>1&&d.g==='s'&&k==='h')):k==='nee';
    let soort='';
    if(!goed){
      if(!k)soort='leeg';
      else if(d.g&&k==='nee')soort='wel-nodig';
      else if(!d.g&&k!=='nee')soort='niet-nodig';
      else soort='verkeerde-grootheid';
    }
    return {i,goed,soort};
  });
}
export function kijkGevraagdNa(q,k){return k===q.gevraagd.g||(q.gevraagd.g==='s'&&k==='h'&&q.keten.length>1);}

// Kijkt een eindantwoord na en zoekt bij een fout de waarschijnlijke oorzaak.
export function kijkAntwoordNa(q,tekst,eenheid){
  const w=leesGetal(tekst);
  if(!Number.isFinite(w))return {goed:false,soort:'geen-getal'};
  if(!eenheid)return {goed:false,soort:'geen-eenheid',getal:dichtbij(w,q.antwoord)};
  const E=EENHEDEN[eenheid],dim=GROOTHEDEN[q.gevraagd.g].dim;
  if(!E||E.dim!==dim)return {goed:false,soort:'verkeerde-eenheid',getal:dichtbij(w,q.antwoord)};
  const si=naarSI(w,eenheid);
  // De afrondregel geldt in de eenheid die de leerling kiest: het doel wordt naar die eenheid teruggerekend.
  // Een herkende denkfout (verkeerde g, niet omgerekend …) gaat vóór de ruimere marge: dan krijgt de leerling die aanwijzing.
  const recht=si!==0&&Math.abs(naarSI(2*w,eenheid)-2*si)<=1e-9*Math.abs(si);
  const fout=dichtbij(si,q.antwoordSI)?'':oorzaak(q,w,eenheid);
  if(!fout||(recht&&(fout==='afronding'||fout==='rekenfout')&&uitkomstGoed(w,q.antwoordSI*w/si,q.nv))){
    if(!q.gevraagd.vrij&&eenheid!==q.gevraagd.e)return {goed:false,soort:'andere-eenheid'};
    return {goed:true};
  }
  return {goed:false,soort:fout};
}
// Probeert veelgemaakte fouten na te rekenen.
export function oorzaak(q,w,eenheid){
  const doel=x=>dichtbij(x,naarSI(w,eenheid))||dichtbij(x,w);
  const st=q.keten.at(-1),F=FORMULES[st.f];
  // 1. niet omgerekend: reken met de getallen zoals ze er staan
  const ruw={};q.data.forEach(d=>{if(d.g)ruw[d.g]=d.w;});
  binasWaarden(q).forEach(b=>{ruw[b.voor]=b.w;});
  try{
    let x={...ruw},u;
    q.keten.forEach((s,i)=>{const xx={...x};for(const [d,b] of Object.entries(q.invul||{}))if(xx[d]==null&&x[b]!=null)xx[d]=x[b];u=FORMULES[s.f].los[s.onb](xx);x[s.onb]=u;});
    if(q.omreken.length&&dichtbij(u,w))return 'niet-omgerekend';
  }catch(e){}
  // 2. verkeerde g (9,81 in plaats van 10 of andersom)
  if(q.constanten.includes('g')){
    const anders=constante('g',q.nv).w===10?9.81:10;
    if(dichtbij(q.antwoordSI*anders/constante('g',q.nv).w,naarSI(w,eenheid)))return 'verkeerde-g';
  }
  // 3. tussenuitkomst als antwoord gegeven
  if(q.tussenSI!=null&&doel(q.tussenSI))return 'tussenuitkomst';
  // 4. verkeerd omgeschreven: probeer de omgekeerde deling en vermenigvuldigen in plaats van delen
  const x={};q.data.forEach(d=>{if(d.g)x[d.g]=naarSI(d.w,d.e);});
  binasWaarden(q).forEach(b=>{x[b.voor]=naarSI(b.w,b.e);});
  if(q.keten.length>1)for(const [d,b] of Object.entries(q.invul||{}))if(x[d]==null&&q.keten[0].onb===b)x[d]=q.tussenSI;
  if(st.f==='rendement'&&st.onb==='eta'&&doel(q.antwoordSI/100))return 'procent';
  if(st.f==='rendement'&&st.onb==='eta'&&doel(10000/q.antwoordSI))return 'verkeerde-formule';
  // verhouding omgedraaid bij hefboom en transformator
  if(st.f==='hefboom'&&st.onb.startsWith('F')&&doel(q.antwoordSI*Math.pow((x.l2??x.r2??1)/(x.l1??x.r1??1),st.onb==='F2'?2:-2)))return 'verhouding';
  if(st.f==='transformator'&&st.onb==='Us'&&doel(x.Up*(x.np??x.Np)/(x.ns??x.Ns)))return 'verhouding';
  if(st.f==='lens'&&doel(1/q.antwoord))return 'omgekeerd';
  const andere=F.vars.filter(k=>k!==st.onb&&x[k]!=null);
  if(andere.length>=2){
    const [p,r]=andere.map(k=>x[k]);
    if(doel(p*r)||doel(p/r)||doel(r/p))return 'verkeerde-formule';
  }
  if(st.f==='versnelling'&&(doel(x.ve/x.t)||doel(x.ve*x.t)))return 'beginsnelheid';
  // eigen fouten bij de nieuwe formules
  if(st.f==='kinetisch'){
    if(st.onb==='v'&&doel(q.antwoordSI**2))return 'wortel';
    if(st.onb==='Ek'&&(doel(q.antwoordSI*2)))return 'half';
    if(st.onb==='Ek'&&x.v&&doel(q.antwoordSI/x.v))return 'kwadraat';
  }
  if(st.f==='warmte'&&st.onb==='Te'&&x.Tb!=null&&doel(q.antwoordSI-x.Tb))return 'begintemperatuur';
  if(st.f==='warmte'&&st.onb!=='Te'&&x.Te!=null&&(doel(q.antwoordSI*x.Te/(x.Te-x.Tb))||doel(q.antwoordSI*(x.Te-x.Tb)/x.Te)))return 'temperatuurverschil';
  // 5. het overbodige gegeven gebruikt
  const los=q.data.filter(d=>d.los).map(d=>d.w);
  for(const l of los)for(const d of q.data.filter(d=>d.g))if(doel(l*d.w)||doel(l/d.w)||doel(d.w/l))return 'verkeerd-gegeven';
  // 6. verkeerd afgerond of verkeerde eenheid
  if(dichtbij(naarSI(w,eenheid),q.antwoordSI,0.08))return 'afronding';
  return 'rekenfout';
}
export const FOUTTEKST={
  'geen-getal':'Vul een getal in. Gebruik een komma voor decimalen.',
  'geen-eenheid':'Kies de eenheid bij je antwoord.',
  'verkeerde-eenheid':'Deze eenheid past niet bij de grootheid die gevraagd wordt.',
  'andere-eenheid':'Je getal klopt, maar de vraag wil het antwoord in een andere eenheid. Reken nog om.',
  'niet-omgerekend':'Je hebt niet omgerekend. Zet eerst alle gegevens in de goede eenheid, bijvoorbeeld km → m of min → s.',
  'verkeerde-g':'Je gebruikt een andere waarde voor g dan jouw Binas.',
  'tussenuitkomst':'Dit is je tussenuitkomst. Gebruik die nu in de tweede formule.',
  'verkeerde-formule':'Je hebt de formule verkeerd omgeschreven: je deelt of vermenigvuldigt de verkeerde grootheden.',
  'beginsnelheid':'Je bent de beginsnelheid vergeten. Gebruik het verschil: eindsnelheid min beginsnelheid.',
  'procent':'Je hebt een deel uitgerekend, maar nog niet keer 100%. Het rendement vraag je hier in procenten.',
  'wortel':'Je bent de wortel vergeten. Je hebt nu v² uitgerekend: neem daar nog de wortel van.',
  'half':'Je bent de ½ (0,5) in de formule vergeten.',
  'kwadraat':'Je bent het kwadraat vergeten: v staat in de formule als v².',
  'verhouding':'Je hebt de verhouding omgedraaid. Kijk welke grootheden bij elkaar horen: aan dezelfde kant van de hefboom of bij dezelfde spoel.',
  'omgekeerd':'Je hebt 1/b (of 1/f, 1/v) uitgerekend. Neem nog 1 gedeeld door je uitkomst.',
  'begintemperatuur':'Je hebt het temperatuurverschil uitgerekend. Tel de begintemperatuur er nog bij op.',
  'temperatuurverschil':'Gebruik het temperatuurverschil: eindtemperatuur min begintemperatuur, niet één temperatuur.',
  'verkeerd-gegeven':'Je rekent met een gegeven dat je niet nodig hebt.',
  'afronding':'Je zit in de buurt. Controleer je omrekening en je afronding.',
  'rekenfout':'De uitkomst klopt niet. Controleer je invullen en je berekening.',
};

/* ---------- het rekenblad (beeld rechts) ---------- */
// Geeft de vijf regels van het rekenblad. 'tot' = hoeveel stappen al af zijn (0–5).
export function rekenblad(q,tot,metUitkomst=true){
  const bk=niveau(q.nv).binas,last=q.keten.length-1;
  const r0=rollen(q,last);
  const sym=(k,rol)=>kleurSym(k,rol||r0[k]||'geg');
  const geg=q.data.filter(d=>d.g).map(d=>{
    const om=q.omreken.find(o=>q.data[o.i]===d);
    return `${sym(d.g)} = ${gegevenTekst(d).replace('vanuit stilstand','0 m/s')}${om&&tot>=4?` = ${nl(om.w)} ${om.naar}`:''}`;
  });
  // een waarde uit Binas verschijnt pas als de leerling hem in het plan heeft opgezocht (na de formulestap)
  if(tot>=3)binasWaarden(q).forEach(b=>{const om=q.omreken.find(o=>o.binas&&o.naar===rekenE(q,b.voor));geg.push(`<span class="sym geg" title="gegeven">${b.sym}</span> = ${nl(b.w)} ${b.e}${om&&tot>=4?` = ${nl(om.w)} ${om.naar}`:''} <span class="bron">(Binas ${b.tabel})</span>`);});
  const gevr=`${sym(q.gevraagd.g,'gevr')} = ? ${q.gevraagd.vrij?'':q.gevraagd.e}`;
  const form=q.keten.map((s,i)=>kleurFormule(FORMULES[s.f].vorm[bk][s.onb],rollen(q,i),s.f));
  let ber=[];
  if(tot>=4){
    const x=waarden(q);
    invulStappen(q).forEach((st,i)=>{
      ber.push(`${kleurSym(st.onb,i===last?'gevr':'tus')} = ${st.delen.map(d=>d.t==='sym'?nl(d.w):d.s).join('')} = ${nl(st.uit)} ${st.eh}`);
    });
  }
  const ant=`${sym(q.gevraagd.g,'gevr')} = ${nl(q.antwoord)} ${q.gevraagd.e}`;
  return [
    {kop:'Gegeven',regels:tot>=1?geg:[]},
    {kop:'Gevraagd',regels:tot>=2?[gevr]:[]},
    {kop:'Formule',regels:tot>=3?form:[]},
    {kop:'Berekening',regels:tot>=4&&metUitkomst?ber:[]},
    {kop:'Antwoord',regels:tot>=5&&metUitkomst?[ant]:[]},
  ];
}
function invulTekst(s,x,bk){
  const keer=bk==='basis'?' × ':' · ',deel=bk==='basis'?' : ':' / ';
  const n=k=>nl(x[k]);
  const T={
    snelheid:{s:()=>n('v')+keer+n('t'),v:()=>n('s')+deel+n('t'),t:()=>n('s')+deel+n('v')},
    versnelling:{a:()=>`(${n('ve')} − ${n('vb')})${deel}${n('t')}`,t:()=>`(${n('ve')} − ${n('vb')})${deel}${n('a')}`,ve:()=>`${n('vb')} + ${n('a')}${keer}${n('t')}`},
    arbeid:{W:()=>n('F')+keer+n('s'),F:()=>n('W')+deel+n('s'),s:()=>n('W')+deel+n('F')},
    zwaartekracht:{Fz:()=>n('m')+keer+n('g'),m:()=>n('Fz')+deel+n('g')},
  };
  return T[s.f][s.onb]();
}

/* ---------- Vrij proberen: alles zelf invullen ---------- */
// De leerling schrijft zelf de gegevens op als rijen {g, w (tekst of getal), e}.
// Constanten (zoals g) mag je opschrijven, maar het hoeft niet.
const zelfdeWaarde=(w1,e1,w2,e2)=>EENHEDEN[e1]&&EENHEDEN[e2]&&EENHEDEN[e1].dim===EENHEDEN[e2].dim&&dichtbij(naarSI(w1,e1),naarSI(w2,e2),0.005);
export function kijkGegevensNa(q,rijen){
  const nodig=q.data.map((d,i)=>({d,i})).filter(x=>x.d.g);
  const consts=binasWaarden(q).map(b=>({k:b.voor,c:{w:naarSI(b.w,b.e),eenheid:b.e}}));
  const gevonden=new Set(),uit=[];
  rijen.forEach((r,ri)=>{
    const w=typeof r.w==='number'?r.w:leesGetal(r.w);
    if(!r.g&&(r.w===''||r.w==null)){uit.push({ri,soort:'leeg'});return;}
    if(!r.g){uit.push({ri,soort:'geen-grootheid'});return;}
    if(!Number.isFinite(w)){uit.push({ri,soort:'geen-getal'});return;}
    if(!r.e){uit.push({ri,soort:'geen-eenheid'});return;}
    const G=GROOTHEDEN[r.g];
    // een gegeven uit de tekst dat je niet nodig hebt (zelfde getal en eenheid)
    if(q.data.some(d=>d.los&&d.e===r.e&&dichtbij(w,d.w))){uit.push({ri,soort:'niet-nodig'});return;}
    // een constante uit Binas
    const c=consts.find(x=>x.k===r.g&&!nodig.some(n=>n.d.g===r.g));
    if(c){uit.push({ri,soort:EENHEDEN[r.e].dim===EENHEDEN[c.c.eenheid].dim&&dichtbij(naarSI(w,r.e),c.c.w,0.005)?'goed-constante':'verkeerd-getal'});return;}
    if(G&&EENHEDEN[r.e].dim!==G.dim){uit.push({ri,soort:'eenheid-past-niet'});return;}
    const pastG=x=>x.d.g===r.g||(q.keten.length>1&&x.d.g==='s'&&r.g==='h');
    const isStil=x=>x.d.stil&&dichtbij(w,0);
    const metWaarde=nodig.find(x=>!gevonden.has(x.i)&&(isStil(x)||zelfdeWaarde(w,r.e,x.d.w,x.d.e)));
    const metG=nodig.find(x=>!gevonden.has(x.i)&&pastG(x));
    if(metWaarde&&pastG(metWaarde)){gevonden.add(metWaarde.i);uit.push({ri,soort:'goed',i:metWaarde.i});return;}
    if(metWaarde){uit.push({ri,soort:'verkeerde-grootheid',i:metWaarde.i});return;}
    if(q.data.some(d=>d.los&&dichtbij(w,d.w)))uit.push({ri,soort:'niet-nodig'});
    else if(metG)uit.push({ri,soort:'verkeerd-getal',i:metG.i});
    else uit.push({ri,soort:'niet-nodig'});
  });
  const mist=nodig.filter(x=>!gevonden.has(x.i)).map(x=>x.i);
  const goed=!mist.length&&uit.every(x=>x.soort==='goed'||x.soort==='goed-constante'||x.soort==='leeg');
  return {goed,rijen:uit,mist};
}
export function kijkGevraagdZelfNa(q,g,e){
  if(!g)return {goed:false,soort:'geen-grootheid'};
  if(!kijkGevraagdNa(q,g))return {goed:false,soort:'verkeerde-grootheid'};
  if(!e)return {goed:false,soort:'geen-eenheid'};
  const dim=GROOTHEDEN[q.gevraagd.g].dim;
  if(!EENHEDEN[e]||EENHEDEN[e].dim!==dim)return {goed:false,soort:'eenheid-past-niet'};
  if(!q.gevraagd.vrij&&e!==q.gevraagd.e)return {goed:false,soort:'andere-eenheid'};
  return {goed:true};
}
// gekozen = [{f, onb}] in volgorde
export function kijkFormulesNa(q,gekozen){
  const k=q.keten;
  const res=gekozen.map((x,i)=>{
    if(!x.f||!x.onb)return 'leeg';
    const doel=k[i];
    if(doel&&x.f===doel.f&&x.onb===doel.onb)return 'goed';
    if(k.some(s=>s.f===x.f&&s.onb===x.onb))return 'volgorde';
    if(k.some(s=>s.f===x.f))return 'verkeerde-vorm';
    return 'andere-formule';
  });
  const goed=gekozen.length===k.length&&res.every(r=>r==='goed');
  return {goed,res,teWeinig:gekozen.filter(x=>x.f).length<k.length,teVeel:gekozen.length>k.length};
}
// De delen van de berekening: omrekenen, eventueel tussenuitkomst, uitkomst in de SI-eenheid.
export function rekenDelen(q){
  const delen=q.omreken.map((o,i)=>({id:'om'+i,soort:'om',tekst:`${omTekst(q,o)} in ${o.naar}`,goed:o.w,eh:o.naar}));
  const st=invulStappen(q);
  st.slice(0,-1).forEach(x=>delen.push({id:'tus'+x.i,soort:'tus',tekst:`${GROOTHEDEN[x.onb].html} in ${x.eh}`,goed:x.uit,eh:x.eh}));
  const u=st.at(-1);
  delen.push({id:'uit',soort:'uit',tekst:`${GROOTHEDEN[u.onb].html} in ${u.eh}`,goed:u.uit,eh:u.eh});
  return delen;
}
export const VRIJ_FOUT={
  'geen-grootheid':'Kies welke grootheid het is.',
  'geen-getal':'Vul een getal in.',
  'geen-eenheid':'Kies de eenheid.',
  'eenheid-past-niet':'Deze eenheid past niet bij de grootheid.',
  'verkeerde-grootheid':'Dit getal staat wel in de opgave, maar het hoort bij een andere grootheid.',
  'verkeerd-getal':'Deze grootheid heb je nodig, maar het getal of de eenheid klopt niet met de opgave.',
  'niet-nodig':'Dit gegeven heb je niet nodig voor deze vraag.',
  'andere-eenheid':'De vraag wil het antwoord in een andere eenheid. Lees de laatste zin nog eens.',
  'volgorde':'Goede formule, maar de volgorde klopt niet: welke grootheid moet je eerst uitrekenen?',
  'verkeerde-vorm':'Goede formule, maar dan staat de verkeerde grootheid links. Wat moet je uitrekenen?',
  'andere-formule':'Deze formule verbindt niet de grootheden uit de opgave.',
  'leeg':'Kies een formule en wat links staat.',
};

/* ---------- symbolen in formules: kleuren en invullen ---------- */
const TOK={'v<sub>eind</sub>':'ve','v<sub>e</sub>':'ve','v<sub>begin</sub>':'vb','v<sub>b</sub>':'vb','F<sub>z</sub>':'Fz','Δv':'dv','Δt':'t','ρ':'rho',
  'E<sub>k</sub>':'Ek','E<sub>z</sub>':'Ez','E<sub>nuttig</sub>':'Enut','E<sub>totaal</sub>':'Etot','E<sub>af</sub>':'Eaf','E<sub>op</sub>':'Eop','E<sub>in</sub>':'Ein',
  'T<sub>e</sub>':'Te','T<sub>b</sub>':'Tb','ΔT':'dT','η':'eta','T':'Tt',
  'F<sub>res</sub>':'F','F<sub>g</sub>':'Fg','E<sub>ch</sub>':'Ech','r<sub>V</sub>':'rV','r<sub>m</sub>':'rm','p<sub>1</sub>':'p1','p<sub>2</sub>':'p2','V<sub>1</sub>':'V1','V<sub>2</sub>':'V2','R<sub>1</sub>':'R1','R<sub>2</sub>':'R2','R<sub>v</sub>':'Rv','R<sub>tot</sub>':'Rtot','N<sub>lin</sub>':'N','F<sub>1</sub>':'F1','F<sub>2</sub>':'F2','l<sub>1</sub>':'l1','l<sub>2</sub>':'l2','r<sub>1</sub>':'r1','r<sub>2</sub>':'r2',
  'U<sub>p</sub>':'Up','U<sub>s</sub>':'Us','n<sub>p</sub>':'np','n<sub>s</sub>':'ns','N<sub>p</sub>':'Np','N<sub>s</sub>':'Ns','λ':'lam','C':'Cap','α':'alfa','F<sub>mpz</sub>':'Fmpz','E<sub>v</sub>':'Ev',
  'n<sub>1</sub>':'n1','n<sub>2</sub>':'n2','d<sub>1</sub>':'d1','d<sub>2</sub>':'d2','z<sub>1</sub>':'z1','z<sub>2</sub>':'z2',
  'F<sub>w,s,max</sub>':'Fw','F<sub>n</sub>':'Fn','F<sub>w,l</sub>':'Fl','C<sub>w</sub>':'Cw','W<sub>tot</sub>':'Wtot','ΔE<sub>k</sub>':'dEk',
  'Q<sub>af</sub>':'Qaf','Q<sub>op</sub>':'Qop','m<sub>1</sub>':'m1','m<sub>2</sub>':'m2','c<sub>1</sub>':'c1','c<sub>2</sub>':'c2','T<sub>1</sub>':'T1','T<sub>2</sub>':'T2',
  't<sub>½</sub>':'th','N<sub>0</sub>':'N0','A<sub>0</sub>':'A0','w<sub>R</sub>':'wR','E<sub>f</sub>':'Ef','λ<sub>max</sub>':'lmax','k<sub>W</sub>':'kW',
  'F<sub>L</sub>':'FL','F<sub>el</sub>':'Fel','ΔE<sub>el</sub>':'dEel','P<sub>bron</sub>':'Pb','α<sub>n</sub>':'an','σ':'sigma','Φ':'Phi','Δλ':'dlam','ΔE':'dE','ΔV':'V','F<sub>opw</sub>':'Fopw','v<sub>1</sub>':'v1','v<sub>2</sub>':'v2','Q<sub>s</sub>':'Qs','r<sub>s</sub>':'rs'};
const TOK_RE=/v<sub>[12]<\/sub>|[Qr]<sub>s<\/sub>|F<sub>opw<\/sub>|Φ|Δλ|ΔV|ΔE(?!<sub>)|F<sub>(?:L|el)<\/sub>|ΔE<sub>el<\/sub>|P<sub>bron<\/sub>|α<sub>n<\/sub>|σ|t<sub>½<\/sub>|[NA]<sub>0<\/sub>|w<sub>R<\/sub>|E<sub>f<\/sub>|λ<sub>max<\/sub>|k<sub>W<\/sub>|Q<sub>(?:op|af)<\/sub>|[mcT]<sub>[12]<\/sub>|ΔE<sub>k<\/sub>|W<sub>tot<\/sub>|F<sub>(?:w,s,max|w,l|n)<\/sub>|C<sub>w<\/sub>|v<sub>(?:eind|begin|e|b)<\/sub>|F<sub>(?:z|res|1|2|g|mpz)<\/sub>|E<sub>(?:k|z|nuttig|totaal|af|op|in|ch|v)<\/sub>|r<sub>[Vm]<\/sub>|[pV]<sub>[12]<\/sub>|T<sub>(?:e|b)<\/sub>|[lr]<sub>[12]<\/sub>|U<sub>[ps]<\/sub>|[nN]<sub>[ps]<\/sub>|[ndz]<sub>[12]<\/sub>|R<sub>(?:1|2|v|tot)<\/sub>|N<sub>lin<\/sub>|Δv|Δt|ΔT|ρ|η|λ|α|\b[svtaFWmgVpAPEUIRlbhcQfTCMGurdnNDHBq]\b/g;
// Splitst een formule (html) in tekst en symbolen.
export function tokens(html,f){
  const out=[];let last=0,eigen=(f&&FORMULES[f]&&FORMULES[f].tok)||{};
  for(const m of html.matchAll(TOK_RE)){
    if(m.index>last)out.push({t:'txt',s:html.slice(last,m.index)});
    out.push({t:'sym',s:m[0],key:eigen[m[0]]||TOK[m[0]]||m[0]});last=m.index+m[0].length;
  }
  if(last<html.length)out.push({t:'txt',s:html.slice(last)});
  return out;
}
// Rol van elk symbool in schakel i van de keten: gegeven, gevraagd of tussenuitkomst.
export function rollen(q,i){
  const r={};
  q.data.forEach(d=>{if(d.g)r[d.g]='geg';});
  binasWaarden(q).forEach(b=>r[b.voor]='geg');
  if(q.keten.length>1&&q.data.some(d=>d.g==='s'))r.h='geg';
  r.dv='geg';if(q.data.some(d=>d.g==='Te')&&q.data.some(d=>d.g==='Tb'))r.dT='geg';
  const st=q.keten[i];
  q.keten.slice(0,-1).forEach(s=>{r[s.onb]='tus';for(const [d,b] of Object.entries(q.invul||{}))if(b===s.onb)r[d]='tus';});
  if(i===q.keten.length-1)r[st.onb]='gevr';
  return r;
}
const ROLNAAM={geg:'gegeven',gevr:'gevraagd',tus:'tussenuitkomst'};
export function kleurFormule(html,rol,f){
  return tokens(html,f).map(x=>x.t==='txt'?x.s:rol[x.key]?`<span class="sym ${rol[x.key]}" title="${ROLNAAM[rol[x.key]]}">${x.s}</span>`:x.s).join('');
}
export const kleurSym=(k,rol)=>`<span class="sym ${rol}" title="${ROLNAAM[rol]}">${GROOTHEDEN[k]?GROOTHEDEN[k].html:k}</span>`;

// Waarden in de standaardeenheid, ook tussenuitkomsten.
export function waarden(q){
  const x={};q.data.forEach(d=>{if(d.g)x[d.g]=vanSI(naarSI(d.w,d.e),rekenE(q,d.g));});
  binasWaarden(q).forEach(b=>{x[b.voor]=vanSI(naarSI(b.w,b.e),rekenE(q,b.voor));});
  if(x.ve!=null&&x.vb!=null)x.dv=x.ve-x.vb;
  if(x.Te!=null&&x.Tb!=null)x.dT=x.Te-x.Tb;
  return x;
}
// Per formule in de keten: de vorm, links het gevraagde symbool, rechts invulvakken met de goede waarde.
export function invulStappen(q){
  const bk=niveau(q.nv).binas,x=waarden(q);
  return q.keten.map((s,i)=>{
    const html=FORMULES[s.f].vorm[bk][s.onb],is=html.indexOf('=');
    const links=html.slice(0,is),rechts=html.slice(is+1);
    const xx={...x};
    const delen=tokens(rechts,s.f).map(t=>t.t==='sym'?{...t,w:xx[t.key]}:t);
    const uit=FORMULES[s.f].los[s.onb](xx);x[s.onb]=uit;for(const [d,b] of Object.entries(q.invul||{}))if(b===s.onb&&x[d]==null)x[d]=uit;
    return {i,f:s.f,onb:s.onb,links,delen,uit,eh:rekenE(q,s.onb),rol:rollen(q,i)};
  });
}
// Tekst van een waarde die omgerekend moet worden (een gegeven uit de tekst of een waarde uit Binas).
export const omTekst=(q,o)=>o.tekst??gegevenTekst(q.data[o.i]);
// Staan de gegevens al in de goede eenheid? (zo niet: eerst omrekenen)
export const moetOmrekenen=q=>q.omreken.length>0;


/* ---------- Plan: werken vanuit het gevraagde (gegevens aanvullen) ---------- */
// Bekende grootheden: uit de tekst, plus constanten die de leerling zelf al bij Gegeven opschreef.
export function bekendeSymbolen(q,extra=[]){
  const k=new Set(q.data.filter(d=>d.g).map(d=>d.g));
  if(q.keten.length>1&&k.has('s'))k.add('h');
  if(k.has('ve')&&k.has('vb'))k.add('dv');
  if(k.has('Te')&&k.has('Tb'))k.add('dT');
  extra.forEach(x=>k.add(x));
  return k;
}
const rechtsSymbolen=(f,onb,nv)=>{const html=FORMULES[f].vorm[niveau(nv).binas][onb];return [...new Set(tokens(html.slice(html.indexOf('=')+1),f).filter(t=>t.t==='sym').map(t=>t.key))];};
// Maakt de taken van het plan, in de volgorde waarin de leerling ze doet.
// soort: formule (kies formule + wat links staat), onbekend (welke ken je nog niet), bron (waar haal je hem vandaan), binas (tabel + waarde).
export function planTaken(q,extraBekend=[]){
  const nv=q.nv,bekend=bekendeSymbolen(q,extraBekend),taken=[];
  const altijdVragen=vanaf(nv,'havo');
  const zoekBron=sym=>{
    const i=q.keten.findIndex(st=>st.onb===sym||(q.invul||{})[sym]===st.onb);
    if(i>=0)return {bron:'formule',st:q.keten[i]};
    const b=binasWaarden(q).find(b=>b.voor===sym);
    if(b)return {bron:'binas',b};
    return null;
  };
  const voegFormule=(st,doel)=>{
    taken.push({soort:'formule',f:st.f,onb:st.onb,doel});
    const rechts=rechtsSymbolen(st.f,st.onb,nv),onb=rechts.filter(x=>!bekend.has(x));
    if(onb.length||altijdVragen)taken.push({soort:'onbekend',f:st.f,onb:st.onb,rechts,onbekend:onb});
    onb.forEach(sym=>{
      const b=zoekBron(sym);if(!b)return;
      taken.push({soort:'bron',sym,juist:b.bron});
      if(b.bron==='formule')voegFormule(b.st,sym);
      else taken.push({soort:'binas',sym,w:b.b.w,e:b.b.e,tabel:b.b.tabel,tabellen:b.b.tabellen,naam:b.b.naam});
      bekend.add(sym);
    });
  };
  voegFormule(q.keten.at(-1),q.gevraagd.g);
  return taken;
}
export function kijkTaakNa(t,inv,nv){
  if(t.soort==='formule'){
    if(!inv.f||!inv.onb)return {goed:false,soort:'leeg'};
    if(inv.f===t.f&&inv.onb===t.onb)return {goed:true};
    if(inv.f===t.f)return {goed:false,soort:'verkeerde-vorm'};
    return {goed:false,soort:'andere-formule'};
  }
  if(t.soort==='onbekend'){
    const g=new Set(inv.gekozen||[]),juist=new Set(t.onbekend);
    const teVeel=[...g].filter(x=>!juist.has(x)),teWeinig=t.onbekend.filter(x=>!g.has(x));
    return {goed:!teVeel.length&&!teWeinig.length,teVeel,teWeinig};
  }
  if(t.soort==='bron'){
    if(!inv.bron)return {goed:false,soort:'leeg'};
    return {goed:inv.bron===t.juist,soort:inv.bron===t.juist?'':'bron-'+inv.bron};
  }
  if(t.soort==='binas'){
    const w=leesGetal(inv.w);
    const tabelGoed=t.tabellen.includes(inv.tabel);
    const waardeGoed=Number.isFinite(w)&&inv.e&&EENHEDEN[inv.e]&&EENHEDEN[inv.e].dim===EENHEDEN[t.e].dim&&dichtbij(naarSI(w,inv.e),naarSI(t.w,t.e),0.005);
    return {goed:tabelGoed&&waardeGoed,tabelGoed,waardeGoed};
  }
  return {goed:false};
}
