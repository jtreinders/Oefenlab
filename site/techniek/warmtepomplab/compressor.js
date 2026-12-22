// Schematisch voorbeeld van een door een motor aangedreven zuigercompressor.
// De cyclus is kwalitatief; de grenshoeken, stippen en klepstanden zijn didactisch, niet een R290-rekenmodel.
export const COMPRESSOR_FASEN=[
  {
    "id": "expansie",
    "naam": "1. Restdamp zet uit",
    "start": 0,
    "eind": 0.15,
    "voorbeeld": 0.09,
    "zuig": false,
    "pers": false,
    "tekst": "Na het uitpersen blijft een klein beetje damp boven de zuiger achter. De zuiger gaat omlaag. De restdamp zet uit; druk en temperatuur dalen tot de zuigklep kan openen."
  },
  {
    "id": "aanzuigen",
    "naam": "2. Aanzuigen",
    "start": 0.15,
    "eind": 0.5,
    "voorbeeld": 0.36,
    "zuig": true,
    "pers": false,
    "tekst": "De zuiger gaat omlaag. De druk in de cilinder is laag genoeg om de zuigklep te openen. Koude koudemiddeldamp stroomt vanuit de verdamper naar binnen."
  },
  {
    "id": "compressie",
    "naam": "3. Samendrukken",
    "start": 0.5,
    "eind": 0.83,
    "voorbeeld": 0.81,
    "zuig": false,
    "pers": false,
    "tekst": "De zuiger gaat omhoog en beide kleppen zijn gesloten. Hetzelfde gas zit in minder ruimte. De motor levert arbeid; de dampdeeltjes komen dichter bij elkaar en bewegen gemiddeld sneller. Druk en temperatuur stijgen."
  },
  {
    "id": "uitpersen",
    "naam": "4. Uitpersen",
    "start": 0.83,
    "eind": 1,
    "voorbeeld": 0.9,
    "zuig": false,
    "pers": true,
    "tekst": "Wanneer de druk in de cilinder groter wordt dan die in de persleiding, opent de persklep. De zuiger duwt hete damp naar de condensor. Bij het bovenste punt sluit de klep weer."
  }
];

export function compressorState(cyclus){
  const u=((Number.isFinite(cyclus)?cyclus:0)%1+1)%1;
  const fase=COMPRESSOR_FASEN.find(p=>u>=p.start&&u<p.eind)||COMPRESSOR_FASEN[0];
  const f=(u-fase.start)/(fase.eind-fase.start);
  const a=2*Math.PI*u,krukX=230+44*Math.sin(a),krukY=314-44*Math.cos(a);
  const zuigerPenY=krukY-Math.sqrt(118**2-(krukX-230)**2),zuigerY=zuigerPenY-18;
  const aantal=fase.id==='expansie'?4:fase.id==='aanzuigen'?Math.round(4+20*f):fase.id==='compressie'?24:Math.round(24-20*f);
  const hitte=fase.id==='expansie'?1-f:fase.id==='aanzuigen'?0:fase.id==='compressie'?f:1;
  const druk=fase.id==='expansie'?'daalt':fase.id==='aanzuigen'?'laag':fase.id==='compressie'?'stijgt':'hoog';
  const temperatuur=fase.id==='expansie'?'daalt':fase.id==='aanzuigen'?'laag':fase.id==='compressie'?'stijgt':'hoog';
  return {u,f,fase,krukX,krukY,zuigerPenY,zuigerY,aantal,hitte,druk,temperatuur};
}

export function dampDeeltjes(state,tijd=0){
  const {aantal,hitte,zuigerY}=state;
  // De stippen zijn even groot; dit is een getekende steekproef van gas, geen molecuulsimulatie.
  const heen=x=>{const t=((x%2)+2)%2;return t<1?t:2-t;};
  return Array.from({length:aantal},(_,i)=>{
    const snelheid=.22+.40*hitte;
    const f=heen(i*.6180339887+tijd*snelheid*(i%2?1:-1));
    const g=heen(i*.41421356+tijd*snelheid*(i%3?-.63:1));
    return {x:142+176*f,y:98+Math.max(1,zuigerY-108)*g,r:3.25};
  });
}

export function compressorImage(cyclus,tijd=0){
  const s=compressorState(cyclus), {fase,zuigerY:y,krukX:kx,krukY:ky,zuigerPenY:py}=s;
  const r=Math.round(36+173*s.hitte),g=Math.round(110-48*s.hitte),b=Math.round(172-118*s.hitte);
  const kleur=`rgb(${r},${g},${b})`;
  const n=x=>Math.round(x*100)/100;
  const tekst=(x,y,t,opts='')=>`<text x="${x}" y="${y}" ${opts}>${t}</text>`;
  const route=(d,k)=>`<path d="${d}" fill="none" stroke="#273d4c" stroke-width="32" stroke-linecap="butt" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${k}" stroke-width="25" stroke-linecap="butt" stroke-linejoin="round"/>`;
  // Beide buizen eindigen in de zichtbare openingen in de klepplaat (y=90).
  const pijlen=`${fase.zuig?'<path data-stroom="zuig" d="M37 55 H190 V79 L200 91 V116" fill="none" stroke="#1b669d" stroke-width="3.5" stroke-dasharray="7 5" marker-end="url(#cp-koud-pijl)"/>':''}
  ${fase.pers?`<path data-stroom="pers" d="M276 ${n(Math.min(y-8,120))} V84 L270 75 V55 H424" fill="none" stroke="#ac3726" stroke-width="3.5" stroke-dasharray="7 5" marker-end="url(#cp-heet-pijl)"/>`:''}`;
  const beweging=fase.id==='aanzuigen'||fase.id==='expansie'?'omlaag':'omhoog';
  return `<defs>
    <linearGradient id="cp-staal" x1="0" x2="1"><stop stop-color="#7e919d"/><stop offset=".25" stop-color="#e2ebef"/><stop offset=".66" stop-color="#b2c2cb"/><stop offset="1" stop-color="#788e9d"/></linearGradient>
    <linearGradient id="cp-zuiger" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#e7edf1"/><stop offset=".45" stop-color="#a8bac4"/><stop offset="1" stop-color="#718591"/></linearGradient>
    <pattern id="cp-arcering" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#c6d3db"/><path d="M-1 1L1-1M0 7L7 0M6 8L8 6" stroke="#718491" stroke-width=".8"/></pattern>
    <marker id="cp-koud-pijl" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#1b669d"/></marker>
    <marker id="cp-heet-pijl" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#ac3726"/></marker>
    <marker id="cp-mech-pijl" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#4a5967"/></marker>
  </defs>
  <rect x="1" y="1" width="458" height="395" rx="8" fill="#f3f6f8" stroke="#bfd0dc"/>
  <g font-family="'Atkinson Hyperlegible',Arial,sans-serif" font-size="15" fill="#1a3549">
    ${tekst(15,18,'S · zuigzijde','font-weight="700" fill="#1e5c92"')}${tekst(15,35,'koude damp · lage druk','font-size="13" fill="#1e5c92"')}
    ${tekst(445,18,'D · perszijde','font-weight="700" text-anchor="end" fill="#a63726"')}${tekst(445,35,'hete damp · hoge druk','font-size="13" text-anchor="end" fill="#a63726"')}
    <rect x="116" y="240" width="228" height="128" rx="27" fill="url(#cp-staal)" stroke="#273d4c" stroke-width="3"/>
    <rect x="127" y="251" width="206" height="105" rx="19" fill="#e1e9ee" stroke="#485d6d" stroke-width="1.5"/>
    <rect x="120" y="83" width="220" height="171" rx="4" fill="url(#cp-arcering)" stroke="#273d4c" stroke-width="2.5"/>
    <rect x="134" y="90" width="192" height="164" fill="#e7edf1" stroke="#273d4c" stroke-width="1"/>
    <rect x="134" y="90" width="192" height="${n(y-90)}" fill="${kleur}" fill-opacity=".12"/>
    ${route('M22 55 H190 V90','#d4e8f7')}${route('M270 90 V55 H438','#f7ded8')}
    <path d="M120 90 H174 M206 90 H254 M286 90 H340" stroke="#273d4c" stroke-width="9"/>
    ${[126,334].flatMap(x=>[100,244].map(y0=>`<circle cx="${x}" cy="${y0}" r="4" fill="#526776" stroke="#f1f5f8" stroke-width="1.2"/>`)).join('')}
    <circle cx="230" cy="314" r="52" fill="#a7bac5" stroke="#273d4c" stroke-width="2.5"/>
    <circle cx="230" cy="314" r="37" fill="#e4ecf1" stroke="#627787" stroke-width="1.5"/>
    <path d="M230 314 L${n(kx)} ${n(ky)}" stroke="#465b6b" stroke-width="15" stroke-linecap="round"/>
    <path d="M${n(kx)} ${n(ky)} L230 ${n(py)}" stroke="#273d4c" stroke-width="15" stroke-linecap="round"/>
    <path d="M${n(kx)} ${n(ky)} L230 ${n(py)}" stroke="#d3e1e7" stroke-width="10" stroke-linecap="round"/>
    <circle cx="230" cy="314" r="9" fill="#546d7c" stroke="#253b4a" stroke-width="2"/>
    <circle cx="${n(kx)}" cy="${n(ky)}" r="6" fill="#6d8491" stroke="#253b4a" stroke-width="2"/>
    <rect x="136" y="${n(y)}" width="188" height="35" rx="4" fill="url(#cp-zuiger)" stroke="#263b4d" stroke-width="2.2"/>
    <path d="M138 ${n(y+7)} H322 M138 ${n(y+13)} H322" stroke="#485a68" stroke-width="2.2"/>
    <circle cx="230" cy="${n(py)}" r="6.5" fill="#d2e0e9" stroke="#263b4d" stroke-width="2"/>
    ${dampDeeltjes(s,tijd).map(p=>`<circle data-gas="1" cx="${n(p.x)}" cy="${n(p.y)}" r="${p.r}" fill="#f9fcff" stroke="${kleur}" stroke-width="1.4"/>`).join('')}
    ${pijlen}
    <path data-klep="zuig" data-open="${fase.zuig}" d="${fase.zuig?'M174 90 L188 109':'M174 90 H206'}" stroke="#2b5676" stroke-width="5.5" stroke-linecap="round"/>
    <path data-klep="pers" data-open="${fase.pers}" d="${fase.pers?'M254 90 L268 71':'M254 90 H286'}" stroke="#a34834" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="174" cy="90" r="3.7" fill="#263b4d"/><circle cx="254" cy="90" r="3.7" fill="#263b4d"/>
    <path d="M104 108 H150 L174 90" fill="none" stroke="#52758a"/>
    ${tekst(107,105,'Zuigklep','text-anchor="end" font-weight="700"')}${tekst(107,123,fase.zuig?'open':'dicht','text-anchor="end" font-size="14"')}
    <path d="M350 108 H307 L254 90" fill="none" stroke="#975c4e"/>
    ${tekst(350,105,'Persklep','font-weight="700"')}${tekst(350,123,fase.pers?'open':'dicht','font-size="14"')}
    <path d="M112 ${n(y+18)} H136" stroke="#4a5967"/>${tekst(105,n(y+23),'Zuiger','text-anchor="end" font-weight="700"')}
    <path d="M347 ${n(y+40)} v${beweging==='omlaag'?24:-24}" stroke="#4a5967" stroke-width="2.5" marker-end="url(#cp-mech-pijl)"/>
    ${tekst(356,n(y+40),beweging,'font-size="13"')}
    ${tekst(15,279,'Drijfstang','font-weight="700"') }<path d="M95 275 H169 L${n((230+kx)/2)} ${n((py+ky)/2)}" fill="none" stroke="#556f82"/>
    ${tekst(348,314,'Krukas','font-weight="700"')}<path d="M344 310 H283 L240 314" fill="none" stroke="#556f82"/>
    <path d="M288 328 A62 62 0 0 1 173 330" fill="none" stroke="#4a5967" stroke-width="2.5" marker-end="url(#cp-mech-pijl)"/>
    ${tekst(230,389,'Motor drijft krukas aan · zelfde draairichting','text-anchor="middle" font-size="14" font-weight="700"')}
  </g>`;
}
