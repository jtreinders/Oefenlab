// Lab "Passé composé of imparfait". Eigen zinnen (geschreven voor Oefenlab, 2026). Notatie: zie gedeeld/taallab.js.
// Elke zin geeft genoeg context voor één goed antwoord. Geen zinnen met "je" bij Kiezen: je of j' zou het antwoord verraden.
const HOE = 'Welk werkwoord beschrijft hoe het was?', BEZIG = 'Welk werkwoord zegt wat al bezig was?', VAAK = 'Welk werkwoord noemt een gewoonte van vroeger?', TOEN = 'Welk werkwoord vertelt wat er gebeurde? Klik beide woorden aan.';
/* Hulpteksten bij Uitleg (proef, issue #2233). Sleutels: `wat` (de uitleg bovenaan), de `id` van een voorbeeld en
   `zo-doe-je-het`. `snap` = Ik snap het nog niet, `meer` = Leg me meer uit, `geen` = waarom er geen knop is.
   De knoppen komen uit gedeeld/uitleghulp.js. */
const HULP = {
  wat: {
    snap: `<p>In het Nederlands gebruik je voor allebei dezelfde verleden tijd: <i>het regende</i> en <i>Paul ging naar buiten</i>. Daarom voel je het verschil niet vanzelf. In het Frans moet je kiezen.</p>
<p>Denk aan een film.</p>
<ul><li>Het <b>decor</b>: het weer, hoe het eruitzag, wat er al gaande was. Dat is de <b>imparfait</b>.</li>
<li>De <b>actie</b>: wat er op een moment gebeurt en het verhaal verder brengt. Dat is de <b>passé composé</b>.</li></ul>
<div data-uh-anim="tijdlijn-verleden"></div>`
  },
  'vb-achtergrond': {
    snap: `<p>Zet de twee werkwoorden op een tijdlijn.</p>
<ul><li><i lang="fr">Il pleuvait</i>: de regen was al begonnen en ging door. Je weet niet wanneer hij begon of ophield. Dat doet er ook niet toe.</li>
<li><i lang="fr">Paul est sorti</i>: dat gebeurt op één moment, midden in die regen.</li></ul>
<p>Een test voor wat al bezig was: kun je in het Nederlands <i>was aan het …</i> zeggen? <i>Het was aan het regenen</i> kan. Dat wordt imparfait. <i>Paul was aan het naar buiten gaan</i> zeg je niet. Dat is de gebeurtenis.</p>`,
    voorkennis: [{ naar: 'imparfait.html?tab=uitleg', tekst: 'Imparfait', waarom: 'Daar oefen je hoe je de vormen van de imparfait maakt, zoals pleuvait.' },
      { naar: 'passe-compose-etre.html?tab=uitleg', tekst: 'Passé composé met être', waarom: 'Daar staat waarom het est sorti is en niet a sorti.' }]
  },
  'vb-gewoonte': {
    snap: `<p>Hier is niets 'al bezig'. Toch is het imparfait, want het is een <b>gewoonte</b>: iets wat vroeger steeds terugkwam.</p>
<p>Je herkent het aan woorden die zeggen dat iets vaker gebeurde, zonder te tellen: <i lang="fr">avant</i> (vroeger), <i lang="fr">tous les samedis</i> (elke zaterdag).</p>
<p>Vergelijk het met één keer:</p>
<ul><li><i lang="fr">Avant, elle jouait au tennis tous les samedis.</i> Vroeger, elke week weer.</li>
<li><i lang="fr">Samedi, elle a joué au tennis.</i> Afgelopen zaterdag, één keer.</li></ul>`,
    meer: `<p>Er is een uitzondering waar veel leerlingen in trappen. Wordt het aantal keren <b>geteld</b>, of is de periode <b>afgesloten</b>, dan gebruik je toch de passé composé.</p>
<ul><li><i lang="fr">Elle a joué trois fois au tennis.</i> Drie keer: geteld.</li>
<li><i lang="fr">Pendant deux ans, elle a joué au tennis.</i> Twee jaar lang: een afgesloten periode.</li></ul>
<p>Het gaat er dus niet om hoe lang of hoe vaak iets was. Het gaat erom of je het als een afgerond geheel bekijkt.</p>`
  },
  'vb-reeks': {
    snap: `<p>Dit is een ketting van gebeurtenissen. Vraag na elk werkwoord: <b>en toen?</b></p>
<ol><li><i lang="fr">Il a pris son sac.</i> Hij pakte zijn tas. En toen?</li>
<li><i lang="fr">Il est parti.</i> Hij ging weg.</li></ol>
<p>De eerste handeling is klaar voordat de tweede begint. Elke schakel in zo'n ketting is passé composé. Het woord <i lang="fr">puis</i> (daarna) wijst je de weg.</p>
<p>Let ook op de vorm: de passé composé bestaat altijd uit <b>twee woorden</b>. Je klikt ze daarom allebei aan.</p>`,
    voorkennis: [{ naar: 'passe-compose-avoir.html?tab=uitleg', tekst: 'Passé composé met avoir', waarom: 'Daar oefen je vormen zoals a pris.' }]
  },
  'zo-doe-je-het': {
    snap: `<p>Een uitgewerkt voorbeeld met de drie stappen.</p>
<p lang="fr"><i>Quand j'étais petit, j'avais un chien. Un jour, il a disparu.</i></p>
<ol><li><b>Lees alles.</b> Het gaat over vroeger, over een hond die op een dag verdween.</li>
<li><b>Vraag het per werkwoord.</b> <i lang="fr">J'étais petit</i>: hoe het was. <i lang="fr">J'avais un chien</i>: hoe het was. <i lang="fr">Il a disparu</i>: wat er gebeurde.</li>
<li><b>Kies de tijd.</b> Twee keer imparfait voor de achtergrond, één keer passé composé voor de gebeurtenis.</li></ol>
<p><i lang="fr">Un jour</i> (op een dag) kondigt aan dat er iets gaat gebeuren.</p>`,
    meer: `<p>Een paar werkwoorden krijgen in de passé composé een andere betekenis. Bij deze werkwoorden zie je goed wat de twee tijden doen.</p>
<table><thead><tr><th>imparfait: hoe het was</th><th>passé composé: wat er gebeurde</th></tr></thead><tbody>
<tr><td><i lang="fr">je savais</i>: ik wist</td><td><i lang="fr">j'ai su</i>: ik kwam te weten</td></tr>
<tr><td><i lang="fr">je voulais</i>: ik wilde</td><td><i lang="fr">j'ai voulu</i>: ik probeerde</td></tr>
<tr><td><i lang="fr">il y avait</i>: er was</td><td><i lang="fr">il y a eu</i>: er gebeurde</td></tr></tbody></table>
<p>Een voorbeeld: <i lang="fr">Il y avait du monde</i> (er waren veel mensen). <i lang="fr">Il y a eu un accident</i> (er gebeurde een ongeluk).</p>`
  },
  boom: { geen: 'De beslisboom is zelf al hulp in kleine stappen, met een voorbeeld bij elke uitkomst.' },
  vervolg: [
    { naar: 'wederkerend-verleden.html', tekst: 'Wederkerend: verleden tijd', waarom: 'Daar maak je de passé composé van werkwoorden zoals se lever.' },
    { naar: 'conditionnel.html', tekst: 'Conditionnel', waarom: 'Die tijd gebruikt dezelfde uitgangen als de imparfait.' }
  ]
};

/* Animatie bij `wat`: een tijdlijn. De balk is wat al bezig was (imparfait), de stip is één gebeurtenis (passé composé).
   Draait alleen in de browser; het controlescript leest dit bestand ook in Node. */
if (typeof window !== 'undefined' && window.UitlegHulp) {
  const INKT = '#16233b', VAK = '#3730a3', ZACHT = '#e0e7ff', PUNT = '#b45309';
  const deel = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  window.UitlegHulp.animaties['tijdlijn-verleden'] = {
    duur: 12000, fasen: 4, naam: 'Tijdlijn: een lange balk voor wat bezig was en een stip voor één gebeurtenis.',
    teken(t) {
      const balk = 40 + 270 * deel(t, 0.03, 0.9), stip = deel(t, 0.42, 0.5), na = t >= 0.62;
      let s = `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" font-family="inherit">`;
      s += `<line x1="20" y1="150" x2="336" y2="150" stroke="${INKT}" stroke-width="2"/><path d="M336 144l10 6-10 6z" fill="${INKT}"/>`;
      s += `<text x="20" y="174" font-size="14" fill="${INKT}">vroeger</text><text x="346" y="174" font-size="14" fill="${INKT}" text-anchor="end">later</text>`;
      s += `<rect x="40" y="104" width="${balk - 40}" height="24" rx="6" fill="${ZACHT}" stroke="${VAK}" stroke-width="2"/>`;
      s += `<text x="40" y="78" font-size="16" font-weight="700" fill="${VAK}">il pleuvait</text><text x="40" y="96" font-size="14" fill="${INKT}">imparfait</text>`;
      if (stip > 0) {
        s += `<line x1="200" y1="${150 - 104 * stip}" x2="200" y2="150" stroke="${PUNT}" stroke-width="3"/><circle cx="200" cy="${150 - 104 * stip}" r="8" fill="${PUNT}" stroke="${INKT}" stroke-width="1.5"/>`;
        if (stip >= 1) s += `<text x="214" y="40" font-size="16" font-weight="700" fill="${PUNT}">Paul est sorti</text><text x="214" y="58" font-size="14" fill="${INKT}">passé composé</text>`;
      }
      s += '</svg>';
      const zin = t < 0.42 ? 'Het regent al. De balk groeit: dit is bezig en duurt een tijd. Imparfait: il pleuvait.'
        : !na ? 'Dan gebeurt er iets, op één moment: Paul gaat naar buiten. Passé composé: Paul est sorti.'
        : 'De regen gaat gewoon door. De balk is de achtergrond, de stip is de gebeurtenis.';
      return { svg: s, tekst: zin };
    }
  };
}

export default {
  titel: 'Passé composé of imparfait',
  hulp: HULP,
  regels: {
    beschrijving: '<b>Imparfait</b>, want de zin beschrijft <b>hoe het was</b>: het weer, een plaats, een uiterlijk, een gevoel of een situatie.',
    gewoonte: '<b>Imparfait</b>, want het was een <b>gewoonte</b>: iemand deed het vroeger vaak of altijd.',
    bezig: '<b>Imparfait</b>, want dit was <b>al bezig</b> toen er iets anders gebeurde.',
    gebeurtenis: '<b>Passé composé</b>, want dit is een <b>gebeurtenis</b> die is afgelopen. Je kunt vragen: wat gebeurde er?',
    reeks: '<b>Passé composé</b>, want dit is de <b>volgende stap</b> in het verhaal. Je kunt vragen: en toen?'
  },
  uitleg: {
    wat: 'In een Frans verhaal over vroeger gebruik je twee tijden door elkaar. De <b>imparfait</b> geeft de <b>achtergrond</b>: hoe het was. De <b>passé composé</b> vertelt de <b>gebeurtenissen</b>: wat er gebeurde.',
    tabel: [['<b>Imparfait</b>', '<b>Passé composé</b>'], ['hoe was het?', 'wat gebeurde er?'], ['vroeger vaak', 'één keer'], ['al bezig', 'plotseling'], ['<i lang="fr">il pleuvait</i>', '<i lang="fr">il est sorti</i>']],
    boom: { titel: 'Welke tijd kies je?', start: 'a', knopen: {
      a: { vraag: 'Is het een gebeurtenis die is afgelopen, of een volgende stap in het verhaal?', uitleg: 'Je kunt dan vragen: wat gebeurde er? Of: en toen?', opties: [['Ja', 'pc'], ['Nee', 'b']] },
      b: { vraag: 'Was het al bezig toen er iets anders gebeurde?', opties: [['Ja', 'bezig'], ['Nee', 'c']] },
      c: { vraag: 'Deed iemand het vroeger vaak of altijd?', opties: [['Ja', 'vaak'], ['Nee, het beschrijft hoe het was', 'hoe']] },
      pc: { eind: 'Kies de <b>passé composé</b>: <i lang="fr">Hier, il a perdu son sac.</i>' },
      bezig: { eind: 'Kies de <b>imparfait</b>: <i lang="fr">Il dormait quand le téléphone a sonné.</i>' },
      vaak: { eind: 'Kies de <b>imparfait</b>: <i lang="fr">Il jouait dehors tous les jours.</i>' },
      hoe: { eind: 'Kies de <b>imparfait</b>: <i lang="fr">La maison était grande.</i>' }
    } },
    stappen: ['Lees de hele zin. Eén woord is niet genoeg.', 'Vraag: vertelt het werkwoord <b>wat er gebeurde</b>, of <b>hoe het was</b>?', 'Gebeurtenis: <b>passé composé</b>. Achtergrond, gewoonte of al bezig: <b>imparfait</b>.'],
    letop: ['Vaak <i>imparfait</i>: <i lang="fr">souvent, toujours, autrefois, tous les jours</i>.', 'Vaak <i>passé composé</i>: <i lang="fr">hier, soudain, tout à coup, puis, ensuite</i>.', 'Signaalwoorden helpen, maar de betekenis beslist. Na <i lang="fr">hier</i> kan ook een imparfait komen: <i lang="fr">hier, il faisait froid</i>.', 'Vertaal niet woord voor woord. In het Nederlands kan <i>het regende</i> allebei zijn.', 'De twee tijden staan vaak samen in één zin: <i lang="fr">je dormais</i> (al bezig) <i lang="fr">quand tu as appelé</i> (gebeurtenis).'],
    voorbeelden: [
      { id: 'vb-achtergrond', zin: 'Il [pleuvait] quand Paul [est] [sorti].', tekst: '<b>Pleuvait</b> is de achtergrond. <b>Est sorti</b> is de gebeurtenis.' },
      { id: 'vb-gewoonte', zin: 'Avant, elle [jouait] au tennis tous les samedis.', tekst: 'Een gewoonte van vroeger: <b>imparfait</b>.' },
      { id: 'vb-reeks', zin: 'Il [a] [pris] son sac, puis il [est] [parti].', tekst: 'Twee stappen na elkaar: twee keer <b>passé composé</b>.' }
    ]
  },
  stappen: [
    { id: 'klik', vorm: 'klik', naam: 'Herkennen', kort: 'Zoek de achtergrond of de gebeurtenis.', vraag: 'Klik het werkwoord aan.', hint: 'De <i>imparfait</i> is één woord, bijvoorbeeld op <b>-ait</b>. De <i>passé composé</i> bestaat uit twee woorden.',
      zinnen: [`Il [pleuvait] quand le bus est arrivé.||beschrijving||${HOE}`, `Il faisait froid et nous [avons] [fermé] la porte.||gebeurtenis||${TOEN}`, `La rue [était] calme quand Paul est sorti.||beschrijving||${HOE}`, `Je [dormais] quand le téléphone a sonné.||bezig||${BEZIG}`, `Nous [mangions] quand Léa est arrivée.||bezig||${BEZIG}`, `Nous mangions quand Léa [est] [arrivée].||gebeurtenis||${TOEN}`, `Marie [lisait] quand son frère est entré.||bezig||${BEZIG}`, `Tu regardais un film quand le chien [a] [aboyé].||gebeurtenis||${TOEN}`, `Elle [portait] une robe bleue quand elle est entrée.||beschrijving||${HOE}`, `Le restaurant était fermé et nous [avons] [mangé] à la maison.||gebeurtenis||${TOEN}`, `J'avais faim et [j'ai] [acheté] un sandwich.||gebeurtenis||${TOEN}`, `Avant, il [jouait] au foot, mais il a arrêté.||gewoonte||${VAAK}`, `Nous [habitions] à Lyon, mais nous avons déménagé.||beschrijving||${HOE}`, `Elle [prenait] toujours le train, mais hier elle a pris le bus.||gewoonte||${VAAK}`, `Elle prenait toujours le train, mais hier elle [a] [pris] le bus.||gebeurtenis||${TOEN}`, `Les enfants [jouaient] dehors quand il a commencé à pleuvoir.||bezig||${BEZIG}`, `Le film était long et Paul [est] [parti] avant la fin.||gebeurtenis||${TOEN}`, `Le soleil [brillait] et nous avons marché jusqu'à la plage.||beschrijving||${HOE}`, `Mon grand-père [racontait] souvent des histoires, et un jour il a écrit un livre.||gewoonte||${VAAK}`, `J'étais malade et [j'ai] [appelé] le médecin.||gebeurtenis||${TOEN}`] },
    { id: 'kies', vorm: 'kies', naam: 'Kiezen', kort: 'Kies de tijd die bij de zin past.', vraag: 'Welke tijd past in deze zin?', hint: 'Wat gebeurde er? Dan <i>passé composé</i>. Hoe was het? Dan <i>imparfait</i>.',
      zinnen: ['Hier, Paul ___ (perdre) son téléphone.|a perdu|gebeurtenis|a perdu,perdait', 'Quand elle était petite, Emma ___ (aller) à la mer tous les étés.|allait|gewoonte|est allée,allait', 'Ce matin, le train ___ (partir) sans nous.|est parti|gebeurtenis|est parti,partait', 'Soudain, quelqu\'un ___ (crier).|a crié|gebeurtenis|a crié,criait', 'Il ___ (faire) noir et les rues étaient vides.|faisait|beschrijving|a fait,faisait', 'Avant, les gens ___ (écrire) beaucoup de lettres.|écrivaient|gewoonte|ont écrit,écrivaient', 'Luc ___ (dormir) quand le réveil a sonné.|dormait|bezig|a dormi,dormait', 'Elle a ouvert la porte, puis elle ___ (entrer).|est entrée|reeks|est entrée,entrait', 'D\'abord, nous avons mangé, ensuite nous ___ (regarder) un film.|avons regardé|reeks|avons regardé,regardions', 'La maison ___ (être) grande et très vieille.|était|beschrijving|a été,était', 'Autrefois, mon grand-père ___ (travailler) toujours le samedi.|travaillait|gewoonte|a travaillé,travaillait', 'Tout à coup, le chien ___ (sauter) sur la table.|a sauté|gebeurtenis|a sauté,sautait', 'Nous ___ (attendre) le bus quand il a commencé à neiger.|attendions|bezig|avons attendu,attendions', 'L\'année dernière, ma sœur ___ (acheter) une voiture.|a acheté|gebeurtenis|a acheté,achetait', 'Tu ___ (être) sous la douche quand le téléphone a sonné.|étais|bezig|as été,étais', 'Le voleur ___ (porter) un manteau noir.|portait|beschrijving|a porté,portait', 'Il a pris son sac, puis il ___ (partir).|est parti|reeks|est parti,partait', 'À cette époque, les élèves ___ (porter) toujours un uniforme.|portaient|gewoonte|ont porté,portaient', 'Samedi dernier, mes amis ___ (gagner) le match.|ont gagné|gebeurtenis|ont gagné,gagnaient', 'Ma grand-mère ___ (avoir) les yeux bleus et les cheveux blancs.|avait|beschrijving|a eu,avait', 'Elle a fini ses devoirs, puis elle ___ (appeler) une amie.|a appelé|reeks|a appelé,appelait'] },
    { id: 'vul', vorm: 'vul', naam: 'Invullen', kort: 'Kies de tijd en typ zelf de vorm.', vraag: 'Zet het werkwoord tussen haakjes in de goede tijd: <i>passé composé</i> of <i>imparfait</i>.', hint: 'Kies eerst de tijd. De <i>passé composé</i> heeft twee woorden, de <i>imparfait</i> één.',
      zinnen: ['Hier soir, nous ___ (manger) une pizza.|avons mangé|gebeurtenis', 'Quand il était petit, Karim ___ (manger) une pomme chaque matin.|mangeait|gewoonte', 'Il ___ (pleuvoir) déjà quand le match a commencé.|pleuvait|bezig', 'Avant-hier, elle ___ (trouver) vingt euros dans la rue.|a trouvé|gebeurtenis', 'Avant, Julie ___ (détester) les légumes.|détestait|beschrijving', 'Les enfants ___ (dormir) déjà quand leur père est rentré.|dormaient|bezig', 'Soudain, le bus ___ (tourner) à gauche.|a tourné|gebeurtenis', 'Paul a fermé son livre, puis il ___ (quitter) la classe.|a quitté|reeks', 'Le ciel ___ (être) bleu et la mer était calme.|était|beschrijving', 'Autrefois, les gens ___ (voyager) souvent à pied.|voyageaient|gewoonte', 'Dimanche dernier, tu ___ (visiter) un musée.|as visité|gebeurtenis', 'Nous ___ (parler) de toi quand tu es arrivé.|parlions|bezig', 'D\'abord, ils ont joué aux cartes, ensuite ils ___ (écouter) de la musique.|ont écouté|reeks', 'Le vieil homme ___ (avoir) une longue barbe blanche.|avait|beschrijving', 'À dix ans, mon frère ___ (jouer) au foot tous les mercredis.|jouait|gewoonte', 'Tout à coup, une voiture ___ (arriver) très vite.|est arrivée|gebeurtenis', 'Elle a mis son manteau, puis elle ___ (chercher) ses clés.|a cherché|reeks', 'La chambre ___ (être) petite, mais elle était propre.|était|beschrijving', 'La semaine dernière, vous ___ (oublier) vos livres.|avez oublié|gebeurtenis', 'Quand nous étions jeunes, nous ___ (regarder) ce dessin animé tous les soirs.|regardions|gewoonte'] }
  ]
};
