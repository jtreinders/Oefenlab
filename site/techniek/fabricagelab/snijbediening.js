// Houd de knoppen in de DOM terwijl de machine-doorsnede afspeelt.
const weergave=document.querySelector('#overlay');
const details=document.querySelector('#snijdetails');

function ververs() {
  const opties = [...weergave.options].map(optie=>optie.value);
  const knoppen = [...details.querySelectorAll('button')];
  let zichtbaar=false;
  for(const knop of knoppen) {
    knop.hidden=!opties.includes(knop.value);
    knop.setAttribute('aria-pressed',String(weergave.value===knop.value));
    zichtbaar ||= !knop.hidden;
  }
  details.hidden=!zichtbaar||weergave.parentElement.hidden;
}

details.addEventListener('click',event=>{
  const knop=event.target.closest('button');
  if(!knop||knop.hidden)return;
  weergave.value=weergave.value===knop.value?'Doorsnede':knop.value;
  weergave.dispatchEvent(new Event('change'));
});
weergave.addEventListener('change',ververs);
const veranderingen=new MutationObserver(ververs);
veranderingen.observe(weergave,{childList:true});
veranderingen.observe(weergave.parentElement,{attributes:true,attributeFilter:['hidden']});
ververs();
