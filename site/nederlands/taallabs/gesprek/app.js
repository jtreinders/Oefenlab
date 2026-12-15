import { $, esc, lab, kieslijst, talen, knop, acties, info, feedback, audioPlus, norm, schud, startTaal } from '../taal.js';
import { gesprekken, vergelijk } from './situaties.js';

let taal = startTaal(), situatie = gesprekken[taal][0].id;
const bewaard = new Map();
const nieuw = () => ({ beurt: 0, tak: null, tekst: '', vrij: false, regels: [], feedback: '', beurtFout: false, foutloos: 0, vergeleken: 0, klaar: false, opties: schud([0,1,2]), uitleg: 0 });
const gesprek = () => gesprekken[taal].find(g => g.id === situatie);
function staat(tab) {
  const sleutel = `${taal}:${situatie}:${tab}`;
  if (!bewaard.has(sleutel)) bewaard.set(sleutel,nieuw());
  return bewaard.get(sleutel);
}
function modellen(g, s) {
  return s.beurt === 0 ? g.takken.map(t => t.antwoord) : g.takken.map(t => t.slot);
}
// Voorlezen van een zelfgeschreven reactie: alleen met een stem die op het apparaat zelf staat (localService),
// zodat de tekst van de leerling het apparaat niet verlaat. Zonder zo'n stem meldt de app dat.
function lokaleStem(lang) {
  const lijst = window.speechSynthesis?.getVoices() || [];
  return lijst.find(v => v.localService && v.lang.toLowerCase().replace('_','-').startsWith(lang));
}
function wachtOpStemmen() {
  const spraak = window.speechSynthesis;
  if (!spraak || spraak.getVoices().length) return Promise.resolve();
  return new Promise(klaar => {
    const t = setTimeout(klaar, 1200);
    spraak.addEventListener('voiceschanged', () => { clearTimeout(t); klaar(); }, { once: true });
  });
}
const BIJV = { nl: 'Nederlandse', en: 'Engelse', de: 'Duitse', fr: 'Franse' };
// Zichtbare melding onder het invoerveld (de vaste #melding is alleen voor schermlezers).
function voorleesMelding(ctx, tekst) {
  const p = $('#voorlees-melding');
  if (p) p.textContent = tekst;
  else ctx.meld(tekst);
}
async function leesVoor(ctx, tekst) {
  ctx.stopAudio();
  const spraak = window.speechSynthesis;
  if (!spraak) return voorleesMelding(ctx,'Voorlezen werkt niet in deze browser.');
  await wachtOpStemmen();
  const stem = lokaleStem(taal);
  if (!stem) return voorleesMelding(ctx,`Deze browser heeft geen ${BIJV[taal]} stem op dit apparaat. Vergelijk je antwoord met de voorbeelden en luister daar naar het voorbeeld.`);
  spraak.cancel();
  const uiting = new SpeechSynthesisUtterance(tekst);
  uiting.voice = stem; uiting.lang = stem.lang; uiting.rate = 0.9;
  spraak.speak(uiting);
  voorleesMelding(ctx,'Je antwoord wordt voorgelezen.');
}
window.addEventListener('pagehide', () => window.speechSynthesis?.cancel());
function hulp(g, s) {
  return s.beurt === 0 ? g.tip : 'Lees de vervolgvraag. Geef het gevraagde detail.';
}
function reageer(ctx, keuze, tekst, vergelijkVrij = false) {
  const g = gesprek(), s = staat(ctx.tab);
  ctx.stopAudio();
  if (s.klaar) return;
  const fout = s.beurt === 0 ? keuze === 2 : keuze !== s.tak;
  if (fout) {
    s.beurtFout = true;
    s.feedback = feedback('bad',s.beurt === 0 ? `<b>Kijk naar de grammatica.</b> ${g.uitleg}` : '<b>Lees de vraag opnieuw.</b> Je antwoord kan in een ander gesprek passen. Kijk welk detail hier gevraagd wordt.');
    ctx.teken('keuze:' + (s.beurt === 0 ? 0 : s.tak));
    ctx.meld('Kijk naar de feedback en probeer opnieuw.');
    return;
  }
  const t = g.takken[keuze];
  // Een gekozen of overeenkomend antwoord is altijd een model; daarvan is er voorleesaudio.
  s.regels.push({ tekst, spreker: 'Jij', audio: `${taal}-${g.id}-${keuze}-${s.beurt === 0 ? 'antwoord' : 'slot'}` });
  if (vergelijkVrij) s.vergeleken++;
  else if (!s.beurtFout) s.foutloos++;
  const uitleg = s.beurt === 0 ? g.uitleg : 'Je geeft het detail waarom je gesprekspartner vroeg.';
  s.feedback = feedback(vergelijkVrij ? 'info' : 'good',`<b>${vergelijkVrij ? 'Voorbeeld gekozen.' : 'Deze reactie past.'}</b> ${t.register} ${uitleg}`);
  if (s.beurt === 0) {
    s.tak = keuze;
    s.regels.push({ tekst: t.vraag, spreker: 'Gesprekspartner', audio: `${taal}-${g.id}-${keuze}-vraag` });
  } else {
    s.regels.push({ tekst: t.afsluiting, spreker: 'Gesprekspartner', audio: `${taal}-${g.id}-${keuze}-afsluiting` });
    s.klaar = true;
  }
  s.beurt++;
  s.beurtFout = false;
  s.tekst = '';
  s.vergelijk = false;
  s.opties = schud([0,1]);
  ctx.teken(s.klaar ? 'opnieuw' : 'reacties');
  if (s.vrij && !s.klaar) $('#eigen-antwoord')?.focus();
  ctx.meld(s.klaar ? 'Gesprek afgerond.' : t.vraag);
}

lab({
  docent: `<p>Per taal zijn er dertig situaties: tien op A1, elf op A2 en negen op B1. De niveaus volgen de beschrijvingen van het ERK. De gesprekken zijn voor Oefenlab geschreven, in vier parallelle versies met plaatsen en namen uit het land van de taal. De leerling kiest een doel en doorloopt twee beurten. Beide openingsreacties leiden tot een eigen vervolgvraag. Een vrije invoer kan overeenkomen met een bekend voorbeeld. Andere antwoorden worden vergeleken met modelzinnen. De browser doet geen algemene taalbeoordeling en bewaart de invoer alleen zolang deze pagina open is.</p>
  <ul><li><a href="https://www.coe.int/en/web/common-european-framework-reference-languages">Raad van Europa · ERK, mondelinge interactie</a></li><li><a href="https://espeak-ng.github.io/espeak-ng/">eSpeak NG · synthetische voorbeeldspraak</a></li><li><a href="https://github.com/rhasspy/piper">Piper · stemmen Pim, Ronnie, Nathalie, Thorsten en Kerstin (CC0); Cori, Alba en Siwis (CC-BY 4.0); Jessica (UPMC, CC-BY-SA 4.0)</a></li></ul>`,
  kies(id, waarde) {
    if (id === 'taal') taal = waarde;
    if (id === 'situatie') situatie = waarde;
  },
  teken(ctx) {
    const g = gesprek(), s = staat(ctx.tab), begin = !s.regels.length;
    const instellingen = kieslijst('taal','Gesprekstaal',Object.entries(talen).map(([k,[naam]]) => [k,naam]),taal)
      + kieslijst('situatie','Kies een situatie',gesprekken[taal].map(r => [r.id,`${r.niveau} · ${r.titel}`]),situatie);
    const t = g.takken[s.tak ?? (s.uitleg === 2 ? 1 : 0)];
    const luister = (audio, spreker) => audio ? `<button type="button" class="chipbtn taal-luister" data-actie="audio:${audio}:1">${spreker === 'Jij' ? 'Luister naar jouw zin' : 'Luister'}</button>` : '';
    const zegt = (tekst, spreker, audio) => `<li class="${spreker === 'Jij' ? 'jij' : ''}"><small>${spreker}</small><span lang="${taal}">${esc(tekst)}</span>${luister(audio,spreker)}</li>`;
    const ut = s.uitleg === 2 ? 1 : 0, uid = `${taal}-${g.id}-${ut}`;
    const uitlegRij = s.uitleg ? [zegt(t.antwoord,'Jij',`${uid}-antwoord`),zegt(t.vraag,'Gesprekspartner',`${uid}-vraag`),zegt(t.slot,'Jij',`${uid}-slot`),zegt(t.afsluiting,'Gesprekspartner',`${uid}-afsluiting`)] : [];
    const afspeel = ctx.tab === 'uitleg' && s.uitleg ? `${s.uitleg === 2 ? 1 : 0}-antwoord` : s.tak === null ? 'open' : `${s.tak}-vraag`;
    const beeld = `<div class="taal-paneel"><h2>${g.titel}</h2><ol class="taal-dialoog" aria-label="Gespreksverloop" tabindex="0">${zegt(g.open,'Gesprekspartner')}
      ${ctx.tab === 'uitleg' ? uitlegRij.join('') : s.regels.map(r => zegt(r.tekst,r.spreker,r.audio)).join('')}</ol>
      ${audioPlus(`${taal}-${g.id}-${afspeel}`,ctx.tab === 'uitleg' && s.uitleg ? 'Luister naar de voorbeeldreactie' : s.klaar ? 'Luister naar de vervolgvraag' : 'Luister naar je gesprekspartner')}</div>`;
    let werkblad;
    if (ctx.tab === 'uitleg') {
      const stappen = [
        ['Lees het doel',`${g.doel} ${g.tip}`],
        ['Kies een eerste reactie',`${g.takken[0].register} ${g.uitleg}`],
        ['Bekijk een andere route',g.takken[1].register]
      ];
      werkblad = `<section class="card"><h2 tabindex="-1">Stap ${s.uitleg + 1} van 3 · ${stappen[s.uitleg][0]}</h2><p>${stappen[s.uitleg][1]}</p>
      ${acties(knop('vorige','← Vorige'),knop('volgende','Volgende →',true))}</section>`;
    } else if (s.klaar) {
      werkblad = `<section class="card"><h2 tabindex="-1">Gesprek afgerond</h2>${s.feedback}
        ${ctx.tab === 'oefen' ? `<p>${s.foutloos} van ${2 - s.vergeleken} beoordeelde reacties zonder fout. ${s.vergeleken ? `${s.vergeleken} zelf vergeleken.` : ''}</p>` : ''}
        ${acties(knop('opnieuw','Opnieuw',true),knop('andere','Volgende situatie →'))}</section>`;
    } else {
      const keuzes = modellen(g,s);
      if (s.beurt === 0) keuzes.push(g.fout);
      werkblad = `<section class="card">
        <div class="kop"><h2 tabindex="-1">${begin ? g.doel : 'Reageer op de vervolgvraag'}</h2>${info(`<p>${hulp(g,s)} ${ctx.tab === 'vrij' ? 'Je krijgt geen score.' : 'Oefen twee reacties. Herhaal een situatie om een andere route te proberen.'}</p>`)}</div>
        <p>Reactie ${s.beurt + 1} van 2 · ${g.niveau}</p>
        ${acties(knop('wissel',s.vrij ? 'Kies een antwoord' : 'Schrijf je eigen antwoord'), !begin ? knop('opnieuw','Opnieuw') : '')}
        ${s.vrij ? `<form id="eigen-form"><label class="taal-veld">Jouw reactie<textarea id="eigen-antwoord" lang="${taal}" required maxlength="280">${esc(s.tekst)}</textarea></label>
          <div class="actions"><button type="submit" class="btn">Vergelijk met voorbeelden</button><button type="button" class="btn sec" data-actie="voorlezen">Lees mijn antwoord voor</button></div>
          <p class="taal-klein">Voorlezen gebruikt een stem van je eigen apparaat. Je tekst gaat nergens heen.</p><p class="taal-klein" id="voorlees-melding" role="status"></p></form>`
          : `<div class="taal-keuzes" id="reacties" lang="${taal}">${s.opties.map(i => knop(`keuze:${i}`,keuzes[i])).join('')}</div>`}
        ${s.vergelijk ? `<p>Kies welk model jouw bedoeling het best laat zien. Gebruik het model om het gesprek verder te voeren.</p>
          <div class="taal-keuzes" lang="${taal}">${(s.beurt === 0 ? [0,1] : [s.tak]).map(i => knop(`model:${i}`,keuzes[i])).join('')}</div>` : ''}
        ${s.feedback}</section>`;
    }
    return { instellingen, stemtaal: taal, beeld, werkblad, stappen: { index: s.uitleg, aantal: 3 } };
  },
  naTekenen(ctx) {
    const dialoog = $('.taal-dialoog');
    dialoog.scrollTop = dialoog.scrollHeight;
    const form = $('#eigen-form');
    if (!form) return;
    const s = staat(ctx.tab), g = gesprek();
    $('#eigen-antwoord').oninput = e => { s.tekst = e.target.value; };
    form.onsubmit = e => {
      e.preventDefault();
      if (!s.tekst.trim()) { ctx.meld('Schrijf eerst een reactie.'); return; }
      const i = vergelijk(s.tekst,modellen(g,s),t => norm(t,taal === 'de'));
      if (i !== -1 && (s.beurt === 0 || i === s.tak)) return reageer(ctx,i,s.tekst.trim());
      s.vergelijk = true;
      s.feedback = feedback('info','<b>Vergelijk zelf.</b> Je tekst komt niet overeen met een model voor deze beurt. Misschien is je reactie ook mogelijk. Let op de bedoeling, aanspreekvorm en woordvolgorde.');
      ctx.teken(`model:${s.beurt === 0 ? 0 : s.tak}`);
      ctx.meld('Vergelijk je antwoord met het model.');
    };
  },
  actie(actie, ctx) {
    const s = staat(ctx.tab), g = gesprek();
    if (actie === 'voorlezen') {
      if (!s.tekst.trim()) return ctx.meld('Schrijf eerst een reactie.');
      return leesVoor(ctx, s.tekst.trim());
    }
    if (actie.startsWith('uitleg-stap:')) {
      ctx.stopAudio(); s.uitleg = Number(actie.split(':')[1]);
      return ctx.teken('uitleg-afspelen');
    }
    if (actie === 'wissel') { s.vrij = !s.vrij; s.feedback = ''; s.vergelijk = false; }
    if (actie === 'opnieuw') { ctx.stopAudio(); bewaard.set(`${taal}:${situatie}:${ctx.tab}`,nieuw()); }
    if (actie === 'andere') {
      ctx.stopAudio();
      const lijst = gesprekken[taal];
      situatie = lijst[(lijst.indexOf(g) + 1) % lijst.length].id;
    }
    if (actie === 'vorige' || actie === 'volgende') {
      ctx.stopAudio();
      s.uitleg = (s.uitleg + (actie === 'vorige' ? 2 : 1)) % 3;
    }
    const [soort, ix] = actie.split(':');
    if (soort === 'keuze' || soort === 'model') {
      const i = Number(ix), tekst = modellen(g,s)[i] ?? g.fout;
      return reageer(ctx,i,tekst,soort === 'model');
    }
    ctx.teken(actie);
    if (actie === 'wissel' && s.vrij) $('#eigen-antwoord')?.focus();
  }
});
