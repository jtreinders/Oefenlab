// Beschikbaarheidsmarker wordt als laatste atomair gepubliceerd door de kaartuploader.
// Geen marker = nooit een speelbare keuze. Een mislukte of onvolledige marker wordt genegeerd.
export const KAARTEN = Object.freeze({ amsterdam: 'Amsterdam', utrecht: 'Utrecht', groningen: 'Groningen', ameland: 'Ameland', drachten: 'Drachten', lauwersmeer: 'Lauwersmeer', schiermonnikoog: 'Schiermonnikoog', sneekermeer: 'Sneekermeer', veluwe: 'Veluwe (Otterlo)', zuidhorn: 'Zuidhorn' });
export const UITGELICHT = ['amsterdam','utrecht','groningen'];
export const PILOTS = Object.keys(KAARTEN).filter(k=>!UITGELICHT.includes(k)).sort((a,b)=>KAARTEN[a].localeCompare(KAARTEN[b],'nl'));
const PILOT_NAMEN={ameland:'Nes (Ameland, landproef)',lauwersmeer:'Lauwersoog (Lauwersmeer, landproef)',sneekermeer:'Terherne (Friese meren, landproef)'};
const hash = /^[0-9a-f]{64}$/i, release = /^releases\/[a-zA-Z0-9_-]{1,80}\/$/, bundel = /^kaart\/-?\d+_-?\d+\.bin$/;
export function leesMarker(slug, m) {
  if (!PILOTS.includes(slug) || !m || m.schema!==1 || m.slug!==slug || m.status!=='beschikbaar' || m.modus!=='vrij' || m.formaat!=='kaart-v2' || !release.test(m.pad)) return null;
  const a=m.gebied, F=m.bestanden;
  if (!a || ![a.x,a.y,a.breed,a.hoog].every(Number.isFinite) || !Number.isSafeInteger(a.breed) || !Number.isSafeInteger(a.hoog) || !(a.breed>0 && a.hoog>0) || a.breed>60 || a.hoog>60 || !Array.isArray(a.nulpunt) || a.nulpunt.length!==2 || !a.nulpunt.every(Number.isFinite) || !F || typeof F!=='object') return null;
  const vereiste=['net.bin','wegdek.bin','gebouwen.bin']; const entries=Object.entries(F);
  if (vereiste.some(k=>!Object.hasOwn(F,k)) || !entries.some(([k,v])=>bundel.test(k)) || entries.some(([k,v])=>!vereiste.includes(k)&&!bundel.test(k) || !v || !Number.isSafeInteger(v.grootte) || v.grootte<=0 || !hash.test(v.sha256))) return null;
  const cx=a.x+a.breed*250-a.nulpunt[0], cy=a.y+a.hoog*250-a.nulpunt[1], r=Math.max(a.breed,a.hoog)*250;
  const auto=!['ameland','schiermonnikoog'].includes(slug)&&m.mogelijkheden?.auto===true;
  const soorten=['fiets','ebike','fatbike',...(auto?['auto']:[])];
  return {soorten,naam:PILOT_NAMEN[slug] || KAARTEN[slug]+' (kaartproef)',map:slug+'/'+m.pad,rondes:[[KAARTEN[slug],cx,cy,r,0]],eerst:[],plan:[cx,cy,a.breed*500,a.hoog*500],pilot:true,bron:'Kaartproef: geen verkeersles. Wegmarkeringen, verkeerslichten en lokale verkeersregels zijn nog niet volledig gecontroleerd.'};
}
// De drie steden blijven onmiddellijk beschikbaar. Elke pilot wordt apart bijgewerkt.
export async function haalPilots(haal=fetch, meld=()=>{}, opties={}) {
  const { slugs=PILOTS, timeout=15000 }=opties;
  const pairs=await Promise.all(slugs.filter(slug=>PILOTS.includes(slug)).map(async slug=>{
    const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),timeout);
    let status='tijdelijk', waarde=null;
    try {
      const r=await haal(slug+'/kaart-manifest.json',{cache:'no-store',signal:ctrl.signal});
      if(r.status===404||r.status===410) status='gepland';
      else if(r.ok) {
        if(/^(?:application\/(?:[\w.+-]*\+)?json)(?:\s*;|\s*$)/i.test(r.headers.get('content-type')||'')) {
          try { waarde=leesMarker(slug,await r.json()); } catch(e) { if(ctrl.signal.aborted) throw e; }
          status=waarde?'beschikbaar':'ongeldig';
        } // HTML/wachtpagina en andere onverwachte inhoud blijven tijdelijk en gesloten.
      }
    } catch { status='tijdelijk'; }
    finally {clearTimeout(t);}
    meld(slug,status,waarde);
    return [slug,waarde];
  }));
  return Object.fromEntries(pairs.filter(([,v])=>v));
}
