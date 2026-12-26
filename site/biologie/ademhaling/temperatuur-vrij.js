import { streef, warmtebalans, temperatuurStap } from './temperatuur-model.js';
import { detailBeeld } from './temperatuur-detail.js';

export const situaties = {
  koud: { naam:'Kou', kort:'5 °C · stilzitten', omgeving:5, inspanning:0, focus:'kippenvel' },
  normaal: { naam:'Neutraal', kort:'23 °C · stilzitten', omgeving:23, inspanning:0, focus:'huidvaten' },
  warm: { naam:'Warmte', kort:'35 °C · stilzitten', omgeving:35, inspanning:0, focus:'zweten' },
  sporten: { naam:'Sporten', kort:'20 °C · inspanning', omgeving:20, inspanning:300, focus:'zweten' },
};

export const focussen = {
  zweten:'Zweten en verdampen',
  kippenvel:'Haren en kippenvel',
  rillen:'Spieren en rillen',
  huidvaten:'Doorbloeding van de huid',
};

const kern = s => s.reeks.at(-1);
const richting = opslag => opslag > 5 ? 'De kern warmt op.' : opslag < -5 ? 'De kern koelt af.' : 'De kern blijft bijna gelijk.';
const graad = t => t.toLocaleString('nl-NL',{ minimumFractionDigits:2, maximumFractionDigits:2 }) + ' °C';
const getal = n => new Intl.NumberFormat('nl-NL',{ maximumFractionDigits:0 }).format(n);
const actiefWarm = b => b.warm > .02;
const actiefKoud = b => b.koud > .02;
export const meetStop = s => s.reeks.length > 60 || kern(s) <= 34 || kern(s) >= 40;

const foto = {
  zweten:['zweetdruppels.webp','Zichtbare zweetdruppels op de huid','Deze echte foto toont vloeibaar zweet. Waterdamp is niet zichtbaar.','Minghong','https://commons.wikimedia.org/wiki/File:TranspirationPerspirationCommonsFL.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',720,526],
  kippenvel:['kippenvel.webp','Onderarm met bultjes en opstaande haartjes','Kijk naar het reliëf rond de haartjes. Bij mensen houdt kippenvel nauwelijks warmte vast.','Ildar Sagdejev (Specious), contrast: Slashme','https://commons.wikimedia.org/wiki/File:2003-09-17_Goose_bumps.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/',720,658],
  huidvaten:['thermografie-hand.webp','Hand in zichtbaar licht en thermisch infrarood','De kleuren tonen temperatuur aan het oppervlak van de hand, niet direct de bloedstroom of de kerntemperatuur.','Amfeli','https://commons.wikimedia.org/wiki/File:Mano_en_el_espectro_visible_y_en_el_infrarrojo_t%C3%A9rmico.jpg','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/',960,410],
};

function fotoBij(focus) {
  if (!foto[focus]) return '';
  const [bestand, alt, tekst, auteur, bron, licentie, licentieUrl, breedte, hoogte] = foto[focus];
  return `<figure class="thermo-foto">
    <img alt="${alt}" src="temperatuurregeling-beeld/${bestand}" width="${breedte}" height="${hoogte}" loading="lazy" decoding="async">
    <figcaption><strong>Echt beeld · </strong>${tekst}<small><a href="${bron}">${auteur}</a> · <a href="${licentieUrl}">${licentie}</a> · verkleind, WebP</small></figcaption>
  </figure>`;
}

function uitlegReactie(b,s,focus) {
  const warm=actiefWarm(b), koud=actiefKoud(b);
  if (focus==='zweten') return {
    status:warm?'De zweetklier maakt extra zweet':'Geen duidelijke extra zweetreactie',
    uitleg:warm?'Vloeibaar zweet komt door de porie op de huid. Alleen het deel dat verdampt, voert daarbij warmte af.':'De zweetklier en porie zijn in beeld. De extra reactie verschijnt als de kern voldoende is opgewarmd.',
    les:'In vochtige lucht blijft meer zweet vloeibaar. De pijlen stellen verdamping voor, geen zichtbare stoom.',
    verdieping:`Warmteafvoer door verdamping: ${getal(b.verdamping)} W (inclusief achtergrondverdamping).`
  };
  if (focus==='kippenvel') return {
    status:koud?'Haarspiertjes trekken samen':'Haren liggen schuiner',
    uitleg:koud?'Het haarspiertje wordt korter en dikker en trekt aan de haarzak. Het haartje kantelt omhoog en de huid bolt op. De beweging wordt vertraagd herhaald.':'Bij afkoeling trekken kleine spiertjes aan de haarzakjes. Kijk waar de huid rond zo’n haarzak omhoog komt.',
    les:'Bij dieren met een vacht helpt dit een laag stilstaande lucht vast te houden. Bij mensen helpt kippenvel nauwelijks tegen afkoeling.'
  };
  if (focus==='rillen') return {
    status:koud?'Spieren rillen':'Geen duidelijk geril',
    uitleg:koud?'Spieren trekken snel en onwillekeurig samen en ontspannen weer. Bij die activiteit komt extra warmte vrij.':'Je spieren maken ook in rust wat warmte. Bij afkoeling kunnen snelle, onwillekeurige samentrekkingen extra warmte maken.',
    les:'Rillen helpt afkoeling af te remmen. Het maakt de omgeving niet warmer.',
    verdieping:`Extra warmteproductie door rillen: ${getal(b.rillen)} W.`
  };
  return {
    status:warm?'De huidvaten worden wijder':koud?'De huidvaten worden smaller':'Huidvaten bij neutrale aansturing',
    uitleg:warm?'Wijdere huidvaten laten meer warm bloed naar de huid stromen.':koud?'Smallere huidvaten laten minder warm bloed naar de huid stromen.':'De regelkring kan de aanvoer van warm bloed naar de huid vergroten of verkleinen.',
    les:b.droog < 0?'In dit model is de omgeving warmer dan de kern: de droge warmtestroom loopt naar het lichaam.':'De huid kan droge warmte afgeven als zij warmer is dan de omgeving. Het model berekent geen aparte huidtemperatuur.',
    verdieping:`Droge warmtestroom: ${getal(Math.abs(b.droog))} W ${b.droog<0?'naar het lichaam':'naar buiten'}.`
  };
}

function regelkring(b,s) {
  const reactie=actiefWarm(b) ? 'Meer zweten en meer huiddoorbloeding.' : actiefKoud(b)
    ? 'Minder huiddoorbloeding, rillen en kippenvel.' : 'Nog geen duidelijke actieve reactie.';
  return `<ol class="thermo-keten" aria-label="De drie stappen van de temperatuurregeling">
    <li><strong>1 · Meten</strong><span>De kern is ${graad(kern(s))}. Receptoren in lichaam en huid nemen temperatuur waar.</span></li>
    <li><strong>2 · Regelen</strong><span>De hypothalamus stuurt via zenuwen reacties aan. Het model gebruikt alleen de kerntemperatuur en 37 °C als referentie.</span></li>
    <li><strong>3 · Reageren</strong><span>${reactie} De reactie remt de verandering, maar herstelt 37 °C niet altijd.</span></li>
  </ol>`;
}

let laatstePlaat;
const smal = () => globalThis.matchMedia?.('(max-width: 600px)').matches ?? false;

export function herschaalDetail() {
  const plaat = globalThis.document?.querySelector('#proef-stadium .thermo-scene > svg');
  if (plaat && laatstePlaat) plaat.outerHTML = detailBeeld(...laatstePlaat,smal());
}

export function vrijStadium(b,s) {
  const focus=Object.hasOwn(focussen,s.focus)?s.focus:'huidvaten';
  const info=uitlegReactie(b,s,focus), min=s.reeks.length-1, T=kern(s);
  const scene=s.vergelijk && min>0 ? warmtebalans(s.reeks[0],s) : b;
  const scèneNaam = s.vergelijk && min>0 ? 'Startbeeld · minuut 0' : `Huidig beeld · minuut ${min}`;
  laatstePlaat=[scene,{...s,kern:s.vergelijk&&min>0?s.reeks[0]:T},focus];
  return `<section class="thermo-scene" data-reactie="${focus}" data-stil="${Boolean(s.detailStil)}" data-minuut="${min}" data-kern="${T}" aria-label="Temperatuurregeling van dichtbij">
    <div class="thermo-moment">
      <div><small>Start · minuut 0</small><strong>${graad(s.reeks[0])}</strong></div>
      <span aria-hidden="true">→</span>
      <div><small>Nu · minuut ${min}</small><strong>${graad(T)}</strong></div>
      <p>${min===0?'Net begonnen: laat de tijd lopen om de reactie te zien.':richting(b.opslag)}</p>
    </div>
    <div class="thermo-stage-head"><h2>${focussen[focus]}</h2><p>${scèneNaam}</p></div>
    ${detailBeeld(...laatstePlaat,smal())}
    <div class="thermo-uitleg-reactie">
      <p><strong>Nu: ${info.status}</strong> · ${info.uitleg}</p>
      <p>${info.les}</p>${focus==='zweten'&&s.situatie==='eigen'&&s.omgeving===32&&s.inspanning===300?`<p><strong>Vergelijking:</strong> 32 °C · 300 W extra inspanningswarmte · ${s.vocht}% relatieve luchtvochtigheid. ${s.niveau==='verdieping'?'':'Vergelijk de kerntemperatuur na 10 minuten.'}</p>`:''}
      ${s.niveau==='verdieping' && info.verdieping ? `<p><strong>${info.verdieping}</strong></p>` : ''}
    </div>
    ${regelkring(b,s)}
    ${fotoBij(focus)}
  </section>`;
}

export function lesStadium(b,s,focus) {
  const info=uitlegReactie(b,s,focus);
  laatstePlaat=[b,{...s,kern:kern(s)},focus];
  return `<section class="thermo-scene thermo-les-scene" data-reactie="${focus}" data-stil="true" aria-label="Uitleg van dichtbij">
    <div class="thermo-stage-head"><h2>${focussen[focus]}</h2></div>
    ${detailBeeld(...laatstePlaat,smal())}
    <div class="thermo-uitleg-reactie"><p><strong>${info.status}</strong> · ${info.uitleg}</p><p>${info.les}</p></div>
  </section>`;
}

function drukknop(actie,inhoud,aan,uit=false,label='') {
  return `<button type="button" class="thermo-drukknop" data-actie="${actie}" aria-pressed="${aan}"${label?` aria-label="${label}"`:``}${uit?' aria-disabled="true"':''}>${inhoud}</button>`;
}

export function vrijBediening(s,{keuze,knop,schuif,vetNamen,kledingNamen}) {
  const verdieping=s.niveau==='verdieping';
  const korteFocus={zweten:'Zweten',kippenvel:'Kippenvel',rillen:'Rillen',huidvaten:'Huidvaten'};
  const weergaven={lichaam:'Reactie van dichtbij',overzicht:'Lichaam en hersenen',grafiek:'Grafiek van kerntemperatuur'};
  if(verdieping) weergaven.balans='Warmtebalans in watt';
  return `
    <div class="thermo-bediening">
      <fieldset class="thermo-presets"><legend>Kies een situatie</legend><div class="thermo-knoprij">
        ${Object.entries(situaties).map(([id,v])=>drukknop(`situatie-${id}`,`<strong>${v.naam}</strong><small>${v.kort}</small>`,s.situatie===id)).join('')}
      </div></fieldset>
      <div class="actions thermo-tijd" role="group" aria-label="Tijd laten verlopen">
        ${knop('stap','+1 min')} ${knop('stap-5','+5 min',true,meetStop(s))} ${knop('stap-10','+10 min',false,meetStop(s))}
        ${knop('afspelen','Speel af')} ${knop('reset','Opnieuw')}
      </div>
      <fieldset class="thermo-focussen" ${s.zicht!=='lichaam'?'hidden':''}><legend>Kijk van dichtbij</legend><div class="thermo-knoprij">
        ${Object.entries(focussen).map(([id,t])=>drukknop(`focus-${id}`,korteFocus[id],s.focus===id,false,t)).join('')}
      </div><div class="thermo-vergelijk-rij">${drukknop('vergelijk','Startbeeld',Boolean(s.vergelijk),s.reeks.length===1,'Toon startbeeld')} ${drukknop('detail-pauze','Beweging stil',Boolean(s.detailStil),false,'Zet de beweging in de tekening stil')} <a class="thermo-naar-beeld leren-link" href="#proef-stadium">Naar beeld ↓</a></div></fieldset>
      <fieldset class="thermo-vocht" ${s.zicht!=='lichaam'||s.focus!=='zweten'?'hidden':''}><legend>Vergelijk droog en vochtig</legend><p>Zelfde 32 °C en inspanning; bekijk de reactie na tien minuten.</p><div class="thermo-knoprij">${knop('vocht-droog','Droge lucht · 30%')}${knop('vocht-vochtig','Vochtige lucht · 90%')}</div></fieldset><div class="thermo-weergave">${keuze('Weergave','zicht',weergaven,s.zicht)}</div>
      <details class="thermo-instellingen" ${verdieping?'open':''}><summary>Instellingen en verdieping</summary>
        <div class="proef-instellingen">${keuze('Niveau','niveau',{basis:'Basis: wat doet je lichaam?',verdieping:'Verdieping: warmtebalans in watt'},s.niveau)}
        ${verdieping?`${schuif(s,'omgeving','Omgevingstemperatuur','°C',0,45,1)}
        ${schuif(s,'inspanning','Extra warmte door inspanning','W',0,450,10)}
        ${schuif(s,'vocht','Relatieve luchtvochtigheid','%',10,100,5)}`:''}
        ${keuze('Vetlaag onder de huid','vet',vetNamen,s.vet)}${keuze('Kleding','kleding',kledingNamen,s.kleding)}</div>
      </details>
    </div>`;
}

export function vrijActie(s, actie) {
  const situatie=actie.startsWith('situatie-') ? actie.slice(9) : '';
  const focus=actie.startsWith('focus-') ? actie.slice(6) : '';
  if (Object.hasOwn(situaties,situatie)) {
    const v=situaties[situatie];
    Object.assign(s,{situatie,omgeving:v.omgeving,inspanning:v.inspanning,focus:v.focus,vergelijk:false,reeks:[streef]});
    return;
  }
  if (Object.hasOwn(focussen,focus)) {
    Object.assign(s,{focus,vergelijk:false});
    return;
  }
  if (actie==='vocht-droog'||actie==='vocht-vochtig') {
    Object.assign(s,{situatie:'eigen',omgeving:32,inspanning:300,vocht:actie==='vocht-droog'?30:90,focus:'zweten',vergelijk:false,reeks:[streef]});
    for(let i=0;i<10&&!meetStop(s);i++) s.reeks.push(temperatuurStap(kern(s),s));
    return;
  }
  if (actie==='detail-pauze') { s.detailStil=!s.detailStil; return; }
  if (actie==='vergelijk') { if (s.reeks.length>1) s.vergelijk=!s.vergelijk; return; }
  if (actie==='reset') { Object.assign(s,{reeks:[streef],vergelijk:false}); return; }
  const n={'stap':1,'stap-5':5,'stap-10':10}[actie]??0;
  s.vergelijk=false;
  for(let i=0;i<n&&!meetStop(s);i++) s.reeks.push(temperatuurStap(kern(s),s));
}

export function werkKnoppenBij(s,werkblad) {
  if(!werkblad) return;
  for (const knop of werkblad.querySelectorAll('.thermo-drukknop[data-actie]')) {
    const actie=knop.dataset.actie;
    knop.setAttribute('aria-pressed',String(actie.startsWith('situatie-')?actie.slice(9)===s.situatie:actie.startsWith('focus-')?actie.slice(6)===s.focus:actie==='detail-pauze'?Boolean(s.detailStil):Boolean(s.vergelijk)));
    if (actie==='vergelijk') knop.setAttribute('aria-disabled',String(s.reeks.length===1));
  }
  const vochtVeld=werkblad.querySelector?.('.thermo-vocht');
  if(vochtVeld) vochtVeld.hidden=s.zicht!=='lichaam'||s.focus!=='zweten';
  for(const sleutel of ['omgeving','inspanning','vocht']) {
    const veld=werkblad.querySelector?.(`[data-instelling="${sleutel}"]`);
    if(!veld||veld.valueAsNumber===s[sleutel]) continue;
    veld.value=String(s[sleutel]);
    const waarde=`${getal(s[sleutel])} ${veld.dataset.eenheid}`;
    const uit=veld.parentElement.querySelector('output');if(uit)uit.textContent=waarde;
    veld.setAttribute('aria-valuetext',waarde);
  }
  for(const knop of werkblad.querySelectorAll('[data-actie="stap-5"],[data-actie="stap-10"]')) {
    knop.disabled=meetStop(s);
    knop.setAttribute('aria-disabled',String(knop.disabled));
  }
}
