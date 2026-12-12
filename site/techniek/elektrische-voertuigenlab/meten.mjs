import { accupakket, bereik, bmsProef, rit, hybrides } from './model.mjs';
import { autoBasis } from './lessen.mjs';
import { formatteer as n } from './taal.mjs';

const waarde = (titel, getal, eenheid, d = 1) => [titel, `${n(getal,d)} ${eenheid}`];
const reeks = (naam, sleutel) => ({ naam, meet: typeof sleutel === 'function' ? sleutel : f => f[sleutel] });
const lijn = (titel, eenheid, ...lijnen) => ({ titel, eenheid, as:'Tijd (s)', reeks: lijnen });
const snelheid = lijn('Snelheid','km/h',reeks('Werkelijk','snelheid'),reeks('Doel','doel'));
const aandrijving = lijn('Aandrijfvermogen','kW',reeks('Accu (negatief = laden)','accuKW'),reeks('Motoras','asKW'),reeks('Wielen','wielKW'));
const remmen = lijn('Remvermogen','kW',reeks('Remvraag aan de wielen','remKW'),reeks('Naar elektrische bus','regenKW'),reeks('Naar remschijven','schijfKW'));
const energie = lijn('Opgetelde energie','Wh',
  reeks('Uit accu',f=>f.totaal.uit*1000),reeks('Terug op de bus',f=>f.totaal.terug*1000),
  reeks('Remschijfwarmte',f=>f.totaal.schijf*1000));
const hybride = lijn('Vermogensroutes','kW',reeks('Accu (negatief = laden)','accuKW'),reeks('Generator naar bus','genKW'),reeks('Brandstofmotor naar wielen','directKW'));

export function bereken(id, instellingen) {
  const invoer = { ...autoBasis, ...instellingen };
  if (id === 'accupakket') {
    const pakket = accupakket(invoer);
    const data = Array.from({length:31},(_,t) => ({ t, ...accupakket({...invoer, stroom:t}) }));
    return { invoer, pakket, grafieken: [
      { titel:'Spanning bij belasting', eenheid:'V', as:'Belastingstroom (A)', reeks:[reeks('Klemspanning','klem'),reeks('Nominale spanning','spanning')], data },
      { titel:'Uitgangsvermogen en warmte', eenheid:'W', as:'Belastingstroom (A)', reeks:[reeks('Naar belasting',f=>f.vermogen*1000),reeks('Interne warmte',f=>f.verlies*1000)], data }
    ] };
  }
  if (id === 'bms') {
    const frames = bmsProef(invoer);
    return { invoer, frames, grafieken: [
      {...lijn('Spanning van de uiterste groepen','V',reeks('Hoogste groep','maxV'),reeks('Laagste groep','minV'),reeks('Bovenlimiet',()=>4.2),reeks('Onderlimiet',()=>3)),min:2.9},
      lijn('SOC en spreiding','%',reeks('Gemiddelde SOC','soc'),reeks('SOC-spreiding (procentpunt)','spreiding')),
      {...lijn('Warmste groep','°C',reeks('Warmste groep','topTemp'),reeks('Temperatuurgrens',()=>50)),min:Math.min(invoer.temperatuur-2,45)}
    ] };
  }
  invoer.grip = Number(invoer.grip);
  invoer.regen = invoer.regen !== 'uit';
  const vergelijking = id === 'hybride' ? Object.fromEntries(Object.keys(hybrides).map(type => [type,rit(invoer,type)])) : null;
  const gereden = vergelijking ? vergelijking[invoer.type] : rit(invoer);
  const stationair = id === 'actieradius' ? bereik(invoer) : null;
  const grafieken = {
    aandrijving:[snelheid,aandrijving,energie],
    regen:[remmen,snelheid,energie],
    hybride:[hybride,snelheid,energie],
    actieradius:[{
      titel:'Verbruik bij constante snelheid',as:'Testsnelheid (km/h)',eenheid:'kWh/100 km',
      reeks:[reeks('Totaal','per100'),reeks('Luchtweerstand',r=>100*r.luchtKW/r.t),reeks('Rolweerstand',r=>100*r.rolKW/r.t),reeks('Hulpverbruik',r=>100*r.hulp/r.t)],
      data:Array.from({length:21},(_,i)=>({t:30+5*i,...bereik({...invoer,snelheid:30+5*i})}))
    },snelheid,energie]
  }[id];
  return { invoer, vergelijking, stationair, frames:gereden.frames, grafieken };
}

export function grafiekMeting(model, index, tijd) {
  const config = model.grafieken[index];
  const data = config.data ?? model.frames;
  const x = config.data ? model.invoer.stroom ?? model.invoer.snelheid : tijd;
  const f = data.reduce((best,r) => Math.abs(r.t-x) < Math.abs(best.t-x) ? r : best);
  const beschrijving = config.reeks.map(r=>`${r.naam} ${n(r.meet(f),2)}`).join(' · ');
  return { config, data, x, beschrijving };
}

export function moment(id, model, f) {
  if (id === 'accupakket') {
    const p=model.pakket;
    return [
      waarde('Cellen',p.cellen,'',0),waarde('Nominale spanning',p.spanning,'V'),waarde('Capaciteit',p.capaciteit,'Ah',2),
      waarde('Nominale energie',p.energie,'kWh',3),waarde('Klemspanning',p.klem,'V',2),waarde('Spanningsval',p.spanning-p.klem,'V',2),
      waarde('Stroom per cel',p.celstroom,'A',2),waarde('Naar belasting',p.vermogen,'kW',3),waarde('Interne warmte',p.verlies*1000,'W')
    ];
  }
  if (id === 'bms') return [
    waarde('Gemiddelde SOC',f.soc,'%'),waarde('SOC-spreiding',f.spreiding,'procentpunt',2),
    waarde('Laagste spanning',f.minV,'V',2),waarde('Hoogste spanning',f.maxV,'V',2),
    waarde('Stroom (+ = laden)',f.stroom,'A'),waarde('Warmste groep',f.topTemp,'°C',2),
    waarde('Warmte balanceertakken',f.warmte,'Wh',3),waarde('Netto lading via relais',f.doorgelaten,'Ah',3)
  ];
  if (id === 'regen') return [
    waarde('Werkelijke snelheid',f.snelheid,'km/h'),waarde('Remvraag aan de wielen',f.remKW,'kW'),
    waarde('Naar elektrische bus',f.regenKW,'kW'),waarde('Naar remschijven',f.schijfKW,'kW'),
    waarde('Accu (+ = levert)',f.accuKW,'kW'),['Regenlimiet',f.remKW>0 ? f.limiet : '—']
  ];
  if (id === 'actieradius') {
    const a=model.stationair;
    return [
      a.haalbaar ? waarde('Geschatte actieradius',a.bereik,'km',0) : ['Geschatte actieradius','Snelheid onhaalbaar'],
      waarde('Constant verbruik',a.per100,'kWh/100 km'),waarde('Luchtweerstand',a.lucht,'N',0),
      waarde('Rolweerstand',a.rol,'N',0),waarde('Luchtweerstand uit accu',a.luchtKW,'kW'),
      waarde('Rolweerstand uit accu',a.rolKW,'kW'),waarde('Hulpverbruik',a.hulp,'kW'),
      waarde('Snelheid in de rijcyclus',f.snelheid,'km/h')
    ];
  }
  if (id === 'hybride') return [
    waarde('Werkelijke snelheid',f.snelheid,'km/h'),waarde('Laadstand',f.soc,'%',2),
    waarde('Van brandstof naar wielen',f.directKW,'kW'),waarde('Generator naar bus',f.genKW,'kW'),
    waarde('Accu (+ = levert)',f.accuKW,'kW'),waarde('Chemisch brandstofvermogen',f.fuelKW,'kW')
  ];
  return [
    waarde('Werkelijke snelheid',f.snelheid,'km/h'),waarde('Motortoerental',f.rpm,'omw/min',0),
    waarde('Motorkoppel (+ = aandrijven)',f.motorNm,'Nm'),waarde('Accu (+ = levert)',f.accuKW,'kW'),
    waarde('Na inverter (+ = aandrijven)',f.inverterKW,'kW'),waarde('Motoras (+ = aandrijven)',f.asKW,'kW'),
    waarde('Wielen (+ = aandrijven)',f.wielKW,'kW'),waarde('Hulpverbruik',f.hulpKW,'kW')
  ];
}

const wh = (t,s) => waarde(t, s * 1000, 'Wh', 2);
export function ritmeter(f) {
  const s=f.totaal;
  const netto = s.uit-s.accuIn;
  return [
    waarde('Afgelegd',f.afstand,'km',3),waarde('Laadstand',f.soc,'%',2),
    wh('Bruto uit accu',s.uit),wh('Terug op bus door remmen',s.terug),wh('Opgeslagen door remmen',s.opgeslagenRem),
    wh('Netto afname accu',netto),wh('Warmte door remschijven',s.schijf),wh('Lucht + rol',s.weg),
    wh('Hulpverbruik',s.hulp),wh('Omzettingsverlies',s.verlies),
    ...(f.afstand >= 0.02 ? [waarde('Netto accuverbruik in deze rit',netto/f.afstand*100,'kWh/100 km',2)] : [])
  ];
}

export function vergelijkHybride(model, tijd) {
  return Object.entries(model.vergelijking).map(([id, r]) => {
    const f=r.frames[tijd];
    return [hybrides[id].naam, `${n(r.accu)} kWh`, `${n(f.totaal.brandstof/8.8,3)} L`,
      `${n((f.totaal.uit-f.totaal.accuIn)*1000,1)} Wh`, `${n(f.soc,2)}%`, `${n(f.afstand,3)} km`];
  });
}
