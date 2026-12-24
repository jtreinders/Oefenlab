import {range as R, choice as C, metric as M, bank} from '../machines/gegevens.js';
import {pipe, flow, label, chart, blue, cyan, orange, repeat, text} from '../machines/beeld.js';

// Afgeronde verzadigingswaarden voor water uit IAPWS-IF97, h in kJ/kg.
const steam = {
  '0,1 bar': [45.81,191.81,2584.63],
  '0,5 bar': [81.32,340.48,2645.22],
  '1 bar': [99.61,417.44,2674.95],
  '2 bar': [120.21,504.68,2706.24],
  '5 bar': [151.84,640.19,2748.11]
};
export function phaseChange(p) {
  const [ts, hf, hg] = steam[p.druk];
  const boiling = p.proces === 'Verdamper';
  const sensibleIn = boiling ? p.marge * 4.18 : p.marge * 2;
  const hIn = boiling ? hf - sensibleIn : hg + sensibleIn;
  const heat = (boiling ? 1 : -1) * p.warmte;
  const at = x => {
    const h = hIn + heat * x;
    const t = h < hf ? ts + (h - hf) / 4.18 : h > hg ? ts + (h - hg) / 2 : ts;
    const quality = Math.min(1, Math.max(0, (h - hf) / (hg - hf)));
    return {h, t, quality, phase: h < hf ? 'Onderkoelde vloeistof' : h > hg ? 'Oververhitte damp' : 'Op de verzadigingslijn'};
  };
  const last = at(1);
  const latent = (last.quality - at(0).quality) * (hg - hf);
  return {ts, hf, hg, boiling, heat, last, at, latent, sensible:heat-latent};
}

function draw(p, r, t, v) {
  const probe = p.meet / 100;
  const sample = f => Array.from({length:61},(_,i)=>f(i/60));
  if (v.overlay === 'Temperatuur en positie') {
    // De temperatuur kan bij sterke koeling onder nul worden voorspeld. In de
    // leerlingproef is de onttrekking begrensd tot ≥ 5 °C (zie modelinvoer).
    return chart('Positie langs werkstofleiding (%)', 'Temperatuur (°C)', [
      {name:'Watertemperatuur', color:blue, points:sample(x=>[100*x,r.at(x).t])},
      {name:'Verzadiging', color:orange, points:[[0,r.ts],[100,r.ts]]}
    ], [p.meet,r.at(probe).t]);
  }
  const route = 'M55 170 H585';
  const jacket = 'M84 83 H141 Q168 83 180 110 H460 Q486 110 496 83 H553';
  const lower = 'M84 257 H141 Q168 257 180 230 H460 Q486 230 496 257 H553';
  const palette = r.boiling ? '#f3bb93' : '#9ed3e4';
  const heatColor = r.boiling ? orange : cyan;
  return `${pipe(jacket, 22, palette)}${pipe(lower, 22, palette)}
    ${pipe(route, 52, '#d4edf5')}
    ${repeat(48, i => {
      const state = r.at((i+.5)/48);
      return `<rect x="${55+i*530/48}" y="${181+state.quality*12}" width="${530/48+.1}" height="${15-state.quality*12}" fill="${blue}" opacity="${.56*(1-state.quality)}"/>`;
    })}
    ${v.flow ? repeat(20, i => {
      const x = (t / 8 + i / 20) % 1;
      const state = r.at(x);
      const px = 55+x*530;
      const y = 151+(i*17)%37;
      return state.quality > (i%5)/6 ? `<circle class="dampbel" cx="${px}" cy="${y}" r="${2+5*state.quality}" fill="#f3fbff" stroke="${blue}"/>`
        : `<circle cx="${px}" cy="${y}" r="2" fill="${blue}"/>`;
    }) : ''}
    ${r.heat && v.flow ? flow(jacket,t,heatColor,2)+flow(lower,t,heatColor,2) : ''}
    ${r.heat ? repeat(6, i=>{
      const x=210+44*i;
      return `<path d="M${x} ${r.boiling?125:139} v${r.boiling?14:-14} M${x} ${r.boiling?216:202} v${r.boiling?-14:14}" stroke="${heatColor}" stroke-width="2" marker-end="url(#pijl)"/>`;
    }) : ''}
    <path d="M${55+probe*530} 197 V217" stroke="${orange}" stroke-width="3"/>
    ${label('Water in', 58, 140, 62, 169)}
    ${label('Werkstof uit', 587, 140, 578, 169, 'end')}
    ${label(r.boiling ? 'Verwarmingsmedium' : 'Koelmedium', 315, 57, 275, 109, 'middle')}
    ${text('Blauw: werkstof · korte pijlen over wand: warmte',320,304)}
    ${text(r.at(probe).phase + ' · meetpunt ' + p.meet + '%',320,333)}`;
}

export const phaseExchanger = {
  id:'fasewisselaar', title:'Verdampen en condenseren in een wisselaar',
  summary:'Volg water en stoom bij één constante druk. Vergelijk voelbare warmte, latente warmte en dampkwaliteit.',
  inputs:[C('proces','Wisselaar',['Verdamper','Condensor']),C('druk','Absolute druk',Object.keys(steam),'1 bar'),
    R('marge','Temperatuurafstand van verzadiging aan inlaat','K',20,0,35),
    R('warmte','Opgenomen of afgevoerde warmte','kJ/kg',1450,0,2450,10),R('meet','Positie meetpunt','%',75,0,100,5)],
  overlays:['Doorsnede','Temperatuur en positie'],
  steps:[
    ['Voelbare warmte','Vloeistof warmt eerst op tot de verzadigingstemperatuur. Hoe hoog deze temperatuur ligt, hangt af van de absolute druk. Bij een condensor koelt oververhitte damp eerst af.', .3],
    ['Latente warmte','Bij vaste druk en een mengsel van zuiver water en stoom verandert het dampmassaaandeel terwijl de temperatuur gelijk blijft. Dampkwaliteit x = (h − hf)/(hg − hf) in het tweefasengebied.', .8, 'Temperatuur en positie'],
    ['Twee gescheiden media','In de binnenbuis loopt de werkstof. Via de wand neemt zij energie op of staat zij die af aan de buitenmantel. De temperatuur van het mantelmedium is niet berekend. De beelden tonen lokale fases, zonder snelheidssprong of dampvolume op schaal.', 1.4]
  ],
  model: (p) => {
    // Houd het onderwijsmodel boven 5 °C, onder de gevormde ijsgrens.
    const [ts,hf,hg] = steam[p.druk];
    const maxCooling = hg + p.marge*2 - hf + 4.18*(ts-5);
    return phaseChange({...p, warmte:p.proces==='Condensor' ? Math.min(p.warmte,maxCooling) : p.warmte});
  },
  speed:()=>1,
  metrics:(r,p)=>{
    const point=r.at(p.meet/100);
    return [M('Verzadigingstemperatuur',r.ts,'°C',2),M('Temperatuur bij meetpunt',point.t,'°C',2),
      M('Enthalpie bij meetpunt',point.h,'kJ/kg',2),M('Dampmassafractie bij meetpunt',100*point.quality,'%',1),
      M('Toestand bij meetpunt',point.phase),M('Voelbare warmte',r.sensible,'kJ/kg',2),M('Latente warmte',r.latent,'kJ/kg',2),
      M('Werkelijke netto warmte',r.heat,'kJ/kg',2),M('Uitlaattemperatuur',r.last.t,'°C',2)];
  },
  draw,
  questions:bank(`Wat verandert bij koken op vaste druk?|Het aandeel damp neemt toe|De temperatuur stijgt tijdens de hele faseovergang|De stof water verdwijnt|De warmte zorgt voor omzetting van vloeistof in damp.
Wanneer is de dampkwaliteit één in het verzadigingsgebied?|Bij uitsluitend verzadigde damp|Bij verzadigde vloeistof|Bij gelijke volumes vloeistof en damp|Dampkwaliteit is een massafractie.
Waar blijft het koelmedium in een condensor?|In een eigen kanaal|Het mengt met stoom|Het verandert zelf altijd in stoom|Energie gaat door de wand, beide media blijven gescheiden.
Wat doet een hogere verzadigingsdruk met de kooktemperatuur van water?|Die stijgt|Die daalt|Die blijft exact 100 °C|Bekijk de verzadigingstemperatuur bij de verschillende drukken.
Wat is het teken van warmte naar de werkstof in een condensor?|Negatief|Positief|Altijd nul|De werkstof draagt energie over aan het koelmedium.
Wat betekent het vlakke deel in het temperatuurprofiel?|Er verandert dampkwaliteit bij constante verzadigingstemperatuur|De warmteoverdracht is nul|De waterdamp en het koelmedium mengen|Warmteoverdracht kan doorgaan als de werkstof op één temperatuur blijft.
Hoe bepaal je de kwaliteit in het tweefasengebied?|x = (h − hf)/(hg − hf)|x = hg/h|x = T/T verzadigd|De enthalpie van het mengsel ligt tussen verzadigde vloeistof en verzadigde damp.
Waarom beslaat een kleine dampmassafractie vaak een groot volume?|Verzadigde damp heeft veel lagere dichtheid dan vloeistof|Dampkwaliteit geeft per definitie het volumedeel|Verzadigde damp en vloeistof hebben dezelfde dichtheid|Een kleine dampmassa kan een groot volume innemen.`)[0]
};
