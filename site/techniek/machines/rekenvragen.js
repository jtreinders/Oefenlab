const pick = values => values[Math.floor(Math.random()*values.length)];
const exercise = (prompt, answer, unit, feedback, tolerance = 0.051) =>
  ({prompt,answer,unit,feedback,tolerance,level:2});

export const pumpCalculations = {
  centrifugaalpomp:()=>{
    const pressure=pick([120,160,200]), flow=pick([2,3,4]);
    return exercise(`De pomp levert ${pressure} kPa bij ${flow} L/s. Bereken het hydraulisch vermogen.`,
      pressure*flow,'W','Vermenigvuldig het drukverschil in Pa met het debiet in m³/s.');
  },
  tandwielpomp:()=>{
    const rpm=pick([900,1200,1800]), volume=pick([10,16,24]);
    return exercise(`Bereken het ideale debiet bij ${rpm} omw/min en ${volume} cm³/omw.`,
      rpm*volume/1000,'L/min','Vermenigvuldig toerental met verdringing. Eén liter is 1000 cm³.');
  },
  zuigerpomp:()=>{
    const volume=pick([40,65,90]), strokes=pick([60,80,120]);
    return exercise(`Bereken het gemiddelde debiet bij ${volume} mL per slag en ${strokes} slagen/min.`,
      volume*strokes/1000,'L/min','Slagvolume maal slagfrequentie geeft mL/min. Deel door 1000.');
  },
  membraanpomp:()=>{
    const volume=pick([3,5,9]), flow=pick([0.75,1,1.5]);
    return exercise(`Een doseerpomp moet ${volume} L verpompen bij een gemiddelde van ${flow.toLocaleString('nl-NL')} L/min. Bereken de tijd.`,
      volume/flow,'min','Deel het gevraagde volume door het debiet.');
  },
  cavitatie:()=>{
    const required=pick([2.5,3,3.8]), available=pick([4,4.5,5.6]);
    return exercise(`NPSH beschikbaar is ${available.toLocaleString('nl-NL')} m en de vereiste NPSH is ${required.toLocaleString('nl-NL')} m. Bereken de marge.`,
      available-required,'m','Trek de vereiste hoogte af van de beschikbare hoogte.');
  },
  pompkarakteristieken:()=>{
    const flow=pick([10,15,20]), resistance=pick([0.02,0.04,0.08]);
    return exercise(`De leidingweerstand is ${resistance.toLocaleString('nl-NL')} m/(m³/h)². Bereken de opvoerhoogte van het systeem bij ${flow} m³/h.`,
      resistance*flow**2,'m','Gebruik H = k × Q² en houd Q in m³/h.');
  }
};

export const airCalculations = {
  compressor:()=>{
    const gauge=pick([3,5,7]);
    return exercise(`De persmanometer geeft ${gauge} bar overdruk. Bereken de absolute druk bij 1,01 bar omgevingsdruk.`,
      gauge+1.01,'bar absoluut','Tel de omgevingsdruk op bij de overdruk.',0.006);
  },
  persluchtbehandeling:()=>{
    const use=pick([180,250,360]), leak=pick([25,40,65]);
    return exercise(`De machine vraagt ${use} L/min vrije lucht en een lek vraagt ${leak} L/min. Bereken de totale vraag.`,
      use+leak,'L/min','Tel het verbruik en de lekstroom op.');
  },
  cilinders:()=>{
    const pressure=pick([4,5,6]), area=pick([12,18,24]);
    return exercise(`De stangzijde heeft ${area} cm² effectief oppervlak. Bereken de ideale intrekkracht bij ${pressure} bar overdruk en vrije uitlaat aan de bodemzijde.`,
      10*pressure*area,'N','Een bar op één cm² geeft 10 N.');
  },
  vacuum:()=>{
    const pressure=pick([30,45,65]), area=pick([10,20,36]);
    return exercise(`Een nap heeft ${area} cm² effectief oppervlak. Bereken de theoretische houdkracht bij ${pressure} kPa drukverschil.`,
      pressure*area/10,'N','Zet kPa om in Pa en cm² in m². Vermenigvuldig de twee.');
  }
};

export const turbineCalculations = {
  stoomturbine:()=>{
    const flow=pick([7,12,16]), drop=pick([250,340,525]);
    return exercise(`Er stroomt ${flow} kg/s stoom door de turbine. De enthalpie daalt ${drop} kJ/kg. Bereken het ideale uitgaande asvermogen voor deze enthalpiedaling.`,
      flow*drop,'kW','Vermenigvuldig kg/s met kJ/kg. Eén kJ per seconde is 1 kW.');
  },
  gasturbine:()=>{
    const power=pick([32,45,62]), consumption=pick([12,16,20]);
    return exercise(`Een turbine levert ${power} MW aan de as. De compressor vraagt ${consumption} MW. Bereken het netto asvermogen.`,
      power-consumption,'MW','Trek de arbeid per seconde van de compressor af.');
  },
  straalmotor:()=>{
    const flow=pick([24,36,54]), dv=pick([200,250,300]);
    return exercise(`De straalmotor versnelt ${flow} kg/s kernlucht met ${dv} m/s. Bereken de stuwkracht. Verwaarloos brandstofmassa en drukstuwkracht.`,
      flow*dv/1000,'kN','Vermenigvuldig massastroom en snelheidsverschil en deel door 1000.');
  },
  turboprop:()=>{
    const input=pick([480,750,900]), eta=pick([92,94,96]);
    return exercise(`De reductiekast krijgt ${input} kW. Het mechanisch rendement is ${eta}%. Hoeveel kW gaat naar de propelleras?`,
      input*eta/100,'kW','Vermenigvuldig het ingaande vermogen met het rendement als fractie.');
  },
  waterturbines:()=>{
    const head=pick([4,20,80]), flow=pick([2,5,8]);
    return exercise(`Bereken het hydraulisch vermogen bij ${head} m verval en ${flow} m³/s. Neem ρ = 1000 kg/m³ en g = 9,81 m/s².`,
      9.81*head*flow,'kW','Gebruik ρgQH voor watt en deel door 1000.',0.1);
  },
  centrales:()=>{
    const input=pick([100,160,250]), eta=pick([32,40,48]);
    return exercise(`Een centrale ontvangt ${input} MW en heeft ${eta}% rendement. Bereken het afgevoerde vermogen in warmte en overige verliezen.`,
      input*(1-eta/100),'MW','Trek het elektrisch vermogen af van het ingaande vermogen.');
  }
};
