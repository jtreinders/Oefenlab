#!/usr/bin/env node
/** Valideer runtime-rijlijnen én kruispuntbochten tegen de gekozen kaartblokken.
 * Gebruik de echte, lokaal gekopieerde `verkeer.js` en bijbehorende `zeil.js`.
 * Optioneel ook de pakketheaders controleren. Geen netwerk, nooit publiceren.
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';

export function controleerDekking(D, Net) {
  const n = new Net(D), B = new Set(D.blok), [x0, y0] = D.x0 || [-2000, -2000];
  const result = { wegen: n.wegen.length, blokken: B.size, rijlijnpunten: 0, bochtpunten: 0, rijlijnBuiten: 0, bochtBuiten: 0, wegenBuiten: [], bochtenBuiten: [] };
  const kaartblok = ([x, y]) => `${Math.floor((x - x0) / 500)}_${Math.floor((y - y0) / 500)}`;
  const geldig = p => Number.isFinite(p[0]) && Number.isFinite(p[1]);
  function buiten(pts) {
    const o = pts.filter(p => !geldig(p) || !B.has(kaartblok(p)));
    if (!o.length) return null;
    return { aantal: o.length, blokken: [...new Set(o.map(kaartblok))].sort(), eersteRD: [o[0][0] + D.o[0], o[0][1] + D.o[1]], laatsteRD: [o.at(-1)[0] + D.o[0], o.at(-1)[1] + D.o[1]] };
  }
  for (const w of n.wegen) {
    for (const soort of ['auto', 'fiets']) for (const ri of [0, 1]) if (n.mag(w, ri, soort)) {
      const pts = n.lijn(w.i, ri, soort), probleem = buiten(pts);
      result.rijlijnpunten += pts.length;
      if (probleem) { result.rijlijnBuiten += probleem.aantal; result.wegenBuiten.push({ id: w.i, straat: w.n, soort, ri, ...probleem }); }
    }
    n.rij?.clear();
  }
  for (const k of n.knopen) {
    for (let i = 0; i < k.ar.length; i++) for (const soort of ['auto', 'fiets']) {
      const a = k.ar[i]; if (!n.mag(n.wegen[a.e], n.in(a), soort)) continue;
      for (const j of n.keuzes(k, i, soort)) {
        const pts = n.vb(k, i, j, soort).pts, probleem = buiten(pts);
        result.bochtpunten += pts.length;
        if (probleem) { result.bochtBuiten += probleem.aantal; result.bochtenBuiten.push({ knoop: k.id, van: a.e, naar: k.ar[j].e, soort, ...probleem }); }
      }
    }
    n.rij?.clear(); n.vbs?.clear();
  }
  return result;
}

/** Bestaande pakketheaders verifiëren; ongeregistreerde extra blokken zijn waarschuwingen. */
export function controleerPakketten(D, directory) {
  const F = new Set(D.blok), groepen = new Map(), fouten = [], extra = [];
  for (const k of F) {
    if (!/^-?\d+_-?\d+$/.test(k)) { fouten.push(`ongeldige blok-id ${k}`); continue; }
    const [i, j] = k.split('_').map(Number), p = `${i >> 1}_${j >> 1}.bin`;
    if (!groepen.has(p)) groepen.set(p, new Set()); groepen.get(p).add(k);
  }
  for (const [file, verwacht] of groepen) {
    let fd;
    try {
      const p = path.join(directory, file); fd = fs.openSync(p, 'r'); const size = fs.fstatSync(fd).size;
      const h = Buffer.alloc(52); if (fs.readSync(fd, h, 0, 4, 0) !== 4) throw Error('te korte header');
      const n = h.readUInt32LE(0); if (n < 1 || n > 4 || 4 + 12 * n > size) throw Error('ongeldig aantal leden');
      if (fs.readSync(fd, h, 4, 12 * n, 4) !== 12 * n) throw Error('onvolledige lidheaders');
      const gezien = new Set(), ranges = [];
      for (let a = 0; a < n; a++) {
        const off = 4 + a * 12, i = h.readInt16LE(off), j = h.readInt16LE(off + 2), v = h.readUInt32LE(off + 4), l = h.readUInt32LE(off + 8), k = `${i}_${j}`;
        if (gezien.has(k) || `${i >> 1}_${j >> 1}.bin` !== file || v < 4 + 12 * n || l < 8 || v + l > size) throw Error(`ongeldig bloklid ${k}`);
        gezien.add(k); ranges.push([v, v + l]);
        // Lidheader bevat gzip- en foto-lengte. Verifieer exacte lengte vóór verdere decode door de echte browser.
        const m = Buffer.alloc(8); if (fs.readSync(fd, m, 0, 8, v) !== 8 || m.readUInt32LE(0) + m.readUInt32LE(4) + 8 !== l) throw Error(`ongeldige lidlengte ${k}`);
      }
      ranges.sort((a, b) => a[0] - b[0]); if (ranges.some((r, i) => i && r[0] < ranges[i - 1][1])) throw Error('overlappende leden');
      for (const k of verwacht) if (!gezien.has(k)) fouten.push(`${file}: blok ${k} ontbreekt`);
      for (const k of gezien) if (!verwacht.has(k)) extra.push(`${file}: extra blok ${k}`);
    } catch (e) { fouten.push(`${file}: ${e.message}`); } finally { if (fd !== undefined) fs.closeSync(fd); }
  }
  return { pakketten: groepen.size, fouten, extra };
}

async function main() {
  const [netFile, runtime, ...opts] = process.argv.slice(2);
  if (!netFile || !runtime || opts.length % 2 || opts.some((v, i) => i % 2 === 0 && !['--rapport', '--pakketten'].includes(v))) throw Error('Gebruik: node controleer-netdekking.mjs net.bin verkeer.js [--rapport controle.json] [--pakketten map/kaart]');
  const O = Object.fromEntries(Array.from({ length: opts.length / 2 }, (_, i) => opts.slice(i * 2, i * 2 + 2)));
  const D = JSON.parse(zlib.gunzipSync(fs.readFileSync(netFile)));
  if (!Array.isArray(D.blok) || !Array.isArray(D.o)) throw Error('geen geldig landnet');
  const { Net } = await import(pathToFileURL(path.resolve(runtime)).href);
  const result = controleerDekking(D, Net);
  if (O['--pakketten']) result.pakketcontrole = controleerPakketten(D, O['--pakketten']);
  if (O['--rapport']) fs.writeFileSync(O['--rapport'], JSON.stringify(result, null, 2) + '\n', { flag: 'wx' });
  console.log(JSON.stringify({ wegen: result.wegen, blokken: result.blokken, rijlijnpunten: result.rijlijnpunten, rijlijnBuiten: result.rijlijnBuiten, bochtpunten: result.bochtpunten, bochtBuiten: result.bochtBuiten, pakketfouten: result.pakketcontrole?.fouten.length ?? null }));
  if (result.rijlijnBuiten || result.bochtBuiten || result.pakketcontrole?.fouten.length) process.exitCode = 1;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(e => { console.error(e); process.exitCode = 2; });
