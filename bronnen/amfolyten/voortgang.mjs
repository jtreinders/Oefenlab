// Alleen lokale oefenvoortgang. Ook bruikbaar bij geblokkeerde of beschadigde opslag.
export function leesVoortgang(naam){try{const v=JSON.parse(localStorage.getItem('amfolyten_'+naam));return v&&typeof v==='object'?v:{}}catch{return {}}}
export function bewaarVoortgang(naam,waarde){try{localStorage.setItem('amfolyten_'+naam,JSON.stringify(waarde))}catch{}}
export function indexOfNul(v,max=100000){return Number.isSafeInteger(v)&&v>=0&&v<max?v:0}
