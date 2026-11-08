// Actuele codekoppelingen; de ontwerpcatalogus blijft ongewijzigd en niet actief.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {execFileSync} from 'node:child_process';
import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';import {generatorVersion} from '../../../site/wiskunde/rekenlab/versions.mjs';
const root=fileURLToPath(new URL('../../../',import.meta.url));
const catalog=JSON.parse(fs.readFileSync(path.join(root,'overdracht/rekenlab-vaardighedenbank-ontwerp/vaardigheden.json'))).skills;
const files=execFileSync('rg',['--files','bronnen/rekenlab','site/wiskunde/rekenlab'],{cwd:root,encoding:'utf8'}).trim().split('\n').sort();
const legacyGaps={
 'rk.g.010':'Tafel/contextuitkomst bewijst geen vertaling van rechthoekige ordening.',
 'rk.g.011':'Correctheid van tafelantwoord meet geen memoriseren of automatiseringssnelheid.',
 'rk.g.012':'a.mul beperkt zich tot tafelnetwerk; producten buiten tafelgebied ontbreken.',
 'rk.g.013':'a.divide toetst quotiënt, niet beide betekenissen verdelen/groeperen afzonderlijk.',
 'rk.g.014':'a.divide bevat geen brede deelprocedure buiten tafelgebied.',
 'rk.g.015':'Beide factorposities beschikbaar; geen strategie- of procedurebewijs.',
 'rk.g.016':'Exact q/r-contract beschikbaar voor positieve gehele delers; geen brede contextclaim.',
 'rk.g.017':'Contexten rest/capaciteit beschikbaar; volledige variatie van restbetekenissen niet bewezen.',
 'rk.g.019':'Begrensde product-/haakjesstructuren; geen volledige catalogusdekking.',
 'rk.g.020':'Numerieke contextuitkomst maakt zelfstandige modelkeuze niet apart observeerbaar.',
 'rk.g.021':'Enkelvoudige a.context-uitkomst bewijst geen zelfgekozen meerstappenplan.',
 'rk.g.024':'Strookmodel geeft gelijke delen vooraf; kiezen van het geheel is beperkt.',
 'rk.g.025':'Getallenlijn herkennen beschikbaar; zelfstandig plaatsen ontbreekt in deze breukroute.',
 'rk.g.026':'b.recognize herkent waarden boven één; beide omzettingsrichtingen niet zelfstandig bevraagd.',
 'rk.g.027':'Componenten en voorgeschreven noemer beschikbaar, zonder volledige curriculumclaim.',
 'rk.g.028':'Waarde en irreducibele notatie gecontroleerd; geen waargenomen factorstrategie.',
 'rk.g.029':'Vier vergelijkingsstructuren; geen strategieclaim uit eindantwoord.',
 'rk.g.030':'Ordening beschikbaar; expliciete gelijke-waardencontracten vragen aanvulling.',
 'rk.g.031':'Optellen/aftrekken beschikbaar met niet-negatieve uitkomsten; geen waargenomen eenheidsbegrip.',
 'rk.g.032':'Begrensde positieve breukbewerkingen; geen algemene getekende breukalgebra.',
 'rk.v.006':'b.quantity berekent een deel; discrete/continue betekenis niet volledig apart getoetst.',
 'rk.v.008':'b.quantity is deel-van; factor boven één en zelfstandige schaalfactorinterpretatie ontbreken.',
 'rk.b.001':'Begrensde tabellen; onregelmatige meetdatasets en eenheidsinterpretatie niet volledig getoetst.',
 'rk.b.002':'Verschil/extremum beschikbaar; conclusiebereik vraagt aanvullende vormen.',
 'rk.b.004':'Lineaire regelmatige tabellen; regelrechtvaardiging niet zelfstandig geobserveerd.',
 'rk.b.005':'Assen worden aangeboden/gevalideerd bij grafiek; schaalinterpreteren niet altijd primair.',
 'rk.b.007':'Punten plaatsen beschikbaar; grafiekbewijs wordt niet naar dit ID overgedragen.',
 'rk.b.008':'Alleen lineaire formules; catalogus beschrijft ruimer gegeven formules.',
 'rk.b.009':'c.fill vult tabel aan maar vraagt geen zelfstandige formuleproductie.',
 'rk.b.010':'Lineaire grafiekcomponenten beschikbaar; geen automatische centrale-ID-credit.',
 'rk.b.011':'Alleen lineaire grafiek; extrema bij niet-lineaire vormen ontbreken.',
 'rk.b.012':'Alleen lineair; periodiek gedrag ontbreekt (eerder fase38 F02).',
 'rk.b.013':'Lineaire waarde/verandering; geen volledige algemene intervalinterpretatie.'
};
const activeGaps={
 'rk.g.002':'Getalnaam kiezen is geen vrije spellingproductie.',
 'rk.g.005':'Aflezen en ontbrekend label; niet iedere vorm vraagt zelfstandig plaatsen.',
 'rk.g.008':'Eindantwoord observeert geen gekozen optelstrategie.',
 'rk.g.039':'Exacte som/verschil; uitlijnen van plaatswaarden niet waarneembaar uit eindantwoord.',
 'rk.g.043':'Bij kommagetalopdracht accepteert centrale getalcorrector ook oorspronkelijke breuk; decimale notatieproductie niet bewezen.',
 'rk.v.010':'Vier notaties worden numeriek getoetst; het kommagetalveld accepteert ook een breuk, dus notatieproductie is gedeeltelijk.',
 'rk.g.040':'Exact product; orde-van-groottecontrole niet altijd zelfstandig bevraagd.',
 'rk.g.042':'Schalen numeriek getoetst; zelf plaatswaarde-effect verklaren niet automatisch beoordeeld.',
 'rk.v.001':'Begrensde verhoudingsinterpretatie; vrije toelichting vraagt docent.',
 'rk.v.005':'Getalscriteria; vrije contextrechtvaardiging niet automatisch beoordeeld.',
 'rk.v.025':'Prijs/tariefvormen; overige samengestelde grootheden niet uitputtend.'
};
const candidates={
 'rk.g.018':['bronnen/rekenlab/optellen-aftrekken/rk-g-008-optellen.mjs','Voorgeschreven compensatie/herordening in g008-handig en g039-handig; herbruikbare overlap, geen zelfstandig eigenschappenbewijs of centrale credit.'],
 'rk.g.050':['bronnen/rekenlab/bouwronde2b/rk-g-040.mjs','Herbruikbare grootte-/afrondhulp; estimate rondt het exacte product af en bewijst geen schatting vóór exacte uitvoering.'],
 'rk.m.001':['bronnen/rekenlab/bouwronde4g/index.mjs','4G T1–T3; 4I T4 en docentgestuurde T5 in PR #349'],
 'rk.m.002':['bronnen/rekenlab/schatten-prototype/tasks.mjs','Open schattingen vereisen docentbeoordeling; geen automatische schattingsbeheersing.'],
 'rk.m.008':['bronnen/rekenlab/bouwronde4h/meetprecisie.mjs','T1-overlap uit .010; afzonderlijke .008-generator ontbreekt, geen dubbele credit.'],
 'rk.m.010':['bronnen/rekenlab/bouwronde4h/index.mjs','Bron-GO ontwerp-4h-2; productie-integratie en G2/G3-bewijsbeleid ontbreken.'],
 'rk.v.008':['bronnen/rekenlab/bouwronde4b/rk-v-008.mjs','4B-bronkandidaat; niet actief. Leerdoel-/bewijsgrenzen en zelfstandige vrijgave nog toetsen.']
};
const selected=['rk.g.012','rk.g.014','rk.g.022','rk.g.023','rk.g.026','rk.g.033','rk.g.034','rk.g.035'];
for(const id of selected)candidates[id]=['bronnen/rekenlab/bouwronde4j/index.mjs','4J-bronkandidaat met vijf tiers en twee vormen; alleen begrensde rekenuitkomsten. Onafhankelijke productie-integratie en bewijsbeleid nog niet vrijgegeven.'];
const sourceFor=id=>{const stem=id.replaceAll('.','-');return files.find(p=>p.endsWith('/'+stem+'.mjs')&&!p.includes('/browser/'))??files.find(p=>p.includes('/'+stem+'-')&&p.endsWith('.mjs')&&!p.includes('/browser/'))??'site/wiskunde/rekenlab/generators-v2.mjs';};
const testsFor=source=>{const folder=source.slice(0,source.lastIndexOf('/'));const own=files.filter(p=>p.startsWith(folder+'/tests/')&&p.endsWith('.test.mjs'));return own.length?own:source.includes('generators-v2')?['bronnen/rekenlab/tests/g2-regressions.test.mjs']:['bronnen/rekenlab/tests/model.test.mjs'];};
const dependents=id=>catalog.filter(s=>s.prerequisites.some(p=>p.skillId===id&&p.kind==='necessary')).length;
const rows=catalog.map(s=>{
 const active=Object.hasOwn(skills,s.id),legacy=s.legacySkillIds.filter(id=>Object.hasOwn(skills,id)),candidate=candidates[s.id];
 const source=active?sourceFor(s.id):legacy.length?'site/wiskunde/rekenlab/generators-v2.mjs':candidate?.[0]??null;
 const gap=active?activeGaps[s.id]??null:candidate?.[1]??legacyGaps[s.id]??'Geen zelfstandige generator voor dit ontwerpdoel aangetroffen.';
 const status=active?(gap?'gedeeltelijk_actief':'actief_binnen_broncontract'):candidate?'bronprototype':legacy.length?'gedeeltelijke_runtimeoverlap':'ontbreekt';
 const teacher=/motiveer|maak een plan|ontwerp|construe|verklaar|onderbouw|beoordeel|redeneer|conclusie|kies hoofdrekenen/i.test(s.description)||['rk.m.001','rk.m.002','rk.g.021','rk.g.051','rk.b.039'].includes(s.id);
 const visual=s.answerKinds.some(x=>['graph','coordinates'].includes(x))||/getallenlijn|diagram|aanzicht|uitslag|spiegel|hoek|figuur|graaf|grafiek|klok/i.test(s.label);
 const score=(s.domain==='Getallen'?30:s.domain==='Verhoudingen'?24:12)+Math.min(dependents(s.id),8)*4+(active?0:20)+(legacy.length?12:0)-(teacher?12:0)-(visual?8:0);
 return {id:s.id,label:s.label,domain:s.domain,learningGoal:s.description,status,workingGenerator:active||legacy.length>0||['rk.m.001','rk.m.002','rk.m.010','rk.v.008',...selected].includes(s.id),fullGoalCovered:active&&!gap,activeRuntimeIds:active?[s.id]:legacy,sourcePrototype:candidate?.[0]??null,evidence:source?[{source,tests:testsFor(source),boundary:gap??'Vijf tiers en varianten volgens runtimecontract; geen volledige curriculumvalidatie.'},...(candidate&&candidate[0]!==source?[{source:candidate[0],tests:testsFor(candidate[0]),boundary:candidate[1]}]:[])]:[],missing:gap,requiredTaskTypes:s.taskTypes,prerequisites:s.prerequisites,teacherReview:{requiredForFullClaim:teacher,automaticBoundary:'Alleen expliciet bevraagde eindantwoorden; geen strategie/proces/memorisatiebewijs.'},referenceLevels:{validatedClaims:[],status:'Geen referentieniveaucertificering uit generatorcode afgeleid; bronankers zijn voorlopige gedeeltelijke relaties.',sourceLinks:s.sourceLinks},dependencies:{technical:visual?['bestaande corrector','passende toegankelijke representatie beoordelen']:['bestaande exacte rekenkern','bestaande antwoordcontrole'],didactic:gap?[gap]:[],candidateFamilies:s.proposedFamilyIds},priority:{score,prerequisiteDependents:dependents(s.id),poVmboRelevance:s.placementProfile,reuse:active?'actieve maker':legacy.length?'gedeeltelijke bestaande maker':'nieuwe maker nodig',newPresentation:visual,riskOfOverclaim:teacher?'hoog':legacy.length?'middel':'afzonderlijk inhoudelijk beoordelen'},selectedForNextRound:selected.includes(s.id)};
});
const matrix={schemaVersion:1,baseline:'f8402d6104410edd49e0e1c6b7d8a386bf27318b',generatorVersion,activeSkillCount:Object.keys(skills).length,catalogCount:rows.length,scope:'Rekenen; ontwerpcatalogus is geen gevalideerde volledige curriculumdekking; legacy-overlap geeft geen ID- of bewijsomzetting.',rows};
const backlog={schemaVersion:1,selection:selected,selectionReason:'Ontbrekende product-/deelprocedures en breukbewerkingen sluiten aan op tafel-, equivalentie- en getalbasis. Delers/veelvouden ondersteunen noemerkeuze. Bestaande exacte number/fraction/sequence-corrector volstaat; geen nieuwe visuele invoer of G1/G2/G3-herontwerp. G.026 wordt expliciet gebouwd: herkenning boven één is geen omzettingsbewijs. G.033 blijft herhaald nemen van een breukwaarde, los van v.006 deel-van en v.008 schaalfactor.',items:rows.filter(r=>!r.fullGoalCovered).sort((a,b)=>b.priority.score-a.priority.score||a.id.localeCompare(b.id)).map(r=>({id:r.id,status:r.status,...r.priority,selectedForNextRound:r.selectedForNextRound,needed:r.missing,dependencies:r.prerequisites.map(p=>p.skillId)}))};
for(const [name,data]of [['dekking.json',matrix],['backlog.json',backlog]]){const target=new URL(name,import.meta.url),text=JSON.stringify(data,null,2)+'\n';if(process.argv.includes('--check')){if(fs.readFileSync(target,'utf8')!==text)throw Error(name+' verouderd');}else fs.writeFileSync(target,text);}
console.log(JSON.stringify({catalog:rows.length,active:matrix.activeSkillCount,statuses:Object.fromEntries([...new Set(rows.map(r=>r.status))].map(k=>[k,rows.filter(r=>r.status===k).length])),selected}));
