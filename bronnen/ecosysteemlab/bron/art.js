/* Kleine, lokale vectorillustraties; schematisch, niet anatomisch op schaal. */
var ECO_ART=(function(){
const eye=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#172b33"/>`;
const leaf=(x,y,c='#497f43')=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="${c}" transform="rotate(-30 ${x} ${y})"/>`;
const legs='<path d="M24 39v12m10-12v12m15-12v12m8-12v12" fill="none" stroke="currentColor" stroke-width="4"/>';
function mammal(c,tail,ears,neck=''){return `<g style="color:${c}" fill="${c}">${tail}<ellipse cx="36" cy="35" rx="22" ry="12"/>${legs}${neck}<path d="M51 31L57 18 70 20 79 30 66 34Z"/>${ears}</g>${eye(66,25)}<circle cx="78" cy="30" r="2" fill="#172b33"/>`;}
const art={
eik:'<path d="M41 57V27m0 15L25 29m16 7 18-13" stroke="#78553b" stroke-width="7" fill="none"/><path d="M15 30C2 15 19 4 30 9 42-7 62 3 61 13 84 12 83 35 65 38 50 47 27 44 15 30Z" fill="#48763e"/>',
struik:'<path d="M38 57V30m0 18L16 26m22 12 22-12" stroke="#795636" stroke-width="3"/><path d="M7 39Q1 18 23 20 25 4 43 17 68 6 69 28 87 39 63 49H25Z" fill="#628344"/>',
gras:'<path d="M6 56Q8 28 18 15L18 55Q23 20 36 4L30 55Q43 25 50 17L43 56Q58 19 70 10L56 56Q70 36 78 32" stroke="#5c8a42" stroke-width="4" fill="none"/>',
bosbes:'<path d="M40 59V11M40 43 16 30m24 4 22-15" stroke="#617b3f" stroke-width="3"/>'+leaf(21,27)+leaf(58,20)+leaf(38,13)+leaf(57,43)+'<g fill="#414d81"><circle cx="22" cy="40" r="6"/><circle cx="33" cy="46" r="6"/><circle cx="58" cy="32" r="6"/></g>',
vos:mammal('#bb6b35','<path d="M18 35Q-8 12 5 49Q14 55 28 41Z"/><path d="M5 49Q0 40 1 33L13 45Z" fill="#f5e8cf"/>','<path d="M55 23L55 8 64 21 67 10 71 24Z"/>'),
wolf:mammal('#7c7c70','<path d="M21 33Q5 29 1 47L8 48 29 38Z"/>','<path d="M55 23L57 9 64 20 69 11 71 25Z"/>'),
konijn:'<ellipse cx="34" cy="39" rx="23" ry="15" fill="#a18b71"/><circle cx="57" cy="30" r="12" fill="#a18b71"/><ellipse cx="54" cy="12" rx="5" ry="14" fill="#a18b71"/><ellipse cx="64" cy="12" rx="4" ry="14" fill="#a18b71"/><circle cx="11" cy="38" r="6" fill="#f4eddb"/><path d="M27 51h21m7-9 16 5" stroke="#897257" stroke-width="5"/>'+eye(61,28),
muis:'<path d="M20 42Q-5 61 5 20" stroke="#c59888" stroke-width="3" fill="none"/><ellipse cx="39" cy="39" rx="22" ry="13" fill="#9a7d61"/><path d="M48 27Q65 22 76 40L52 45Z" fill="#9a7d61"/><circle cx="55" cy="26" r="8" fill="#bc9984"/>'+eye(65,34),
hert:mammal('#9c6b3e','','','<path d="M49 35L55 15 63 15 61 38Z"/><path d="M57 20L51 5m4 7-8-2m14 9L69 4m-4 7 9-3" stroke="#6b5137" stroke-width="2" fill="none"/>'),
wezel:'<path d="M23 40Q2 27 2 42" stroke="#96623c" stroke-width="7" fill="none"/><ellipse cx="39" cy="38" rx="24" ry="8" fill="#96623c"/><circle cx="65" cy="32" r="9" fill="#96623c"/><ellipse cx="44" cy="42" rx="20" ry="4" fill="#f0dec2"/><path d="M24 43v8m33-8v8" stroke="#96623c" stroke-width="4"/>'+eye(69,30),
egel:'<path d="M7 45L8 29 15 31 17 19 24 22 29 12 35 18 43 13 48 21 55 20 59 34 74 43 57 48Z" fill="#79654d"/><path d="M56 33L78 43 58 48Z" fill="#bca082"/>'+eye(65,40),
rups:'<g fill="#7b9a42" stroke="#526a36" stroke-width="1.5"><circle cx="15" cy="39" r="9"/><circle cx="28" cy="35" r="10"/><circle cx="42" cy="35" r="10"/><circle cx="56" cy="34" r="10"/><circle cx="69" cy="28" r="10"/></g><path d="M16 47v5m15-9v8m15-8v8m15-10v7" stroke="#526a36" stroke-width="2"/>'+eye(73,25),
slak:'<path d="M8 48H68Q76 43 72 32L66 32V43H16Z" fill="#a58b66"/><circle cx="34" cy="32" r="18" fill="#b69662" stroke="#74583d" stroke-width="2"/><path d="M40 33Q40 20 27 24T29 40Q40 43 46 34M67 34L63 22m10 12 5-12" stroke="#74583d" stroke-width="2" fill="none"/>',
mees:'<path d="M26 39L7 49 15 30Z" fill="#536874"/><ellipse cx="43" cy="35" rx="20" ry="15" fill="#d5ba54"/><path d="M30 25Q57 22 56 40L25 39Z" fill="#60756b"/><circle cx="62" cy="23" r="12" fill="#293d3b"/><ellipse cx="65" cy="26" rx="6" ry="4" fill="#e9ead6"/><path d="M73 22L81 26 73 28Z" fill="#495b55"/><path d="M40 47v9m12-10v9" stroke="#665b45" stroke-width="2"/>'+eye(66,20),
uil:'<ellipse cx="41" cy="36" rx="22" ry="22" fill="#8a6950"/><circle cx="41" cy="22" r="20" fill="#ad8d6b"/><circle cx="32" cy="23" r="10" fill="#dbccb0"/><circle cx="50" cy="23" r="10" fill="#dbccb0"/><path d="M38 29L42 37 46 29Z" fill="#786343"/><path d="M30 52v7m22-7v7" stroke="#66513d" stroke-width="3"/>'+eye(32,23)+eye(50,23),
zeegras:'<path d="M15 59Q3 32 16 8M24 59Q31 25 25 3M38 59Q25 27 42 8M48 59Q60 21 55 3M61 59Q58 35 74 15" stroke="#4d7e58" stroke-width="4" fill="none"/>',
wier:'<path d="M40 59Q52 31 39 5M42 45Q13 50 22 24M44 34Q70 40 64 13M40 25Q18 28 29 3" stroke="#7d8740" stroke-width="8" fill="none"/>',
slikalg:'<path d="M4 48Q31 30 79 47V57H4Z" fill="#8c8b54"/><g fill="#b1a86b"><ellipse cx="19" cy="44" rx="7" ry="3"/><ellipse cx="40" cy="48" rx="8" ry="4"/><ellipse cx="62" cy="44" rx="6" ry="3"/></g>',
fyto:'<g stroke="#4f8058" fill="#a7bd73" stroke-width="2"><ellipse cx="24" cy="27" rx="12" ry="20"/><ellipse cx="58" cy="36" rx="13" ry="18"/><path d="M24 8v38M12 25h24M58 20v32M45 36h26"/></g>',
zoo:'<g fill="none" stroke="#a56f59" stroke-width="2"><path d="M39 18Q12-5 5 5M42 18Q70-4 79 9M33 25 17 22m31 3 18-3M33 34 15 36m33-2 18 3M36 43 22 51m24-8 16 10M40 48l-6 12m7-12 7 12"/><ellipse cx="40" cy="31" rx="10" ry="20" fill="#d6aa8f"/></g>'+eye(37,19),
mossel:'<path d="M15 51Q4 26 48 9Q71 2 69 24Q60 56 15 51Z" fill="#344e61" stroke="#213747" stroke-width="2"/><path d="M19 46Q41 40 61 15M24 49Q47 43 65 24" stroke="#788398" stroke-width="2" fill="none"/>',
wadslak:'<path d="M16 51H69L75 43 63 43Z" fill="#a9987f"/><path d="M24 45L39 5 60 44Z" fill="#91836d" stroke="#665e52" stroke-width="2"/><path d="M33 20h13m-18 9h22m-25 9h31" stroke="#c2b196" stroke-width="2"/>',
zeeegel:'<g stroke="#6d4b62" stroke-width="3">'+Array.from({length:16},(_,i)=>{let a=i*Math.PI/8;return `<path d="M40 32L${40+28*Math.cos(a)} ${32+28*Math.sin(a)}"/>`;}).join('')+'<circle cx="40" cy="32" r="20" fill="#916d82"/></g>',
zeester:'<path d="M40 4L48 25 75 23 55 38 62 59 40 46 18 59 25 37 5 23 32 25Z" fill="#bf8056" stroke="#926041" stroke-width="2"/><g fill="#e3b891"><circle cx="40" cy="28" r="2"/><circle cx="31" cy="36" r="2"/><circle cx="49" cy="36" r="2"/></g>',
krab:'<g stroke="#856a4e" stroke-width="3" fill="none"><path d="M25 30L9 20 5 6m49 24 17-10 5-14M25 37 5 33m19 11L7 49m20-2-10 12M55 37l21-4M56 44l18 5m-20-2 10 12"/></g><ellipse cx="40" cy="37" rx="23" ry="15" fill="#9b825c"/><path d="M5 7L15 3 14 16 7 20ZM75 7L65 3 66 16 73 20Z" fill="#9b825c"/>'+eye(32,24)+eye(48,24),
zeehond:'<ellipse cx="38" cy="38" rx="29" ry="13" fill="#8b9694"/><circle cx="67" cy="29" r="11" fill="#8b9694"/><path d="M16 41L1 29 5 48 19 45M45 42l15 14-23-6" fill="#697b7b"/><g fill="#657775"><ellipse cx="25" cy="34" rx="3" ry="2"/><ellipse cx="39" cy="40" rx="3" ry="2"/></g>'+eye(71,27),
rotgans:'<ellipse cx="36" cy="37" rx="24" ry="13" fill="#8b8b7c"/><path d="M54 38L57 13Q60 2 69 10L72 20 65 23 65 40Z" fill="#333e3d"/><path d="M56 27l11 2" stroke="#eee9d9" stroke-width="3"/><path d="M28 49v8m18-8v8" stroke="#454942" stroke-width="3"/>'+eye(65,13),
};
function fish(c,thin=false,cod=false){return `<path d="M13 32Q${thin?'42 19':'42 7'} 74 30Q${thin?'42 44':'42 58'} 13 32L2 17V47Z" fill="${c}" stroke="#4b6970" stroke-width="1.5"/><path d="M29 23L39 ${thin?17:10} 49 22M34 41l10 9 7-11" fill="${c}"/><path d="M59 23Q55 31 59 40" stroke="#607678" fill="none"/>${cod?'<path d="M67 37l-3 9" stroke="#607678" stroke-width="2"/><g fill="#64756b"><circle cx="30" cy="30" r="2"/><circle cx="43" cy="25" r="2"/><circle cx="45" cy="35" r="2"/></g>':''}${eye(66,29)}`;}
art.haring=fish('#a3babe');art.spiering=fish('#b8c4ad',true);art.kabeljauw=fish('#9b9f7d',false,true);
art.schimmel='<path d="M30 57V28h10v29Z" fill="#d6c8ae"/><path d="M8 32Q35-5 63 32Z" fill="#a17d60"/><path d="M56 58V39h6v19Z" fill="#d6c8ae"/><path d="M44 42Q60 19 77 42Z" fill="#b9916c"/>';
art.bacterie='<g fill="#8a9c86" stroke="#586e5b" stroke-width="2"><rect x="8" y="12" width="34" height="13" rx="7" transform="rotate(25 25 19)"/><rect x="40" y="36" width="33" height="13" rx="7" transform="rotate(-25 55 42)"/></g>';
const rasters=new Set(('bos noordzee weide stronk '+
 'eik struik gras bosbes muis hert konijn rups slak mees egel uil wezel vos wolf schimmel '+
 'fyto wier zeegras slikalg zoo mossel wadslak zeeegel rotgans haring spiering zeester krab kabeljauw zeehond bacterie '+
 'raaigras pinkster slootalg kroos hoornblad veldmuis oranjetip sprinkhaan watervlo poelslak regenworm stekelbaars kikker reiger weidered').split(' '));
const aangevraagd=new Set();
function basis(id){return art[id]||art.gras;}
function laag(id,x,y,w,h,alternatief,fit='xMidYMax meet'){
 if(!rasters.has(id)||typeof document==='undefined'||typeof Image==='undefined')return alternatief;
 const src=`ecosysteemlab-beeld/${id}.webp`,key='--eco-'+id;
 if(!aangevraagd.has(id)){
  aangevraagd.add(id);
  const img=new Image();
  img.onload=()=>{
   document.documentElement.style.setProperty(key+'-beeld','visible');
   document.documentElement.style.setProperty(key+'-reserve','hidden');
  };
  img.src=src;
 }
 return `<g aria-hidden="true" pointer-events="none"><g style="visibility:var(${key}-reserve,visible)">${alternatief}</g><image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${fit}" style="visibility:var(${key}-beeld,hidden)"/></g>`;
}
function paint(id,x,y,w,h){return laag(id,x,y,w,h,`<g transform="translate(${x} ${y}) scale(${w/84} ${h/64})">${basis(id)}</g>`);}
function shape(id){return paint(id,0,0,84,64);}
function icon(id,cls='species-icon'){return `<svg class="${cls}" viewBox="0 0 84 64" aria-hidden="true">${shape(id)}</svg>`;}
return {shape,basis,paint,laag,icon,ids:Object.keys(art),add:function(id,svg){art[id]=svg;}};
})();
