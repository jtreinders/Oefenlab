export const g = 9.81;
export const clamp = (x, low, high) => Math.min(high, Math.max(low, x));
export const rpmToRad = rpm => rpm * Math.PI / 30;
export const decay = (now, target, dt, tau) => target + (now - target) * Math.exp(-dt / tau);

export const range = (id, label, min, max, step, initial, unit = '') =>
  ({id, label, min, max, step, initial, unit});
export const choice = (id, label, options, initial = 0) => ({id, label, options, initial});
export const reading = (name, value, unit, decimals = 1) => ({name, value, unit, decimals});

export const defaults = module => Object.fromEntries(module.inputs.map(input => [input.id, input.initial]));
