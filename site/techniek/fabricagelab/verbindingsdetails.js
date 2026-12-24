import {begrens} from '../productietechniek/les.js';
import {bed, c, lijn, metLabels, pad, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';

const staal='url(#staal)', snede='url(#snede)', kracht='#af471e';

export const pijl = (d,kleur=kracht,dikte=3) => `<path d="${d}" stroke="${kleur}" stroke-width="${dikte}" fill="none" marker-end="url(#pijl)"/>`;

export function draadDetail(p,s) {
  const trek=s.voortgang, moer=163-24*begrens(trek/.62);
  const links=275, rechts=365, draadY=108;
  const schroef=p.type==='Schroef';
  const spoed=10;
  // Beide flanken gebruiken dezelfde draadcontour. De moer beweegt langs die helix.
  const tand=y=>1-Math.abs(2*((y-draadY)%spoed)/spoed-1);
  function profiel(kant,van,tot,ruimte=0) {
    const basis=kant<0?links:rechts;
    const punten=[van];
    for(let y=draadY; y<tot;y+=spoed/2)if(y>van)punten.push(y);
    punten.push(tot);
    return punten.map(y=>[basis+kant*(11*tand(y)+ruimte),y]);
  }
  const route=punten=>punten.map(([x,y])=>`L${x} ${y}`).join('');
  const top = 60-7*trek+(schroef?15*(1-trek):0);
  const contact=trek>.62;
  const binnendraadY=schroef?139:moer;
  const binnendraadH=schroef?107:83;
  const binnenLinks=profiel(-1,binnendraadY,binnendraadY+binnendraadH,1.35);
  const binnenRechts=profiel(1,binnendraadY,binnendraadY+binnendraadH,1.35);
  return werkvloer()+
    pad(`M${links} ${top}h90${route(profiel(1,draadY,268))}${route(profiel(-1,draadY,268).reverse())}Z`,staal)+
    r(239,top-12,162,20,staal,4)+
    r(154,72,109,66,snede,1)+r(377,72,109,66,snede,1)+
    pad(`M154 ${binnendraadY}${route(binnenLinks)}H154Z`,snede)+
    pad(`M486 ${binnendraadY}${route(binnenRechts)}H486Z`,snede)+
    pijl('M274 44Q320 24 365 44','#385a80',2)+
    (contact?pijl('M320 99V49')+pijl('M320 220V271')+
      pijl('M202 63V128','#236988')+pijl('M439 196V146','#236988'):'')+
    metLabels([['Schroefdraadflank',90,250,276,226],
      [schroef?'Draad in basismateriaal':'Binnendraad van de moer',558,269,420,binnendraadY+35,'end'],
      ['Platen',526,64,462,94,'end']])+
    text(contact?'Contact · bevestiger op trek, platen op druk':schroef?'De schroef draait de getapte plaat in':'De moer nadert de plaat',325,323);
}

export function klinkDetail(p,s) {
  const blind=p.type==='Blindklinknagel';
  const y=95, grens=185;
  const slag=s.voortgang;
  const flens= blind ? 20+24*slag : 15+19*(s.sluitkop-1);
  const hoogte=blind ? 63-36*slag : 48-31*slag;
  const gap = blind ? 11 : 0;
  const platLinks=blind?291:304, platRechts=640-platLinks;
  const breuk=blind&&slag>=1;
  const penTop=66-30*slag-(breuk?20*begrens((s.klok-5)*2):0);
  const huls=side=>pad(`M${320+side*gap} ${y}h${side*15}v${grens-y}Q${320+side*flens} ${grens+9} ${320+side*flens} ${grens+hoogte*.64}Q${320+side*flens} ${grens+hoogte} ${320+side*gap} ${grens+hoogte}Z`,
    'url(#koper)');
  return werkvloer()+bed(106,293,411)+
    r(106,123,platLinks-106,29,staal,2)+r(platRechts,123,524-platRechts,29,staal,2)+
    r(106,153,platLinks-106,32,snede,2)+r(platRechts,153,524-platRechts,32,snede,2)+
    (blind ? huls(-1)+huls(1)+
      r(307,y+9,26,grens+hoogte-23-y,'#e1eaf2',2)+r(314,penTop,12,Math.max(5,(breuk?54:grens+hoogte-10)-penTop),staal,2)+
      (breuk?r(314,180,12,grens+hoogte-192,staal,2):'')+
      pad(`M301 ${grens+hoogte-14}h38l-8 12h-22Z`,staal)+
      r(285,y+11,30,17,'url(#koper)',4)+r(325,y+11,30,17,'url(#koper)',4)+
      r(290,penTop+4,23,11,'url(#gietwerk)',2)+r(327,penTop+4,23,11,'url(#gietwerk)',2)+
      (!breuk?pijl('M367 97V53'):'') :
      pad(`M278 105q42 -27 84 0v18h-28v62Q${334+flens*.32*slag} ${grens+2} ${320+flens} ${grens+hoogte*.72}Q${320+flens} ${grens+hoogte} 320 ${grens+hoogte}Q${320-flens} ${grens+hoogte} ${320-flens} ${grens+hoogte*.72}Q${306-flens*.32*slag} ${grens+2} 306 185v-62h-28Z`,
        'url(#koper)')+
      r(268,grens+hoogte,104,28,'url(#gietwerk)',5)+pijl(`M384 ${grens+hoogte+29}v-23`))+
    metLabels([[blind?'Trekpen':'Bestaande kop',105,70,316,110],['Platen',487,92,451,143],
      [blind?'Uitgezette huls':'Gestuikte steel',506,247,320+flens-4,grens+hoogte*.44,'end']])+
    text(breuk?'Pen gebroken · huls houdt platen samen':slag>=1?'Sluitkop gevormd':blind?'Trekpen trekt de kop in de huls':'Stempel stuikt de steel',314,343);
}

export function lijmDetail(p,s) {
  const omhoog=p.belasting==='Trek', pel=p.belasting==='Pel';
  const opening=s.verschuift?begrens((s.klok-6)/1.5):0;
  const kleur=`hsl(160 49% ${60-28*s.uitgehard}%)`;
  const links=111, breedte=140+7*p.overlap, rechts=links+breedte;
  const grens=134, onder=178, hoek=pel?-12*opening:0;
  const lijmEind=links+breedte*s.bevochtigd;
  const bovenB=`M${links} ${grens}H${lijmEind}l-1 16q-16 -4-27 4t-25-3t-29 5L${links} ${grens+21}Z`;
  const onderB=`M${links} ${grens+21}l${lijmEind-links-82} 0q14-7 29-5t25 3t27-4l1 28H${links}Z`;
  const lijmVol=s.bevochtigd>0 ? r(links,grens,lijmEind-links,onder-grens,kleur,3) : '';
  return werkvloer()+r(79,onder,445,48,snede,4)+
    (opening ? (s.breuk==='Cohesief'?pad(onderB,kleur):
      s.breuk==='Adhesief'?lijmVol:'') : lijmVol)+
    `<g transform="translate(${omhoog?0:opening*(pel?0:27)} ${omhoog?-35*opening:0}) rotate(${hoek} ${links} ${grens})">
      ${r(links,86,442,48,staal,4)}
      ${opening&&s.breuk==='Cohesief'?pad(bovenB,kleur):''}
    </g>`+
    (s.klok>=6?(omhoog?pijl('M319 82V42')+pijl('M319 231V272'):pel?pijl('M484 72L502 30')+pijl('M270 231V266'):
      pijl('M338 63h111')+pijl('M261 252H141')):'')+
    metLabels([['Bovenplaat',107,60,155,105],['Onderplaat',486,281,482,211,'end'],
      [opening?s.breuk+' breukvlak':'Lijmlaag',528,153,lijmEind-4,158,'end']])+
    text(s.klok<6?'Bevochtigen en uitharden':s.verschuift?'De last overschrijdt de modelgrens':'De lijmlaag draagt de last',318,332);
}

export function soldeerDetail(p,s) {
  const L=225+5*p.overlap, x=141, y=149, dy=12+p.spleet*15;
  const vul=L*s.bevochtigd;
  const fase=s.klok<5 ? 'Opwarmen':s.gestold?'Gestold':'Afkoelen';
  const vulling=vul>0?pad(`M${x} ${y}h${vul}q-11 ${dy/2} 0 ${dy}H${x-13}q-13 -${dy/2} 13 -${dy}Z`,
    s.gestold?'url(#koper)':'#e8ac49','#99512a',1.5):'';
  return werkvloer()+r(x,100,L+17,49,staal,2)+r(x-34,y+dy,L+28,49,snede,2)+
    vulling+
    (s.klok<5?r(x-42,91,9,65,'url(#koper)',2)+repeat(4,i=>
      pijl(`M${x+24+i*24} 67v26`,'#a94e37',2)):'')+
    metLabels([[s.klok<5?'Warmtetoevoer':'Vaste bovenplaat',449,68,359,109],
      ['Toevoegmetaal',82,74,x-36,115],['Capillaire spleet',532,229,Math.min(x+L-6,x+vul+14),y+dy/2,'end'],
      ['Vaste onderplaat',98,280,153,y+dy+25]])+
    text(fase+' · basismetaal blijft vast',320,325);
}
