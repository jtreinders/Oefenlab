import {c, nieuwGeheugen, scan} from './kern.js';

export const SCAN = .1;
export const phases = ['Wacht','Indexeer','Wacht op TON','Klaar'];
export const programs = {after:[0,1,2,3], before:[0,2,1,3], skip:[0,1,3]};

export function sequentie({target=3, duration=.4, fault='geen', order='after'} = {}) {
  const program = {
    ingangen:[], uitgangen:[],
    sporten:[{pad:c('MWait'),timer:'T0',pt:duration}]
  };
  const mem = nieuwGeheugen(program);
  const sequence=programs[order];
  const next=phase=>sequence[sequence.indexOf(phase)+1];
  let phase = 0, released = false, pulses = 0, angle = 0;
  let previous = {start:false, reset:false, pulse:false};
  const trace = [];
  for (let k=0;k<52;k++) {
    const input={
      guard:fault !== 'hek' || k < 9 || k >= 19,
      start:k===3 || k===22 || k===28,
      reset:k===1 || k===24,
      pulse:fault !== 'encoder' && angle % 40 >= 20
    };
    trace.push({k, sub:0, input, phase, released, pulses, angle, timer:mem.T.T0.et, drive:trace.at(-1)?.drive ?? false});
    if (!input.guard) { released=false; phase=0; pulses=0; }
    else if (!released && input.reset && !previous.reset) released=true;
    else if (released && phase===0 && input.start && !previous.start) { phase=next(phase); pulses=0; }
    else if (phase===1 && input.pulse && !previous.pulse && ++pulses>=target) phase=next(phase);
    scan(program,mem,{MWait:phase===2},SCAN);
    if (phase===2 && mem.T.T0.q) phase=next(phase);
    previous=input;
    const drive=released && phase===1;
    const row={k,input,phase,released,pulses,angle,timer:mem.T.T0.et};
    trace.push({...row,sub:1,drive:trace.at(-1).drive});
    if (drive) angle+=10;
    trace.push({...row,sub:2,angle,drive});
  }
  return trace;
}
