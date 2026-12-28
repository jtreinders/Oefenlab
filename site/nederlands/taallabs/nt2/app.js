import { $, esc, lab, kieslijst, niveaus, knop, acties, info, feedback, audioPlus, norm, schud } from '../taal.js';
import { lessen } from './lessen.js';
import { uitlegStart } from './uitleg-start.js';
import { begrippen, beginKoppelen, tekenKoppelen } from './vakwoorden-koppelen.js';
import arabisch from './arabisch.js';
import syrisch from './syrisch.js';
import oekraiens from './oekraiens.js';
import russisch from './russisch.js';
import engels from './engels.js';
import spaans from './spaans.js';
import '../../../gedeeld/uitleghulp.js';
import { HULP } from './uitleghulp.js';

const steuntalen = { ar: arabisch, 'ar-sy': syrisch, uk: oekraiens, ru: russisch, en: engels, es: spaans };
// De gekozen taalsteun blijft bewaard op dit apparaat.
const STEUN_SLEUTEL = 'taallabs_nt2_steun';
let bewaardeSteun = 'ar';
try { const t = localStorage.getItem(STEUN_SLEUTEL); if (t === '' || steuntalen[t]) bewaardeSteun = t; } catch { /* zonder opslag: Arabisch */ }
const RONDE = 6;
const s = {
  niveau: 'pre-A1', les: 'alfabet', steun: bewaardeSteun,
  vrij: {}, bouw: {}, uitleg: {}, oefenen: {}, gezien: {}, vormen: {}, koppelen: {}
};
const selecties = kaarten => kaarten.map((k, i) => [String(i), k.beeld && k.id.startsWith('alfabet-') ? `${k.beeld} · ${k.voorbeeld}` : k.voorbeeld]);
const vraagStaat = kaart => ({
  kaart, opties: schud(kaart.opties),
  pool: kaart.blokken ? schud(kaart.blokken) : [], zin: [], tekst: '', resultaat: null, fout: false
});
const steunBlok = (steun, tekst) => steun && tekst ? `<div class="taal-vertaling"><p lang="${steun.lang}" dir="${steun.dir}">${esc(tekst)}</p></div>` : '';
const positie = (zin, blok) => ` ${zin.replace(/\.$/,'')} `.indexOf(` ${blok} `);
function markeerKlank(kaart) {
  const doel = kaart.antwoord.toLowerCase();
  const index = kaart.voorbeeld.toLowerCase().indexOf(doel);
  if (index < 0 || !['alfabet','klinkers'].some(id => kaart.id.startsWith(id))) return esc(kaart.voorbeeld);
  return `${esc(kaart.voorbeeld.slice(0,index))}<mark>${esc(kaart.voorbeeld.slice(index,index + doel.length))}</mark>${esc(kaart.voorbeeld.slice(index + doel.length))}`;
}
const getLes = () => lessen.find(l => l.id === s.les);
// Naast de ERK-niveaus: vakwoorden voor de profielen in vmbo 3 en 4.
const groepen = [...niveaus.map(n => [n,n]), ['vak','Vakwoorden vmbo 3–4']];

lab({
  hulp: HULP,
  docent: `<p>De ERK-indeling is een didactische ordening. Taalsteun is er in Arabisch (Modern Standaardarabisch), Syrisch Arabisch (Levantijnse spreektaal in Arabisch schrift), Oekraïens, Russisch, Engels en Spaans. De keuze blijft bewaard op het apparaat. Status: menselijke controle nodig. Een moedertaalspreker moet de vertalingen nog nakijken; ook voor de vakwoorden. De audio is lokaal beschikbare, synthetische Nederlandse spraak. De letter- en klanklessen zijn een eerste selectie. De opdrachten gebruiken geredigeerde keuzemogelijkheden en zinsblokken. Bij vakzinnen is ook een dictee mogelijk met dezelfde Nederlandse opnames.</p>
  <p>Bij woordlessen kan de leerling ook woorden aan hun betekenis koppelen en daarna zelf een zin maken.</p>
  <p><b>Vakwoorden vmbo 3–4</b> (Zorg en welzijn, Economie en ondernemen, Media en ICT) is gebaseerd op <i>NT2 Taalspellen</i> van collega Herman Boerma (hbdocent), met toestemming. De woorden en zinnen zijn nagelezen en waar nodig herschreven.</p>
  <ul><li><a href="https://www.coe.int/en/web/common-european-framework-reference-languages">Raad van Europa · ERK</a></li><li><a href="https://e-ans.ivdnt.org/">e-ANS · Nederlandse grammatica</a></li><li><a href="https://espeak-ng.github.io/espeak-ng/">eSpeak NG · voorbeeldspraak</a></li><li><a href="https://github.com/rhasspy/piper">Piper · Nederlandse stemmen Pim, Ronnie en Nathalie (open stemdata, CC0)</a></li></ul>`,
  kies(id, waarde) {
    if (id === 'niveau') {
      s.niveau = waarde;
      s.les = lessen.find(l => l.niveau === waarde).id;
    }
    if (id === 'les') s.les = waarde;
    if (id === 'steun') {
      s.steun = waarde;
      try { localStorage.setItem(STEUN_SLEUTEL, waarde); } catch { /* zonder opslag werkt het ook */ }
    }
    if (id === 'oefenvorm') s.vormen[s.les] = waarde;
    if (id === 'kaart') s.vrij[s.les] = Number(waarde);
  },
  teken(ctx) {
    const les = getLes(), steun = steuntalen[s.steun], vert = steun?.lessen[les.id];
    const vorm = s.vormen[les.id] || les.soort;
    const dictee = vorm === 'dictee';
    const ronde = s.oefenen[`${les.id}:${vorm}`];
    const stap = s.uitleg[les.id] || 0;
    const startUitleg = ctx.tab === 'uitleg' && stap === 0;
    const voorbeelden = [0,Math.floor(les.kaarten.length/2),les.kaarten.length-1];
    const index = ctx.tab === 'uitleg' ? voorbeelden[stap] : s.vrij[les.id] || 0;
    const kaart = ctx.tab === 'oefen' ? ronde?.vragen[ronde.i]?.kaart : les.kaarten[index];
    const opgelost = ronde?.vragen[ronde.i]?.resultaat === true;
    const tonen = ctx.tab !== 'oefen' || opgelost || ronde?.vragen[ronde.i]?.resultaat === false;
    const oefenvormen = begrippen[les.id] ? [['kies','Keuzevragen'], ['koppel','Woorden koppelen']]
      : les.niveau === 'vak' && les.soort === 'bouw' ? [['bouw','Zinnen bouwen'], ['dictee','Dictee']] : null;
    const instellingen = kieslijst('niveau', 'Niveau', groepen, s.niveau)
      + kieslijst('les', 'Kies een les', lessen.filter(l => l.niveau === s.niveau).map(l => [l.id,l.titel]), les.id)
      + kieslijst('steun','Taalsteun',[['','Alleen Nederlands'], ...Object.entries(steuntalen).map(([id,t]) => [id, t.naam])],s.steun)
      + (ctx.tab === 'oefen' && oefenvormen
        ? kieslijst('oefenvorm', 'Oefenvorm', oefenvormen, vorm) : '')
      + (ctx.tab === 'vrij' ? kieslijst('kaart','Voorbeeld',selecties(les.kaarten),String(index)) : '');
    if (ctx.tab === 'oefen' && vorm === 'koppel') {
      return { instellingen, werkblad: tekenKoppelen(s.koppelen[les.id], les.titel) };
    }
    let beeld = '';
    if (kaart) {
      const nr = les.kaarten.indexOf(kaart);
      const poster = dictee && ctx.tab === 'oefen'
        ? `<strong>${tonen ? esc(kaart.voorbeeld) : 'Luister naar de opname'}</strong>`
        : les.soort === 'bouw' && tonen
        ? `<div class="taal-stroken">${kaart.blokken.slice().sort((a,b) => positie(kaart.antwoord,a) - positie(kaart.antwoord,b)).map(w => `<span class="taal-strook">${esc(w)}</span>`).join('')}</div>`
        : `<strong class="${kaart.beeld && les.soort === 'luister' ? 'letter' : ''}">${esc(tonen ? kaart.beeld || kaart.voorbeeld : les.soort === 'lees' ? kaart.voorbeeld : les.soort === 'luister' ? 'Luister naar de opname' : kaart.vraag)}</strong>`;
      beeld = `<div class="taal-paneel"><div class="taal-poster">${poster}${tonen && kaart.beeld ? `<p class="klankwoord">${markeerKlank(kaart)}</p>` : ''}</div>
        ${!startUitleg && (tonen || ['lees','luister','dictee'].includes(vorm)) ? audioPlus(kaart.id) : ''}
        ${tonen ? steunBlok(steun,vert?.[nr + 2]) : ''}</div>`;
    }
    let werkblad;
    if (ctx.tab === 'vrij') {
      const gebouwd = s.bouw[kaart.id] || [];
      const schuif = kaart.blokken ? `<section class="card"><h2>Zinsdelen schuiven</h2><p>Kies een zinsdeel om het in je zin te zetten. Kies het opnieuw in je zin om het weg te halen.</p>
        <div class="taal-stroken" aria-label="Jouw zin">${gebouwd.map(i => knop(`terug:${i}`,kaart.blokken[i])).join('') || '<span>Kies het eerste zinsdeel.</span>'}</div>
        ${acties(...kaart.blokken.map((b,i) => gebouwd.includes(i) ? '' : knop(`schuif:${i}`,b)))}</section>` : '';
      werkblad = `<section class="card"><div class="kop"><h2 tabindex="-1">${les.titel}</h2>${info('<p>Kies een voorbeeld. Luister op jouw tempo en vergelijk de talen.</p>')}</div>
        <p>Hier zijn geen opgaven en geen score.</p><p>${les.uitleg}</p>${steunBlok(steun,vert?.[1])}
        ${acties(knop('vorige','← Vorige'),knop('volgende','Volgende →',true))}</section>${schuif}`;
    } else if (ctx.tab === 'uitleg') {
      werkblad = `<section class="card"><h2 tabindex="-1">Stap voor stap</h2><p><b>${les.titel}</b> · voorbeeld ${stap + 1} van ${voorbeelden.length}</p>
        ${startUitleg ? uitlegStart(les,kaart,esc,audioPlus) : ''}<p>${les.uitleg}</p><p>${les.tip}</p>${steunBlok(steun,vert?.[1])}
        ${acties(knop('vorige','← Vorige'),knop('volgende','Volgende →',true),knop('naar-oefenen','Naar oefenen'))}</section>`;
    } else if (!ronde) {
      werkblad = `<section class="card"><h2 tabindex="-1">Leerpad · ${les.titel}</h2><p>Oefen zes voorbeelden. De volgende ronde begint met de vragen die je moeilijk vond.</p>
        ${dictee ? '<p>Luister naar de zin. Typ de woorden die je hoort. Hoofdletters en een punt aan het einde tellen niet mee.</p>' : steunBlok(steun,steun?.instructie[vorm])}
        ${acties(knop('start','Start',true))}</section>`;
    } else if (!kaart) {
      const foutloos = ronde.vragen.filter(q => !q.fout && q.resultaat).length;
      werkblad = `<section class="card"><h2 tabindex="-1">Resultaat</h2><p><b>${foutloos} van ${ronde.vragen.length}</b> zonder fout. ${foutloos >= 5 ? 'Je hebt deze les gehaald.' : 'Bekijk de uitleg en probeer de moeilijke vragen opnieuw.'}</p>
        ${acties(knop('start','Nog een ronde',true),knop('stop','Naar het leerpad'))}</section>`;
    } else {
      const q = ronde.vragen[ronde.i], klaar = q.resultaat !== null;
      const invoer = dictee
        ? `<div class="inrow"><label for="dictee-zin">Typ de zin die je hoort</label>
           <input id="dictee-zin" type="text" value="${esc(q.tekst)}" autocomplete="off" autocapitalize="off" spellcheck="false" ${klaar ? 'disabled' : ''}>
           ${klaar ? '' : knop('controle','Controleer',true)}</div>`
        : vorm === 'bouw'
        ? `<p class="taal-stroken" aria-label="Jouw zin">${q.zin.map(i => `<span class="taal-strook">${esc(q.pool[i])}</span>`).join('') || 'Kies het eerste zinsdeel.'}</p>
           ${klaar ? '' : acties(...q.pool.map((w,i) => q.zin.includes(i) ? '' : knop(`blok:${i}`,w)),knop('wis','Opnieuw'),knop('controle','Controleer',true))}`
        : `<div class="taal-keuzes">${q.opties.map((o,i) => klaar ? `<p class="taal-strook">${o === kaart.antwoord ? '✓ ' : ''}${esc(o)}</p>` : knop(`keuze:${i}`,o)).join('')}</div>`;
      werkblad = `<section class="card"><div class="pinhead"><b>Vraag ${ronde.i + 1} van ${ronde.vragen.length}</b>${knop('stop','Stoppen')}</div>
        <h2 tabindex="-1">${dictee ? 'Luister en typ' : esc(kaart.vraag)}</h2>${dictee ? '' : steunBlok(steun,steun?.instructie[vorm])}
        ${invoer}
        ${q.resultaat === true ? feedback('good',`<b>Goed!</b> ${esc(kaart.voorbeeld)} ${dictee ? '' : les.tip}`) : q.resultaat === false ? feedback('bad',`<b>Niet goed.</b> Goed is: ${esc(kaart.antwoord)} ${dictee ? 'Vergelijk deze zin woord voor woord met jouw zin.' : les.tip}`) : q.bericht || ''}
        ${klaar ? acties(knop('verder',ronde.i === ronde.vragen.length - 1 ? 'Bekijk je resultaat' : 'Volgende vraag →',true)) : acties(knop('hint','Hint'))}</section>`;
    }
    return { instellingen, werkblad, beeld, hulp: les.id, stappen: { index: stap, aantal: voorbeelden.length } };
  },
  naTekenen() {
    const koppels = s.koppelen[s.les];
    for (const select of document.querySelectorAll('[data-koppel]')) {
      select.addEventListener('change', () => { koppels.keuzes[Number(select.dataset.koppel)] = select.value; });
    }
    const invoer = $('#dictee-zin');
    if (!invoer) return;
    const vraag = s.oefenen[`${s.les}:dictee`];
    invoer.addEventListener('input', () => { vraag.vragen[vraag.i].tekst = invoer.value; });
    invoer.addEventListener('keydown', gebeurtenis => {
      if (gebeurtenis.key === 'Enter' && !gebeurtenis.isComposing) {
        gebeurtenis.preventDefault();
        $('[data-actie="controle"]')?.click();
      }
    });
  },
  actie(actie, ctx) {
    const les = getLes();
    const vorm = s.vormen[les.id] || les.soort;
    const dictee = vorm === 'dictee';
    if (ctx.tab === 'oefen' && vorm === 'koppel') {
      const koppels = s.koppelen[les.id];
      if (actie === 'start') {
        s.koppelen[les.id] = beginKoppelen(les.id);
        return ctx.teken('koppel-0');
      }
      if (actie === 'stop') {
        delete s.koppelen[les.id];
        return ctx.teken('start');
      }
      if (actie === 'controle') {
        koppels.gecontroleerd = koppels.keuzes.every(k => k !== '');
        koppels.melding = koppels.gecontroleerd ? '' : 'Kies voor elk woord een betekenis.';
        ctx.meld(koppels.melding || `${koppels.keuzes.filter((k, i) => k === String(i)).length} goed.`);
        return ctx.teken('controle');
      }
    }
    const sleutel = `${les.id}:${vorm}`;
    const ronde = s.oefenen[sleutel];
    if (actie.startsWith('uitleg-stap:')) {
      ctx.stopAudio();
      s.uitleg[les.id] = Number(actie.split(':')[1]);
      return ctx.teken('uitleg-afspelen');
    }
    if (actie === 'vorige' || actie === 'volgende') {
      const deel = s[ctx.tab], stap = actie === 'vorige' ? -1 : 1;
      const lengte = ctx.tab === 'uitleg' ? 3 : les.kaarten.length;
      deel[les.id] = ((deel[les.id] || 0) + stap + lengte) % lengte;
      ctx.stopAudio();
    }
    if (actie.startsWith('schuif:') || actie.startsWith('terug:')) {
      const kaart = les.kaarten[s.vrij[les.id] || 0];
      const i = Number(actie.split(':')[1]);
      const volgorde = s.bouw[kaart.id] ||= [];
      if (actie.startsWith('schuif:')) {
        volgorde.push(i);
        return ctx.teken(`terug:${i}`);
      }
      s.bouw[kaart.id] = volgorde.filter(k => k !== i);
      return ctx.teken(`schuif:${i}`);
    }
    if (actie === 'naar-oefenen') return ctx.zetTab('oefen');
    if (actie === 'start') {
      const moeilijk = new Set((ronde?.vragen || []).filter(q => q.fout).map(q => q.kaart.id));
      const gezien = new Set(s.gezien[sleutel] || []);
      if (gezien.size === les.kaarten.length) gezien.clear();
      // Hoogstens drie herhaalvragen. De andere plaatsen blijven beschikbaar voor nieuwe voorbeelden.
      const moeilijkste = schud(les.kaarten.filter(k => moeilijk.has(k.id))).slice(0,3);
      const nieuw = schud(les.kaarten.filter(k => !moeilijkste.includes(k)))
        .sort((a,b) => Number(gezien.has(a.id)) - Number(gezien.has(b.id)));
      const kaarten = [...moeilijkste,...nieuw].slice(0,RONDE);
      s.gezien[sleutel] = [...new Set([...gezien,...kaarten.map(k => k.id)])];
      s.oefenen[sleutel] = { i: 0, vragen: kaarten.map(vraagStaat) };
    }
    if (actie === 'stop') delete s.oefenen[sleutel];
    if (actie === 'verder') { ronde.i++; ctx.stopAudio(); }
    const q = ronde?.vragen[ronde.i];
    if (q && q.resultaat === null) {
      if (actie.startsWith('blok:')) q.zin.push(Number(actie.split(':')[1]));
      if (actie === 'wis') q.zin = [];
      const tip = dictee ? 'Luister nog eens langzaam. Controleer of je alle woorden hebt getypt.' : les.tip;
      if (actie === 'hint') { q.bericht = feedback('hint',tip); ctx.meld(tip); }
      if (actie.startsWith('keuze:') || actie === 'controle') {
        if (dictee && !norm(q.tekst)) {
          q.bericht = feedback('info','Typ eerst de zin die je hoort.');
          ctx.meld('Typ eerst de zin die je hoort.');
          return ctx.teken('dictee-zin');
        }
        if (actie === 'controle' && q.zin.length < q.pool.length && !dictee) {
          q.bericht = feedback('info','Gebruik alle zinsdelen.');
          ctx.meld('Gebruik alle zinsdelen.');
        } else {
          const antwoord = dictee ? q.tekst
            : actie === 'controle' ? q.zin.map(i => q.pool[i]).join(' ') : q.opties[Number(actie.split(':')[1])];
          const goed = norm(q.kaart.antwoord) === norm(antwoord);
          q.resultaat = goed || q.fout ? goed : null;
          if (!goed) { q.fout = true; q.bericht = feedback('bad',`<b>Niet goed.</b> ${tip} Probeer opnieuw.`); }
          ctx.meld(goed ? 'Goed!' : `Niet goed. ${tip}`);
        }
      }
    }
    const focus = q && (actie === 'controle' || actie.startsWith('keuze:'))
      ? q.resultaat !== null ? 'verder' : dictee ? 'dictee-zin' : actie
      : actie;
    ctx.teken(actie.startsWith('blok:') ? q.pool.length === q.zin.length ? 'controle' : `blok:${q.pool.findIndex((_,i) => !q.zin.includes(i))}` : focus);
  }
});
