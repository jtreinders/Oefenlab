/* Original Oversteek Modern score · 140 BPM · no external media. */
(() => {
  'use strict';
  const step = 60 / 140 / 4, length = 128;
  const roots = [45,45,41,43,45,48,41,43];
  const leads = [
    {0:76,3:79,6:81,10:79,12:76},
    {2:72,4:76,7:79,10:74,14:76},
    {0:77,3:81,6:84,10:81,12:77},
    {2:74,4:79,7:83,10:86,14:83},
    {0:81,3:84,6:88,9:84,12:81,14:79},
    {0:79,3:76,6:84,10:79,13:76},
    {0:77,3:81,6:84,10:89,14:88},
    {0:86,3:83,6:79,10:74,13:76,15:79}
  ];
  let ctx, bus, timer, noise, index = 0, next = 0, last = -Infinity;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  function voice(t, d, amplitude, source, filterType, freq, q) {
    const gain = ctx.createGain();
    let outlet = source;
    if (filterType) {
      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = freq;
      filter.Q.value = q;
      outlet.connect(filter);
      outlet = filter;
    }
    const a = Math.min(.009, d / 4);
    outlet.connect(gain); gain.connect(bus);
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(amplitude,t+a);
    gain.gain.exponentialRampToValueAtTime(.0001,t+d);
    source.start(t); source.stop(t+d+.005);
  }
  function tone(t,d,n,v,type='triangle',filter=null,cutoff=1000) {
    const o = ctx.createOscillator();
    o.type = type; o.frequency.value = hz(n);
    voice(t,d,v,o,filter,cutoff,.65);
  }
  function perc(t,d,v,filter,cutoff) {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    voice(t,d,v,s,filter,cutoff,.8);
  }
  function beat(t,i) {
    const p = i % 16, bar = i >>> 4, root = roots[bar];
    if (p % 4 === 0 || (bar === 7 && p === 15)) {
      const k = ctx.createOscillator();
      k.frequency.setValueAtTime(131,t);
      k.frequency.exponentialRampToValueAtTime(44,t+.07);
      voice(t,.16,.28,k);
    }
    if (p % 8 === 4) {
      perc(t,.12,.17,'bandpass',1880);
      tone(t,.06,47,.062);
    }
    if (p % 2 === 0 || (bar % 2 && p === 15))
      perc(t,p % 4 === 2 ? .085 : .036,p % 4 === 2 ? .105 : .054,'highpass',6400);
    const bass = {0:0,3:0,5:7,7:12,8:0,10:0,13:7,15:12}[p];
    if (bass !== undefined)
      tone(t,p===0 || p===8 ? .235 : .139,root+bass,.18,'sawtooth','lowpass',620);
    const hook = leads[bar][p];
    if (hook !== undefined) {
      tone(t,.213,hook,.088,'triangle');
      tone(t+.01,.115,hook+12,.021,'sine');
      tone(t+step*1.5,.13,hook,.022,'triangle');
    }
    if (p === 2 || p === 11) {
      const third = bar===0 || bar===1 || bar===4 ? 3 : 4;
      for (const n of [root+12,root+12+third,root+19])
        tone(t,.19,n,.028,'triangle','lowpass',1450);
    }
  }
  function pump() {
    if (!bus || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (now > next) next = now + .025;
    while (next < now + .115) {
      beat(next,index);
      last = next; next += step; index = (index+1) % length;
    }
  }
  function stop() {
    if (!bus) return;
    clearInterval(timer); timer = null;
    if (last > ctx.currentTime) index = (index+length-1) % length;
    bus.disconnect(); bus = null;
  }
  function set(enabled, audio) {
    if (!enabled || !audio || audio.state === 'closed') { stop(); return; }
    if (audio !== ctx) {
      stop();
      ctx = audio; index = 0; noise = null;
    }
    if (bus) return;
    if (!noise) {
      const samples = Math.ceil(ctx.sampleRate * .19);
      noise = ctx.createBuffer(1,samples,ctx.sampleRate);
      const data = noise.getChannelData(0);
      let seed = 97531;
      for (let j=0;j<samples;j++) {
        seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
        data[j] = seed / 2147483648 - 1;
      }
    }
    bus = ctx.createGain();
    bus.gain.value = .29;
    bus.connect(ctx.destination);
    last = -Infinity;
    next = ctx.currentTime + .025;
    pump(); timer = setInterval(pump,30);
  }
  globalThis.OversteekMusic = Object.freeze({set});
})();

