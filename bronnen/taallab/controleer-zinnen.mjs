// node bronnen/taallab/controleer-zinnen.mjs
// Controleert alle taallabs: per stap 30 unieke zinnen, een bestaande regel, één gat (of twee bij tweedelige antwoorden),
// kloppende keuzes, en per lab of het antwoord bij de regel en het werkwoord past (vervoegingstabellen hieronder).
import { readdirSync, existsSync } from 'node:fs';
import { getal, rang, omgangstaal } from '../../site/gedeeld/taalklok.js';
const SITE = new URL('../../site/', import.meta.url);
let fout = 0, totaal = 0; const zeg = t => { console.log('FOUT', t); fout++; };
const tabel = (vormen, volgorde) => Object.fromEntries(volgorde.map((p, i) => [p, vormen.split(' ')[i]]));
const FR = ['je', 'tu', 'il', 'nous', 'vous', 'ils'], DE = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
const fr = v => tabel(v, FR), de = v => tabel(v, DE);
const klinkerFr = w => /^[aeiouhéèêâîôûœ]/i.test(w);
const STERK = { fahren: 'fährst fährt', schlafen: 'schläfst schläft', tragen: 'trägst trägt', waschen: 'wäschst wäscht', fallen: 'fällst fällt', laufen: 'läufst läuft', essen: 'isst isst', geben: 'gibst gibt', nehmen: 'nimmst nimmt', sprechen: 'sprichst spricht', helfen: 'hilfst hilft', treffen: 'triffst trifft', vergessen: 'vergisst vergisst', werfen: 'wirfst wirft', lesen: 'liest liest', sehen: 'siehst sieht' };
const STERKREGEL = { fahren: 'a', schlafen: 'a', tragen: 'a', waschen: 'a', fallen: 'a', laufen: 'au', essen: 'ei', geben: 'ei', nehmen: 'ei', sprechen: 'ei', helfen: 'ei', treffen: 'ei', vergessen: 'ei', werfen: 'ei', lesen: 'eie', sehen: 'eie' };
const MODAAL = { können: de('kann kannst kann können könnt können'), müssen: de('muss musst muss müssen müsst müssen'), wollen: de('will willst will wollen wollt wollen'), dürfen: de('darf darfst darf dürfen dürft dürfen'), sollen: de('soll sollst soll sollen sollt sollen'), mögen: de('mag magst mag mögen mögt mögen'), möchten: de('möchte möchtest möchte möchten möchtet möchten'), wissen: de('weiß weißt weiß wissen wisst wissen') };
const inf = zin => (zin.match(/\(([^)]+)\)/) || [])[1];

// ---------- Nederlands: werkwoordspelling ----------
// Ik-vorm van elk gebruikt werkwoord; sterke werkwoorden: verleden tijd enkelvoud, meervoud en voltooid deelwoord.
const IK = Object.fromEntries(('assisteren assisteer bakken bak beantwoorden beantwoord beginnen begin bellen bel bestellen bestel betalen betaal bezorgen bezorg blaffen blaf blijven blijf borstelen borstel bouwen bouw breken breek dansen dans dekken dek doen doe draaien draai dragen draag drinken drink durven durf eten eet fietsen fiets gaan ga gebruiken gebruik geven geef gooien gooi helpen help hopen hoop houden houd huren huur juichen juich kennen ken kiezen kies kijken kijk kletsen klets kloppen klop koken kook komen kom landen land laten laat lenen leen leren leer letten let leven leef lezen lees liggen lig lopen loop luisteren luister maken maak missen mis nemen neem oefenen oefen ontmoeten ontmoet openen open pakken pak plannen plan poetsen poets praten praat reizen reis rennen ren repareren repareer rijden rijd roepen roep ruiken ruik ruimen ruim schieten schiet schijnen schijn schilderen schilder schrijven schrijf schrikken schrik slapen slaap sluiten sluit snappen snap sneeuwen sneeuw snijden snijd spelen speel springen spring staan sta stoppen stop storen stoor sturen stuur twinkelen twinkel vallen val verbeteren verbeter verbouwen verbouw vergeten vergeet verhuizen verhuis verlaten verlaat verliezen verlies versieren versier vertellen vertel vertrekken vertrek verven verf verwachten verwacht vinden vind vliegen vlieg vloggen vlog voelen voel voetballen voetbal waaien waai wachten wacht wandelen wandel wassen was werken werk weten weet winnen win wonen woon worden word zetten zet zien zie zingen zing zitten zit zwemmen zwem').split(' ').reduce((a, w, i, l) => (i % 2 ? a : [...a, [w, l[i + 1]]]), []));
const STERKNL = Object.fromEntries(('beginnen begon begonnen begonnen|blijven bleef bleven gebleven|breken brak braken gebroken|doen deed deden gedaan|dragen droeg droegen gedragen|drinken dronk dronken gedronken|eten at aten gegeten|gaan ging gingen gegaan|geven gaf gaven gegeven|helpen hielp hielpen geholpen|houden hield hielden gehouden|kiezen koos kozen gekozen|kijken keek keken gekeken|komen kwam kwamen gekomen|laten liet lieten gelaten|lezen las lazen gelezen|liggen lag lagen gelegen|lopen liep liepen gelopen|nemen nam namen genomen|rijden reed reden gereden|roepen riep riepen geroepen|ruiken rook roken geroken|schieten schoot schoten geschoten|schijnen scheen schenen geschenen|schrijven schreef schreven geschreven|schrikken schrok schrokken geschrokken|slapen sliep sliepen geslapen|sluiten sloot sloten gesloten|snijden sneed sneden gesneden|springen sprong sprongen gesprongen|staan stond stonden gestaan|vallen viel vielen gevallen|vergeten vergat vergaten vergeten|verlaten verliet verlieten verlaten|verliezen verloor verloren verloren|vinden vond vonden gevonden|vliegen vloog vlogen gevlogen|winnen won wonnen gewonnen|worden werd werden geworden|zien zag zagen gezien|zingen zong zongen gezongen|zitten zat zaten gezeten|zwemmen zwom zwommen gezwommen').split('|').map(r => { const [w, ...v] = r.split(' '); return [w, v]; }));
const VOORVOEGSEL = new Set('beantwoorden bestellen betalen bezorgen gebruiken ontmoeten verbeteren verbouwen verhuizen versieren vertellen verwachten'.split(' '));
const ONREG = { zijn: 'ben bent ben is zijn was waren', hebben: 'heb hebt heb heeft hebben had hadden', willen: 'wil wilt wil wil willen wilde wilden', kunnen: 'kan kunt kun kan kunnen kon konden', zullen: 'zal zult zul zal zullen zou zouden', mogen: 'mag mag mag mag mogen mocht mochten', zeggen: 'zeg zegt zeg zegt zeggen zei zeiden', kopen: 'koop koopt koop koopt kopen kocht kochten', brengen: 'breng brengt breng brengt brengen bracht brachten', zoeken: 'zoek zoekt zoek zoekt zoeken zocht zochten' };
const ONREGCODE = ['tt-ik', 'tt-jij', 'tt-jij-achter', 'tt-hij', 'tt-mv', 'vt-ev', 'vt-mv'];
const wwNl = z => { const w = (inf(z) || z.split(' ')[0]).split(',')[0].trim(); if (!IK[w] && !ONREG[w]) zeg(`werkwoord onbekend in de controle: ${w} (${z})`); return w; };
const fok = w => { const st = w.slice(0, -2); return st.endsWith('ch') || 'txfksp'.includes(st.slice(-1)); };
const zwakVt = (w, mv) => IK[w] + (fok(w) ? 'te' : 'de') + (mv ? 'n' : '');
const ikT = w => IK[w].endsWith('t') ? IK[w] : IK[w] + 't';
const NL = {
  'nederlands/pv-tegenwoordige-tijd': (z, r, s) => { if (s.id === 'klik') return undefined; const w = wwNl(z), ik = IK[w] || '';
    if ((r === 'dt') !== ik.endsWith('d') && ['t', 'dt'].includes(r)) return '(regel t/dt past niet bij de ik-vorm)'; if (r === 'al-t' && !ik.endsWith('t')) return '(ik-vorm eindigt niet op t)';
    return { ik, 'jij-achter': ik, t: ikT(w), dt: ikT(w), 'al-t': ik, mv: w }[r]; },
  'nederlands/sterk-zwak': (z, r, s) => { if (s.id === 'klik') return undefined; const w = wwNl(z); if ((r === 'sterk') !== !!STERKNL[w]) return '(sterk/zwak klopt niet met de woordenlijst)'; return s.id === 'kies' ? r : r === 'sterk' ? STERKNL[w][0] : zwakVt(w, false); },
  'nederlands/verleden-tijd-zwak': (z, r, s, a) => { if (s.id === 'klik') return undefined; const w = wwNl(z); if (STERKNL[w]) return '(sterk werkwoord in zwak lab)';
    const mv = r === 'vz' ? a.endsWith('n') : r.endsWith('n'); if (r === 'vz' ? !/[vz]en$/.test(w) : (r.startsWith('te') !== fok(w))) return '(regel past niet bij ’t ex-fokschaap)'; return zwakVt(w, mv); },
  'nederlands/verleden-tijd-sterk': (z, r, s) => { if (s.id === 'klik') return undefined; const w = wwNl(z), v = STERKNL[w]; if (!v) return '(geen sterk werkwoord)'; if (r === 'dt' && !/[dt]$/.test(v[0])) return '(dt-regel, maar geen d of t)'; return r === 'mv' ? v[1] : v[0]; },
  'nederlands/onregelmatige-werkwoorden': (z, r, s) => { if (s.id === 'klik') return undefined; const w = wwNl(z); if (!ONREG[w]) return '(geen onregelmatig werkwoord)'; if (/verleden tijd/.test(z) !== r.startsWith('vt')) return '(tijd past niet bij regel)'; return ONREG[w].split(' ')[ONREGCODE.indexOf(r)]; },
  'nederlands/voltooid-deelwoord': (z, r, s) => { if (s.id === 'klik') return undefined; const w = wwNl(z); if (STERKNL[w]) return r === 'vd-sterk' ? STERKNL[w][2] : '(sterk werkwoord)'; if (r === 'vd-sterk') return '(zwak werkwoord)';
    if ((r === 'vd-voor') !== VOORVOEGSEL.has(w)) return '(voorvoegsel klopt niet)'; const ik = IK[w], eind = fok(w) ? 't' : 'd'; if (r !== 'vd-voor' && r !== 'vd-' + eind) return '(d/t-regel klopt niet)'; return (VOORVOEGSEL.has(w) ? '' : 'ge') + ik + (ik.endsWith(eind) ? '' : eind); }
};

// ---------- Frans: imparfait en passé composé ----------
// Persoon uit het onderwerp vlak voor het gat; een zelfstandig naamwoord telt als il of ils (lidwoord of bezittelijk woord in het meervoud).
const persoonFr = z => { const v = z.split('___')[0].split(/, | et /).pop().trim().toLowerCase(), w = v.split(' ').pop();
  return { je: 'je', "j'": 'je', tu: 'tu', il: 'il', elle: 'il', on: 'il', nous: 'nous', vous: 'vous', ils: 'ils', elles: 'ils' }[w] || (/^(les|mes|des) /.test(v) ? 'ils' : 'il'); };
const NOUSSTAM = { aller: 'all', avoir: 'av', boire: 'buv', choisir: 'choisiss', devoir: 'dev', dormir: 'dorm', 'écrire': 'écriv', faire: 'fais', finir: 'finiss', lire: 'lis', pleuvoir: 'pleuv', pouvoir: 'pouv', prendre: 'pren', venir: 'ven', vouloir: 'voul', attendre: 'attend', perdre: 'perd', partir: 'part', 'être': 'ét' };
function imparfait(z, persoon, regel) {
  const v = inf(z), p = persoonFr(z), uit = fr('ais ais ait ions iez aient')[p];
  if (persoon && persoon !== p) return `(onderwerp is ${p}, regel ${persoon})`;
  if (regel && (regel === 'etre') !== (v === 'être')) return '(regel être past niet)';
  if (regel && (regel === 'ger') !== /[gc]er$/.test(v)) return '(regel -ger/-cer past niet)';
  let st = NOUSSTAM[v] || (v.endsWith('er') ? v.slice(0, -2) : `(stam onbekend: ${v})`);
  if (uit[0] === 'a') st = st.replace(/g$/, 'ge').replace(/c$/, 'ç');
  return st + uit;
}
const VDFR = { perdre: 'perdu', 'être': 'été', avoir: 'eu', partir: 'parti' }, METETRE = ['arriver', 'entrer', 'partir', 'aller'];
function passeCompose(z) {
  const v = inf(z), p = persoonFr(z), vd = VDFR[v] || (v.endsWith('er') ? v.slice(0, -2) + 'é' : `(voltooid deelwoord onbekend: ${v})`);
  if (!METETRE.includes(v)) return `${fr('ai as a avons avez ont')[p]} ${vd}`;
  const vrouw = /(elle|une [a-zé]+|ma [a-zœé]+) ___/.test(z);
  return `${fr('suis es est sommes êtes sont')[p]} ${vd}${vrouw ? 'e' : ''}${p === 'ils' ? 's' : ''}`;
}

// ---------- Frans bovenbouw: tegenwoordige tijd, toekomst, wederkerend ----------
const PRES = Object.fromEntries('pouvoir:peux peux peut pouvons pouvez peuvent|vouloir:veux veux veut voulons voulez veulent|devoir:dois dois doit devons devez doivent|savoir:sais sais sait savons savez savent|prendre:prends prends prend prenons prenez prennent|venir:viens viens vient venons venez viennent|mettre:mets mets met mettons mettez mettent|dire:dis dis dit disons dites disent|ouvrir:ouvre ouvres ouvre ouvrons ouvrez ouvrent|offrir:offre offres offre offrons offrez offrent|connaître:connais connais connaît connaissons connaissez connaissent|croire:crois crois croit croyons croyez croient|vivre:vis vis vit vivons vivez vivent|servir:sers sers sert servons servez servent'.split('|').map(x => { const [v, r] = x.split(':'); return [v, fr(r)]; }));
const FUT = { 'être': 'ser', avoir: 'aur', aller: 'ir', faire: 'fer', pouvoir: 'pourr', vouloir: 'voudr', devoir: 'devr', savoir: 'saur', venir: 'viendr', voir: 'verr' };
const futStam = v => FUT[v] || (v.endsWith('re') ? v.slice(0, -1) : v);
const VDR = { "s'endormir": 'endormi' };
const wed = (z, r) => { const v = inf(z); if (!v || r === 'ontk') return undefined; const p = persoonFr(z.replace(/ (vais|vas|va|allons|allez|vont|veux|veut|voulons|voulez|veulent|dois|doit|devons|devez|doivent|peux|peut|pouvons|pouvez|peuvent)( pas)? ___/, ' ___').replace('Je ne ___', 'Je ___')), kaal = v.replace(/^s(e |')/, '');
  if (r === 'inf') { const k = klinkerFr(kaal), n = fr('me te se nous vous se')[p]; return (k && n.length === 2 ? n[0] + "'" : n + ' ') + kaal; }
  return `${r.endsWith('mv') ? 'se sont' : "s'est"} ${VDR[v] || kaal.slice(0, -2) + 'é'}${{ m: '', v: 'e', mmv: 's', vmv: 'es' }[r]}`; };

// ---------- Duits: naamvallen en verleden tijd ----------
const LETTER = { nom: { m: 'er', v: 'e', o: 'es', mv: 'e' }, akk: { m: 'en', v: 'e', o: 'es', mv: 'e' }, dat: { m: 'em', v: 'er', o: 'em', mv: 'en' } };   // uitgang van dieser per naamval
const lidw = u => ({ er: 'der', e: 'die', es: 'das', en: 'den', em: 'dem' })[u];
const ges = z => (z.match(/\((m|v|o|mv)\)/) || [])[1], haak = z => [...z.matchAll(/\(([^)]+)\)/g)].pop()?.[1];
const alsBegin = (z, w) => /^___/.test(z) ? w[0].toUpperCase() + w.slice(1) : w;
const STAMVORM = Object.fromEntries('fahren fuhr gefahren a|schwimmen schwamm geschwommen i|bleiben blieb geblieben ei|lesen las gelesen e|sehen sah gesehen e|steigen stieg gestiegen ei|fallen fiel gefallen a|singen sang gesungen i|finden fand gefunden i|kommen kam gekommen eigen|nehmen nahm genommen e|fliegen flog geflogen ie|schreiben schrieb geschrieben ei|gehen ging gegangen eigen|schlafen schlief geschlafen a|helfen half geholfen e|verlieren verlor verloren ie|stehen stand gestanden eigen|tun tat getan eigen'.split('|').map(r => { const [i, ...v] = r.split(' '); return [i, v]; }));
const TRAP = Object.fromEntries('stark stärker um|kalt kälter um|klein kleiner er|schwierig schwieriger er|bequem bequemer er|gut besser onr|viel mehr onr|gern lieber onr|hoch höher onr|jung jünger um|warm wärmsten sup|billig billigsten sup|lang längsten sup'.split('|').map(r => { const [w, v, g] = r.split(' '); return [w, [v, g]]; }));

// Per lab: geeft het verwachte antwoord (of undefined als er niets te controleren is).
const VERWACHT = {
  ...NL,
  'engels/to-be': (z, r) => ({ i: 'am', ev: 'is', mv: 'are' })[r],
  'engels/a-an': (z, r) => r.endsWith('an') ? 'an' : 'a',
  'frans/lidwoorden': (z, r, s) => s.id === 'kies' ? { m: 'le', v: 'la', kl: "l'", mv: 'les' }[r] : { m: 'un', v: 'une', mv: 'des' }[r],
  'frans/etre': (z, r) => fr('suis es est sommes êtes sont')[r],
  'frans/avoir': (z, r) => fr('ai as a avons avez ont')[r],
  'frans/werkwoorden-er': (z, r, s) => s.id === 'vul' ? inf(z).slice(0, -2) + fr('e es e ons ez ent')[r] : undefined,
  'frans/aller-faire': (z, r) => (inf(z) === 'aller' ? fr('vais vas va allons allez vont') : fr('fais fais fait faisons faites font'))[r],
  'frans/ontkenning': (z, r, s) => s.id === 'kies' ? (klinkerFr(z.split('___ ')[1]) ? "n'" : 'ne') : (klinkerFr(inf(z)) ? `n'${inf(z)} pas` : `ne ${inf(z)} pas`),
  'frans/futur-proche': (z, r, s) => s.id === 'klik' ? undefined : fr('vais vas va allons allez vont')[r] + (s.id === 'vul' ? ' ' + inf(z) : ''),
  'frans/bijvoeglijk-naamwoord': (z, r, s) => { if (s.id === 'klik') return undefined; const b = inf(z); if (r === 'gelijk') return b.endsWith('e') ? b : '(gelijk past niet)'; return b.endsWith('e') ? '(eindigt op -e)' : b + { m: '', v: 'e', mmv: 's', vmv: 'es' }[r]; },
  'frans/bezittelijk': (z, r, s) => { if (s.id === 'klik') return undefined; const c = z.match(/\((mijn|jouw|zijn|haar|onze|jullie|hun)\)/)[1], T = { mijn: ['mon', 'ma', 'mes'], jouw: ['ton', 'ta', 'tes'], zijn: ['son', 'sa', 'ses'], haar: ['son', 'sa', 'ses'], onze: ['notre', 'notre', 'nos'], jullie: ['votre', 'votre', 'vos'], hun: ['leur', 'leur', 'leurs'] }[c]; const lang = ['onze', 'jullie', 'hun'].includes(c); if (lang !== (r === 'ev' || (lang && r === 'mv'))) return '(regel past niet bij het woord)'; return { m: T[0], kl: T[0], v: T[1], ev: T[0], mv: T[2] }[r]; },
  'frans/meervoud': (z, r, s) => { if (s.id !== 'vul') return undefined; const b = inf(z); return r === 's' ? b + 's' : r === 'x' ? (/(eau|eu)$/.test(b) ? b + 'x' : '(geen -eau/-eu)') : r === 'aux' ? (b.endsWith('al') ? b.slice(0, -2) + 'aux' : '(geen -al)') : (/[sxz]$/.test(b) ? b : '(eindigt niet op s/x/z)'); },
  'frans/imparfait': (z, r, s) => s.id === 'klik' ? undefined : imparfait(z, ['etre', 'ger'].includes(r) ? undefined : r, r),
  'frans/passe-compose-imparfait': (z, r, s) => s.id === 'klik' ? undefined : ['gebeurtenis', 'reeks'].includes(r) ? passeCompose(z) : imparfait(z),
  'frans/werkwoorden-ir-re': (z, r, s) => { if (s.id === 'klik') return undefined; const v = inf(z), p = persoonFr(z), mv = ['nous', 'vous', 'ils'].includes(p); if (r !== `${v.slice(-2)}_${mv ? 'mv' : 'ev'}`) return '(regel past niet)'; return v.slice(0, -2) + fr(v.endsWith('ir') ? 'is is it issons issez issent' : 's s - ons ez ent')[p].replace('-', ''); },
  'frans/onregelmatig-1': (z, r, s) => s.id === 'klik' ? undefined : r !== inf(z) ? '(regel past niet)' : PRES[r][persoonFr(z)],
  'frans/onregelmatig-2': (z, r, s) => s.id === 'klik' ? undefined : r !== inf(z) ? '(regel past niet)' : PRES[r][persoonFr(z)],
  'frans/futur-simple': (z, r, s) => { if (s.id === 'klik') return undefined; const v = inf(z); if (r !== (FUT[v] ? 'onr' : v.endsWith('re') ? 're' : 'heel')) return '(regel past niet)'; return futStam(v) + fr('ai as a ons ez ont')[/Il y ___/.test(z) ? 'il' : persoonFr(z)]; },
  'frans/conditionnel': (z, r, s) => { if (s.id === 'klik') return undefined; const v = inf(z), p = persoonFr(z.replace(' te ___', ' ___')); return futStam(v) + fr(r === 'toekomst' ? 'ai as a ons ez ont' : 'ais ais ait ions iez aient')[p]; },
  'frans/wederkerend-verleden': (z, r, s) => s.id === 'klik' ? undefined : wed(z, r),
  'frans/vergelijken': (z, r, s, a) => { if (s.id === 'klik') return undefined; const t = (z.match(/\(([+−=*])/) || [])[1], w = { '+': ['plus', 'meilleur', 'mieux'], '−': ['moins'], '=': ['aussi', 'autant'], '*': ['le ', 'la ', 'les '] }[t]; return !w || !w.some(x => a.startsWith(x)) ? `(teken ${t} past niet)` : (r === 'top') !== (t === '*') || (r === 'beter') !== /meilleur|mieux/.test(a) && r !== 'top' ? '(regel past niet)' : undefined; },
  'frans/voorzetsels-landen': (z, r, s) => s.id === 'klik' ? undefined : { stad: 'à', v: 'en', kl: 'en', m: 'au', mv: 'aux' }[r],
  'frans/voorwerp': (z, r, s) => s.id === 'klik' ? undefined : { le: 'le', la: 'la', les: 'les', kl: "l'", lui: 'lui', leur: 'leur' }[r],
  'frans/qui-que': (z, r, s) => s.id === 'klik' ? undefined : { qui: 'qui', que: 'que', qu: "qu'" }[r],
  'frans/wat-vertalen': (z, r, s, a) => s.id === 'klik' ? undefined : r === 'quel' ? (/^quel(le)?s?$/.test(a) ? undefined : '(geen quel)') : { ond: "qu'est-ce qui", lv: "qu'est-ce que", inv: 'que', quoi: 'quoi' }[r],
  'frans/passe-compose-avoir': (z, r, s) => { if (s.id === 'klik') return undefined; if (s.id === 'kies') return fr('ai as a avons avez ont')[r]; const v = inf(z), O = { faire: 'fait', prendre: 'pris', voir: 'vu', avoir: 'eu', 'être': 'été', boire: 'bu', lire: 'lu', mettre: 'mis', dire: 'dit', 'écrire': 'écrit' }; return O[v] ? (r === 'onr' ? O[v] : '(onregelmatig)') : v.endsWith('er') ? (r === 'er' ? v.slice(0, -2) + 'é' : '(regel er)') : (r === 'ir' ? v.slice(0, -1) : '(regel ir)'); },
  'frans/passe-compose-etre': (z, r, s) => { if (s.id === 'klik') return undefined; const P = { aller: 'allé', venir: 'venu', arriver: 'arrivé', partir: 'parti', entrer: 'entré', sortir: 'sorti', monter: 'monté', descendre: 'descendu', rester: 'resté', tomber: 'tombé', rentrer: 'rentré', retourner: 'retourné' }; return P[inf(z)] + { m: '', v: 'e', mmv: 's', vmv: 'es' }[r]; },
  'frans/delend-lidwoord': (z, r, s) => s.id === 'klik' ? undefined : { m: 'du', v: 'de la', kl: "de l'", mv: 'des' }[r],
  'frans/a-de-lidwoord': (z, r, s) => s.id === 'klik' ? undefined : s.id === 'kies' ? { m: 'au', v: 'à la', kl: "à l'", mv: 'aux' }[r] : { m: 'du', v: 'de la', kl: "de l'", mv: 'des' }[r],
  'frans/wederkerend': (z, r, s) => { if (s.id === 'klik') return undefined; const pr = fr('me te se nous vous se')[r]; if (s.id === 'kies') return pr; const v = inf(z).replace(/^s(e |')/, ''), vorm = v.slice(0, -2) + fr('e es e ons ez ent')[r]; return (klinkerFr(v) && pr.length === 2 ? pr[0] + "'" : pr + ' ') + vorm; },
  'duits/lidwoorden': (z, r, s) => s.id === 'kies' ? { m: 'der', v: 'die', o: 'das', mv: 'die' }[r] : { m: 'ein', v: 'eine', o: 'ein' }[r],
  'duits/nominativ-akkusativ': (z, r, s) => { if (s.id === 'klik') return undefined; const m = z.match(/\((m|v|o|mv)\)/)[1]; if ((r === 'akk_m') !== (m === 'm' && r !== 'nom')) return '(regel past niet bij geslacht)'; const hoofd = t => /^___/.test(z) ? t[0].toUpperCase() + t.slice(1) : t; return s.id === 'kies' ? hoofd(r === 'akk_m' ? 'den' : { m: 'der', v: 'die', o: 'das', mv: 'die' }[m]) : (r === 'akk_m' ? 'einen' : { m: 'ein', v: 'eine', o: 'ein' }[m]); },
  'duits/dativ': (z, r, s) => { if (s.id === 'klik') return undefined; if (z.match(/\((m|v|o|mv)\)/)[1] !== r) return '(geslacht past niet bij regel)'; return s.id === 'kies' ? { m: 'dem', v: 'der', o: 'dem', mv: 'den' }[r] : { m: 'einem', v: 'einer', o: 'einem' }[r]; },
  'duits/voorzetsels-vaste-naamval': (z, r, s) => { if (s.id === 'klik') return undefined; const voor = / entlang\./.test(z) ? 'entlang' : / entgegen\./.test(z) ? 'entgegen' : / vorbei\./.test(z) ? 'vorbei' : z.split(' ___')[0].split(' ').pop().toLowerCase(), nv = ['für', 'ohne', 'durch', 'gegen', 'um', 'entlang'].includes(voor) ? 'akk' : ['mit', 'aus', 'nach', 'bei', 'von', 'seit', 'außer', 'gegenüber', 'entgegen', 'vorbei'].includes(voor) ? 'dat' : '?'; if (nv !== r) return `(voorzetsel ${voor} hoort bij ${nv})`; const m = z.match(/\((m|v|o)\)/)[1]; return r === 'akk' ? { m: 'den', v: 'die', o: 'das' }[m] : { m: 'dem', v: 'der', o: 'dem' }[m]; },
  'duits/keuzevoorzetsels': (z, r, s) => { if (s.id === 'klik') return undefined; if (z === 'Die Kinder laufen ___ Park (m).') return r === 'wo' ? 'im' : 'in den'; const m = z.match(/\((m|v|o)\)/)[1]; return r === 'wohin' ? { m: 'den', v: 'die', o: 'das' }[m] : { m: 'dem', v: 'der', o: 'dem' }[m]; },
  'duits/bezittelijk': (z, r, s) => { if (s.id === 'klik') return undefined; const st = { mijn: 'mein', jouw: 'dein', zijn: 'sein', haar: 'ihr', ons: 'unser', hun: 'ihr', jullie: 'euer', uw: 'Ihr' }[z.match(/\((mijn|jouw|zijn|haar|ons|jullie|hun|uw)\)/)[1]], m = z.match(/\((m|v|o|mv)\)/)[1]; if (r.startsWith('v_mv') !== ['v', 'mv'].includes(m) || (r === 'v_mv_euer') !== (st === 'euer' && m !== 'm' && m !== 'o')) return '(regel past niet bij geslacht)'; return r === 'v_mv_euer' ? 'eure' : st + (r === 'v_mv' ? 'e' : ''); },
  'duits/persoonlijke-voornaamwoorden': (z, r, s) => { if (s.id === 'klik') return undefined; const c = z.match(/\((ik|jij|hij|zij, meervoud|zij|wij|jullie|u)\)/)[1], T = { ik: ['ich', 'mich', 'mir'], jij: ['du', 'dich', 'dir'], hij: ['er', 'ihn', 'ihm'], zij: ['sie', 'sie', 'ihr'], wij: ['wir', 'uns', 'uns'], jullie: ['ihr', 'euch', 'euch'], 'zij, meervoud': ['sie', 'sie', 'ihnen'], u: ['Sie', 'Sie', 'Ihnen'] }[c]; return T[['nom', 'akk', 'dat'].indexOf(r)]; },
  'duits/perfekt': (z, r, s) => { if (s.id !== 'vul') return undefined; const v = inf(z), ST = { essen: 'gegessen', sehen: 'gesehen', gehen: 'gegangen', kommen: 'gekommen', fahren: 'gefahren', trinken: 'getrunken', schreiben: 'geschrieben', lesen: 'gelesen', finden: 'gefunden', bleiben: 'geblieben', nehmen: 'genommen', schlafen: 'geschlafen', helfen: 'geholfen', sprechen: 'gesprochen', laufen: 'gelaufen', fliegen: 'geflogen' }; if (ST[v]) return r === 'sterk' ? ST[v] : '(sterk werkwoord)'; const st = v.slice(0, -2); return r === 'zwak' ? 'ge' + st + (/[td]$/.test(st) ? 'et' : 't') : '(zwak werkwoord)'; },
  'duits/praeteritum-sein-haben': (z, r, s) => s.id === 'klik' ? undefined : (inf(z) === 'sein' ? de('war warst war waren wart waren') : de('hatte hattest hatte hatten hattet hatten'))[r],
  'duits/meervoud': (z, r, s) => { if (s.id !== 'vul') return undefined; const M = { Hund: ['Hunde', 'e'], Kind: ['Kinder', 'er'], Lampe: ['Lampen', 'n'], Auto: ['Autos', 's'], Lehrer: ['Lehrer', 'gelijk'], Buch: ['Bücher', 'er'], Tisch: ['Tische', 'e'], Schwester: ['Schwestern', 'n'], Foto: ['Fotos', 's'], Fenster: ['Fenster', 'gelijk'], Haus: ['Häuser', 'er'], Freund: ['Freunde', 'e'], Blume: ['Blumen', 'n'], Handy: ['Handys', 's'], Apfel: ['Äpfel', 'gelijk'], Bild: ['Bilder', 'er'], Stuhl: ['Stühle', 'e'], Frage: ['Fragen', 'n'], Park: ['Parks', 's'], Bruder: ['Brüder', 'gelijk'] }[inf(z)]; return M && M[1] === r ? M[0] : '(woord of regel onbekend)'; },
  'duits/nicht-kein': (z, r, s, a) => { if (s.id === 'klik') return undefined; if ((r === 'nicht') !== (a === 'nicht')) return '(regel past niet bij antwoord)'; if (s.id === 'vul' && r === 'kein') return { m: 'kein', o: 'kein', v: 'keine', mv: 'keine' }[(z.match(/\((m|v|o|mv)\)/) || [])[1]]; return a; },
  'duits/getallen-en-data': (z, r, s) => { if (s.id === 'klik') return undefined; const n = +inf(z).replace('.', ''), soort = / der ___/.test(z) ? 'rang' : /\bam ___/i.test(z) ? 'datum' : n < 20 ? 'klein' : n < 100 ? 'tien' : 'groot'; if (soort !== r) return `(regel ${soort} verwacht)`; return soort === 'rang' ? rang(n) + 'e' : soort === 'datum' ? rang(n) + 'en' : getal(n).replace(/^ein(hundert|tausend)/, '$1'); },
  'duits/kloktijden': (z, r, s) => { if (s.id === 'klik') return undefined; const [u, m] = inf(z).split('.').map(Number), soort = !/^Es ist/.test(z) ? 'um' : m === 0 ? 'heel' : m === 30 ? 'half' : m % 30 === 15 ? 'kwart' : m === 25 || m === 35 ? 'bijhalf' : 'nach'; if (soort !== r) return `(regel ${soort} verwacht)`; return (soort === 'um' ? 'um ' : '') + omgangstaal(u, m); },
  'duits/vraagwoorden': (z, r, s, a) => { if (s.id === 'klik') return undefined; if (r !== 'welk') return s.id === 'vul' && inf(z) !== { wer: 'wie', was: 'wat', wann: 'wanneer', warum: 'waarom', wie: 'hoe', wo: 'waar', wohin: 'waarheen', woher: 'waarvandaan' }[r] ? '(Nederlands woord past niet)' : r; const g = (z.match(/\((m|v|o)\)/) || [])[1]; return g ? { m: 'welcher', v: 'welche', o: 'welches' }[g] : undefined; },
  'duits/geslacht-regels': (z, r, s) => { if (s.id === 'klik') return undefined; const w = z.split(' ')[1], P = { die_uit: /(ung|heit|keit|schaft|tion|tät|ei)$/, die_e: /e$/, die_in: /in$/, das_klein: /(chen|lein)$/, das_ww: /en$/, das_uit: /(um|ment)$/, der_tijd: /(tag|woch|ar|ling|er|st)$/, der_weer: /(en|m|ee)$/, der_man: /(er|ling|ismus|or)$/ }; return P[r].test(w) ? r.split('_')[0] : '(uitgang past niet bij regel)'; },
  'duits/hoofdletters-umlaut': (z, r, s, a) => s.id !== 'vul' ? undefined : a.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss') === inf(z) ? undefined : '(antwoord past niet bij het woord tussen haakjes)',
  'duits/werden': (z, r, s) => { if (s.id === 'klik') return undefined; if (r === 'deel') return s.id === 'vul' ? 'geworden' : undefined; const [p, v] = r.split('_'); if (s.id === 'vul' && inf(z) !== (v ? 'vroeger' : 'nu')) return '(tijd past niet)'; return de(v ? 'wurde wurdest wurde wurden wurdet wurden' : 'werde wirst wird werden werdet werden')[p]; },
  'duits/sein-haben': (z, r) => (inf(z) === 'sein' ? de('bin bist ist sind seid sind') : de('habe hast hat haben habt haben'))[r],
  'duits/praesens': (z, r, s) => { if (s.id !== 'vul') return undefined; const v = inf(z), l = /e[lr]n$/.test(v), st = l ? v.slice(0, -1) : v.slice(0, -2), [p, soort] = r.split('_');
    const verw = l ? (['ich', 'wir', 'sie'].includes(p) ? (/eln$/.test(v) ? 'l' : 'r') : undefined) : /[td]$/.test(st) && ['du', 'er', 'ihr'].includes(p) ? 'e' : /(ffn|chn|gn|dn|tm)$/.test(st) && ['du', 'er', 'ihr'].includes(p) ? 'n' : /[sßz]$/.test(st) && p === 'du' ? 's' : undefined;
    if (soort !== verw) return `(regel ${verw} verwacht)`; if (l) return p === 'ich' ? (soort === 'l' ? st.slice(0, -2) + 'le' : st + 'e') : st + de('e st t n t n')[p];
    return st + (['e', 'n'].includes(soort) ? 'e' : '') + (soort === 's' ? 't' : de('e st t en t en')[p]); },
  'duits/sterke-werkwoorden': (z, r, s, a) => { if (s.id !== 'vul') return undefined; const v = inf(z), [du, er] = STERK[v].split(' '); if (r === 'geen') return [v.slice(0, -2) + 'e', v, v.slice(0, -2) + 't'].includes(a) ? a : '(geen wissel verwacht)'; if (r !== STERKREGEL[v]) return '(regel past niet bij werkwoord)'; return /^(Du|___ du) /.test(z) ? du : er; },
  'duits/modale-werkwoorden': (z, r, s) => { if (s.id === 'klik' || r === 'moeten') return undefined; const v = inf(z); return (v === 'möchten') === r.endsWith('_m') ? MODAAL[v][r.split('_')[0]] : '(regel möchte past niet)'; },
  'duits/praeteritum-regelmatig': (z, r, s, a) => { if (s.id !== 'vul') return undefined; const v = inf(z), MENG = { denken: 'dach', bringen: 'brach', kennen: 'kann', nennen: 'nann', rennen: 'rann' }, l = /e[lr]n$/.test(v), st = MENG[v] || (l ? v.slice(0, -1) : v.slice(0, -2)), e = !MENG[v] && /([td]|ffn|chn|gn)$/.test(st);
    if ((r === 'meng') !== !!MENG[v] || (r === 'e') !== e) return '(regel past niet bij werkwoord)'; const basis = st + (e ? 'e' : '') + 'te', uit = { ev: '', du: 'st', mv: 'n', ihr: 't' }[r]; return uit !== undefined ? basis + uit : ['', 'st', 'n', 't'].some(u => a === basis + u) ? undefined : `(${basis}…)`; },
  'duits/praeteritum-modaal': (z, r, s, a) => { if (s.id !== 'vul') return undefined; const v = inf(z), st = { können: 'konn', müssen: 'muss', dürfen: 'durf', sollen: 'soll', wollen: 'woll', mögen: 'moch', wissen: 'wuss' }[v]; if ((r === 'mocht') !== (v === 'mögen') || (r === 'wusst') !== (v === 'wissen')) return '(regel past niet)'; const uit = { ev: 'te', du: 'test', mv: 'ten', ihr: 'tet' }[r]; return uit ? st + uit : ['te', 'test', 'ten', 'tet'].some(u => a === st + u) ? undefined : `(${st}…)`; },
  'duits/sterke-werkwoorden-vormen': (z, r, s, a) => { if (s.id !== 'vul') return undefined; const [toen, deel, g] = STAMVORM[inf(z)] || []; if (g !== r) return '(patroon past niet)'; const hulpje = /\b(habe|hast|hat|haben|habt|bin|bist|ist|sind|seid)\b/i.test(z); return hulpje ? deel : ['', 'en'].includes(a.slice(toen.length)) && a.startsWith(toen) ? undefined : toen; },
  'duits/wuerde-haette': (z, r, s) => { if (s.id !== 'vul') return undefined; const st = { zou: 'würd', 'zou hebben': 'hätt', 'zou zijn': 'wär', 'zou kunnen': 'könnt' }[haak(z).replace('zouden', 'zou')], g = { würd: 'wuerde', hätt: 'haette', wär: 'waere', könnt: 'modaal' }[st]; if (g !== r) return '(regel past niet)';
    const w = z.replace(/^___ /, '').split(' '), p = /^(ich|du|wir|ihr|Sie)$/i.test(w[0]) ? w[0] : 'er', mv = /^Meine Eltern/.test(z); return alsBegin(z, st + (p === 'du' || p === 'Du' ? (st === 'wär' ? 'st' : 'est') : /^wir$/i.test(p) || p === 'Sie' || mv ? 'en' : /^ihr$/i.test(p) ? (st === 'wär' ? 't' : 'et') : 'e')); },
  'duits/naamval-kiezen': (z, r, s) => { const VZ = { ohne: 'akk', durch: 'akk', bei: 'dat', für: 'akk', mit: 'dat' }, nv = r === 'vz' ? VZ[(s.id === 'vul' ? z.split(' ___')[0].split(' ').pop() : (z.match(/\b(für|mit|bei|durch|ohne)\b/) || [])[1])?.toLowerCase()] : { ond: 'nom', ngd: 'nom', lv: 'akk', tijd: 'akk', mv: 'dat', ww: 'dat' }[r];
    return s.id === 'klik' ? undefined : s.id === 'kies' ? { nom: 'Nominativ', akk: 'Akkusativ', dat: 'Dativ' }[nv] : alsBegin(z, lidw(LETTER[nv][ges(z)])); },
  'duits/dieser-jeder-welcher': (z, r, s, a) => { if (s.id === 'klik') return undefined; const g = ges(z), [nv, k] = { nom_m: ['nom', 'm'], akk_m: ['akk', 'm'], o: ['nom', 'o'], v_mv: ['nom', 'v mv'], dat_mo: ['dat', 'm o'], dat_v: ['dat', 'v'], dat_mv: ['dat', 'mv'] }[r]; if (!k.split(' ').includes(g)) return '(geslacht past niet bij regel)'; const st = s.id === 'vul' ? haak(z).replace('-', '') : a.toLowerCase().match(/^(dies|jed|welch)/)[0]; return alsBegin(z, st + LETTER[nv][g]); },
  'duits/mein-kein-naamvallen': (z, r, s) => { if (s.id !== 'vul') return undefined; const g = ges(z), [u, k] = { nul: ['', 'm o'], akk_m: ['en', 'm'], v_mv: ['e', 'v mv'], dat_mo: ['em', 'm o'], dat_v: ['er', 'v'], dat_mv: ['en', 'mv'] }[r]; if (!k.split(' ').includes(g)) return '(geslacht past niet bij regel)'; return alsBegin(z, (haak(z) === 'euer' && u ? 'eur' : haak(z)) + u); },
  'duits/genitiv': (z, r, s, a) => { if (s.id !== 'vul') return undefined; const [l, w] = haak(z).replace(', mv', '').split(' '), mv = / mv/.test(haak(z).replace(',', '')); if (!w) return r === 'naam' ? l + 's' : '(naam verwacht)'; if (mv !== (r === 'mv') || (!mv && (l === 'die') !== (r === 'v'))) return '(regel past niet)'; return l === 'die' ? `der ${w}` : `des ${w}${{ mo: 's', es: 'es', n: 'n' }[r]}`.replace('Studentn', 'Studenten'); },
  'duits/bijvoeglijk-na-der': (z, r, s) => { if (s.id === 'klik') return undefined; const g = ges(z), k = { e_nom: 'm v o', e_akk: 'v o', en_akk: 'm', en_dat: 'm v o mv', en_mv: 'mv' }[r]; if (!k.split(' ').includes(g) || (r === 'en_akk') !== (/\bden ___/i.test(z) && g === 'm') || (r === 'en_dat') !== (/\bdem ___/i.test(z) || /\bder ___/i.test(z) && g === 'v' || /\bden ___/i.test(z) && g === 'mv')) return '(regel past niet bij lidwoord en geslacht)'; return s.id === 'kies' ? undefined : haak(z).replace('-', '').replace('dunkel', 'dunkl') + (r.startsWith('en') ? 'en' : 'e'); },
  'duits/bijvoeglijk-na-ein': (z, r, s) => { if (s.id === 'klik') return undefined; const g = ges(z), voor = z.split(' ___')[0].split(' ').pop(), k = { er: 'm', es: 'o', e: 'v', en_akk: 'm', en_dat: 'm v o', en_mv: 'mv' }[r], kaal = /(ein|unser)$/i.test(voor); if (!k.split(' ').includes(g) || kaal !== ['er', 'es'].includes(r) || (r === 'en_akk') !== /einen$/i.test(voor) || (r === 'en_dat') !== /(einem|einer)$/i.test(voor)) return '(regel past niet)'; return s.id === 'kies' ? undefined : haak(z) + r.split('_')[0]; },
  'duits/vergelijken': (z, r, s) => { if (s.id !== 'vul') return undefined; const h = haak(z); if (h === 'als of wie?') return /\bso\b/.test(z) ? 'wie' : 'als'; if (r === 'wie') return h; if (/ am ___/.test(z)) return h === 'klein' ? 'kleinsten' : TRAP[h][0]; return TRAP[h][1] === r ? TRAP[h][0] : '(regel past niet)'; },
  'duits/welk-voorzetsel': (z, r, s, a) => { if (s.id === 'klik') return undefined; if (r === 'huis') return / Hause/.test(z) ? undefined : '(geen Hause)'; const kort = { zum: 'zu', zur: 'zu', ins: 'in', ans: 'an' }[a] || a.split(' ')[0]; return kort === r ? undefined : '(regel past niet)'; },
  'duits/scheidbare-werkwoorden': (z, r, s, a) => { if (s.id === 'klik') return undefined; const v = inf(z), voor = a.split('+').pop(); return v.startsWith(voor) ? a : '(voorvoegsel past niet)'; }
};

for (const [vak, map] of [['engels', 'grammatica'], ['frans', 'grammatica'], ['duits', 'grammatica'], ['nederlands', 'spelling']]) for (const f of readdirSync(new URL(`${vak}/${map}/`, SITE)).filter(n => n.endsWith('.js') && !n.endsWith('.tatoeba.js') && !n.startsWith('schema-'))) {
  const id = `${vak}/${f.slice(0, -3)}`, L = (await import(new URL(`${vak}/${map}/${f}`, SITE))).default;
  for (const veld of ['wat', 'stappen', 'letop', 'voorbeelden']) if (!L.uitleg?.[veld]?.length) zeg(`${id}: uitleg.${veld} ontbreekt`);
  // Vier volledige mails ordenen is een kortere opdracht naast de drie keuzerondes.
  const aantalStappen = id === 'nederlands/zakelijke-email' ? 4 : 3;
  if (L.stappen.length !== aantalStappen || L.stappen.some(s => !['klik', 'kies', 'vul', 'orden'].includes(s.vorm)) || new Set(L.stappen.map(s => s.id)).size !== aantalStappen) zeg(`${id}: stappen`);
  // Zinnen uit Tatoeba (<lab>.tatoeba.js) gaan door dezelfde controles; ze tellen niet mee voor het minimum van eigen zinnen.
  const X = existsSync(new URL(`${vak}/${map}/${f.slice(0, -3)}.tatoeba.js`, SITE)) ? (await import(new URL(`${vak}/${map}/${f.slice(0, -3)}.tatoeba.js`, SITE))).default : {};
  for (const [sid, rij] of Object.entries(X)) { if (!L.stappen.some(s => s.id === sid)) zeg(`${id}: Tatoeba-stap '${sid}' bestaat niet`); for (const t of rij) if (t.length !== 5 || !t[1] || !Number.isInteger(t[2]) || !Number.isInteger(t[4]) || /[<>|]/.test(t[1] + t[3])) zeg(`${id}: Tatoeba-zin onvolledig: ${t}`); }
  for (const s of L.stappen) {
    const minimum = id === 'nederlands/zakelijke-email' && s.id === 'orden-mail' ? 4 : 20;
    if (s.zinnen.length < minimum && (s.eigen ??= s.zinnen.length) < minimum) zeg(`${id}/${s.id}: ${s.zinnen.length} zinnen (minstens ${minimum})`);
    s.zinnen = [...s.zinnen, ...(X[s.id] || []).map(t => t[0])];
    if (new Set(s.zinnen).size !== s.zinnen.length) zeg(`${id}/${s.id}: dubbele zin`);
    // Het leesteken aan het eind hoort niet bij een blokje (zie los() in taallab-zin.js).
    const blokjes = t => t.replace(/[.!?]+$/, '').split(' ').sort().join();
    for (const z of s.zinnen) {
      totaal++;
      const [zin, a, r, o] = z.split('|');
      if (!L.regels[r]) zeg(`${id}/${s.id}: regel '${r}' in: ${z}`);
      if (/\s[?!.,]/.test(zin) || /  /.test(zin)) zeg(`${id}: spatie voor leesteken of dubbele spatie: ${z}`);
      if (s.vorm === 'klik') { if (!zin.includes('[') || a) zeg(`${id}: klik ${z}`); continue; }
      if (s.vorm === 'orden') { if (zin.split(' ').length < 3 || zin.includes('___') || zin.includes('[')) zeg(`${id}: orden ${z}`); for (const alt of (a ? a.split('/') : [])) if (blokjes(alt.trim()) !== blokjes(zin)) zeg(`${id}: andere volgorde gebruikt andere woorden: ${z}`); continue; }
      const gaten = (zin.match(/___/g) || []).length, delen = (a || '').split('/')[0].split('+').length;
      if (!a || gaten !== delen) zeg(`${id}: gaten ${z}`);
      const op = o ? o.split(',') : s.opties;
      if (s.vorm === 'kies' && (!op || !op.includes(a) || new Set(op).size !== op.length)) zeg(`${id}: keuzes ${z}`);
      if (['frans/delend-lidwoord', 'frans/a-de-lidwoord', 'frans/lidwoorden'].includes(id)) { const m = (zin.match(/\((m|v|mv)\)/) || [])[1], na = zin.split('___ ')[1] || ''; if (m && ((m === 'mv') !== (r === 'mv') || (!(id === 'frans/lidwoorden' && s.id === 'vul') && (r === 'kl') !== (m !== 'mv' && klinkerFr(na))) || (r === 'm' && m !== 'm') || (r === 'v' && m !== 'v'))) zeg(`${id}: (m)/(v)/(mv) past niet bij regel of beginletter: ${z}`); }
      const verw = VERWACHT[id]?.(zin, r, s, a);
      const eerste = vak === 'nederlands' ? a.split('/')[0].toLowerCase() : vak === 'duits' ? a.split('/')[0] : a;   // Nederlands: eerste antwoord is de verzorgde vorm; hoofdletter vooraan telt niet
      if (verw !== undefined && verw !== eerste) zeg(`${id}/${s.id}: verwacht '${verw}', staat '${a}': ${z}`);
    }
  }
}
// Engels present simple: -s, -es, -ies of geen uitgang
{
  const L = (await import(new URL('engels/grammatica/present-simple-s.js', SITE))).default;
  for (const s of L.stappen.filter(x => x.vorm !== 'klik')) for (const z of s.zinnen) { const [, a, r] = z.split('|');
    if ((r === 'geen') === /s$/.test(a) && a !== 'miss') zeg(`present simple: ${z}`); if (r === 'es' && !a.endsWith('es')) zeg(`present simple -es: ${z}`); if (r === 'ies' && !a.endsWith('ies')) zeg(`present simple -ies: ${z}`); }
}
console.log(fout ? `${fout} fouten` : `Zinnen in orde (${totaal})`);
process.exit(fout ? 1 : 0);
