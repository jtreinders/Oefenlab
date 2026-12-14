// Borden voor Handbal: de gedeelde bordhulp. Een passlijn is vrij als er geen tegenstander binnen 1,5 meter staat.
import {bordVoor as basis, maakExtraVoor} from '../sportbord.js';

export const SPELER_MARGE = .5; // wie inwerpt, staat op de zijlijn
export const bordVoor = bord => basis('handbal', bord, 2, SPELER_MARGE);
export const extraVoor = maakExtraVoor({grens: 1.5});
