const venster = 256, stapHz = 8000, banden = 96, kolommen = 112;
const hann = Array.from({ length: venster }, (_,i) => 0.5 - 0.5 * Math.cos(2*Math.PI*i/(venster-1)));
const basis = Array.from({ length: banden }, (_,k) => Array.from({ length: venster }, (_,i) => {
  const fase = 2*Math.PI*k*i/venster;
  return [Math.cos(fase)*hann[i], Math.sin(fase)*hann[i]];
}));

// Genormaliseerde autocorrelatie. Kies de eerste sterke lokale top om octaaffouten te beperken.
export function toonhoogte(waarden, hz = stapHz) {
  const max = Math.min(Math.floor(hz/70),Math.floor(waarden.length/2)-1);
  const min = Math.ceil(hz/450), n = waarden.length-max;
  if (max <= min + 1) return null;
  let kwadraat = 0;
  for (let i=0; i<n; i++) kwadraat += waarden[i]*waarden[i];
  if (kwadraat/n < 0.00004) return null;
  const r = [];
  for (let d=min-1; d<=max+1; d++) {
    let samen=0, later=0;
    for (let i=0; i<n; i++) {
      samen += waarden[i]*waarden[i+d];
      later += waarden[i+d]*waarden[i+d];
    }
    r[d] = later ? samen/Math.sqrt(kwadraat*later) : 0;
  }
  for (let d=min; d<=max; d++) {
    if (r[d] >= 0.80 && r[d] > r[d-1] && r[d] >= r[d+1]) {
      const verfijning = 0.5 * (r[d-1]-r[d+1])/(r[d-1]-2*r[d]+r[d+1]);
      return hz/(d+verfijning);
    }
  }
  return null;
}

export function analyseer(samples, hz) {
  const duur = samples.length/hz, verhouding = hz/stapHz;
  const frames = Array.from({ length: kolommen }, (_,x) => {
    const midden = (x+0.5)*samples.length/kolommen;
    const frame = Float32Array.from(hann, (_, i) => {
      const begin = Math.round(midden + (i-venster/2)*verhouding);
      // Middel meerdere samples bij verkleinen om hoge frequenties te dempen.
      let som=0, n=0;
      for (let j=0; j<verhouding; j++) { som += samples[begin+j] || 0; n++; }
      return som/n;
    });
    let gemiddelde = 0, kracht = 0;
    for (const v of frame) { gemiddelde += v; kracht += v*v; }
    gemiddelde /= frame.length;
    const toon = toonhoogte(frame.map(v => v-gemiddelde));
    const db = basis.map(rij => {
      let re=0, im=0;
      for (let i=0; i<venster; i++) { re += frame[i]*rij[i][0]; im += frame[i]*rij[i][1]; }
      return Math.max(-80,20*Math.log10(Math.hypot(re,im)/(venster/2)));
    });
    return { toon, db, sterkte: Math.sqrt(kracht/frame.length) };
  });
  return { duur, frames };
}
export function tekenSignaal(canvas, { duur, frames }) {
  const c=canvas.getContext('2d'), w=canvas.width-72, x0=50, h=123;
  c.fillStyle='#fff'; c.fillRect(0,0,canvas.width,canvas.height);
  c.fillStyle='#261931'; c.font='600 13px system-ui';
  c.fillText('Spectrogram (Hz)',x0,17);
  const dx=w/frames.length, dy=h/banden;
  frames.forEach(({db},i) => db.forEach((v,j) => {
    const licht=Math.min(92,Math.max(14,15+(v+78)*1.12));
    c.fillStyle=`hsl(${275-licht*1.35} 58% ${licht}%)`;
    c.fillRect(x0+i*dx,25+h-(j+1)*dy,dx+0.7,dy+0.7);
  }));
  c.fillStyle='#261931'; c.font='12px system-ui';
  for (const f of [0,1000,2000,3000]) c.fillText(String(f),6,29+h-f/3000*h);
  c.fillText('Toonhoogte (Hz) en relatieve sterkte',x0,169);
  c.fillText('450',14,188); c.fillText('70',19,240);
  c.fillStyle='#f0e8fa'; c.fillRect(x0,179,w,63);
  const maximum=Math.max(0.001,...frames.map(f=>f.sterkte));
  c.fillStyle='#c1a8da';
  frames.forEach((f,i)=>c.fillRect(x0+i*dx,242-44*f.sterkte/maximum,dx+0.5,44*f.sterkte/maximum));
  c.fillStyle='#3f1b66';
  frames.forEach(({toon},i)=>{
    if (toon === null) return;
    c.beginPath(); c.arc(x0+(i+0.5)*dx,240-(toon-70)/380*57,1.8,0,Math.PI*2); c.fill();
  });
  c.fillText('0 s',x0,259);
  c.textAlign='right'; c.fillText(`${duur.toLocaleString('nl-NL',{maximumFractionDigits:2})} s`,x0+w,259);
}
