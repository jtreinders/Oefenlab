// node bronnen/taallab/controleer-zinnen.mjs
// Controle van de zinnen: elk item heeft een geldig antwoord, een bestaande regel en precies één gat of doel.

let fout = 0; const zeg = t => { console.log('FOUT', t); fout++; };
for (const id of ['to-be', 'present-simple-s', 'a-an']) {
  const L = (await import(`../../site/engels/grammatica/${id}.js`)).default;
  for (const s of L.stappen) {
    if (s.zinnen.length !== 30) zeg(`${id}/${s.id}: ${s.zinnen.length} zinnen`);
    if (new Set(s.zinnen).size !== s.zinnen.length) zeg(`${id}/${s.id}: dubbele zin`);
    for (const z of s.zinnen) {
      const [zin, a, r, o] = z.split('|');
      if (!L.regels[r]) zeg(`${id}/${s.id}: regel '${r}' in: ${z}`);
      if (s.vorm === 'klik') { if ((zin.match(/\[/g) || []).length < 1 || a) zeg(`${id}: klik ${z}`); }
      else { if ((zin.match(/___/g) || []).length !== 1 || !a) zeg(`${id}: gat ${z}`); const op = o ? o.split(',') : s.opties; if (s.vorm === 'kies' && (!op || !op.includes(a))) zeg(`${id}: optie ${z}`); }
      if (id === 'to-be' && s.vorm !== 'klik') { const verw = { i: 'am', ev: 'is', mv: 'are' }[r]; if (a !== verw) zeg(`to-be regel/antwoord: ${z}`); }
      if (id === 'to-be' && s.vorm === 'klik') { const w = zin.match(/\[(.+?)\]/)[1].toLowerCase(); if (w !== { i: 'am', ev: 'is', mv: 'are' }[r]) zeg(`to-be klik: ${z}`); }
      if (id === 'a-an' && s.vorm !== 'klik') { if ((r.endsWith('an') ? 'an' : 'a') !== a) zeg(`a-an: ${z}`); const na = zin.split('___ ')[1][0].toLowerCase(); const kl = 'aeiou'.includes(na); if (!r.startsWith('klank') && kl !== (a === 'an')) zeg(`a-an klank: ${z}`); }
      if (id === 'a-an' && s.vorm === 'klik') { const m = zin.match(/\b(an?) \[(.)/); if (!m) zeg(`a-an klik: ${z}`); else { if ((r.endsWith('an') ? 'an' : 'a') !== m[1]) zeg(`a-an klik regel: ${z}`); if (!r.startsWith('klank') && 'aeiou'.includes(m[2].toLowerCase()) !== (m[1] === 'an')) zeg(`a-an klik klank: ${z}`); } }
      if (id === 'present-simple-s' && s.vorm !== 'klik') { const g = r === 'geen'; if (g === /(s)$/.test(a) && !['miss'].includes(a)) zeg(`ps: ${z}`); if (r === 'es' && !a.endsWith('es')) zeg(`ps es: ${z}`); if (r === 'ies' && !a.endsWith('ies')) zeg(`ps ies: ${z}`); }
    }
  }
}
console.log(fout ? `${fout} fouten` : 'Zinnen in orde (270)');
