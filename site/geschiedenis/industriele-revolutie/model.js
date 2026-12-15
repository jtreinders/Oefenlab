export const firstYear = 1780;
export const lastYear = 1900;

export const presets = {
  basis: {name:'Textielstad',mechanisation:45,investment:50,housing:48,transport:'canal',law:'weak'},
  spoor: {name:'Spoor en fabrieken',mechanisation:80,investment:75,housing:48,transport:'rail',law:'weak'},
  wonen: {name:'Woningbouw en toezicht',mechanisation:45,investment:50,housing:85,transport:'canal',law:'strict'}
};

export const transports = {
  road:{name:'Weg en wagen',access:.86,cost:130,year:1780},
  canal:{name:'Kanaalvaart',access:1.04,cost:100,year:1780},
  rail:{name:'Spoorlijn (Groot-Brittannië vanaf 1830, Enschede vanaf 1866)',access:1.28,cost:72,year:1830}
};

export const laws = {
  weak:{name:'Weinig toezicht',strength:0},
  factory:{name:'Fabriekswet met beperkt toezicht',strength:.55},
  strict:{name:'Fabriekswet met sterker toezicht',strength:.9}
};

export const initialCity = {
  year:firstYear,population:4200,rural:7200,urbanisation:37,factories:3,
  homes:900,jobs:420,output:100,wage:100,realWage:100,rent:100,children:150,
  overcrowding:0,shipping:100,migration:0
};

// Twee steden met eigen startwaarden en ijkjaren. Bronnen: zie Voor de docent (app.js) en de README in
// bronnen/geschiedenis-ontwikkelronde. Enschede: late industrialisatie (eerste stoomspinnerij in Twente 1830,
// fabrieken vooral na 1850), spoor vanaf 1866, Kinderwetje 1874 zonder inspectie, arbeidsinspectie vanaf 1890.
export const steden = {
  brits:{name:'Britse textielstad (zoals Manchester)',short:'Britse textielstad',initial:initialCity,
    railYear:1830,lawYear:1835,inspectionYear:1835,lawCap:1,steamYear:firstYear,factoryYear:firstYear,early:1,late:1,minMigration:-280,childShare:.25,
    fallback:'canal'},
  twente:{name:'Enschede in Twente',short:'Enschede',
    initial:{year:firstYear,population:8300,rural:26000,urbanisation:24,factories:0,homes:1700,jobs:0,output:100,wage:100,
      realWage:100,rent:100,children:0,overcrowding:0,shipping:130,migration:0},
    railYear:1866,lawYear:1875,inspectionYear:1890,lawCap:.3,steamYear:1830,factoryYear:1850,early:.5,late:1.5,minMigration:0,childShare:.3,
    fallback:'road'}
};
export const stadVan = settings => steden[settings?.stad] ?? steden.brits;

const clamp = (x, min, max) => Math.min(max, Math.max(min, x));

/** Werkt het transport echt in dit jaar? Spoor pas vanaf het spoorjaar van de stad. */
export function activeTransport(settings, year) {
  const stad = stadVan(settings);
  const requested = transports[settings.transport];
  const from = requested === transports.rail ? stad.railYear : requested.year;
  if (year >= from) return requested;
  return settings.transport === 'road' ? transports.road : transports[stad.fallback];
}

/** Hoe sterk werkt de wet tegen kinderarbeid? Zonder inspectie blijft het effect beperkt (lawCap). */
export function enforcementIn(settings, year) {
  const stad = stadVan(settings);
  const strength = laws[settings.law].strength;
  if (year >= stad.inspectionYear) return strength;
  if (year >= stad.lawYear) return Math.min(strength,stad.lawCap);
  return 0;
}

export function grow(city, settings) {
  if (city.year >= lastYear) return city;
  const stad = stadVan(settings);
  const year = city.year + 5;
  const transport = activeTransport(settings,year);
  const enforcement = enforcementIn(settings,year);
  const machines = year >= stad.steamYear ? settings.mechanisation / 100 : 0;
  const expansion = settings.investment / 100;
  const pace = year >= stad.factoryYear ? stad.late : year >= stad.steamYear ? stad.early : stad.early/3;
  const factories = city.factories + Math.round((.25 + expansion * 3.2) * transport.access * pace);
  const jobs = Math.round(factories * (170 - machines * 75));
  const output = Math.round(jobs * (1 + machines * 2.2) * transport.access / 7.3);
  const migration = Math.round(clamp((jobs - city.population * .07) * .5, stad.minMigration, city.rural * .1));
  const rural = Math.max(1000,Math.round(city.rural * 1.012 - migration));
  const population = Math.round(city.population * 1.025 + migration);
  const homes = city.homes + Math.round(10 + settings.housing * (1 + factories / 32));
  const overcrowding = Math.max(0, Math.round((1 - homes * 5 / population) * 100));
  const rent = Math.round(100 + overcrowding * 2.2);
  const wage = Math.round(100 + clamp((jobs / population - .10) * 410, -25, 115));
  const realWage = Math.round(wage / (.66 + .34 * rent / 100));
  const children = Math.round(jobs * (stad.childShare + overcrowding / 380) * (1 - enforcement));
  return {year,population,rural,urbanisation:Math.round(population/(population+rural)*100),
    factories,jobs,output,homes,overcrowding,wage,realWage,rent,children,shipping:transport.cost,migration};
}

export function simulate(settings, year) {
  const history = [stadVan(settings).initial];
  while (history.at(-1).year < Math.min(year,lastYear)) {
    history.push(grow(history.at(-1),settings));
  }
  return history;
}

export const historical = [
  [1780,'Mechanisatie','Aan het einde van de achttiende eeuw veranderden nieuwe spinmachines de Britse textielproductie. Fabrieken concentreerden machines en arbeiders op één plek.','science-mill'],
  [1830,'Stoomspinnerij in Twente','In Almelo opende de eerste stoomspinnerij van Twente. In 1835 volgde de Enschedese katoenspinnerij. De meeste Twentse wevers werkten toen nog thuis.','mip-enschede'],
  [1830,'Spoorweg','De Liverpool and Manchester Railway ging in 1830 open. De lijn vervoerde passagiers en goederen tussen een haven en een industriestad.','science-rail'],
  [1833,'Britse Factory Act','Voor veel textielfabrieken verbood de wet werk door kinderen jonger dan negen. Voor oudere kinderen golden maxima voor werktijd. Inspecteurs moesten de wet handhaven.','parliament'],
  [1842,'Britse Mines Act','De Britse wet verbood ondergronds mijnwerk voor vrouwen en meisjes en voor jongens onder de tien. Dit lab rekent alleen met fabrieksarbeid.','mines'],
  [1866,'Spoor naar Enschede','De spoorlijn Zutphen–Hengelo–Enschede ging op 1 juli 1866 open. In Groot-Brittannië reden toen al ruim dertig jaar treinen.','mip-twente'],
  [1874,'Kinderwetje van Van Houten','In Nederland kwam een verbod op fabrieksarbeid onder twaalf jaar. Landarbeid en huishoudelijk werk vielen buiten het verbod. Er kwam geen toezicht op de naleving.','canon-kinder'],
  [1889,'Arbeidswet','De Arbeidswet beperkte de werktijden van kinderen en vrouwen. Vanaf 1890 controleerde de arbeidsinspectie of fabrieken zich aan de wet hielden.','cbs-kinderwet'],
  [1900,'Nederlandse Leerplichtwet','De Leerplichtwet werd in 1900 aangenomen en trad in 1901 in werking. Onderwijs en arbeidswetgeving hadden elk een eigen rol.','canon-kinder']
];
