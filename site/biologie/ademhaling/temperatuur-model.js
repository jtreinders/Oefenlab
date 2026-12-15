export const streef = 37;
const warmtecapaciteit = 245000; // J/K, pedagogische benadering voor één volwassene.
const begrens = waarde => Math.max(0, Math.min(1, waarde));

// Isolatie door onderhuids vet en kleding (warmteweerstand, relatieve eenheden).
// Gemiddeld vet en zomerkleding samen geven factor 1: dan rekent het model zoals voorheen.
export const vetlaag = { dun: 0.1, gemiddeld: 0.2, dik: 0.4 };
export const kledij = { geen: 0, zomer: 0.2, winter: 1 };
export function isolatieFactor(vet = 'gemiddeld', kleding = 'zomer') {
  return 1.4 / (1 + (vetlaag[vet] ?? 0.2) + (kledij[kleding] ?? 0.2));
}

export function warmtebalans(kern, { omgeving, inspanning, vocht, vet, kleding }) {
  const warm = begrens((kern - streef) / 0.85);
  const koud = begrens((streef - kern) / 0.85);
  const huid = 6 + 14 * warm - 3.5 * koud;
  const rillen = 230 * koud;
  const productie = 95 + inspanning + rillen; // Inspanningsbijdrage is al warmte, W.
  const droog = huid * (kern - omgeving) * isolatieFactor(vet, kleding);
  const zweet = 680 * warm; // potentiële koeling bij volledige verdamping, W
  const verdamping = (15 + zweet) * (1 - 0.86 * vocht / 100);
  return { warm, koud, huid, rillen, productie, droog, zweet, verdamping,
    opslag: productie - droog - verdamping };
}

export function temperatuurStap(kern, omgeving, seconden = 60) {
  return kern + warmtebalans(kern, omgeving).opslag * seconden / warmtecapaciteit;
}
