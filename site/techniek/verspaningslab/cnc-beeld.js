import {simuleerCnc, cncAfname, voorbeeld} from './cnc.js';
import {bed, c, r, pad, lijn, repeat, werkvloer, metLabels} from '../productietechniek/beeld.js';

const project = ({X,Y,Z}) => [151+X*3.35+Y*.77,250-Y*1.72-Z*3];
const positie = (punten, seconden) => {
  let laag=0, hoog=punten.length-1;
  while (laag<hoog) {
    const midden=Math.ceil((laag+hoog)/2);
    if (punten[midden].tijd<=seconden) laag=midden;
    else hoog=midden-1;
  }
  return laag;
};

const afnames = new WeakMap();
const gefreesdeCellen = resultaat => {
  if (!afnames.has(resultaat)) afnames.set(resultaat,cncAfname(resultaat.punten));
  return afnames.get(resultaat);
};

export function cncBeeld(resultaat, tijd) {
  const {punten} = resultaat;
  const index = positie(punten,tijd*5);
  const huidig = punten[index];
  const [x,y] = project(huidig);
  const groepen = [];
  let vorige;
  const cellen = new Map();
  for(const snede of gefreesdeCellen(resultaat)) {
    if(snede.index>index)break;
    cellen.set(snede.x+snede.y*100,snede);
  }
  for (let i=0;i<punten.length;i++) {
    const p=punten[i];
    const snijdt=p.Z<0 && !p.ijlgang && i<=index;
    const categorie=i<=index?(snijdt?'snijdt':'geweest'):'plan';
    if (categorie!==vorige) {
      groepen.push({categorie, pad: 'M'+project(punten[Math.max(0,i-1)]).join(' ')});
      vorige=categorie;
    }
    const [px,py]=project(snijdt?{...p,Z:0}:p);
    groepen.at(-1).pad+=` L${px.toFixed(1)} ${py.toFixed(1)}`;
  }
  return werkvloer()+bed(96,269,455)+r(96,70,23,200,'url(#frame)')+r(524,70,26,200,'url(#frame)')+
    r(97,64,453,42,'url(#matrijs)')+lijn('M107 80H543','#c1d5e0',3)+
    pad('M151 250h335l54-120H205Z','url(#stuk)')+pad('M151 250h335v17H151Z','url(#matrijs)')+
    repeat(8,i=>lijn(`M${151+i*43} 250l54 -120`,'#9cc8cb',1))+
    lijn('M151 250h68 M151 250l28 -62 M151 250v-45','#355c70',2)+
    [...cellen.values()].map(({x,y,diepte})=>{
      const [a,b]=project({X:x,Y:y,Z:0});
      return pad(`M${a} ${b}h6.7l1.54 -3.44h-6.7Z`,`hsl(190 48% ${86-diepte*8}%)`,'none');
    }).join('')+
    groepen.map(({categorie,pad:d})=>categorie==='snijdt'?'':categorie==='geweest'?lijn(d,'#124e76',2):
      `<path d="${d}" fill="none" stroke="#546577" stroke-dasharray="4 5" stroke-width="1.5"/>`).join('')+
    r(x-17,96,34,39,'url(#staal)')+r(x-6,130,12,Math.max(4,y-130),'url(#staal)')+c(x,y,4,'#ba6d43')+
    metLabels([['X',234,271,216,250],['Y',179,190,179,196],['Z',128,204,151,205],
      ['Portaal',58,48,111,85],['Spindel',425,47,x,106],['Virtueel werkstuk',571,302,446,258,'end']]);
}

export function cncEditor(panel, wijzig) {
  panel.innerHTML=`<h2>CNC-programma</h2>
    <p>Voer een virtueel programma in. G90 en G91 kiezen absolute en relatieve maten. Gebruik G00 voor ijlgang, G01 voor een lijn en G02/G03 voor een XY-boog met I en J. De virtuele frees tekent de verwijderde cellen in het werkstuk.</p>
    <label for="cnc-programma">Programma in mm en mm/min</label>
    <textarea id="cnc-programma" rows="10" maxlength="10000" spellcheck="false"></textarea>
    <div class="machine-row"><button class="btn" type="button">Simuleer</button></div>
    <p role="status"></p><p class="cnc-positie"></p>
    <p class="small">Virtuele simulatie. Werkgebied X 0–100, Y 0–70, Z −5–15. Het materiaaloppervlak ligt op Z = 0.</p>`;
  const invoer=panel.querySelector('textarea');
  const status=panel.querySelector('[role=status]');
  const uitlezing=panel.querySelector('.cnc-positie');
  let resultaat, start, laatsteTijd=0;
  function voerUit() {
    resultaat=simuleerCnc(invoer.value);
    status.textContent=resultaat.fout || 'Programma geldig. Bekijk de baan en materiaalafname.';
    start=laatsteTijd;
    wijzig();
  }
  panel.querySelector('button').onclick=voerUit;
  invoer.value=voorbeeld;
  resultaat=simuleerCnc(voorbeeld);
  start=0;
  return {
    draw(tijd) {
      laatsteTijd=tijd;
      const t=Math.max(0,tijd-start);
      const index=positie(resultaat.punten,t*5);
      const p=resultaat.punten[index];
      const volume=gefreesdeCellen(resultaat).reduce((som,snede)=>som+(snede.index<=index?snede.afname:0),0);
      const tekst=`X ${p.X.toFixed(1)} · Y ${p.Y.toFixed(1)} · Z ${p.Z.toFixed(1)} mm · ${p.tijd.toFixed(1)} s · ${volume.toFixed(0)} mm³ afgenomen`;
      if (uitlezing.textContent!==tekst) uitlezing.textContent=tekst;
      return cncBeeld(resultaat,t);
    },
    reset() { laatsteTijd=0; voerUit(); }
  };
}
