/* =====================================================================
   Schoonmaaklab – kern: inhoud en vraaggenerators. Geen DOM.
   Getest met node --test bronnen/tests/schoonmaak.test.mjs.
   Inhoud volgt de leerdoelen van NaSk leerjaar 3 vmbo-TL, hoofdstuk Water:
   water gebruiken, soorten water, zeep, ontsmetten, hard en zacht water, cosmetica.
   Een vraag: {tag, ask, big, beeld:{scene,…}, stappen:[{titel,type:'keuze'|'getal',opties,goed,hint,kern,na,uitleg,fb}]}
   ===================================================================== */

/* ---------- toeval (vervangbaar in tests) ---------- */
let RNG=Math.random;
import {getalGoed,leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';
export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)];
const hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
function mk(goed,afl,fb={}){
  const uniek=[...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,5),o=hussel(uniek);
  return {opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v))};
}
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null,uitleg=''}={})=>({titel,type:'keuze',...mk(goed,afl,fb),hint,kern,na,uitleg});
const getal=(titel,goed,{hint='',tol=.02,eenheid='',kern=false,na=null,uitleg='',fouten=[]}={})=>({titel,type:'getal',goed,tol,eenheid,hint,kern,na,uitleg,fouten});
export const komma=(x,d=0)=>Number(x).toFixed(d).replace('.',',');
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal=s=>leesGedeeld(s);
export function controleerGetal(stap,invoer){
  const v=leesGetal(invoer);
  if(!Number.isFinite(v))return {ok:false,leeg:true,msg:'Vul een getal in. Gebruik een komma of een punt.'};
  if(getalGoed({antwoord:stap.goed,tol:stap.tol??.02,niveau:'vmbo'},v))return {ok:true};
  for(const [w,m] of stap.fouten||[])if(Math.abs(v-w)<=Math.abs(w)*.02+1e-9)return {ok:false,msg:m};
  return {ok:false,msg:'Dat klopt niet. Kijk nog eens naar de hint.'};
}

/* ---------- inhoud ---------- */
export const FUNCTIES=['drinkwater','oplosmiddel','spoelmiddel','bereiding van voedsel'];
export const SITUATIES=[
  ['Je lost limonadesiroop op in water.','oplosmiddel'],['Je maakt een sopje van allesreiniger en water.','oplosmiddel'],['Je mengt waterverf met water.','oplosmiddel'],
  ['Je trekt het toilet door.','spoelmiddel'],['Je spoelt een wond schoon.','spoelmiddel'],['Je spoelt het zand van een appel.','spoelmiddel'],['Na het tandenpoetsen spoel je je mond.','spoelmiddel'],
  ['Je kookt rijst.','bereiding van voedsel'],['Je kookt groente.','bereiding van voedsel'],
  ['Een koe drinkt uit de drinkbak.','drinkwater'],['Je geeft de plantjes water.','drinkwater'],['Na het sporten drink je een flesje water.','drinkwater'],
];
// vuil op een bord: wat doet water ermee?
export const VUIL=[
  {id:'zout',naam:'zout (uit zweet)',met:'lost op in water',zeep:false},
  {id:'suiker',naam:'suiker van een suikerspin',met:'lost op in water',zeep:false},
  {id:'zand',naam:'zand',met:'spoelt weg met water',zeep:false},
  {id:'vet',naam:'mayonaise (vet)',met:'blijft zitten: je hebt zeep nodig',zeep:true},
  {id:'vet',naam:'pindakaas (vet)',met:'blijft zitten: je hebt zeep nodig',zeep:true},
  {id:'vet',naam:'olijfolie',met:'blijft zitten: je hebt zeep nodig',zeep:true},
];
export const SOORTEN=[
  {id:'drinkwater',naam:'drinkwater',kort:'water uit de kraan dat geschikt is om te drinken',bevat:'opgeloste zuurstof en mineralen, zoals kalk',residu:'een heel dun wit laagje',zuiver:false,drinken:true,rest:.15,kleur:'#dcecf7',vuil:0},
  {id:'zeewater',naam:'zeewater',kort:'zo zout dat je lichaam na het drinken juist méér water nodig heeft',bevat:'heel veel opgelost zout',residu:'een dikke witte laag zout',zuiver:false,drinken:false,rest:1,kleur:'#cfe6ef',vuil:0},
  {id:'oppervlaktewater',naam:'oppervlaktewater',kort:'water dat je ziet aan de oppervlakte: zee, rivieren, meren en sloten',bevat:'kalk, zout, mest en andere stoffen uit de bodem, en soms vuil',residu:'een bruinig laagje met vuil',zuiver:false,drinken:false,rest:.45,kleur:'#cfdcc4',vuil:1},
  {id:'grondwater',naam:'grondwater',kort:'water in de bodem, gefilterd door zand en klei',bevat:'kalk en andere mineralen uit de bodem',residu:'een wit laagje kalk',zuiver:false,drinken:false,rest:.35,kleur:'#e2eef2',vuil:0},
  {id:'gedestilleerd',naam:'gedestilleerd water',kort:'zuiver water: je kookt water en koelt de damp weer af',bevat:'alleen water, verder niets',residu:'niets',zuiver:true,drinken:false,rest:0,kleur:'#eaf4fb',vuil:0},
];
export const soortWater=id=>SOORTEN.find(s=>s.id===id);
// De symbolen in het model zijn voorbeelden, geen meting van de werking.
export const HYGIENE={
  water:{knop:'Alleen water',titel:'Afspoelen met water',uitleg:'Water spoelt een deel van het vuil en de micro-organismen weg. Zeep helpt ook vet en vuil los te maken.'},
  zeep:{knop:'Water en zeep',titel:'Schoonmaken',uitleg:'Wassen met water en zeep verwijdert vuil en spoelt veel micro-organismen weg. Je handen worden niet steriel.'},
  alcohol:{knop:'Handalcohol',titel:'Desinfecteren',uitleg:'Handalcohol maakt veel micro-organismen onschadelijk, maar niet allemaal. Bacteriesporen kunnen bijvoorbeeld achterblijven.'},
  steriliseren:{knop:'Steriliseren (instrument)',titel:'Steriliseren',uitleg:'Met een gecontroleerd sterilisatieproces worden ook resistente vormen zoals bacteriesporen uitgeschakeld. Een pincet kort verhitten is niet hetzelfde als aantoonbaar steriliseren.'},
};
export const ONTSMET=[
  ['Je handen zijn zichtbaar vies. Je wilt vuil en veel micro-organismen wegspoelen.','zeep'],
  ['Een zorgmedewerker gebruikt handalcohol om veel micro-organismen onschadelijk te maken.','alcohol'],
  ['Voor een operatie moeten instrumenten ook vrij zijn van levensvatbare bacteriesporen.','steriliseren'],
];
export const PRODUCTEN=[
  {id:'creme',naam:'verzorgende crème',hoofd:'water, een vette stof en een emulgator',extra:['geurstof','kleurstof','conserveermiddel'],soort:'emulsie'},
  {id:'reiniging',naam:'reinigingscrème',hoofd:'water, een vette stof en een emulgator',extra:['geurstof','conserveermiddel'],soort:'emulsie'},
  {id:'shampoo',naam:'shampoo',hoofd:'water, zeep en keukenzout',extra:['conditioner','schuimstof','geurstof','kleurstof','conserveermiddel'],soort:'mengsel'},
  {id:'tandpasta',naam:'tandpasta',hoofd:'zeep en een schuurmiddel',extra:['fluoride','smaakstof'],soort:'mengsel'},
  {id:'zonnebrand',naam:'zonnebrandcrème',hoofd:'water, een vette stof en een emulgator',extra:['uv-filter','geurstof','conserveermiddel'],soort:'emulsie'},
];
export const product=id=>PRODUCTEN.find(p=>p.id===id);
export const FUNCTIE_INGR=[
  ['de emulgator in een crème','zorgt dat water en vet goed gemengd blijven'],
  ['het keukenzout in shampoo','maakt de shampoo dikker'],
  ['de zeep in shampoo','haalt vuil, gel en talg (huidvet) uit je haar'],
  ['het schuurmiddel in tandpasta','poetst je tanden schoon zonder het glazuur aan te tasten'],
  ['de fluoride in tandpasta','helpt je tandglazuur te herstellen en maakt het sterker tegen zuren'],
  ['het uv-filter in zonnebrandcrème','neemt uv-straling op of weerkaatst die'],
  ['het conserveermiddel','zorgt dat het product langer goed blijft'],
];
// zelf maken (Vrij proberen › Zelf tandpasta / haargel maken)
export const RECEPT_FUNCTIE=[
  ['het krijt in zelfgemaakte tandpasta','schuurmiddel: poetst tandplak weg','tandpasta',2],
  ['de sorbitol in zelfgemaakte tandpasta','zoetstof die ook vocht vasthoudt','tandpasta',1],
  ['de glycerine in zelfgemaakte tandpasta','houdt vocht vast, zodat de pasta niet uitdroogt','tandpasta',3],
  ['de xanthaan in zelfgemaakte tandpasta','bindmiddel: maakt de pasta dik','tandpasta',3],
  ['de pepermuntolie in zelfgemaakte tandpasta','smaakstof','tandpasta',5],
  ['de gelvormer in haargel','verdikker: maakt van water een gel','haargel',1],
  ['het conserveermiddel in haargel','remt de groei van bacteriën en schimmels','haargel',5],
];
export const COSMETISCH=['handzeep','haargel','mascara','zonnebrandcrème','bodylotion','mondspoelmiddel','deodorant','shampoo','tandpasta','lippenstift'];
export const NIET_COSMETISCH=['afwasmiddel','ontkalker','wasmiddel','ruitenreiniger','gootsteenontstopper','allesreiniger'];

/* ---------- leerpad ---------- */
export const LEVELS=[
  {id:1,title:'Water gebruiken',ex:'oplosmiddel · spoelmiddel · drinkwater · koken',desc:'Waarvoor gebruik je water? Wat krijg je met water schoon, en wat niet?'},
  {id:2,title:'Soorten water',ex:'drinkwater · zeewater · grondwater · gedestilleerd',desc:'Wat zit er in welk water? Damp het in en kijk wat overblijft.'},
  {id:3,title:'Zeep',ex:'kop in water · staart in vet',desc:'Hoe zeep vet loshaalt: het zeepmolecuul en de emulsie.'},
  {id:4,title:'Schoonmaken en ontsmetten',ex:'schoonmaken · desinfecteren · steriliseren',desc:'Het verschil tussen wegspoelen, veel micro-organismen onschadelijk maken en steriliseren.'},
  {id:5,title:'Hard en zacht water',ex:'veel kalk → kalkzeep',desc:'Hard water, kalkzeep en waarom je dan meer zeep nodig hebt.'},
  {id:6,title:'Cosmetica',ex:'crème · shampoo · tandpasta · haargel',desc:'Cosmetische middelen, hun hoofdbestanddelen, hoe ze werken en wat elke stof doet als je ze zelf maakt.'},
  {id:7,title:'Alles door elkaar',ex:'water, zeep of crème?',desc:'Vragen uit alle onderdelen.'},
];

/* L1 water gebruiken */
function l1(){
  const v=kies(['functie','functie','vuil','vuil','warm']);
  if(v==='functie'){const [s,f]=kies(SITUATIES);
    return {tag:'functie van water',ask:s,big:'Welke functie heeft het water?',beeld:{scene:'functies',fx:null},
      stappen:[keuze('Welke functie heeft het water hier?',f,FUNCTIES,{kern:true,hint:'Oplosmiddel: er lost iets in op. Spoelmiddel: het water spoelt iets weg. Of: om te drinken of om eten klaar te maken.',na:{fx:f}})]};}
  if(v==='vuil'){const u=kies(VUIL);
    const st=[keuze(`Je spoelt een bord met ${u.naam} af met water. Wat gebeurt er?`,u.met,['lost op in water','spoelt weg met water','blijft zitten: je hebt zeep nodig'],{kern:true,hint:'Zout en suiker lossen op. Zand lost niet op, maar spoelt weg. Vet lost niet op en spoelt niet weg.',na:{gespoeld:true}})];
    if(u.zeep)st.push(keuze('Waarom lukt het niet met alleen water?','Vet lost niet op in water en spoelt niet weg.',['Het water is te koud.','Vet lost niet op in water en spoelt niet weg.','Vet is zwaarder dan water.'],{hint:'Kijk wat er met het vet gebeurt in het beeld.'}));
    return {tag:'schoon met water?',ask:`Op een bord zit ${u.naam}.`,big:'Krijg je het schoon met water?',beeld:{scene:'afwas',vuil:u.id,warm:true,zeep:false,gespoeld:false},stappen:st};}
  return {tag:'warm water',ask:'Bij schoonmaken gebruik je vaak warm water.',big:'Waarom?',beeld:{scene:'afwas',vuil:'zout',warm:true,zeep:false,gespoeld:false},
    stappen:[keuze('Waarom gebruik je warm water?','In warm water lossen vaste stoffen en vloeistoffen sneller op.',['In warm water lossen vaste stoffen en vloeistoffen sneller op.','Warm water doodt alle bacteriën.','Warm water lost vet op zonder zeep.'],{kern:true,hint:'Denk aan suiker in koude en in warme thee.',na:{gespoeld:true},fb:{'Warm water lost vet op zonder zeep.':'Ook in warm water lost vet niet op. Daarvoor heb je zeep nodig.'}})]};
}

/* L2 soorten water */
function l2(){
  const v=kies(['wat','wat','indampen','indampen','zuiver','gedest','herkomst']);
  if(v==='wat'){const s=kies(SOORTEN);
    return {tag:'welk water?',ask:`Dit water is ${s.kort}.`,big:'Welke soort water is dit?',beeld:{scene:'indampen',sel:null,ingedampt:false},
      stappen:[keuze('Welke soort water is het?',s.naam,SOORTEN.map(x=>x.naam),{kern:true,hint:'Oppervlaktewater zie je, grondwater zit in de bodem, gedestilleerd water is zuiver.',na:{sel:s.id}})]};}
  if(v==='indampen'){const s=kies(SOORTEN);
    return {tag:'indampen',ask:`Je dampt een schaaltje ${s.naam} in.`,big:'Wat blijft er over?',beeld:{scene:'indampen',sel:s.id,ingedampt:false},
      stappen:[keuze('Wat blijft er over in het schaaltje?',s.residu,SOORTEN.map(x=>x.residu),{kern:true,hint:'Alles wat in het water was opgelost, blijft achter. Zuiver water laat niets achter.',na:{ingedampt:true}}),
        keuze(`Is ${s.naam} een zuivere stof?`,s.zuiver?'ja':'nee, het is een mengsel',['ja','nee, het is een mengsel'],{hint:'Een zuivere stof bestaat uit één stof. Blijft er iets over, dan was het een mengsel.'})]};}
  if(v==='zuiver')return {tag:'zuiver water',ask:'Zuiver water komt in de natuur niet voor.',big:'Welk water is wél zuiver?',beeld:{scene:'indampen',sel:null,ingedampt:false},
    stappen:[keuze('Welk water bestaat uit één stof?','gedestilleerd water',['drinkwater','grondwater','gedestilleerd water','regenwater uit de ton'],{kern:true,hint:'Je maakt het door water te koken en de damp weer af te koelen.',na:{sel:'gedestilleerd',ingedampt:true}})]};
  if(v==='gedest'){const c=kies(['Je vult een stoomstrijkijzer.','Je spoelt glazen na, zodat ze streepvrij opdrogen.','Je doet een scheikundeproef.','Je vult een autoaccu.']);
    return {tag:'gedestilleerd water',ask:c,big:'Welk water gebruik je?',beeld:{scene:'indampen',sel:null,ingedampt:false},
      stappen:[keuze('Welk water gebruik je hiervoor?','gedestilleerd water',['kraanwater','gedestilleerd water','zeewater'],{hint:'Er mag geen kalk of andere stof in zitten.',na:{sel:'gedestilleerd'}}),
        keuze('Waarom drink je geen gedestilleerd water?','Het smaakt vies en mist mineralen die je lichaam nodig heeft.',['Het is giftig.','Het smaakt vies en mist mineralen die je lichaam nodig heeft.','Er zitten bacteriën in.'],{kern:true,hint:'Wat zit er níet in gedestilleerd water?'})]};}
  const r=RNG()<.5;
  return r?{tag:'drinkwater maken',ask:'In Nederland maken waterbedrijven drinkwater.',big:'Waaruit maken ze het vooral?',beeld:{scene:'indampen',sel:'drinkwater',ingedampt:false},
      stappen:[keuze('Waaruit wordt Nederlands kraanwater vooral gemaakt?','uit grondwater en rivierwater',['uit grondwater en rivierwater','uit zeewater','uit gedestilleerd water','uit regenwater uit de dakgoot'],{kern:true,hint:'Het water komt uit de bodem en uit rivieren.'}),
        keuze('Welk water moet het best worden gezuiverd?','oppervlaktewater',['grondwater','oppervlaktewater'],{hint:'Welk water staat in contact met afval, mest en soms rioolwater?'})]}
    :{tag:'grondwater of oppervlaktewater',ask:'Grondwater zakt door zand en klei de bodem in.',big:'Welk water is schoner?',beeld:{scene:'indampen',sel:'grondwater',ingedampt:false},
      stappen:[keuze('Welk water is meestal schoner?','grondwater',['grondwater','oppervlaktewater'],{kern:true,hint:'Zand en klei werken als een filter.'}),
        keuze('Wat neemt grondwater juist op uit de bodem?','kalk en andere mineralen',['kalk en andere mineralen','zuurstof en suiker','alleen zout'],{hint:'Daarom laat grondwater na indampen een wit laagje achter.'})]};
}

/* L3 zeep */
function l3(){
  const v=kies(['kop','kop','emulsie','waar','grondstof','waarom']);
  if(v==='kop'){const deel=kies(['kop','staart']);
    return {tag:'kop en staart',ask:`Een zeepmolecuul heeft een kop en een staart.`,big:deel==='kop'?'Waarin lost de kop goed op?':'Waarin lost de staart goed op?',beeld:{scene:'zeep',zeep:false,molecuul:true},
      stappen:[keuze(`Waarin lost de ${deel} goed op?`,deel==='kop'?'in water':'in vet',['in water','in vet','in allebei','in geen van beide'],{kern:true,hint:'De kop houdt van water. De staart houdt van vet.'})]};}
  if(v==='emulsie')return {tag:'emulsie',ask:'Je schudt olie en water met een beetje zeep.',big:'Wat ontstaat er?',beeld:{scene:'zeep',zeep:false},
    stappen:[keuze('Hoe heet het mengsel dat ontstaat?','een emulsie',['een oplossing','een suspensie','een emulsie','een zuivere stof'],{kern:true,hint:'Kleine druppeltjes vloeistof zweven in een andere vloeistof.',na:{zeep:true}}),
      keuze('Hoe heet de zeep in dit mengsel?','een emulgator',['een emulgator','een oplosmiddel','een indicator'],{hint:'Zeep zorgt dat water en vet toch mengen.'})]};
  if(v==='waar'){const deel=kies(['staarten','koppen']);
    return {tag:'zeep om een oliedruppel',ask:'Zeep heeft een vetvlek losgehaald. Om elk oliedruppeltje zitten zeepmoleculen.',big:`Waar zitten de ${deel}?`,beeld:{scene:'zeep',zeep:false},
      stappen:[keuze(`Waar zitten de ${deel} van de zeepmoleculen?`,deel==='staarten'?'in de oliedruppel':'in het water, rond de druppel',['in de oliedruppel','in het water, rond de druppel','in de lucht'],{kern:true,hint:'De staart lost op in vet, de kop in water.',na:{zeep:true}})]};}
  if(v==='grondstof'){const nat=RNG()<.5;
    return {tag:'soorten zeep',ask:nat?'Groene zeep en een stuk handzeep zijn natuurlijke zepen.':'Afwasmiddel en waspoeder bevatten synthetische zeep.',big:'Waarvan is deze zeep gemaakt?',beeld:{scene:'zeep',zeep:true},
      stappen:[keuze('Wat is de grondstof?',nat?'plantaardige of dierlijke oliën en vetten':'aardolieproducten',['plantaardige of dierlijke oliën en vetten','aardolieproducten','kalk en zout'],{kern:true,hint:'Natuurlijke zeep: van olie en vet, zoals olijfolie of kokosolie. Synthetische zeep: van aardolie.'})]};}
  return {tag:'vetvlek',ask:'Je hebt een vetvlek op je shirt.',big:'Waarom heb je zeep nodig?',beeld:{scene:'zeep',zeep:false},
    stappen:[keuze('Waarom krijg je de vlek niet weg met alleen water?','Vet lost niet op in water.',['Vet lost niet op in water.','Water is te zwaar.','Water lost vet te snel op.'],{hint:'Kijk naar het laagje olie op het water.'}),
      keuze('Wat doet de zeep?','De zeep maakt van het vet kleine druppeltjes die in het water zweven.',['De zeep maakt van het vet kleine druppeltjes die in het water zweven.','De zeep laat het vet verdampen.','De zeep maakt het vet hard.'],{kern:true,hint:'De staarten pakken het vet, de koppen steken in het water.',na:{zeep:true}})]};
}

/* L4 ontsmetten */
function l4(){
  const v=kies(['wat','manier','manier','huid','sporen']);
  const beeld={scene:'ontsmetten',methode:null};
  if(v==='wat')return {tag:'wat is ontsmetten?',ask:'Ontsmetten wordt ook desinfecteren genoemd.',big:'Wat is het doel?',beeld,
    stappen:[keuze('Wat doe je bij desinfecteren?','veel ziekteverwekkers onschadelijk maken',['veel ziekteverwekkers onschadelijk maken','alleen zichtbaar vuil wegspoelen','kalk verwijderen'],{kern:true,hint:'Schoonmaken verwijdert vuil; desinfecteren maakt ziekteverwekkers onschadelijk.',na:{methode:'alcohol'}})]};
  if(v==='manier'){const [situatie,m]=kies(ONTSMET);
    return {tag:'welke handeling?',ask:situatie,big:'Welke handeling past?',beeld,
      stappen:[keuze('Welke handeling is dit?',HYGIENE[m].titel,ONTSMET.map(x=>HYGIENE[x[1]].titel),{kern:true,hint:'Spoel je iets weg, maak je veel micro-organismen onschadelijk of is het doel een steriel instrument?',na:{methode:m},uitleg:HYGIENE[m].uitleg})]};}
  if(v==='huid')return {tag:'huidbacteriën',ask:'Je wast je handen met water en zeep.',big:'Zijn je handen daarna steriel?',beeld,
    stappen:[keuze('Wat kun je na het wassen zeggen?','er zijn nog micro-organismen op je huid',['er zijn nog micro-organismen op je huid','alle micro-organismen zijn gedood','alleen ziekteverwekkers zijn over'],{kern:true,hint:'Schoon is niet hetzelfde als steriel.',na:{methode:'zeep'},uitleg:HYGIENE.zeep.uitleg})]};
  return {tag:'alcohol en sporen',ask:'Bij desinfecteren met handalcohol worden veel micro-organismen onschadelijk.',big:'Is dat hetzelfde als steriliseren?',beeld,
    stappen:[keuze('Welke uitspraak klopt?','Bacteriesporen kunnen achterblijven.',['Bacteriesporen kunnen achterblijven.','Alcohol maakt alles altijd steriel.','Alcohol spoelt alleen zichtbaar vuil weg.'],{kern:true,hint:'Denk aan resistente vormen van bacteriën.',na:{methode:'alcohol'},uitleg:HYGIENE.alcohol.uitleg})]};
}

/* L5 hard en zacht water */
function l5(){
  const v=kies(['wat','kalkzeep','nadeel','schuim','schuim','dosering','zeepsoort']);
  if(v==='wat'){const hard=RNG()<.5;
    return {tag:'hard of zacht',ask:`Water met ${hard?'veel':'weinig'} opgeloste kalk.`,big:'Is dit hard of zacht water?',beeld:{scene:'hardheid',dh:hard?16:3,geschud:false,verberg:true},
      stappen:[keuze('Hoe heet dit water?',hard?'hard water':'zacht water',['hard water','zacht water','gedestilleerd water'],{kern:true,hint:'Hard water = veel kalk.'})]};}
  if(v==='kalkzeep')return {tag:'kalkzeep',ask:'Je doet natuurlijke zeep in hard water en schudt.',big:'Wat ontstaat er?',beeld:{scene:'hardheid',dh:18,geschud:false},
    stappen:[keuze('Welke stof ontstaat er?','kalkzeep',['kalkzeep','keukenzout','kalkaanslag','schuim'],{kern:true,hint:'Zeep reageert met de opgeloste kalk.',na:{geschud:true}}),
      keuze('Hoe ziet die stof eruit?','een witte, grauwe vaste stof',['een witte, grauwe vaste stof','een kleurloos gas','een rode vloeistof'],{hint:'Kijk naar de vlokjes in de buis.'})]};
  if(v==='nadeel'){const goed=kies(['Je kleding wordt grauw.','Je hebt meer zeep nodig.']);
    return {tag:'nadelen van kalkzeep',ask:'In hard water vormt zeep kalkzeep.',big:'Wat is een nadeel?',beeld:{scene:'hardheid',dh:16,geschud:true},
      stappen:[keuze('Wat is een nadeel van kalkzeep?',goed,['Het water wordt zuur.','Je wordt er ziek van.','Het water gaat stinken.'],{kern:true,hint:'Denk aan je witte was, en aan hoeveel zeep er overblijft om te wassen.'})]};}
  if(v==='schuim'){const dh=kies([2,3,5,14,17,20]),hard=dh>=12;
    return {tag:'de schudtest',ask:'Je doet een paar druppels zeep in een buis met kraanwater en schudt. Kijk naar het beeld.',big:'Is dit water hard of zacht?',beeld:{scene:'hardheid',dh,geschud:true,verberg:true},
      stappen:[keuze('Wat zie je?',hard?'weinig schuim en witte vlokjes':'veel schuim en helder water',['veel schuim en helder water','weinig schuim en witte vlokjes'],{hint:'Kijk naar de hoogte van het schuim en naar de vlokjes.'}),
        keuze('Is het water hard of zacht?',hard?'hard':'zacht',['hard','zacht'],{kern:true,hint:'Weinig schuim en vlokjes kalkzeep: veel kalk in het water.',na:{verberg:false}})]};}
  if(v==='dosering'){const ml=kies([50,60,70,75,80]),f=kies([1.5,2]),goed=ml*f;
    return {tag:'wasmiddel doseren',ask:`Op een fles wasmiddel staat: zacht water ${ml} mL. Hard water: ${komma(f,f%1?1:0)} keer zoveel.`,big:'Hoeveel mL gebruik je bij hard water?',beeld:{scene:'hardheid',dh:16,geschud:true},
      stappen:[getal('Hoeveel mL wasmiddel gebruik je?',goed,{kern:true,eenheid:'mL',hint:`${ml} × ${komma(f,f%1?1:0)}`,fouten:[[ml,'Dat is voor zacht water. Bij hard water heb je meer nodig.'],[ml+f,'Je hebt opgeteld. Vermenigvuldig.']]}),
        keuze('Waarom heb je bij hard water meer nodig?','Een deel van de zeep wordt kalkzeep en wast niet meer.',['Een deel van de zeep wordt kalkzeep en wast niet meer.','Hard water is vuiler.','Hard water is kouder.'],{hint:'Wat gebeurt er met zeep in water met veel kalk?'})]};}
  return {tag:'welke zeep?',ask:'Niet alle zeep vormt kalkzeep in hard water.',big:'Welke zeep wel?',beeld:{scene:'hardheid',dh:16,geschud:false},
    stappen:[keuze('Welke zeep vormt vooral kalkzeep?','natuurlijke zeep, zoals groene zeep',['natuurlijke zeep, zoals groene zeep','veel synthetische zepen'],{kern:true,hint:'Synthetische zepen hebben er vaak geen last van.',na:{geschud:true}})]};
}

/* L6 cosmetica */
function l6(){
  const v=kies(['welke','wat','hoofd','hoofd','functie','functie','creme','recept','recept','krijt','gel','mengsel']);
  if(v==='recept'){const [i,f,r,st]=kies(RECEPT_FUNCTIE);
    return {tag:'zelf maken',ask:`Je maakt zelf ${r}.`,big:`Wat doet ${i}?`,beeld:{scene:'recept',r,stap:st,gedaan:false},
      stappen:[keuze(`Wat doet ${i}?`,f,RECEPT_FUNCTIE.map(x=>x[1]),{kern:true,hint:'Kijk naar de stof in het beeld. Schuurt het, maakt het dik, geeft het smaak of houdt het iets tegen?',na:{gedaan:true,sinds:-99}})]};}
  if(v==='krijt')return {tag:'krijt in water',ask:'Je roert krijt (calciumcarbonaat) door water.',big:'Wat ontstaat er?',beeld:{scene:'recept',r:'tandpasta',stap:2,gedaan:false},
    stappen:[keuze('Wat ontstaat er als je krijt door water roert?','een suspensie: kleine korrels zweven in het water',['een suspensie: kleine korrels zweven in het water','een oplossing: het krijt lost op','een emulsie: oliedruppeltjes in water'],{kern:true,hint:'Krijt lost bijna niet op in water. Wat doen de korrels dan?',na:{gedaan:true,sinds:-99},fb:{'een oplossing: het krijt lost op':'Krijt lost bijna niet op. Het water wordt wit en troebel.'}})]};
  if(v==='gel')return {tag:'een gel maken',ask:'Je roert gelvormer door water.',big:'Wat doen de lange ketenmoleculen?',beeld:{scene:'recept',r:'haargel',stap:2,gedaan:false},
    stappen:[keuze('Wat gebeurt er met de ketens van de gelvormer als je roert?','Ze rollen uit, binden water en vormen samen een netwerk.',['Ze rollen uit, binden water en vormen samen een netwerk.','Ze breken in kleine stukjes en lossen op.','Ze reageren met water tot een nieuwe stof.'],{kern:true,hint:'In het poeder zijn de ketens opgerold. Een gel houdt water vast.',na:{gedaan:true,sinds:-99}})]};
  if(v==='mengsel')return {tag:'mengsel of stof?',ask:'Je mengt water, sorbitol, krijt, glycerine, xanthaan, zeep en pepermuntolie tot een gladde pasta.',big:'Is tandpasta een zuivere stof?',beeld:{scene:'recept',r:'tandpasta',stap:6,gedaan:false},
    stappen:[keuze('Wat is de zelfgemaakte tandpasta?','een mengsel: alle stoffen zijn er nog',['een mengsel: alle stoffen zijn er nog','een zuivere stof: er is een nieuwe stof ontstaan','een oplossing: alles is opgelost'],{kern:true,hint:'Is er een reactie geweest? Kijk ingezoomd naar de deeltjes.',na:{gedaan:true,sinds:-99},fb:{'een oplossing: alles is opgelost':'Krijt lost niet op: de korrels zitten nog in de pasta.'}})]};
  if(v==='welke'){const goed=kies(COSMETISCH),afl=hussel(NIET_COSMETISCH).slice(0,3);
    return {tag:'cosmetisch?',ask:'Cosmetische middelen gebruik je voor je eigen lichaam.',big:'Welk middel is cosmetisch?',beeld:{scene:'cosmetica',p:null},
      stappen:[keuze('Welk van deze middelen is een cosmetisch middel?',goed,afl,{kern:true,hint:'Wassen, reinigen, verzorgen en verfraaien van je lichaam. Niet van je huis of je kleding.'})]};}
  if(v==='wat')return {tag:'wat is cosmetica?',ask:'Handzeep, mascara, deodorant en bodylotion zijn cosmetische middelen.',big:'Wat is een cosmetisch middel?',beeld:{scene:'cosmetica',p:null},
    stappen:[keuze('Wat doe je met een cosmetisch middel?','je lichaam wassen, reinigen, verzorgen en verfraaien',['je lichaam wassen, reinigen, verzorgen en verfraaien','je huis schoonmaken','een ziekte genezen'],{kern:true,hint:'Het gaat om je eigen lichaam.'})]};
  if(v==='hoofd'){const p=kies(PRODUCTEN);
    return {tag:'hoofdbestanddelen',ask:`Je bekijkt het etiket van ${p.naam}.`,big:'Wat zijn de hoofdbestanddelen?',beeld:{scene:'cosmetica',p:p.id,etiket:false},
      stappen:[keuze(`Wat zijn de hoofdbestanddelen van ${p.naam}?`,p.hoofd,[...new Set(PRODUCTEN.map(x=>x.hoofd))].concat(['water, alcohol en geurstof']),{kern:true,hint:'Crème: een emulsie van water en vet. Shampoo: water, zeep en keukenzout. Tandpasta: zeep en een schuurmiddel.',na:{etiket:true}})]};}
  if(v==='functie'){const [i,f]=kies(FUNCTIE_INGR);
    return {tag:'waarvoor dient het?',ask:`Wat doet ${i}?`,big:'Kies de functie.',beeld:{scene:'cosmetica',p:i.includes('crème')&&!i.includes('zonne')?'creme':i.includes('shampoo')?'shampoo':i.includes('tandpasta')?'tandpasta':i.includes('zonne')?'zonnebrand':'creme',etiket:true},
      stappen:[keuze(`Wat doet ${i}?`,f,FUNCTIE_INGR.map(x=>x[1]),{kern:true,hint:'Lees het etiket in het beeld.'})]};}
  const c=kies([['Lisa heeft een droge huid.','een vette (verzorgende) crème'],['Sem heeft een vette huid en wil die reinigen.','een minder vette (reinigende) crème']]);
  return {tag:'welke crème?',ask:c[0],big:'Welke crème past het best?',beeld:{scene:'cosmetica',p:c[1].includes('verzorg')?'creme':'reiniging',etiket:false},
    stappen:[keuze('Welke stof zorgt dat je huid niet uitdroogt?','talg (huidvet)',['talg (huidvet)','zweet','fluoride'],{hint:'Een vette crème herstelt dit laagje.'}),
      keuze('Welke crème kies je?',c[1],['een vette (verzorgende) crème','een minder vette (reinigende) crème'],{kern:true,hint:'Droge huid: vet terugbrengen. Vette huid: vet en vuil weghalen.',na:{etiket:true}})]};
}

const GEN={1:l1,2:l2,3:l3,4:l4,5:l5,6:l6};
function maakEen(level){
  const id=level===7?kies([1,2,3,4,5,6]):level;
  const q=GEN[id]();q.level=id;return q;
}
/* Geen directe herhaling: dezelfde vraag komt niet twee keer achter elkaar (zoals R.vorige in evenwicht/app.js). */
export const vraagSleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=maakEen(level);n++;}while(n<20&&vorige&&vraagSleutel(q)===vorige);return q;}
export function stappenBijHulp(q,hulp){return hulp==='none'?q.stappen.filter(s=>s.kern):q.stappen;}

/* ---------- vrij proberen: hoeveel schuim en kalkzeep? (model) ---------- */
// dh = Duitse hardheidsgraad (0–20). Geeft schuimhoogte en hoeveelheid kalkzeep (0–1).
export function schudtest(dh){const k=Math.max(0,Math.min(1,dh/20));return {schuim:Math.round((1-.85*k)*100)/100,kalkzeep:Math.round(k*100)/100,zeepNodig:Math.round((1+k)*10)/10};}
export const CATEGORIE=dh=>dh<4?'zacht':dh<8?'vrij zacht':dh<12?'gemiddeld':dh<18?'vrij hard':'hard';
