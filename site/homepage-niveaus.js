/* Schooltype en bouw zijn onafhankelijke, expliciete catalogusvelden.
   schooltype: vmbo, havo, vwo, havo/vwo, vmbo/havo, vmbo/vwo, beide (= alle niveaus: vmbo, havo en vwo), mbo, hoger, volwassen of geen.
   mbo: true geeft een onderdeel ook een niveau voor het middelbaar beroepsonderwijs.
   hogeronderwijs: true geeft een onderdeel voor het voortgezet onderwijs ook een niveau voor hbo/wo.
   Op de kaart: een gekleurd label per niveau; bouw alleen als het onderbouw óf bovenbouw is. */
window.HOME_NIVEAUS = (() => {
  const schooltypes = [{ id: "vmbo", naam: "Vmbo" }, { id: "havo", naam: "Havo" }, { id: "vwo", naam: "Vwo" }, { id: "mbo", naam: "Mbo" }, { id: "hoger", naam: "Hoger onderwijs" }, { id: "volwassen", naam: "Volwassenonderwijs" }, { id: "geen", naam: "Zonder schooltype" }];
  const bouwen = [{ id: "onderbouw", naam: "Onderbouw" }, { id: "bovenbouw", naam: "Bovenbouw" }, { id: "geen", naam: "Zonder bouw" }];
  const DEKT = { vmbo: ["vmbo", "vmbo/havo", "vmbo/vwo", "beide"], havo: ["havo", "vmbo/havo", "havo/vwo", "beide"], vwo: ["vwo", "havo/vwo", "vmbo/vwo", "beide"], mbo: ["mbo"], hoger: ["hoger"], volwassen: ["volwassen"], geen: ["geen"] };
  function matches(item, school, bouw) {
    const schoolOk = school === "all" || (Object.hasOwn(DEKT, school) && DEKT[school].includes(item.schooltype))
      || (school === "mbo" && item.mbo === true)
      || (school === "hoger" && item.hogeronderwijs === true);
    const bouwOk = bouw === "all" || (bouwen.some(x => x.id === bouw) && (item.bouw === bouw || (item.bouw === "beide" && bouw !== "geen")));
    return schoolOk && bouwOk;
  }
  /* Niveaulabels als lijst van [tekst, klasse]. */
  const SCHOOL = { vmbo: [["Vmbo", "vmbo"]], havo: [["Havo", "havo"]], vwo: [["Vwo", "vwo"]], "havo/vwo": [["Havo", "havo"], ["Vwo", "vwo"]], "vmbo/havo": [["Vmbo", "vmbo"], ["Havo", "havo"]], "vmbo/vwo": [["Vmbo", "vmbo"], ["Vwo", "vwo"]], beide: [["Alle niveaus", "alle"]], mbo: [["Mbo", "mbo"]], hoger: [["Hoger onderwijs", "hoger"]], volwassen: [["Volwassenonderwijs", "volwassen"]] };
  function schoolLabels(item) {
    const lijst = Object.hasOwn(SCHOOL, item.schooltype) ? [...SCHOOL[item.schooltype]] : [];
    if (item.mbo === true && item.schooltype !== "mbo") lijst.push(["Mbo", "mbo"]);
    if (item.hogeronderwijs === true && item.schooltype !== "hoger") lijst.push(["Hoger onderwijs", "hoger"]);
    return lijst;
  }
  function bouwLabel(value) {
    return { onderbouw: "Onderbouw", bovenbouw: "Bovenbouw" }[value] || "";
  }
  /* Tekst om op te zoeken: ook "beide" vindt je bij Onderbouw en Bovenbouw. */
  function zoekLabels(item) {
    const bouw = item.bouw === "beide" ? "Onderbouw Bovenbouw" : bouwLabel(item.bouw);
    const school = item.schooltype === "beide" ? "Vmbo Havo Vwo" : "";
    return [...schoolLabels(item).map(x => x[0]), school, bouw].join(" ");
  }
  return { schooltypes, bouwen, matches, schoolLabels, bouwLabel, zoekLabels };
})();
