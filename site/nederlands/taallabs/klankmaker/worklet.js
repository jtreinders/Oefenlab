// Draait de klankmotor in een aparte audiodraad (AudioWorklet), zodat het geluid niet hapert als de pagina druk is.
// De pagina stuurt de stand van tong, lippen en neus en de toonhoogte via port.postMessage.
import { Synthesizer } from './motor/Synthesizer.js';
import { zetMotor } from './stand.js';

class Klankmaker extends AudioWorkletProcessor {
  constructor() {
    super();
    this.synth = new Synthesizer(sampleRate);
    this.synth.glottis.vibratoAmount = 0.005;
    this.synth.reset();
    this.port.onmessage = ({ data }) => {
      zetMotor(this.synth, data.motor);
      this.synth.glottis.targetFrequency = data.toon;
    };
  }
  process(_, uitgangen) {
    const kanalen = uitgangen[0];
    this.synth.synthesize(kanalen[0]);
    for (let k = 1; k < kanalen.length; k++) kanalen[k].set(kanalen[0]);
    return true;
  }
}
registerProcessor('klankmaker', Klankmaker);
