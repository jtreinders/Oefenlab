// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaat,getal} from '../../opgaven4s/a/opgave.js';

export const delenInSituaties = kandidaat('rk.g.017',['rest','volle-groepen','capaciteit'],(tier,variant,trek)=>{
 const deler=trek(2,[5,9,12,24,32][tier-1]);
 const groepen=trek(2,5*tier+4);
 const rest=trek(0,deler-1);
 const totaal=groepen*deler+rest;
 const voorbeelden={
  rest:[`Er zijn ${totaal} kaarten. In een vol doosje passen ${deler} kaarten. Hoeveel kaarten blijven over als je zoveel mogelijk doosjes vult?`,rest,'Het gaat om de kaarten die buiten de volle doosjes overblijven.'],
  'volle-groepen':[`Er zijn ${totaal} broodjes. Je vult zakjes met precies ${deler} broodjes. Hoeveel zakjes kun je helemaal vullen?`,groepen,'Tel alleen zakjes met het volledige aantal broodjes.'],
  capaciteit:[`Er gaan ${totaal} mensen mee. Per busje mogen er maximaal ${deler} mee. Hoeveel busjes heb je minimaal nodig?`,groepen+Number(rest>0),'Iedereen moet mee. Bij mensen over heb je één extra busje nodig.'],
 };
 const [prompt,uitkomst,feedback]=voorbeelden[variant];
 return {
  prompt,velden:[getal('uitkomst','Antwoord',feedback,{notation:'integer'})],
  oplossingen:{uitkomst},signalen:[variant],
  hints:[`Reken eerst ${totaal} : ${deler} met rest.`,feedback],
  uitleg:`${totaal} = ${deler} × ${groepen} + ${rest}. In deze situatie is het antwoord ${uitkomst}.`,
 };
});
