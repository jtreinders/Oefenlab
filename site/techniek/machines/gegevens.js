export const range = (id, name, unit, value, min, max, step = 1) => ({id,name,unit,value,min,max,step});
export const choice = (id, name, values, value = values[0]) => ({id,name,values,value});
export const metric = (name, value, unit = '', digits = 1) => ({name,value,unit,digits});

// Eerst het correcte antwoord, daarna twee verwante misvattingen en de feedback.
export const bank = (...groups) => groups.map(group => group.trim().split('\n').map((line,index)=>{
  const [prompt,correct,a,b,feedback] = line.split('|');
  return {prompt,correct,options:[correct,a,b],feedback,level:index<3?0:index<6?1:2};
}));
