// Eén gegevenscontract voor kaart, informatiepaneel en toekomstige regionale scène.
// Coördinaten [lengte, breedte]; klimaattype wordt getoetst tegen Beck et al. (2018).
export const GROEPEN = Object.freeze([
 {id:'A',naam:'Tropisch',kleur:'#459878'}, {id:'B',naam:'Droog',kleur:'#dfb46e'},
 {id:'C',naam:'Gematigd',kleur:'#a9bd79'}, {id:'D',naam:'Continentaal',kleur:'#91b9c8'},
 {id:'E',naam:'Polair',kleur:'#c6c3d8'}
]);
export const LOCATIES = Object.freeze([
 {id:'amazone',groep:'A',type:'Af',naam:'Amazonegebied',land:'Brazilië',coord:[-64.75,-3.25],
  thema:'Verdamping, convectie en ITCZ',kenmerken:'Het is het hele jaar warm. In dit regenwoudklimaat valt in alle maanden veel regen.',
  water:'Vochtige lucht stijgt op en koelt af. Waterdamp kan condenseren tot wolkendruppels. Planten geven veel waterdamp af.',
  wind:'Tropische oostenwinden voeren vocht aan. De ITCZ, de zone waar passaten samenkomen, verschuift door het jaar.',
  seizoen:'Ook in het regenwoud varieert de regen door het jaar.',landschap:{status:'nog-te-valideren',vegetatie:'tropisch-regenwoud',relief:'laagland',kust:false},model:{status:'niet-geimplementeerd',nodig:['energiebalans','convectie','vegetatiewater'] }},
 {id:'sahara',groep:'B',type:'BWh',naam:'Sahara',land:'Noord-Afrika',coord:[13.25,24.75],
  thema:'Droogte en dalende lucht',kenmerken:'In deze hete woestijn valt heel weinig regen. De mogelijke verdamping is veel groter dan de neerslag.',
  water:'Dalende lucht warmt op. Wolken ontstaan daardoor minder makkelijk. Zonder beschikbaar water blijft de werkelijke verdamping klein.',
  wind:'De subtropische hogedrukgordel bevordert dalende lucht. Nabij de grond komen vaak droge noordoostenwinden voor.',
  seizoen:'De drukgordels verschuiven met de seizoenen; zeldzame regenbuien blijven mogelijk.',landschap:{status:'nog-te-valideren',vegetatie:'woestijn',relief:'binnenland',kust:false},model:{status:'niet-geimplementeerd',nodig:['waterbeschikbaarheid','potentiele-verdamping','bodemwater']}},
 {id:'griekenland',groep:'C',type:'Csa',naam:'Griekenland',land:'Middellandse Zeegebied',coord:[22.75,37.75],
  thema:'Droge zomers en natte winters',kenmerken:'Dit mediterrane klimaat heeft hete, droge zomers en zachte, nattere winters.',
  water:'In de zomer kan de bodem uitdrogen. In de winter vullen regenbuien het bodemwater weer aan.',
  wind:'In de winter bereiken westelijke storingen vaker het gebied. In de zomer heeft subtropische hogedruk meer invloed.',
  seizoen:'Juist het verschil tussen zomer en winter is hier belangrijk.',landschap:{status:'nog-te-valideren',vegetatie:'mediterraan',relief:'kustgebergte',kust:true},model:{status:'niet-geimplementeerd',nodig:['seizoenen','bodemwater','waterbalans']}},
 {id:'canada',groep:'D',type:'Dfc',naam:'Binnenland van Canada',land:'Canada',coord:[-105.25,58.75],
  thema:'Sneeuwopslag en dooi',kenmerken:'Dit subarctische landklimaat heeft lange, koude winters en een korte, koele zomer.',
  water:'Wintersneeuw kan water tijdelijk opslaan. Bij dooi komt dat water vrij en kan de afvoer toenemen.',
  wind:'Westenwinden zijn op deze breedte belangrijk. De ligging midden op het continent versterkt temperatuurverschillen.',
  seizoen:'Sneeuwopbouw en dooi vragen een model met tijd en een ijsfase.',landschap:{status:'nog-te-valideren',vegetatie:'boreaal-naaldbos',relief:'binnenland',kust:false},model:{status:'niet-geimplementeerd',nodig:['sneeuwvoorraad','dooi','tijdmodel']}},
 {id:'groenland',groep:'E',type:'EF',naam:'Groenland',land:'Binnenland van de ijskap',coord:[-42.25,75.25],
  thema:'IJs, sneeuw en smeltwater',kenmerken:'Op deze hoge ijskap blijft ook de warmste maand gemiddeld onder 0 °C. Het is een ijsklimaat.',
  water:'Neerslag valt vooral als sneeuw. Smeltwater ontstaat vooral lager op de ijskap en bij warm weer; niet overal smelt het elke zomer.',
  wind:'Het mondiale schema toont polaire oostenwinden. Op de ijskap spelen ook lokale valwinden een rol.',
  seizoen:'Zonlicht varieert sterk door het jaar. De ijsrand verschilt van het koude binnenland.',landschap:{status:'nog-te-valideren',vegetatie:'geen',relief:'ijskap',kust:false},model:{status:'niet-geimplementeerd',nodig:['ijsfase','sneeuwvoorraad','smeltenergie']}}
].map(p=>Object.freeze(p)));
export const locatie = id => LOCATIES.find(p=>p.id===id);
export function projecteer([lon,lat]) { return {x:(lon+180)*4,y:(90-lat)*4}; }
