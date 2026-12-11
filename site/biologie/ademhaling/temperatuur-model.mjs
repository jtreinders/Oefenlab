export const streef = 37;
const warmtecapaciteit = 245000; // J/K, pedagogische benadering voor één volwassene.
const begrens = waarde => Math.max(0, Math.min(1, waarde));

export function warmtebalans(kern, { omgeving, inspanning, vocht }) {
  const warm = begrens((kern - streef) / 0.85);
  const koud = begrens((streef - kern) / 0.85);
  const huid = 6 + 14 * warm - 3.5 * koud;
  const rillen = 230 * koud;
  const productie = 95 + inspanning + rillen; // Inspanningsbijdrage is al warmte, W.
  const droog = huid * (kern - omgeving);
  const zweet = 680 * warm; // potentiële koeling bij volledige verdamping, W
  const verdamping = (15 + zweet) * (1 - 0.86 * vocht / 100);
  return { warm, koud, huid, rillen, productie, droog, zweet, verdamping,
    opslag: productie - droog - verdamping };
}

export function temperatuurStap(kern, omgeving, seconden = 60) {
  return kern + warmtebalans(kern, omgeving).opslag * seconden / warmtecapaciteit;
}
