// Borden voor Korfbal: de gedeelde bordhulp. Een passlijn is vrij als er geen tegenstander binnen 1 meter staat.
import {bordVoor as basis, maakExtraVoor} from '../sportbord.js';

export const SPELER_MARGE = 0;
export const bordVoor = bord => basis('korfbal', bord, 2, SPELER_MARGE);
export const extraVoor = maakExtraVoor({grens: 1});
