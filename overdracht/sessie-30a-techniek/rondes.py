"""Herhaal de leerlingroutes met een reproduceerbare loting en controleer ook herstel na fouten."""
from playwright.sync_api import sync_playwright

# Een tweede identieke loting levert het antwoordmodel. De pagina gebruikt de gewone knoppen.
ronde = r"""async ([id,stap,niveau,seed])=>{
 const motor=await import('../oefenen/motor.js');
 const proef=await import('./'+(['kanban','kwaliteit','montage'].includes(id)?'dienst':'modules')+'.js');
 const m=(proef.modules??Object.values(proef)).find(m=>m.id===id);
 const $=s=>document.querySelector(s);
 const check=(cond,msg)=>{if(!cond)throw Error(id+' '+stap+' '+msg+' '+$('#work').innerText.slice(-450))};
 const klik=sel=>{const b=$(sel);check(b&&!b.disabled,sel);b.click()};
 const rng=motor.maakRng(seed);
 const r=motor.nieuweRonde(m,stap,niveau,rng);
 const oud=Math.random;
 let fouten=0, hints=0, aantal=0;
 try{
  Math.random=motor.maakRng(seed);
  klik('[data-start="'+stap+'"]');
  for(let i=0;i<r.lengte;i++){
   let v;
   for(let j=0;j<r.reeks.length&&!v;j++)v=motor.maakVraag(m,r.reeks[(i+j)%r.reeks.length],niveau,rng);
   check(v&&$('.ask').innerHTML===v.vraag,'andere vraag '+v?.vraag);
   for(const s of v.stappen){
    const kaart='.oef-actief ';
    const hint=$(kaart+'.oef-hintknop');
    if(hint&&i===0){hint.click();check($(kaart+'.oef-hint').innerText.trim(),'lege hint');hints++}
    const antwoord=fout=>{
      if(s.soort==='keuze'||s.soort==='punt'){
        const goed=s.soort==='punt'?s.doel:s.opties.findIndex(o=>o.goed);
        const knoppen=Array.from(document.querySelectorAll(kaart+'[data-kies]'));
        const b=knoppen.find(b=>(+b.dataset.kies===goed)!==fout);
        check(b&&!b.disabled,'optie');b.click();
      }else{
        const input=$(kaart+'input');
        if(s.soort==='getal')input.value=fout?'9999999':motor.fmt(s.antwoord,6);
        else{
          let w=s.veld.min;
          while(w<=s.veld.max+1e-8&&!motor.controleer(s,w).goed)w+=s.veld.step;
          input.value=fout?s.start:w;
          input.dispatchEvent(new Event('input',{bubbles:true}));
        }
        klik(kaart+'form button');
      }
    };
    if(s.soort==='getal'&&!fouten){
      klik(kaart+'form button');
      check($(kaart+'.warn')?.innerText.trim(),'invoer ontbreekt zonder melding');
    }
    if(!fouten){
      antwoord(true);
      check($(kaart+'.bad')?.innerText.includes('Probeer het nog een keer'),'geen tweede kans');
      fouten++;
    }
    antwoord(false);
    check(document.querySelectorAll('.step.done .good').length===v.stappen.indexOf(s)+1,'feedback '+v.sjabloon);
    check(!/undefined|NaN|Infinity/.test($('#work').innerText),'ongeldige tekst');
    check(document.documentElement.scrollWidth<=innerWidth,'overloop');
    const fb=Array.from(document.querySelectorAll('.step.done .good')).at(-1).innerText;
    check(fb.includes('Goed!')&&fb.trim().length>5,'feedback zonder uitleg');
    aantal++;
   }
   klik('#oef-volgende');
   await new Promise(requestAnimationFrame);
  }
  check($('#oef-pad')&&$('#work').innerText.includes('Resultaat'),'geen eindstand');
  const resultaat=$('#work').innerText.split('\n').slice(0,2);
  check(Number(resultaat[1])===r.lengte-1,'onjuiste score');
  klik('#oef-pad');
  return {vragen:r.lengte,aantal,fouten,hints,resultaat};
 }finally{Math.random=oud}
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    for breedte in [390, 1280]:
        p = browser.new_page(viewport={'width':breedte, 'height':900})
        fouten = []
        p.on('pageerror', lambda e: fouten.append(str(e)))
        for lab, ids in [('productielab',['kanban','kwaliteit','montage']),('fabricagelab',['warmtebehandeling','plasma','fdm','productiemethode']),('verspaningslab',['snijgereedschap'])]:
            p.goto('http://localhost:8000/techniek/'+lab+'/index.html')
            for id in ids:
                p.select_option('#module', id)
                p.click('#tab-oefen')
                for niveau in range(3):
                    p.select_option('#level',str(niveau))
                    p.select_option('#oef-hulpmodus',str(niveau))
                    for stap in p.locator('[data-start]').evaluate_all('bs=>bs.map(b=>b.dataset.start)'):
                        res=p.evaluate(ronde,[id,stap,niveau,breedte+10*niveau])
                        print(breedte,id,niveau,stap,res,flush=True)
        assert not fouten, fouten
        p.close()
