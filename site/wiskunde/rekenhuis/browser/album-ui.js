// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
import {multiplierBps,factorText} from './permanent-bonus.js';
import {levels,rights,label,items,isBuild} from './progression-config.js';
import {proofSkills,setOverview} from './progression.js';
export function renderAlbum(target,state){
 const p=state.progression,next=levels[p.levelHighWater],proofs=proofSkills(state).size;
 const node=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e;};
 target.replaceChildren(node('h2','Jouw verzamellevel · '+p.levelHighWater+' van 20'));
 target.append(node('p',next?`${p.xpHighWater} XP · nog ${Math.max(0,next.xp-p.xpHighWater)} XP en ${Math.max(0,next.proofs-proofs)} andere vaardigheden zelfstandig laten lukken tot level ${next.level}.`:`${p.xpHighWater} XP · Je hebt het hoogste verzamellevel bereikt.`));
 if(next){const meter=document.createElement('progress');meter.max=next.xp;meter.value=Math.min(p.xpHighWater,next.xp);meter.setAttribute('aria-label','XP naar level '+next.level);target.append(meter);}
 target.append(node('p',`${proofs} vaardigheden met zelfstandig bewijs. Een licht bewijs vraagt vier goede eerste antwoorden zonder hulp op passend of hoger niveau, in twee reeksen en twee varianten. Bestaande eerste beheersing telt ook.`));
 target.append(node('p',`Je bouwlevel blijft ${1+Math.floor(state.earnedCoins/800)}. XP kun je niet uitgeven. Bestaande koop- en bouwmogelijkheden blijven beschikbaar.`));
 const overview=setOverview(state),awarded=overview.filter(s=>s.awarded).length;
 target.append(node('h3',`Verzamelalbum · ${awarded} van ${overview.length} sets · muntbonus ${factorText(multiplierBps(awarded))}`),node('p','Sets worden automatisch één keer vastgelegd zodra jouw artikelen en albumrecht compleet zijn. Opbergen behoudt je claim. Geleende meubels tellen niet mee.'));
 if(p.legacy)target.append(node('p','Je eerdere voortgang en bezit zijn erkend. Complete sets met bestaande artikelen hoeven niet op een albumlevel te wachten.'));
 const grid=node('div','');grid.className='album-grid';
 for(const set of overview){const card=node('section','');card.className='ol-card';card.append(node('h4',set.name),node('p',set.awarded?'✓ Blijvend verzameld':set.missing.length?`${set.ids.length-set.missing.length} van ${set.ids.length} artikelen in bezit`: 'Alle artikelen in bezit'));
 if(!set.awarded&&!set.eligible)card.append(node('p','Albumrecht vergrendeld tot verzamellevel '+rights.get('set:'+set.id)+'.'));
 if(set.missing.length){const list=node('ul','');for(const id of set.missing)list.append(node('li',(items.find(i=>i.id===id)?.name??id)+(items.find(i=>i.id===id)?.proposed?' · toekomstige inhoud, nog niet te koop':'')));card.append(node('p','Ontbrekende artikelen:'),list);}grid.append(card);}
 target.append(grid,node('h3','Permanente muntbonus · '+factorText(multiplierBps(awarded))),node('p','Deze factor geldt voor basismunten van goede antwoorden op passend of hoger niveau. De eerste vier sets geven elk +0,15; de volgende vier +0,075; de laatste twee +0,05. Maximum: ×2.'),node('p','Reeksbonussen, beheersing, antwoorden onder niveau en XP blijven gelijk. Tijdelijke boosters geven hun eigen extra over dezelfde basis. Delen van een munt blijven bewaard tot ze samen een hele munt vormen. Nieuwe sets tellen vanaf de volgende reeks. Muziekkamer bevat toekomstige artikelen en is nog niet compleet te maken.'));
 const details=node('details','');details.append(node('summary','Nog vergrendelde verzamelinhoud'));
 const list=node('ul','');for(const [id,level]of rights)if(!p.unlockedRights.includes(id))list.append(node('li',`${label(id)} · ${isBuild(id)?'vanaf '+levels[level-1].xp+' XP · Bouwen beschikbaar door oefenen':'verzamellevel '+level}`));
 details.append(node('p','Deze rechten worden alvast bijgehouden. Ze blokkeren in deze fase geen bestaande aankopen. Nieuwe artikelen uit het ontwerp zijn nog niet toegevoegd aan de winkel.'),list);target.append(details);
}
