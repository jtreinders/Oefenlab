import { toonAfbeelding } from '../../../afbeeldingen/bibliotheek.js';
// Alleen expliciete IDs. De centrale weergave dwingt goedkeuring en foutterugval af.
export function photo11(host, id, anonymous = false) {
 return toonAfbeelding(host,{id},{anoniem:anonymous,bijschrift:!anonymous}).then(a=>{
  if(anonymous && a && host.querySelector('figure')?.dataset.afbeeldingId===a.id) {
   host.querySelector('img').alt='Afbeelding bij de beschreven situatie. Je kunt de vraag ook met de tekst beantwoorden.';
  }
  return a;
 });
}
