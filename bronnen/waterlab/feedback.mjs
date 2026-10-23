// Houd feedback leesbaar met een vet oordeel én een symbool; kleur is aanvullend.
export function installFeedback(elements){
 for(const el of elements){let previous='';const observer=new MutationObserver(()=>{const text=el.textContent;if(text===previous)return;previous=text;const match=text.match(/^([✓✗!][^.?!:]*[.?!:]?)([\s\S]*)$/);if(!match){delete el.dataset.verdict;return;}el.dataset.verdict=text.startsWith('✓')?'good':text.startsWith('✗')?'bad':'hint';const verdict=document.createElement('strong');verdict.textContent=match[1];el.replaceChildren(verdict,document.createTextNode(match[2]));});observer.observe(el,{childList:true,subtree:true});window.addEventListener('pagehide',e=>{if(!e.persisted)observer.disconnect();},{once:true});}
}
