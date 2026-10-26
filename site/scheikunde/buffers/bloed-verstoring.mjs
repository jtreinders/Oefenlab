// Reactiequotiënt meteen ná een plotselinge CO₂-toevoeging, vóór nieuwe evenwichtsinstelling.
// Dit tussenmoment voldoet nog niet aan de evenwichtsvoorwaarde.
import {evenwicht,KZ_SCHIJNBAAR} from './bloed-evenwicht.mjs';
export function verstoring(extraCO2){if(!Number.isFinite(extraCO2)||extraCO2<0||extraCO2>.03)throw RangeError('CO₂ buiten bereik');const start=evenwicht(0);const direct=(start.h*start.b)/(start.co2+extraCO2);const eind=evenwicht(extraCO2);return {beginQ:KZ_SCHIJNBAAR,directQ:direct,eindQ:eind.quotient,directRelatief:direct/KZ_SCHIJNBAAR,pHNaHerstel:eind.pH}}
