// Indicatoren zijn hier uitsluitend een kleurweergave op basis van de berekende pH.
// Omslaggebieden: Binas vmbo-kgt tabel 36 en havo/vwo tabel 52A.
// Er wordt geen indicator aan de rekenkern toegevoegd.
export function indicatorKleur(ph,keuze='geen'){
 if(!Number.isFinite(ph))throw new RangeError('pH moet eindig zijn');
 const mix=(a,b,t)=>{
   const aa=a.match(/.{2}/g).map(x=>parseInt(x,16)),bb=b.match(/.{2}/g).map(x=>parseInt(x,16));
   return '#'+aa.map((v,i)=>Math.round(v+(bb[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join('');
 };
 const schaal=(onder,boven,a,b)=>mix(a,b,(ph-onder)/(boven-onder));
 if(keuze==='btb')return schaal(6,7.6,'fbe887','7ab8df');
 if(keuze==='methyloranje')return schaal(3.2,4.4,'f4aaaa','f7e194');
 if(keuze==='fenolftaleine')return schaal(8.2,10,'ffffff','eda5c8');
 if(keuze==='lakmoes')return schaal(5.5,8,'f1aaaa','a5bee9');
 return '#ffffff';
}
