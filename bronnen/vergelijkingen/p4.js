balansPage({id:'p4',demo:3,vrij:'3x+2=x+8',mix:['l2','l3','l4','verhaal3','verhaal4'],verhaal:'verhaal4',verhaalTitel:'Raadsels en even duur',verhaalIntro:'Maak eerst de vergelijking bij het raadsel of de twee abonnementen. Los hem daarna op met de balansmethode.',
 example:{lines:[
  {hid:'p4-start',l:'9<i>x</i> − 5',r:'4<i>x</i> + 30',note:'Rechts staat ook een <i>x</i>. Die moet daar weg.'},
  {hid:'p4-x',l:'5<i>x</i> − 5',r:'30',op:'− 4<i>x</i>',mark:{r:'<u class="hl">4<i>x</i></u> + 30'},note:'Stap 1: werk in het rechterlid de <i>x</i> weg. Haal links en rechts 4<i>x</i> weg.'},
  {hid:'p4-getal',l:'5<i>x</i>',r:'35',op:'+ 5',mark:{l:'5<i>x</i> <u class="hl">− 5</u>'},note:'Stap 2: werk in het linkerlid het getal weg. Tel links en rechts 5 op.'},
  {hid:'p4-deel',l:'<i>x</i>',r:'7',op:': 5',mark:{l:'<u class="hl">5</u><i>x</i>'},note:'Stap 3: deel door het getal voor de <i>x</i>.',fin:true}]},
 app:[['b4','Met balans','m=balans&n=4','Haal eerst aan beide kanten evenveel zakjes weg.'],
      ['n4','Zonder balans','m=notatie&n=4','Typ bij de bewerking bijvoorbeeld 4x om links en rechts 4x weg te halen.'],
      ['n5','Breuk als antwoord','m=notatie&n=5','Het antwoord is een breuk. Typ die als 11/4. Aan het eind haal je de helen eruit.',true,'h']]});
