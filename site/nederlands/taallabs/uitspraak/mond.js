// Sagittaal onderwijsmodel. De coördinaten zijn illustratief en hebben geen anatomische schaal.
// Per stand: tongrug x/y, tongpunt x/y, lipvorm in het zijaanzicht, en voor het vooraanzicht de halve breedte en de halve opening van de mond.
export const standen = {
  achter: [172,119,130,148,0,26,10], open: [191,135,118,151,1,28,17],
  'achter-rond': [168,107,135,140,2,12,9], 'achter-midden': [177,120,128,145,2,16,10],
  'voor-rond': [205,134,112,118,2,11,6], 'voor-rond-laag': [202,137,111,128,2,13,9],
  voor: [207,133,109,114,0,33,4], 'voor-midden': [205,136,112,126,0,31,7], 'voor-laag': [201,138,113,138,0,29,11],
  tand: [192,139,79,115,0,28,5], rand: [198,136,101,103,0,28,6],
  lip: [191,138,111,147,3,27,0], 'lip-stem': [191,138,111,147,3,27,0],
  'lip-tand': [191,138,115,145,4,28,0], neus: [177,132,120,151,1,26,12]
};
const lijnen = (c, beschrijving, vulling, rand = '#754950', dikte = 1.4) => {
  const pad = new Path2D(beschrijving);
  if (vulling) { c.fillStyle = vulling; c.fill(pad); }
  if (rand) { c.strokeStyle = rand; c.lineWidth = dikte; c.stroke(pad); }
};
const label = (c, tekst, x, y, px, py) => {
  lijnen(c,`M${x - 6} ${y - 4} L${px} ${py}`,null,'#69555f',1);
  c.fillStyle = '#321c30';
  c.font = '600 13px system-ui';
  c.fillText(tekst,x,y);
};
// Vooraanzicht van de lippen, linksboven: gespreid, rond, open, gesloten of met de boventanden op de onderlip.
function lippenVoor(c, breedte, opening, lip, stand) {
  const x = 40, y = 38, rond = lip === 2;
  c.fillStyle = '#fff4ec'; c.strokeStyle = '#e2c6c0'; c.lineWidth = 1;
  c.beginPath(); c.roundRect(4, 4, 74, 74, 10); c.fill(); c.stroke();
  // Kleiner getekend dan het zijaanzicht, zodat het kader naast het gezicht past.
  c.save(); c.translate(x, y); c.scale(0.8, 0.8); c.translate(-x, -y);
  // Een ronde mond steekt naar voren: dikkere lippen rond een kleine opening.
  const dik = rond ? 9 : 6, b = breedte + (rond ? 6 : 0);
  lijnen(c,`M${x-b} ${y} Q${x-b*0.5} ${y-opening-dik-2} ${x-3} ${y-opening-dik} Q${x} ${y-opening-dik+3} ${x+3} ${y-opening-dik} Q${x+b*0.5} ${y-opening-dik-2} ${x+b} ${y} Q${x+b*0.5} ${y+opening+dik+5} ${x} ${y+opening+dik+5} Q${x-b*0.5} ${y+opening+dik+5} ${x-b} ${y} Z`,'#d56b73','#873e54');
  if (opening > 0.5) {
    const w = Math.max(4, breedte - 4);
    lijnen(c,`M${x-w} ${y} Q${x} ${y-opening*1.6} ${x+w} ${y} Q${x} ${y+opening*1.6} ${x-w} ${y} Z`,'#4a1f2b','#6d2f3e',1);
    // Boventanden zichtbaar in de opening; bij th (tand) steekt de tongpunt ertussen.
    if (!rond && opening > 3) lijnen(c,`M${x-w*0.6} ${y-opening*0.75} L${x+w*0.6} ${y-opening*0.75} L${x+w*0.55} ${y-opening*0.75+Math.min(5,opening*0.6)} L${x-w*0.55} ${y-opening*0.75+Math.min(5,opening*0.6)} Z`,'#fff7e8',null);
    if (stand === 'tand') lijnen(c,`M${x-9} ${y+1} Q${x} ${y-4} ${x+9} ${y+1} Q${x} ${y+5} ${x-9} ${y+1} Z`,'#ea817e','#843946',1);
  } else {
    lijnen(c,`M${x-breedte+2} ${y} Q${x} ${y+2} ${x+breedte-2} ${y}`,null,'#6d2f3e',1.6);
  }
  // f en v: de boventanden rusten op de onderlip.
  if (lip === 4) lijnen(c,`M${x-12} ${y-3} L${x+12} ${y-3} L${x+11} ${y+4} L${x-11} ${y+4} Z`,'#fff7e8','#976d68',1);
  c.restore();
  c.fillStyle = '#321c30'; c.font = '600 12px system-ui'; c.textAlign = 'center';
  c.fillText('van voren', x, 70);
  c.textAlign = 'start';
}
export function teken(canvas, [hoogX,hoogY,puntX,puntY,lip,breedte,opening], stand) {
  const c = canvas.getContext('2d');
  if (!c) return;
  c.clearRect(0,0,390,257);
  const huid = c.createLinearGradient(81,35,245,230);
  huid.addColorStop(0,'#ffecdb'); huid.addColorStop(1,'#e7a89d');
  // Hoofdprofiel, hals en onderkaak.
  lijnen(c,'M281 233 Q246 221 239 203 C231 189 240 173 250 151 C267 114 270 65 245 38 C215 7 172 9 145 22 C126 29 120 46 114 61 C108 72 92 77 84 89 Q80 96 94 99 L107 99 Q108 106 103 110 Q97 115 102 121 Q92 128 105 136 Q102 146 108 156 Q111 170 128 172 L157 173 Q175 178 179 198 L176 239 Z',huid);
  lijnen(c,'M124 92 C145 79 174 59 195 62 Q221 67 220 92 Q213 109 217 127 L224 173 Q220 193 225 230 L207 230 L205 194 Q190 164 152 160 L117 151 L104 132 L107 113 Z','#673641');
  // Neusgang, hard en zacht gehemelte, huig.
  lijnen(c,'M98 92 Q112 73 141 66 Q164 56 189 62 Q202 64 207 73 L205 89 Q189 82 177 84 Q152 82 125 96 L108 100 Z','#f6c2b9');
  lijnen(c,'M112 108 Q130 92 157 91 Q180 90 193 102 Q201 107 203 116 Q208 119 210 112',null,'#f8cbb1',7);
  const neusOpen = stand === 'neus';
  lijnen(c, neusOpen ? 'M193 102 Q199 111 195 117' : 'M192 102 Q204 108 214 103',null,'#d58083',5);
  // Onderkaak en tanden.
  lijnen(c,'M112 144 Q133 163 160 166 Q184 166 197 187 Q172 184 167 177 Q135 177 121 165 Z','#f6dcc0','#a76870');
  lijnen(c,'M105 103 L114 103 L120 116 L109 120 Z','#fff7e8','#976d68');
  lijnen(c,'M103 136 L115 135 L115 144 L107 149 Z','#fff7e8','#976d68');
  // De tongrug en tongpunt bewegen als twee onafhankelijke ankers.
  lijnen(c,`M${puntX} ${puntY} Q${puntX+14} ${puntY-8} ${hoogX-17} ${hoogY+1} Q${hoogX} ${hoogY-12} ${hoogX+5} ${hoogY+8} Q211 161 220 179 Q206 190 194 171 Q179 156 143 154 Q${puntX-5} ${puntY+6} ${puntX} ${puntY}Z`,'#ea817e','#843946',2);
  lijnen(c,`M${puntX+4} ${puntY+1} Q${hoogX-20} ${hoogY+5} ${hoogX+1} ${hoogY+12}`,null,'#b65562',1);
  const uit = lip === 2 ? 11 : 0;
  lijnen(c,`M104 108 Q${94-uit} 111 ${94-uit} 116 Q${98-uit} 119 108 116 Z`,'#c45b69','#873e54');
  const onder = lip === 3 ? 117 : lip === 4 ? 121 : lip === 1 ? 139 : 130;
  lijnen(c,`M104 ${onder-4} Q${94-uit} ${onder-5} ${94-uit} ${onder+1} Q${98-uit} ${onder+7} 108 ${onder+3} Z`,'#d56b73','#873e54');
  // Luchtweg en stemplooien.
  const lucht = neusOpen ? 'M215 179 Q214 107 194 79 Q159 69 110 89' : 'M216 181 Q212 119 185 116 Q147 105 123 119';
  c.setLineDash([4,4]);
  lijnen(c,lucht,null,'#fff5b7',2);
  c.setLineDash([]);
  lijnen(c,'M211 191 Q218 186 224 193 M212 198 Q218 194 225 199',null,stand === 'lip-stem' ? '#fff5a9' : '#f3a5a9',3);
  label(c,'neusholte',280,63,183,73);
  label(c,'gehemelte',275,103,163,91);
  label(c,'tongrug',282,149,hoogX,hoogY+7);
  label(c,'stemplooien',262,204,220,194);
  c.fillStyle = '#321c30'; c.font = '600 13px system-ui'; c.fillText('lippen',19,120);
  lijnen(c,'M59 116 L91 116',null,'#69555f',1);
  c.fillText('tanden',15,151);
  lijnen(c,'M63 147 L106 141',null,'#69555f',1);
  lippenVoor(c,breedte,opening,lip,stand);
}
export function mond(canvas, van, naar, klok) {
  const doel = standen[naar], begin = standen[van] || doel;
  if (!klok || van === naar || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    teken(canvas,doel,naar);
    return;
  }
  const start = klok.now();
  function frame() {
    if (!canvas.isConnected) return;
    const t = Math.min(1,(klok.now() - start) / 420);
    const fractie = t * t * (3 - 2*t);
    teken(canvas,doel.map((v,i) => i === 4 ? (t < 0.5 ? begin[i] : v) : begin[i] + (v - begin[i]) * fractie),naar);
    if (t < 1) klok.frame(frame);
  }
  frame();
}
