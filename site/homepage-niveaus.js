/* Schooltype en bouw zijn onafhankelijke, expliciete catalogusvelden. */
window.HOME_NIVEAUS = (() => {
  const schooltypes = [{ id: "vmbo", naam: "Vmbo" }, { id: "havo/vwo", naam: "Havo/vwo" }, { id: "geen", naam: "Zonder schooltype" }];
  const bouwen = [{ id: "onderbouw", naam: "Onderbouw" }, { id: "bovenbouw", naam: "Bovenbouw" }, { id: "geen", naam: "Zonder bouw" }];
  function matches(item, school, bouw) {
    const schoolOk = school === "all" || item.schooltype === school || (item.schooltype === "beide" && school !== "geen");
    const bouwOk = bouw === "all" || item.bouw === bouw || (item.bouw === "beide" && bouw !== "geen");
    return schoolOk && bouwOk;
  }
  function label(value, type) {
    if (value === "geen" || !value) return "";
    if (type === "school") return value === "beide" ? "Vmbo · havo/vwo" : value === "vmbo" ? "Vmbo" : "Havo/vwo";
    return value === "beide" ? "Onderbouw · bovenbouw" : value === "onderbouw" ? "Onderbouw" : "Bovenbouw";
  }
  return { schooltypes, bouwen, matches, label };
})();
