const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:820}});
const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));
await p.goto('file:///home/claude/lab/practicum.html'); await p.waitForTimeout(600);
await p.evaluate(()=>{
  window.mk = (parts, nets) => { // bouw een schakeling zoals een leerling (realistische weergave)
    const map={}, comps=[];
    for (const [id,type,x,y,q,props] of parts){ const e=new TYPEMAP[type](x,y); if(q) e.ang=q*Math.PI/2; Object.assign(e, PRESETS[type]||{}, props||{}); map[id]=e; comps.push(e); }
    const ns = nets.map(n=>n.map(r=>{const [id,i]=r.split('.'); return {e:map[id], i:+i};}));
    const old=VIEW.mode; VIEW.mode='real'; const wires=routeAll(comps, ns); VIEW.mode=old;
    Circuit.elements=[...comps,...wires]; return map; };
  window.check = () => new Promise(res=>{ controleer(); setTimeout(()=>res(document.querySelector('#tFb').innerText.replace(/\s+/g,' ').slice(0,260)), 400); });
  window.fill = (map, lamps, fields) => { for (let k=0;k<200;k++){ solveCircuit(1/30); for(const e of Circuit.elements) e.update(1/30);} 
     lamps.forEach(([role,id])=>{ const e=map[id]; const I=Math.abs(e.I), U=Math.abs(e.U); const v={I,U,P:I*U,R:U/I};
       fields.forEach(f=>{ document.querySelector(`#m_${f}_${role}`).value = String(+v[f].toPrecision(3)).replace('.',','); }); }); };
});
const out={};
async function lvl(id, fn){ await p.evaluate(id=>openLevel(id), id); await p.waitForTimeout(200); out[id]=await p.evaluate(fn); }
// bouwen-levels: goede oplossing = doelschakeling, foute = een verbinding anders
for (const id of ['b1','b2','b3','b4','ba1','ba2','ba3','ba4']) {
  out[id]=await p.evaluate(async id=>{ openLevel(id); const lv=LEVELS.find(l=>l.id===id); Circuit.elements=buildTarget(lv.schema,'real'); const goed=await check();
    const s=JSON.parse(JSON.stringify(lv.schema)); s.nets[0].push(s.nets[1].shift()); s.nets=s.nets.filter(n=>n.length); Circuit.elements=buildTarget(s,'real'); const fout=await check(); return {goed, fout}; }, id);
}
await lvl('ba5', async()=>{ const m=mk([['B','batterij',0,-150],['S','schakelaar',-150,0],['L1','lamp',100,0],['L2','lamp',100,150]],[['B.1','S.0'],['S.1','L1.1','L2.1'],['L1.0','L2.0','B.0']]); const g=await check();
  mk([['B','batterij',0,-150],['S','schakelaar',-150,0],['L1','lamp',100,0],['L2','lamp',100,150]],[['B.1','S.0','L2.1'],['S.1','L1.1'],['L1.0','L2.0','B.0']]); return {goed:g, fout:await check()}; });
await p.evaluate(()=>{ window.G2=[['B','batterij',0,-200],['SA','schakelaar',-200,-60],['SB','schakelaar',0,40],['L1','lamp',200,40],['L2','lamp',200,180],['L3','lamp',-200,120]]; });
await p.evaluate(()=>{ window.G2n=[['B.1','SA.0'],['SA.1','L3.1','SB.0'],['SB.1','L1.1','L2.1'],['L1.0','L2.0','L3.0','B.0']]; });
await lvl('g1', async()=>{ const m=mk([['B','batterij',0,-200],['SA','schakelaar',-200,-60],['SB','schakelaar',200,-60],['L1','lamp',-260,100],['L2','lamp',-120,100],['L3','lamp',200,100]],
   [['B.1','SA.0','SB.0'],['SA.1','L1.1','L2.1'],['SB.1','L3.1'],['L1.0','L2.0','L3.0','B.0']]); const g=await check(); mk(G2,G2n); return {goed:g, fout_g2design:await check()}; });
await lvl('g2', async()=>{ mk(G2,G2n); return {goed:await check()}; });
// e1 (mistlamp): voor- en achterlamp achter A, de mistlamp achter A én B. Andersom dan g2.
await p.evaluate(()=>{ window.E1=[['B','batterij',0,-200],['SA','schakelaar',-200,-60],['SB','schakelaar',0,40],['L1','lamp',-260,120],['L2','lamp',-120,120],['L3','lamp',200,40]]; });
await p.evaluate(()=>{ window.E1n=[['B.1','SA.0'],['SA.1','L1.1','L2.1','SB.0'],['SB.1','L3.1'],['L1.0','L2.0','L3.0','B.0']]; });
await lvl('e1', async()=>{ mk(E1,E1n); const g=await check(); mk(G2,G2n); return {goed:g, fout_g2:await check()}; });
await lvl('g3', async()=>{ const m=mk([['B','batterij',0,120],['L','lamp',0,-100],['A','dstroom',220,0],['V','dspanning',0,-260]],[['B.1','A.1'],['A.0','L.1','V.1'],['B.0','L.0','V.0']]);
   const leeg=await check(); fill(m,[['1','L']],['I','U']); const g=await check(); document.querySelector('#m_U_1').value='1,0'; return {leeg, goed:g, fout:await check()}; });
await p.evaluate(()=>{ window.G4=[['B','batterij',0,-200],['S','schakelaar',-200,-60],['L1','lamp',-200,120],['L2','lamp',200,40],['A','dstroom',0,250],['V','dspanning',0,330]]; });
await lvl('g4', async()=>{ const m=mk(G4,[['B.1','S.0','L2.1'],['S.1','L1.1'],['L1.0','A.0'],['A.1','L2.0','B.0'],['V.0','B.0'],['V.1','B.1']]); m.S.closed=true; fill(m,[['1','L1'],['2','L2']],['I','U']); const g=await check();
   m.S.closed=false; const open=await check(); return {goed:g, schakelaarOpen:open}; });
await p.evaluate(()=>{ window.G5=[...G2,['A','dstroom',0,320],['V','dspanning',0,420]]; });
await p.evaluate(()=>{ window.G5n=[['B.1','SA.0'],['SA.1','L3.1','SB.0'],['SB.1','L1.1','L2.1'],['L1.0','L2.0','L3.0','A.0'],['A.1','B.0','V.0'],['V.1','B.1']]; });
await lvl('g5', async()=>{ const m=mk(G5,G5n); m.SA.closed=m.SB.closed=true; fill(m,[['1','L1'],['2','L2'],['3','L3']],['I','U']); return {goed:await check()}; });
await lvl('e2', async()=>{ const m=mk(G5,G5n); m.SA.closed=m.SB.closed=true; fill(m,[['1','L1'],['2','L2'],['3','L3']],['I','U','P','R']); const g=await check(); document.querySelector('#m_P_2').value='9'; return {goed:g, fout:await check()}; });
await lvl('e3', async()=>{ const m=mk([['B','batterij',0,-150],['R','weerstand',0,60],['A','dstroom',-200,0],['V','dspanning',200,60]],[['B.1','A.0'],['A.1','R.0','V.0'],['R.1','B.0','V.1']]);
   for (let k=0;k<30;k++){solveCircuit(1/30);} const Rm=Math.abs(m.V.U/m.A.I); document.querySelector('#m_R_x').value=String(Rm.toFixed(1)).replace('.',','); const g=await check(); document.querySelector('#m_R_x').value='1000'; return {Rm, geheim:PROG.geheim.e3, goed:g, fout:await check()}; });
await lvl('m2', async()=>{ mk([['P','voeding',0,-160],['LDR','ldr',-220,40],['RL','relais',40,60],['L','lamp',300,60]],[['P.1','LDR.0','RL.4'],['LDR.1','RL.0'],['RL.3','L.1'],['L.0','RL.1','P.0']]); return {goed:await check()}; });
await lvl('m3', async()=>{ mk([['B','batterij',0,-200],['R','weerstand',-250,-40,0,{R:10000}],['LDR','ldr',-250,120],['T','transistor',60,40],['L','lamp',260,-60]],[['B.1','R.0','L.1'],['R.1','LDR.0','T.0'],['L.0','T.1'],['T.2','LDR.1','B.0']]); return {goed:await check()}; });
await lvl('x1', async()=>{ mk([['B','batterij',-300,-220],['K','drukknop',-300,-40],['D','schakelaar',-300,140],['R1','relais',0,-40],['R2','relais',0,180],['L','lamp',300,-40]],
   [['B.1','K.0','D.0','R2.4'],['D.1','R2.0'],['R2.1','B.0','R1.1','L.0'],['R2.2','R1.4'],['K.1','R1.0','L.1','R1.2']]); const g=await check();
   mk([['B','batterij',-300,-220],['K','drukknop',-300,-40],['D','schakelaar',-300,140],['R1','relais',0,-40],['R2','relais',0,180],['L','lamp',300,-40]],[['B.1','K.0'],['K.1','L.1'],['L.0','B.0'],['D.0','R1.0'],['D.1','R2.0']]); return {goed:g, fout:await check()}; });
await lvl('m1', async()=>({ eerste: await check() }));
for (const [k,v] of Object.entries(out)) console.log(k, JSON.stringify(v));
console.log(errs.join('\n')); await b.close();})();
