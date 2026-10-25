import {maakOpgave,toetsAntwoord} from './rekenen.mjs';
import {leesVoortgang,bewaarVoortgang,indexOfNul} from './voortgang.mjs';
const el=id=>document.getElementById(id),opslag=leesVoortgang('rekenen');
let nummer=indexOfNul(opslag.nummer),stap=indexOfNul(opslag.stap,maakOpgave(nummer).stappen.length),goed=opslag.goed===true,fouten=0;
function save(){bewaarVoortgang('rekenen',{nummer,stap,goed})}
function toon(){const opgave=maakOpgave(nummer),s=opgave.stappen[stap];
 el('rekenTitel').textContent=opgave.titel;el('rekenContext').textContent=opgave.prompt;
 el('rekenVoortgang').textContent='Opgave '+(nummer+1)+' · stap '+(stap+1)+' van '+opgave.stappen.length;
 el('rekenVraag').textContent=s.vraag;el('rekenInvoer').value=goed?String(s.antwoord).replace('.',','):'';
 for(const id of ['rekenInvoer','rekenCheck','rekenHint'])el(id).disabled=goed;
 el('rekenVolgende').disabled=!goed;el('rekenVolgende').textContent=stap+1<opgave.stappen.length?'Volgende stap':'Volgende opgave';
 el('rekenFeedback').textContent=goed?'Goed. '+s.uitleg:'Bereken de uitkomst. Een hint is beschikbaar.';
}
el('rekenCheck').addEventListener('click',()=>{if(goed)return;const s=maakOpgave(nummer).stappen[stap],raw=el('rekenInvoer').value;
 if(toetsAntwoord(raw,s.antwoord,s.rel??.025,s.abs??0)){goed=true;save();toon();el('rekenVolgende').focus()}
 else{fouten++;el('rekenFeedback').textContent='Nog niet juist. Controleer de formule, machten van tien en eenheden. '+(fouten>=2?s.hint:'Gebruik eventueel Hint.')}
});
el('rekenHint').addEventListener('click',()=>{el('rekenFeedback').textContent='Hint. '+maakOpgave(nummer).stappen[stap].hint});
el('rekenVolgende').addEventListener('click',()=>{if(!goed)return;if(stap+1<maakOpgave(nummer).stappen.length)stap++;else{nummer++;stap=0}goed=false;fouten=0;save();toon();el('rekenInvoer').focus()});
el('rekenInvoer').addEventListener('keydown',e=>{if(e.key==='Enter'&&!goed){e.preventDefault();el('rekenCheck').click()}});
toon();
