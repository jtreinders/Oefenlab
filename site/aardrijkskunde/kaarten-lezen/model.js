// Rekenwerk van Kaarten lezen: hoogte, hoogtelijnen, doorsneden, helling en schaal. Maten in meter.
import { N, HOOGTE } from './hoogte.js';
export const BREED = 3000;
const VAK = BREED / (N - 1);
const klem = (x, a, b) => Math.min(b, Math.max(a, x));

export function hoogte(gebied, x, y) {
  const t = HOOGTE[gebied], u = klem(x / VAK, 0, N - 1.0001), v = klem(y / VAK, 0, N - 1.0001);
  const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, h = (r, k) => t[r * N + k] / 10;
  return h(j, i) * (1 - a) * (1 - b) + h(j, i + 1) * a * (1 - b) + h(j + 1, i) * (1 - a) * b + h(j + 1, i + 1) * a * b;
}
export const afstand = ([a, b], [c, d]) => Math.hypot(c - a, d - b);
export function doorsnede(gebied, A, B, n = 121) {
  const L = afstand(A, B);
  return Array.from({ length: n }, (_, k) => {
    const s = k / (n - 1);
    return { d: s * L, h: hoogte(gebied, A[0] + s * (B[0] - A[0]), A[1] + s * (B[1] - A[1])) };
  });
}
// Hoogtelijnen met 'marching squares': losse lijnstukjes per hoogte.
export function hoogtelijnen(gebied, stap) {
  const t = HOOGTE[gebied], uit = new Map();
  for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) {
    const hoek = [[i, j, t[j * N + i]], [i + 1, j, t[j * N + i + 1]], [i + 1, j + 1, t[(j + 1) * N + i + 1]], [i, j + 1, t[(j + 1) * N + i]]].map(([x, y, h]) => [x * VAK, y * VAK, h / 10]);
    const hs = hoek.map(p => p[2]);
    for (let L = Math.ceil(Math.min(...hs) / stap) * stap; L <= Math.max(...hs); L += stap) {
      const p = [];
      for (let k = 0; k < 4; k++) {
        const a = hoek[k], b = hoek[(k + 1) % 4];
        if ((a[2] < L) !== (b[2] < L)) { const s = (L - a[2]) / (b[2] - a[2]); p.push([a[0] + s * (b[0] - a[0]), a[1] + s * (b[1] - a[1])]); }
      }
      if (p.length < 2) continue;
      if (!uit.has(L)) uit.set(L, []);
      uit.get(L).push([p[0], p[1]]);
      if (p.length === 4) uit.get(L).push([p[2], p[3]]);
    }
  }
  return uit;
}
// Snijpunten van een lijn met de hoogtelijnen.
export function snijpunten(gebied, A, B, stap) {
  const p = doorsnede(gebied, A, B, 601), uit = [];
  for (let k = 1; k < p.length; k++) {
    const a = p[k - 1], b = p[k], lo = Math.min(a.h, b.h), hi = Math.max(a.h, b.h);
    for (let L = Math.ceil(lo / stap) * stap; L <= hi; L += stap) if (L > lo) uit.push({ d: a.d + (L - a.h) / (b.h - a.h) * (b.d - a.d), h: L });
  }
  return uit;
}
export const kaartNaarKm = (cm, schaal) => cm * schaal / 100000;
