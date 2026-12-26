/* Brug onder vuur — levels. Speelveld 960 × 540 beeldpunten, raster 40.
   links/rechts = rand van de oevers, dek = hoogte van de weg, ankers = vaste punten (scharnieren in de rots).
   golf = voertuigen in volgorde; wacht = seconden tussen twee voertuigen. Tekst op taalniveau B1. */
window.BR = {
  voertuigen: {
    fiets:   { naam: 'fiets',       last: 20,  lengte: 22, v: 70, geld: 40,  kleur: '#5dff8f' },
    auto:    { naam: 'auto',        last: 140, lengte: 40, v: 80, geld: 90,  kleur: '#3ee8ff' },
    bus:     { naam: 'bus',         last: 260, lengte: 64, v: 62, geld: 150, kleur: '#ffd23f' },
    vracht:  { naam: 'vrachtwagen', last: 440, lengte: 76, v: 55, geld: 240, kleur: '#ff9b3d' },
    tank:    { naam: 'zwaar transport',        last: 760, lengte: 70, v: 40, geld: 500, kleur: '#b38cff' }
  },
  /* Proefklus: de eerste kennismaking. Eén kleine overspanning, geen klok, licht verkeer (een bus op het eind). */
  proef: {
    naam: 'Het slootje', proef: true, links: 400, rechts: 560, dek: 320, budget: 900, bouwtijd: Infinity,
    ankers: [[400, 320], [400, 400], [560, 320], [560, 400]],
    golf: ['fiets', 'auto', 'bus'], wacht: 2.6,
    uitleg: 'Leg een wegdek van oever naar oever, in twee stukken. Zet er een schoor onder vanaf een laag anker: zo maak je een driehoek.',
    tip: 'Sleep vanaf een geel anker of tik eerst op het anker en dan op het eindpunt. Er loopt geen klok.'
  },
  levels: [
    {
      naam: 'De beek', links: 320, rechts: 640, dek: 320, budget: 1400, bouwtijd: 45,
      ankers: [[320, 320], [320, 400], [640, 320], [640, 400]],
      golf: ['fiets', 'fiets', 'auto', 'fiets', 'auto', 'auto', 'auto'], wacht: 3.2,
      uitleg: 'Leg een wegdek van oever naar oever. Een plat wegdek zakt door! Zet er schoren onder vanaf de lage ankers: driehoeken zijn stevig.',
      tip: 'Sleep van een anker of knoop naar een rasterpunt. Blauw = trek (uitgerekt), rood = druk (ingedrukt).'
    },
    {
      naam: 'De rivier', links: 240, rechts: 720, dek: 320, budget: 2600, bouwtijd: 60,
      ankers: [[240, 320], [240, 440], [720, 320], [720, 440], [480, 480]],
      golf: ['auto', 'auto', 'bus', 'auto', 'bus', 'vracht', 'auto', 'bus', 'vracht'], wacht: 3.4,
      uitleg: 'Breder water. In het midden ligt een rots met een anker: gebruik die als pijler. Hout is goedkoop maar zwakker, staal is sterk maar duur.',
      tip: 'Kijk welke staven rood of blauw kleuren als er een bus overheen rijdt. Versterk ze met staal.'
    },
    {
      naam: 'De kloof', links: 200, rechts: 760, dek: 300, budget: 3600, bouwtijd: 75,
      ankers: [[200, 300], [200, 420], [760, 300], [760, 420], [200, 100], [760, 100]],
      golf: ['auto', 'bus', 'auto', 'vracht', 'bus', 'vracht', 'auto', 'vracht', 'tank'], wacht: 3.6,
      uitleg: 'Diep en breed, zonder pijler. Hoog op de rotsen zitten ankers voor kabels. Een kabel neemt alleen trek op: hang je wegdek eraan op, zoals bij een tuibrug.',
      tip: 'Kabels mogen lang zijn (8 rastervakjes). Op het eind komt er zwaar transport: een dieplader met een graafmachine!'
    }
  ]
};
