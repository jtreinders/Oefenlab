import { defaults, plant } from './model.js';
import { settings } from './lessen.js';
import { startMeetonderzoek } from '../oefenen/meetonderzoek.js';

// Gecontroleerde meetreeksen: per proef verandert precies één invoer.
const proeven = {
  druk: ['bourdon', 'Hoe verandert de persdruk als de pomp sneller draait?', 'Toerental (omw/min)',
    [600, 900, 1200, 1500, 1800], 'Persdruk (kPa)', 'Dezelfde pomp, 72% klepopening, 1,16 m vloeistof en dezelfde dichtheid.', 'speed'],
  temperatuur: ['pt', 'Hoe verandert de weerstand van een Pt100 bij verwarmen?', 'Temperatuur (°C)',
    [20, 35, 50, 65, 80], 'Weerstand (Ω)', 'Dezelfde Pt100, vierdradig aangesloten. Wacht bij iedere proef tot sensor en vloeistof even warm zijn.', 'temp', 'raw'],
  debiet: ['venturi', 'Wat gebeurt er met het drukverschil over de venturi als de retourklep verder opengaat?', 'Klepopening (%)',
    [30, 45, 60, 75, 90], 'Drukverschil (kPa)', 'Dezelfde venturi, 1440 omw/min, dezelfde vloeistof en hetzelfde tankpeil.', 'valve', 'raw'],
  niveau: ['hydro', 'Hoe verandert de druk op de bodem van de tank als het vloeistofpeil stijgt?', 'Vloeistofpeil (m)',
    [0.2, 0.6, 1, 1.4, 1.8], 'Bodemdruk (kPa)', 'De tank is open en de vloeistof en temperatuur blijven gelijk.', 'level', 'raw'],
  kracht: ['bridge', 'Hoe verandert de brugspanning als je meer massa aan de meetbalk hangt?', 'Massa (kg)',
    [0, 5, 10, 15, 20], 'Brugspanning (mV)', 'Dezelfde meetbalk en rekstroken, met 5 V voedingsspanning.', 'load', 'raw'],
  positie: ['pot', 'Hoe verandert de sensorspanning als je de loper verschuift?', 'Positie (mm)',
    [0, 20, 40, 60, 80], 'Spanning (V)', 'Dezelfde potentiometer en voedingsspanning.', 'position', 'raw'],
  signaal: ['ma', 'Hoe verandert de lusstroom als het vloeistofpeil stijgt?', 'Vloeistofpeil (m)',
    [0, 0.5, 1, 1.5, 2], 'Lusstroom (mA)', 'Dezelfde zender en een vast meetbereik van 0 tot 2 m. De stroomlus is gesloten.', 'level'],
  analyse: ['spectro', 'Hoe verandert de absorbantie als je de concentratie verhoogt?', 'Concentratie (mmol/L)',
    [1, 2, 3, 4, 5], 'Absorbantie', 'Dezelfde stof, golflengte en cuvet met een lichtweg van 1 cm.', 'concentration']
};

export function onderzoek(root, module, state, { meet, teken, bewaar }) {
  const proef = proeven[module.id];
  if (!proef) return;
  const [sensor, vraag, xLabel, punten, yLabel, omstandigheden, invoer, soort] = proef;
  const instrument = document.createElement('canvas');
  instrument.width = 640;
  instrument.height = 388;
  instrument.setAttribute('role', 'img');
  const naam = module.sensors.find(s => s.id === sensor).name;
  startMeetonderzoek(root, {vraag, xLabel, punten, yLabel, constant: omstandigheden + ' De meting is zonder ruis of storing.'}, state, {
    model: instrument, bewaar,
    meet(x, gemeten) {
      const p = plant({ ...defaults, ...(invoer in defaults ? { [invoer]: x } : {}) });
      const k = { ...settings, ...(invoer in settings ? { [invoer]: x } : {}) };
      const ideal = meet(sensor, p, k);
      instrument.setAttribute('aria-label', naam + ' bij ' + x.toLocaleString('nl-NL') + ' ' + xLabel.toLowerCase());
      teken(instrument, { id: module.id, sensor, p, k, view: 'cut', time: 0, reading: gemeten ? ideal : null, connected: true });
      return soort === 'raw' ? ideal.raw[0] : ideal.value;
    }
  });
}
