// Stroom in wattuur (Wh). Bronnen en berekening staan in het docentblok van index.html.
export const DOE = {
  appje: { naam: 'Een appje', wat: 'één appje', wh: .002, deel: [.0015, .0004, .0001], hv: 'telefoonscherm 5 seconden aan', weg: 1 },
  ai: { naam: 'Vraag aan AI', wat: 'vragen aan AI', wh: .3, deel: [.008, .002, .29], hv: 'Google noemt 0,24 Wh, OpenAI 0,34 Wh', weg: 1.2 },
  plaatje: { naam: 'AI-plaatje', wat: 'AI-plaatjes', wh: 1.7, deel: [.01, .01, 1.68], hv: 'schatting van het IEA', weg: 1.5 },
  video: { naam: 'Uur filmpjes', wat: 'uren filmpjes kijken', wh: 37, deel: [1, 32, 4], hv: 'telefoon op wifi, gewone kwaliteit', weg: 2 },
  aivideo: { naam: 'AI-filmpje van 6 s', wat: 'AI-filmpjes', wh: 115, deel: [.05, .05, 114.9], hv: 'schatting van het IEA; metingen lopen uiteen van 30 tot 1000 Wh', weg: 2.2 }
};
export const DID = Object.keys(DOE);
export const VAT = { ketel: { naam: 'een liter water koken', wh: 110, kort: 'waterkoker' }, tel: { naam: 'je telefoon helemaal opladen', wh: 18, kort: 'telefoon' }, was: { naam: 'één was op 40 graden', wh: 550, kort: 'wasmachine' } };
export const RONDES = [['ai', 'tel'], ['ai', 'ketel'], ['plaatje', 'tel'], ['aivideo', 'was'], ['video', 'ketel'], ['appje', 'tel'], ['plaatje', 'was']];
export const passen = ([d, v]) => VAT[v].wh / DOE[d].wh;
export const NL = 18e6, MOLEN = 164e6; // Wh per dag: windmolen op zee van 15 MW, 60 GWh per jaar
export const molens = (d, n) => NL * n * DOE[d].wh / MOLEN;
export function punten(gok, echt) { const f = Math.abs(Math.log10(gok / echt)); return f < .1 ? 3 : f < .3 ? 2 : f < .7 ? 1 : 0; }
