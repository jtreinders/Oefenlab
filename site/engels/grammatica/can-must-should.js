// Lab "can, must, should". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
import HULP from './hulp/can-must-should.js';

export default {
  hulp: HULP,
  titel: 'can, must, should',
  regels: {
    can: '<b>Can</b> = kunnen of mogen.', cant: '<b>Can\'t</b> = niet kunnen of niet mogen.',
    must: '<b>Must</b> = moeten: het is echt nodig of verplicht.', mustnt: '<b>Mustn\'t</b> = niet mogen: het is verboden.',
    should: '<b>Should</b> = zou moeten: een advies.', shouldnt: '<b>Shouldn\'t</b> = zou niet moeten: het is geen goed idee.'
  },
  uitleg: {
    wat: '<b>Can</b>, <b>must</b> en <b>should</b> zijn hulpwerkwoorden. Ze zeggen of iets kan, moet of verstandig is. Ze zijn voor alle personen gelijk, en er komt het hele werkwoord achter.',
    tabel: [['can', 'kunnen, mogen', 'I <b>can</b> swim.'], ['can\'t', 'niet kunnen, niet mogen', 'She <b>can\'t</b> come.'], ['must', 'moeten', 'You <b>must</b> stop.'], ['mustn\'t', 'niet mogen (verboden)', 'You <b>mustn\'t</b> run here.'], ['should', 'zou moeten (advies)', 'You <b>should</b> sleep more.'], ['shouldn\'t', 'zou niet moeten', 'You <b>shouldn\'t</b> eat so fast.']],
    stappen: ['Wat wil de zin zeggen: kunnen, moeten of een advies?', 'Is het een ontkenning? Zet <b>n\'t</b> erachter.', 'Zet het hele werkwoord erachter, zonder <i>to</i> en zonder -s.'],
    letop: ['Geen -s bij he, she, it: <i lang="en">she can swim</i>.', 'Geen <i>to</i> erachter: <i lang="en">I must go</i>, niet <i>I must to go</i>.', '<i>Mustn\'t</i> betekent <b>niet mogen</b>, niet <i>niet hoeven</i>.'],
    voorbeelden: [
      { id: 'vb-can', zin: 'I [can] swim.', tekst: '<b>Can</b>: ik kan zwemmen.' },
      { id: 'vb-must', zin: 'You [must] wear a helmet.', tekst: '<b>Must</b>: het is verplicht.' },
      { id: 'vb-should', zin: 'You [should] go to bed early.', tekst: '<b>Should</b>: een advies.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek het hulpwerkwoord.', vraag: 'Klik <i>can</i>, <i>must</i> of <i>should</i> aan (ook met <i>n\'t</i>).', hint: 'Het staat direct achter het onderwerp, vóór het werkwoord.',
      zinnen: ['I [can] swim.||can', 'You [must] wear a helmet.||must', 'You [should] go to bed early.||should', 'She [can\'t] come tonight.||cant', 'You [mustn\'t] run in the hall.||mustnt', 'He [shouldn\'t] eat so much sugar.||shouldnt', 'We [can] play outside.||can', 'I [must] finish my homework.||must', 'They [should] ask the teacher.||should', 'My dog [can\'t] climb trees.||cant', 'You [mustn\'t] use your phone in class.||mustnt', 'We [shouldn\'t] be late.||shouldnt', 'Tom [can] speak three languages.||can', 'Students [must] be on time.||must', 'You [should] drink more water.||should', 'I [can\'t] find my keys.||cant', 'You [mustn\'t] touch that.||mustnt', 'She [shouldn\'t] go out alone.||shouldnt', 'Birds [can] fly.||can', 'We [must] leave now.||must'] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies het goede hulpwerkwoord.', vraag: 'Welk woord past? De betekenis staat tussen haakjes.', hint: 'Kunnen: can. Moeten: must. Advies: should. Ontkenning: met n\'t.',
      zinnen: ['I ___ ride a bike. (kan)|can|can|can,must,should', 'You ___ stop at a red light. (moet)|must|must|can,must,should', 'You ___ see a doctor. (advies)|should|should|can,must,should', 'She ___ swim. (kan niet)|can\'t|cant|can\'t,mustn\'t,shouldn\'t', 'You ___ swim here. (verboden)|mustn\'t|mustnt|can\'t,mustn\'t,shouldn\'t', 'You ___ stay up so late. (geen goed idee)|shouldn\'t|shouldnt|can\'t,mustn\'t,shouldn\'t', 'My brother ___ cook very well. (kan)|can|can|can,must,should', 'We ___ wear a uniform at school. (moet)|must|must|can,must,should', 'He ___ study more. (advies)|should|should|can,must,should', 'I ___ hear you. (kan niet)|can\'t|cant|can\'t,mustn\'t,shouldn\'t', 'You ___ feed the animals. (verboden)|mustn\'t|mustnt|can\'t,mustn\'t,shouldn\'t', 'They ___ eat so many sweets. (geen goed idee)|shouldn\'t|shouldnt|can\'t,mustn\'t,shouldn\'t', '___ I open the window? (mag)|Can|can|Can,Must,Should', 'I ___ go now. (moet)|must|must|can,must,should', 'You ___ try this cake. (advies)|should|should|can,must,should', 'We ___ come to your party. (kunnen niet)|can\'t|cant|can\'t,mustn\'t,shouldn\'t', 'You ___ talk during the test. (verboden)|mustn\'t|mustnt|can\'t,mustn\'t,shouldn\'t', 'She ___ worry so much. (geen goed idee)|shouldn\'t|shouldnt|can\'t,mustn\'t,shouldn\'t', 'Cats ___ see in the dark. (kunnen)|can|can|can,must,should', 'You ___ show your ticket. (moet)|must|must|can,must,should'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Typ zelf het hulpwerkwoord.', vraag: 'Typ <i>can</i>, <i>must</i> of <i>should</i>, met <i>n\'t</i> als dat nodig is. De betekenis staat tussen haakjes.', hint: 'Kunnen: can. Moeten: must. Advies: should. Niet: can\'t, mustn\'t, shouldn\'t.',
      zinnen: ['She ___ play the piano. (kan)|can|can', 'You ___ do your homework. (moet)|must|must', 'You ___ eat more fruit. (advies)|should|should', 'I ___ come tomorrow. (kan niet)|can\'t/cannot|cant', 'You ___ park here. (verboden)|mustn\'t/must not|mustnt', 'He ___ play games all night. (geen goed idee)|shouldn\'t/should not|shouldnt', 'We ___ see the sea from here. (kunnen)|can|can', 'I ___ call my mum. (moet)|must|must', 'They ___ take an umbrella. (advies)|should|should', 'My little sister ___ read yet. (kan niet)|can\'t/cannot|cant', 'You ___ cross the road here. (verboden)|mustn\'t/must not|mustnt', 'You ___ believe everything online. (geen goed idee)|shouldn\'t/should not|shouldnt', 'He ___ run very fast. (kan)|can|can', 'Everyone ___ wear a seat belt. (moet)|must|must', 'We ___ leave early. (advies)|should|should', 'I ___ open this bottle. (kan niet)|can\'t/cannot|cant', 'You ___ be late for the exam. (verboden)|mustn\'t/must not|mustnt', 'She ___ skip breakfast. (geen goed idee)|shouldn\'t/should not|shouldnt', 'You ___ borrow my pen. (mag)|can|can', 'I ___ remember her name. (moet)|must|must'] }
  ]
};
