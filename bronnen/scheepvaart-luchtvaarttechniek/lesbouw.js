export const range = (id,name,min,max,step,value,unit='') => ({id,name,min,max,step,value,unit});
export const choice = (id,name,...values) => ({id,name,values,value:values[0]});
export const measure = (key,name,unit='',digits=1) => ({key,name,unit,digits});
export const line = (name,unit,read) => ({name,unit,read});
export const series = (x,unit,min,max,key,...lines) => ({x,unit,min,max,key,lines});
export const values = inputs => Object.fromEntries(inputs.map(field=>[field.id,field.value]));
export const cap = (text) => text[0].toUpperCase()+text.slice(1);
