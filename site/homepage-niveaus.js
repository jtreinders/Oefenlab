/* Expliciete vertaling van bestaande cataloguslabels, geen inhoudelijke niveau-inschatting.
   Ontbrekende leerjaren of leerwegen zijn onbekend, nooit automatisch alle jaren/wegen.
   De oorspronkelijke labels blijven zichtbaar en worden niet overschreven. */
window.HOME_NIVEAUS = (() => {
  const labels = {
    'Voorkennis': { voorkennis: true, doelgroepen: [] },
    '1 vmbo-KGT': { doelgroepen: [{ school: 'vmbo', leerjaren: [1], leerwegen: ['kader', 'gemengd', 'theoretisch'] }] },
    '2 vmbo': { doelgroepen: [{ school: 'vmbo', leerjaren: [2] }] },
    '2 vmbo (BB, kader, TL)': { doelgroepen: [{ school: 'vmbo', leerjaren: [2], leerwegen: ['basis', 'kader', 'theoretisch'] }] },
    '3 vmbo': { doelgroepen: [{ school: 'vmbo', leerjaren: [3] }] },
    '3/4 vmbo': { doelgroepen: [{ school: 'vmbo', leerjaren: [3, 4] }] },
    '4 vmbo': { doelgroepen: [{ school: 'vmbo', leerjaren: [4] }] },
    'Havo-vwo': { doelgroepen: [{ school: 'havo' }, { school: 'vwo' }] },
    '2 vmbo / 2 havo-vwo': { doelgroepen: [
      { school: 'vmbo', leerjaren: [2] },
      { school: 'havo', leerjaren: [2] },
      { school: 'vwo', leerjaren: [2] }
    ] }
  };
  const groups = [
    { id: '$vmbo', naam: 'Vmbo (ook zonder schoolniveau)' },
    { id: '$havo-vwo', naam: 'Havo/vwo (ook zonder schoolniveau)' },
    { id: '$voorkennis', naam: 'Voorkennis (ook zonder niveau)' },
    ...[1, 2, 3, 4].map(jaar => ({ id: '$jaar-' + jaar, naam: 'Leerjaar ' + jaar + ' (ook zonder leerjaar)' })),
    { id: '$unknown', naam: 'Zonder ingedeeld niveau' }
  ];
  function metadata(label) {
    return Object.prototype.hasOwnProperty.call(labels, label) ? labels[label] : null;
  }
  function matches(label, choice) {
    if (choice === 'all') return true;
    const data = metadata(label);
    if (choice === '$unknown') return data === null;
    if (choice === '$voorkennis') return data === null || data.voorkennis === true;
    if (choice === '$vmbo' || choice === '$havo-vwo') {
      if (!data || !data.doelgroepen.length) return true;
      return data.doelgroepen.some(g => choice === '$vmbo' ? g.school === 'vmbo' : ['havo', 'vwo'].includes(g.school));
    }
    if (/^\$jaar-[1-4]$/.test(choice)) {
      if (!data || !data.doelgroepen.length) return true;
      const jaar = Number(choice.slice(-1));
      return data.doelgroepen.some(g => !g.leerjaren || g.leerjaren.includes(jaar));
    }
    return label === choice;
  }
  return { groups, matches, metadata };
})();
