// Echte historische atlaskaarten bij drie peiljaren (W.R. Shepherd, Historical Atlas, uitgave 1926, publiek domein).
// Scans: Perry-Castañeda Library, University of Texas. Verkleind tot 2000 px breed; zie
// bronnen/geschiedenis-ontwikkelronde/kaartdata/README.md.
export const atlasBron = ['Perry-Castañeda Library · Shepherd, Historical Atlas','https://maps.lib.utexas.edu/maps/historical/history_shepherd_1923.html'];

export const oudeKaarten = {
  125: {
    bestand:'oude-kaarten/shepherd-125.jpg', breed:2000, hoog:1563,
    titel:'Reference Map of the European Provinces of the Roman Empire',
    vertaling:'Overzichtskaart van de Europese provincies van het Romeinse Rijk',
    opdracht:'Zoek de Rijn (Rhine R.) en Nijmegen (Noviomagus, in het kaartje rechtsboven). Vergelijk de grens van het rijk met de lijn op onze kaart.',
    paginas:'p. 38-39'
  },
  1000: {
    bestand:'oude-kaarten/shepherd-1000.jpg', breed:2000, hoog:1533,
    titel:'Europe and the Byzantine Empire about 1000',
    vertaling:'Europa en het Byzantijnse Rijk rond 1000',
    opdracht:'Zoek Utrecht en Vlaanderen (Flanders). Vergelijk de grens tussen Francia en het rijk (Roman Empire) met de grens tussen West-Francië en het Ottoonse rijk op onze kaart.',
    paginas:'p. 58-59'
  },
  1648: {
    bestand:'oude-kaarten/shepherd-1648.jpg', breed:2000, hoog:1625,
    titel:'Central Europe about 1648',
    vertaling:'Midden-Europa rond 1648',
    opdracht:'Zoek de Republiek (United Netherlands) en de Spaanse Nederlanden (Spanish Netherlands). Vergelijk hun grens met de grens op onze kaart.',
    paginas:'p. 122-123'
  }
};

export const bronregel = kaart => `W.R. Shepherd, Historical Atlas (1926), ${kaart.paginas}; scan Perry-Castañeda Library, University of Texas; publiek domein`;
export const waarschuwing = 'Oude atlassen gebruiken Engelse namen. Ze tekenen soms andere grenzen dan nieuwer onderzoek.';
