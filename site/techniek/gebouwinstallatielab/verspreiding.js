// Twee gelijke, ideaal gemengde kamers. Regen op 100 m², stap van één minuut.
export function balans(open,regen,grond,tijd){
  let a=0,b=0,vat=0,put=0,bodem=0,straat=0;
  for(let i=0;i<tijd;i++){
    const wissel=open?.12*(a-b):0;
    a+=(i<10?1:0)-wissel;
    b+=wissel;
    vat+=regen/600;
    const riool=Math.min(vat,.03);
    put+=riool;vat-=riool;
    const zak=Math.min(vat,grond/1000);
    bodem+=zak;vat-=zak;
    straat+=Math.max(0,vat-1);
    vat=Math.min(1,vat);
  }
  return {a,b,vat,put,bodem,straat};
}
if(typeof document!=='undefined'){
  const box=document.querySelector('#proef30');
  const [deur,r,g,t]=box.querySelectorAll('select,input');
  function toon(){
    const {a,b,vat,put,bodem,straat}=balans(+deur.value,+r.value,+g.value,+t.value);
    const n=x=>x.toFixed(2).replace('.',',');
    box.querySelector('svg').innerHTML=`
      <path d="M10 110V30H290V110ZM150 30V${+deur.value?58:110}" fill="#f6f7fa" stroke="#253950" stroke-width="5"/>
      <rect x="13" y="33" width="134" height="74" fill="#354358" opacity="${a/12}"/>
      <rect x="153" y="33" width="134" height="74" fill="#354358" opacity="${b/12}"/>
      ${+t.value<10?'<path d="M40 107Q16 96 37 74L39 90L51 82Q60 102 40 107" fill="#ed722c"/>':''}
      <text x="10" y="20">A · ${n(a)}</text><text x="165" y="20">B · ${n(b)}</text>
      <rect x="15" y="${232-vat*68}" width="104" height="${vat*68}" fill="#67bfdf"/>
      <path d="M13 160V234H121V160" stroke="#253950" stroke-width="4" fill="none"/>
      <text x="10" y="149">Buffer 1 m³</text><text x="135" y="180">Straat ${n(straat)}</text>
      <text x="135" y="205">Riool ${n(put)}</text><text x="135" y="230">Bodem ${n(bodem)}</text>`;
    box.querySelector('output').textContent=`Minuut ${t.value} · rookbron ${+t.value<10?'actief':'uit vanaf minuut 10'} · rook totaal ${n(a+b)} eenheden. Regen ${r.value} mm/h · infiltratiecapaciteit ${g.value} L/min. Op 100 m² viel ${n(r.value*t.value/600)} m³. In de buffer zit ${n(vat)} m³.`;
  }
  box.oninput=toon;toon();
}
