/* Alleen filtermetadata. De oorspronkelijke cataloguslabels blijven ongewijzigd.
   Nieuwe of ontbrekende labels worden nooit stilzwijgend aan een schoolniveau toegewezen. */
window.HOME_NIVEAUS = (() => {
  const labels = {
    "Voorkennis": ["$voorkennis"],
    "1 vmbo-KGT": ["$vmbo"],
    "2 vmbo": ["$vmbo"],
    "2 vmbo (BB, kader, TL)": ["$vmbo"],
    "3 vmbo": ["$vmbo"],
    "3/4 vmbo": ["$vmbo"],
    "4 vmbo": ["$vmbo"],
    "Havo-vwo": ["$havo-vwo"],
    "2 vmbo / 2 havo-vwo": ["$vmbo", "$havo-vwo"]
  };
  const groups = [
    { id: "$vmbo", naam: "Vmbo (ook zonder ingedeeld niveau)" },
    { id: "$havo-vwo", naam: "Havo/vwo (ook zonder ingedeeld niveau)" },
    { id: "$voorkennis", naam: "Voorkennis (ook zonder ingedeeld niveau)" },
    { id: "$unknown", naam: "Zonder ingedeeld niveau" }
  ];
  function matches(label, choice) {
    if (choice === "all") return true;
    const known = Object.prototype.hasOwnProperty.call(labels, label);
    if (choice === "$unknown") return !known;
    if (groups.some(g => g.id === choice)) return !known || labels[label].includes(choice);
    return label === choice;
  }
  return { groups, matches };
})();
