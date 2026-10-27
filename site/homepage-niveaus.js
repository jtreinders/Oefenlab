/* Schooltype en bouw zijn onafhankelijke, expliciete catalogusvelden. */
window.HOME_NIVEAUS = (() => {
  const schooltypes = [{ id: "vmbo", naam: "Vmbo" }, { id: "havo/vwo", naam: "Havo/vwo" }, { id: "geen", naam: "Zonder schooltype" }];
  const bouwen = [{ id: "onderbouw", naam: "Onderbouw" }, { id: "bovenbouw", naam: "Bovenbouw" }, { id: "geen", naam: "Zonder bouw" }];
  function matches(item, school, bouw) {
    const schoolOk = school === "all" || (schooltypes.some(x => x.id === school) && (item.schooltype === school || (item.schooltype === "beide" && school !== "geen")));
    const bouwOk = bouw === "all" || (bouwen.some(x => x.id === bouw) && (item.bouw === bouw || (item.bouw === "beide" && bouw !== "geen")));
    return schoolOk && bouwOk;
  }
  function label(value, type) {
    const labels = type === "school"
      ? { vmbo: "Vmbo", "havo/vwo": "Havo/vwo", beide: "Vmbo · havo/vwo" }
      : { onderbouw: "Onderbouw", bovenbouw: "Bovenbouw", beide: "Onderbouw · bovenbouw" };
    return Object.hasOwn(labels, value) ? labels[value] : "";
  }
  return { schooltypes, bouwen, matches, label };
})();
