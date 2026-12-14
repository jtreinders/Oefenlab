// Borden voor Hockey: de gedeelde bordhulp. Een passlijn is vrij als er geen tegenstander binnen 2 meter staat.
import {bordVoor as basis, maakExtraVoor} from '../sportbord.js';

export const SPELER_MARGE = 1; // bij de strafcorner staan spelers achter de achterlijn
export const bordVoor = bord => basis('hockey', bord, 3, SPELER_MARGE);
export const extraVoor = maakExtraVoor({grens: 2});
