/* Spelkaarten, eigen kaartlagen; coördinaten genormaliseerd op een veld. */
const GEBIEDEN = [
 {id:'tuin', naam:'Tuin', start:[.20,.50], rood:[.77,.62], vooruit:[.94,.72],
  blokkade:[[0,0,1,.045],[.935,.07,1,.275]], kuilen:[[.58,.65],[.67,.75]], rups:[[.39,.66],[.52,.62]]},
 {id:'tapijt', naam:'Tapijt', start:[.12,.57], rood:[.77,.58], terug:[.065,.66], vooruit:[.925,.57],
  blokkade:[[0,0,1,.044],[.956,.02,1,.301],[0,.91,.32,.99]]},
 {id:'keuken', naam:'Keukenvloer', start:[.14,.52], rood:[.72,.60], terug:[.063,.52], vooruit:[.936,.42],
  blokkade:[[0,0,1,.06],[0,.72,.126,1],[.80,.87,1,1]]},
 {id:'spoelbak', naam:'Spoelbak', start:[.17,.71], rood:[.68,.64], terug:[.060,.74],
  blokkade:[[.636,0,1,.42],[0,0,.57,.10],[.88,.84,1,1],[0,.92,.085,1]]}
];
if(typeof module!=='undefined')module.exports=GEBIEDEN;
