// Voorlopige spelbalans; evalueren tijdens de klassentest.
export const rules = Object.freeze({startCoins:25, answers:{below:1,appropriate:2,above:3},
  completed:5,perfect:5,mastery:20,boostedRelations:['appropriate','above'],
  boosters:{double:{name:'×2-booster',multiplier:2,series:1,price:12},triple:{name:'×3-booster',multiplier:3,series:1,price:24}}});
export const styles = ['basis','scandinavisch','industrieel','modern','klassiek','bohemian','landelijk','retro','japandi','hardcore-gaming','neon-cyber'];
export const catalog = [
 {id:'chair',name:'Stoel',price:5,width:1,depth:1,color:'#1d4fd8',height:28},
 {id:'desk',name:'Bureau',price:12,width:2,depth:1,color:'#8a5a00',height:24},
 {id:'plant',name:'Plant',price:4,width:1,depth:1,color:'#17703f',height:38},
 {id:'bed',name:'Bed',price:15,width:1,depth:2,color:'#6d28d9',height:15},
 {id:'cabinet',name:'Kast',price:9,width:2,depth:1,color:'#55647e',height:48},
 {id:'lamp',name:'Lamp',price:6,width:1,depth:1,color:'#8a5a00',height:45}
].map(item=>Object.freeze({...item,style:'basis',kind:'furniture',assetVersion:1}));
export const product = id => catalog.find(item=>item.id===id);
