/* Waterlab: visuele lagen zonder meetwaarden of warmteberekening te wijzigen. */
const glasrand='#3f657d', tint='#e4f0f6', licht='#faffff';
const p=(d,f='none',s='none',w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const e=(x,y,rx,ry,f,s='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const g=(id,k)=>`<linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="0%">${k.map(([q,c])=>`<stop offset="${q}" stop-color="${c}"/>`).join('')}</linearGradient>`;
export const glasDef=g('water-glas',[[0,'#d7e9f1'],[.12,'#f5fbfd'],[.71,'#eef7fa'],[1,'#b4d2e0']]);
export const thermoDefs=g('water-th',[[0,'#b6d2e0'],[.27,'#faffff'],[.66,'#eef8fb'],[1,'#91b4ca']])+g('water-kol',[[0,'#ae302b'],[.37,'#e45649'],[1,'#9b2b26']]);
export function bekerAchter({x0,x1,top,bodem}){
  const m=(x0+x1)/2;
  return `${p(`M${x0-13} ${top-16}l13 15V${bodem-2}Q${x0} ${bodem+6} ${x0+10} ${bodem+6}H${x1-10}Q${x1} ${bodem+6} ${x1} ${bodem-2}V${top-16}Z`,'url(#water-glas)',glasrand,1.9)}
    ${e(m,top-16,(x1-x0)/2,11,'#e7f2f7',glasrand,1.8)}`;
}
export function bekerVoor({x0,x1,top,bodem}){
  const m=(x0+x1)/2;
  return p(`M${x0} ${top-12}Q${m} ${top+6} ${x1} ${top-12}M${x0} ${top-13}V${bodem-3}Q${x0} ${bodem+6} ${x0+10} ${bodem+6}H${x1-10}Q${x1} ${bodem+6} ${x1} ${bodem-3}V${top-12}`,'none',glasrand,1.7)
   +p(`M${x0+10} ${top+8}V${bodem-14}M${x1-9} ${top+12}V${bodem-16}M${x0+32} ${bodem-3}Q${m} ${bodem+3} ${x1-26} ${bodem-4}`,'none',licht,3)
   +p(`M${x0-10} ${top-16}L${x0+2} ${top-13}`,'none',licht,1.4);
}
export function driepootBeeld(){
  return `<g data-waterbeeld="driepoot">
  ${e(215,461,154,8,'#dfe8ee')}
  ${p('M91 463H342','none','#b8cbd7',1.25)}
  ${p('M126 299L101 452M303 299L327 452M210 297L228 385','none','#405e70',10)}
  ${p('M126 299L101 452M303 299L327 452M210 297L228 385','none','#9cb0ba',5)}
  ${p('M90 455h22m204 0h22','none','#415c6e',5)}
  ${p('M95 292H336L325 304H104Z','#e7eff3','#486676',1.65)}
  ${Array.from({length:34},(_,i)=>p(`M${102+i*6.8} 293l7 9`,'none','#9eb3bd',1)).join('')}
  ${p('M109 295H326M111 298H324M113 301H320','none','#708b99',.7)}
  ${p('M99 304H327','none','#3d5a6c',2)}</g>`;
}
export function ijsblok({x,y,z}){
  const u=x-z/2;
  return `<g transform="translate(${u.toFixed(2)} ${y.toFixed(2)}) scale(${(z/32).toFixed(3)})">
    ${p('M1 7L8 1H29L32 6V25L25 31H6L1 26Z','url(#ijsg)','#77a8c4',1.2)}
    ${p('M1 7L8 1H29L24 8H5Z','#f0faff','#b8d7e7',.8)}
    ${p('M24 8L32 6V25L25 31Z','#a7d4e8','#8cbad3',.8)}
    ${p('M6 9v14q0 3 4 3H20M12 5h11','none','#fff',1.1)}</g>`;
}
export function thermometerHuls(x,top,bol,breed,r,{schaalkaart=false}={}){
  return `${schaalkaart?`<rect x="${x+12}" y="${top-11}" width="88" height="${bol-top+10}" rx="7" fill="#f3f8fa" stroke="#bfd3df"/>`:''}
    <rect x="${x-breed/2}" y="${top}" width="${breed}" height="${bol-top}" rx="${breed/2}" fill="url(#water-th)" stroke="${glasrand}" stroke-width="1.7"/>
    ${e(x,bol+(r===9?4:14),r+1,r+1,'url(#water-th)',glasrand,1.65)}
    ${p(`M${x-breed*.28} ${top+7}V${bol-11}`,'none','#fff',1.8)}`;
}
export function rodeKolom(x,kol,bol,breed,r){
  const y=bol+(r===9?4:14);
  return `<rect x="${x-breed/2}" y="${kol.toFixed(1)}" width="${breed}" height="${(y-kol).toFixed(1)}" fill="url(#water-kol)"/>
    ${e(x,y,r-2,r-2,'url(#water-kol)','#9b3836',.8)}${e(x-r*.28,y-r*.35,r*.18,r*.11,'#ffb8a9')}`;
}
