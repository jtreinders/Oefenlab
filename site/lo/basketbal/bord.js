// Borden voor Basketbal: de gedeelde bordhulp. Bij basketbal is een passlijn vrij als er geen tegenstander binnen 1 meter staat.
import {bordVoor as basis, maakExtraVoor} from '../sportbord.js';

export const SPELER_MARGE = .5; // wie inbrengt, staat net buiten het veld
export const bordVoor = bord => basis('basketbal', bord, 1.5, SPELER_MARGE);
export const extraVoor = maakExtraVoor({grens: 1});
