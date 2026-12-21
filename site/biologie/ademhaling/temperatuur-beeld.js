// Oorspronkelijk Oefenlab-onderwijsbeeld; illustratief, niet op anatomische schaal.
import { svg } from '../biologie-proeven/beeld.js';
let plaatNr = 0;
const n=(x)=>Number(x.toFixed(2));
const lim=(x)=>Math.max(0,Math.min(1,x));
const path=(d,f='none',s='none',w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ell=(x,y,rx,ry,f,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const txt=(x,y,t,size=15,b=false,a='start')=>`<text x="${x}" y="${y}" fill="#243742" font-size="${size}" text-anchor="${a}"${b?' font-weight="700"':''}>${t}</text>`;
const line=(x,y,px,py)=>path(`M${x} ${y}L${px} ${py}`,'none','#536b73',1.25)+ell(px,py,2,2,'#536b73');
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const layer=(k)=>`url(#tr-${k})`;
const outline='#765e59';
const defs=`<defs>
<linearGradient id="tr-skin" x1="13%" y1="8%" x2="95%" y2="94%"><stop stop-color="#f8d7b6"/><stop offset=".54" stop-color="#d7a180"/><stop offset="1" stop-color="#ad785f"/></linearGradient>
<linearGradient id="tr-eye" x2="0%" y2="100%"><stop stop-color="#fff8eb"/><stop offset="1" stop-color="#dfcab3"/></linearGradient>
<linearGradient id="tr-hair" x2="22%" y2="100%"><stop stop-color="#634538"/><stop offset="1" stop-color="#30231e"/></linearGradient>
<linearGradient id="tr-muscle" x1="14%" y1="0%" x2="85%" y2="100%"><stop stop-color="#db8e78"/><stop offset=".55" stop-color="#a74d48"/><stop offset="1" stop-color="#743638"/></linearGradient>
<linearGradient id="tr-summer" x2="100%" y2="50%"><stop stop-color="#427b87"/><stop offset=".47" stop-color="#6f9fa9"/><stop offset="1" stop-color="#326272"/></linearGradient>
<linearGradient id="tr-winter" x2="100%" y2="75%"><stop stop-color="#416383"/><stop offset=".42" stop-color="#6c8dad"/><stop offset="1" stop-color="#283d59"/></linearGradient>
<linearGradient id="tr-bone" x2="32%" y2="100%"><stop stop-color="#ffecd0"/><stop offset="1" stop-color="#c59f85"/></linearGradient>
<radialGradient id="tr-brain" cx="38%" cy="24%" r="80%"><stop stop-color="#efb6a7"/><stop offset=".54" stop-color="#ce8e83"/><stop offset="1" stop-color="#9f6172"/></radialGradient>
<linearGradient id="tr-epidermis" x2="0%" y2="100%"><stop stop-color="#dca780"/><stop offset=".45" stop-color="#f0be9b"/><stop offset="1" stop-color="#ae6a61"/></linearGradient>
<linearGradient id="tr-dermis" x2="38%" y2="100%"><stop stop-color="#f5d0ae"/><stop offset=".62" stop-color="#efb69b"/><stop offset="1" stop-color="#d78676"/></linearGradient>
<linearGradient id="tr-side" x2="23%" y2="100%"><stop stop-color="#c17d75"/><stop offset="1" stop-color="#9c605a"/></linearGradient>
<linearGradient id="tr-fat" x2="0%" y2="100%"><stop stop-color="#fff0b2"/><stop offset="1" stop-color="#d7a94b"/></linearGradient>
<linearGradient id="tr-gland" x2="70%" y2="100%"><stop stop-color="#bf98bc"/><stop offset="1" stop-color="#755572"/></linearGradient>
<radialGradient id="tr-cheek"><stop stop-color="#b66d61" stop-opacity=".48"/><stop offset="1" stop-color="#b66d61" stop-opacity="0"/></radialGradient>
<radialGradient id="tr-drop" cx="37%" cy="35%" r="70%"><stop stop-color="#e1f4fb"/><stop offset=".68" stop-color="#83bfd8"/><stop offset="1" stop-color="#407b9a"/></radialGradient>
<marker id="tr-signal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0l10 5-10 5Z" fill="#396b61"/></marker>
<marker id="tr-air" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0l10 5-10 5Z" fill="#38758c"/></marker>
</defs>`;
const torso='M154 152C151 166 152 184 167 192L196 202C223 212 235 241 244 275L260 331H220L199 268L200 354H77L79 269L58 331H18L34 275C43 242 55 215 82 203L107 191C120 179 119 165 118 150Z';
const calcArm=(x,ang)=>`<g transform="translate(${x} 255) rotate(${ang})">${path('M-3 -38Q11-30 12-5Q9 21 5 38Q0 41-4 35Q-5 24-11 13Q-18-11-8-30Z',layer('muscle'),'#884a42',1.35)}${many(7,i=>path(`M${-6+i*2.15} -27Q${-12+i*3.1} -3 ${-1+i*.7} 30`,'none',i%2?'#783a39':'#eaa391',.85))}${path('M1 28q0 11 2 17','none','#f1c098',2.2)}</g>`;
const head='M118 160Q112 152 110 139C101 129 97 108 102 89C105 68 125 55 150 56C178 55 196 72 196 97L197 106L209 120Q212 125 201 127L201 135Q204 140 198 142Q200 149 194 155Q186 159 175 155L167 176L122 192Z';
const brain='M110 101C107 85 116 68 136 64C159 59 176 69 183 85C186 99 181 110 169 118Q157 119 151 126L141 125Q140 115 131 111Q114 111 110 101Z';
function torsoBeeld(b,kleding){
 const winter=kleding==='winter', sommer=kleding==='zomer';
 let k=winter?path(torso,layer('winter'),'#384e63',1.7)+path('M111 185q26 12 53 0l16 16-10 24-20-9-11 16-10-16-19 10-18-17Z',layer('winter'),'#344e66',1.4)+path('M139 229v122 M89 232l-13 39m116-39 13 40 M40 265q14 6 24 6m157-6q16-2 23-5','none','#acbdcd',1.2)+many(10,i=>path(`M137 ${236+i*10}h4`,'none','#c0c9cd',.75)):
 sommer?path('M106 192q14 12 34 14 18-3 28-14l26 11q23 10 34 35l-33 10-10-17 13 47v76H79v-77l13-48-10 18-36-11q10-26 35-33Z',layer('summer'),'#497982',1.5)+path('M91 209q50 12 85-3M52 234l35 9m110 0 26-8M88 343h103','none','#a0bac0',1.2):
 path('M82 287q57 13 117 0v67H77Z','#52636e','#45515c',1.6)+path('M77 307q63 8 122 0','none','#c6d0d5',1.3);
 return path(torso,layer('skin'),outline,1.9)+k+
 path('M109 192q32 16 61-1 M105 200q15 9 23 10m35-10q-11 8-20 9','none',winter?'#607c9a':'#94694e',1.25)+
 path(head,layer('skin'),outline,1.65)+ell(176,126,17,11,layer('cheek'))+path('M101 106Q94 88 104 70Q121 48 150 52Q177 51 191 69Q198 78 196 96L191 100Q188 80 165 73Q136 67 119 87L115 108Z',layer('hair'),'#574039',1.4)+
 (winter?path('M98 91q-4-31 16-43 26-18 60-7 25 6 29 38l-4 15q-46-14-101 3Z',layer('winter'),'#364e66',1.65)+path('M103 82q43-14 92-4m-86 7q40-11 81-4','none','#94acc2',1.2):'')+
 path('M104 84q21-24 47-24m-44 29q18-20 38-23m11-6q24 5 38 25','none','#866250',.9)+ell(183,109,8,3.8,layer('eye'),'#865f4e',.85)+ell(186,109,1.9,3,'#554c3c')+path('M175 104q8-5 16-2 M191 135q5 1 11-2 M177 149q10 3 19-2','none','#916555',1.05)+
 ell(120,119,8,12,layer('skin'),'#926a55',1.1)+path('M117 123q-4-8 3-10 4 2 1 7','none','#986a55',1.2)+
 '<g opacity=".8">'+calcArm(66,21)+calcArm(210,-21)+'</g>'+
 (b.koud>.02?path('M42 228l-7 6 7 6-7 6 M88 277l7 6-7 6 7 6 M187 230l-7 6 7 6-7 6 M238 273l7 6-7 6 7 6','none','#725229',2.45):'');
}
function hersenInzet(){
 const folds=['M117 90q-3-11 10-13 4-2 3-7','M122 103q12-1 9-11-1-8 8-10 8-2 8-13','M135 107q11-3 7-11-4-8 9-10 11-3 8-14','M147 112q5-6 2-11-5-8 9-10 11-3 9-10','M157 115q10-6 7-13 0-5 9-9','M167 113q13-8 10-17','M112 92q10 1 13 6 4 3 10 0','M155 79q5 4 12 1'];
 let b=path('M104 103C99 79 116 60 136 58C160 54 181 66 189 84Q194 104 176 118L156 128L135 130L122 120Z',layer('bone'),'#8f6e5f',1.1)+path(brain,layer('brain'),'#84545d',1.45);
 b+=folds.map(d=>path(d,'none','#965e66',1.25)+`<g transform="translate(0 -.65)">${path(d,'none','#efb6a8',.52)}</g>`).join('');
 b+=path('M129 103q7-13 18-11 14 1 18 10l-4 5q-5-8-13-7-8-1-13 6Z','#f0c4ae','#a67b73',.82)+path('M160 112q9 3 11 11l-2 8q-8-4-13-12Z','#996170','#6d4553',.9);
 b+=path('M136 108q6-5 12 0l-2 7-7 1-3-3Z','#79468d','#fff3e8',1)+path('M141 116l1 7','none','#ab7377',1)+ell(142,125,4.2,2.7,'#dfa0a2','#9c6671',.8);
 return b;
}
function zweetDruppel(x,y,r){return `<g data-zweetdruppel="" transform="translate(${x} ${y}) scale(${r})">${path('M0-8Q-3-2-5 2a5 5 0 1 0 10 0Q3-2 0-8Z',layer('drop'),'#3c839b',.9)}${path('M-2 0q-2 3 0 5','none','#f4faff',.9)}</g>`}
function haar(x,koud){
 const top=koud?x-7:x-22, y=koud?79:88;
 return path(`M${x+16} 222Q${x+8} 170 ${x} 115Q${x-4} 103 ${x+2} 100Q${x+8} 103 ${x+13} 121L${x+24} 216Q${x+24} 230 ${x+16} 222Z`,'#ba7c70','#995a56',1)+
 path(`M${x+18} 217Q${x+6} 143 ${x+1} 114Q${x-4} 96 ${top} ${y}`, 'none','#66483b',3.3)+ell(x+19,217,5,7,'#825548','#684436',.9)+
 path(`M${x+13} 167Q${x+20} 151 ${x+39} ${koud?125:131}L${x+45} ${koud?121:126}Q${x+28} 151 ${x+16} 174Z`,layer('muscle'),'#a25251',.7)+
 piloSebum(x+14,139);
}
const piloSebum=(x,y)=>ell(x+1,y,5,5,'#e7b973','#bf8961',.7)+ell(x+6,y-3,4,4,'#e7b973','#bf8961',.7)+ell(x+8,y+3,4,3.3,'#e7b973','#bf8961',.7);
function huidBeeld(b,s,labels=true,vlak=false){
 const koud=b.koud>.02, warm=b.warm>.02;
 const genoeg=lim(1-.86*(s.vocht??50)/100), zweetAfvoer=b.zweet*genoeg;
 const vet={dun:22,gemiddeld:37,dik:58}[s.vet]||37, onder=312, rand=onder-vet;
 const vaatbreed=n(7+7*b.warm-3.1*b.koud);
 const lip=koud?'M415 119q12-4 23-5 11 0 15-6 7-5 16 6 8 6 42 5 10 0 16-5 9-7 19 1 11 5 41 4 25 0 41-4 12-1 35 4':'M415 119q18-3 40-2 36 2 72 0 42 3 82 0 36-2 54 2';
 const huidvlak=lip+'L663 312H415Z';
 const buik=lip+'V138h-248Z';
 const hoofdBloed=`M428 ${n(rand-15)}Q468 ${n(rand-29)} 502 ${n(rand-24)}T583 ${n(rand-15)}Q625 ${n(rand-8)} 648 ${n(rand-19)}`;
 let h=vlak?'':path('M415 119l17-19h238l-7 19Z',layer('epidermis'),'#956d63',1.25)+path('M663 119l7-19v187l-7 25Z',layer('side'),'#976355',1.4);
 h+=path(huidvlak,layer('dermis'),'#986659',1.5)+`<g data-vetdikte="${vet}">${path(`M415 ${rand}Q447 ${rand-5} 475 ${rand}T536 ${rand}T598 ${rand}T663 ${rand}L663 312H415Z`,layer('fat'),'#af8e53',1.15)}</g>`;
 h+=many(vet>50?26:vet>30?18:11,i=>{
   const row=i<11?0:i<21?1:2, x=425+(i%11)*21.5+(row%2?7:0), y=rand+9+row*14+(i%3)*1.25;
   return ell(x,y,7+(i%3),5.5+(i%2),i%3?'#f8dd86':'#ffeaa0','#ccab68',.72)+path(`M${x-4} ${y-1}q3-4 5-2`,'none','#fff4c9',.7);
 });
 h+=path(buik,layer('epidermis'),'#99695d',1.25);
 h+=many(4,i=>path(`M417 ${123+i*3}q21-2 42 0t45 0t54 0t59 0t45 0`,'none',i%2?'#b67b6e':'#ffce99',.67));
 h+=many(19,i=>{const x=423+(i*47)%226,y=149+(i*39)%Math.max(30,rand-156);return path(`M${x} ${y}q5-4 9-1t7-2`,'none',i%2?'#efc6a9':'#ba7c70',.63);});
 h+=`<g data-huidvatbreedte="${vaatbreed}">${path(hoofdBloed,'none','#853c46',vaatbreed+.8)+path(hoofdBloed,'none','#b65452',vaatbreed)+path(hoofdBloed,'none','#e3a08d',Math.max(1,vaatbreed*.22))}</g>`;
 h+=path(`M426 ${rand-3}Q465 ${rand-12} 486 ${rand-9}T550 ${rand-2}T620 ${rand-11}L653 ${rand-5}`,'none','#536d8f',3.3);
 h+=path(`M506 ${rand-23}Q499 ${rand-43} 510 219T526 186Q532 167 538 172Q545 177 540 192`, 'none','#ae6964',2.2);
 h+=haar(448,koud)+haar(591,koud);
 const porie=554, coilY=Math.min(248,rand-23);
 const duct=`M${porie} 119v21q-12 15 0 27t-1 24q-15 17 4 25l5 8v${coilY-224}`;
 const coil=`M562 ${coilY}c11-13 22-4 17 4s-27 7-24-5 27-16 30-3-19 20-30 11-2-23 13-21 25 14 16 24-36 6-37-8 12-18 17-11`;
 h+=path(duct,'none','#795777',4.35)+path(duct,'none','#c99ab8',2.2)+path(coil,'none','#71516e',5.9)+path(coil,'none','#c497b7',3.4)+path(coil,'none','#edc8da',.85)+ell(porie,119,3,1.8,'#875969','#faf2dd',.8);
 if(warm){
   const zichtbaar=Math.min(5,1+Math.ceil(b.warm*4+(1-genoeg)));
   h+=many(zichtbaar,i=>zweetDruppel(512+i*15,(i%2?104:96),.57+b.warm*.38));
 }
 if(warm && zweetAfvoer>5){
   h+=many(Math.max(1,Math.min(4,Math.round(zweetAfvoer/105))),i=>`<path data-verdampingspijl="" d="M${526+i*19} 83q${i%2?5:-5}-8 1-13" fill="none" stroke="#38758c" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#tr-air)"/>`);
 }
 if(labels){
 h+=txt(419,71,'Opperhuid',13,true)+line(482,68,493,124);
 h+=txt(423,190,'Lederhuid',13,true);
 h+=txt(612,210,'Zweetklier',14,true)+line(607,206,575,coilY);
 h+=txt(493,330,'Huidbloedvat',14,true)+line(551,316,536,rand-24);
 h+=txt(660,327,'Vetlaag',14,true,'end')+line(640,314,629,rand+11);
 }
 return h;
}
/* Nieuwe overzichtsplaat. Geen gezichtsdetails of open spier-vensters:
   alleen structuur die in de regelkring een functie heeft. */
const atlasBronnen = 'Ontwerp naar anatomische referenties op Wikimedia Commons: Blausen 0536 HypothalamusLocation en Human skin anatomy numbered. Eigen paden.';
const paneel=(nummer,titel,sub)=>`<rect x=".75" y=".75" width="258.5" height="284.5" rx="13" fill="#fffffc" stroke="#cdd8d8" stroke-width="1.5"/>${ell(26,26,13,13,'#244c52')}${labelAtlas(26,30,nummer,12,'#fff','middle')}${txt(48,31,titel,19,true)}${txt(15,57,sub,13)}`;
const labelAtlas=(x,y,t,grootte,kleur,anker='start')=>`<text x="${x}" y="${y}" font-size="${grootte}" font-weight="700" fill="${kleur}" text-anchor="${anker}">${t}</text>`;
const markeer=(nummer,x,y)=>ell(x,y,8,8,'#264e57','#fff',1.5)+labelAtlas(x,y+3.7,nummer,9.5,'#fff','middle');
function atlasLichaam(kleding,koud,warm){
  const huid='#d4a686',rand='#786961';
  const stof=kleding==='winter'?'#55707e':kleding==='zomer'?'#688d8c':'#d4a686';
  const hoofd='M102 129 C93 119 89 107 91 93 C91 76 101 62 116 57 C134 51 149 55 158 65 C166 74 168 84 166 94 C167 99 173 104 177 111 Q178 114 171 116 L170 123 Q175 131 166 136 C161 143 154 143 145 141 Q139 148 140 157 C125 163 112 158 103 151 Q106 142 102 129 Z';
  const romp='M104 146 C96 157 85 163 70 169 C56 176 50 190 44 208 L32 240 H66 L78 208 L79 246 H185 L181 208 L194 240 H227 L216 205 C209 183 204 176 188 169 C171 161 152 156 143 146 C132 158 119 159 104 146 Z';
  const spieren=path('M67 184 C74 187 67 210 57 224 C53 226 51 222 53 215 C56 201 60 190 67 184 Z M196 185 C203 188 209 202 211 214 C212 222 208 226 205 222 C196 209 192 192 196 185 Z',koud?'#963d43':'#966367','#72373e',.8);
  return '<g transform="translate(13 23) scale(.9)">'+path(romp,stof,rand,1.3)+path(hoofd,huid,rand,1.25)+
    path('M93 100 C88 90 91 78 99 67 C112 53 133 50 151 59 C163 67 168 78 165 88 C155 75 140 73 127 77 C115 80 110 89 107 100 Z','#51473e',rand,1)+
    (kleding==='winter'?path('M91 91 C86 72 101 56 119 51 C141 46 163 57 168 83 L167 94 C146 86 119 85 91 94Z','#55707e','#425d6a',1.25):'')+
    path('M104 155 Q124 171 145 153 M77 191 L71 208 M186 190 L192 209','none','#f8f0e2',1.2)+
    ell(109,108,5,8,huid,rand,1)+path('M111 104q-4 2-2 7','none',rand,.9)+
    ' <g opacity="'+(koud?.91:.43)+'">'+spieren+'</g>'+

    (koud?path('M43 198l-5 5 5 5m177-11 5 5-5 5','none','#963d43',1.8):'')+
    '</g>'+txt(130,271,koud?'Spieren rillen':warm?'Afvoer van warmte neemt toe':'Geen extra rillen',13,true,'middle');
}
function atlasHersenen(){
  const buiten='M50 161 C39 140 47 108 66 90 C89 70 123 67 154 73 C187 78 209 102 210 128 C213 147 200 163 186 172 C172 180 157 179 143 177 L131 186 C112 188 86 188 70 180 C61 175 55 169 50 161 Z';
  let s=path(buiten,'#e6b9aa','#946568',1.25)+path('M194 155 C214 153 220 165 217 174 C210 188 192 189 175 182 Q166 178 168 172 Q180 163 194 155 Z','#c98e84','#946568',1.15)+
    path('M153 153 C157 159 161 168 157 173 L153 191 Q148 197 141 193 L139 174 Q133 166 137 157Z','#bf827b','#946568',1.1);
  const groeven=['M54 128 C65 121 69 132 81 126 S95 110 95 100','M65 103 Q78 105 85 96 T107 86','M69 153 Q86 154 92 141 L103 127','M85 169 C96 162 106 164 112 154','M102 111 Q121 107 124 90','M119 77 Q128 86 137 86 T150 77','M145 83 Q152 94 166 98 T185 91','M175 110 Q198 110 200 122','M167 123 Q181 128 177 139 T191 156','M114 172 Q128 167 131 158','M183 170 Q194 165 210 169 M185 176 Q198 173 213 177 M185 182 Q197 180 206 183'];
  s+=groeven.map(d=>path(d,'none','#a67875',1.08)).join('');
  s+=path('M86 147 C93 127 109 118 130 118 C149 119 163 129 171 141 L166 146 C157 139 145 132 130 132 C112 131 101 141 95 151 Z','#f2d4c2','#b88482',1.1);
  s+=path('M111 151 C117 147 125 147 132 151 Q136 154 132 161 L124 164 114 160 Z','#744563','#fff2e5',1.1)+path('M126 162l-3 13','none','#91526d',1.3)+ell(120,176,6,3.8,'#d7899b','#9a4f6c',1);
  return s+path('M103 211 L103 172 L122 155','none','#536b73',1.25)+ell(122,155,2,2,'#536b73')+line(155,226,121,176)+txt(32,223,'Hypothalamus',13,true)+txt(162,233,'hypofyse',12)+txt(130,267,'Stuurt via zenuwen reacties aan',13,true,'middle');
}
function atlasHuid(b,s){
  const keys=['Opperhuid','Lederhuid','Haarspiertje','Bloedvat','Zweetklier','Vetlaag'];
  const vet={dun:22,gemiddeld:37,dik:58}[s.vet]||37, onder=312-vet;
  const punten=[[81,101],[31,124],[65,112],[71,n(.68*(onder-24)+13)],[124,n(.68*Math.min(248,onder-23)+13)],[42,n(.68*(onder+10)+13)]];
  return `<g transform="translate(-263 13) scale(.68)">${huidBeeld(b,s,false,true)}</g>`+
     punten.map((pt,i)=>markeer(i+1,pt[0],pt[1])).join('')+
     keys.map((k,i)=>{const x=i<3?22:142,y=244+(i%3)*15;return markeer(i+1,x,y-4)+txt(x+13,y,k,11.4);}).join('');
}
export function lichaam(b,s={},smal=globalThis.matchMedia?.('(max-width: 600px)').matches ?? false){
 const koud=b.koud>.02,warm=b.warm>.02;
 const toestand=warm?(s.vocht??50)>=75?'Zweten · verdamping geremd':'Zweten en verdamping':koud?'Kippenvel en rillen':'Dicht bij de streefwaarde';
 const w=smal?288:826, h=smal?934:350, centers=smal?[[14,17],[14,312],[14,607]]:[[12,16],[283,16],[554,16]];
 const panels=[
   paneel('1','Waarnemen','Receptoren meten temperatuur')+atlasLichaam(s.kleding||'zomer',koud,warm),
   paneel('2','Regelen','Hersenen van opzij · schematisch')+atlasHersenen(),
   paneel('3','Reageren','Huid in doorsnede')+atlasHuid(b,s)
 ];
 return svg(`Temperatuurregeling. Eerst waarnemen, dan regelen via de hypothalamus, dan reageren. Hypothalamus boven de hypofyse. Huid in doorsnede met opperhuid, lederhuid, haarspiertje, zweetklier, vetlaag en bloedvat. ${toestand}. Huidvaten ${warm?'wijder':koud?'smaller':'ongeveer normaal'}.`,`
 ${defs}<desc>${atlasBronnen}</desc><rect width="${w}" height="${h}" rx="14" fill="#eef3ef"/>
 ${panels.map((p,i)=>`<g transform="translate(${centers[i].join(' ')})">${p}</g>`).join('')}
 ${txt(w/2,h-16,toestand,15,true,'middle')}
 `,w,h).replaceAll("tr-",`tr${++plaatNr}-`);
}

export function tegelSVG(){
 const cold={warm:0,koud:.52,zweet:0}, hot={warm:.86,koud:0,zweet:585};
 return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300" role="img" aria-label="Temperatuurregeling: winterkleding en huiddoorsnede">
 ${defs}<defs><linearGradient id="achter" x2="95%" y2="100%"><stop stop-color="#f8f2e7"/><stop offset="1" stop-color="#dce8e7"/></linearGradient></defs>
 <rect width="600" height="300" fill="url(#achter)"/><rect x="11" y="12" width="578" height="276" rx="14" fill="#fffffa" stroke="#d7e2db"/>
 <g transform="translate(6 -24) scale(.84)">${torsoBeeld(cold,'winter')}</g>
 <circle cx="266" cy="82" r="52" fill="#faf2e7" stroke="#d8bbab" stroke-width="2"/>
 <g transform="translate(92 -43) scale(1.23)">${hersenInzet()}</g>
 <path d="M170 66Q191 57 214 66M311 105Q325 119 332 145" fill="none" stroke="#6b9887" stroke-width="2" stroke-dasharray="5 6"/>
 <g transform="translate(-116 -62) scale(1.03)">${huidBeeld(hot,{vet:'gemiddeld',vocht:42},false)}</g>
 </svg>`;
}
