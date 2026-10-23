// Gegenereerd door bronnen/rekenhuis/bouw-browser.py; wijzig de .mjs-bron.
// Afzonderlijke lokale observaties; leest of wijzigt geen leerlingvoortgang.
const key='rekenhuis_docenttest_v1',form=document.getElementById('observations'),status=document.getElementById('save-status');
const fields=[...form.elements].filter(el=>el.name);
function values(){return Object.fromEntries(fields.map(el=>[el.name,el.type==='checkbox'?el.checked:el.value]));}
try{
 const saved=JSON.parse(localStorage.getItem(key)||'null');
 if(saved&&typeof saved==='object')for(const el of fields){const value=saved[el.name];if(el.type==='checkbox')el.checked=value===true;else if(typeof value==='string')el.value=value.slice(0,4000);}
 status.textContent='Deze lijst wordt automatisch in deze browser bewaard.';
}catch{status.textContent='De vorige lijst kan niet worden gelezen. Je kunt invullen en lokaal exporteren.';}
form.addEventListener('submit',e=>e.preventDefault());
form.addEventListener('input',()=>{
 try{localStorage.setItem(key,JSON.stringify(values()));status.textContent='Testbevindingen bewaard in deze browser.';}
 catch{status.textContent='Bewaren lukt niet. Exporteer je testbevindingen voordat je dit venster sluit.';}
});
document.getElementById('export-findings').onclick=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify({format:'rekenhuis-docenttest-1',...values()},null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='rekenhuis-testbevindingen.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 status.textContent='Export aangeboden als lokaal JSON-bestand. Controleer je downloads.';
};
