/* Cellenlab – eigen tekeningen (SVG): plantencel, dierlijke cel, bacterie, inzoomen, grootte en celdeling.
   Alles eigen werk. Klikbare delen zijn <g class="cd-deel" data-id="…"> met role="button" en tabindex.
   Geen methodenamen of hoofdstuknummers. */
(function () {
'use strict';

/* ---------- uitleg per celonderdeel ---------- */
var D = {
  celwand: {lw: 'de', naam: 'celwand', tekst: 'Een stevige laag om het celmembraan heen. Hij geeft de cel stevigheid en bescherming. Plantencellen hebben een celwand, dierlijke cellen niet.'},
  celmembraan: {lw: 'het', naam: 'celmembraan', tekst: 'Een heel dun vliesje om de cel. Het regelt welke stoffen de cel in gaan en welke eruit gaan.'},
  cytoplasma: {lw: 'het', naam: 'cytoplasma', tekst: 'Het vocht in de cel. Alle andere delen van de cel drijven erin. In het cytoplasma gebeurt veel werk van de cel.'},
  celkern: {lw: 'de', naam: 'celkern', tekst: 'De celkern regelt wat er in de cel gebeurt. In de celkern zit het DNA. Daarin staan de erfelijke eigenschappen.'},
  vacuole: {lw: 'de', naam: 'vacuole', tekst: 'Een blaasje met water en opgeloste stoffen, met een eigen membraan eromheen. Een volle vacuole duwt tegen de celwand. Zo blijft een plant stevig.'},
  bladgroenkorrel: {lw: 'de', naam: 'bladgroenkorrel', tekst: 'Bevat bladgroen. Daardoor is de cel groen. Met energie uit zonlicht maken bladgroenkorrels glucose en zuurstof. Dat heet fotosynthese.'},
  mitochondrium: {lw: 'het', naam: 'mitochondrium', th: true, tekst: 'Hier maakt de cel energie vrij uit glucose. Dat heet verbranding. Cellen die veel energie gebruiken, zoals spiercellen, hebben veel mitochondriën. Planten- en dierlijke cellen hebben ze allebei.'},
  dna: {lw: 'het', naam: 'DNA', tekst: 'Een bacterie heeft geen celkern. Het DNA ligt los in het cytoplasma, als een opgerolde draad.'},
  zetmeelkorrel: {lw: 'de', naam: 'zetmeelkorrel', tekst: 'Een korrel waarin de plant zetmeel opslaat. Zetmeel is een voorraad voedsel. Een aardappel zit vol cellen met zetmeelkorrels.'},
  kleurstofkorrel: {lw: 'de', naam: 'kleurstofkorrel', tekst: 'Een korrel met kleurstof. Kleurstofkorrels geven veel bloemen en vruchten hun kleur, bijvoorbeeld het oranje van een wortel (peen) en het rood van een tomaat.'},
  zweepdraad: {lw: 'de', naam: 'zweepdraad', tekst: 'Een lange draad die ronddraait. Daarmee zwemmen sommige bacteriën vooruit.'},
  bcelwand: {lw: 'de', naam: 'celwand', tekst: 'Ook een bacterie heeft een celwand om het celmembraan. Hij is anders gebouwd dan de celwand van een plant.'}
};

/* ---------- hulpjes ---------- */
function deel(id, naam, inhoud) {
  return '<g class="cd-deel" data-id="' + id + '" tabindex="0" role="button" aria-label="' + naam + '">' + inhoud + '</g>';
}
var NR = 0;
function lbl(x, y, px, py, tekst, kant, id, k) {
  NR++; k = k || 1;
  var tx = kant === 'l' ? x - 6 * k : x + 6 * k, anc = kant === 'l' ? 'end' : 'start', cx = kant === 'l' ? x - 20 * k : x + 20 * k;
  return '<g class="cd-lbl" data-voor="' + id + '" data-nr="' + NR + '" data-naam="' + tekst + '"><line x1="' + x + '" y1="' + y + '" x2="' + px + '" y2="' + py + '" class="cd-lijn"/><circle cx="' + px + '" cy="' + py + '" r="' + (3.5 * k) + '" class="cd-punt"/>' +
    '<text x="' + tx + '" y="' + (y + 7 * k) + '" text-anchor="' + anc + '" class="halo nm">' + tekst + '</text>' +
    '<g class="nr"><circle cx="' + cx + '" cy="' + y + '" r="' + (19 * k) + '"/><text x="' + cx + '" y="' + (y + 9 * k) + '" text-anchor="middle">' + NR + '</text></g></g>';
}
/* Vlakke wetenschappelijke schema's. De kleuren helpen onderdelen herkennen;
   ze zijn geen microscoopkleuren. Paden worden ook door de kliklaag gebruikt. */
function kleur(p,k){return p[k];}
function palet(plant){
  return [plant?'#e4e9c9':'#efdfd7','#d7c6de','#e0e9e9','#aec28b','#dfa887','#b1bc88'];
}
function kern(x,y,r){
  return '<g transform="translate('+x+' '+y+') scale('+r/34+')">'+
    '<circle r="34" fill="#d7c6de" stroke="#674b72" stroke-width="1.8"/>'+
    '<circle r="30.6" fill="none" stroke="#8b7297" stroke-width="1" stroke-dasharray="14 2 7 2"/>'+
    '<path d="M-23 -5q8 -11 14 -6t11 -8m-19 33q-7 -4 -6 -10m21 20q10 1 17 -8m-8 -31q12 -1 16 8m-18 25q8 -5 16 -3" fill="none" stroke="#92779e" stroke-width="1.4" stroke-linecap="round"/>'+
    '<path d="M0 5c2-7 12-10 18-3 5 6-1 14-7 14C4 17-2 12 0 5Z" fill="#997aa7" stroke="#6b4c85" stroke-width="1.25"/></g>';
}
function organel(x,y,h,g){
  var rand=g?'#4c6539':'#8c5445', wand=g?'#aec28b':'#dfa887';
  var buiten=g?'M-15 0c0-6 7-9 16-9 9 0 14 4 14 9 0 6-6 9-14 9-9 0-16-3-16-9Z':'M-12 -4c4-5 12-4 19-2 5 2 8 6 6 9-3 5-12 5-19 4-7-2-10-6-6-11Z';
  var binnen=g?'M-13 0c0-5 6-7 14-7 8 0 12 3 12 7 0 5-5 7-12 7-8 0-14-2-14-7Z':'M-10 -3c3-4 10-3 16-1 4 2 6 4 5 7-3 4-10 3-16 2-6-2-8-4-5-8Z';
  var binnenwerk=g?'M-9,-3h4m-4,2h4m-4,2h4m-4,2h4m5,-7h5m-5,2h5m-5,2h5m-5,2h5m3,-5h3m-3,2h3m-3,2h3M-5 1h5m5 1h3':
    'M-8 -3q3 0 3 4t3 0v-3m3 0q1 0 1 3t3 1l2-4';
  return '<g transform="translate('+x+' '+y+') rotate('+h+')"><path d="'+buiten+'" fill="'+wand+'" stroke="'+rand+'" stroke-width="1.5"/>'+
    '<path d="'+binnen+'" fill="none" stroke="'+rand+'" stroke-width=".55"/><path d="'+binnenwerk+'" stroke="'+rand+'" stroke-width="1" fill="none" stroke-linecap="round"/></g>';
}
function korrelig(lijst, kleur){
  return lijst.map(function(a,i){return '<circle cx="'+a[0]+'" cy="'+a[1]+'" r="'+(i%3===0?1.5:1)+'" fill="'+kleur+'"/>';}).join('');
}
var K=.55;
var PLANTWAND='M11 5 Q42 1 86 5 Q139 8 194 4 Q237 0 255 13 Q264 27 259 87 L262 215 Q265 283 252 293 Q229 301 184 296 Q113 292 57 298 Q22 301 9 288 Q1 273 4 207 L5 103 Q0 37 6 18Z';
var PLANTMEM='M20 17 Q59 14 89 18 Q146 21 198 16 Q240 13 245 24 Q251 36 246 90 L249 216 Q251 267 243 280 Q228 286 184 284 Q114 281 58 287 Q29 289 21 280 Q14 267 17 205 L18 104 Q12 59 17 26Z';
var VAC='M57 64 C82 52 128 52 143 71 C157 89 147 115 170 128 C194 142 210 147 209 180 C209 207 190 224 155 243 C124 263 68 274 49 252 C28 233 38 194 33 170 C27 142 29 90 57 64Z';
var DIERMEM='M417 23 C462 20 500 42 523 76 C544 107 538 130 539 156 C544 201 524 234 500 253 C477 273 451 284 416 281 C384 280 363 273 337 255 C305 233 292 209 290 181 C283 151 299 121 300 94 C303 65 325 47 350 38 C372 27 393 31 417 23Z';
var CHLOR=[[35,62,-55],[107,36,15],[41,91,67],[222,44,28],[226,176,54],[155,269,-20]];
var PMITO=[[55,44,27],[221,237,-37]];
var DMITO=[[440,47,18],[320,172,-48],[508,165,36]];
function tekening(x0){
  var plant=x0===0,p=palet(plant),s='<g aria-hidden="true" pointer-events="none">';
  if(plant){
    s+='<path d="'+PLANTWAND+'" fill="'+kleur(p,5)+'" stroke="#596544" stroke-width="2"/>'+
      '<path d="M9 99Q5 48 10 24M15 277Q22 295 70 290M186 291q51 5 65-10M254 219l-2-74M177 9q55-5 73 8" stroke="#7f8e5e" fill="none" stroke-width="1.1"/>'+
      '<path d="'+PLANTMEM+'" fill="'+kleur(p,0)+'" stroke="#53714c" stroke-width="2.2"/>'+
      korrelig([[38,27],[70,30],[84,42],[123,27],[132,49],[152,40],[168,37],[218,36],[236,109],[217,122],[231,139],[217,159],[226,197],[217,209],[210,252],[191,263],[185,267],[172,272],[119,273],[88,276],[55,271],[29,251],[26,218],[25,184],[25,144],[29,110],[27,74],[37,62]],'#8b986c')+
      '<path d="'+VAC+'" fill="'+kleur(p,2)+'" stroke="#63828a" stroke-width="1.8"/>';
    s+=kern(190,86,35);
    CHLOR.forEach(function(a){s+=organel(a[0],a[1],a[2],true);});
    PMITO.forEach(function(a){s+=organel(a[0],a[1],a[2],false);});
  }else{
    s+='<path d="'+DIERMEM+'" fill="'+kleur(p,0)+'" stroke="#8e555a" stroke-width="2.4"/>'+
      '<path d="M502 89q13 28 16 44m-18-36q8 17 11 33m-16-24q5 10 8 23M351 171q-13 17-16 38m23-33q-12 13-15 32m24-26q-11 12-14 26" fill="none" stroke="#b37c81" stroke-width="1.45" stroke-linecap="round"/>'+
      '<path d="M389 201q18 8 42 2m-46 5q20 9 49 3m-48 5q21 9 45 4m-48 4q23 10 43 4" fill="none" stroke="#9b7089" stroke-width="2.2" stroke-linecap="round"/>'+
      korrelig([[319,110],[318,130],[328,135],[310,150],[333,188],[355,219],[365,236],[379,254],[409,267],[450,261],[466,249],[480,245],[484,229],[457,227],[454,220],[496,213],[512,200],[511,180],[510,154],[522,145],[489,112],[496,81],[471,60],[473,83],[447,69],[424,73],[391,53],[362,50],[339,67],[327,78],[340,91],[371,94],[369,109],[381,115],[382,166],[371,155],[349,129],[352,149],[369,192],[439,198]],'#b0878e');
    DMITO.forEach(function(a){s+=organel(a[0],a[1],a[2],false);});
    s+=kern(430,140,37);
  }
  return s+'</g>';
}
/* Vergrote doorsneden bij de interactieve uitleg, bewust niet op schaal.
   Structuur: OpenStax Biology 2e, §4.3 en §5.1; tekeningen eigen werk. */
function detail(id) {
  var s='', alt='';
  if (id === 'celmembraan') {
    alt='Twee rijen fosfolipiden: de ronde koppen wijzen naar het water, de staarten naar elkaar. Een kanaaleiwit zit door beide lagen heen.';
    var lipiden='';
    for(var x=26;x<=254;x+=12) {
      if(x>108&&x<170) continue;
      lipiden+='<path d="M'+(x-1)+' 46l-2 8 2 7m3-15 2 7-2 8m-3 15-2-8 2-7m3 15 2-8-2-6" fill="none" stroke="#766239" stroke-width="1.45" stroke-linecap="round"/>'+
        '<circle cx="'+x+'" cy="42" r="4.3" fill="#dbba72" stroke="#766239" stroke-width="1"/><circle cx="'+x+'" cy="80" r="4.3" fill="#dbba72" stroke="#766239" stroke-width="1"/>';
    }
    s='<path d="M18 42H262V81H18Z" fill="#f3e7c7"/>'+lipiden+
      '<path d="M110 33Q116 23 125 29L131 35 128 53Q124 66 130 82L127 93Q118 99 111 91 103 83 105 74L106 48Q103 41 110 33Z" fill="#99b5c5" stroke="#4b7284" stroke-width="1.7"/>'+
      '<path d="M148 35Q153 24 164 30 173 35 172 49L171 68Q178 81 167 91 157 100 149 93L144 84Q150 68 147 57L144 43Z" fill="#99b5c5" stroke="#4b7284" stroke-width="1.7"/>'+
      '<path d="M136 39q6 4 0 10m2 14q-7 6 0 11m0 9v8" fill="none" stroke="#437079" stroke-width="1.5" stroke-linecap="round"/>';
  } else if (id === 'celkern') {
    alt='Een celkern met dubbel kernmembraan, poriën, chromatinedraden en een donkerder kernlichaampje.';
    s='<path d="M60 66C60 32 102 11 145 13C189 15 224 31 228 62C232 91 190 111 147 112C99 112 57 99 60 66Z" fill="#dac9e0" stroke="#694c75" stroke-width="2.4"/>'+
      '<path d="M66 66C66 35 106 17 145 19C185 20 219 35 222 62C226 87 188 104 147 106C104 106 63 94 66 66Z" fill="none" stroke="#8f709a" stroke-width="1.4"/>'+
      '<path d="M77 67q12-22 28-14t27-20m-43 50q11 13 32 5t15 5m16-60q28-11 38 8t16 5m-35 47q21 0 34-18M117 72q-17 1-22-9m81-10q16 4 21 17" fill="none" stroke="#9e7da7" stroke-width="1.8" stroke-linecap="round"/>'+
      '<path d="M131 54C145 46 154 52 159 56C168 62 165 73 152 77C141 81 127 77 126 68Q124 60 131 54Z" fill="#9d7aab" stroke="#684778" stroke-width="1.7"/>'+
      '<path d="M94 26l3 5m44-20v9m42-2-1 6m37 18-6 3m12 31-5-2m-30 28-2-5m-63 13v-6m-43-10 4-5m-23-43 5 2" stroke="#694c75" stroke-width="2" stroke-linecap="round"/>';
  } else if (id === 'bladgroenkorrel') {
    alt='Een bladgroenkorrel met buiten- en binnenmembraan. In de korrel zijn platte membraanblaasjes als munten op elkaar gestapeld.';
    s='<path d="M36 67C26 37 78 19 136 18C195 17 247 30 246 65C244 94 196 106 140 106C91 106 47 98 36 67Z" fill="#b9ca9b" stroke="#485e36" stroke-width="2.5"/>'+
      '<path d="M43 66C34 41 81 24 136 24C191 23 240 34 239 65C238 90 191 100 140 100C94 100 51 94 43 66Z" fill="#d3dfbd" stroke="#738e54" stroke-width="1.7"/>'+
      '<path d="M98 54q15-9 28-3m-28 15q12 4 23-5m43-8q17 4 22 18m-24-9q14-3 28 1" stroke="#587444" stroke-width="2.3" fill="none"/>';
    [[80,50,5],[141,39,7],[200,57,4]].forEach(function(stack) {
      for(var i=stack[2]-1;i>=0;i--)s+='<ellipse cx="'+stack[0]+'" cy="'+(stack[1]+i*5)+'" rx="18" ry="5" fill="#89a269" stroke="#4a6739" stroke-width="1.2"/>';
    });
  } else if(id==='mitochondrium') {
    alt='Een mitochondrium met een glad buitenmembraan en een binnenmembraan met herkenbare plooien.';
    s='<path d="M33 53C53 13 100 19 143 26C182 32 235 28 245 59C256 92 215 107 169 105C124 103 116 93 71 95C46 96 20 80 33 53Z" fill="#e1ae91" stroke="#875144" stroke-width="2.5"/>'+
      '<path d="M41 54C56 22 95 25 139 33C180 40 227 34 238 59C246 84 209 101 168 98C125 96 116 86 72 88C51 91 30 76 41 54Z" fill="#f0d7b8" stroke="#985c4c" stroke-width="2"/>'+
      '<path d="M61 35C75 38 65 61 74 66C83 70 84 38 96 29M123 30C130 48 110 57 119 74C127 87 144 47 146 34M178 37C176 50 158 61 164 78C169 91 185 66 191 54C198 41 203 44 206 42M106 90C93 78 103 57 98 54C91 50 92 78 85 88M197 96C193 87 212 70 224 71C230 70 228 78 223 85" fill="none" stroke="#a26755" stroke-width="2.2" stroke-linecap="round"/>';
  }
  return s?'<figure class="cd-detail"><svg viewBox="0 0 280 124" role="img" aria-label="'+alt+'">'+s+'</svg><figcaption>Sterk vergroot schema · niet op schaal</figcaption></figure>':'';
}
function stip(lijst, r) { return lijst.map(function (k) { return '<circle class="cd-hit vlak" cx="' + k[0] + '" cy="' + k[1] + '" r="' + (k[2] || r) + '"/>'; }).join(''); }
function plantcel(o) {
  o = o || {};
  NR = 0;
  var ex = !!o.extra, s = '<svg class="cd-svg klein' + (o.namen === false ? ' zonder-namen' : '') + '" viewBox="-112 -6 486 314" role="group" aria-label="Tekening van een plantencel. Klik op een onderdeel.">' + tekening(0);
  s += deel('cytoplasma', 'cytoplasma', '<path class="cd-hit vlak" d="' + PLANTMEM + '"/>');
  s += deel('celwand', 'celwand', '<path class="cd-hit" d="' + PLANTWAND + '" stroke-width="16"/>');
  s += deel('celmembraan', 'celmembraan', '<path class="cd-hit" d="' + PLANTMEM + '" stroke-width="7"/>');
  s += deel('vacuole', 'vacuole', '<path class="cd-hit vlak" d="' + VAC + '"/>');
  s += deel('celkern', 'celkern', '<circle class="cd-hit vlak" cx="190" cy="86" r="35"/>');
  s += deel('bladgroenkorrel', 'bladgroenkorrels', stip(CHLOR.map(function(a){return [a[0],a[1]];}), 15));
  s += deel('mitochondrium', 'mitochondriën', stip(PMITO.map(function(a){return [a[0],a[1]];}), 13));
  s += '<g class="cd-namen">';
  s += lbl(-6, 26, 9, 34, 'celwand', 'l', 'celwand', K);
  s += lbl(-6, 66, 17, 66, 'celmembraan', 'l', 'celmembraan', K);
  s += lbl(-6, 112, 25, 115, 'cytoplasma', 'l', 'cytoplasma', K);
  s += lbl(-6, 205, 66, 205, 'vacuole', 'l', 'vacuole', K);
  s += lbl(274, 86, 222, 86, 'celkern', 'r', 'celkern', K);
  if (ex) s += lbl(274, 205, 226, 232, 'mitochondrium', 'r', 'mitochondrium', K);
  s += lbl(274, 176, 230, 177, 'bladgroenkorrel', 'r', 'bladgroenkorrel', K);
  s += '</g></svg>';
  return s;
}
function diercel(o) {
  o = o || {};
  NR = 0;
  var ex = !!o.extra, s = '<svg class="cd-svg klein' + (o.namen === false ? ' zonder-namen' : '') + '" viewBox="172 -6 490 314" role="group" aria-label="Tekening van een dierlijke cel. Klik op een onderdeel.">' + tekening(280);
  s += deel('cytoplasma', 'cytoplasma', '<path class="cd-hit vlak" d="' + DIERMEM + '"/>');
  s += deel('celmembraan', 'celmembraan', '<path class="cd-hit" d="' + DIERMEM + '" stroke-width="7"/>');
  s += deel('celkern', 'celkern', '<circle class="cd-hit vlak" cx="430" cy="140" r="37"/>');
  s += deel('mitochondrium', 'mitochondriën', stip(DMITO.map(function(a){return [a[0],a[1]];}), 14));
  s += '<g class="cd-namen">';
  s += lbl(276, 177, 290, 177, 'celmembraan', 'l', 'celmembraan', K);
  if (ex) s += lbl(276, 211, 320, 173, 'mitochondrium', 'l', 'mitochondrium', K);
  s += lbl(552, 108, 462, 126, 'celkern', 'r', 'celkern', K);
  s += lbl(552, 226, 500, 214, 'cytoplasma', 'r', 'cytoplasma', K);
  s += '</g></svg>';
  return s;
}

/* ---------- zetmeelkorrels en kleurstofkorrels (eigen tekening) ---------- */
function korrels(o) {
  o = o || {};
  NR = 0;
  function cel(x, titel) {
    return '<rect x="' + x + '" y="46" width="270" height="250" rx="16" fill="#fffbe8" stroke="#8a6a3a" stroke-width="10"/>' +
      '<text x="' + (x + 135) + '" y="28" text-anchor="middle" class="vet">' + titel + '</text>' +
      '<circle cx="' + (x + 205) + '" cy="96" r="24" fill="#d9cbe8" stroke="#6a4aa5" stroke-width="2.5"/>';
  }
  var s = '<svg class="cd-svg' + (o.namen === false ? ' zonder-namen' : '') + '" viewBox="0 0 760 360" role="group" aria-label="Tekening van een cel uit een aardappel met zetmeelkorrels en een cel uit een wortel met kleurstofkorrels. Klik op een onderdeel.">';
  s += cel(40, 'cel uit een aardappel') + cel(450, 'cel uit een wortel (peen)');
  var zm = [[90, 110, 22, 16], [150, 160, 26, 19], [95, 200, 20, 15], [210, 200, 24, 18], [150, 250, 22, 16], [235, 255, 18, 14], [180, 105, 16, 12], [85, 262, 16, 12]];
  s += deel('zetmeelkorrel', 'zetmeelkorrels', zm.map(function (k) {
    return '<ellipse cx="' + k[0] + '" cy="' + k[1] + '" rx="' + k[2] + '" ry="' + k[3] + '" fill="#ffffff" stroke="#9a8f7a" stroke-width="2"/>' +
      '<ellipse cx="' + (k[0] - 3) + '" cy="' + (k[1] - 2) + '" rx="' + Math.round(k[2] * 0.55) + '" ry="' + Math.round(k[3] * 0.55) + '" fill="none" stroke="#c2b8a3" stroke-width="1.5"/>';
  }).join('') + stip(zm.map(function (k) { return [k[0], k[1], k[2] + 4]; })));
  var ks = [[500, 120], [540, 170], [500, 220], [580, 230], [620, 180], [540, 265], [610, 270], [660, 230], [575, 125], [655, 150]];
  s += deel('kleurstofkorrel', 'kleurstofkorrels', ks.map(function (k, i) {
    return '<ellipse cx="' + k[0] + '" cy="' + k[1] + '" rx="13" ry="7" transform="rotate(' + (i * 37 % 180) + ' ' + k[0] + ' ' + k[1] + ')" fill="#f28c28" stroke="#9a4f0a" stroke-width="1.5"/>';
  }).join('') + stip(ks.map(function (k) { return [k[0], k[1], 15]; })));
  s += deel('celwand', 'celwand', '<rect class="cd-hit" x="40" y="46" width="270" height="250" rx="16" stroke-width="14"/><rect class="cd-hit" x="450" y="46" width="270" height="250" rx="16" stroke-width="14"/>');
  s += deel('celkern', 'celkern', '<circle class="cd-hit vlak" cx="245" cy="96" r="24"/><circle class="cd-hit vlak" cx="655" cy="96" r="24"/>');
  s += '<g class="cd-namen">';
  s += lbl(130, 336, 150, 268, 'zetmeelkorrel', 'r', 'zetmeelkorrel');
  s += lbl(540, 336, 540, 278, 'kleurstofkorrel', 'r', 'kleurstofkorrel');
  s += '</g></svg>';
  return s;
}

/* ---------- bacterie ---------- */
function bacterie(o) {
  o = o || {};
  NR = 0;
  var s = '<svg class="cd-svg' + (o.namen === false ? ' zonder-namen' : '') + '" viewBox="0 0 760 360" role="group" aria-label="Tekening van een bacterie. Klik op een onderdeel.">';
  var p = ['#e9dfbc','#d7c6de','#e0e9e9','#aec28b','#dfa887','#a48864'];
  s += deel('zweepdraad', 'zweepdraad', '<path d="M584 176 C 610 150, 630 200, 656 172 S 700 150, 724 176" fill="none" stroke="#7a5b3d" stroke-width="3.5" stroke-linecap="round"/><path class="cd-hit" d="M584 176 C 610 150, 630 200, 656 172 S 700 150, 724 176" stroke-width="22"/>');
  s += deel('cytoplasma', 'cytoplasma', '<rect x="172" y="114" width="404" height="128" rx="64" fill="' + kleur(p,0) + '"/>' + korrelig([[202,167],[207,189],[218,203],[229,147],[249,141],[267,154],[264,179],[255,196],[275,212],[287,192],[300,221],[296,162],[318,139],[316,218],[330,208],[339,227],[354,215],[369,222],[370,130],[385,144],[400,130],[410,142],[430,137],[434,220],[453,217],[465,200],[471,142],[487,172],[485,225],[502,198],[513,216],[527,187],[529,155],[551,174],[550,198]], '#88744e') + '<rect class="cd-hit vlak" x="172" y="114" width="404" height="128" rx="64"/>');
  s += deel('bcelwand', 'celwand', '<rect x="160" y="102" width="428" height="152" rx="76" fill="none" stroke="' + kleur(p,5) + '" stroke-width="16"/><rect class="cd-hit" x="160" y="102" width="428" height="152" rx="76" stroke-width="18"/>');
  s += deel('celmembraan', 'celmembraan', '<rect x="172" y="114" width="404" height="128" rx="64" fill="none" stroke="#745b43" stroke-width="2.5"/><rect class="cd-hit" x="172" y="114" width="404" height="128" rx="64" stroke-width="12"/>');
  var dna = 'M328 178 C336 153 353 141 365 157 C380 183 337 198 357 203 C375 212 397 183 381 167 C369 147 408 146 415 166 C422 183 390 184 391 202 C393 219 426 202 431 184 C437 167 417 147 441 149 C465 151 470 168 453 177 C435 187 444 209 459 204 C483 195 478 163 498 164 C515 166 503 186 485 184 C463 184 458 201 435 209 C418 218 397 205 373 207 C347 207 321 204 328 178Z';
  s += deel('dna', 'DNA', '<path d="' + dna + '" fill="none" stroke="#6a4aa5" stroke-width="3" stroke-linecap="round"/><path class="cd-hit" d="' + dna + '" stroke-width="26"/>');
  s += '<g class="cd-namen">';
  s += lbl(140, 70, 230, 104, 'celwand', 'l', 'bcelwand');
  s += lbl(140, 300, 236, 238, 'celmembraan', 'l', 'celmembraan');
  s += lbl(140, 180, 220, 180, 'cytoplasma', 'l', 'cytoplasma');
  s += lbl(600, 60, 410, 160, 'DNA (geen kern)', 'r', 'dna');
  s += lbl(620, 260, 664, 170, 'zweepdraad', 'r', 'zweepdraad');
  s += '</g></svg>';
  return s;
}

/* ---------- inzoomen: van organisme tot cel ---------- */
var NIVEAUS = {
  mens: [
    {id: 'organisme', naam: 'Organisme', tekst: 'Een mens is een organisme: een levend wezen. Je lichaam bestaat uit heel veel delen die samenwerken.'},
    {id: 'stelsel', naam: 'Orgaanstelsel', tekst: 'Organen die samenwerken, vormen een orgaanstelsel. Hier zie je het verteringsstelsel: mond, slokdarm, maag, lever en darmen.'},
    {id: 'orgaan', naam: 'Orgaan', tekst: 'Een orgaan is een deel van je lichaam met een eigen taak. De maag is een orgaan: hij kneedt en verteert je voedsel.'},
    {id: 'weefsel', naam: 'Weefsel', tekst: 'Een orgaan bestaat uit weefsels. Een weefsel is een groep cellen met dezelfde bouw en dezelfde taak. Vergelijk de tekening van de maagwand met de microscoopfoto van het maagslijmvlies. Dat is de laag aan de binnenkant van de maag.'},
    {id: 'cel', naam: 'Cel', tekst: 'De cel is het kleinste levende deeltje van je lichaam. Je lichaam bestaat uit miljarden cellen.'}
  ],
  plant: [
    {id: 'organisme', naam: 'Organisme', tekst: 'Een plant is ook een organisme. Hier zie je waterpest, met stengels, bladeren, wortels en bloemen.'},
    {id: 'orgaan', naam: 'Orgaan', tekst: 'Een blad is een orgaan van de plant. In het blad maakt de plant glucose en zuurstof met behulp van zonlicht.'},
    {id: 'weefsel', naam: 'Weefsel', tekst: 'Het blad bestaat uit weefsels. Op deze echte microscoopfoto van waterpest zie je bladgroenkorrels in de cellen. Langs de celwanden herken je waar de ene cel ophoudt en de volgende begint.'},
    {id: 'cel', naam: 'Cel', tekst: 'Eén plantencel. Je herkent hem aan de celwand, de grote vacuole en de bladgroenkorrels.'}
  ]
};
// De beelden zijn voorbeelden van elk organisatieniveau, niet één echte
// doorlopende microscopische vergroting. De inhoudelijke celmodellen blijven SVG.
var ZOOMBEELDEN = {
  mens: [
    ['zoom-mens.webp','Illustratie van een rechtopstaande volwassene','Een mens als organisme. Het kader wijst de romp aan.',12,20,76,29,146,496],
    ['zoom-verteringsstelsel.webp','Anatomische atlasplaat van het menselijke verteringsstelsel','Van de mond tot de darmen. De maag staat in het kader.',53,53,22,15,424,800],
    ['zoom-maag.webp','Anatomische tekening van een geopende maag met plooien in de wand','De maag is een orgaan. Het kader wijst de geplooide binnenwand aan.',51,30,23,30,300,326],
    ['zoom-maagweefsel.webp','Anatomische illustratie van de lagen en klieren van de maagwand','Doorsnede van de maagwand. Het kader wijst het slijmvlies aan.',29,13,30,29,330,278]
  ],
  plant: [
    ['zoom-waterpest.webp','Botanische atlasplaat van waterpest met stengels, bladeren en wortels','Een atlasplaat van waterpest. Het kader wijst bladeren aan.',57,27,22,17,438,745],
    ['zoom-waterpest-blad.webp','Vergroot botanisch detail van een takje met waterpestbladeren','Een blad is een orgaan. Het kader wijst één blad aan. Kijk in de volgende stap naar het bladweefsel.',52,56,40,13,92,222],
    ['veld-waterpest.webp','Echte microscoopfoto van waterpest met celwanden en bladgroenkorrels','Tussen de celwanden herken je losse cellen.',52,58,9,8,900,900]
  ]
};
function zoomFoto(b, klein) {
  return '<figure class="zoom-illustratie'+(klein?' zoom-inzet':'')+'"><div class="zoom-beeld" style="--zoom-breedte:'+Math.min(Math.round(500*b[7]/b[8]),(b[7]===146?146:(b[7]===92?180:(b[7]<200?220:Math.min(b[7],380)))))+'px;--zoom-verhouding:'+b[7]+'/'+b[8]+'"><img src="beelden/'+b[0]+'" alt="'+b[1]+'" width="'+b[7]+'" height="'+b[8]+'"><span class="zoom-aanwijzer" aria-hidden="true" style="left:'+b[3]+'%;top:'+b[4]+'%;width:'+b[5]+'%;height:'+b[6]+'%"></span></div><figcaption>'+b[2]+'</figcaption></figure>';
}
function epitheelDetail() {
  var cellen='';
  for(var i=0;i<5;i++){
    var x=38+i*48;
    cellen+='<rect x="'+x+'" y="37" width="48" height="100" rx="4" fill="'+(i===2?'#f7d69e':'#f3c8ac')+'" stroke="#713e36" stroke-width="2"/><ellipse cx="'+(x+24)+'" cy="108" rx="10" ry="15" fill="#785080" stroke="#493452" stroke-width="1.5"/>';
  }
  return '<figure class="zoom-illustratie zoom-inzet epitheel-detail"><svg viewBox="0 0 316 176" role="img" aria-label="Schematische zijaanblik van vijf hoge aaneengesloten dekweefselcellen met celkernen, één vrije bovenzijde en een dunne laag onder de cellen."><rect x="38" y="137" width="240" height="7" rx="2" fill="#765e87"/><rect x="38" y="144" width="240" height="16" fill="#e1cfbf"/>'+cellen+'<rect x="134" y="37" width="48" height="100" rx="4" fill="none" stroke="#17563b" stroke-width="3"/><g fill="#173c36" font-size="13" font-weight="700" text-anchor="middle"><text x="158" y="23">Binnenkant van de maag</text></g><g fill="#173c36" stroke="#fff" stroke-width="2"><path d="M231 79 L210 101 M293 158 L267 141" fill="none" stroke="#173c36" stroke-width="2"/><circle cx="158" cy="61" r="12"/><circle cx="231" cy="79" r="12"/><circle cx="293" cy="158" r="12"/></g><g fill="#fff" font-size="14" font-weight="700" text-anchor="middle"><text x="158" y="66">1</text><text x="231" y="84">2</text><text x="293" y="163">3</text></g></svg><figcaption><b>Model van dekweefsel, niet op schaal.</b> 1. Eén cel (groen omlijnd). 2. Celkern. 3. Dunne steunlaag onder de cellen. De cellen liggen strak naast elkaar. <a href="https://training.seer.cancer.gov/anatomy/cells_tissues_membranes/tissues/epithelial.html">Bron: NCI SEER, dekweefsel</a>. <a href="beelden/zoom-epitheel.webp" target="_blank" rel="noopener">Bekijk de eerdere bronillustratie</a>.</figcaption></figure>';
}
function inzoom(soort, n, o) {
  o = o || {};
  var lijst = NIVEAUS[soort], niv = lijst[n];
  if (niv.id === 'cel') return soort === 'mens' ? diercel({extra: o.extra}) : plantcel({extra: o.extra});
  var b=ZOOMBEELDEN[soort][n];
  if (!b) return '';
  var s=zoomFoto(b,false);
  if (soort === 'mens' && n === 3) {
    s = '<div class="zoom-vergelijking">' + s +
      '<figure class="zoom-illustratie"><div class="zoom-beeld" style="--zoom-breedte:200px">' +
      '<img src="beelden/zoom-maagslijmvlies.webp" alt="Gekleurde microscoopfoto van gezond maagslijmvlies. De bovenrand maakt kuiltjes in het roze weefsel." width="720" height="1080"></div>' +
      '<figcaption>Op de microscoopfoto zie je bovenaan de kuiltjes in het slijmvlies. De paarse puntjes zijn celkernen. De kleuren komen door een kleurstof. ' +
      '<a href="https://commons.wikimedia.org/wiki/File:Normal_gastric_mucosa_intermed_mag.jpg">Nephron</a> · ' +
      '<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · verkleind.</figcaption></figure></div>';
    s += epitheelDetail();
  }
  return s;
}
/* ---------- hoe groot? (logaritmische schaal) ---------- */
var GROOT = [
  {id: 'virus', naam: 'virus (coronavirus)', um: 0.1, kleur: '#c0392b'},
  {id: 'bacterie', naam: 'bacterie (E. coli)', um: 2, kleur: '#b08a5a'},
  {id: 'bloedcel', naam: 'rode bloedcel', um: 7, kleur: '#e04848'},
  {id: 'wangcel', naam: 'cel van je wangslijmvlies', um: 60, kleur: '#6a4aa5'},
  {id: 'haar', naam: 'dikte van een haar', um: 70, kleur: '#5b4636'},
  {id: 'uicel', naam: 'cel van een uienrok', um: 200, kleur: '#d0506a'},
  {id: 'pantoffel', naam: 'pantoffeldiertje', um: 250, kleur: '#d9a441'},
  {id: 'mier', naam: 'mier', um: 4000, kleur: '#333'}
];
function maat(um) {
  if (um >= 1000) return (um / 1000).toString().replace('.', ',') + ' mm';
  if (um >= 100) return '0,' + String(um / 1000).split('.')[1] + ' mm';
  return String(um).replace('.', ',') + ' µm';
}
function grootte(kies) {
  var x0 = 250, x1 = 730, lo = -2, hi = 4, rij = 34, top = 56, n = GROOT.length; // 0,01 µm t/m 1 cm
  function X(um) { return x0 + (Math.log10(um) - lo) / (hi - lo) * (x1 - x0); }
  var bodem = top + n * rij;
  var s = '<svg class="cd-svg" viewBox="0 0 760 ' + (bodem + 70) + '" role="img" aria-label="Schaal van heel klein naar groter: virus, bacterie, cellen, pantoffeldiertje en mier. Met wat je ziet met het blote oog, een lichtmicroscoop en een elektronenmicroscoop.">';
  [['elektronen-|microscoop', 0.01, 0.2, '#ece6f7'], ['lichtmicroscoop', 0.2, 100, '#e1f1e5'], ['blote oog', 100, 10000, '#fbf0d9']].forEach(function (b) {
    s += '<rect x="' + X(b[1]) + '" y="8" width="' + (X(b[2]) - X(b[1])) + '" height="' + (bodem - 8) + '" fill="' + b[3] + '"/><text x="' + ((X(b[1]) + X(b[2])) / 2) + '" y="' + (b[0].indexOf('|') > 0 ? 26 : 36) + '" text-anchor="middle" class="k vet">' + b[0].split('|').map(function (r, i) { return '<tspan x="' + ((X(b[1]) + X(b[2])) / 2) + '" dy="' + (i ? 17 : 0) + '">' + r + '</tspan>'; }).join('') + '</text>';
  });
  GROOT.forEach(function (g, i) {
    var y = top + i * rij + rij / 2, aan = kies === g.id, x = X(g.um);
    s += '<g class="cd-maat' + (aan ? ' aan' : '') + '"><text x="' + (x0 - 12) + '" y="' + (y + 5) + '" text-anchor="end" class="' + (aan ? 'vet' : '') + '">' + g.naam + '</text>' +
      '<line x1="' + x0 + '" y1="' + y + '" x2="' + x + '" y2="' + y + '" stroke="' + g.kleur + '" stroke-width="' + (aan ? 4 : 2) + '" opacity="' + (aan ? 1 : .55) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (aan ? 8 : 6) + '" fill="' + g.kleur + '" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="' + (x + 12) + '" y="' + (y + 5) + '" class="k' + (aan ? ' vet' : '') + '">' + maat(g.um) + '</text></g>';
  });
  s += '<line x1="' + x0 + '" y1="' + bodem + '" x2="' + x1 + '" y2="' + bodem + '" stroke="#16233b" stroke-width="2"/>';
  [[0.01, '0,01 µm'], [0.1, '0,1 µm'], [1, '1 µm'], [10, '10 µm'], [100, '0,1 mm'], [1000, '1 mm'], [10000, '1 cm']].forEach(function (t, i) {
    s += '<line x1="' + X(t[0]) + '" y1="' + (bodem - 6) + '" x2="' + X(t[0]) + '" y2="' + (bodem + 6) + '" stroke="#16233b" stroke-width="2"/><text x="' + X(t[0]) + '" y="' + (bodem + 24 + (i % 2) * 18) + '" text-anchor="middle" class="k">' + t[1] + '</text>';
  });
  s += '<text x="20" y="' + (bodem + 64) + '" class="k zacht">Elke streep op de schaal is 10 keer zo groot als de vorige. 1 mm = 1000 µm (micrometer).</text></svg>';
  return s;
}

/* ---------- celdeling (vijf fasen) ---------- */
var FASEN = [
  {titel: 'De cel groeit', tekst: 'De cel wordt groter. Het DNA ligt als lange, dunne draden in de celkern. Je kunt het met een gewone microscoop niet zien.'},
  {titel: 'Het DNA wordt verdubbeld', tekst: 'De cel maakt een kopie van al het DNA. De draden rollen zich op en worden dik. Nu heten ze chromosomen. Elk chromosoom bestaat uit twee gelijke helften.'},
  {titel: 'De chromosomen gaan in het midden liggen', tekst: 'Het kernmembraan verdwijnt. De chromosomen gaan op een rij in het midden van de cel liggen.'},
  {titel: 'De helften gaan uit elkaar', tekst: 'Van elk chromosoom gaat de ene helft naar de ene kant en de andere helft naar de andere kant.'},
  {titel: 'Twee nieuwe cellen', tekst: 'Er ontstaan twee nieuwe celkernen. De cel snoert in het midden in. Zo ontstaan twee cellen met precies hetzelfde DNA.'}
];
var CHR = [['#d6336c', -14], ['#1c7ed6', 6], ['#f08c00', 22], ['#2b8a3e', -30]];
function chrom(x, y, kleur, dubbel, hoek) {
  var arm = '<rect x="-4" y="-16" width="8" height="32" rx="4" fill="' + kleur + '" stroke="#16233b" stroke-width="1"/>';
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (hoek || 0) + ')">' + (dubbel ? '<g transform="rotate(-24)">' + arm + '</g><g transform="rotate(24)">' + arm + '</g><circle r="2.5" fill="'+kleur+'" stroke="#16233b" stroke-width=".8"/>' : arm) + '</g>';
}
function deling(f) {
  var s = '<svg class="cd-svg" viewBox="0 0 760 340" role="img" aria-label="Celdeling, fase ' + (f + 1) + ': ' + FASEN[f].titel + '.">';
  var p = palet(false);
  if (f < 4) {
    var w = f === 0 ? 150 : f === 3 ? 230 : 190;
    s += '<ellipse cx="380" cy="170" rx="' + w + '" ry="130" fill="' + kleur(p,0) + '" stroke="#b5485a" stroke-width="3.5"/>';
  } else {
    s += '<path d="M170 170 C 170 60 360 50 376 150 C 380 160 380 180 376 190 C 360 290 170 280 170 170 Z" fill="' + kleur(p,0) + '" stroke="#b5485a" stroke-width="3.5"/>';
    s += '<path d="M590 170 C 590 60 400 50 384 150 C 380 160 380 180 384 190 C 400 290 590 280 590 170 Z" fill="' + kleur(p,0) + '" stroke="#b5485a" stroke-width="3.5"/>';
  }
  if (f === 0) {
    s += '<circle cx="380" cy="170" r="62" fill="' + kleur(p,1) + '" stroke="#6a4aa5" stroke-width="2.5"/>';
    CHR.forEach(function (c, i) { s += '<path d="M' + (340 + i * 14) + ' ' + (130 + i * 8) + ' c 30 10 -20 30 10 40 s -10 30 20 30" fill="none" stroke="' + c[0] + '" stroke-width="2" opacity=".85"/>'; });
  } else if (f === 1) {
    s += '<circle cx="380" cy="170" r="70" fill="' + kleur(p,1) + '" stroke="#6a4aa5" stroke-width="2.5" stroke-dasharray="6 5"/>';
    CHR.forEach(function (c, i) { s += chrom(342 + i * 26, 150 + (i % 2) * 40, c[0], true, c[1]); });
  } else if (f === 2) {
    s += '<g fill="none" stroke="#91668b" stroke-width="1.3" opacity=".6">' + [100,146,192,238].map(function(y){return '<path d="M240 170 Q300 '+y+' 380 '+y+' Q460 '+y+' 520 170"/>';}).join('') + '</g>';
    s += '<line x1="380" y1="60" x2="380" y2="280" stroke="#b5485a" stroke-width="1.5" stroke-dasharray="4 6"/>';
    CHR.forEach(function (c, i) { s += chrom(380, 100 + i * 46, c[0], true, 90); });
  } else if (f === 3) {
    s += '<path d="M180 169Q225 95 300 100M180 169Q234 146 300 146M180 169Q231 191 300 192M180 169Q231 236 300 238M580 169Q528 95 460 100M580 169Q528 146 460 146M580 169Q528 191 460 192M580 169Q528 236 460 238" fill="none" stroke="#91668b" stroke-width="1.35"/><circle cx="180" cy="169" r="4" fill="#91668b"/><circle cx="580" cy="169" r="4" fill="#91668b"/>';
    CHR.forEach(function (c, i) { s += chrom(300, 100 + i * 46, c[0], false, 90) + chrom(460, 100 + i * 46, c[0], false, 90); });
    s += '<path d="M362 300 H 318 M318 300 l10 -7 M318 300 l10 7 M398 300 H 442 M442 300 l-10 -7 M442 300 l-10 7" stroke="#16233b" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  } else {
    [255, 505].forEach(function (cx) {
      s += '<circle cx="' + cx + '" cy="170" r="56" fill="' + kleur(p,1) + '" stroke="#6a4aa5" stroke-width="2.5"/>';
      CHR.forEach(function (c, i) { s += '<path d="M' + (cx - 34 + i * 14) + ' ' + (134 + i * 8) + ' c 26 10 -18 26 8 34 s -8 26 18 26" fill="none" stroke="' + c[0] + '" stroke-width="2" opacity=".85"/>'; });
    });
  }
  s += '</svg>';
  return s;
}

/* Eén doorlopende beweging met steeds dezelfde vier chromosomen. u = 0 … 4; hele getallen zijn de vijf fasen. */
function delingBeweeg(u) {
  var glad = function (a, b) { var x = Math.max(0, Math.min(1, (u - a) / (b - a))); return x * x * (3 - 2 * x); }, m = function (a, b, x) { return a + (b - a) * x; };
  var p = palet(false), groei = glad(0, .8), rol = glad(.1, .9), rij = glad(1.15, 2), uit = glad(2.1, 3), kern = glad(3.15, 3.95), snoer = glad(3, 3.9);
  var f = Math.max(0, Math.min(4, Math.round(u))), L = m(m(m(150, 190, groei), 230, uit), 220, snoer);
  var s = '<svg class="cd-svg" viewBox="0 0 760 340" role="img" aria-label="Celdeling, fase ' + (f + 1) + ': ' + FASEN[f].titel + '.">';
  /* omtrek: van één ellips naar twee cellen naast elkaar */
  var rand = [];
  for (var q = 0; q <= 80; q++) {
    var hx = -Math.cos(q / 80 * Math.PI), x1 = L * hx, een = 130 * Math.sqrt(Math.max(0, 1 - hx * hx)), v = (Math.abs(x1) - L / 2) / (L / 2), twee = 116 * Math.sqrt(Math.max(0, 1 - v * v));
    rand.push([x1, een * (1 - snoer) + twee * snoer]);
  }
  s += '<path d="M' + rand.map(function (p) { return (380 + p[0]).toFixed(1) + ' ' + (170 - p[1]).toFixed(1); }).concat(rand.slice().reverse().map(function (p) { return (380 + p[0]).toFixed(1) + ' ' + (170 + p[1]).toFixed(1); })).join('L') + 'Z" fill="' + kleur(p, 0) + '" stroke="#b5485a" stroke-width="3.5" stroke-linejoin="round"/>';
  /* oude kern verdwijnt, twee nieuwe kernen verschijnen */
  var weg = 1 - glad(1, 1.6);
  if (weg > 0) s += '<circle cx="380" cy="170" r="' + m(62, 72, rol) + '" fill="' + kleur(p, 1) + '" stroke="#6a4aa5" stroke-width="2.5"' + (u > .95 ? ' stroke-dasharray="6 5"' : '') + ' opacity="' + weg.toFixed(2) + '"/>';
  if (kern > 0) [270, 490].forEach(function (cx) { s += '<circle cx="' + cx + '" cy="170" r="56" fill="' + kleur(p, 1) + '" stroke="#6a4aa5" stroke-width="2.5" opacity="' + kern.toFixed(2) + '"/>'; });
  /* trekdraden */
  var draad = Math.min(glad(1.3, 1.9), 1 - glad(3, 3.4));
  var links = m(300, 270, kern), xs = m(380, links, uit);
  if (draad > 0) {
    s += '<g fill="none" stroke="#91668b" stroke-width="1.4" opacity="' + (draad * .9).toFixed(2) + '">';
    CHR.forEach(function (c, i) { var cy = 100 + i * 46; [-1, 1].forEach(function (k) { var pool = 380 + k * m(150, 205, uit), x = 380 + k * (380 - xs); s += '<path d="M' + pool + ' 170 Q' + ((pool + x) / 2 + k * 14) + ' ' + cy + ' ' + x.toFixed(1) + ' ' + cy + '"/>'; }); });
    s += '</g><circle cx="' + (380 - m(150, 205, uit)) + '" cy="170" r="4" fill="#91668b" opacity="' + draad.toFixed(2) + '"/><circle cx="' + (380 + m(150, 205, uit)) + '" cy="170" r="4" fill="#91668b" opacity="' + draad.toFixed(2) + '"/>';
  }
  CHR.forEach(function (c, i) {
    var los = 1 - glad(.15, .75), dik = Math.min(glad(.35, .95), 1 - glad(3.3, 3.95));
    if (los > 0) s += '<path d="M' + (340 + i * 14) + ' ' + (130 + i * 8) + ' c 30 10 -20 30 10 40 s -10 30 20 30" fill="none" stroke="' + c[0] + '" stroke-width="' + m(4.5, 2, los).toFixed(1) + '" opacity="' + (.85 * los).toFixed(2) + '"/>';
    if (kern > .2) [270, 490].forEach(function (cx) { s += '<path d="M' + (cx - 34 + i * 14) + ' ' + (134 + i * 8) + ' c 26 10 -18 26 8 34 s -8 26 18 26" fill="none" stroke="' + c[0] + '" stroke-width="2" opacity="' + (.85 * glad(3.4, 4)).toFixed(2) + '"/>'; });
    if (dik <= 0) return;
    var x = m(342 + i * 26, 380, rij), y0 = m(150 + (i % 2) * 40, 100 + i * 46, rij), h = m(c[1], 90, rij);
    s += '<g opacity="' + dik.toFixed(2) + '">';
    if (uit <= 0) s += chrom(x.toFixed(1), y0.toFixed(1), c[0], true, h.toFixed(1));
    else [-1, 1].forEach(function (k) { var cy = m(y0, 170 + (y0 - 170) * .45, kern); s += chrom((380 + k * (380 - xs)).toFixed(1), cy.toFixed(1), c[0], false, (90 + k * 24 * (1 - Math.min(1, uit * 3))).toFixed(1)); });
    s += '</g>';
  });
  return s + '</svg>';
}

/* ---------- microscoop: eigen foto van een schoolmicroscoop met één tubus (J.T. Reinders) ---------- */
var MDELEN = {
  oculair: {nr: 1, naam: 'oculair', tekst: 'De lens bovenin, waar je doorheen kijkt. Het oculair vergroot meestal 10 keer.'},
  tubus: {nr: 2, naam: 'tubus', tekst: 'De buis tussen het oculair en het objectief. Het licht gaat erdoorheen naar je oog.'},
  revolver: {nr: 3, naam: 'revolver', tekst: 'Het draaibare deel waaraan de objectieven vastzitten. Door eraan te draaien kies je een ander objectief.'},
  objectief: {nr: 4, naam: 'objectief', tekst: 'De lens vlak boven het preparaat. Er zijn meestal drie objectieven: 4×, 10× en 40×. Hoe langer het objectief, hoe groter de vergroting.'},
  tafel: {nr: 5, naam: 'tafel', tekst: 'Het vlakke deel met een gat erin. Daarop leg je het preparaat. Licht van de lamp schijnt door het gat.'},
  klem: {nr: 6, naam: 'klem', tekst: 'Twee klemmetjes houden het preparaat op zijn plek op de tafel.'},
  diafragma: {nr: 7, naam: 'diafragma', tekst: 'Een draaischijf of opening onder de tafel. Daarmee regel je hoeveel licht er door het preparaat valt.'},
  lamp: {nr: 8, naam: 'lamp', tekst: 'De lichtbron in de voet, onder het diafragma. Het licht schijnt van onderen door het preparaat. Daarom moet een preparaat heel dun zijn.'},
  macroschroef: {nr: 9, naam: 'macroschroef', tekst: 'De grote draaiknop. Daarmee stel je grof scherp: je verandert de afstand tussen objectief en preparaat in grote stappen.'},
  microschroef: {nr: 10, naam: 'microschroef', tekst: 'De kleine draaiknop. Daarmee stel je heel precies scherp. Je kijkt er ook mee op verschillende diepten in het preparaat.'},
  statief: {nr: 11, naam: 'statief', tekst: 'Het gebogen, zware deel waar alle onderdelen aan vastzitten. Draag een microscoop met één hand aan het statief en één hand onder de voet.'},
  voet: {nr: 12, naam: 'voet', tekst: 'De zware onderkant waarmee de microscoop stevig op tafel staat.'}
};
function badge(id, x, y, px, py) {
  return '<line x1="' + x + '" y1="' + y + '" x2="' + px + '" y2="' + py + '" class="mlijn"/><circle cx="' + px + '" cy="' + py + '" r="4" class="mpunt"/><circle cx="' + x + '" cy="' + y + '" r="21" class="mbadge"/><text x="' + x + '" y="' + (y + 8) + '" text-anchor="middle" class="mnr">' + MDELEN[id].nr + '</text>';
}
function mdeel(id, vorm, hit, b) {
  return '<g class="cd-deel ms" data-id="' + id + '" tabindex="0" role="button" aria-label="nummer ' + MDELEN[id].nr + ', ' + MDELEN[id].naam + '">' + vorm + hit + badge.apply(null, [id].concat(b)) + '</g>';
}
function microscoop() {
  /* punten in pixels van een foto van 700 breed; K schaalt naar de tekening */
  var K = 440 / 700;
  var P = function (pts) { return pts.map(function (v) { return Math.round(v * K * 10) / 10; }).join(' '); };
  var veld = function (pts) { return '<polygon class="cd-hit vlak" points="' + P(pts) + '"/>'; };
  var b = function (x, y, px, py) { return [x, y, Math.round(px * K), Math.round(py * K)]; };
  var L = -36, R = 478;
  var s = '<svg class="cd-svg mscoop" viewBox="-62 0 566 690" role="group" aria-label="Foto van een schoolmicroscoop met één tubus en genummerde onderdelen. Klik op een onderdeel.">';
  s += '<image href="beelden/microscoop-school.webp" x="0" y="0" width="440" height="685.4"/>';
  s += mdeel('voet', '', veld([22, 878, 380, 840, 540, 838, 545, 960, 520, 1032, 30, 1032]), b(L, 640, 150, 990));
  s += mdeel('statief', '', veld([45, 515, 395, 422, 405, 505, 255, 548, 240, 878, 55, 878]), b(L, 392, 110, 620));
  s += mdeel('lamp', '', veld([368, 926, 510, 926, 514, 972, 364, 972]), b(R, 604, 470, 950));
  s += mdeel('diafragma', '', veld([372, 790, 505, 790, 505, 926, 372, 926]), b(R, 536, 503, 860));
  s += mdeel('tafel', '', veld([300, 600, 520, 600, 560, 618, 596, 680, 590, 770, 555, 790, 262, 790, 255, 740, 272, 692]), b(R, 466, 590, 742));
  s += mdeel('klem', '', veld([328, 598, 496, 606, 496, 632, 328, 632]) + veld([300, 680, 515, 726, 512, 748, 300, 728]), b(R, 404, 452, 722));
  s += mdeel('macroschroef', '', '<circle class="cd-hit vlak" cx="' + Math.round(140 * K) + '" cy="' + Math.round(790 * K) + '" r="' + Math.round(68 * K) + '"/>', b(L, 486, 135, 760));
  s += mdeel('microschroef', '', '<circle class="cd-hit vlak" cx="' + Math.round(108 * K) + '" cy="' + Math.round(852 * K) + '" r="' + Math.round(34 * K) + '"/>', b(L, 548, 82, 862));
  s += mdeel('tubus', '', veld([190, 150, 240, 108, 418, 300, 368, 348]), b(L, 150, 255, 205));
  s += mdeel('oculair', '', veld([96, 66, 150, 20, 240, 108, 190, 150]), b(L, 50, 120, 70));
  s += mdeel('revolver', '', veld([408, 522, 500, 446, 560, 428, 592, 448, 584, 500, 470, 528]), b(R, 280, 572, 450));
  s += mdeel('objectief', '', veld([414, 528, 584, 500, 652, 548, 640, 594, 562, 606, 556, 640, 498, 642, 478, 600, 420, 602]), b(R, 342, 625, 570));
  return s + '</svg>';
}

/* ---------- maak een tekening klikbaar ---------- */
function klikbaar(doos, opKlik) {
  Array.prototype.forEach.call(doos.querySelectorAll('.cd-deel'), function (g) {
    g.addEventListener('click', function () { opKlik(g.dataset.id, g); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); opKlik(g.dataset.id, g); } });
  });
  legenda(doos, opKlik);
}
/* op een smal scherm: nummers in de tekening en de namen in een lijst eronder */
function legenda(doos, opKlik) {
  Array.prototype.forEach.call(doos.querySelectorAll('svg.cd-svg:not(.zonder-namen)'), function (svg) {
    var l = svg.querySelectorAll('.cd-lbl');
    if (!l.length || (svg.nextElementSibling && svg.nextElementSibling.classList.contains('cd-leg'))) return;
    var ol = document.createElement('ol'); ol.className = 'cd-leg'; ol.setAttribute('aria-hidden', 'true');
    Array.prototype.forEach.call(l, function (x) {
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.tabIndex = -1; b.innerHTML = '<b>' + x.dataset.nr + '</b> ' + x.dataset.naam;
      b.addEventListener('click', function () { var g = svg.querySelector('.cd-deel[data-id="' + x.dataset.voor + '"]'); if (g && opKlik) opKlik(g.dataset.id, g); });
      li.appendChild(b); ol.appendChild(li);
    });
    svg.parentNode.insertBefore(ol, svg.nextSibling);
  });
}

function metLw(id) { var d = D[id] || MDELEN[id]; return (d.lw ? d.lw + ' ' : '') + d.naam; }

window.CT = {detail: detail, legenda: legenda, metLw: metLw, D: D, MDELEN: MDELEN, NIVEAUS: NIVEAUS, GROOT: GROOT, FASEN: FASEN, maat: maat,
  plantcel: plantcel, diercel: diercel, bacterie: bacterie, korrels: korrels, inzoom: inzoom, grootte: grootte, deling: deling, delingBeweeg: delingBeweeg, microscoop: microscoop, klikbaar: klikbaar};
})();
