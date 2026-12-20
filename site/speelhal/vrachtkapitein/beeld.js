/* Origineel canvasbeeld: gezicht op een haven van de Meridiaan. */
export function dock(c,world,index=0){
  const g=c.getContext('2d'), w=c.width,h=c.height;
  let r=(index+1)*46321;const next=()=>((r=(Math.imul(r,1664525)+1013904223)>>>0)/4294967296);
  const color=world?.color||'#66d5cf';
  const poly=(fill,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=fill;g.fill()};
  const grad=(x,y,x2,y2,stops)=>{const a=g.createLinearGradient(x,y,x2,y2);stops.forEach(([k,v])=>a.addColorStop(k,v));return a};
  const line=(stroke,p,width=1)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=stroke;g.lineWidth=width;g.stroke()};
  g.fillStyle=grad(0,0,w,h,[[0,'#1c1c46'],[.55,'#1b3853'],[1,'#101d2c']]);g.fillRect(0,0,w,h);
  for(let i=0;i<36;i++){const x=w*(.37+next()*.7),y=next()*h*.72,rd=28+next()*125;const n=g.createRadialGradient(x,y,0,x,y,rd);n.addColorStop(0,i%3===0?color+'32':'#8865b420');n.addColorStop(1,'#9154aa00');g.fillStyle=n;g.fillRect(x-rd,y-rd,rd*2,rd*2)}
  for(let i=0;i<480;i++){const x=next()*w,y=next()*h,k=next();g.fillStyle=k>.985?'#ffe9b5':k>.78?'#b8f2e0a9':'#acceef43';const sz=k>.985?3:k>.78?1.5:1;g.fillRect(x,y,sz,sz);if(k>.994){g.fillRect(x-3,y+1,9,1);g.fillRect(x+1,y-3,1,9)}}
  const px=790,py=125,rad=147;
  const halo=g.createRadialGradient(px,py,rad*.86,px,py,rad*1.35);halo.addColorStop(0,color+'c0');halo.addColorStop(1,color+'00');g.fillStyle=halo;g.fillRect(px-220,0,440,340);
  g.save();g.translate(px,py);g.rotate(-.27);
  g.lineWidth=6;g.strokeStyle='#d3c8b950';g.beginPath();g.ellipse(0,0,225,47,0,Math.PI,2*Math.PI);g.stroke();
  g.save();g.beginPath();g.arc(0,0,rad,0,Math.PI*2);g.clip();
  g.fillStyle=color;g.fillRect(-rad,-rad,2*rad,2*rad);
  for(let k=0;k<110;k++){
    const y=k*3-160,len=1+next()*4;g.beginPath();g.moveTo(-168,y);g.bezierCurveTo(-43,y+23,77,y-29,161,y+3);
    g.strokeStyle=k%3===0?'#ffe0ab38':k%4===0?'#99285252':'#10274443';g.lineWidth=len;g.stroke();
  }
  for(let k=0;k<72;k++){const y=next()*250-125,x=next()*290-145;g.fillStyle=k%3===0?'#f9e1bc40':'#78f0e83b';g.fillRect(x,y,3+next()*22,1+next()*2)}
  const pg=g.createRadialGradient(-67,-79,10,26,34,205);pg.addColorStop(0,'#fff0c054');pg.addColorStop(.47,'#ffffff00');pg.addColorStop(.69,'#15233552');pg.addColorStop(1,'#070e23f5');g.fillStyle=pg;g.fillRect(-rad,-rad,2*rad,2*rad);g.restore();
  [245,234,222,210,203].forEach((a,i)=>{g.beginPath();g.ellipse(0,0,a,40+i*3,0,0,Math.PI);g.strokeStyle=['#a7d6e760','#f7bc6c96','#d7ecd27e','#d6e3ed47','#ff9f5a66'][i];g.lineWidth=i===1?4:2;g.stroke()});g.restore();
  for(let i=0;i<31;i++){const x=430+i*19,y=354+next()*45,ww=13+next()*16,hh=23+next()*81;poly(i%3?'#1a2c39':'#24424d',[[x,y],[x,y-hh],[x+ww*.6,y-hh-9],[x+ww,y-hh-4],[x+ww,y]]);if(i%3===0)line('#73e6cc98',[[x+2,y-hh+6],[x+ww*.65,y-hh]],2)}
  poly('#101f29',[[400,420],[571,337],[1000,357],[1000,420]]);line('#458083',[[397,419],[571,337],[1000,357]],3);
  for(let i=0;i<13;i++){const x=543+i*34,y=350+i*2;line(i%2?'#406473':'#eea663',[[x,y],[x+22,y+1]],3)}
  g.save();g.translate(628,234);g.rotate(-.16);
  const jet=grad(-188,0,-13,0,[[0,'#58eddf00'],[.62,'#57fbedd0'],[1,'#f1ffff']]);poly(jet,[[-190,4],[-44,1],[0,9],[-46,16]]);poly('#7ef8e894',[[-116,28],[-37,24],[-15,33],[-48,36]]);
  poly('#0c1723',[[-34,-33],[33,-52],[138,-27],[190,1],[176,32],[86,50],[-27,42],[-45,14]]);
  poly('#8c6663',[[-36,-24],[41,-46],[146,-20],[179,-1],[78,13],[-33,3]]);
  poly('#57566b',[[-34,2],[77,15],[177,2],[169,26],[80,46],[-28,38]]);
  poly('#d6b79c',[[104,-24],[152,-17],[180,0],[130,8],[110,-2]]);
  poly('#1e434e',[[120,-20],[152,-15],[171,-3],[134,2]]);line('#88e4e6',[[122,-19],[151,-14],[164,-6]],2);
  poly('#f6a64f',[[-34,-23],[5,-34],[74,-23],[91,-11],[51,3],[-13,-5]]);
  poly('#a34c3b',[[-13,-5],[51,3],[91,-11],[89,10],[50,19],[-13,11]]);
  for(let i=0;i<6;i++)line('#673a43',[[i*13-20,-23+i*1.8],[i*13-16,-11+i*2]],2);
  poly('#8591a0',[[23,15],[66,22],[74,36],[40,41],[-10,29]]);
  poly('#d98248',[[64,25],[116,15],[134,29],[75,39]]);line('#ffe0a2',[[64,24],[116,15]],2);
  poly('#4b6679',[[-34,-3],[-15,0],[-13,29],[-34,25]]);
  line('#c1fff4',[[-36,2],[-34,21]],4);line('#8de9db',[[105,24],[112,23],[119,22],[126,21]],3);
  g.restore();
  g.fillStyle='#ffcb99';g.fillRect(933,278,2,2);g.fillStyle='#67dfd8';g.fillRect(525,302,2,2);
}
const shapes=[
  '<path d="M5 10 16 4l11 6v13l-11 5-11-5z"/><path d="m5 10 11 6 11-6m-11 6v12M10 7l12 6"/>',
  '<path d="m16 3 10 10-10 15L6 13z"/><path d="m6 13 10 2 10-2m-10 2V3m0 12v13"/>',
  '<path d="M6 22c0-7 5-15 12-17 1 4 5 5 8 6-1 10-7 14-16 14Z"/><path d="M4 28 20 11m-11 11 4-9m0 6 8 1"/>',
  '<path d="M9 5h14v5l-2 2 3 5v8H8v-8l3-5-2-2z"/><path d="M8 19h16m-16 3h16M9 9h14"/>',
  '<path d="M5 8h22v17H5z"/><path d="M9 5v3m14-3v3M9 25v3m14-3v3M2 12h3m-3 8h3m22-8h3m-3 8h3m-16-9h10v9H11z"/>',
  '<path d="M8 25V11l4-4h8l4 4v14z"/><path d="M12 7V4h8v3m-8 9 4-6v8l4-3-4 9"/>',
  '<path d="m16 4 10 7v10l-10 7-10-7V11z"/><path d="M16 4v24M6 11l20 10M6 21l20-10"/>'
];
export function token(i){const c=['#ffbb72','#94e8dc','#bce181','#ffc19f','#b6adfc','#f8df7f','#87c9fd'][i%7];return '<svg viewBox="0 0 32 32" aria-hidden="true" fill="'+c+'42" stroke="'+c+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45">'+shapes[i%7]+'</svg>'}
