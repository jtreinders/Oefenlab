// Pakt een blok uit: verschilgetallen en byte-lagen terug naar gewone getallenreeksen. Zie pak.py.
export function uitpak(raw) {
  const hl = new DataView(raw).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, hl))), off = (4 + hl + 3) & ~3; if (H.p !== 2) return { H, raw, off };
  const bron = new Uint8Array(raw, off), delen = []; let pos = 0;
  const lees = ([o, n, st = 0, m = 0, s = 1], b, teken) => { // b = bytes per getal
    const T = b === 1 ? Uint8Array : b === 2 ? (teken ? Int16Array : Uint16Array) : Uint32Array; if (!m) return new T(raw, off + o, n);
    const a = new T(n), U = b === 2 ? 65535 : 4294967295, w = new Float64Array(n); if (m === 2) { const r = n / s; for (let c = 0; c < s; c++) for (let l = 0; l < b; l++) { const f = 256 ** l, p = o + (c * b + l) * r; for (let i = 0; i < r; i++) w[i * s + c] += bron[p + i] * f; } } else for (let l = 0; l < b; l++) { const f = 256 ** l, p = o + l * n; for (let i = 0; i < n; i++) w[i] += bron[p + i] * f; }
    if (m === 3) { let h = 0; for (let i = 0; i < n; i++) { const v = h - w[i]; a[i] = v; if (v === h) h++; } return a; }
    for (let i = 0; i < n; i++) { const z = w[i], d = z % 2 ? -(z + 1) / 2 : z / 2; a[i] = (d + (i >= st ? a[i - st] : 0)) & U; } return a; };
  const zet = a => { const n = a.byteLength, r = [pos, a.length]; delen.push([pos, a]); pos += (n + 3) & ~3; return r; }, vlak = v => { const u = [zet(lees(v[0], 2, 1)), zet(lees(v[1], v[2] ? 4 : 2)), v[2]]; if (v[3]) u.push(zet(lees(v[3], 2, 1))); return u; }, soep = v => { const P = lees(v[0], 2, 1), I = lees(v[1], v[2] ? 4 : 2), a = new Int16Array(I.length * 3); for (let i = 0; i < I.length; i++) { const k = I[i] * 3; a[3 * i] = P[k]; a[3 * i + 1] = P[k + 1]; a[3 * i + 2] = P[k + 2]; } return zet(a); };
  for (const s of H.subs) for (const k in s) { const v = s[k]; if (k === 'c' || k === 'dun' || v === null) continue; if (k === 'v' || k === 'dk') for (const n in v) v[n] = vlak(v[n]); else if (k === 'wat') s[k] = vlak(v); else if (k === 'gr' || k === 'pla') s[k] = [zet(lees(v[0], 2, 1)), zet(lees(v[1], 2))]; else if (k === 'dak') s[k] = [soep(v)]; else if (k === 'gevel' || k === 'muur') s[k] = [soep(v), zet(lees(v[3], 2, 1)), zet(lees(v[4], 1))]; else s[k] = zet(lees(v, 2, 1)); }
  const uit = new Uint8Array(pos); for (const [p, a] of delen) uit.set(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), p); return { H, raw: uit.buffer, off: 0 };
}
