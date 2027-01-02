/* ============================================================ OEFENBLAD VOOR EEN LAB
   Alleen in toetslab/oefenblad.html: de motor zonder scherm en zonder banken. gedeeld/meer-oefenen.js laadt deze
   pagina onzichtbaar in een lab en vraagt hier om leerdoelen en om een Word-bestand. Zo hoeft een lab de motor,
   de opmaak en alle vragenbanken niet zelf te laden.
   koppeling: [{bank:'krachten', ld:['pijlen','schalen']}], zoals in leren/labs.js. */
window.Oefenblad=(()=>{
  const SLEUTEL='|', bankLaden={};
  const laadBank=id=>bankLaden[id]??=new Promise((ok,fout)=>{
    const s=document.createElement('script'); s.setAttribute('src','banken/'+encodeURIComponent(id)+'.vragen.js');
    s.onload=()=>{ const b=TOETSLAB.banken.find(x=>x.id===id); b?ok(b):fout(Error('bank '+id)); };
    s.onerror=()=>{ delete bankLaden[id]; s.remove(); fout(Error('bank '+id+' niet geladen')); };
    document.head.append(s); });
  const laad=koppeling=>Promise.all(koppeling.map(async k=>({bank:await laadBank(k.bank),ld:k.ld})));
  /* Niveaus die elke bank heeft. Hebben de banken er geen gemeen, dan houdt elke bank zijn eigen eerste niveau. */
  const gedeeld=delen=>delen[0].bank.niveaus.filter(n=>delen.every(d=>d.bank.niveaus.includes(n)));
  const nivVoor=(bank,niveau)=>bank.niveaus.includes(niveau)?niveau:bank.niveaus[0];
  /* Zelfde opgave met dezelfde getallen? Dan telt hij niet nog een keer mee. */
  const inhoud=q=>JSON.stringify([q.templateId||q.id,q.q,q.ctx,q.fig,q.a,q.opts]);
  const instelling=(bank,niveau,ld,n,denk='')=>({niv:nivVoor(bank,niveau),soort:'alle',n,lds:[ld],denk});
  const tel=(bank,ld,denk)=>Object.fromEntries([...bank.niveaus,''].map(n=>[n,new Set(beschikbareVragen(bank,instelling(bank,n,ld,0,denk)).map(inhoud)).size]));

  async function info(koppeling){
    const delen=await laad(koppeling);
    return {niveaus:gedeeld(delen).map(id=>({id,naam:niveauNaam(delen[0].bank,id)})),
      toetsen:delen.map(d=>({id:d.bank.id,titel:d.bank.titel})),
      /* per niveau het aantal verschillende vragen; een bank die opgaven maakt, raakt niet op */
      doelen:delen.flatMap(({bank,ld})=>bank.leerdoelen.filter(l=>ld.includes(l.id)).map(l=>({id:bank.id+SLEUTEL+l.id,t:l.t,
        oneindig:!!bank.generatief, aantal:tel(bank,l.id), perSoort:Object.fromEntries(Object.keys(DENK).map(k=>[k,tel(bank,l.id,k)]))}))),
      /* keuze Weten, Toepassen of Inzicht: alleen als elke bank van het lab daarop is nagelopen */
      soorten:delen.every(d=>heeftDenk(d.bank))?Object.entries(DENK).map(([id,naam])=>({id,naam})):[]};
  }
  function kies(bank,niveau,ld,n,denk){
    const st=instelling(bank,niveau,ld,n,denk), uit=[], gezien=new Set();
    for(let ronde=0;ronde<(bank.generatief?12:1)&&uit.length<n;ronde++)
      for(const q of maakInstanties(pickQuestions(bank,st))){
        const k=inhoud(q); if(uit.length>=n||gezien.has(k)) continue;
        gezien.add(k); uit.push(q);
      }
    /* Nog niet genoeg? Vul aan met dezelfde soort som met andere getallen (zelfde familie), om de beurt per soort.
       Een toets doet dat niet: daar komt elke soort hoogstens één keer voor. */
    const rijen=new Map(); if(uit.length<n&&!bank.generatief) for(const q of shuffle(beschikbareVragen(bank,st)))
      if(!gezien.has(inhoud(q))){ gezien.add(inhoud(q)); rijen.set(vraagfamilie(q),[...rijen.get(vraagfamilie(q))||[],q]); }
    for(let i=0;uit.length<n&&[...rijen.values()].some(r=>r[i]);i++)
      uit.push(...maakInstanties([...rijen.values()].filter(r=>r[i]).map(r=>r[i]).slice(0,n-uit.length)));
    return uit;
  }
  /* keuze: {titel, niveau, doelen:['krachten|pijlen'], n: vragen per leerdoel, denk: '' of 'weten'|'toepassen'|'inzicht', antwoorden} */
  async function maak(koppeling,keuze){
    const delen=await laad(koppeling), leerdoelen=[], vragen=[];
    for(const {bank,ld} of delen) for(const l of bank.leerdoelen){
      const id=bank.id+SLEUTEL+l.id;
      if(!ld.includes(l.id)||!keuze.doelen.includes(id)) continue;
      leerdoelen.push({id,t:l.t});
      vragen.push(...kies(bank,keuze.niveau,l.id,keuze.n,keuze.denk).map(q=>({...metDenk(bank,q),ld:id})));
    }
    if(!vragen.length) throw Error('geen vragen');
    const eerste=delen[0].bank, niv=gedeeld(delen).length?nivVoor(eerste,keuze.niveau):'';
    const w=await wordVan({bank:{titel:keuze.titel,leerdoelen},vak:VAKKEN[eerste.vak]||eerste.vak,niveau:niv?niveauNaam(eerste,niv):'',
      vragen,antwoorden:keuze.antwoorden,soort:'Oefenblad',koppen:true});
    return {...w,aantal:vragen.length};
  }
  return {info,maak,kies};
})();
