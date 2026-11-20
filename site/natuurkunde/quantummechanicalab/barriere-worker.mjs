import { barrierePakket } from './barriere.mjs';

self.onmessage = ({ data }) => {
  const pakket = barrierePakket(data);
  const { eindtijd, kaders, v, x0 } = pakket;
  self.postMessage({ eindtijd, kaders, v, x0 });
  for (let i = 0; i <= kaders; i++) {
    const kader = i === 0 ? pakket.meet() : pakket.volgend();
    self.postMessage(kader, [kader.beeld.buffer]);
  }
};
