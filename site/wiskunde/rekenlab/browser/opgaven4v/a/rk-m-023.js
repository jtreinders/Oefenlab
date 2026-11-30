// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';
import { table } from '../../gegevens4q/gegevens.js';

const euro=cent=>`${Math.floor(cent/100)},${String(cent%100).padStart(2,'0')}`;
const afrondeCent=cent=>Math.floor((cent+2)/5)*5;

export const betalen = kandidaat('rk.m.023',['gepast-betalen','wisselgeld'],(tier,variant,trek)=>{
  const prijs=trek(1,tier*4+2)*100+trek(1,19)*[5,5,5,5,1][tier-1];
  const wissel=variant==='wisselgeld';
  const afronden=tier===5;
  const kassa=afronden?afrondeCent(prijs):prijs;
  const betaald=[500,1000,1500,2000,2500][tier-1]+Math.ceil(kassa/100)*100;
  const verschil=betaald-kassa;
  return {
    prompt:wissel?`Je betaalt contant. Je geeft € ${euro(betaald)}. Bereken hoeveel geld je terugkrijgt.`
      : 'Je betaalt contant en gepast. Hoeveel hele euro en hoeveel losse cent heb je nodig?',
    visual:{soort:'tabellen',tafels:[table('Kassabon',['Omschrijving','Bedrag'],
      [['Prijs voor betaling',`€ ${euro(prijs)}`],...(wissel?[['Gegeven',`€ ${euro(betaald)}`]]:[])])]},
    velden:[
      ...(afronden?[getal('afgerond','Contant te betalen bedrag in euro','Rond het bonbedrag af op de dichtstbijzijnde 5 cent.')]:[]),
      ...(wissel?[getal('wissel','Wisselgeld in euro','Trek het te betalen bedrag van het gegeven bedrag af.')]:[
        getal('hele','Hele euro','Neem de euro’s vóór de komma.',{notation:'integer'}),
        getal('cent','Losse cent','Neem de twee cijfers na de komma.',{notation:'integer'}),
      ]),
    ],
    ...(afronden?{prompt:wissel?`Je geeft € ${euro(betaald)} in contant geld. De kassier rondt het bonbedrag af op de dichtstbijzijnde 5 cent. Bereken het wisselgeld.`
      :'Je betaalt contant en gepast. Rond het bonbedrag af op de dichtstbijzijnde 5 cent. Geef het aantal hele euro en losse cent.'}:{}),
    oplossingen:{...(afronden?{afgerond:euro(kassa)}:{}),...(wissel?{wissel:euro(verschil)}:{hele:Math.floor(kassa/100),cent:kassa%100})},
    signalen:[variant,...(afronden?['contante-afronding']:[])],
    hints:[
      'Eén euro is honderd cent.',
      afronden?'Vergelijk de afstand tot de twee dichtstbijzijnde bedragen op een veelvoud van 5 cent.':'Lees de cijfers voor en na de komma apart.',
      wissel?`Reken ${betaald} cent min ${kassa} cent.`:`Splits ${kassa} cent in euro en losse cent.`,
    ],
    uitleg:wissel?`€ ${euro(betaald)} − € ${euro(kassa)} = € ${euro(verschil)}.`:`€ ${euro(kassa)} is ${Math.floor(kassa/100)} hele euro en ${kassa%100} losse cent.`,
  };
});
