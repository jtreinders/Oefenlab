// Vlakke molecuultekeningen (schematisch). H-atomen aan C zijn niet getekend.
// protonen: de plekken waar een H⁺ kan zitten, in de volgorde waarin ze worden afgestaan.
// Vorm i van een stelsel mist de eerste i protonen. h = vaste H-atomen die niet meedoen.
const zuurrest=(midden,o,b,protonen)=>({schaal:1,atomen:[[midden,0,0],...o.map(([x,y])=>['O',x,y])],bindingen:b,protonen,h:[]});
export const STRUCTUREN={
 carbonaat:zuurrest('C',[[0,-48],[-44,28],[44,28]],[[0,1,2],[0,2],[0,3]],[[2,-24,14],[3,24,14]]),
 fosfaat:zuurrest('P',[[0,-50],[0,50],[-52,0],[52,0]],[[0,1,2],[0,2],[0,3],[0,4]],[[2,25,14],[3,-22,18],[4,22,18]]),
 sulfiet:zuurrest('S',[[0,-50],[-46,30],[46,30]],[[0,1,2],[0,2],[0,3]],[[2,-24,14],[3,24,14]]),
 sulfaat:zuurrest('S',[[0,-50],[0,50],[-52,0],[52,0]],[[0,1,2],[0,2,2],[0,3],[0,4]],[[3,-22,18],[4,22,18]]),
 oxalaat:{schaal:1,atomen:[['C',-23,0],['C',23,0],['O',-48,-40],['O',-48,40],['O',48,-40],['O',48,40]],bindingen:[[0,1],[0,2,2],[0,3],[1,4,2],[1,5]],protonen:[[3,-27,8],[5,27,8]],h:[]},
 glycine:{schaal:1,atomen:[['N',-68,8],['C',-22,-14],['C',24,8],['O',30,56],['O',66,-18]],bindingen:[[0,1],[1,2],[2,3,2],[2,4]],protonen:[[4,24,-14],[0,-28,-4]],h:[[0,-6,-28],[0,-4,28]]},
 citraat:{schaal:.72,atomen:[['C',0,-14],['O',0,-62],['C',0,36],['O',-40,62],['O',40,62],['C',-46,-34],['C',-92,-10],['O',-98,38],['O',-134,-36],['C',46,-34],['C',92,-10],['O',98,38],['O',134,-36]],
  bindingen:[[0,1],[0,2],[2,3,2],[2,4],[0,5],[5,6],[6,7,2],[6,8],[0,9],[9,10],[10,11,2],[10,12]],protonen:[[4,27,10],[8,-20,-20],[12,20,-20]],h:[[1,24,-14]]}
};
export const WATER_HOEKEN={zuur:[-25,80,195],base:[80,-25,195]}; // graden; de derde plek (links) is waar de H⁺ aankomt of vertrekt
