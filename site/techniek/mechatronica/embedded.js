import '../../gedeeld/uitleghulp.js';
import {bank, fmt, node, range, readings, select, start, svg} from './lab.js';
import {chart} from './grafiek.js';
import {tijdproef} from './tijdproef.js';
import {bytes, imu, plan, telegram} from './embedded-model.js';

function signalen(ctx, can) {
  let protocol = can ? 'CAN' : 'UART';
  let data = 0x53, address = can ? 0x123 : 0x48, rival = 0x135, ack = true;
  let trace = telegram(protocol, data, {address, rival, ack});
  let savedIndex = 0, currentIndex = 0, workMode = 'vrij';
  const image = svg(ctx.stage, 'Tijdgrafiek van de digitale signalen', '0 0 480 222');
  const controls = node('div', undefined, {className:'mc-grid'});
  ctx.controls.append(controls);
  const scopeLink = node('a', 'Meet deze UART-byte op de oscilloscoop');
  if (!can) ctx.controls.append(scopeLink);
  function linkScope() {
    scopeLink.hidden = protocol !== 'UART';
    scopeLink.href = '../industriele-meettechniek/?uart=' + data + '#scope/vrij';
  }
  linkScope();
  const recalculate = () => {
    trace = telegram(protocol, data, {address, rival, ack});
    linkScope();
    player.reset();
  };
  if (can) {
    range(controls,'Identifier A (decimaal)',0,2047,1,address,v => { address = v; recalculate(); });
    range(controls,'Identifier B (decimaal)',0,2047,1,rival,v => { rival = v; recalculate(); });
    select(controls,'Databyte (beide zenders)',bytes,String(data),v => { data = Number(v); recalculate(); });
  } else {
    const protocolInput = select(controls,'Protocol',[['UART','UART 8N1'],['SPI','SPI modus 0'],['I²C','I²C schrijven']],protocol,v => {
      protocol = v;
      i2c.hidden = v !== 'I²C';
      recalculate();
    });
    select(controls,'Databyte',bytes,String(data),v => { data = Number(v); recalculate(); });
    const i2c = node('div', undefined, {className:'mc-grid', hidden:true});
    range(i2c,'7-bits adres (decimaal)',8,119,1,address,v => { address = v; recalculate(); });
    select(i2c,'Antwoord op adres',[['ja','ACK'],['nee','NACK']],'ja',v => { ack = v === 'ja'; recalculate(); });
    controls.append(i2c);
    protocolInput.setAttribute('aria-controls', ctx.stage.id || 'visual');
  }
  const player = tijdproef(ctx, () => trace.frames.length - 1, index => {
    currentIndex = index;
    const first = Math.max(0, Math.min(index - 4, trace.frames.length - 12));
    const visible = trace.frames.slice(first, first + 12);
    const dx = 394 / visible.length;
    const left = 75;
    const bottom = trace.names.length * 46 + 8;
    image.setAttribute('viewBox', `0 0 480 ${bottom+29}`);
    image.innerHTML = `
      <rect x="${left + (index - first) * dx}" y="8" width="${dx}" height="${bottom-8}" fill="var(--vak-soft,#e9e9fa)" stroke="var(--vak)" stroke-width=".7"/>
      ${visible.map((_, i) => `<path d="M${left+i*dx},8 V${bottom}" stroke="#d1d8e3"/>
        <text x="${left+(i+.5)*dx}" y="${bottom+20}" text-anchor="middle">${first+i}</text>`).join('')}
      ${trace.names.map((name, row) => {
        const y = 42 + row * 46;
        const path = visible.map((frame, i) => {
          const value = frame.lines[row];
          if (value===null) return '';
          const x=left+i*dx;
          const height=y-22*value;
          const previous=visible[i-1]?.lines[row];
          return `${previous==null?'M'+x+','+height:'V'+height} H${x+dx}`;
        }).join(' ');
        const released = visible.map((frame,i)=>frame.lines[row]===null
          ? `M${left+i*dx},${y-11} h${dx}` : '').join(' ');
        return `<text x="5" y="${y-6}">${name}</text><path d="${path}" fill="none" stroke="var(--vak)" stroke-width="2.5"/>
          <path d="${released}" fill="none" stroke="var(--vak)" stroke-width="2" stroke-dasharray="3 4"/>`;
      }).join('')}`;
    const current = trace.frames[index];
    const shown = trace.protocol;
    image.setAttribute('aria-label', 'Tijdgrafiek ' + shown + '. ' + current.label);
    readings(ctx.meter, [
      ['Fase', current.label],
      ...trace.names.map((name, i) => [name, current.lines[i]===null?'Z · hoogohmig':String(current.lines[i])]),
      ...(can ? [['Identifiers', [address,rival].map(n => '0x'+n.toString(16).toUpperCase()).join(' / ')]] : []),
      ['Databyte','0x'+trace.data.toString(16).toUpperCase().padStart(2,'0')],
      ['Horizontale as', trace.unit],
      ...(trace.result && index === trace.frames.length-1 ? [['Uitslag', trace.result]] : [])
    ]);
  });
  return {...player, mode(tab) {
    if (tab===workMode) return;
    if (workMode==='vrij') savedIndex=currentIndex;
    workMode=tab;
    if (tab==='vrij') {
      trace=telegram(protocol,data,{address,rival,ack});
      player.show(savedIndex);
    }
  }, explain(i) {
    if (!can) {
      trace = telegram(i===0?'UART':i===1?'SPI':'I²C',0x53);
      player.show([1,2,28][i]);
      return;
    }
    const arbitration = trace.frames.findIndex(frame=>frame.label.includes('haakt af'));
    player.show(i===0?2:i===1?Math.max(3,arbitration):trace.frames.findIndex(frame=>frame.label.startsWith('ACK ·')));
  }};
}

function processor(ctx) {
  let options = {}, frames = plan();
  const names = ['Regelen','Loggen','Interrupt'];
  const image = svg(ctx.stage, 'Processortijd per taak', '0 0 480 200');
  for (const [key,label,min,max,value] of [
    ['fastCost','Rekentijd regeltaak (ms)',1,8,2], ['interrupt','Interrupt komt op (ms)',1,19,3],
    ['service','Duur afhandeling (ms)',1,8,2]
  ]) range(ctx.controls,label,min,max,1,value,v => { options[key]=v; frames=plan(options); player.reset(); });
  const player = tijdproef(ctx, () => frames.length - 1, index => {
    const x = t => 91 + t*16;
    image.innerHTML = `
      <rect x="${x(index)}" y="12" width="16" height="152" fill="var(--vak-soft,#e9e9fa)"/>
      ${names.map((name, i) => {
        const y = 34 + i*46;
        return `<text x="4" y="${y+13}">${name}</text>
        <path d="M91,${y+20} H475" stroke="#d1d8e3"/>
        ${frames.map(frame => `${frame.running===name ? `<rect x="${x(frame.t)}" y="${y}" width="16" height="18" fill="var(--vak)" stroke="white"/>` :
          frame.waiting.includes(name) ? `<circle cx="${x(frame.t)+8}" cy="${y+9}" r="2" fill="currentColor"/>` : ''}
          ${frame.missed.includes(name) ? `<text x="${x(frame.t)}" y="${y-3}">!</text>` : ''}`).join('')}`;
      }).join('')}
      ${[0,4,8,12,16,20,24].map(t => `<text x="${x(t)}" y="181" text-anchor="${t===24?'end':'middle'}">${t}</text>`).join('')}`;
    const frame = frames[index];
    readings(ctx.meter, [['Interval',index+'–'+(index+1)+' ms'],['Op de processor',frame.running],
      ['Wacht (stip)',frame.waiting.join(', ') || '—'], ['Nieuwe opdracht',frame.released.join(', ') || '—'],
      ['Deadline gemist (!)',frame.missed.join(', ') || '—']]);
  }, 4);
  return {...player, explain:i => player.show(i ? options.interrupt ?? 3 : 0)};
}

function standmeter(ctx) {
  let settings = {}, samples = imu();
  const image = svg(ctx.stage, 'Kantelplatform met IMU', '0 0 400 150');
  const graph = chart(ctx.plots, 'Hoek per sample', [
    {key:'truth',label:'Werkelijke hoek'}, {key:'gyro',label:'Alleen gyro'},
    {key:'acceleration',label:'Uit versnelling'}, {key:'estimate',label:'Kalman-schatting'}
  ], {yLabel:'Hoek (°)'});
  for (const [key,label,min,max,step,value,unit] of [
    ['bias','Nulafwijking gyro',0,8,.5,3,'°/s'], ['noise','Amplitude meetruis',0,20,1,8,'°'],
    ['trust','Veronderstelde meetvariantie R',1,100,1,16,'°²'], ['process','Veronderstelde procesvariantie Q',.1,8,.1,.5,'°²']
  ]) range(ctx.controls,label,min,max,step,value,v => { settings[key]=v; samples=imu(settings); player.reset(); },unit);
  const player = tijdproef(ctx, () => samples.length - 1, index => {
    const sample = samples[index];
    image.innerHTML = `<path d="M90 105H310" stroke="#8591a5" stroke-dasharray="5 6"/>
      <path d="M174 127l26-22 26 22z" fill="#d1d8e3" stroke="#374151"/>
      <g transform="rotate(${-sample.truth} 200 105)">
        <rect x="101" y="94" width="198" height="12" rx="3" fill="var(--vak)" stroke="#374151"/>
        <rect x="178" y="67" width="44" height="27" rx="3" fill="#f3f6fb" stroke="#374151"/>
        <text x="200" y="85" text-anchor="middle">IMU</text>
      </g>`;
    graph(samples, undefined, sample.x);
    readings(ctx.meter,[['Tijd',fmt(sample.x,1)+' s'],['Werkelijk',fmt(sample.truth,1)+'°'],
      ['Voorspelling met gyro',fmt(sample.prediction,1)+'°'],['Meting uit versnelling',fmt(sample.acceleration,1)+'°'],
      ['Gefuseerde schatting',fmt(sample.estimate,1)+'°'],['Gewicht op meting',fmt(sample.gain,2)],
      ['Onzekerheid (standaardafwijking)',fmt(Math.sqrt(sample.variance),2)+'°']]);
  }, 10);
  return {...player, explain:i => player.show(i ? 45 : 0)};
}

const lessons = [
  {
    id:'serieel', title:'UART, SPI en I²C', summary:'Stuur dezelfde byte over verschillende lijnen en vergelijk de tijdgrafieken.',
    mount:ctx => signalen(ctx, false),
    steps:[
      ['Volg de signalen','Bij UART zie je een startbit, acht databits en een stopbit. Het laagste databit komt eerst.'],
      ['Lees bij SPI op de flank','Bij SPI modus 0 lezen beide chips op de stijgende klokflank. Tijdens die flank is CS laag.'],
      ['Lees de bevestiging op I²C','De ontvanger trekt SDA laag in de negende klokpuls als het adres is erkend.']
    ],
    help:['Lees bij UART de acht vakken na Startbit. Begin bij D0, het bit met waarde één.','Vergelijk het lage vak waarin een bit wordt klaargezet met het hoge vak waarin de andere chip het leest.','Bij I²C blijft SDA tijdens de hoge klok stabiel, behalve bij START en STOP.'],
    questions:bank(`
Wat is het rustniveau van UART 8N1? | Hoog | Laag | Het wisselt | TX blijft hoog totdat het startbit de lijn laag maakt.
Welk databit komt bij UART 8N1 het eerst? | D0 | D7 | Een pariteitsbit | De bits worden van klein naar groot gewicht verzonden.
Op welke flank wordt bij SPI modus 0 gelezen? | Stijgend | Dalend | Geen flank | De data staat vóór de stijgende flank klaar.
Welke SPI-lijn stuurt data van ontvanger naar besturende chip? | MISO | MOSI | CS̅ | MISO is de terugrichting. MOSI gaat naar de geselecteerde chip.
Hoe begint een I²C-overdracht? | SDA daalt bij hoge SCL | SCL daalt bij hoge SDA | Beide lijnen dalen samen | START is de daling van de datalijn bij hoge klok.
Wat betekent SDA hoog tijdens de negende klok na het adres? | NACK | ACK | Een extra adresbit | Niemand trekt SDA laag om het adres te bevestigen.`)
  },
  {
    id:'can', title:'CAN-busarbitrage', summary:'Laat twee knopen tegelijk zenden en volg welk bericht voorrang krijgt.',
    mount:ctx => signalen(ctx, true),
    steps:[
      ['Twee knopen zenden tegelijk','Beide knopen sturen hun 11-bits identifier met het hoogste bit eerst. Dominant 0 maakt de bus laag in de logische tijdgrafiek.'],
      ['Een knoop trekt zich terug','Wie 1 aanbiedt en 0 leest, stopt met zenden. De winnaar verstuurt de databyte en CRC.'],
      ['De ontvanger bevestigt','De zender laat de bus recessief in het ACK-tijdvak. De luisterende ontvanger trekt de bus dominant.']
    ],
    help:['Vergelijk de eerste kolom waarin de knopen verschillende bits sturen. De bus volgt daar het dominante bit.','Vijf gelijke bits achter elkaar zijn gevolgd door een tegengesteld stuffbit. Dat is geen deel van de identifier.','Op de tijdlijn bieden beide zendknopen 1 aan. De bus toont toch 0 doordat de ontvanger bevestigt.'],
    questions:bank(`
Twee databerichten starten tegelijk. Welk ID wint? | 0x123 | 0x135 | Het hoogste ID wint altijd | De eerste verschillende bit in 0x123 is dominant.
Wanneer verliest een zender de arbitrage? | Hij biedt 1 aan en leest 0 | Hij biedt 0 aan en leest 0 | Hij biedt 0 aan en leest 1 | De bus weerspiegelt hier de dominante bit van de andere zender.
Welke bit van de identifier komt eerst? | Bit 10 | Bit 0 | RTR | Klassieke standaard-CAN stuurt de meest significante identifierbit eerst.
Wat komt er na vijf gelijke busbits in het getoonde veld? | Een tegengesteld stuffbit | Een zesde gelijke bit | Een stopbit | De extra overgang helpt ontvangers om hun bittiming bij te houden.
Wat zegt arbitrage bij twee gelijke identifiers en twee dataframes? | Geen van beide valt hier af | A wint altijd | B wint altijd | In het getoonde veld bieden ze dezelfde bits aan.
Wat doet een knoop na het verliezen van arbitrage? | Laat de bus recessief | Blijft de ID zenden | Houdt de bus dominant | De knoop onderbreekt het winnende bericht niet.`)
  },
  {
    id:'taken', title:'Taken, deadlines en interrupts', summary:'Bekijk in milliseconden welke taak draait en welke moet wachten.',
    mount:processor,
    steps:[
      ['Kies de taak met voorrang','Regelen komt elke 6 ms vrij en heeft voorrang op Loggen, dat elke 10 ms vrijkomt. Een blokje toont draaitijd, een stip toont wachttijd.'],
      ['Onderbreek de processor','Een interrupt kan een taak onderbreken. De taak bewaart het resterende werk en kan verder zodra de processor weer vrij is. Een uitroepteken markeert een gemiste deadline.']
    ],
    help:['De CPU doet in één tijdvak één taak. Bekijk boven welke rij het donkere blokje staat.','Zet de tijd van Regelen op 8 ms. De volgende opdracht komt al op 6 ms vrij.'],
    questions:bank(`
Regelen en Loggen komen op t = 0 vrij. Wie draait eerst? | Regelen | Loggen | Beide | De regeltaak heeft de hoogste taakprioriteit.
Welke regel geldt zodra een interrupt aankomt? | De afhandeling krijgt voorrang | Loggen krijgt voorrang | De lopende taak wordt verwijderd | De interrupt onderbreekt regulier werk.
Hoeveel milliseconden zit er tussen twee opdrachten voor Loggen? | 10 | 6 | 4 | Tien is de periode. Vier is de rekentijd.
Regelen duurt 8 ms en heeft een deadline van 6 ms. Wat gebeurt er? | De eerste deadline wordt gemist | De eerste deadline wordt gehaald | De taak wordt automatisch verkort | Ook zonder interrupt zijn zes tijdvakken onvoldoende.
Wat betekent een stip bij een taak? | Een opdracht wacht | De taak draait | De taak is af | Het blokje toont de taak die de CPU gebruikt.
Waarom kan een interrupt een deadline laten missen? | De CPU is tijdens de afhandeling bezet | De klok draait sneller | De periode van de taak wordt korter | De tijd die de interrupt opneemt is tijdelijk niet beschikbaar voor de taken.`)
  },
  {
    id:'imu', title:'IMU en Kalmanfilter', summary:'Volg de hoek van een kantelplatform en combineer twee metingen.',
    mount:standmeter,
    steps:[
      ['Voorspel de hoek met de gyro','De gyro meet draaisnelheid. Vermenigvuldig de snelheid met de sampletijd en tel de uitkomst bij de vorige schatting op. Een nulafwijking stapelt zich daarbij op.'],
      ['Corrigeer met de versnellingsmeter','De meter schat de hoek uit de richting van de zwaartekracht. Het filter corrigeert de voorspelling met een deel van het verschil. Een hogere meetvariantie maakt dat deel kleiner.']
    ],
    help:['Leg het platform stil en vergelijk de lijn Alleen gyro met Werkelijke hoek. De ingestelde nulafwijking blijft meetellen.','Het getal Gewicht op meting geeft aan welk deel van het verschil tussen voorspelling en meting in de nieuwe schatting komt.'],
    questions:bank(`
Wat meet de gyro direct? | Hoeksnelheid | Hoek | Hoogte | Door de hoeksnelheid per tijdstap op te tellen krijg je een hoekverandering.
Welke fout stapelt zich op als je alleen de gyro gebruikt? | Nulafwijking | De zwaartekracht | Het klokadres | Elke sample voegt een hoekfout in dezelfde richting toe.
Waaruit schat de versnellingsmeter hier de hoek? | De richting van zwaartekracht | Een puls van de encoder | Alleen de draaisnelheid | Het model gebruikt zwaartekracht als referentie voor de stand.
Wat gebeurt er met het meetgewicht bij hogere R en dezelfde voorspelde onzekerheid? | Het wordt kleiner | Het wordt groter | Het wordt altijd nul | Een grotere veronderstelde meetvariantie geeft de meting minder invloed.
Voorspelling 20°, meting 30°, gewicht 0,2. Wat is de schatting? | 22° | 26° | 28° | Het verschil is 10°. Daarvan tel je 20%, dus 2°, bij 20° op.
Wat kan de hoek uit de versnellingsmeter in de praktijk verstoren? | Lineaire versnelling | Een nul in de identifier | De deadline van de grafiek | Een accelerometer reageert ook op beweging van het hele platform.`)
  }
];
const hulp = {};
for (const lesson of lessons) {
  lesson.stapIds = lesson.steps.map((_,i) => 'embedded-' + lesson.id + '-' + i);
  lesson.stapIds.forEach((id, i) => { hulp[id] = {snap:lesson.help[i]}; });
}
start(lessons,{hulp});
