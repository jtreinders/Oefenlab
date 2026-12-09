export const plaatsnamen = ['eenheden', 'tientallen', 'honderdtallen', 'duizendtallen', 'tienduizendtallen', 'honderdduizendtallen', 'miljoenen'];
export const vanRechts = getal => [...String(getal)].reverse().map(Number);

// Wissel één hogere plaatswaarde in. De aanroeper weet dat lenen nodig én mogelijk is.
export function leenKolom(cijfers, doel) {
  let bron = doel + 1;
  while (cijfers[bron] === 0) bron++;
  cijfers[bron]--;
  for (let kolom = bron - 1; kolom > doel; kolom--) cijfers[kolom] = 9;
  cijfers[doel] += 10;
  return bron;
}
