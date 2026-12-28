// Lab "Verleden tijd: sterke werkwoorden". Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import boom from './schema-werkwoordspelling.js';
import HULP from './hulp/verleden-tijd-sterk.js';

export default {
  hulp: HULP,
  titel: 'Verleden tijd: sterke werkwoorden',
  regels: {
    ev: 'Sterk werkwoord, <b>enkelvoud</b>: de klank verandert. Schrijf de vorm <b>zo kort mogelijk</b>, zonder -de of -te.',
    mv: 'Sterk werkwoord, <b>meervoud</b>: de klank verandert en er komt <b>-en</b> achter. Gebruik alleen dubbele letters als je ze nodig hebt voor de klank.',
    dt: 'Sterk werkwoord, enkelvoud. Luister naar het <b>meervoud</b>: hoor je daar een d of t (werden, verlieten)? Dan schrijf je die ook in het enkelvoud: <b>werd, verliet</b>.'
  },
  uitleg: {
    wat: 'Een <b>sterk</b> werkwoord verandert van klank in de verleden tijd: <i>kijken → keek</i>. Er is geen vaste regel voor de nieuwe klank. Daarom leer je de vormen. Voor de spelling geldt: schrijf de vorm <b>zo kort mogelijk</b>.',
    tabel: [['hele werkwoord', 'enkelvoud', 'meervoud'], ['kijken', 'keek', 'keken'], ['schrikken', 'schrok', 'schrokken'], ['verlaten', 'verliet', 'verlieten'], ['worden', 'werd', 'werden']],
    stappen: ['Zet het werkwoord in de verleden tijd: hoe klinkt het? <i>Ik kijk → ik keek</i>.', 'Schrijf het enkelvoud zo kort mogelijk, zonder -de of -te.', 'Meervoud? Zet er -en achter: <i>keek → keken</i>. Gebruik alleen een dubbele letter als je die nodig hebt voor de klank: <i>schrok → schrokken</i>.', 'Twijfel je bij het enkelvoud over een d of t aan het eind? Luister naar het meervoud: <i>werden → werd</i>.'],
    letop: ['Sterke werkwoorden krijgen nooit -de of -te: <i>ik liep</i>, niet <i>ik loopte</i>.', 'Bij <i>jij</i> en <i>hij</i> komt er in de verleden tijd geen t bij: <i>jij liep, hij las</i>.', 'Twijfel je over de vorm? Kijk in een woordenboek.'],
    voorbeelden: [
      { id: 'vb-keek', zin: 'Gisteren [keek] ik naar de sterren.', tekst: 'Kijken → <b>keek</b>. Kort geschreven, zonder -de of -te.' },
      { id: 'vb-keken', zin: 'Wij [keken] naar een film.', tekst: 'Meervoud: <b>keken</b>. De ee wordt e, want de lettergreep eindigt op de klinker: ke-ken.' },
      { id: 'vb-schrok', zin: 'Ik [schrok] van de knal.', tekst: 'Schrikken → <b>schrok</b>. In het enkelvoud één k.' },
      { id: 'vb-schrokken', zin: 'Zij [schrokken] allemaal.', tekst: 'Meervoud: <b>schrokken</b>. Hier zijn twee k’s nodig voor de korte o.' },
      { id: 'vb-werd', zin: 'Hij [werd] boos.', tekst: 'Je hoort een t, maar het meervoud is <i>werden</i>. Daarom schrijf je <b>werd</b>.' }
    ],
    boom
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk werkwoord is sterk?', vraag: 'Klik het sterke werkwoord in de verleden tijd aan.', hint: 'Een sterk werkwoord verandert van klank en heeft geen -de of -te.',
      zinnen: ['Gisteren [reed] ik met de trein.||ev', 'De kinderen [sprongen] in het water.||mv', 'Mijn zus [zong] in een koor.||ev', 'Wij [aten] pannenkoeken.||mv', 'De bal [viel] in de sloot.||ev', 'Hij [schreef] een gedicht.||ev', 'Jullie [bleven] lang op het feest.||mv', 'De hond [beet] in mijn schoen.||ev', 'Ik [vond] mijn sleutels terug.||dt', 'Zij [lazen] een strip.||mv', 'Het vliegtuig [vloog] naar Spanje.||ev', 'Ik [stond] voor de deur.||dt', 'De jongens [wonnen] de beker.||mv', 'Mijn opa [droeg] een hoed.||ev', 'Wij [zwommen] in zee.||mv', 'Zij [koos] de rode jas.||ev', 'Hij [werd] dertien.||dt', 'De vogels [vlogen] naar het zuiden.||mv', 'Ik [sliep] tot tien uur.||ev', 'De leraar [sprak] heel zacht.||ev', 'Wij [gingen] naar de bioscoop.||mv', 'Het [vroor] vannacht.||ev', 'Zij [hield] van paarden.||dt', 'De kinderen [liepen] snel door de gang.||mv'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm is goed?', hint: 'Schrijf zo kort mogelijk. Twijfel je over d of t? Luister naar het meervoud.',
      zinnen: ['Gisteren ___ ik een film. (kijken)|keek|ev|keek,keekte,kijkte', 'Wij ___ een film. (kijken)|keken|mv|keken,keeken,kekken', 'Ik ___ van het harde geluid. (schrikken)|schrok|ev|schrokt,schrok,schrikte', 'De kinderen ___ van de spin. (schrikken)|schrokken|mv|schrokken,schrokenn,schroken', 'Hij ___ boos op zijn broer. (worden)|werd|dt|wert,werdt,werd', 'Zij ___ de klas zonder iets te zeggen. (verlaten)|verliet|dt|verliet,verlied,verlaatte', 'Ik ___ een lekker broodje. (eten)|at|ev|at,eette,att', 'Wij ___ een spannend boek. (lezen)|lazen|mv|lazen,lasen,leesden', 'De hond ___ de hele dag. (slapen)|sliep|ev|slaapte,sliepte,sliep', 'Hij ___ een mooie prijs. (winnen)|won|ev|won,wonn,winde', 'Zij ___ het spel. (winnen)|wonnen|mv|wonen,winden,wonnen', 'Ik ___ mijn tas. (vinden)|vond|dt|vond,vont,vondt', 'Mijn moeder ___ een brief. (schrijven)|schreef|ev|schreev,schrijfde,schreef', 'De vogels ___ weg. (vliegen)|vlogen|mv|vlogen,vloogen,vlogden', 'Ik ___ op het station. (staan)|stond|dt|stont,stondt,stond', 'Wij ___ in het zwembad. (zwemmen)|zwommen|mv|zwomen,zwommen,zwemden', 'Het meisje ___ van haar fiets. (vallen)|viel|ev|vielt,valde,viel', 'Hij ___ een groene trui. (dragen)|droeg|ev|droeg,droech,draagde', 'Zij ___ het mooiste cadeau. (kiezen)|koos|ev|koosde,koos,kiesde', 'De kinderen ___ op school. (blijven)|bleven|mv|bleven,bleefen,blijfden', 'Ik ___ mijn vriend een boek. (geven)|gaf|ev|gaaf,gaf,geefde', 'De jongen ___ hard. (roepen)|riep|ev|roepte,riep,riept', 'Wij ___ een ijsje. (nemen)|namen|mv|namen,naamen,nemden', 'De mensen ___ een uur in de rij. (staan)|stonden|mv|stondden,stonden,stonde'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de verleden tijd.', vraag: 'Typ de persoonsvorm in de verleden tijd.', hint: 'Hoe klinkt het werkwoord in de verleden tijd? Schrijf het zo kort mogelijk.',
      zinnen: ['Gisteren ___ ik naar de bakker. (lopen)|liep|ev', 'Wij ___ de hele dag in zee. (zwemmen)|zwommen|mv', 'Hij ___ een glas cola. (drinken)|dronk|ev', 'Zij ___ een lied op de radio. (zingen)|zong|ev', 'De kinderen ___ in de tuin. (zitten)|zaten|mv', 'Ik ___ in mijn bed. (liggen)|lag|ev', 'Mijn vader ___ de auto. (rijden)|reed|ev', 'Wij ___ naar huis. (gaan)|gingen|mv', 'Ik ___ in mijn vinger. (snijden)|sneed|ev', 'Zij ___ de deur. (sluiten)|sloot|ev', 'De honden ___ naar de kat. (kijken)|keken|mv', 'Hij ___ over het hek. (springen)|sprong|ev', 'Ik ___ de geur van appeltaart. (ruiken)|rook|ev', 'De spelers ___ de wedstrijd. (verliezen)|verloren|mv', 'Zij ___ mij met de som. (helpen)|hielp|ev', 'Ik ___ mijn huiswerk. (vergeten)|vergat|ev', 'De ruit ___ in stukken. (breken)|brak|ev', 'Wij ___ een kaart naar oma. (schrijven)|schreven|mv', 'Hij ___ veertien. (worden)|werd|dt', 'De les ___ om negen uur. (beginnen)|begon|ev', 'Zij ___ een vis in de vijver. (zien)|zag|ev', 'De jongens ___ een doelpunt. (schieten)|schoten|mv', 'Ik ___ de hele middag thuis. (blijven)|bleef|ev', 'Wij ___ allemaal een boek. (lezen)|lazen|mv'] }
  ]
};
