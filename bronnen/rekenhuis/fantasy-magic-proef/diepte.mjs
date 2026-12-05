export function orderedDrawables(items){
 const edges=new Map(items.map(a=>[a,[]])),counts=new Map(items.map(a=>[a,0]));
 for(const a of items)for(const b of items){if(a===b)continue;const p=a.rect,q=b.rect;if((p.x+p.width<=q.x&&p.y<q.y+q.depth)||(p.y+p.depth<=q.y&&p.x<q.x+q.width)){edges.get(a).push(b);counts.set(b,counts.get(b)+1);}}
 const compare=(a,b)=>a.rect.x+a.rect.y-b.rect.x-b.rect.y||a.id.localeCompare(b.id),ready=items.filter(a=>!counts.get(a)).sort(compare),result=[];
 while(ready.length){const a=ready.shift();result.push(a);for(const b of edges.get(a)){counts.set(b,counts.get(b)-1);if(!counts.get(b)){ready.push(b);ready.sort(compare);}}}const seen=new Set(result);return [...result,...items.filter(a=>!seen.has(a)).sort(compare)];
}
