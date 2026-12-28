// Lab "Gebiedende wijs" (leerjaar 2). Eigen zinnen (geschreven voor Oefenlab, 2026). Zie taallab.js voor de notatie.
import HULP from './hulp/gebiedende-wijs.js';

export default {
  hulp: HULP,
  titel: 'Gebiedende wijs',
  regels: {
    gw: 'De gebiedende wijs is de <b>ik-vorm</b>: Kom! Lees! Pak je jas!',
    'gw-hou': 'Bij <i>houden</i> zijn <b>Houd</b> en <b>Hou</b> allebei goed: Houd je vast! en Hou je vast! Er komt geen t achter.',
    'gw-d': 'De ik-vorm eindigt op een <b>d</b>. De gebiedende wijs is de ik-vorm, <b>zonder t</b>: Word niet boos! Houd je vast!',
    'gw-u': 'Spreek je iemand met <b>u</b> aan, dan schrijf je <b>ik-vorm + t</b>: Komt u binnen. Neemt u plaats.',
    'gw-onr': 'Een paar werkwoorden hebben een eigen vorm: <b>Wees</b> (zijn) en <b>Heb</b> (hebben): Wees stil! Heb geduld!'
  },
  uitleg: {
    wat: '<b>Leerjaar 2.</b> Met de <b>gebiedende wijs</b> geef je een opdracht, een verzoek of een advies: <i>Kom hier! Pak je boek. Let goed op.</i> Er staat geen onderwerp bij. De gebiedende wijs is meestal gewoon de <b>ik-vorm</b>.',
    tabel: [['gewoon', 'ik-vorm', 'Kom hier!', 'Lees de vraag.'], ['ik-vorm op d', 'ik-vorm, geen t', 'Word niet boos!', 'Houd je vast!'], ['met u', 'ik-vorm + t', 'Komt u binnen.', 'Neemt u plaats.'], ['zijn en hebben', 'eigen vorm', 'Wees stil!', 'Heb geduld!']],
    stappen: ['Is de zin een opdracht of verzoek zonder onderwerp? Dan staat er een gebiedende wijs, meestal vooraan.', 'Bepaal de ik-vorm: wat zeg je na <i>ik</i>? Ik kom, ik word, ik houd.', 'Schrijf de ik-vorm. Ook als die op een d eindigt: <i>Word, Houd, Vind</i>.', 'Staat er <i>u</i> achter het werkwoord? Dan ik-vorm + t: <i>Komt u, Wordt u</i>.'],
    letop: ['<i>Zijn</i> wordt <b>Wees</b>: Wees voorzichtig! <i>Hebben</i> wordt <b>Heb</b>: Heb geduld!', 'Met u: ik-vorm + t. Eindigt de ik-vorm al op een t, dan komt er geen t bij: <i>Wacht u maar even.</i>', 'Een vraag met jij of je is geen gebiedende wijs: <i>Vind jij het leuk?</i> Daar is <i>vind</i> de persoonsvorm.', 'Na een gebiedende wijs zet je een uitroepteken of een punt.', 'Bij <i>houden</i> mag je ook <b>Hou</b> schrijven: <i>Hou je vast!</i> Houd en Hou zijn allebei goed.'],
    voorbeelden: [
      { id: 'vb-kom', zin: '[Kom] even hier!', tekst: 'Een opdracht zonder onderwerp. Ik-vorm: <b>Kom</b>.' },
      { id: 'vb-word', zin: '[Word] niet boos, het was een grapje.', tekst: 'Ik-vorm <i>word</i>. In de gebiedende wijs komt er geen t bij: <b>Word</b>.' },
      { id: 'vb-komt', zin: '[Komt] u maar binnen.', tekst: 'Met <i>u</i>: ik-vorm + t. Dus <b>Komt</b>.' },
      { id: 'vb-wees', zin: '[Wees] voorzichtig op de fiets.', tekst: '<i>Zijn</i> heeft een eigen vorm: <b>Wees</b>.' },
      { id: 'vb-houd', zin: '[Houd] je goed vast.', tekst: 'Ik-vorm <i>houd</i>, zonder t: <b>Houd</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Welk woord is de gebiedende wijs?', vraag: 'Klik de gebiedende wijs aan.', hint: 'Zoek het werkwoord waarmee iemand een opdracht krijgt. Het staat meestal vooraan.',
      zinnen: ['[Kom] even hier!||gw', '[Pak] je jas, het regent.||gw', '[Word] niet boos, het was een grapje.||gw-d', '[Komt] u maar binnen.||gw-u', '[Wees] voorzichtig op de fiets.||gw-onr', '[Doe] de deur dicht, alsjeblieft.||gw', '[Neemt] u plaats.||gw-u', '[Lees] de vraag eerst goed.||gw', 'Hé Sem, [let] even op!||gw', '[Ga] maar vast zitten.||gw', '[Heb] geduld, de bus komt zo.||gw-onr', '[Schrijf] je naam bovenaan.||gw', '[Houd] je vast, we gaan rijden.||gw-d', 'Mama, [kijk] eens wat ik heb gemaakt!||gw', '[Gaat] u maar zitten, mevrouw.||gw-u', '[Antwoord] in hele zinnen.||gw-d', '[Zet] je telefoon op stil.||gw', '[Stop] met praten en luister.||gw', '[Blijf] even staan!||gw', '[Vul] de lege plekken in.||gw', '[Belt] u ons gerust als u vragen heeft.||gw-u'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de goede vorm.', vraag: 'Welke vorm is goed?', hint: 'Gebiedende wijs = ik-vorm. Met u: ik-vorm + t. Zijn → Wees, hebben → Heb.',
      zinnen: ['___ even naar me! (luisteren)|Luister|gw|Luister,Luistert,Luisteren', '___ niet zo bang! (worden)|Word|gw-d|Wordt,Word,Worden', '___ u maar binnen. (komen)|Komt|gw-u|Komt,Kom,Komen', '___ rustig! (zijn)|Wees|gw-onr|Ben,Is,Wees', '___ de deur even open. (doen)|Doe|gw|Doet,Doe,Doen', '___ je fiets tegen de muur. (zetten)|Zet|gw|Zet,Zett,Zetten', '___ u plaats. (nemen)|Neemt|gw-u|Neem,Nemen,Neemt', '___ het boek even vast. (houden)|Houd|gw-d|Houdt,Houden,Houd', '___ geduld met je broertje. (hebben)|Heb|gw-onr|Hebt,Heeft,Heb', '___ het antwoord op. (schrijven)|Schrijf|gw|Schrijft,Schrijven,Schrijf', '___ goed op de weg. (letten)|Let|gw|Let,Lett,Letten', '___ u ons morgen. (bellen)|Belt|gw-u|Belt,Bel,Bellen', '___ niet zo hard! (rennen)|Ren|gw|Ren,Rent,Rennen', '___ even of je alles hebt. (kijken)|Kijk|gw|Kijk,Kijkt,Kijken', '___ je kamer op. (ruimen)|Ruim|gw|Ruimt,Ruim,Ruimen', '___ eerlijk tegen elkaar. (zijn)|Wees|gw-onr|Zijn,Bent,Wees', '___ u uw jas maar aan de kapstok. (hangen)|Hangt|gw-u|Hang,Hangen,Hangt', '___ niet ongerust. (worden)|Word|gw-d|Wordt,Word,Worden', '___ de bladzijde om. (slaan)|Sla|gw|Sla,Slaat,Slaan', '___ maar vast. (beginnen)|Begin|gw|Begin,Begint,Beginnen', '___ het raam dicht. (doen)|Doe|gw|Doe,Doet,Doen'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf de gebiedende wijs.', vraag: 'Typ de gebiedende wijs.', hint: 'Gebiedende wijs = ik-vorm. Met u: ik-vorm + t. Zijn → Wees, hebben → Heb.',
      zinnen: ['___ even hier! (komen)|Kom|gw', '___ niet bang! (zijn)|Wees|gw-onr', '___ u maar door. (lopen)|Loopt|gw-u', '___ de vraag hardop. (lezen)|Lees|gw', '___ je vast! (houden)|Houd/Hou|gw-hou', '___ niet boos! (worden)|Word|gw-d', '___ je handen voor het eten. (wassen)|Was|gw', '___ u even uw naam op. (schrijven)|Schrijft|gw-u', '___ je telefoon weg. (leggen)|Leg|gw', '___ goed naar de uitleg. (luisteren)|Luister|gw', '___ de deur voor je opa open. (houden)|Houd/Hou|gw-hou', '___ geduld! (hebben)|Heb|gw-onr', '___ u maar plaats. (nemen)|Neemt|gw-u', '___ de zin af. (maken)|Maak|gw', '___ niet zo stil! (zijn)|Wees|gw-onr', '___ op het groene licht. (wachten)|Wacht|gw', '___ maar rustig adem. (halen)|Haal|gw', '___ u gerust. (bellen)|Belt|gw-u', '___ de woorden in het goede vak. (zetten)|Zet|gw', '___ even wat je ziet. (vertellen)|Vertel|gw', '___ altijd je helm. (dragen)|Draag|gw', '___ in hele zinnen. (antwoorden)|Antwoord|gw-d'] }
  ]
};
