balansPage({id:'p2',demo:1,vrij:'3x+2=11',mix:['zoek','klem','l2','verhaal2'],verhaal:'verhaal2',
 example:{lines:[
  {l:'3<i>x</i> + 4',r:'19',note:'Op de balans: drie zakjes en vier gewichtjes links, negentien gewichtjes rechts.'},
  {l:'3<i>x</i>',r:'15',op:'− 4',mark:{l:'3<i>x</i> <u class="hl">+ 4</u>'},note:'Het losse getal 4 staat in de weg. Haal links en rechts 4 weg. De balans blijft in evenwicht.'},
  {l:'<i>x</i>',r:'5',op:': 3',mark:{l:'<u class="hl">3</u><i>x</i>'},note:'Deel links en rechts door 3, het getal voor de <i>x</i>. In één zakje zit 5.',fin:true},
  {l:'3 · 5 + 4',r:'19',note:'Controleer: vul 5 in. Links komt er 19 uit. Het klopt.'}]},
 app:[['b1','Eén zakje','m=balans&n=1','Schat eerst. Haal dan gewichtjes weg tot het zakje alleen ligt.'],
      ['b2','Alleen zakjes','m=balans&n=2','Schat eerst. Verdeel dan eerlijk, zodat er één zakje overblijft.'],
      ['b3','Zakjes en gewichtjes','m=balans&n=3','Eerst de losse gewichtjes weg, dan verdelen.'],
      ['n1','Zonder balans','m=notatie&n=1','Nu alleen in je schrift. Kies wat je links en rechts doet en reken de nieuwe regel uit.']]});
