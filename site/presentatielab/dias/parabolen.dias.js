/* Presentatie Parabolen (wiskunde, havo/vwo leerjaar 3).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/parabolen.vragen.js).
   De uitleg volgt het Parabolenlab (wiskunde/parabolenlab.html). Uitleg over de opbouw: LEESMIJ.txt. */
(function () {
var LAB = '../wiskunde/parabolenlab.html';
var O = LAB + '?tab=oefen';
// punten van een grafiek, om de 0,25
function pk(f, van, tot) { var r = []; for (var x = van; x <= tot + 1e-9; x += 0.25) r.push([Math.round(x * 100) / 100, Math.round(f(x) * 100) / 100]); return r; }

PRESENTATIELAB.add({
  id: 'parabolen', vak: 'wiskunde', titel: 'Parabolen', jaren: [3],
  omschrijving: 'Kwadratische functies: functiewaarden, dal en berg, de top, nulpuntvorm, topvorm en formules opstellen.',
  toets: 'parabolen',
  leerdoelen: [
    { id: 'fw',      t: 'Je kunt functiewaarden berekenen bij kwadratische functies.', lab: [O, 'Oefen in: Parabolenlab'] },
    { id: 'vorm',    t: 'Je kunt aan de formule zien of het een dal- of bergparabool is en waar hij de y-as snijdt.', lab: [O, 'Oefen in: Parabolenlab'] },
    { id: 'top',     t: 'Je kunt de top van f(x) = ax² + bx + c berekenen.', lab: [O, 'Oefen in: Parabolenlab'] },
    { id: 'nul',     t: 'Je kunt bij f(x) = a(x − d)(x − e) de nulpunten en de top berekenen.', lab: [O, 'Oefen in: Parabolenlab'] },
    { id: 'topvorm', t: 'Je kunt de grafiek van f(x) = a(x − p)² + q schetsen.', lab: [O, 'Oefen in: Parabolenlab'] },
    { id: 'opst',    t: 'Je kunt formules van parabolen opstellen.', lab: [O, 'Oefen in: Parabolenlab'] }
  ],
  dias: [

    /* ---------- 1. functiewaarden ---------- */
    { ld: 'fw', titel: 'Een kwadratische functie', stap: true,
      punten: [
        'In de formule staat <b>x²</b> als hoogste macht, bijvoorbeeld <i>f</i>(<i>x</i>) = 2<i>x</i>² − 3<i>x</i> + 1.',
        '<i>f</i>(4) betekent: vul <i>x</i> = 4 in. De uitkomst heet de <b>functiewaarde</b>.',
        'De grafiek is altijd een <b>parabool</b>.'
      ] },
    { ld: 'fw', titel: 'Functiewaarde berekenen', stap: true,
      tekst: 'Bereken <i>f</i>(−3) bij <i>f</i>(<i>x</i>) = <i>x</i>² − 4<i>x</i> + 2.',
      som: [
        ['(−3)² = 9', '', 'Eerst het kwadraat. Min keer min is plus.'],
        ['−4 · −3 = 12', '', 'Dan keer.'],
        ['<i>f</i>(−3) = 9 + 12 + 2 = 23', '', 'Dan plus en min.']
      ],
      regel: 'Zet een negatief getal tussen haakjes: (−3)² = 9, maar −3² = −9.' },
    { ld: 'fw', titel: 'Ligt het punt op de grafiek?',
      vraag: ['Ligt A(2, −2) op de grafiek van <i>f</i>(<i>x</i>) = <i>x</i>² − 4<i>x</i> + 2?', 'Ja. <i>f</i>(2) = 4 − 8 + 2 = −2. Dat is de <i>y</i> van A.'] },

    /* ---------- 2. dal of berg ---------- */
    { ld: 'vorm', titel: 'Dal of berg?',
      tekst: 'Kijk naar het getal <i>a</i> voor <i>x</i>².',
      punten: ['<i>a</i> &gt; 0: de benen gaan omhoog. Een <b>dalparabool</b>.', '<i>a</i> &lt; 0: de benen gaan omlaag. Een <b>bergparabool</b>.'],
      grafiek: { x: [-4, 4], y: [-8, 8], dx: 1, dy: 2, xnaam: 'x', ynaam: 'y', alt: 'Een dalparabool y = x² en een bergparabool y = −x² + 4.',
        lijnen: [{ naam: 'y = x²', punten: pk(function (x) { return x * x; }, -2.8, 2.8), label: [2, 4] },
                 { naam: 'y = −x² + 4', punten: pk(function (x) { return -x * x + 4; }, -3.4, 3.4), label: [1.2, -6] }] } },
    { ld: 'vorm', titel: 'Snijpunt met de <i>y</i>-as',
      tekst: 'Op de <i>y</i>-as is <i>x</i> = 0. Dan blijft bij <i>f</i>(<i>x</i>) = <i>ax</i>² + <i>bx</i> + <i>c</i> alleen <i>c</i> over.',
      regel: 'Het snijpunt met de y-as is (0, c).',
      vraag: ['Waar snijdt <i>y</i> = −2<i>x</i>² + 5<i>x</i> − 7 de <i>y</i>-as? Is het een dal of een berg?', 'In (0, −7). Een bergparabool, want <i>a</i> = −2.'] },

    /* ---------- 3. top ---------- */
    { ld: 'top', titel: 'De top van <i>ax</i>² + <i>bx</i> + <i>c</i>', stap: true,
      tekst: 'Bereken de top van <i>f</i>(<i>x</i>) = 2<i>x</i>² − 12<i>x</i> + 13.',
      som: [
        ['<i>x</i><sub>top</sub> = −<i>b</i> : 2<i>a</i>', '', 'De formule voor de x van de top.'],
        ['<i>x</i><sub>top</sub> = 12 : 4 = 3', '', 'b = −12, dus −b = 12. En 2a = 4.'],
        ['<i>y</i><sub>top</sub> = <i>f</i>(3) = 18 − 36 + 13 = −5', '', 'Vul x = 3 in.'],
        ['top (3, −5)', '', '']
      ],
      grafiek: { x: [-1, 7], y: [-6, 14], dx: 1, dy: 2, xnaam: 'x', ynaam: 'y', alt: 'Dalparabool met top (3, −5).',
        lijnen: [{ naam: 'f', punten: pk(function (x) { return 2 * x * x - 12 * x + 13; }, 0.2, 5.8) }], punt: [3, -5, 'top (3, −5)'] } },
    { ld: 'top', titel: 'Nu jij',
      vraag: ['Bereken de top van <i>f</i>(<i>x</i>) = <i>x</i>² + 6<i>x</i> + 4.', '<i>x</i><sub>top</sub> = −6 : 2 = −3. <i>f</i>(−3) = 9 − 18 + 4 = −5. De top is (−3, −5).'] },

    /* ---------- 4. nulpuntvorm ---------- */
    { ld: 'nul', titel: 'Nulpuntvorm', stap: true,
      tekst: '<i>f</i>(<i>x</i>) = 2(<i>x</i> − 1)(<i>x</i> − 5)',
      som: [
        ['<i>x</i> − 1 = 0 of <i>x</i> − 5 = 0', '', 'Een product is 0 als één factor 0 is.'],
        ['<i>x</i> = 1 of <i>x</i> = 5', '', 'De nulpunten: daar snijdt de grafiek de x-as.'],
        ['<i>x</i><sub>top</sub> = (1 + 5) : 2 = 3', '', 'De top ligt midden tussen de nulpunten.'],
        ['<i>f</i>(3) = 2 · 2 · −2 = −8', '', 'De top is (3, −8).']
      ],
      grafiek: { x: [-1, 7], y: [-9, 9], dx: 1, dy: 2, xnaam: 'x', ynaam: 'y', alt: 'Parabool door (1, 0) en (5, 0) met top (3, −8).',
        lijnen: [{ naam: 'f', punten: pk(function (x) { return 2 * (x - 1) * (x - 5); }, 0.2, 5.8) }], punt: [3, -8, 'top (3, −8)'] } },
    { ld: 'nul', titel: 'Let op het teken',
      vraag: ['Wat zijn de nulpunten van <i>f</i>(<i>x</i>) = −(<i>x</i> + 4)(<i>x</i> − 2)?', '<i>x</i> = −4 en <i>x</i> = 2. Bij (<i>x</i> + 4) hoort −4. De top ligt bij <i>x</i> = −1.'] },

    /* ---------- 5. topvorm ---------- */
    { ld: 'topvorm', titel: 'Topvorm: schuiven', stap: true,
      punten: [
        '<i>y</i> = (<i>x</i> − 3)²: de parabool <i>y</i> = <i>x</i>² schuift <b>3 naar rechts</b>.',
        '<i>y</i> = (<i>x</i> − 3)² − 4: daarna nog <b>4 omlaag</b>.',
        'Bij <i>y</i> = <i>a</i>(<i>x</i> − <i>p</i>)² + <i>q</i> is de top <b>(<i>p</i>, <i>q</i>)</b>.'
      ],
      grafiek: { x: [-3, 7], y: [-5, 9], dx: 1, dy: 1, xnaam: 'x', ynaam: 'y', alt: 'y = x² en de verschoven parabool y = (x − 3)² − 4 met top (3, −4).',
        lijnen: [{ naam: 'y = (x − 3)² − 4', punten: pk(function (x) { return (x - 3) * (x - 3) - 4; }, -0.6, 6.6) },
                 { naam: 'y = x²', punten: pk(function (x) { return x * x; }, -3, 3), label: [-1.2, -2.5] }], punt: [3, -4, 'top (3, −4)'] } },
    { ld: 'topvorm', titel: 'Schetsen in drie stappen', stap: true,
      tekst: 'Schets <i>y</i> = −2(<i>x</i> + 1)² + 3.',
      punten: ['Top: (−1, 3). Let op: <b>+</b> in het haakje is naar <b>links</b>.', '<i>a</i> = −2: een bergparabool, smaller dan <i>y</i> = <i>x</i>².', 'Nog één punt: bij <i>x</i> = 0 is <i>y</i> = −2 + 3 = 1.'] },
    { ld: 'topvorm', titel: 'Nu jij',
      vraag: ['Wat is de top van <i>y</i> = 0,5(<i>x</i> − 4)² − 2? Dal of berg?', 'Top (4, −2). Een dalparabool, breder dan <i>y</i> = <i>x</i>².'] },

    /* ---------- 6. formule opstellen ---------- */
    { ld: 'opst', titel: 'Opstellen met de nulpunten', stap: true,
      tekst: 'Nulpunten −1 en 3. De grafiek gaat door A(0, −6).',
      som: [
        ['<i>y</i> = <i>a</i>(<i>x</i> + 1)(<i>x</i> − 3)', '', 'Begin met de nulpuntvorm.'],
        ['−6 = <i>a</i> · 1 · −3', '', 'Vul A(0, −6) in.'],
        ['−6 = −3<i>a</i>', ': −3', ''],
        ['<i>a</i> = 2', '', '<i>y</i> = 2(<i>x</i> + 1)(<i>x</i> − 3)']
      ] },
    { ld: 'opst', titel: 'Opstellen met de top', stap: true,
      tekst: 'Top (2, 1). De grafiek gaat door B(4, 9).',
      som: [
        ['<i>y</i> = <i>a</i>(<i>x</i> − 2)² + 1', '', 'Begin met de topvorm.'],
        ['9 = <i>a</i> · 2² + 1', '', 'Vul B(4, 9) in.'],
        ['8 = 4<i>a</i>', ': 4', ''],
        ['<i>a</i> = 2', '', '<i>y</i> = 2(<i>x</i> − 2)² + 1']
      ] },
    { ld: 'opst', titel: 'Welke vorm kies je?',
      tabel: { kop: ['Je weet', 'Begin met'], rijen: [['de nulpunten', '<i>y</i> = <i>a</i>(<i>x</i> − <i>d</i>)(<i>x</i> − <i>e</i>)'], ['de top', '<i>y</i> = <i>a</i>(<i>x</i> − <i>p</i>)² + <i>q</i>']] },
      vraag: ['Een parabool heeft top (−1, 4) en gaat door (1, 0). Stel de formule op.', '<i>y</i> = <i>a</i>(<i>x</i> + 1)² + 4. Vul (1, 0) in: 0 = 4<i>a</i> + 4, dus <i>a</i> = −1. <i>y</i> = −(<i>x</i> + 1)² + 4.'],
      lab: [O, 'Oefen dit in: Parabolenlab'] }
  ]
});
})();
