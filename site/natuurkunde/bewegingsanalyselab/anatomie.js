/* Spieren en gewrichten van Sportbewegingen.
   Namen zoals in de lesmethodes biologie en LO; de Latijnse naam staat erachter voor de docent.
   Plaats: segment (dij, scheen, romp, bovenarm, onderarm), van s0 tot s1 langs het segment (0 = boven, 1 = onder),
   kant +1 = voorkant, −1 = achterkant, 0 = zijkant; breedte als deel van de dikte van het segment. */

export const muscles = {
  deltaspier:{naam:'Deltaspier',kort:'schouder',latijn:'m. deltoideus',seg:'bovenarm',s0:-.06,s1:.36,kant:0,breed:1.1},
  biceps:{naam:'Tweehoofdige armspier (biceps)',kort:'biceps',latijn:'m. biceps brachii',seg:'bovenarm',s0:.3,s1:.88,kant:1,breed:.75},
  triceps:{naam:'Driehoofdige armspier (triceps)',kort:'triceps',latijn:'m. triceps brachii',seg:'bovenarm',s0:.22,s1:.9,kant:-1,breed:.8},
  borstspier:{naam:'Grote borstspier',kort:'borst',latijn:'m. pectoralis major',seg:'romp',s0:.6,s1:.9,kant:1,breed:.75},
  buikspieren:{naam:'Rechte buikspier',kort:'buik',latijn:'m. rectus abdominis',seg:'romp',s0:.08,s1:.56,kant:1,breed:.55},
  schuin:{naam:'Schuine buikspieren',kort:'schuine buik',latijn:'mm. obliqui abdominis',seg:'romp',s0:.14,s1:.58,kant:0,breed:.6},
  rugspieren:{naam:'Rugspieren (rugstrekkers)',kort:'rug',latijn:'m. erector spinae',seg:'romp',s0:.04,s1:.68,kant:-1,breed:.55},
  manchet:{naam:'Schouderspieren achterkant (rotatorenmanchet)',kort:'schouder achter',latijn:'m. infraspinatus, m. teres minor',seg:'romp',s0:.72,s1:.97,kant:-1,breed:.55},
  bilspieren:{naam:'Bilspieren',kort:'bil',latijn:'m. gluteus maximus',seg:'dij',s0:-.2,s1:.3,kant:-1,breed:1.15},
  heupbuigers:{naam:'Heupbuigers (lendespier)',kort:'heupbuiger',latijn:'m. iliopsoas',seg:'dij',s0:-.16,s1:.2,kant:1,breed:.6},
  quadriceps:{naam:'Vierhoofdige dijbeenspier (quadriceps)',kort:'voorkant dij',latijn:'m. quadriceps femoris',seg:'dij',s0:.2,s1:.97,kant:1,breed:.85},
  hamstrings:{naam:'Hamstrings (achterkant dij)',kort:'achterkant dij',latijn:'m. biceps femoris, m. semitendinosus, m. semimembranosus',seg:'dij',s0:.28,s1:.98,kant:-1,breed:.8},
  kuitspier:{naam:'Kuitspier met achillespees',kort:'kuit',latijn:'m. gastrocnemius, m. soleus, tendo calcaneus',seg:'scheen',s0:.0,s1:.62,kant:-1,breed:.95,pees:true},
  scheenbeenspier:{naam:'Voorste scheenbeenspier',kort:'scheen',latijn:'m. tibialis anterior',seg:'scheen',s0:.1,s1:.78,kant:1,breed:.6}
};

export const joints = {
  enkel:{naam:'Enkel',uitleg:'tussen onderbeen en voet'},
  knie:{naam:'Knie',uitleg:'tussen bovenbeen en onderbeen'},
  heup:{naam:'Heup',uitleg:'tussen romp en bovenbeen'},
  onderrug:{naam:'Onderrug',uitleg:'de onderste wervels van de wervelkolom'},
  schouder:{naam:'Schouder',uitleg:'tussen romp en bovenarm'},
  elleboog:{naam:'Elleboog',uitleg:'tussen bovenarm en onderarm'},
  pols:{naam:'Pols',uitleg:'tussen onderarm en hand'}
};

export const workNames = {
  kort:'levert kracht (spier wordt korter)',
  lang:'remt af (spier wordt langer onder spanning)',
  vast:'houdt de houding vast (spier blijft even lang)'
};

export const loadNames = ['', 'licht belast', 'middel belast', 'zwaar belast'];

const level = (value, low, high) => value >= high ? 3 : value >= low ? 2 : 1;

/* Welke spieren werken en welke gewrichten worden belast in deze fase?
   Bronnen: Novacheck 1998 (lopen), Seroyer e.a. 2010 (werpen), Anderson e.a. 2020 (voetlanding). */
export function activity(id, r, c) {
  const m = {}, j = {};
  if (id === 'lopen') {
    const brake = r.metrics.brake;
    if (r.phaseKey === 'opvang') {
      Object.assign(m,{quadriceps:'lang',kuitspier:'lang',bilspieren:'kort',hamstrings:'kort',rugspieren:'vast'});
      if (c.strike === 'hiel') m.scheenbeenspier = 'lang';
      const knee = c.strike === 'voorvoet' ? 1 : 2;
      j.knie = Math.min(3, knee + (brake > .18 ? 1 : 0));
      j.enkel = c.strike === 'hiel' ? 2 : 3;
      j.heup = 2;
    } else if (r.phaseKey === 'afzet') {
      Object.assign(m,{kuitspier:'kort',quadriceps:'kort',bilspieren:'kort',rugspieren:'vast'});
      j.enkel = 3; j.knie = 2; j.heup = 1;
    } else if (r.phaseKey === 'zwaai') {
      Object.assign(m,{heupbuigers:'kort',scheenbeenspier:'kort'});
      j.heup = 1;
    } else {
      Object.assign(m,{hamstrings:'lang',bilspieren:'kort',quadriceps:'vast'});
      j.heup = 1; j.knie = 1;
    }
  }
  if (id === 'springen') {
    if (r.phaseKey === 'afzet') {
      Object.assign(m,{quadriceps:'kort',bilspieren:'kort',kuitspier:'kort',rugspieren:'kort'});
      j.knie = 2; j.heup = 2; j.enkel = 2;
    } else if (r.phaseKey === 'zweef') {
      Object.assign(m,{buikspieren:'vast',rugspieren:'vast'});
    } else if (r.phaseKey === 'landen') {
      const stiff = c.land < .16;
      Object.assign(m,{quadriceps:'lang',bilspieren:'lang',kuitspier:'lang',rugspieren:'vast'});
      if (stiff) { j.knie = 3; j.enkel = 3; j.heup = 1; j.onderrug = 2; }
      else { j.knie = 2; j.enkel = 2; j.heup = 2; }
      if (c.knie === 'binnen') j.knie = 3;
    } else {
      Object.assign(m,{quadriceps:'vast',bilspieren:'vast'});
      j.knie = 1;
    }
  }
  if (id === 'werpen') {
    const chain = c.style !== 'arm';
    const k = r.phaseKey;
    if (k === 'pas') { Object.assign(m,{bilspieren:'kort',quadriceps:'kort',deltaspier:'kort'}); j.heup = 1; j.knie = 1; }
    if (k === 'klaar') { Object.assign(m,{deltaspier:'kort',manchet:'kort'}); j.schouder = 2; }
    if (k === 'opspannen') {
      Object.assign(m,{bilspieren:'kort',schuin:'lang',borstspier:'lang',deltaspier:'kort',manchet:'kort'});
      j.heup = 2; j.schouder = 3; j.elleboog = 2;
    }
    if (k === 'versnellen') {
      Object.assign(m,{borstspier:'kort',triceps:'kort',deltaspier:'kort'});
      if (chain) Object.assign(m,{schuin:'kort',buikspieren:'kort',quadriceps:'vast'});
      j.schouder = 3; j.elleboog = 3; j.pols = 2;
      if (chain) j.knie = 2;
    }
    if (k === 'uitzwaaien') {
      Object.assign(m,{manchet:'lang',biceps:'lang',rugspieren:'lang'});
      j.schouder = chain ? 2 : 3; j.elleboog = 2;
    }
  }
  if (id === 'kracht') {
    const dir = r.phaseKey === 'omhoog' ? 'kort' : r.phaseKey === 'keerpunt' ? 'vast' : 'lang';
    if (c.lift === 'squat') Object.assign(m,{quadriceps:dir,bilspieren:dir,rugspieren:'vast',buikspieren:'vast'});
    if (c.lift === 'deadlift') Object.assign(m,{bilspieren:dir,hamstrings:dir,rugspieren:'vast',quadriceps:dir,buikspieren:'vast'});
    if (c.lift === 'uitvalpas') Object.assign(m,{quadriceps:dir,bilspieren:dir,buikspieren:'vast'});
    {
      j.knie = level(r.kneeTorque, 40, 90);
      j.heup = level(r.hipTorque, 60, 180);
      j.onderrug = level(r.backTorque, 60, 180);
    }
  }
  if (id === 'balans') {
    Object.assign(m,{buikspieren:'vast',rugspieren:'vast',bilspieren:'vast'});
    if (r.lean >= 0) m.kuitspier = 'vast'; else m.scheenbeenspier = 'vast';
    j.enkel = r.margin < .03 ? 3 : 2;
    j.heup = c.support === 'een' ? 2 : 1;
  }
  return {muscles:m, joints:j};
}
