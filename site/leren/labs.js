/* =====================================================================
   Zo leer je dit – welke labs meedoen en welke leerdoelen erbij horen.

   De leerdoelen en vragen zelf staan in de vragenbanken van het Toetslab
   (toetslab/banken/*.vragen.js). Hier staat alleen welke leerdoelen bij
   welk lab horen. Zo is er maar één plek met leerdoelen.

   Per lab:
     id        korte naam, komt in de link: leren/index.html?lab=stoffenlab
     titel     naam van het lab
     vak       wiskunde | natuurkunde | scheikunde | biologie | aardrijkskunde | nederlands | engels | frans | duits | maatschappijleer | geschiedenis
     bestand   het lab, gezien vanuit deze map
     oefen     (mag weg) hoe je in dat lab naar Oefenen gaat:
               'tab'  = de link naar Uitleg eindigt op tab=uitleg; vervang door tab=oefen
               'hash' = voeg #oefen toe
     banken    [{ bank: id van de vragenbank, ld: [leerdoelen uit die bank] }]
     niveaus   (mag weg) uitsluitend deze bankcodes toelaten, zonder terugval op een ander niveau
     uitleg    (mag weg) link per leerdoel als de bank er geen heeft
     uitleggen (mag weg, pilot #545) waarom-vragen per leerdoel voor de strategie Zelf uitleggen:
               { <leerdoel-id>: [{ v: vraag, kern: [kernpunten], model: voorbeeldantwoord }] }
   ===================================================================== */
window.LEREN_LABS = [
  { id: 'autotechnieklab', titel: 'Auto: remmen, sturen en veren', vak: 'techniek', bestand: '../techniek/autotechnieklab/',
    onderdelen: { rem: 'schijfrem', grip: 'gewicht', regel: 'abs', stuur: 'sturen', veer: 'vering' }, oefen: 'oefen',
    banken: [{ bank: 'autotechniek', ld: ['rem', 'grip', 'regel', 'stuur', 'veer'] }] },
  { id: 'bouwtechnieklab', titel: 'Beton, balken en bruggen', vak: 'techniek', bestand: '../techniek/bouwtechnieklab/',
    onderdelen: { beton: 'beton', voorspan: 'voorspanning', fundering: 'fundering', balk: 'balk', vakwerk: 'vakwerk', brug: 'brug' }, oefen: 'oefen',
    banken: [{ bank: 'bouwtechniek', ld: ['beton', 'voorspan', 'fundering', 'balk', 'vakwerk', 'brug'] }] },
  { id: 'duurzame-energielab', titel: 'Zonnepanelen, wind en waterstof', vak: 'techniek', bestand: '../techniek/duurzame-energielab/',
    onderdelen: { zon: 'zonnepanelen', pv: 'pv-installaties', wind: 'windenergie', waterstof: 'elektrolyse', opslag: 'energieopslag', balans: 'energiesysteem' }, oefen: 'oefen',
    banken: [{ bank: 'duurzame-energie', ld: ['zon', 'pv', 'wind', 'waterstof', 'opslag', 'balans'] }] },
  { id: 'elektrische-voertuigenlab', titel: 'Elektrische auto', vak: 'techniek', bestand: '../techniek/elektrische-voertuigenlab/',
    onderdelen: { aandrijf: 'aandrijving', accu: 'accupakket', bms: 'bms', recup: 'regen', bereik: 'actieradius' }, oefen: 'oefenen',
    banken: [{ bank: 'elektrische-auto', ld: ['aandrijf', 'accu', 'bms', 'recup', 'bereik'] }] },
  { id: 'elektronica', titel: 'Elektronica en netwerken', vak: 'natuurkunde', bestand: '../natuurkunde/schakelingenlab/elektronica.html',
    onderdelen: { basis: 'mazen', deler: 'mazen', cond: 'rc', half: 'diode', opamp: 'opamp', netwerk: 'mazen' }, oefen: 'oefenen',
    banken: [{ bank: 'elektronica', ld: ['basis', 'deler', 'cond', 'half', 'opamp', 'netwerk'] }] },
  { id: 'fabricagelab', titel: 'Gieten, vormen en 3D-printen', vak: 'techniek', bestand: '../techniek/fabricagelab/',
    onderdelen: { kunststof: 'spuitgieten', metaal: 'metaalgieten', plaat: 'plaatbewerking', print: 'fdm', kiezen: 'productiemethode' }, oefen: 'oefen',
    banken: [{ bank: 'fabricage', ld: ['kunststof', 'metaal', 'plaat', 'print', 'kiezen'] }] },
  { id: 'fietstechnieklab', titel: 'Fiets', vak: 'techniek', bestand: '../techniek/fietstechnieklab/',
    onderdelen: { overbreng: 'derailleur', schakel: 'naaf', rem: 'remmen', weerstand: 'rijweerstand', ebike: 'elektrische-fiets', onderhoud: 'ketting' }, oefen: 'oefenen',
    banken: [{ bank: 'fiets', ld: ['overbreng', 'schakel', 'rem', 'weerstand', 'ebike', 'onderhoud'] }] },
  { id: 'gebouwinstallatielab', titel: 'Ventilatie, riool en isolatie', vak: 'techniek', bestand: '../techniek/gebouwinstallatielab/',
    onderdelen: { lucht: 'ventilatie', riool: 'riolering', isolatie: 'isolatie', vocht: 'koudebruggen', beveil: 'ventilatie' }, oefen: 'oefenen',
    banken: [{ bank: 'gebouwinstallaties', ld: ['lucht', 'riool', 'isolatie', 'vocht', 'beveil'] }] },
  { id: 'hijstechnieklab', titel: 'Kranen, takels en liften', vak: 'techniek', bestand: '../techniek/hijstechnieklab/',
    onderdelen: { kraan: 'tower', takel: 'hoist', lier: 'winch', lift: 'lift', veilig: 'mobile' }, oefen: 'oefen',
    banken: [{ bank: 'hijstechniek', ld: ['kraan', 'takel', 'lier', 'lift', 'veilig'] }] },
  { id: 'installatietechnieklab', titel: 'Installaties in huis', vak: 'techniek', bestand: '../techniek/installatietechnieklab/',
    onderdelen: { cv: 'cv', wissel: 'wisselaar', net: 'warmtenet', airco: 'airco', rekenen: 'wisselaar', storing: 'cv' }, oefen: 'oefenen',
    banken: [{ bank: 'installaties-in-huis', ld: ['cv', 'wissel', 'net', 'airco', 'rekenen', 'storing'] }] },
  { id: 'mechanismenlab', titel: 'Lagers, koppelingen en mechanismen', vak: 'techniek', bestand: '../techniek/mechanismenlab/',
    onderdelen: { lager: 'lager', koppel: 'koppeling', vliegwiel: 'vliegwiel', stang: 'vierstang', as: 'cardan' }, oefen: 'oefen',
    banken: [{ bank: 'mechanismen', ld: ['lager', 'koppel', 'vliegwiel', 'stang', 'as'] }] },
  { id: 'industriele-meettechniek', titel: 'Sensoren en meettechniek', vak: 'techniek', bestand: '../techniek/industriele-meettechniek/',
    onderdelen: { sensor: 'temperatuur', proces: 'debiet', kracht: 'kracht', signaal: 'signaal', fout: 'kalibratie' }, oefen: 'oefen',
    banken: [{ bank: 'meettechniek', ld: ['sensor', 'proces', 'kracht', 'signaal', 'fout'] }] },
  { id: 'pneumatieklab', titel: 'Perslucht en pneumatiek', vak: 'techniek', bestand: '../techniek/pneumatieklab/',
    onderdelen: { lucht: 'compressor', cilinder: 'cilinders', ventiel: 'ventielen', schakeling: 'schakelingen', vacuum: 'vacuum', storing: 'diagnose' }, oefen: 'oefen',
    banken: [{ bank: 'pneumatiek', ld: ['lucht', 'cilinder', 'ventiel', 'schakeling', 'vacuum', 'storing'] }] },
  { id: 'pompenlab', titel: 'Pompen', vak: 'techniek', bestand: '../techniek/pompenlab/',
    onderdelen: { pomp: 'centrifugaalpomp', kromme: 'pompkarakteristieken', cavitatie: 'cavitatie', stroming: 'reynolds', verlies: 'drukverlies' }, oefen: 'oefen',
    banken: [{ bank: 'pompen', ld: ['pomp', 'kromme', 'cavitatie', 'stroming', 'verlies'] }] },
  { id: 'procesindustrielab', titel: 'Procestechniek', vak: 'techniek', bestand: '../techniek/procesindustrielab/',
    onderdelen: { scheiden: 'filtratie', destil: 'destillatie', reactor: 'batchreactor', balans: 'indampen', schema: 'fabriek', veilig: 'fabriek' }, oefen: 'oefenen',
    banken: [{ bank: 'procestechniek', ld: ['scheiden', 'destil', 'reactor', 'balans', 'schema', 'veilig'] }] },
  { id: 'productielab', titel: 'Productielijn en kwaliteit', vak: 'techniek', bestand: '../techniek/productielab/',
    onderdelen: { lijn: 'transportband', sorteer: 'sorteermachine', tempo: 'knelpunten', oee: 'oee', kwaliteit: 'kwaliteit' }, oefen: 'oefen',
    banken: [{ bank: 'productielijn', ld: ['lijn', 'sorteer', 'tempo', 'oee', 'kwaliteit'] }] },
  { id: 'regeltechnieklab', titel: 'Regeltechniek', vak: 'techniek', bestand: '../techniek/regeltechnieklab/',
    onderdelen: { kring: 'regelkring', aanuit: 'thermostaat', pid: 'pid', respons: 'staprespons', stabiel: 'staprespons' }, oefen: 'oefen',
    banken: [{ bank: 'regeltechniek', ld: ['kring', 'aanuit', 'pid', 'respons', 'stabiel'] }] },
  { id: 'roboticalab', titel: 'Robotica', vak: 'techniek', bestand: '../techniek/roboticalab/',
    onderdelen: { typen: 'typen', beweeg: 'direct', grijp: 'gereedschap', program: 'programmeren', veilig: 'robotcel' }, oefen: 'oefen',
    banken: [{ bank: 'robotica', ld: ['typen', 'beweeg', 'grijp', 'program', 'veilig'] }] },
  { id: 'scheepvaarttechnieklab', titel: 'Schepen: drijven en varen', vak: 'techniek', bestand: '../techniek/scheepvaarttechnieklab/',
    onderdelen: { drijf: 'drijfvermogen', stab: 'stabiliteit', ballast: 'ballast', schroef: 'scheepsschroef', roer: 'roerdoorsnede', weerstand: 'scheepsweerstand' }, oefen: 'oefen',
    banken: [{ bank: 'schepen', ld: ['drijf', 'stab', 'ballast', 'schroef', 'roer', 'weerstand'] }] },
  { id: 'storingsdiagnoselab', titel: 'Storingzoeken', vak: 'techniek', bestand: '../techniek/storingsdiagnoselab/',
    onderdelen: { aanpak: 'systematisch', meten: 'sensoren', elektrisch: 'elektrisch', mechanisch: 'trillingen', onderhoud: 'thermografie', veilig: 'systematisch' }, oefen: 'oefen',
    banken: [{ bank: 'storingzoeken', ld: ['aanpak', 'meten', 'elektrisch', 'mechanisch', 'onderhoud', 'veilig'] }] },
  { id: 'elektriciteitsnetlab', titel: 'Stroomnet en transformator', vak: 'natuurkunde', bestand: '../natuurkunde/elektriciteitsnetlab/',
    onderdelen: { trafo: 'transformator', transport: 'transport', drie: 'driefasen', arbeid: 'arbeidsfactor', laden: 'laadpalen', balans: 'netbalancering' }, oefen: 'oefenen',
    banken: [{ bank: 'stroomnet', ld: ['trafo', 'transport', 'drie', 'arbeid', 'laden', 'balans'] }] },
  { id: 'spoorwegtechnieklab', titel: 'Trein en spoor', vak: 'techniek', bestand: '../techniek/spoorwegtechnieklab/',
    onderdelen: { tractie: 'elektrische-tractie', voeding: 'spoorvoeding', rem: 'luchtrem', wielrail: 'wiel-rail', wissel: 'wissels' }, oefen: 'oefenen',
    banken: [{ bank: 'trein-en-spoor', ld: ['tractie', 'voeding', 'rem', 'wielrail', 'wissel'] }] },
  { id: 'turbinelab', titel: 'Turbines en centrales', vak: 'techniek', bestand: '../techniek/turbinelab/',
    onderdelen: { stoom: 'stoomturbine', gas: 'gasturbine', water: 'waterturbines', rendement: 'centrales', combi: 'wkk' }, oefen: 'oefen',
    banken: [{ bank: 'turbines', ld: ['stoom', 'gas', 'water', 'rendement', 'combi'] }] },
  { id: 'vermogenselektronicalab', titel: 'Gelijkrichten, PWM en omvormers', vak: 'techniek', bestand: '../techniek/vermogenselektronicalab/',
    onderdelen: { gelijk: 'brug', schakel: 'schakelaar', pwm: 'pwm', hbrug: 'h-brug', omzet: 'converters', freq: 'frequentieregelaar' }, oefen: 'oefen',
    banken: [{ bank: 'vermogenselektronica', ld: ['gelijk', 'schakel', 'pwm', 'hbrug', 'omzet', 'freq'] }] },
  { id: 'verspaningslab', titel: 'Draaien, frezen en CNC', vak: 'techniek', bestand: '../techniek/verspaningslab/',
    onderdelen: { machine: 'draaibank', snij: 'snijgereedschap', rekenen: 'berekeningen', cnc: 'cnc', veilig: 'draaibank', maat: 'berekeningen' }, oefen: 'oefen',
    banken: [{ bank: 'verspanen', ld: ['machine', 'snij', 'rekenen', 'cnc', 'veilig', 'maat'] }] },
  { id: 'luchtvaarttechnieklab', titel: 'Vliegtuig en helikopter', vak: 'techniek', bestand: '../techniek/luchtvaarttechnieklab/',
    onderdelen: { lift: 'vleugelprofielen', krachten: 'vliegtuigkrachten', sturen: 'stuurvlakken', klep: 'flaps-slats-spoilers', motor: 'straalmotoren', systeem: 'landingsgestellen' }, oefen: 'oefen',
    banken: [{ bank: 'vliegtuig', ld: ['lift', 'krachten', 'sturen', 'klep', 'motor', 'systeem'] }] },


  /* ---------- scheikunde ---------- */
  { id: 'stoffenlab', titel: 'Stoffen', vak: 'scheikunde', bestand: '../scheikunde/stoffenlab.html', oefen: 'tab',
    banken: [{ bank: 'stoffen-en-mengsels', ld: ['eig', 'veilig', 'rho', 'deeltjes', 'fasen', 'zuiver', 'traject', 'mengsels', 'reactie'] }] },

  { id: 'stoffenlab-onderbouw', titel: 'Stoffen (onderbouw)', vak: 'scheikunde', bestand: '../scheikunde/stoffenlab.html?niveau=onder', oefen: 'tab',
    banken: [{ bank: 'stoffen-onderbouw', ld: ['herk', 'veilig', 'zuiver', 'helder', 'oplos', 'massa', 'volume', 'eerlijk', 'dicht', 'uitzet'] }] },

  { id: 'scheidingslab', titel: 'Scheidingsmethoden', vak: 'scheikunde', bestand: '../scheikunde/scheidingslab.html',
    banken: [{ bank: 'stoffen-en-mengsels', ld: ['zuiver', 'mengsels', 'scheiden'] }] },

  { id: 'deeltjeslab', titel: 'Atomen en ionen', vak: 'scheikunde', bestand: '../scheikunde/deeltjeslab.html', oefen: 'tab',
    banken: [{ bank: 'stoffen-en-deeltjes', ld: ['elem', 'ps', 'atoom', 'ion', 'soort'] }, { bank: 'isotopen', ld: ['iso', 'gam'] }] },

  { id: 'meetlab', titel: 'Meten en eenheden', vak: 'scheikunde', bestand: '../scheikunde/meetlab.html', oefen: 'tab',
    banken: [{ bank: 'stoffen-en-deeltjes', ld: ['reken'] }, { bank: 'stoffen-en-mengsels', ld: ['procent'] }, { bank: 'water-3tl', ld: ['wconc'] }] },

  { id: 'formulelab', titel: 'Formules en namen', vak: 'scheikunde', bestand: '../scheikunde/formulelab.html',
    banken: [{ bank: 'stoffen-en-deeltjes', ld: ['zout', 'molnaam'] }] },

  { id: 'reactielab', titel: 'Reactievergelijkingen', vak: 'scheikunde', bestand: '../scheikunde/reactielab.html', oefen: 'tab',
    banken: [{ bank: 'stoffen-en-deeltjes', ld: ['kloppend'] }],
    /* Pilot Zelf uitleggen (#545, besluit JT 21-11-2026). */
    uitleggen: { kloppend: [
      { v: 'Waarom moet een reactievergelijking kloppen?',
        kern: ['Bij een reactie verdwijnen er geen atomen en er komen er geen bij.', 'De atomen worden alleen anders gegroepeerd.', 'Dus staan er voor en na de pijl evenveel atomen van elke soort.'],
        model: 'Bij een reactie gaan de atomen niet verloren en er komen ook geen nieuwe bij. Ze gaan alleen op een andere manier aan elkaar vast. Daarom moet je van elke atoomsoort voor de pijl even veel atomen hebben als na de pijl.' },
      { v: 'Waarom mag je bij het kloppend maken alleen de grote getallen vóór de formules veranderen, en niet de kleine cijfers in een formule?',
        kern: ['De kleine cijfers zeggen hoe één molecuul is opgebouwd.', 'Verander je een klein cijfer, dan krijg je een andere stof.', 'Het grote getal zegt alleen hoeveel moleculen er meedoen.'],
        model: 'De kleine cijfers horen bij de stof zelf. H₂O is water, maar H₂O₂ is een andere stof. Met het grote getal vóór de formule kies je alleen hoeveel moleculen er zijn, bijvoorbeeld 2 H₂O. De stof blijft dan dezelfde.' },
      { v: 'Waarom tel je na elk getal dat je invult opnieuw álle atomen?',
        kern: ['Een getal vóór een formule telt voor alle atomen in die formule.', 'Daardoor kan een atoomsoort die al klopte, weer niet meer kloppen.'],
        model: 'Zet je 2 voor H₂O, dan verdubbel je de H-atomen én de O-atomen. Klopten de O-atomen eerst, dan kloppen ze daarna misschien niet meer. Daarom tel je na elke stap alles opnieuw.' }
    ] } },

  { id: 'chemisch-rekenlab', titel: 'Chemisch rekenen', vak: 'scheikunde', bestand: '../scheikunde/chemisch-rekenlab/index.html', oefen: 'tab',
    banken: [{ bank: 'chemisch-rekenen', ld: ['molmassa', 'massaprocent', 'volprocent', 'verhouding', 'tabel', 'overmaat', 'aanpak'] }] },

  { id: 'massalab', titel: 'Massa en massapercentage', vak: 'scheikunde', bestand: '../scheikunde/massalab.html',
    banken: [{ bank: 'stoffen-en-deeltjes', ld: ['massa'] }, { bank: 'verbrandingen', ld: ['massav', 'overmaat'] }] },
  { id: 'reactiesnelheidslab', titel: 'Reactiesnelheid', vak: 'scheikunde', bestand: '../scheikunde/reactiesnelheid/index.html',
    banken: [{ bank: 'verbrandingen', ld: ['snelheid', 'voedsel'] }] },
  { id: 'chemisch-rekenen-vwo', titel: 'Chemisch rekenen (havo/vwo)', vak: 'scheikunde', bestand: '../scheikunde/chemisch-rekenlab/vwo.html', oefen: 'hash',
    banken: [{ bank: 'chemisch-rekenen-vwo', ld: ['mol', 'dichtheid', 'significant', 'gehalte', 'reactie', 'overmaat'] }] },
  { id: 'redox', titel: 'Redoxreacties', vak: 'scheikunde', bestand: '../scheikunde/redox/index.html', oefen: 'hash',
    banken: [{ bank: 'redox', ld: ['begrip', 'half', 'tabel', 'totaal', 'bron'] }] },
  { id: 'biochemie', titel: 'Chemie van het leven', vak: 'scheikunde', bestand: '../scheikunde/biochemie/index.html', oefen: 'hash',
    banken: [{ bank: 'biochemie', ld: ['vet', 'suiker', 'eiwit', 'dna'] }] },
  { id: 'polymeren', titel: 'Polymeren', vak: 'scheikunde', bestand: '../scheikunde/polymeren/index.html', oefen: 'hash',
    banken: [{ bank: 'polymeren', ld: ['ester', 'additie', 'condensatie', 'netwerk', 'eiwit'] }] },
  { id: 'organische-reacties', titel: 'Organische reacties', vak: 'scheikunde', bestand: '../scheikunde/organische-reacties/index.html', oefen: 'hash',
    banken: [{ bank: 'organische-reacties', ld: ['type', 'add', 'krak', 'ox'] }] },
  { id: 'industriele-chemie', titel: 'Industriële chemie', vak: 'scheikunde', bestand: '../scheikunde/industriele-chemie/index.html', oefen: 'hash',
    banken: [{ bank: 'industriele-chemie', ld: ['blok', 'rend', 'ae', 'groen'] }] },
  { id: 'analyse', titel: 'Analysetechnieken', vak: 'scheikunde', bestand: '../scheikunde/analyse/index.html', oefen: 'hash',
    banken: [{ bank: 'analyse', ld: ['ms', 'ir', 'ijk', 'tit', 'chrom'] }] },
  { id: 'materialen', titel: 'Materialen', vak: 'scheikunde', bestand: '../scheikunde/materialen/index.html', oefen: 'hash',
    banken: [{ bank: 'materialen', ld: ['klasse', 'opbouw', 'keuze', 'composiet'] }] },
  { id: 'reactiemechanismen-vwo', titel: 'Reactiemechanismen (vwo)', vak: 'scheikunde', bestand: '../scheikunde/reactiemechanismen/index.html', oefen: 'hash',
    banken: [{ bank: 'reactiemechanismen-vwo', ld: ['radicaal', 'pijlen', 'additie', 'substitutie'] }] },
  { id: 'naamgeving', titel: 'Organische naamgeving', vak: 'scheikunde', bestand: '../scheikunde/naamgeving/index.html', oefen: 'hash',
    banken: [{ bank: 'naamgeving', ld: ['klassen', 'alkanen', 'alkenen', 'halogeen', 'olamine', 'zuurester', 'alon', 'twee', 'isomeren', 'stereo'] }] },
  { id: 'zouten-vwo', titel: 'Zouten (havo/vwo)', vak: 'scheikunde', bestand: '../scheikunde/zouten/vwo.html', oefen: 'hash',
    banken: [{ bank: 'zouten-vwo', ld: ['hydraat', 'kristal', 'conc', 'neerslag'] }] },
  { id: 'zuren-basen-vwo', titel: 'Zuren en basen (havo/vwo)', vak: 'scheikunde', bestand: '../scheikunde/zuren-basen/vwo.html', oefen: 'hash',
    banken: [{ bank: 'zuren-basen-vwo', ld: ['bronsted', 'ph', 'sterkzwak', 'zouten', 'reactie', 'rekenen', 'zwak'] }] },
  { id: 'reactiesnelheid-vwo', titel: 'Reactiesnelheid (havo/vwo)', vak: 'scheikunde', bestand: '../scheikunde/reactiesnelheid/vwo.html', oefen: 'hash',
    banken: [{ bank: 'reactiesnelheid-vwo', ld: ['snelheid', 'botsing', 'factoren', 'verdeling'] }] },
  { id: 'verbrandingslab', titel: 'Verbranden en blussen', vak: 'scheikunde', bestand: '../scheikunde/verbranding/index.html',
    banken: [{ bank: 'verbrandingen', ld: ['voorw', 'versch', 'brandstof', 'blussen', 'onvol', 'milieu'] }] },
  { id: 'zoutenlab', titel: 'Zouten', vak: 'scheikunde', bestand: '../scheikunde/zouten/index.html', oefen: 'tab',
    banken: [{ bank: 'zouten', ld: ['eig', 'tabel', 'regel', 'oplverg', 'samen', 'neerverg', 'tribune', 'maken', 'afscheiden', 'blok', 'zwaar', 'verwijder', 'grondwater', 'opperwater', 'ontharden', 'mac', 'herkennen', 'vlam'] }] },
  { id: 'metalenlab', titel: 'Metalen', vak: 'scheikunde', bestand: '../scheikunde/metalen/index.html', oefen: 'tab',
    banken: [{ bank: 'metalen', ld: ['eig', 'edel', 'legering', 'zwaar', 'corrosie', 'corrverg', 'beschermen', 'blik', 'erts', 'blokschema', 'elektrolyse', 'hoogoven', 'staal', 'grondstof', 'recycling'] }] },
  { id: 'ontledenlab', titel: 'Ontleden en aantonen', vak: 'scheikunde', bestand: '../scheikunde/ontleden/index.html', oefen: 'tab',
    banken: [{ bank: 'ontleden', ld: ['reactie', 'verschijnsel', 'ontlverbr', 'organisch', 'lyse', 'ontleedbaar', 'dynamiet', 'waterstof', 'aluminium', 'producten', 'aantonengas', 'reagens'] }] },
  { id: 'periodiek-systeem', titel: 'Periodiek systeem: ontstaan en grenzen', vak: 'scheikunde', bestand: '../scheikunde/periodiek-systeem/index.html', oefen: 'hash',
    banken: [{ bank: 'periodiek-systeem', ld: ['mendelejev', 'atoomnummer', 'bouw', 'isotopen', 'trends', 'kern', 'maken', 'grenzen'] }] },
  { id: 'radioactief-verval', titel: 'Radioactief verval', vak: 'natuurkunde', bestand: '../natuurkunde/radioactief-verval/index.html', oefen: 'hash',
    banken: [{ bank: 'radioactief-verval', ld: ['soorten', 'isotopen', 'vergelijking', 'halvering', 'afscherming', 'dosis', 'veilig', 'toepassing'] }] },
  { id: 'kernsplijting', titel: 'Kernsplijting en kernfusie', vak: 'natuurkunde', bestand: '../natuurkunde/kernsplijting-kernfusie/index.html', oefen: 'hash',
    banken: [{ bank: 'kernsplijting', ld: ['splijting', 'keten', 'centrale', 'behoud', 'binding'] }] },
  { id: 'broeikaslab', titel: 'Broeikaseffect', vak: 'scheikunde', bestand: '../scheikunde/broeikaseffect/index.html', oefen: 'tab',
    banken: [{ bank: 'broeikaseffect', ld: ['gassen', 'werking', 'gevolgen', 'maatregelen', 'uitstoot', 'straling'] }] },
  { id: 'koolstoflab', titel: 'Aardolie en kunststoffen', vak: 'scheikunde', bestand: '../scheikunde/koolstof/index.html', oefen: 'tab',
    banken: [{ bank: 'koolstofchemie', ld: ['fossiel', 'aardolie', 'aardgas', 'producten', 'alkaanalkeen', 'algformule', 'structuur', 'kraken', 'kelvin', 'polymerisatie', 'polyverg', 'kunststoffen', 'voordelen', 'thermo', 'milieufossiel', 'milieuplastic', 'afbreekbaar'] }] },
  { id: 'schoonmaaklab', titel: 'Zeep en schoonmaken', vak: 'scheikunde', bestand: '../scheikunde/schoonmaak/index.html', oefen: 'tab',
    banken: [{ bank: 'water-3tl', ld: ['wfunctie', 'wsoorten', 'wschoon', 'zeep', 'ontsmet', 'hard', 'kalkzeep', 'cosmbest', 'cosmnoem', 'cosmwerk'] }] },
  { id: 'stoffen-om-je-heen', titel: 'Stoffen om je heen', vak: 'scheikunde', bestand: '../scheikunde/stoffen-om-je-heen/index.html', oefen: 'tab',
    banken: [{ bank: 'stoffen-om-je-heen', ld: ['etiket', 'enummer', 'haar', 'cement', 'carbid', 'scheiden', 'verwerken', 'voorraad'] }] },
  { id: 'titreerlab', titel: 'Titreren', vak: 'scheikunde', bestand: '../scheikunde/titreerlab.html', oefen: 'tab',
    banken: [{ bank: 'titreren', ld: ['omslag', 'kiezen', 'uitvoeren', 'berekenen', 'verdunnen'] }] },

  { id: 'zuren-basenlab', titel: 'Zuren en basen', vak: 'scheikunde', bestand: '../scheikunde/zuren-basen/index.html', oefen: 'tab',
    banken: [{ bank: 'zuren-basen', ld: ['ph', 'indicator', 'zeig', 'zform', 'zgeleid', 'zelektr', 'zopl', 'etsen', 'beig', 'bconc', 'bform', 'ammonia', 'zbgedrag', 'zbtoep', 'zbverg', 'tituit', 'titrek'] },
      { bank: 'water-3tl', ld: ['zbbekend', 'zbeig', 'zbph', 'zbind', 'zbveilig', 'zbneutr', 'zbschema', 'titeind', 'titrek'] }] },

  /* ---------- biologie ---------- */
  { id: 'ecosysteemlab', titel: 'Ecosystemen', vak: 'biologie', bestand: '../biologie/ecosysteemlab.html', oefen: 'tab',
    banken: [{ bank: 'ecosystemen', ld: ['voedselweb', 'reducenten', 'energie', 'doorwerken', 'abiotisch', 'zuurstof', 'concurrentie'] }] },

  { id: 'bloedsomlooplab', titel: 'Hart en bloedsomloop', vak: 'biologie', bestand: '../biologie/bloedsomloop/bloedsomlooplab.html', oefen: 'hash',
    banken: [{ bank: 'hart-en-bloedvaten', ld: ['omloop', 'hart', 'bloed', 'transport', 'afweer'] }] },

  { id: 'cellenlab', titel: 'Cellen', vak: 'biologie', bestand: '../biologie/cellen/cellenlab.html', oefen: 'hash',
    banken: [{ bank: 'cellen', ld: ['inzoomen', 'cel', 'microscoop', 'klein', 'kern'] }] },
  { id: 'zenuwcellen', titel: 'Zenuwcellen en impulsen', vak: 'biologie', bestand: '../biologie/zenuwcellen/index.html', oefen: 'tab',
    banken: [{ bank: 'zenuwcellen', ld: ['neuron', 'actie', 'alles', 'geleiding', 'synaps', 'summatie'] }] },
  { id: 'hormonen', titel: 'Hormonen en regelkringen', vak: 'biologie', bestand: '../biologie/hormonen/index.html', oefen: 'tab',
    banken: [{ bank: 'hormonen', ld: ['doelwit', 'kring', 'hypofyse', 'cyclus', 'cel', 'glucose', 'overig'] }] },
  { id: 'nieren', titel: 'Nieren', vak: 'biologie', bestand: '../biologie/nieren/index.html', oefen: 'tab',
    banken: [{ bank: 'nieren', ld: ['bouw', 'filter', 'terug', 'henle', 'hormoon', 'rekenen'] }] },
  { id: 'afweer', titel: 'Afweer', vak: 'biologie', bestand: '../biologie/afweer/index.html', oefen: 'tab',
    banken: [{ bank: 'afweer', ld: ['barriere', 'aangeboren', 'mhc', 'verworven', 'immuun', 'resistent', 'ontspoord', 'ziekmakers'] }] },
  { id: 'hart-en-bloeddruk', titel: 'Hart en bloeddruk', vak: 'biologie', bestand: '../biologie/hart-en-bloeddruk/index.html', oefen: 'tab',
    banken: [{ bank: 'hart-en-bloeddruk', ld: ['cyclus', 'druk', 'ecg', 'meten', 'inspanning', 'geboorte'] }] },
  { id: 'kringlopen', titel: 'Kringlopen en omslagpunten', vak: 'biologie', bestand: '../biologie/kringlopen/index.html', oefen: 'tab',
    banken: [{ bank: 'kringlopen', ld: ['koolstof', 'broeikas', 'stikstof', 'teveel', 'water', 'omslag'] }] },
  { id: 'gaswisseling', titel: 'Gaswisseling en hemoglobine', vak: 'biologie', bestand: '../biologie/ademhaling/ademhaling-vwo.html', oefen: 'tab',
    banken: [{ bank: 'gaswisseling', ld: ['ventilatie', 'volumes', 'fick', 'hemoglobine', 'co2', 'regeling'] }] },
  { id: 'vertering', titel: 'Vertering, opname en lever', vak: 'biologie', bestand: '../biologie/vertering/index.html', oefen: 'tab',
    banken: [{ bank: 'vertering', ld: ['voeding', 'kanaal', 'enzym', 'vet', 'opname', 'lever'] }] },
  { id: 'bloedgroepen', titel: 'Bloedgroepen en transplantatie', vak: 'biologie', bestand: '../biologie/bloedgroepen/index.html', oefen: 'tab',
    banken: [{ bank: 'bloedgroepen', ld: ['antigeen', 'test', 'transfusie', 'erfelijk', 'resus', 'transplantatie'] }] },
  { id: 'haarvaten', titel: 'Haarvaten, lymfe en stolling', vak: 'biologie', bestand: '../biologie/haarvaten/index.html', oefen: 'tab',
    banken: [{ bank: 'haarvaten', ld: ['vaten', 'stolling', 'storing', 'vocht', 'lymfe', 'ziekte'] }] },
  { id: 'zenuwstelsel', titel: 'Zenuwstelsel en reflexen', vak: 'biologie', bestand: '../biologie/zenuwstelsel/index.html', oefen: 'tab',
    banken: [{ bank: 'zenuwstelsel', ld: ['bouw', 'hersenen', 'banen', 'reflex', 'meten', 'autonoom'] }] },
  { id: 'zintuigen', titel: 'Zintuigen', vak: 'biologie', bestand: '../biologie/zintuigen/index.html', oefen: 'tab',
    banken: [{ bank: 'zintuigen', ld: ['prikkel', 'evenwicht', 'gehoor', 'oog', 'licht', 'zien', 'huid'] }] },
  { id: 'zintuigen-vmbo', titel: 'Zintuigen en huid (vmbo)', vak: 'biologie', bestand: '../biologie/zintuigen/vmbo.html', oefen: 'tab',
    banken: [{ bank: 'zintuigen-vmbo', ld: ['prikkel', 'huid', 'oog', 'zien', 'oor'] }] },
  { id: 'planten', titel: 'Planten: bloei en groei', vak: 'biologie', bestand: '../biologie/planten/index.html', oefen: 'tab',
    banken: [{ bank: 'planten', ld: ['bloem', 'bestuiving', 'zaad', 'reis', 'groei', 'zonder'] }] },
  { id: 'ordening', titel: 'Leven en ordening', vak: 'biologie', bestand: '../biologie/ordening/index.html', oefen: 'tab',
    banken: [{ bank: 'ordening', ld: ['leven', 'rijk', 'gewerveld', 'ongewerveld', 'soort'] }] },
  { id: 'evolutie', titel: 'Evolutie', vak: 'biologie', bestand: '../biologie/evolutie/index.html', oefen: 'tab',
    banken: [{ bank: 'evolutie', ld: ['fossiel', 'variatie', 'selectie', 'soort', 'verwant', 'havo'] }] },
  { id: 'zenuwstelsel-vmbo', titel: 'Zenuwstelsel en reflexen (vmbo)', vak: 'biologie', bestand: '../biologie/zenuwstelsel/vmbo.html', oefen: 'tab',
    banken: [{ bank: 'zenuwstelsel-vmbo', ld: ['bouw', 'hersenen', 'cellen', 'reflex', 'schade'] }] },
  { id: 'hormonen-vmbo', titel: 'Hormonen (vmbo)', vak: 'biologie', bestand: '../biologie/hormonen/vmbo.html', oefen: 'tab',
    banken: [{ bank: 'hormonen-vmbo', ld: ['hormoon', 'klieren', 'suiker', 'diabetes', 'adrenaline'] }] },
  { id: 'erfelijkheid', titel: 'Erfelijkheid', vak: 'biologie', bestand: '../biologie/erfelijkheid/index.html', oefen: 'tab',
    banken: [{ bank: 'erfelijkheid', ld: ['cel', 'dominant', 'schema', 'stamboom', 'mens', 'havo'] }] },
  { id: 'dna-kopieren', titel: 'DNA kopiëren en lezen', vak: 'biologie', bestand: '../biologie/dna-kopieren/index.html', oefen: 'tab',
    banken: [{ bank: 'dna-kopieren', ld: ['bouw', 'replicatie', 'mtdna', 'pcr', 'profiel', 'sequencen'] }] },
  { id: 'dna-naar-eiwit', titel: 'Van DNA naar eiwit', vak: 'biologie', bestand: '../biologie/dna-naar-eiwit/index.html', oefen: 'tab',
    banken: [{ bank: 'dna-naar-eiwit', ld: ['transcriptie', 'splicing', 'translatie', 'code', 'mutatie', 'herstel'] }] },
  { id: 'genen-aan-uit', titel: 'Genen aan en uit', vak: 'biologie', bestand: '../biologie/genen-aan-uit/index.html', oefen: 'tab',
    banken: [{ bank: 'genen-aan-uit', ld: ['expressie', 'operon', 'eukaryoot', 'epigenetica', 'rnai', 'aantonen'] }] },
  { id: 'dna-veranderen', titel: 'DNA veranderen en veredelen', vak: 'biologie', bestand: '../biologie/dna-veranderen/index.html', oefen: 'tab',
    banken: [{ bank: 'dna-veranderen', ld: ['knippen', 'modificeren', 'crispr', 'aanpassen', 'voortplanting', 'vergelijken'] }] },
  { id: 'dissimilatie', titel: 'Dissimilatie', vak: 'biologie', bestand: '../biologie/dissimilatie/index.html', oefen: 'tab',
    banken: [{ bank: 'dissimilatie', ld: ['atp', 'glycolyse', 'gisting', 'mitochondrium', 'keten', 'brandstof'] }] },
  { id: 'eiwitten-in-de-cel', titel: 'Eiwitten in de cel', vak: 'biologie', bestand: '../biologie/eiwitten-in-de-cel/index.html', oefen: 'tab',
    banken: [{ bank: 'eiwitten-in-de-cel', ld: ['structuur', 'vouwen', 'transport', 'functie', 'afbraak', 'scheiden'] }] },
  { id: 'spieren', titel: 'Spieren', vak: 'biologie', bestand: '../biologie/spieren/index.html', oefen: 'tab',
    banken: [{ bank: 'spieren', ld: ['bouw', 'sarcomeer', 'myosine', 'impuls', 'kracht', 'paren'] }] },
  { id: 'fotosynthese-vwo', titel: 'Fotosynthese van dichtbij', vak: 'biologie', bestand: '../biologie/fotosynthese-vwo/index.html', oefen: 'tab',
    banken: [{ bank: 'fotosynthese-vwo', ld: ['bouw', 'lichtreactie', 'koppeling', 'calvin', 'productie', 'co2'] }] },
  { id: 'transport-in-planten', titel: 'Transport in planten', vak: 'biologie', bestand: '../biologie/transport-in-planten/index.html', oefen: 'tab',
    banken: [{ bank: 'transport-in-planten', ld: ['opname', 'potentiaal', 'omhoog', 'blad', 'huidmondje', 'bast'] }] },
  { id: 'ademhalingslab', titel: 'Ademhaling', vak: 'biologie', bestand: '../biologie/ademhaling/ademhalingslab.html', oefen: 'hash',
    banken: [{ bank: 'ademhaling-en-verbranding', ld: ['waarom', 'route', 'spieren', 'regeling', 'longblaasjes', 'weefsel', 'lucht', 'fijnstof', 'roken', 'ziekten', 'energie', 'schema', 'kringloop', 'dieren'] }] },

  { id: 'voortplantingslab', titel: 'Voortplanting', vak: 'biologie', bestand: '../biologie/voortplanting/voortplantingslab.html', oefen: 'hash',
    banken: [{ bank: 'voortplanting', ld: ['puberteit', 'organen', 'bevruchting', 'cyclus', 'zwangerschap', 'geboorte', 'voorbehoed', 'soa'] }] },

  { id: 'spijsverteringslab', titel: 'Spijsvertering', vak: 'biologie', bestand: '../biologie/spijsvertering/spijsverteringslab.html', oefen: 'hash',
    banken: [{ bank: 'voeding-en-vertering', ld: ['stelsel', 'vertering'] }] },

  /* ---------- natuurkunde ---------- */
  { id: 'magnetismelab', titel: 'Magnetisme', vak: 'natuurkunde', bestand: '../natuurkunde/magnetismelab/index.html', oefen: 'tab',
    banken: [{ bank: 'magnetisme', ld: ['eig', 'veld', 'toep', 'em', 'sterkte', 'stroom', 'opwek', 'freq', 'dynamo', 'trafo', 'trafoeig', 'traforeken', 'relais', 'reed'] }] },

  { id: 'warmtelab', titel: 'Warmte', vak: 'natuurkunde', bestand: '../natuurkunde/warmtelab/index.html', oefen: 'tab',
    banken: [{ bank: 'warmte', ld: ['temperatuur', 'transport', 'isoleren', 'fasen', 'uitzetten', 'bimetaal', 'kelvin'] }] },

  { id: 'energielab', titel: 'Energie en vermogen', vak: 'natuurkunde', bestand: '../natuurkunde/energielab/index.html', oefen: 'tab',
    banken: [{ bank: 'energie-en-vermogen', ld: ['omzetten', 'vermogen', 'energie', 'kosten', 'pui', 'rendement'] }] },

  { id: 'drijvenlab', titel: 'Drijven en zinken', vak: 'natuurkunde', bestand: '../natuurkunde/drijvenlab/index.html', oefen: 'tab',
    banken: [{ bank: 'drijven-en-vloeistofdruk', ld: ['dichtheid', 'drijven', 'diep', 'duikboot', 'druk', 'kracht'] }] },

  { id: 'spectrumlab', titel: 'Spectrum van waterstof', vak: 'natuurkunde', bestand: '../natuurkunde/spectrumlab/', oefen: 'hash',
    banken: [{ bank: 'spectrum', ld: ['niveaus', 'foton', 'golflengte', 'gebied', 'reeksen', 'absorptie', 'eenheden'] }] },

  { id: 'constructielab', titel: 'Bruggen en constructies', vak: 'natuurkunde', bestand: '../natuurkunde/constructielab/', oefen: 'hash',
    banken: [{ bank: 'constructies', ld: ['trekdruk', 'balk', 'driehoek', 'belasting', 'materialen', 'gewapend', 'ontwerpen'] }] },

  { id: 'heelallab', titel: 'Zon, maan en sterren', vak: 'natuurkunde', bestand: '../natuurkunde/heelallab/index.html', oefen: 'tab',
    banken: [{ bank: 'heelal', ld: ['zon', 'dagnacht', 'seizoen', 'fasen', 'verduister', 'hemel', 'planeet', 'stelsel', 'ae', 'omloop', 'soorten', 'onderzoek', 'ster', 'beeld', 'melkweg', 'komeet', 'satelliet', 'exo'] }] },

  { id: 'waterlab', titel: 'Water', vak: 'natuurkunde', bestand: '../natuurkunde/waterlab/index.html', oefen: 'tab',
    banken: [{ bank: 'water', ld: ['fasen', 'kristal', 'drijf', 'neerslag', 'thermo', 'soorten', 'ijken', 'overgang', 'koken', 'punten', 'zout', 'diagram'] }] },

  { id: 'bewegingslab', titel: 'Bewegingsdiagrammen', vak: 'natuurkunde', bestand: '../natuurkunde/bewegingslab/index.html',
    banken: [{ bank: 'bewegingen', ld: ['vastleggen', 'stdiagram', 'eenheden', 'eenparig', 'versnelling', 'versneld', 'val', 'vertraagd', 'grafieken'] }] },

  { id: 'verkeerslab', titel: 'Remweg en veiligheid', vak: 'natuurkunde', bestand: '../natuurkunde/verkeerslab.html',
    banken: [{ bank: 'bewegingen', ld: ['stopafstand'] }, { bank: 'kracht-en-beweging', ld: ['veiligheid'] }] },

  { id: 'verkeerslab-vwo3', titel: 'Remweg en veiligheid (vwo 3)', vak: 'natuurkunde', bestand: '../natuurkunde/verkeerslab.html?niveau=vwo3',
    banken: [{ bank: 'krachten-vwo3', ld: ['stop', 'botsing', 'druk'] }] },

  { id: 'quantummechanicalab', titel: 'Quantummechanica', vak: 'natuurkunde', bestand: '../natuurkunde/quantummechanicalab.html', oefen: 'tab',
    banken: [{ bank: 'quantummechanica', ld: ['spleten', 'fotoelektrisch', 'materiegolf', 'onbepaaldheid', 'golfpakket', 'tunneling', 'put', 'orbitalen', 'quantumgetallen'] }] },

  { id: 'gravitatielab', titel: 'Gravitatie', vak: 'natuurkunde', bestand: '../natuurkunde/gravitatielab/index.html',
    banken: [{ bank: 'gravitatie', ld: ['fg', 'g', 'paren', 'energie', 'cirkel', 'satelliet', 'ellips'] }] },
  { id: 'gravitatielab-havo', titel: 'Gravitatie (havo)', vak: 'natuurkunde', bestand: '../natuurkunde/gravitatielab/index.html?niveau=havo',
    banken: [{ bank: 'gravitatie', ld: ['fg', 'g', 'paren', 'cirkel', 'satelliet'] }] },
  { id: 'natuurwetten-modellen', titel: 'Natuurwetten en modellen', vak: 'natuurkunde', bestand: '../natuurkunde/natuurwetten-modellen/index.html', oefen: 'tab',
    banken: [{ bank: 'natuurwetten-modellen', ld: ['verband', 'vergelijking', 'rechtmaken', 'afgeleide', 'behoud', 'model', 'grenzen'] }] },
  { id: 'impuls-botsingen', titel: 'Impuls en botsingen', vak: 'natuurkunde', bestand: '../natuurkunde/impuls-botsingen/index.html', oefen: 'tab',
    banken: [{ bank: 'impuls-botsingen', ld: ['impuls', 'samen', 'uiteen', 'stoot', 'elastisch', 'combineren'] }] },
  { id: 'trillingen', titel: 'Trillingen', vak: 'natuurkunde', bestand: '../natuurkunde/trillingen/index.html', oefen: 'tab',
    banken: [{ bank: 'trillingen', ld: ['aflezen', 'kracht', 'veer', 'resonantie', 'slinger', 'fase', 'energie'] }] },
  { id: 'golven', titel: 'Golven', vak: 'natuurkunde', bestand: '../natuurkunde/golven/index.html', oefen: 'tab',
    banken: [{ bank: 'golven', ld: ['lopend', 'deeltjes', 'snaar', 'buis', 'fase', 'interferentie', 'tralie', 'doppler'] }] },
  { id: 'elektrische-velden', titel: 'Elektrische velden', vak: 'natuurkunde', bestand: '../natuurkunde/elektrische-velden/index.html', oefen: 'tab',
    banken: [{ bank: 'elektrische-velden', ld: ['lading', 'influentie', 'kracht'] }] },
  { id: 'elektrische-velden-vwo', titel: 'Elektrische velden (vwo)', vak: 'natuurkunde', bestand: '../natuurkunde/elektrische-velden/vwo.html', oefen: 'tab',
    banken: [{ bank: 'elektrische-velden', ld: ['coulomb', 'veld', 'platen', 'versnellen'] }] },
  { id: 'magnetische-velden', titel: 'Magnetische velden', vak: 'natuurkunde', bestand: '../natuurkunde/magnetische-velden/index.html', oefen: 'tab',
    banken: [{ bank: 'magnetische-velden', ld: ['draad', 'spoel', 'lorentz', 'inductie', 'deeltje', 'flux', 'inductiewet'] }] },
  { id: 'raaklijn-en-oppervlakte', titel: 'Raaklijn en oppervlakte', vak: 'natuurkunde', bestand: '../natuurkunde/raaklijn-en-oppervlakte/index.html', oefen: 'tab',
    banken: [{ bank: 'raaklijn-en-oppervlakte', ld: ['gemiddeld', 'raaklijn', 'oppervlak', 'versnelling', 'vertalen', 'versneld', 'film'] }] },
  { id: 'arbeid-en-energie', titel: 'Arbeid en energie', vak: 'natuurkunde', bestand: '../natuurkunde/arbeid-en-energie/index.html', oefen: 'tab',
    banken: [{ bank: 'arbeid-en-energie', ld: ['arbeid', 'bewegingsenergie', 'behoud', 'veer', 'vermogen', 'worp'] }] },
  { id: 'breking', titel: 'Breking', vak: 'natuurkunde', bestand: '../natuurkunde/breking/index.html', oefen: 'tab',
    banken: [{ bank: 'breking', ld: ['hoeken', 'richting', 'kleur', 'schijn', 'grenshoek', 'snellius', 'index', 'grensreken'] }] },
  { id: 'kleur-en-spectrum', titel: 'Kleur en spectrum', vak: 'natuurkunde', bestand: '../natuurkunde/kleur-en-spectrum/index.html', oefen: 'tab',
    banken: [{ bank: 'kleur-en-spectrum', ld: ['mengen', 'voorwerp', 'filter', 'inkt', 'lampen', 'soorten', 'golf'] }] },
  { id: 'licht-en-schaduw', titel: 'Licht en schaduw', vak: 'natuurkunde', bestand: '../natuurkunde/licht-en-schaduw/index.html', oefen: 'tab',
    banken: [{ bank: 'licht-en-schaduw', ld: ['bron', 'schaduw', 'half', 'spiegelwet', 'beeld'] }] },
  { id: 'lenzenlab', titel: 'Lenzen', vak: 'natuurkunde', bestand: '../natuurkunde/lenzenlab/index.html', oefen: 'tab',
    banken: [{ bank: 'lenzen', ld: ['bolhol', 'beeld', 'stralen', 'vergroting', 'formule', 'oog', 'sterkte', 'twee'] }] },
  { id: 'sterrenlicht', titel: 'Sterrenlicht', vak: 'natuurkunde', bestand: '../natuurkunde/sterrenlicht/index.html', oefen: 'tab',
    banken: [{ bank: 'sterrenlicht', ld: ['kromme', 'wien', 'lijnen', 'hr', 'stefan', 'kwadraat', 'doppler'] }] },
  { id: 'medische-beeldvorming', titel: 'Medische beeldvorming', vak: 'natuurkunde', bestand: '../natuurkunde/medische-beeldvorming/index.html', oefen: 'tab',
    banken: [{ bank: 'medische-beeldvorming', ld: ['techniek', 'rontgen', 'halvering', 'echo', 'mri', 'tracer', 'dosis'] }] },
  { id: 'sensoren-en-automaten', titel: 'Sensoren en automaten', vak: 'natuurkunde', bestand: '../natuurkunde/sensoren-en-automaten/index.html', oefen: 'tab',
    banken: [{ bank: 'sensoren-en-automaten', ld: ['onderdelen', 'kiezen', 'soorten', 'grens', 'dimmen', 'signaal', 'transistor', 'ijken', 'testen', 'digitaal'] }] },
  { id: 'luchtdruk', titel: 'Luchtdruk', vak: 'natuurkunde', bestand: '../natuurkunde/luchtdruk/index.html', oefen: 'tab',
    banken: [{ bank: 'luchtdruk', ld: ['overal', 'hoogte', 'barometer', 'eenheid', 'over', 'kracht', 'weer', 'vloeistof'] }] },
  { id: 'energiebronnen', titel: 'Energiebronnen en opslag', vak: 'natuurkunde', bestand: '../natuurkunde/energiebronnen/index.html', oefen: 'tab',
    banken: [{ bank: 'energiebronnen', ld: ['soort', 'keten', 'brandstof', 'capaciteit', 'wattuur', 'dichtheid', 'opslag', 'kiezen', 'milieu', 'meer'] }] },
  { id: 'energiebanden', titel: 'Energiebanden en halfgeleiders', vak: 'natuurkunde', bestand: '../natuurkunde/energiebanden/index.html', oefen: 'tab',
    banken: [{ bank: 'energiebanden', ld: ['tellen', 'banden', 'soort', 'ntcldr', 'pn', 'zonnecel'] }] },
  { id: 'kern-deeltjesprocessen', titel: 'Kern- en deeltjesprocessen', vak: 'natuurkunde', bestand: '../natuurkunde/kern-deeltjesprocessen/index.html', oefen: 'tab',
    banken: [{ bank: 'kern-deeltjesprocessen', ld: ['zien', 'versnellen', 'massadefect', 'binding', 'behoud', 'kruisen', 'quarks'] }] },
  { id: 'relativiteit', titel: 'Relativiteit', vak: 'natuurkunde', bestand: '../natuurkunde/relativiteit/index.html', oefen: 'tab',
    banken: [{ bank: 'relativiteit', ld: ['klassiek', 'licht', 'gamma', 'tijdrek', 'ruimtetijd', 'energie'] }] },

  { id: 'kracht-en-beweging', titel: 'Kracht, beweging en energie', vak: 'natuurkunde', bestand: '../natuurkunde/kracht-en-beweging/',
    banken: [{ bank: 'kracht-en-beweging', ld: ['voortstuwen', 'fma', 'arbeid', 'energie'] }] },

  { id: 'kracht-en-beweging-havo', titel: 'Kracht, beweging en energie (havo)', vak: 'natuurkunde', bestand: '../natuurkunde/kracht-en-beweging/?niveau=havo',
    banken: [{ bank: 'krachten-vwo3', ld: ['fma', 'weerstand', 'val', 'paren', 'gewicht'] }] },

  { id: 'kracht-en-beweging-vwo3', titel: 'Kracht, beweging en energie (vwo 3)', vak: 'natuurkunde', bestand: '../natuurkunde/kracht-en-beweging/?niveau=vwo3',
    banken: [{ bank: 'krachten-vwo3', ld: ['fma', 'weerstand', 'val', 'paren'] }] },

  { id: 'krachten-tekenen', titel: 'Krachten tekenen', vak: 'natuurkunde', bestand: '../natuurkunde/krachten/krachten-tekenen.html',
    banken: [{ bank: 'krachten', ld: ['begrip', 'pijlen', 'schalen'] }] },

  { id: 'krachten-tekenen-vwo3', titel: 'Krachten tekenen (vwo 3)', vak: 'natuurkunde', bestand: '../natuurkunde/krachten/krachten-tekenen.html?niveau=vwo3',
    banken: [{ bank: 'krachten-vwo3', ld: ['soort', 'pijl', 'zwaartepunt', 'evenwicht'] }] },

  { id: 'veren-krachtmeters', titel: 'Veren en krachtmeters', vak: 'natuurkunde', bestand: '../natuurkunde/krachten/veren-krachtmeters.html', oefen: 'hash',
    banken: [{ bank: 'krachten', ld: ['meten', 'zwaarte-veer'] }] },

  { id: 'veren-krachtmeters-vwo3', titel: 'Veren en krachtmeters (vwo 3)', vak: 'natuurkunde', bestand: '../natuurkunde/krachten/veren-krachtmeters.html?niveau=vwo3', oefen: 'hash',
    banken: [{ bank: 'krachten-vwo3', ld: ['fz', 'meten', 'veer'] }] },

  { id: 'krachten-samenstellen', titel: 'Krachten samenstellen', vak: 'natuurkunde', bestand: '../natuurkunde/krachten/krachten-samenstellen.html',
    banken: [{ bank: 'krachten', ld: ['resultante'] }] },

  { id: 'krachten-samenstellen-havo', titel: 'Krachten samenstellen (havo)', vak: 'natuurkunde', bestand: '../natuurkunde/krachten/krachten-samenstellen.html?niveau=havo',
    banken: [{ bank: 'krachten', ld: ['resultante'] }, { bank: 'krachten-vwo3', ld: ['fres', 'gewicht'] }] },

  { id: 'krachten-samenstellen-vwo3', titel: 'Krachten samenstellen (vwo 3)', vak: 'natuurkunde', bestand: '../natuurkunde/krachten/krachten-samenstellen.html?niveau=vwo3',
    banken: [{ bank: 'krachten-vwo3', ld: ['fres', 'gewicht'] }] },

  { id: 'hefbomen-katrollen', titel: 'Hefbomen en katrollen', vak: 'natuurkunde', bestand: '../natuurkunde/hefbomen-katrollen.html',
    banken: [{ bank: 'krachten', ld: ['momenten', 'katrollen'] }] },

  { id: 'druk', titel: 'Druk', vak: 'natuurkunde', bestand: '../natuurkunde/druk.html',
    banken: [{ bank: 'krachten', ld: ['druk'] }] },

  { id: 'schakelingenlab', titel: 'Schakelingen bouwen', vak: 'natuurkunde', bestand: '../natuurkunde/schakelingenlab/schakelingenlab.html',
    banken: [{ bank: 'schakelingen', ld: ['symbolen', 'kring', 'serieparallel', 'sensoren'] }] },

  { id: 'practicum-elektriciteit', titel: 'Practicum elektriciteit', vak: 'natuurkunde', bestand: '../natuurkunde/schakelingenlab/practicum.html',
    banken: [{ bank: 'schakelingen', ld: ['schakelaars', 'meten', 'verdeling', 'rekenen'] }] },

  { id: 'geluidlab', titel: 'Geluid', vak: 'natuurkunde', bestand: '../natuurkunde/geluidlab.html', oefen: 'tab',
    banken: [{ bank: 'geluid', ld: ['trilling', 'frequentie', 'amplitude', 'klankkleur', 'trillingstijd', 'golflengte', 'gehoor', 'oor', 'snelheid', 'oscilloscoop', 'decibel', 'schade', 'antigeluid'] }] },

  { id: 'gaslab', titel: 'Gassen en druk', vak: 'natuurkunde', bestand: '../natuurkunde/gaslab.html', oefen: 'tab',
    banken: [{ bank: 'gassen', ld: ['deeltjes', 'wetten', 'algemeen'] }] },
  { id: 'materialenlab', titel: 'Materiaaleigenschappen', vak: 'natuurkunde', bestand: '../natuurkunde/materialenlab.html', oefen: 'tab',
    banken: [{ bank: 'materiaaleigenschappen', ld: ['cohesie', 'rek', 'spanning', 'emod'] }] },

  /* ---------- techniek ---------- */
  { id: 'motorenlab', titel: 'Verbrandingsmotoren', vak: 'techniek', bestand: '../techniek/motorenlab/index.html', oefen: 'tab',
    banken: [{ bank: 'aandrijftechniek', ld: ['verbrand'] }, { bank: 'motoren', ld: ['beweging', 'onderdelen', 'slagen', 'kleppen', 'diesel', 'tweetakt', 'rekenen', 'storingen'] }] },

  { id: 'elektromotorlab', titel: 'Elektromotoren', vak: 'techniek', bestand: '../techniek/elektromotorlab/', oefen: 'hash',
    banken: [{ bank: 'aandrijftechniek', ld: ['elektro'] }, { bank: 'elektromotoren', ld: ['regel', 'draai', 'commutator', 'vermogen', 'belasting', 'borstelloos', 'draaistroom', 'storingen'] }] },

  { id: 'logische-schakelingen', titel: 'Logische schakelingen', vak: 'techniek', bestand: '../techniek/logische-schakelingen/', oefen: 'tab',
    banken: [{ bank: 'besturingstechniek', ld: ['logica'] }, { bank: 'logische-schakelingen', ld: ['poorten', 'sensor', 'geheugen', 'tabel', 'algebra', 'opteller', 'talstelsel', 'karnaugh', 'flipflop'] }] },
  { id: 'stoomlab', titel: 'Stoom en warmte', vak: 'techniek', bestand: '../techniek/stoomlab/', oefen: 'hash',
    banken: [{ bank: 'thermische-machines', ld: ['stoom', 'machine'] }, { bank: 'stoom-en-warmte', ld: ['warmtemotor', 'stoom', 'stoommachine', 'vulling', 'arbeid', 'stirling', 'rendement', 'centrale'] }] },

  { id: 'hydraulieklab', titel: 'Hydrauliek', vak: 'techniek', bestand: '../techniek/hydraulieklab/', oefen: 'hash',
    banken: [{ bank: 'aandrijftechniek', ld: ['hydro'] }, { bank: 'hydrauliek', ld: ['onderdelen', 'ventiel', 'druk', 'pascal', 'debiet', 'vermogen', 'storingen'] }] },
  { id: 'transmissielab', titel: 'Overbrengingen', vak: 'techniek', bestand: '../techniek/transmissielab/', oefen: 'hash',
    banken: [{ bank: 'aandrijftechniek', ld: ['overbreng', 'keuze'] }, { bank: 'overbrengingen', ld: ['onderdelen', 'richting', 'verhouding', 'toerental', 'koppel', 'versnelling', 'differentieel'] }] },
  { id: 'warmtepomplab', titel: 'Warmtepomp en koelkast', vak: 'techniek', bestand: '../techniek/warmtepomplab/', oefen: 'hash',
    banken: [{ bank: 'thermische-machines', ld: ['koel', 'cop', 'storing'] }, { bank: 'warmtepomp', ld: ['onderdelen', 'kringloop', 'balans', 'cop', 'kelvin', 'kosten', 'begrip'] }] },
  { id: 'plclab', titel: 'Besturen met een PLC', vak: 'techniek', bestand: '../techniek/plclab/', oefen: 'hash',
    banken: [{ bank: 'besturingstechniek', ld: ['plc', 'program', 'signaal', 'veilig'] }, { bank: 'plc', ld: ['io', 'contact', 'logica', 'zelfhouding', 'timer', 'lezen', 'storing'] }] },
  { id: 'laslab', titel: 'Lassen', vak: 'techniek', bestand: '../techniek/laslab/', oefen: 'hash',
    banken: [{ bank: 'lastechniek', ld: ['proces', 'warmte', 'staal', 'fout', 'keur', 'ontwerp'] }, { bank: 'lassen', ld: ['methode', 'onderdelen', 'vermogen', 'inbreng', 'punt', 'veilig', 'fouten'] }] },
  { id: 'veilig-werken', titel: 'Veilig werken en practicummateriaal', vak: 'natuurkunde',
    bestand: '../natuurkunde/veilig-werken/index.html', oefen: 'tab',
    niveaus: ['vmbo-bk', 'vmbo-kgt'],
    banken: [{ bank: 'nask-start', ld: ['veilig', 'glas', 'brander'] }] },
  { id: 'gereedschap', titel: 'Gereedschap en machines', vak: 'techniek', bestand: '../techniek/gereedschap/index.html', oefen: 'tab',
    banken: [{ bank: 'gereedschap', ld: ['herkennen', 'kiezen', 'volgorde', 'machines', 'veilig'] }] },

  /* ---------- hoger onderwijs ---------- */
  { id: 'orbitallab', titel: 'Orbitalen en elektronenconfiguratie', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/orbitallab/index.html', oefen: 'tab',
    banken: [{ bank: 'atoombouw', ld: ['kwantumgetallen', 'vormen', 'vulvolgorde', 'configuratie', 'edelgas', 'hund', 'ionen'] }] },

  { id: 'stereolab', titel: 'Stereochemie', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/stereolab/index.html', oefen: 'tab',
    banken: [{ bank: 'stereochemie', ld: ['herken', 'prio', 'rs3d', 'wig', 'fischer', 'verband'] }] },

  { id: 'conformaties', titel: 'Conformaties', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/conformaties/', oefen: 'hash',
    banken: [{ bank: 'conformaties', ld: ['newman', 'spanning', 'stoel', 'eengroep', 'cistrans'] }] },
  { id: 'reactiemechanismen', titel: 'Substitutie en eliminatie (SN1, SN2, E1, E2)', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/reactiemechanismen/', oefen: 'hash',
    banken: [{ bank: 'reactiemechanismen', ld: ['substraat', 'reagens', 'mechanisme', 'snelheid', 'product'] }] },
  { id: 'spectroscopie', titel: 'Spectroscopie', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/spectroscopie/', oefen: 'hash',
    banken: [{ bank: 'spectroscopie', ld: ['tellen', 'integratie', 'splitsing', 'ligging', 'ir', 'structuur'] }] },
  { id: 'bewegingsvergelijkingen', titel: 'Bewegingsvergelijkingen', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/bewegingsvergelijkingen/index.html', oefen: 'tab',
    banken: [{ bank: 'bewegingsvergelijkingen', ld: ['vector', 'krachten', 'weerstand', 'cirkel', 'massa'] }] },
  { id: 'potentiele-energie', titel: 'Potentiële energie en stabiliteit', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/potentiele-energie/index.html', oefen: 'tab',
    banken: [{ bank: 'potentiele-energie', ld: ['arbeid', 'kracht', 'diagram', 'trilling', 'effectief', 'midden'] }] },
  { id: 'rotatie', titel: 'Draaien van starre lichamen', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/rotatie/index.html', oefen: 'tab',
    banken: [{ bank: 'rotatie', ld: ['traagheid', 'moment', 'rollen', 'behoud', 'gyro'] }] },
  { id: 'statica', titel: 'Statica', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/statica/index.html', oefen: 'tab',
    banken: [{ bank: 'statica', ld: ['moment', 'reacties', 'snede', 'vakwerk', 'grens'] }] },
  { id: 'sterkteleer', titel: 'Sterkteleer', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/sterkteleer/index.html', oefen: 'tab',
    banken: [{ bank: 'sterkteleer', ld: ['trek', 'buiging', 'schuif', 'knik', 'mohr'] }] },
  { id: 'trillingen-en-lagrange', titel: 'Demping, koppeling en Lagrange', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/trillingen-en-lagrange/index.html', oefen: 'tab',
    banken: [{ bank: 'trillingen-en-lagrange', ld: ['demping', 'aandrijving', 'koppeling', 'lagrange', 'gebruik'] }] },
  { id: 'additie', titel: 'Additie aan alkenen', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/additie/', oefen: 'hash',
    banken: [{ bank: 'additie', ld: ['kation', 'product', 'regel', 'stereo', 'reagens'] }] },
  { id: 'aromatische-substitutie', titel: 'Aromatische substitutie', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/aromatische-substitutie/', oefen: 'hash',
    banken: [{ bank: 'aromatische-substitutie', ld: ['elektrofiel', 'klasse', 'plaats', 'snelheid', 'fc'] }] },
  { id: 'kinetische-gastheorie', titel: 'Kinetische gastheorie', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/kinetische-gastheorie/index.html', oefen: 'tab',
    banken: [{ bank: 'kinetische-gastheorie', ld: ['druk', 'snelheid', 'verdeling', 'vrijheid', 'weg'] }] },
  { id: 'kringprocessen', titel: 'Kringprocessen', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/kringprocessen/index.html', oefen: 'tab',
    banken: [{ bank: 'kringprocessen', ld: ['arbeid', 'wet', 'adiabaat', 'kring', 'motor', 'koel'] }] },
  { id: 'entropie', titel: 'Entropie', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/entropie/index.html', oefen: 'tab',
    banken: [{ bank: 'entropie', ld: ['tellen', 'bronnen', 'warm', 'gas', 'grens', 'verlies'] }] },
  { id: 'fasediagrammen', titel: 'Fasediagrammen', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/fasediagrammen/index.html', oefen: 'tab',
    banken: [{ bank: 'fasediagrammen', ld: ['lezen', 'dampdruk', 'gibbs', 'waals', 'vrijheid', 'mengsel'] }] },
  { id: 'wet-van-gauss', titel: 'Wet van Gauss', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/wet-van-gauss/index.html', oefen: 'tab',
    banken: [{ bank: 'wet-van-gauss', ld: ['veld', 'flux', 'gauss', 'bol', 'lijn', 'geleider'] }] },
  { id: 'potentiaal-en-condensator', titel: 'Potentiaal en condensatoren', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/potentiaal-en-condensator/index.html', oefen: 'tab',
    banken: [{ bank: 'potentiaal-en-condensator', ld: ['potentiaal', 'arbeid', 'helling', 'capaciteit', 'schakelen', 'energie'] }] },
  { id: 'magnetisch-veld-van-stromen', titel: 'Magnetisch veld van stromen', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/magnetisch-veld-van-stromen/index.html', oefen: 'tab',
    banken: [{ bank: 'magnetisch-veld-van-stromen', ld: ['draad', 'biot', 'ampere', 'dik', 'spoel', 'kracht'] }] },
  { id: 'inductie-en-zelfinductie', titel: 'Inductie en zelfinductie', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/inductie-en-zelfinductie/index.html', oefen: 'tab',
    banken: [{ bank: 'inductie-en-zelfinductie', ld: ['faraday', 'lenz', 'bewegen', 'zelfinductie', 'rl', 'energie'] }] },
  { id: 'wisselstroom-complex', titel: 'Wisselstroom met complexe getallen', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/wisselstroom-complex/index.html', oefen: 'tab',
    banken: [{ bank: 'wisselstroom-complex', ld: ['fasor', 'impedantie', 'serie', 'resonantie', 'filter', 'vermogen'] }] },
  { id: 'maxwell-en-golven', titel: 'Maxwell en elektromagnetische golven', vak: 'hoger-onderwijs', bestand: '../hoger-onderwijs/maxwell-en-golven/index.html', oefen: 'tab',
    banken: [{ bank: 'maxwell-en-golven', ld: ['verplaatsing', 'wetten', 'golf', 'energie', 'druk', 'medium'] }] },

  /* ---------- rekenen (de labs "Rekenen, …"; data-vak wiskunde) ---------- */
  { id: 'rekenen-hele-getallen', titel: 'Rekenen, Hele getallen', vak: 'wiskunde', bestand: '../rekenen/hele-getallen.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['hele'] }, { bank: 'eenheden', ld: ['groot'] }] },

  { id: 'rekenen-optellen-aftrekken', titel: 'Rekenen, Optellen en aftrekken', vak: 'wiskunde', bestand: '../rekenen/optellen-aftrekken.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['optaf'] }] },

  { id: 'rekenen-tafels', titel: 'Rekenen, Tafels en vermenigvuldigen', vak: 'wiskunde', bestand: '../rekenen/tafels.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['tafels'] }] },

  { id: 'rekenen-delen', titel: 'Rekenen, Delen en rest', vak: 'wiskunde', bestand: '../rekenen/delen.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['delen'] }] },

  { id: 'rekenen-rekenregels', titel: 'Rekenen, Rekenregels en volgorde', vak: 'wiskunde', bestand: '../rekenen/rekenregels.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['volgorde'] }] },

  { id: 'rekenen-delers-veelvouden', titel: 'Rekenen, Delers en veelvouden', vak: 'wiskunde', bestand: '../rekenen/delers-veelvouden.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['delers'] }] },

  { id: 'rekenen-breuken', titel: 'Rekenen, Breuken', vak: 'wiskunde', bestand: '../rekenen/breuken.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['breuk'] }] },

  { id: 'rekenen-rekenen-met-breuken', titel: 'Rekenen, Rekenen met breuken', vak: 'wiskunde', bestand: '../rekenen/rekenen-met-breuken.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['breukreken'] }] },

  { id: 'rekenen-kommagetallen', titel: 'Rekenen, Kommagetallen', vak: 'wiskunde', bestand: '../rekenen/kommagetallen.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['komma'] }, { bank: 'eenheden', ld: ['afronden'] }] },

  { id: 'rekenen-rekenen-met-kommagetallen', titel: 'Rekenen, Rekenen met kommagetallen', vak: 'wiskunde', bestand: '../rekenen/rekenen-met-kommagetallen.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['kommareken'] }] },

  { id: 'rekenen-negatieve-getallen', titel: 'Rekenen, Negatieve getallen', vak: 'wiskunde', bestand: '../rekenen/negatieve-getallen.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['negatief'] }] },

  { id: 'rekenen-machten-wortels', titel: 'Rekenen, Machten, wortels en grote getallen', vak: 'wiskunde', bestand: '../rekenen/machten-wortels.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['machten'] }, { bank: 'eenheden', ld: ['notatie'] }] },

  { id: 'rekenen-schatten-rekenmachine', titel: 'Rekenen, Schatten en rekenmachine', vak: 'wiskunde', bestand: '../rekenen/schatten-rekenmachine.html',
    banken: [{ bank: 'rekenen-getallen', ld: ['schatten'] }, { bank: 'eenheden', ld: ['vuistregel'] }] },

  { id: 'rekenen-verhoudingen', titel: 'Rekenen, Verhoudingen', vak: 'wiskunde', bestand: '../rekenen/verhoudingen.html',
    banken: [{ bank: 'rekenen-toepassen', ld: ['verhouding'] }] },

  { id: 'rekenen-breuk-van-hoeveelheid', titel: 'Rekenen, Breuk van een hoeveelheid', vak: 'wiskunde', bestand: '../rekenen/breuk-van-hoeveelheid.html',
    banken: [{ bank: 'rekenen-toepassen', ld: ['breukvan'] }] },

  { id: 'rekenen-procenten', titel: 'Rekenen, Procenten', vak: 'wiskunde', bestand: '../rekenen/procenten.html',
    banken: [{ bank: 'procenten', ld: ['deel', 'totaal'] }] },

  { id: 'rekenen-procentuele-verandering', titel: 'Rekenen, Procentuele verandering', vak: 'wiskunde', bestand: '../rekenen/procentuele-verandering.html',
    banken: [{ bank: 'procenten', ld: ['verandering', 'factor', 'oud', 'punt'] }] },

  { id: 'rekenen-snelheid-prijs', titel: 'Rekenen, Snelheid en prijs per maat', vak: 'wiskunde', bestand: '../rekenen/snelheid-prijs.html',
    banken: [{ bank: 'rekenen-toepassen', ld: ['prijs'] }, { bank: 'eenheden', ld: ['snelheid'] }] },

  { id: 'rekenen-geld-budget', titel: 'Rekenen, Geld en budget', vak: 'wiskunde', bestand: '../rekenen/geld-budget.html',
    banken: [{ bank: 'rekenen-toepassen', ld: ['geld'] }] },

  { id: 'rekenen-schaal', titel: 'Rekenen, Schaal en gelijkvormigheid', vak: 'wiskunde', bestand: '../rekenen/schaal.html',
    banken: [{ bank: 'vlakke-figuren', ld: ['schaal'] }, { bank: 'gelijkvormigheid', ld: ['factor'] }] },

  { id: 'rekenen-meten', titel: 'Rekenen, Meten en eenheden', vak: 'wiskunde', bestand: '../rekenen/meten.html',
    banken: [{ bank: 'eenheden', ld: ['lengte', 'vuistregel'] }] },

  { id: 'rekenen-maten-omrekenen', titel: 'Rekenen, Maten omrekenen', vak: 'wiskunde', bestand: '../rekenen/maten-omrekenen.html',
    banken: [{ bank: 'eenheden', ld: ['lengte', 'oppinh'] }] },

  { id: 'rekenen-tijd', titel: 'Rekenen, Tijd en kalender', vak: 'wiskunde', bestand: '../rekenen/tijd.html',
    banken: [{ bank: 'eenheden', ld: ['tijd'] }] },

  { id: 'rekenen-omtrek-oppervlakte', titel: 'Rekenen, Omtrek en oppervlakte', vak: 'wiskunde', bestand: '../rekenen/omtrek-oppervlakte.html',
    banken: [{ bank: 'oppervlakte', ld: ['rechthoek', 'driehoek', 'parallel', 'vierhoek'] }] },

  { id: 'rekenen-cirkel', titel: 'Rekenen, Cirkel', vak: 'wiskunde', bestand: '../rekenen/cirkel.html',
    banken: [{ bank: 'oppervlakte', ld: ['cirkel'] }] },

  { id: 'rekenen-inhoud', titel: 'Rekenen, Inhoud en oppervlak van lichamen', vak: 'wiskunde', bestand: '../rekenen/inhoud.html',
    banken: [{ bank: 'oppervlakte', ld: ['hoekig', 'rond'] }] },

  { id: 'rekenen-ruimtefiguren', titel: 'Rekenen, Ruimtefiguren en aanzichten', vak: 'wiskunde', bestand: '../rekenen/ruimtefiguren.html',
    banken: [{ bank: 'ruimtemeetkunde', ld: ['figuren', 'uitslag', 'aanzicht'] }] },

  { id: 'rekenen-hoeken-figuren', titel: 'Rekenen, Lijnen, hoeken en figuren', vak: 'wiskunde', bestand: '../rekenen/hoeken-figuren.html',
    banken: [{ bank: 'hoeken-meten', ld: ['hoeksoort', 'neerleggen'] }, { bank: 'vlakke-figuren', ld: ['namen', 'hoeken'] }] },

  { id: 'rekenen-plaats-symmetrie', titel: 'Rekenen, Plaats, routes en symmetrie', vak: 'wiskunde', bestand: '../rekenen/plaats-symmetrie.html',
    banken: [{ bank: 'rekenen-toepassen', ld: ['plaats'] }] },

  { id: 'rekenen-pythagoras', titel: 'Rekenen, Pythagoras en goniometrie', vak: 'wiskunde', bestand: '../rekenen/pythagoras.html',
    banken: [{ bank: 'pythagoras', ld: ['c', 'a'] }, { bank: 'goniometrie', ld: ['zijden', 'tan'] }] },

  { id: 'rekenen-tabellen', titel: 'Rekenen, Tabellen', vak: 'wiskunde', bestand: '../rekenen/tabellen.html',
    banken: [{ bank: 'rekenen-toepassen', ld: ['tabel'] }] },

  { id: 'rekenen-grafieken', titel: 'Rekenen, Assenstelsel en grafieken', vak: 'wiskunde', bestand: '../rekenen/grafieken.html',
    banken: [{ bank: 'vergelijkingen', ld: ['grafieken'] }, { bank: 'verbanden', ld: ['per'] }] },

  { id: 'rekenen-formules', titel: 'Rekenen, Formules en lineaire verbanden', vak: 'wiskunde', bestand: '../rekenen/formules.html',
    banken: [{ bank: 'vergelijkingen', ld: ['tabellen', 'snijpunt'] }, { bank: 'lijnen', ld: ['fw', 'form'] }] },

  { id: 'rekenen-groei', titel: 'Rekenen, Groei, machten en omgekeerd evenredig', vak: 'wiskunde', bestand: '../rekenen/groei.html',
    banken: [{ bank: 'groei', ld: ['factor', 'tabel'] }] },

  { id: 'rekenen-vergelijkingen', titel: 'Rekenen, Vergelijkingen en modellen', vak: 'wiskunde', bestand: '../rekenen/vergelijkingen.html',
    banken: [{ bank: 'vergelijkingen', ld: ['eenvoudig', 'beide', 'balans', 'context'] }] },

  { id: 'rekenen-patronen', titel: 'Rekenen, Patronen, algoritmen en netwerken', vak: 'wiskunde', bestand: '../rekenen/patronen.html',
    banken: [{ bank: 'rekenen-toepassen', ld: ['patroon'] }] },

  { id: 'rekenen-diagrammen', titel: 'Rekenen, Diagrammen', vak: 'wiskunde', bestand: '../rekenen/diagrammen.html',
    banken: [{ bank: 'statistiek', ld: ['aflezen'] }, { bank: 'procenten', ld: ['misleid'] }] },

  { id: 'rekenen-gemiddelde', titel: 'Rekenen, Gemiddelde, mediaan en spreiding', vak: 'wiskunde', bestand: '../rekenen/gemiddelde.html',
    banken: [{ bank: 'statistiek', ld: ['gemiddelde', 'gewogen', 'medmod', 'kwartiel'] }] },

  { id: 'rekenen-kans', titel: 'Rekenen, Kans', vak: 'wiskunde', bestand: '../rekenen/kans.html',
    banken: [{ bank: 'kans', ld: ['kans', 'twee'] }] },

  /* ---------- wiskunde ---------- */
  { id: 'vergelijkingen', titel: 'Vergelijkingen oplossen', vak: 'wiskunde', bestand: '../wiskunde/vergelijkingen/index.html',
    banken: [{ bank: 'vergelijkingen', ld: ['eenvoudig', 'beide', 'haakjes', 'balans', 'tabellen', 'grafieken', 'snijpunt', 'inklemmen', 'context'] }],
    uitleg: { haakjes: '../wiskunde/vergelijkingen/index.html' } },

  { id: 'vlakke-figuren', titel: 'Vlakke figuren', vak: 'wiskunde', bestand: '../wiskunde/vlakke-figuren/index.html',
    banken: [{ bank: 'vlakke-figuren', ld: ['namen', 'hoeken', 'maten', 'samen', 'ontbreekt', 'schaal'] }, { bank: 'hoeken-bij-lijnen', ld: ['snijden', 'lijnen', 'combineren'] }],
    uitleg: { maten: '../wiskunde/vlakke-figuren/index.html', samen: '../wiskunde/vlakke-figuren/index.html',
              ontbreekt: '../wiskunde/vlakke-figuren/index.html', schaal: '../wiskunde/vlakke-figuren/index.html' } },

  { id: 'geodriehoek', titel: 'Geodriehoek', vak: 'wiskunde', bestand: '../wiskunde/geodriehoek.html', oefen: 'tab',
    banken: [{ bank: 'hoeken-meten', ld: ['hoeksoort', 'getallenboog', 'neerleggen', 'tekenen'] }] },

  { id: 'koershoekmeter', titel: 'Koershoekmeter', vak: 'wiskunde', bestand: '../wiskunde/koershoekmeter.html', oefen: 'tab',
    banken: [{ bank: 'hoeken-meten', ld: ['hoeksoort', 'groot', 'koershoek', 'windrichting', 'koersmeten'] }] },

  { id: 'parabolenlab', titel: 'Parabolen', vak: 'wiskunde', bestand: '../wiskunde/parabolenlab.html',
    banken: [{ bank: 'parabolen', ld: ['fw', 'vorm', 'top', 'nul', 'topvorm', 'opst'] }] },

  { id: 'pythagoraslab', titel: 'Stelling van Pythagoras', vak: 'wiskunde', bestand: '../wiskunde/pythagoraslab.html',
    banken: [{ bank: 'pythagoras', ld: ['schuin', 'c', 'a', 'recht', 'toep', 'ruimte'] }] },

  { id: 'goniometrielab', titel: 'Sinus, cosinus, tangens', vak: 'wiskunde', bestand: '../wiskunde/goniometrielab.html',
    banken: [{ bank: 'goniometrie', ld: ['zijden', 'helling', 'tan', 'sincos', 'hoek', 'ruimte'] }] },

  { id: 'gelijkvormigheidslab', titel: 'Gelijkvormigheid', vak: 'wiskunde', bestand: '../wiskunde/gelijkvormigheidslab.html',
    banken: [{ bank: 'gelijkvormigheid', ld: ['factor', 'tabel', 'hoeken', 'zand', 'snavel', 'x', 'ruimte'] }] },

  { id: 'herleidlab', titel: 'Herleiden', vak: 'wiskunde', bestand: '../wiskunde/herleidlab.html',
    banken: [{ bank: 'herleiden', ld: ['haak', 'twee', 'merk', 'breuk', 'gebr', 'wortel', 'wvgl', 'afspl'] }] },

  { id: 'letterslab', titel: 'Rekenen met letters', vak: 'wiskunde', bestand: '../wiskunde/letterslab.html', oefen: 'tab',
    banken: [{ bank: 'rekenen-met-letters', ld: ['termen', 'product', 'haakjes', 'machten', 'breuken', 'wetnot', 'machtdeel', 'omschrijf'] }] },

  { id: 'ongelijkhedenlab', titel: 'Ongelijkheden', vak: 'wiskunde', bestand: '../wiskunde/ongelijkhedenlab.html',
    banken: [{ bank: 'ongelijkheden', ld: ['lin', 'int', 'graf', 'kw', 'bijz'] }] },

  { id: 'lijnenlab', titel: 'Lijnen en stelsels', vak: 'wiskunde', bestand: '../wiskunde/lijnenlab.html',
    banken: [{ bank: 'lijnen', ld: ['fw', 'form', 'assen', 'snij', 'pqr', 'stelsel'] }] },

  { id: 'groeilab', titel: 'Groei', vak: 'wiskunde', bestand: '../wiskunde/groeilab.html',
    banken: [{ bank: 'groei', ld: ['factor', 'formule', 'eenheid', 'tabel', 'wanneer'] }] },

  { id: 'verbandenlab', titel: 'Periodieke functies en machten', vak: 'wiskunde', bestand: '../wiskunde/verbandenlab.html',
    banken: [{ bank: 'verbanden', ld: ['per', 'vooruit', 'vorm', 'top', 'vgl', 'wortel'] }] },

  { id: 'imaginaire-getallen', titel: 'Imaginaire getallen', vak: 'wiskunde', bestand: '../wiskunde/imaginaire-getallen.html',
    banken: [{ bank: 'imaginaire-getallen', ld: ['rek', 'kwart', 'macht', 'vlak', 'keeri', 'eenplusi'] }] },

  { id: 'complexe-getallen', titel: 'Rekenen met complexe getallen', vak: 'wiskunde', bestand: '../wiskunde/complexe-getallen.html',
    banken: [{ bank: 'complexe-getallen', ld: ['optel', 'maal', 'conj', 'mod', 'arg', 'deel', 'pool'] }] },

  { id: 'poolvorm-euler', titel: 'Poolvorm en Euler', vak: 'wiskunde', bestand: '../wiskunde/poolvorm-euler.html',
    banken: [{ bank: 'poolvorm-euler', ld: ['pool', 'euler', 'maal', 'macht', 'wortel'] }] },

  { id: 'complexe-vergelijkingen', titel: 'Vergelijkingen met complexe oplossingen', vak: 'wiskunde', bestand: '../wiskunde/complexe-vergelijkingen.html',
    banken: [{ bank: 'complexe-vergelijkingen', ld: ['neg', 'disc', 'abc', 'afsplits', 'paar', 'grafiek'] }] },

  { id: 'statistieklab', titel: 'Statistiek', vak: 'wiskunde', bestand: '../wiskunde/statistieklab.html',
    banken: [{ bank: 'statistiek', ld: ['aflezen', 'staaf', 'histo', 'steelblad', 'lijn', 'cirkel', 'gemiddelde', 'gewogen', 'medmod', 'kwartiel', 'boxplot', 'klassen', 'steelmaak'] }] },

  { id: 'procentenlab', titel: 'Procenten', vak: 'wiskunde', bestand: '../wiskunde/procentenlab/index.html',
    banken: [{ bank: 'procenten', ld: ['deel', 'verandering', 'factor', 'oud', 'totaal', 'punt', 'inter', 'misleid', 'artikel'] }] },
  { id: 'oppervlaktelab', titel: 'Oppervlakte', vak: 'wiskunde', bestand: '../wiskunde/oppervlaktelab.html', oefen: 'tab',
    banken: [{ bank: 'oppervlakte', ld: ['rechthoek', 'driehoek', 'parallel', 'ruit', 'vierhoek', 'cirkel', 'hoekig', 'rond', 'gemengd', 'sector'] }] },

  { id: 'kanslab', titel: 'Kans', vak: 'wiskunde', bestand: '../wiskunde/kanslab/index.html',
    banken: [{ bank: 'kans', ld: ['kans', 'relfreq', 'twee', 'rooster', 'telregel'] }] },

  { id: 'kwadratische-vergelijkingen', titel: 'Kwadratische vergelijkingen', vak: 'wiskunde', bestand: '../wiskunde/kwadratische-vergelijkingen/index.html',
    banken: [{ bank: 'kwadratische-vergelijkingen', ld: ['factoren', 'kwadraat', 'abc', 'discr', 'methode', 'grafiek', 'context'] }] },

  { id: 'ruimtelab', titel: 'Ruimtefiguren', vak: 'wiskunde', bestand: '../wiskunde/ruimtelab.html',
    banken: [{ bank: 'ruimtemeetkunde', ld: ['figuren', 'uitslag', 'aanzicht', 'perspectief', 'diagonaalvlak', 'coordinaten', 'hoogtelijnen', 'rooster', 'uitslag2', 'doorsnede', 'profiel', 'inhoud'] }] },

  { id: 'eenhedenlab', titel: 'Afronden en omrekenen', vak: 'wiskunde', bestand: '../wiskunde/eenhedenlab.html',
    banken: [{ bank: 'eenheden', ld: ['afronden', 'groot', 'notatie', 'lengte', 'oppinh', 'tijd', 'snelheid', 'vuistregel', 'opslag'] }] },

  { id: 'differentieren', titel: "Differentiëren", vak: 'wiskunde', bestand: '../wiskunde/differentieren.html',
    banken: [{ bank: 'differentieren', ld: ['gem', 'grafiek', 'macht', 'product', 'ketting', 'bijz', 'raaklijn', 'toppen', 'optimaal', 'verdiep'] }] },
  { id: 'functies-en-transformaties', titel: "Functies en transformaties", vak: 'wiskunde', bestand: '../wiskunde/functies-en-transformaties.html',
    banken: [{ bank: 'functies-en-transformaties', ld: ['domein', 'schuif', 'rek', 'volgorde', 'asym', 'samen', 'abs', 'inverse', 'delen'] }] },
  { id: 'goniometrische-functies', titel: "Goniometrische functies", vak: 'wiskunde', bestand: '../wiskunde/goniometrische-functies.html',
    banken: [{ bank: 'goniometrische-functies', ld: ['rad', 'cirkel', 'exact', 'kenmerk', 'opstel', 'verg', 'periode', 'som', 'tril'] }] },
  { id: 'logaritmen', titel: "Logaritmen en het getal e", vak: 'wiskunde', bestand: '../wiskunde/logaritmen.html',
    banken: [{ bank: 'logaritmen', ld: ['begrip', 'grafiek', 'regels', 'expverg', 'logverg', 'tijd', 'schaal', 'e', 'papier'] }] },
  { id: 'symmetrie-en-verplaatsen', titel: "Symmetrie en verplaatsen", vak: 'wiskunde', bestand: '../wiskunde/symmetrie-en-verplaatsen.html',
    banken: [{ bank: 'symmetrie-en-verplaatsen', ld: ['spiegel', 'as', 'schuif', 'draai', 'draaisym', 'punt', 'welke', 'vlak'] }] },
  { id: 'tellen-en-kansregels', titel: "Tellen en kansregels", vak: 'wiskunde', bestand: '../wiskunde/tellen-en-kansregels.html',
    banken: [{ bank: 'tellen-en-kansregels', ld: ['soort', 'perm', 'comb', 'pascal', 'binomium', 'kans', 'som', 'voorwaarde', 'onafh', 'omkeren', 'voortbrengend'] }] },
  { id: 'kansverdelingen', titel: "Kansverdelingen", vak: 'wiskunde', bestand: '../wiskunde/kansverdelingen.html',
    banken: [{ bank: 'kansverdelingen', ld: ['ev', 'spel', 'sd', 'wortel', 'binomiaal', 'cumulatief', 'musigma', 'vuist', 'normaal', 'grens', 'benader', 'hoger'] }] },
  { id: 'integreren', titel: "Integreren", vak: 'wiskunde', bestand: '../wiskunde/integreren.html',
    banken: [{ bank: 'integreren', ld: ['prim', 'ketting', 'bepaald', 'onder', 'tussen', 'wentel', 'gemiddeld', 'benader'] }] },
  { id: 'sinusregel-cosinusregel', titel: "Sinusregel en cosinusregel", vak: 'wiskunde', bestand: '../wiskunde/sinusregel-cosinusregel.html',
    banken: [{ bank: 'sinusregel-cosinusregel', ld: ['paar', 'zijde', 'hoek', 'aantal', 'cosregel', 'opp', 'kiezen', 'praktijk'] }] },
  { id: 'vectoren', titel: "Vectoren en coördinaten", vak: 'wiskunde', bestand: '../wiskunde/vectoren.html',
    banken: [{ bank: 'vectoren', ld: ['kental', 'lengte', 'ontbind', 'inp', 'lijn', 'afstand', 'cirkel', 'pool'] }] },
  { id: 'cirkels-bewijzen', titel: "Cirkels en bewijzen", vak: 'wiskunde', bestand: '../wiskunde/cirkels-bewijzen.html',
    banken: [{ bank: 'cirkels-bewijzen', ld: ['helft', 'boog', 'thales', 'koorden', 'straal', 'congruent', 'reden', 'bewijs'] }] },
  { id: 'matrices', titel: "Matrices en determinanten", vak: 'wiskunde', bestand: '../wiskunde/matrices.html',
    banken: [{ bank: 'matrices', ld: ['optel', 'maal', 'vlak', 'det', 'inv', 'stelsel', 'cramer', 'vegen'] }] },
  { id: 'kegelsneden', titel: "Kegelsneden", vak: 'wiskunde', bestand: '../wiskunde/kegelsneden.html',
    banken: [{ bank: 'kegelsneden', ld: ['herken', 'par', 'ell', 'hyp', 'stel', 'schuif', 'param', 'lijn'] }] },
  { id: 'steekproef-en-toetsen', titel: "Steekproef en toetsen", vak: 'wiskunde', bestand: '../wiskunde/steekproef-en-toetsen.html',
    banken: [{ bank: 'steekproef-en-toetsen', ld: ['steekproef', 'interval', 'omvang', 'phi', 'effect', 'verband', 'regressie', 'hypothese', 'toets', 'hoger'] }] },
  { id: 'rente-en-beleggen', titel: "Rente en beleggen", vak: 'wiskunde', bestand: '../wiskunde/rente-en-beleggen.html',
    banken: [{ bank: 'rente-en-beleggen', ld: ['winst', 'enkelvoudig', 'samengesteld', 'afschrijving', 'rendement', 'terug', 'maand', 'contant', 'optie'] }] },
  { id: 'rijen', titel: "Rijen en sommen", vak: 'wiskunde', bestand: '../wiskunde/rijen.html',
    banken: [{ bank: 'rijen', ld: ['herken', 'direct', 'recursie', 'twee', 'som_rek', 'som_meet', 'sigma', 'oneindig', 'evenwicht'] }] },
  { id: 'limieten', titel: "Limieten en reeksen", vak: 'wiskunde', bestand: '../wiskunde/limieten.html',
    banken: [{ bank: 'limieten', ld: ['begrip', 'herleid', 'oneindig', 'asymptoot', 'standaard', 'sprong', 'hopital', 'reeks', 'straal', 'taylor'] }] },
  { id: 'differentiaalvergelijkingen', titel: "Differentiaalvergelijkingen", vak: 'wiskunde', bestand: '../wiskunde/differentiaalvergelijkingen.html',
    banken: [{ bank: 'differentiaalvergelijkingen', ld: ['controle', 'opstellen', 'veld', 'evenwicht', 'groei', 'euler', 'scheiden', 'logistisch', 'lineair', 'tweede'] }] },
  { id: 'getaltheorie', titel: "Getaltheorie", vak: 'wiskunde', bestand: '../wiskunde/getaltheorie.html',
    banken: [{ bank: 'getaltheorie', ld: ['stelsels', 'modulo', 'euclides', 'dio', 'inverse', 'crt', 'fermat'] }] },
  { id: 'grafen-netwerken', titel: "Grafen en netwerken", vak: 'wiskunde', bestand: '../wiskunde/grafen-netwerken.html',
    banken: [{ bank: 'grafen-netwerken', ld: ['graaf', 'euler', 'hamilton', 'kortste', 'bomen', 'vlak', 'kleuren'] }] },
  { id: 'groepen-permutaties', titel: "Groepen en permutaties", vak: 'wiskunde', bestand: '../wiskunde/groepen-permutaties.html',
    banken: [{ bank: 'groepen', ld: ['symmetrie', 'perm', 'kring', 'groep', 'tabel', 'onder', 'lagrange'] }] },
  { id: 'logica-bewijzen', titel: "Logica, verzamelingen en bewijzen", vak: 'wiskunde', bestand: '../wiskunde/logica-bewijzen.html',
    banken: [{ bank: 'logica-bewijzen', ld: ['bew', 'omk', 'verz', 'direct', 'onger', 'ind', 'onein'] }] },
  { id: 'optimaliseren-voorwaarden', titel: "Optimaliseren met voorwaarden", vak: 'wiskunde', bestand: '../wiskunde/optimaliseren-voorwaarden.html',
    banken: [{ bank: 'optimaliseren-voorwaarden', ld: ['voorwaarden', 'gebied', 'lp', 'isolijn', 'ongelijk', 'discriminant', 'derde'] }] },
  { id: 'construeren', titel: 'Meetkundig construeren', vak: 'wiskunde', bestand: '../wiskunde/construeren/', oefen: 'hash',
    banken: [{ bank: 'construeren', ld: ['afstand', 'middelloodlijn', 'bissectrice', 'zwaartehoogte', 'plaatsen'] }] },

  { id: 'bevolkingslab', titel: 'Bevolking', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/bevolkingslab/index.html', oefen: 'tab',
    banken: [{ bank: 'bevolking', ld: ['piramide', 'natuurlijk', 'migratie', 'groei', 'vergrijzing', 'cohort', 'voorspellen'] }] },

  { id: 'weerlab', titel: 'Weer en klimaat', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/weerlab/index.html', oefen: 'tab',
    banken: [{ bank: 'weer-en-klimaat', ld: ['afkoelen', 'regenschaduw', 'kringloop', 'landschap', 'klimaat'] }] },

  { id: 'van-berg-tot-zandkorrel', titel: 'Van berg tot zandkorrel', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/van-berg-tot-zandkorrel/index.html', oefen: 'tab',
    banken: [{ bank: 'van-berg-tot-zandkorrel', ld: ['verwering', 'afbraak', 'reis', 'landschap', 'gesteente', 'gebergte'] }] },
  { id: 'kaarten-lezen', titel: 'Kaarten lezen', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/kaarten-lezen/index.html', oefen: 'tab',
    banken: [{ bank: 'kaarten-lezen', ld: ['hoogte', 'doorsnede', 'schaal', 'kiezen'] }] },
  { id: 'hoe-nederland-ontstond', titel: 'Hoe Nederland ontstond', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/hoe-nederland-ontstond/index.html', oefen: 'tab',
    banken: [{ bank: 'hoe-nederland-ontstond', ld: ['krachten', 'grond', 'tijd', 'mens'] }] },
  { id: 'hoogwater', titel: 'Hoogwater', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/hoogwater/index.html', oefen: 'tab',
    banken: [{ bank: 'hoogwater', ld: ['afvoer', 'gevolgen', 'maatregelen', 'kust'] }] },
  { id: 'gesteentekringloop', titel: "Gesteentekringloop", vak: 'aardrijkskunde', bestand: '../aardrijkskunde/gesteentekringloop/index.html', oefen: 'tab',
    banken: [{ bank: 'gesteentekringloop', ld: ["groepen", "kenmerk", "kringloop", "processen", "continent"] }] },
  { id: 'continenten-op-drift', titel: "Continenten op drift", vak: 'aardrijkskunde', bestand: '../aardrijkskunde/continenten-op-drift/index.html', oefen: 'tab',
    banken: [{ bank: 'continenten-op-drift', ld: ["bewijs", "opbouw", "motor", "vervorming", "tijd"] }] },
  { id: 'globalisering', titel: "Globalisering", vak: 'aardrijkskunde', bestand: '../aardrijkskunde/globalisering/index.html', oefen: 'tab',
    banken: [{ bank: 'globalisering', ld: ["krimp", "handel", "macht", "productie", "gevolg"] }] },
  { id: 'landschapszones', titel: "Landschapszones en landdegradatie", vak: 'aardrijkskunde', bestand: '../aardrijkskunde/landschapszones/index.html', oefen: 'tab',
    banken: [{ bank: 'landschapszones', ld: ["zones", "bodem", "erosie", "droog", "dooi"] }] },
  { id: 'zuid-amerika', titel: "Zuid-Amerika", vak: 'aardrijkskunde', bestand: '../aardrijkskunde/zuid-amerika/index.html', oefen: 'tab',
    banken: [{ bank: 'zuid-amerika', ld: ["klimaat", "grondstof", "economie", "ruimte", "risico"] }] },
  { id: 'randstad-en-wijk', titel: "Randstad, wijk en buurt", vak: 'aardrijkskunde', bestand: '../aardrijkskunde/randstad-en-wijk/index.html', oefen: 'tab',
    banken: [{ bank: 'randstad-en-wijk', ld: ["regio", "voorziening", "beleid", "stad", "wijk"] }] },
  { id: 'wereldsteden-vs', titel: "Wereldsteden in de VS", vak: 'aardrijkskunde', bestand: '../aardrijkskunde/wereldsteden-vs/index.html', oefen: 'tab',
    banken: [{ bank: 'wereldsteden-vs', ld: ["wereldstad", "opbouw", "economie", "ongelijk"] }] },
  { id: 'vulkanen', titel: 'Vulkanen', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/vulkanen/index.html', oefen: 'tab',
    banken: [{ bank: 'vulkanen', ld: ['magma', 'typen', 'platen', 'hotspot', 'risico'] }] },
  { id: 'zeestromen', titel: 'Zeestromen', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/zeestromen/index.html', oefen: 'tab',
    banken: [{ bank: 'zeestromen', ld: ['soorten', 'klimaat', 'diepte'] }] },
  { id: 'voetafdruk', titel: 'Voetafdruk en verborgen water', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/voetafdruk/index.html', oefen: 'tab',
    banken: [{ bank: 'voetafdruk', ld: ['begrippen', 'vergelijken', 'water', 'kiezen'] }] },
  { id: 'energietransitie', titel: 'Energietransitie', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/energietransitie/index.html', oefen: 'tab',
    banken: [{ bank: 'energietransitie', ld: ['bronnen', 'cijfers', 'afwegen', 'ruimte', 'balans', 'koolstof'] }] },
  { id: 'grondstof-tot-product', titel: 'Van grondstof tot product', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/grondstof-tot-product/index.html', oefen: 'tab',
    banken: [{ bank: 'grondstof-tot-product', ld: ['keten', 'wereld', 'afval', 'kring'] }] },
  { id: 'waterbalans', titel: 'Waterbalans en watertekort', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/waterbalans/index.html', oefen: 'tab',
    banken: [{ bank: 'waterbalans', ld: ['balans', 'irrigatie', 'dammen', 'tekort'] }] },
  { id: 'de-stad', titel: 'De stad', vak: 'aardrijkskunde', bestand: '../aardrijkskunde/de-stad/index.html', oefen: 'tab',
    banken: [{ bank: 'de-stad', ld: ['opbouw', 'groei', 'wereld', 'wonen'] }] },

  { id: 'evenwicht', titel: 'Chemisch evenwicht', vak: 'scheikunde', bestand: '../scheikunde/evenwicht/index.html', oefen: 'hash',
    banken: [{ bank: 'evenwicht', ld: ['begrip', 'voorwaarde', 'kq', 'tabel', 'ksv', 'beschouwing'] }] },
  { id: 'energie', titel: 'Energie bij reacties', vak: 'scheikunde', bestand: '../scheikunde/energie/index.html', oefen: 'hash',
    banken: [{ bank: 'energie-bij-reacties', ld: ['exoendo', 'diagram', 'reactiewarmte', 'co2', 'calorimeter', 'rendement'] }] },
  { id: 'bindingen', titel: 'Bindingen en roosters', vak: 'scheikunde', bestand: '../scheikunde/bindingen/index.html', oefen: 'hash',
    banken: [{ bank: 'bindingen', ld: ['soort', 'atoombinding', 'lewis', 'polair', 'bouw', 'molecuul', 'hbrug', 'metaal', 'ion', 'verbreken'] }] },
  { id: 'buffers', titel: 'Buffers', vak: 'scheikunde', bestand: '../scheikunde/buffers/index.html',
    banken: [{ bank: 'buffers', ld: ['ph', 'werking', 'phbuffer', 'toevoegen', 'bereiden', 'verdunnen', 'context'] }] },

  { id: 'amfolyten', titel: 'Amfolyten', vak: 'scheikunde', bestand: '../scheikunde/amfolyten/index.html',
    banken: [{ bank: 'amfolyten', ld: ['herken', 'reacties', 'zuurbase', 'diagram', 'reken', 'context'] }] },

  { id: 'elektrochemielab', titel: 'Elektrochemie', vak: 'scheikunde', bestand: '../scheikunde/elektrochemielab/index.html',
    banken: [{ bank: 'elektrochemie', ld: ['cel', 'stroom', 'halfreacties', 'bronspanning', 'apparaten', 'energie', 'transitie'] }] },

  { id: 'enzymen', titel: 'Enzymen', vak: 'scheikunde', bestand: '../scheikunde/enzymen/index.html',
    banken: [{ bank: 'enzymen', ld: ['begrip', 'specifiek', 'activering', 'snelheid', 'omstandigheden', 'remmers'] }] },

  /* ---------- maatschappijleer ---------- */
  { id: 'zetels-verdelen', titel: 'Zetels verdelen', vak: 'maatschappijleer', bestand: '../maatschappijleer/zetels-verdelen/index.html', oefen: 'tab',
    banken: [{ bank: 'politiek-en-democratie', ld: ['kiesstelsel', 'kiesdeler', 'voorkeur', 'formatie'] }] },

  { id: 'wetgeving', titel: 'Wetgeving', vak: 'maatschappijleer', bestand: '../maatschappijleer/wetgeving/index.html', oefen: 'tab',
    banken: [{ bank: 'politiek-en-democratie', ld: ['wetsroute', 'rechten', 'machten'] }] },

  { id: 'bestuurslagen', titel: 'Bestuurslagen', vak: 'maatschappijleer', bestand: '../maatschappijleer/bestuurslagen/index.html', oefen: 'tab',
    banken: [{ bank: 'politiek-en-democratie', ld: ['lagen', 'organen'] }] },

  { id: 'rijksbegroting', titel: 'Rijksbegroting', vak: 'maatschappijleer', bestand: '../maatschappijleer/rijksbegroting/index.html', oefen: 'tab',
    banken: [{ bank: 'politiek-en-democratie', ld: ['begroting', 'tekort'] }] },

  { id: 'gemeente', titel: 'Gemeente', vak: 'maatschappijleer', bestand: '../maatschappijleer/gemeente/index.html', oefen: 'tab',
    banken: [{ bank: 'politiek-en-democratie', ld: ['gemeente', 'lagen', 'organen'] }] },

  { id: 'nieuws', titel: 'Nieuws en nepnieuws', vak: 'maatschappijleer', bestand: '../maatschappijleer/nieuws/index.html', oefen: 'tab',
    banken: [{ bank: 'nieuws-en-media', ld: ['bron', 'signalen', 'verspreiding', 'maatregelen'] }] },

  /* ---------- geschiedenis ---------- */
  { id: 'tijdvakken', titel: 'De tien tijdvakken', vak: 'geschiedenis', bestand: '../geschiedenis/tijdvakken/index.html', oefen: 'tab',
    banken: [{ bank: 'tijdvakken', ld: ['volgorde', 'eeuw', 'kenmerk', 'bron', 'indeling'] }] },
  { id: 'jagers-boeren-oudheid', titel: 'Jagers, boeren en oudheid', vak: 'geschiedenis', bestand: '../geschiedenis/jagers-boeren-oudheid/index.html', oefen: 'tab',
    banken: [{ bank: 'jagers-boeren-oudheid', ld: ['landbouw', 'egypte', 'grieken', 'romeinen', 'geloof'] }] },
  { id: 'middeleeuwen', titel: 'Middeleeuwen', vak: 'geschiedenis', bestand: '../geschiedenis/middeleeuwen/index.html', oefen: 'tab',
    banken: [{ bank: 'middeleeuwen', ld: ['heren', 'geloof', 'stad', 'onrust', 'bron'] }] },

  { id: 'opstand-en-republiek', titel: 'Ontdekkers, Opstand en Republiek', vak: 'geschiedenis', bestand: '../geschiedenis/opstand-en-republiek/index.html', oefen: 'tab',
    banken: [{ bank: 'opstand-en-republiek', ld: ['reizen', 'reformatie', 'opstand', 'republiek', 'bronnen'] }] },
  { id: 'slavernij-en-kolonisatie', titel: 'Slavernij en kolonisatie', vak: 'geschiedenis', bestand: '../geschiedenis/slavernij-en-kolonisatie/index.html', oefen: 'tab',
    banken: [{ bank: 'slavernij-en-kolonisatie', ld: ['kolonie', 'handel', 'plantage', 'afschaffing', 'bron'] }] },
  { id: 'verlichting-en-revolutie', titel: 'Verlichting en Franse Revolutie', vak: 'geschiedenis', bestand: '../geschiedenis/verlichting-en-revolutie/index.html', oefen: 'tab',
    banken: [{ bank: 'verlichting-en-revolutie', ld: ['standen', 'verlichting', 'oorzaak', 'verloop', 'gelijk', 'nederland'] }] },

  /* ---------- talen ---------- */
  { id: 'grammaticalab', titel: 'Grammatica: alles', vak: 'nederlands', bestand: '../nederlands/grammaticalab/index.html', oefen: 'tab',
    banken: [{ bank: 'nederlands-grammatica', ld: ['zn', 'lw', 'bn', 'vn', 'ww', 'vz', 'tw', 'vg', 'pv', 'wg', 'og', 'lv', 'mv'] }] },

  { id: 'nederlands-spelling', titel: 'Spelling, grammatica en stijl: alles', vak: 'nederlands', bestand: '../nederlands/spelling/index.html', oefen: 'tab',
    banken: [{ bank: 'nederlands-spelling', ld: ['pv-tt', 'sterk-zwak', 'vt-zwak', 'vt-sterk', 'onregelmatig', 'vd', 'd-t', 'meervoud', 'verkleinwoord', 'bn', 'hoofdletters', 'de-het', 'verwijs', 'vergelijking', 'volledig', 'zinsopbouw', 'formuleren', 'email'] }, { bank: 'nederlands-grammatica', ld: ['soortww', 'ng', 'bijzin', 'betr'] }, { bank: 'nederlands-grammatica-2', ld: ['aanwvr', 'bijvbep', 'zdzin', 'bijvbijzin'] }, { bank: 'nederlands-woordenschat', ld: ['schooltaal'] }, { bank: 'nederlands-stijl', ld: ['woordvorming', 'beeldspraak', 'stijlfiguren', 'stijlfouten', 'taalvarianten'] }, { bank: 'nederlands-spelling-2', ld: ['pv-bijzin', 'gw', 'engels', 'tijden', 'homofoon', 'leestekens', 'leenwoorden', 'koppelteken', 'tussenletters', 'aaneen'] }, { bank: 'nederlands-lezen', ld: ['media'] }] },

  { id: 'bronnen-en-reclame', titel: 'Bronnen en reclame', vak: 'nederlands', bestand: '../nederlands/spelling/bronnen-en-reclame.html', oefen: 'tab',
    banken: [{ bank: 'nederlands-lezen', ld: ['media'] }] },

  { id: 'nederlands-lezen', titel: 'Teksten lezen', vak: 'nederlands', bestand: '../nederlands/lezen/index.html', oefen: 'tab',
    banken: [{ bank: 'nederlands-lezen', ld: ['woordraden', 'tekstdoel', 'stappenplan', 'kernzin'] }] },

  { id: 'nederlands-taal-herkennen', titel: 'Taal herkennen', vak: 'nederlands', bestand: '../nederlands/taal-herkennen/index.html', oefen: 'tab',
    banken: [{ bank: 'nederlands-lezen', ld: ['figuurlijk', 'register', 'feitmening'] }] },

  { id: 'nederlands-gedichten', titel: 'Stijlfiguren in gedichten', vak: 'nederlands', bestand: '../nederlands/stijlfiguren-in-gedichten/index.html', oefen: 'tab',
    banken: [{ bank: 'nederlands-stijl', ld: ['gedichten', 'beeldspraak', 'stijlfiguren'] }] },

  { id: 'nederlands-tekstverbanden', titel: 'Tekstverbanden', vak: 'nederlands', bestand: '../nederlands/tekstverbanden/index.html', oefen: 'tab',
    banken: [{ bank: 'nederlands-lezen', ld: ['tekstverband', 'hoofdbij'] }] },

  { id: 'nederlands-verhalen', titel: 'Verhalen lezen', vak: 'nederlands', bestand: '../nederlands/verhalen-lezen/index.html', oefen: 'tab',
    banken: [{ bank: 'nederlands-fictie', ld: ['fictie1', 'verteller', 'fictie2'] }] },

  { id: 'engels-grammatica', titel: 'Grammatica: alles (Engels)', vak: 'engels', bestand: '../engels/grammatica/index.html', oefen: 'tab',
    banken: [{ bank: 'engels-grammatica', ld: ['to-be', 'present-simple-s', 'have-got', 'present-simple-vragen', 'present-continuous', 'simple-of-continuous', 'past-simple-regelmatig', 'past-simple-onregelmatig', 'present-perfect', 'toekomst', 'can-must-should', 'a-an', 'meervoud', 'some-any', 'much-many', 'voornaamwoorden', 'trappen', 'woordvolgorde'] }] },

  { id: 'frans-grammatica', titel: 'Grammatica: alles (Frans)', vak: 'frans', bestand: '../frans/grammatica/index.html', oefen: 'tab',
    banken: [{ bank: 'frans-grammatica', ld: ['etre', 'avoir', 'werkwoorden-er', 'aller-faire', 'futur-proche', 'passe-compose-avoir', 'passe-compose-etre', 'wederkerend', 'lidwoorden', 'bijvoeglijk-naamwoord', 'bezittelijk', 'meervoud', 'delend-lidwoord', 'a-de-lidwoord', 'ontkenning', 'vragen'] }] },

  { id: 'frans-bovenbouw', titel: 'Grammatica bovenbouw: alles (Frans)', vak: 'frans', bestand: '../frans/grammatica/bovenbouw.html', oefen: 'tab',
    banken: [{ bank: 'frans-bovenbouw', ld: ['werkwoorden-ir-re', 'onregelmatig-1', 'onregelmatig-2', 'imparfait', 'passe-compose-imparfait', 'wederkerend-verleden', 'futur-simple', 'conditionnel', 'imperatif', 'vergelijken', 'bijwoord', 'voorwerp', 'y', 'voorzetsels-landen', 'qui-que', 'wat-vertalen', 'woordvolgorde'] }] },

  { id: 'duits-grammatica', titel: 'Grammatica: alles (Duits)', vak: 'duits', bestand: '../duits/grammatica/index.html', oefen: 'tab',
    banken: [{ bank: 'duits-grammatica', ld: ['sein-haben', 'praesens', 'sterke-werkwoorden', 'modale-werkwoorden', 'perfekt', 'praeteritum-sein-haben', 'lidwoorden', 'nominativ-akkusativ', 'dativ', 'voorzetsels-vaste-naamval', 'keuzevoorzetsels', 'bezittelijk', 'persoonlijke-voornaamwoorden', 'meervoud', 'scheidbare-werkwoorden', 'woordvolgorde', 'nicht-kein'] },
      { bank: 'duits-grammatica-2', ld: ['werden', 'geslacht-regels', 'vraagwoorden', 'hoofdletters-umlaut', 'getallen-en-data', 'kloktijden'] }] },
  { id: 'duits-bovenbouw', titel: 'Grammatica bovenbouw: alles (Duits)', vak: 'duits', bestand: '../duits/grammatica/bovenbouw.html', oefen: 'tab',
    banken: [{ bank: 'duits-bovenbouw', ld: ['praeteritum-regelmatig', 'praeteritum-modaal', 'sterke-werkwoorden-vormen', 'wuerde-haette', 'naamval-kiezen', 'dieser-jeder-welcher', 'mein-kein-naamvallen', 'genitiv', 'bijvoeglijk-na-der', 'bijvoeglijk-na-ein', 'vergelijken', 'welk-voorzetsel'] }] },
];
