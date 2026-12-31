/* Verlichting en Franse Revolutie – getekende mensen en symbolen. Geen DOM. (0, 0) is midden onder; een mens is ongeveer 66 hoog. */
const I = '#16233b', HUID = '#f0c9a4', DONKER = '#8a5a3c', WIT = '#fff', GOUD = '#ffd24d', ROOD = '#b3432f', BLAUW = '#2f6db0', PAARS = '#7d4b94', ZWART = '#2b2f3a', GROEN = '#5c8f4e', BRUIN = '#8a5b33', GRIJS = '#8b95a5';
const p = (d, k = 'none', b = 1.6, r = I) => `<path d="${d}" fill="${k}" stroke="${r}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round"/>`;
const c = (x, y, r, k = WIT, b = 1.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" stroke="${I}" stroke-width="${b}"/>`;
const r = (x, y, b, h, k = WIT, d = 1.6) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${k}" stroke="${I}" stroke-width="${d}"/>`;
const benen = k => p('M-5 -20L-6 0M5 -20L6 0', 'none', 5, k);
const jas = k => p('M-10 -16Q-12 -42 0 -42T10 -16Z', k), jurk = k => p('M-16 0Q-9 -20 -7 -34Q-6 -42 0 -42T7 -34Q9 -20 16 0Z', k);
const armen = (k, l = 'M-9 -37L-15 -21', re = 'M9 -37L15 -21') => p(l + re, 'none', 6.5, I) + p(l + re, 'none', 4, k);
const hoofd = (h = HUID) => c(0, -50, 7.5, h) + `<circle cx="-2.6" cy="-50.5" r="1" fill="${I}"/><circle cx="2.6" cy="-50.5" r="1" fill="${I}"/><path d="M-2.5 -46.6Q0 -45 2.5 -46.6" fill="none" stroke="${I}" stroke-width="1"/>`;
const pruik = (k = '#f3f1ec') => p('M-8 -50Q-13 -44 -9 -40Q-6 -41 -7 -48Q-6 -56 0 -55T7 -48Q6 -41 9 -40Q13 -44 8 -50Q9 -60 0 -60T-8 -50Z', k, 1.4);
const haar = k => p('M-7.5 -49Q-8 -58 0 -58T7.5 -49Q5 -54 0 -54T-7.5 -49Z', k, 1.2);
const bef = p('M-3 -42L0 -33L3 -42Z', WIT, 1.2), steek = p('M-13 -56Q-8 -66 0 -65T13 -56Q0 -60 -13 -56Z', ZWART);
const boek = p('M11 -25L21 -28V-17L11 -14Z', '#e3b697', 1.4) + p('M14 -23.500L18 -24.700', 'none', 1.1);
const D = (naam, s) => ({naam, s});
export const POP = {
  bisschop: D('bisschop', jurk(PAARS) + p('M0 -40V-3', 'none', 4, GOUD) + armen(PAARS) + hoofd() + p('M-7 -55L-6 -66L0 -74L6 -66L7 -55Z', WIT) + p('M0 -72V-57M-4 -64H4', 'none', 1.6, '#c79a1c') + p('M16 0V-56Q16 -66 22 -64T21 -55', 'none', 2.6, '#c79a1c')),
  pastoor: D('dorpspastoor', jurk(ZWART) + p('M0 -31V-20M-4 -27H4', 'none', 1.8, GOUD) + armen(ZWART) + hoofd() + p('M-4 -42H4', 'none', 3, WIT) + haar('#6b4a2f')),
  edelman: D('edelman', benen('#b9c2cf') + jas(BLAUW) + p('M0 -40V-18', 'none', 2, GOUD) + p('M8 -20L20 -8', 'none', 2.6, GRIJS) + armen(BLAUW) + hoofd() + pruik() + bef),
  edelvrouw: D('edelvrouw', p('M-22 0Q-16 -24 -6 -28Q-7 -42 0 -42T6 -28Q16 -24 22 0Z', '#e59aa9') + p('M-9 0Q-6 -20 0 -27Q6 -20 9 0Z', '#fbe7ec', 1.2) + armen('#e59aa9') + hoofd() + p('M-8 -50Q-11 -44 -9 -41Q-6 -44 -7 -50Q-3 -56 3 -56T7 -50Q6 -44 9 -41Q11 -44 8 -50Q11 -72 0 -73T-8 -50Z', '#f3f1ec', 1.4) + c(5, -66, 2.5, ROOD, 1)),
  koopman: D('koopman', benen(ZWART) + jas('#8a4826') + p('M-3 -40V-18H3V-40Z', '#f0dfa8', 1.2) + armen('#8a4826') + hoofd() + steek + p('M15 -21Q8 -10 15 -9T22 -12Q22 -18 15 -21Z', GOUD)),
  ambachtsman: D('ambachtsman', benen(BRUIN) + jas('#b9c7d8') + p('M-6 -34H6L8 -14H-8Z', '#d9b27c', 1.4) + armen('#b9c7d8') + hoofd() + p('M-9 -54Q-8 -66 1 -65T9 -54Q0 -58 -9 -54Z', ROOD) + p('M15 -22V-36M10 -36H20', 'none', 3.4, BRUIN)),
  boer: D('boer', benen(BRUIN) + jas(GROEN) + armen(GROEN) + hoofd() + p('M-14 -55H14Q8 -57 7 -64H-7Q-8 -57 -14 -55Z', '#e7c871') + p('M17 0V-44M12 -56V-46Q12 -44 17 -44T22 -46V-56M17 -44V-57', 'none', 2.4, BRUIN)),
  dagloner: D('dagloner', benen('#6b6257') + jas('#a7a08f') + p('M-8 -24L-3 -28L2 -23Z', '#7d9bb5', 1.1) + armen('#a7a08f') + hoofd() + p('M-9 -53Q-9 -61 0 -61T9 -53Z', '#5b5348')),
  vrouw: D('vrouw uit de stad', jurk('#c26a4a') + p('M-6 -28H6L10 -3H-10Z', '#f4efe6', 1.2) + armen('#c26a4a') + hoofd() + p('M-10 -46Q-11 -62 0 -62T10 -46Q7 -54 0 -54T-10 -46Z', WIT)),
  joods: D('joodse winkelier', benen(ZWART) + jas('#4f6b7c') + armen('#4f6b7c') + hoofd() + haar('#4a3426') + boek),
  slaaf: D('tot slaaf gemaakte man', benen('#a8946c') + jas('#f0e8d6') + armen(DONKER) + hoofd(DONKER) + p('M-8.500 -52Q-8 -61 0 -61T8.500 -52Q0 -55 -8.500 -52Z', '#c2502f')),
  koning: D('koning', p('M-14 -2Q-13 -40 0 -42T14 -2Z', ROOD) + p('M-14 -2Q-10 -8 -5 -3T5 -3T14 -2V2H-14Z', WIT, 1.2) + benen('#f3efe4') + jas(BLAUW) + p('M0 -40V-18', 'none', 2, GOUD) + armen(BLAUW) + hoofd() + pruik() + p('M-8 -57L-9 -68L-4 -63L0 -70L4 -63L9 -68L8 -57Z', GOUD) + p('M16 -4V-34', 'none', 2.6, '#c79a1c') + c(16, -36, 3, GOUD)),
  rechter: D('rechter', jurk(ZWART) + p('M-3 -42L-4 -28H4L3 -42Z', WIT, 1.2) + armen(ZWART) + hoofd() + pruik('#dcd7cb') + p('M15 -21V-34M6 -34H24M6 -34L3 -26H9ZM24 -34L21 -26H27Z', '#f0dfa8', 1.5)),
  parlement: D('gekozen parlement', [[-15, '#8a4826', '#6b4a2f'], [15, GROEN, '#4a3426'], [0, BLAUW, '#2f2a26']].map(([x, k, h], i) => `<g transform="translate(${x} ${i < 2 ? -5 : 0}) scale(${i < 2 ? .9 : 1})">${benen(ZWART) + jas(k) + armen(k) + hoofd() + haar(h)}</g>`).join('')),
  napoleon: D('Napoleon', benen('#c9ced6') + jas('#22406e') + p('M-4 -40L-3 -18H3L4 -40Z', WIT, 1.2) + armen('#22406e', 'M-9 -37L-14 -21', 'M9 -37L13 -29L3 -29') + hoofd() + p('M-19 -54Q-12 -70 0 -69T19 -54Q0 -60 -19 -54Z', ZWART) + c(5, -63, 2.4, ROOD, .8)),
  voltaire: D('Voltaire', benen('#b9ab93') + jas('#7a5a74') + armen('#7a5a74', 'M-9 -37L-15 -21', 'M9 -37L18 -46') + hoofd() + pruik('#d9d3c5') + bef + p('M18 -46L26 -60Q19 -57 18 -46Z', WIT, 1.2)),
  rousseau: D('Rousseau', benen(BRUIN) + jas('#7d8f5a') + armen('#7d8f5a') + hoofd() + pruik('#e9e5da') + p('M15 -21V-34', 'none', 1.8, GROEN) + c(12, -36, 3, '#e59aa9', 1) + c(18, -37, 3, GOUD, 1)),
  montesquieu: D('Montesquieu', jurk('#8c2f2f') + p('M-3 -42L-4 -30H4L3 -42Z', WIT, 1.2) + armen('#8c2f2f') + hoofd() + pruik('#bdb4a2') + boek),
  diderot: D('Diderot', benen(ZWART) + jas('#3f7f8c') + armen('#3f7f8c') + hoofd() + haar('#8b95a5') + p('M9 -8H27V-13H9ZM11 -13H26V-18H11ZM9 -18H25V-23H9Z', '#c4694a', 1.4)),
  emilie: D('Émilie du Châtelet', p('M-19 0Q-14 -22 -6 -28Q-7 -42 0 -42T6 -28Q14 -22 19 0Z', '#2f6db0') + armen('#2f6db0') + hoofd() + p('M-8.500 -47Q-10 -64 0 -64T8.500 -47Q5 -55 0 -55T-8.500 -47Z', '#8a5b33', 1.4) + p('M15 -22L11 -8M15 -22L20 -9M12.500 -13H18.500', 'none', 2, '#c79a1c'))
};
export const pop = (k, x, y, m = 1) => `<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) scale(${m})">${POP[k].s}</g>`;

/* Symbolen voor de tijdlijn; passen in 44 x 34 rond (0, 0). */
export const IC = {
  zaal: p('M-18 12Q0 -14 18 12Z', '#e3b697') + [-10, -3, 4, 11].map(x => c(x, 6, 2.4, HUID, 1)).join('') + p('M-6 -8L0 -16L6 -8Z', GOUD),
  burcht: p('M-18 14V-8H-14V-12H-9V-8H-4V-12H4V-8H9V-12H14V-8H18V14Z', '#cfc8bb') + p('M-4 14V4Q0 -1 4 4V14Z', '#5b5348') + p('M18 -8V-17H8', 'none', 1.6),
  rechten: p('M-14 14V-8Q-7 -17 0 -8Q7 -17 14 -8V14Z', '#fdf6e3') + p('M0 -8V14M-10 -4H-4M-10 1H-4M-10 6H-4M4 -4H10M4 1H10M4 6H10', 'none', 1.3),
  grondwet: r(-11, -15, 22, 29, '#a9c8ea') + p('M-6 -3L-7 -11L-3 -8L0 -12L3 -8L7 -11L6 -3Z', GOUD, 1.2) + p('M-6 3H6M-6 8H6', 'none', 1.3),
  vlag: p('M-14 15V-16', 'none', 2.6, BRUIN) + p('M-14 -15H-4V6H-14Z', BLAUW, 1) + p('M-4 -15H6V6H-4Z', WIT, 1) + p('M6 -15H16V6H6Z', '#c8362b', 1),
  kroonweg: p('M-11 6L-14 -9L-6 -3L0 -13L6 -3L14 -9L11 6Z', GOUD) + p('M-17 12L17 -15', 'none', 3.4, ROOD),
  schaduw: p('M-10 15V-16H10V15M-14 15H14', 'none', 2.6, BRUIN) + p('M-8 -12H8V-7L-8 -2Z', '#b9c0cb') + p('M-9 7H9', 'none', 3, BRUIN),
  hoed: p('M-19 6Q-12 -13 0 -12T19 6Q0 -1 -19 6Z', ZWART) + c(5, -4, 3, ROOD, .8),
  kroon: p('M-13 10L-16 -9L-7 -2L0 -14L7 -2L16 -9L13 10Z', GOUD) + p('M-13 6H13', 'none', 1.4),
  kanon: p('M-14 0L15 -9L16 -2L-12 9Z', '#5b616c') + c(-3, 8, 7, '#e9dcc4') + p('M-10 8H4M-3 1V15', 'none', 1.2)
};
