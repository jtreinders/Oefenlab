export {choice, range, metric} from '../machines/gegevens.js';

export function les(definitie, vragen) {
  return {
    overlays: ['Doorsnede'],
    speed: () => 1,
    resetOnInput: true,
    ...definitie,
    questions: vragen.trim().split('\n').map((regel, index) => {
      const [prompt, correct, tweede, derde, feedback] = regel.split('|');
      const level = index < 3 ? 0 : index < 6 ? 1 : 2;
      if(correct.startsWith('#')) {
        return {prompt,answer:Number(correct.slice(1)),unit:tweede,tolerance:Number(derde),feedback,level};
      }
      return {prompt, correct, options: [correct, tweede, derde], feedback, level};
    })
  };
}

export const begrens = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
export const fase = (tijd, duur = 8) => (((tijd % duur) + duur) % duur) / duur;
