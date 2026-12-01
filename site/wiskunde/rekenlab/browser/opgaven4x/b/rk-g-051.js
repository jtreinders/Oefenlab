// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';

const hoofd = 'Hoofdrekenen', papier = 'Schriftelijk rekenen', machine = 'Rekenmachine';
const aanpakken = [hoofd, papier, machine];

export const rekenwijze = kandidaat('rk.g.051',['aanpak-kiezen','aanpak-en-uitkomst'],(tier,variant,trek)=>{
 const aanpak = aanpakken[trek(0,aanpakken.length-1)];
 const rond = [100,1000,1000,10000,10000][tier-1];
 const tekort = trek(1,9);
 const aanvullen = trek(11,99)+tier;
 const linkerFactor = trek(103,377)*tier;
 const rechterFactor = trek(13,79)*tier;
 let situatie, som, waarde, reden;
 if(aanpak===hoofd){
  situatie = 'Je hebt geen papier of hulpmiddel. Het eerste getal zit vlak onder een rond getal.';
  som = `${rond-tekort} + ${aanvullen}`;
  waarde = rond+aanvullen-tekort;
  reden = `Tel eerst aan tot ${rond}. Trek het gebruikte deel van ${aanvullen} af en tel de rest erbij.`;
 }else{
  som = `${linkerFactor} × ${rechterFactor}`;
  waarde = linkerFactor*rechterFactor;
  if(aanpak===papier){
   situatie = 'Je hebt geen rekenmachine. Een klasgenoot moet je tussenstappen op papier kunnen nakijken.';
   reden = 'Schrijf de deelproducten op. Tel die aan het eind bij elkaar op.';
  }else{
   situatie = 'Je mag elk hulpmiddel gebruiken. Je moet het exacte product van grote getallen snel controleren.';
   reden = 'Gebruik de rekenmachine voor het exacte product. Controleer de grootte met afgeronde factoren.';
  }
 }
 const rekenUit = variant === 'aanpak-en-uitkomst';
 return {
  prompt:`${situatie} Welke aanpak past het best bij ${som}?${rekenUit?' Bereken ook de exacte uitkomst.':''}`,
  velden:[
   keuze('aanpak','Welke aanpak past?',reden,aanpakken),
   ...(rekenUit?[getal('waarde','Exacte uitkomst','Controleer de uitkomst door de bewerking nog eens uit te voeren.')]:[]),
  ],
  oplossingen:{aanpak,...(rekenUit?{waarde}:{})}, signalen:[variant],
  hints:['Kijk welke middelen zijn toegestaan en hoe precies je antwoord moet zijn.',reden],
  uitleg:`${aanpak} past bij deze situatie. ${reden}`,
 };
});
