// Tekstgerichte tweede implementatie. Importeert geen generator of antwoordfunctie.
// Kleine vaste grammaticascope; geen algemene Nederlandse ontleder of blinde review.
export function reference(s){
 const text=s.text, byText=phrase=>{
  const words=phrase.replace(/[,.]/g,'').split(' '),ts=s.tokens.filter(t=>t.pos!=='punct');
  const starts=ts.flatMap((_,i)=>words.every((w,j)=>ts[i+j]?.text===w)?[i]:[]);
  if(starts.length!==1)throw Error('Geen unieke tekstpositie: '+phrase);
  return ts.slice(starts[0],starts[0]+words.length).map(t=>t.id);
 };
 const out={}, roles=(id,subject,pv,wg,lv='',extras={})=>out[id]={subject:byText(subject),pv:byText(pv),wg:wg?wg.split('|').flatMap(byText):[],lv:lv?byText(lv):[],mv:[],nwg:[],vv:[],bwb:[],bvb:[],...Object.fromEntries(Object.entries(extras).map(([k,v])=>[k,byText(v)]))};
 let m;
 if((m=text.match(/^(De \w+) (\w+) ((?:de|het) \w+) ((?:terwijl|omdat) (?:de|het) \w+ \w+)\.$/))){
  roles('main',m[1],m[2],m[2],m[3],{bwb:m[4]});
  const a=m[4].split(' ');roles('sub',a.slice(1,-1).join(' '),a.at(-1),a.at(-1));
 }else if((m=text.match(/^(De \w+) (\w+) ((?:de|het) \w+) en (?:de|het) \w+ \w+\.$/))){
  // Bij speelt als hoofdwerkwoord is tekstpositie niet uniek: werk met de twee teksthelften.
  const cut=s.tokens.findIndex(t=>t.text==='en');
  const pv=s.tokens[2].id;
  out.main={subject:s.tokens.slice(0,2).map(t=>t.id),pv:[pv],wg:[pv],lv:s.tokens.slice(3,5).map(t=>t.id),mv:[],nwg:[],vv:[],bwb:[],bvb:[]};
  const v=s.tokens[cut+3].id;out.second={subject:s.tokens.slice(cut+1,cut+3).map(t=>t.id),pv:[v],wg:[v],lv:[],mv:[],nwg:[],vv:[],bwb:[],bvb:[]};
 }else if((m=text.match(/^(De \w+), die vandaag werkt, (\w+) ((?:de|het) \w+)\.$/))){
  roles('main',m[1],m[2],m[2],m[3],{bvb:'die vandaag werkt'});out.main.subject.push(...byText('die vandaag werkt'));
  roles('relative','die','werkt','werkt','',{bwb:'vandaag'});
 }else if((m=text.match(/^(De \w+) (\w+) ((?:de|het) \w+) om op tijd te stoppen\.$/))){
  roles('main',m[1],m[2],m[2],m[3],{bwb:'om op tijd te stoppen'});
  out.reduced={subject:[],pv:[],wg:byText('stoppen'),lv:[],mv:[],nwg:[],vv:[],bwb:byText('op tijd'),bvb:[]};
 }else if((m=text.match(/^((?:De|Het) \w+) wordt (door de \w+) (\w+)\.$/))){
  roles('main',m[1],'wordt','wordt|'+m[3],'',{bwb:m[2]});
 }else if((m=text.match(/^(De \w+) is tevreden\.$/))){
  roles('main',m[1],'is','','',{nwg:'is tevreden'});
 }else if((m=text.match(/^(De \w+) wacht op hulp in de werkplaats\.$/))){
  roles('main',m[1],'wacht','wacht','',{vv:'op hulp',bwb:'in de werkplaats'});
 }else throw Error('Buiten referentiescope: '+text);
 return out;
}
