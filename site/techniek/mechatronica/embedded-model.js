const bits = (value, n) => Array.from({length:n}, (_, i) => (value >> (n - 1 - i)) & 1);
const hex = value => value.toString(16).toUpperCase().padStart(2, '0');

export function telegram(protocol, data, {address = 0x48, ack = true, rival = 0x135} = {}) {
  const frames = [];
  const add = (label, ...lines) => frames.push({label, lines});
  if (protocol === 'UART') {
    add('Rust', 1);
    add('Startbit', 0);
    bits(data, 8).reverse().forEach((b, i) => add('Bit D' + i, b));
    add('Stopbit', 1);
    add('Rust', 1);
    return {names:['TX'], unit:'bittijd', frames};
  }
  if (protocol === 'SPI') {
    add('Rust', 1, 0, 0, 0);
    bits(data, 8).forEach((b, i) => {
      const answer = bits(0x5A, 8)[i];
      add('Zet bit ' + (7 - i) + ' klaar', 0, 0, b, answer);
      add('Lees bit ' + (7 - i), 0, 1, b, answer);
    });
    add('Laatste dalende flank', 0, 0, data & 1, 0);
    add('Selectie vrij', 1, 0, 0, 0);
    return {names:['CS̅','SCK','MOSI','MISO'], unit:'halve klokperiode', frames};
  }
  if (protocol === 'I²C') {
    add('Rust', 1, 1);
    add('START: SDA daalt bij SCL hoog', 1, 0);
    const low = label => add(label, 0, frames.at(-1).lines[1]);
    const pulse = (label, b) => {
      low('SCL daalt');
      add('Zet ' + label + ' klaar', 0, b);
      add(label, 1, b);
    };
    bits(address, 7).forEach((b, i) => pulse('Adresbit A' + (6 - i), b));
    pulse('R/W = 0 (schrijven)', 0);
    pulse(ack ? 'ACK na adres (ontvanger trekt SDA laag)' : 'NACK na adres (SDA vrij)', +!ack);
    if (ack) {
      bits(data, 8).forEach((b, i) => pulse('Databit D' + (7 - i), b));
      pulse('ACK na data', 0);
    }
    low('SCL daalt');
    add('Maak SDA laag tijdens SCL laag', 0, 0);
    add('SCL hoog, SDA blijft laag', 1, 0);
    add('STOP: SDA stijgt bij SCL hoog', 1, 1);
    return {names:['SCL','SDA'], unit:'tijdvak', frames};
  }

  // Klassieke CAN: uitsluitend SOF en het 11-bits arbitrageveld met RTR.
  // Een teruggetrokken zender laat de bus recessief, ook bij stuffbits.
  let a = true, b = true, previous = 1, run = 0;
  const append = (label, bitA, bitB) => {
    const bus = bitA & bitB;
    add(label, bitA, bitB, bus);
    run = previous === bus ? run + 1 : 1;
    previous = bus;
  };
  add('Bus vrij', 1, 1, 1);
  append('Start of frame', 0, 0);
  const aBits = [...bits(address, 11), 0], bBits = [...bits(rival, 11), 0];
  aBits.forEach((value, i) => {
    const bitA = a ? value : 1, bitB = b ? bBits[i] : 1;
    const loss = a && bitA > bitB ? ' · A haakt af' : b && bitB > bitA ? ' · B haakt af' : '';
    append((i === 11 ? 'RTR = 0 (dataframe)' : 'Identifierbit ' + (10 - i)) + loss, bitA, bitB);
    a &&= bitA <= bitB;
    b &&= bitB <= bitA;
    if (run === 5) append('Stuffbit na vijf gelijke busbits', a ? 1 - previous : 1, b ? 1 - previous : 1);
  });
  return {names:['Knoop A','Knoop B','Bus'], unit:'bittijd', frames,
    result:a && b ? 'Gelijke identifiers: arbitrage beslist hier nog niets.' : 'Knoop ' + (a ? 'A' : 'B') + ' houdt de bus.'};
}

export const bytes = [0x00, 0x53, 0xA6, 0xFF].map(value => [String(value), '0x' + hex(value)]);

export function plan({fastCost = 2, interrupt = 3, service = 2, duration = 24} = {}) {
  const tasks = [
    {name:'Regelen', period:6, cost:fastCost, priority:1},
    {name:'Loggen', period:10, cost:4, priority:2}
  ];
  const pending = [], frames = [];
  for (let t = 0; t < duration; t++) {
    const missed = pending.filter(job => job.deadline === t).map(job => job.name);
    const released = [];
    for (const task of tasks) {
      if (t % task.period) continue;
      pending.push({...task, left:task.cost, deadline:t + task.period});
      released.push(task.name);
    }
    if (t === interrupt) {
      pending.push({name:'Interrupt', left:service, priority:0, deadline:Infinity});
      released.push('Interrupt');
    }
    pending.sort((a, b) => a.priority - b.priority);
    const running = pending[0];
    const waiting = pending.slice(1).map(job => job.name);
    if (running && --running.left === 0) pending.shift();
    frames.push({t, running:running?.name ?? 'Vrij', waiting, released, missed});
  }
  return frames;
}

export function imu({rate = 16, bias = 3, noise = 8, trust = 16, process = .5} = {}) {
  let gyro = 0, estimate = 0, variance = 4;
  const dt = .1;
  return Array.from({length:101}, (_, i) => {
    const t = i * dt;
    const truth = rate * Math.min(t, 3) - rate * Math.max(0, Math.min(t - 5, 3));
    const acceleration = truth + noise * (Math.sin(i * 2.4) + .25 * Math.sin(i * 1.1));
    if (i) {
      const realRate = i <= 30 ? rate : i > 50 && i <= 80 ? -rate : 0;
      gyro += (realRate + bias) * dt;
      const prediction = estimate + (realRate + bias) * dt;
      const prior = variance + process;
      const gain = prior / (prior + trust);
      estimate = prediction + gain * (acceleration - prediction);
      variance = (1 - gain) * prior;
      return {x:t, truth, acceleration, gyro, estimate, prediction, gain, variance};
    }
    return {x:t, truth, acceleration, gyro, estimate, prediction:0, gain:0, variance};
  });
}
