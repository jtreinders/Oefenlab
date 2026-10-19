import { MATERIALS, CHANGES, EMERGENCY, SHAPE_DESCRIPTIONS } from "./data.js";
import { fmt, esc } from "./core.js";
const ink = "#16233b",
  water = "#79b9dd",
  glass = "#d8eef7";
export const svg = (
  body,
  label = "Schematische weergave",
  vb = "0 0 600 360",
) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${esc(label)}"><g stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
export function materialShape(id) {
  const paths = {
    maatcilinder: `<path d="M95 25h50v205H95Z" fill="${glass}"/><path d="M98 135h44v92H98Z" fill="${water}"/><path d="M75 240h90v12H75Z" fill="#99aaba"/>${Array.from({ length: 9 }, (_, k) => `<path d="M143 ${48 + k * 19}h-${k % 2 ? 12 : 20}"/>`).join("")}`,
    bekerglas: `<path d="M50 55H185l-15 18v150q-55 24-110 0V70Z" fill="${glass}"/><path d="M63 143q52 12 104 0v77q-52 20-104 0Z" fill="${water}"/><path d="M70 105h20m-20 30h15m-15 30h20"/>`,
    erlenmeyer: `<path d="M101 32h38v70l56 128q-75 20-150 0l56-128Z" fill="${glass}"/><path d="M80 155h80l31 72q-71 16-142 0Z" fill="${water}"/>`,
    kookkolf: `<path d="M104 25h32v85a68 68 0 1 1-32 0Z" fill="${glass}"/><path d="M56 176a65 65 0 0 0 128 0Z" fill="${water}"/>`,
    reageerbuis: `<path d="M96 25h48v195a24 24 0 0 1-48 0Z" fill="${glass}"/><path d="M99 150h42v70a21 21 0 0 1-42 0Z" fill="${water}"/>`,
    knijper: `<path d="M45 210 165 45l25 25L70 230Z" fill="#dac39e"/><path d="m58 210 120-153M126 85l35 27"/><circle cx="115" cy="140" r="12" fill="#99aaba"/>`,
    borstel: `<path d="M120 22v210" stroke-width="6"/><path d="M100 150h40v90h-40Z" fill="#eee1b8"/>${Array.from({ length: 10 }, (_, k) => `<path d="M90 ${155 + k * 8}h60"/>`).join("")}<circle cx="120" cy="28" r="12" fill="none"/>`,
    rek: `<path d="M35 125h170v22H35ZM35 220h170v18H35ZM40 145v75m160-75v75" fill="#dac39e"/>${[65, 120, 175].map((x) => `<path d="M${x - 12} 45h24v148a12 12 0 0 1-24 0Z" fill="${glass}"/>`).join("")}`,
    statief: `<path d="M35 235h170v18H35Z" fill="#71849a"/><path d="M85 235V25" stroke-width="9"/><path d="M85 95h80m0-18v36m0-36 27-15m-27 51 27 15" stroke-width="7"/>`,
    klem: `<path d="M35 130h115m0 0 40-45m-40 45 40 45" stroke-width="13"/><path d="M190 85h20m-20 90h20" stroke-width="10"/>`,
    voet: `<path d="m40 160 145-25 30 70-155 25Z" fill="#71849a"/><ellipse cx="95" cy="174" rx="14" ry="7" fill="#263c54"/>`,
    brander: burnerShape(55, 45, 0, true),
  };
  return `<g stroke="${ink}" stroke-width="3">${paths[id] || paths.bekerglas}</g>`;
}
function burnerShape(gas, air, t, small = false) {
  const y = small ? 70 : 45,
    h = small ? 100 : 130;
  const color = air < 20 ? "#df9619" : "#347ada",
    height = gas > 0 ? (small ? 35 : 50) + gas * 0.55 : 0;
  return `<path d="M52 245h136v18H52Z" fill="#71849a"/><path d="M107 ${y + h}h26v65h-26Z" fill="#71849a"/><path d="M98 ${y}h44v${h}H98Z" fill="#b8c9d8" opacity=".72"/><path d="M80 ${y + h - 15}h80v15H80Z" fill="#9aabbc" transform="rotate(${air * 0.1} 120 ${y + h - 7})"/><path d="M133 220h55v12h-55Z" fill="#99aaba"/><circle cx="160" cy="217" r="12" fill="#c2410c"/><path d="M160 205v24" transform="rotate(${gas * 2.7} 160 217)"/>${gas ? `<path d="M100 ${y}Q${95 + Math.sin(t * 15) * 3} ${y - height * 0.55} 120 ${y - height}Q145 ${y - height * 0.4} 140 ${y}Z" fill="${color}" stroke="none"/><path d="M110 ${y}Q118 ${y - height * 0.5} 120 ${y - height * 0.6}Q128 ${y - height * 0.3} 130 ${y}Z" fill="${air < 20 ? "#ffe6a3" : "#aed7ff"}" stroke="none"/>` : ""}
 <path d="M185 230H120V${y + 20}" fill="none" stroke="#c2410c" stroke-width="4" stroke-dasharray="8 8" stroke-dashoffset="${-t * 80}"/>
 ${air > 0 ? `<path d="M55 ${y + h - 5}h45m85 0h-45" stroke="#1d4fd8" stroke-width="4" stroke-dasharray="5 5" stroke-dashoffset="${-t * 80}"/>` : ""}`;
}
export function flameName(gas, air) {
  return gas === 0
    ? "Geen vlam"
    : air < 20
      ? "Geeloranje pauzevlam"
      : air < 70
        ? "Stille blauwe vlam"
        : "Ruisende blauwe vlam";
}
export function safetyIcon(id) {
  const shapes = {
    brandblusser:
      '<rect x="42" y="28" width="35" height="68" rx="9" fill="#b3261e"/><path d="M60 28V17h22m-22 7q-35-10-30 25" fill="none"/>',
    branddeken:
      '<rect x="22" y="20" width="76" height="72" rx="5" fill="#b3261e"/><path d="M45 91v19m30-19v19M40 45h40v25H40Z" fill="white"/>',
    oogdouche:
      '<path d="M20 50q40-35 80 0-40 35-80 0Z" fill="white"/><circle cx="60" cy="50" r="12" fill="#15803d"/><path d="M40 85l8-15 8 15m12 0 8-15 8 15" fill="#79b9dd"/>',
    nooddouche:
      '<path d="M80 100V20H45v15M25 40h40m-35 5v15m15-15v20m15-20v15" fill="none"/><circle cx="45" cy="80" r="10" fill="#15803d"/><path d="M45 90v20m0-15-20 10m20-10 20 10"/>',
    nooduitgang:
      '<path d="M40 20h45v85H40Z" fill="#15803d"/><path d="M15 65h55m-20-15 20 15-20 15" fill="none" stroke="white" stroke-width="7"/>',
    noodstop:
      '<rect x="20" y="25" width="80" height="75" rx="8" fill="#e7c557"/><circle cx="60" cy="60" r="25" fill="#b3261e"/>',
    lopen:
      '<circle cx="60" cy="25" r="12"/><path d="m60 40-15 30 30 5-15 30m-15-35-20 20m30-45 30 10" fill="none"/>',
    eten: '<path d="M20 40h45v40H20Zm60-10h20v60H80Z" fill="#dac39e"/>',
    haar: '<circle cx="60" cy="50" r="25" fill="#ead2b8"/><path d="M35 45Q15 0 60 15q60 5 40 75" fill="none" stroke="#7a5a12" stroke-width="12"/>',
    tas: '<rect x="30" y="40" width="60" height="65" rx="10" fill="#79b9dd"/><path d="M45 40V25h30v15" fill="none"/>',
    bril: '<path d="M20 40h35v28H20Zm45 0h35v28H65Zm-10 10h10" fill="none" stroke-width="8"/>',
    proeven:
      '<path d="M50 20h25v25l20 50H30l20-50Z" fill="#d8eef7"/><path d="m20 15 80 90" stroke="#b3261e" stroke-width="8"/>',
    docent:
      '<circle cx="60" cy="30" r="15"/><path d="M35 100V60q25-20 50 0v40" fill="#79b9dd"/>',
    fles: '<path d="M45 15h30v25l15 15v50H30V55l15-15Z" fill="#d8eef7"/>',
  };
  return svg(
    `<g stroke="${ink}" stroke-width="3">${shapes[id] || shapes.fles}</g>`,
    EMERGENCY.find((x) => x.id === id)?.name || "Situatie",
    "0 0 120 120",
  );
}
export function instrumentBody(id, value, { offset = 0, pair = false } = {}) {
  let body = "";
  if (id === "liniaal") {
    body = `<rect x="100" y="115" width="${value * 20}" height="35" rx="3" fill="#c2410c"/><text x="100" y="95" font-size="19">Voorwerp</text><g transform="translate(${offset} 0)"><rect x="90" y="160" width="420" height="80" rx="5" fill="#f6e4a3" stroke="${ink}"/>${Array.from({ length: 41 }, (_, k) => `<path d="M${100 + k * 10} 160v${k % 2 ? 12 : 25}" stroke="${ink}"/>${k % 2 === 0 ? `<text x="${100 + k * 10}" y="215" text-anchor="middle" font-size="16">${k / 2}</text>` : ""}`).join("")}<text x="510" y="230" font-size="18">cm</text></g><path d="M100 150v100" stroke="${ink}" stroke-dasharray="5 5"/>`;
  } else if (id === "analoog") {
    const a = (value / 60) * Math.PI * 2,
      x = 240 + 95 * Math.sin(a),
      y = 175 - 95 * Math.cos(a);
    body = `<circle cx="240" cy="175" r="125" fill="white" stroke="${ink}" stroke-width="4"/>${Array.from(
      { length: 60 },
      (_, k) => {
        const a = (k * Math.PI) / 30;
        return `<path d="M${240 + Math.sin(a) * 110} ${175 - Math.cos(a) * 110}l${Math.sin(a) * (k % 5 ? -7 : -15)} ${-Math.cos(a) * (k % 5 ? -7 : -15)}" stroke="${ink}"/>${k % 5 === 0 ? `<text x="${240 + Math.sin(a) * 87}" y="${181 - Math.cos(a) * 87}" text-anchor="middle" font-size="17">${k}</text>` : ""}`;
      },
    ).join(
      "",
    )}<path d="M240 175 ${x} ${y}" stroke="#c2410c" stroke-width="5"/><circle cx="240" cy="175" r="7" fill="${ink}"/><text x="240" y="225" text-anchor="middle" font-size="19">s</text>`;
    if (pair)
      body += `<rect x="390" y="125" width="180" height="85" rx="10" fill="#d8eef7" stroke="${ink}"/><text x="480" y="175" text-anchor="middle" font-size="25">00:${String(Math.floor(value)).padStart(2, "0")},0</text>`;
  } else if (id === "digitaal" || id === "weegschaal") {
    const text =
      id === "digitaal"
        ? `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(Math.floor(value % 60)).padStart(2, "0")},0`
        : `${fmt(value)} g`;
    body = `<rect x="130" y="80" width="340" height="200" rx="25" fill="#99aaba" stroke="${ink}" stroke-width="4"/><rect x="160" y="120" width="280" height="90" rx="5" fill="#e3f3e8"/><text x="300" y="180" text-anchor="middle" font-size="40">${text}</text><text x="300" y="248" text-anchor="middle" font-size="20">${id === "digitaal" ? "min : s" : "massa"}</text>`;
  } else {
    const temp = id === "thermometer",
      max = temp ? 50 : 100,
      top = 45,
      bottom = 305,
      left = temp ? 270 : 235,
      width = temp ? 24 : 110;
    const yy = (v) => bottom - (v / max) * (bottom - top);
    body = `<path d="M${left} ${top}h${width}v${bottom - top}h-${width}Z" fill="${glass}" stroke="${ink}" stroke-width="3"/><path d="M${left + 3} ${yy(value) - (temp ? 0 : 5)}Q${left + width / 2} ${yy(value) + (temp ? 0 : 5)} ${left + width - 3} ${yy(value) - (temp ? 0 : 5)}V${bottom - 3}H${left + 3}Z" fill="${temp ? "#b3261e" : water}"/>${Array.from(
      { length: 51 },
      (_, k) => {
        const v = k * (temp ? 1 : 2),
          y = yy(v);
        return `<path d="M${left + width} ${y}h${v % 10 === 0 ? 20 : 10}" stroke="${ink}"/>${v % 10 === 0 ? `<text x="${left + width + 26}" y="${y + 6}" font-size="17">${v}</text>` : ""}`;
      },
    ).join(
      "",
    )}<text x="${left}" y="28" font-size="20">${temp ? "°C" : "mL"}</text>${temp ? `<circle cx="282" cy="313" r="16" fill="#b3261e" stroke="${ink}"/>` : `<path d="M220 320h140" stroke="${ink}" stroke-width="10"/><path d="M200 ${yy(value)}h160" stroke="${ink}" stroke-dasharray="5 5"/><text x="55" y="${yy(value) + 10}" font-size="19">ooghoogte →</text>`}`;
  }
  return body;
}
// Uitlegtekeningen (stap 1.1.1, 1.2.1, 1.2.4)
const SKIN = "#ead2b8", LINE = "#c9d4e5", SOFT = "#55647e";
function vakkenBody() {
  const cols = [
    { x: 10, head: "Biologie", cap: "Een plant groeit", pic: (c) => `<path d="M${c - 32} 215h64l-9 45h-46Z" fill="#c2410c"/><path d="M${c} 215v-80" stroke="#15803d" stroke-width="5" fill="none"/><path d="M${c} 175q-55 2-48-42 44-4 48 42m0-20q55 2 48-42-44-4-48 42" fill="#74a379" stroke="#15803d" stroke-width="4"/>` },
    { x: 205, head: "Natuurkunde", cap: "Licht: regenboog", pic: (c) => ["#b3261e", "#df9619", "#15803d", "#1d4fd8"].map((col, k) => `<path d="M${c - 72 + k * 13} 245a${72 - k * 13} ${72 - k * 13} 0 0 1 ${2 * (72 - k * 13)} 0" fill="none" stroke="${col}" stroke-width="12"/>`).join("") + `<circle cx="${c + 58}" cy="140" r="16" fill="#e7c557" stroke="${ink}" stroke-width="2"/>` },
    { x: 400, head: "Scheikunde", cap: "IJzer roest", pic: (c) => `<rect x="${c - 66}" y="166" width="10" height="60" rx="3" fill="#99aaba" stroke="${ink}" stroke-width="3"/><path d="M${c - 56} 188H${c + 44}L${c + 72} 196L${c + 44} 204H${c - 56}Z" fill="#99aaba" stroke="${ink}" stroke-width="3"/>` + [[-35, 195, 6], [-12, 199, 7], [10, 193, 6], [32, 198, 5], [-62, 180, 4], [-60, 212, 5]].map(([dx, y, r]) => `<circle cx="${c + dx}" cy="${y}" r="${r}" fill="#a74924"/>`).join("") },
  ];
  let b = `<rect x="10" y="12" width="185" height="30" rx="6" fill="#e3f3e8"/><text x="102" y="33" font-size="17" text-anchor="middle">levende natuur</text><rect x="205" y="12" width="385" height="30" rx="6" fill="#fbe9df"/><text x="397" y="33" font-size="17" text-anchor="middle">niet-levende natuur = NaSk</text>`;
  for (const k of cols) {
    const c = k.x + 92;
    b += `<rect x="${k.x}" y="52" width="${k.x === 10 ? 185 : 185}" height="296" rx="10" fill="#fff" stroke="${LINE}" stroke-width="2"/><text x="${c}" y="88" font-size="22" font-weight="700" text-anchor="middle">${k.head}</text>${k.pic(c)}<text x="${c}" y="312" font-size="18" text-anchor="middle">${k.cap}</text>`;
  }
  return b;
}
function zintuigenBody() {
  const marks = {
    ja: { s: "✓", f: "#e4f3ea", c: "#17703f" },
    let: { s: "!", f: "#fbf1da", c: "#8a5a00" },
    nee: { s: "✗", f: "#fbe7e5", c: "#b3261e" },
  };
  const icons = {
    zien: (c) => `<path d="M${c - 44} 130Q${c} 88 ${c + 44} 130Q${c} 172 ${c - 44} 130Z" fill="#fff"/><circle cx="${c}" cy="130" r="18" fill="#1d4fd8"/><circle cx="${c}" cy="130" r="7" fill="${ink}"/>`,
    horen: (c) => `<path d="M${c - 22} 112q8-32 40-26 28 8 22 40-4 18-20 28-10 8-10 22 0 20-20 18-14-2-14-16" fill="${SKIN}"/><path d="M${c - 6} 120q4-16 20-12 14 6 6 24-6 10-14 12" fill="none"/>`,
    ruiken: (c) => `<path d="M${c - 12} 88q4 34 30 66 6 10-4 14-14 4-30 0" fill="${SKIN}"/><path d="M${c - 2} 160q6 4 12 0" fill="none"/>`,
    voelen: (c) => `<rect x="${c - 26}" y="126" width="52" height="46" rx="14" fill="${SKIN}"/>${[-26, -13, 0, 13].map((dx, k) => `<rect x="${c + dx}" y="${96 - (k === 1 || k === 2 ? 6 : 0)}" width="13" height="46" rx="6" fill="${SKIN}"/>`).join("")}<rect x="${c + 22}" y="128" width="12" height="34" rx="6" fill="${SKIN}" transform="rotate(-40 ${c + 28} 150)"/>`,
    proeven: (c) => `<path d="M${c - 40} 118Q${c} 104 ${c + 40} 118Q${c} 174 ${c - 40} 118Z" fill="#7a2f2f"/><path d="M${c - 22} 128Q${c} 124 ${c + 22} 128Q${c + 24} 166 ${c} 168Q${c - 24} 166 ${c - 22} 128Z" fill="#e58f9a"/><path d="M${c} 132v24" fill="none"/>`,
  };
  const list = [
    ["zien", "ogen", "ja"], ["horen", "oren", "ja"], ["ruiken", "neus", "let"],
    ["voelen", "huid", "let"], ["proeven", "tong", "nee"],
  ];
  let b = `<text x="300" y="34" font-size="20" font-weight="700" text-anchor="middle">Welk zintuig mag je gebruiken in het practicum?</text>`;
  list.forEach(([w, organ, m], i) => {
    const c = 60 + i * 120, mk = marks[m];
    b += `<rect x="${c - 55}" y="52" width="110" height="250" rx="10" fill="#fff" stroke="${LINE}" stroke-width="2"/><g stroke="${ink}" stroke-width="3">${icons[w](c)}</g><circle cx="${c}" cy="212" r="19" fill="${mk.f}" stroke="${mk.c}" stroke-width="3"/><text x="${c}" y="220" font-size="22" font-weight="700" text-anchor="middle" fill="${mk.c}">${mk.s}</text><text x="${c}" y="262" font-size="20" font-weight="700" text-anchor="middle">${w}</text><text x="${c}" y="287" font-size="17" text-anchor="middle" fill="${SOFT}">${organ}</text>`;
  });
  b += `<g font-size="17" text-anchor="middle"><text x="300" y="332">✓ mag · ! alleen als de docent zegt dat het veilig is · ✗ nooit</text></g>`;
  return b;
}
function onderzoekBody() {
  const steps = [
    ["Vraag", "Welke auto", "rolt verder?"], ["Voorspelling", "Ik denk:", "auto A"], ["Werkwijze", "Elke auto van", "dezelfde helling"],
    ["Meten", "Meet hoe ver", "elke auto rolt"], ["Resultaten", "A: 60 cm", "B: 45 cm"], ["Conclusie", "In deze proef", "rolt A verder"],
  ];
  let b = "";
  steps.forEach(([w, ex1, ex2], i) => {
    const row = i < 3 ? 0 : 1, col = row ? 2 - (i - 3) : i;
    const x = 15 + col * 195, y = 25 + row * 170;
    b += `<rect x="${x}" y="${y}" width="180" height="130" rx="10" fill="#fff" stroke="${LINE}" stroke-width="2"/><circle cx="${x + 26}" cy="${y + 28}" r="16" fill="#fbe9df" stroke="#c2410c" stroke-width="2"/><text x="${x + 26}" y="${y + 34}" font-size="18" font-weight="700" text-anchor="middle">${i + 1}</text><text x="${x + 50}" y="${y + 35}" font-size="20" font-weight="700">${w}</text><text x="${x + 90}" y="${y + 80}" font-size="19" text-anchor="middle" fill="${SOFT}">${ex1}</text><text x="${x + 90}" y="${y + 106}" font-size="19" text-anchor="middle" fill="${SOFT}">${ex2}</text>`;
  });
  const arr = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${ink}" stroke-width="3" marker-end="url(#pijl)"/>`;
  b += `<defs><marker id="pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10Z" fill="${ink}"/></marker></defs>`;
  b += arr(196, 90, 208, 90) + arr(391, 90, 403, 90) + arr(495, 156, 495, 192) + arr(403, 260, 391, 260) + arr(208, 260, 196, 260);
  return b;
}
export function renderSVG(state) {
  let body = "",
    label = "";
  if (state.kind === "collection") {
    const items = state.materials || [];
    return svg(
      items
        .map(
          (id, i) =>
            `<g data-pick="${id}" tabindex="0" role="button" aria-label="Voorwerp ${i + 1}: ${SHAPE_DESCRIPTIONS[id]}"><rect x="${10 + i * 148}" y="40" width="140" height="270" rx="8" fill="#ffffff" stroke="#c9d4e5"/><g transform="translate(${20 + i * 148} 90) scale(.53)">${materialShape(id)}</g><text x="${80 + i * 148}" y="285" font-size="24" text-anchor="middle">${i + 1}</text></g>`,
        )
        .join(""),
      "Kies een van vier practicummaterialen",
    ).replace('role="img"', 'role="group"');
  } else if (state.kind === "vakken") {
    body = vakkenBody();
    label = "Biologie gaat over levende natuur, zoals een plant. Natuurkunde en scheikunde (NaSk) gaan over niet-levende natuur, zoals licht in een regenboog en roestend ijzer.";
  } else if (state.kind === "zintuigen") {
    body = zintuigenBody();
    label = "Vijf zintuigen. Zien met je ogen en horen met je oren mag. Ruiken met je neus en voelen met je huid alleen als de docent zegt dat het veilig is. Proeven met je tong nooit.";
  } else if (state.kind === "onderzoek") {
    body = onderzoekBody();
    label = "Zes stappen van onderzoek: vraag, voorspelling, werkwijze, meten, resultaten, conclusie.";
  } else if (state.kind === "nature") {
    const name = state.example || "plant";
    const pictures = {
      plant:
        '<path d="M300 290V130m0 70q-110 0-80-70 80-10 80 70m0-30q110 0 80-70-80-10-80 70" fill="#74a379" stroke="#15803d" stroke-width="5"/>',
      dier: '<ellipse cx="295" cy="210" rx="100" ry="50" fill="#dac39e"/><circle cx="390" cy="155" r="45" fill="#dac39e"/><path d="m360 125 5-45 30 45m-150 120v50m95-50v50" stroke="#7a5a12" stroke-width="15"/><circle cx="400" cy="150" r="5"/>',
      regenboog:
        '<path d="M130 260a170 170 0 0 1 340 0" fill="none" stroke="#b3261e" stroke-width="25"/><path d="M155 260a145 145 0 0 1 290 0" fill="none" stroke="#df9619" stroke-width="25"/><path d="M180 260a120 120 0 0 1 240 0" fill="none" stroke="#15803d" stroke-width="25"/><path d="M205 260a95 95 0 0 1 190 0" fill="none" stroke="#1d4fd8" stroke-width="25"/>',
      geluid:
        '<path d="M170 160h55l65-60v180l-65-60h-55Z" fill="#99aaba" stroke="#16233b" stroke-width="4"/><path d="M325 140q65 40 0 80m30-110q110 80 0 160" fill="none" stroke="#1d4fd8" stroke-width="6"/>',
      bliksem:
        '<path d="m320 70-100 140h75l-30 100 125-160h-90Z" fill="#e7c557" stroke="#16233b" stroke-width="4"/>',
      elektriciteit:
        '<path d="M190 240V130h220v110H190Z" fill="none" stroke="#16233b" stroke-width="5"/><circle cx="300" cy="130" r="45" fill="#f6e4a3" stroke="#16233b" stroke-width="4"/><path d="m275 105 50 50m-50 0 50-50M180 220v40m20-30v20" stroke="#16233b" stroke-width="4"/>',
    };
    body = pictures[name] || pictures.plant;
    label = "Verschijnsel: " + name;
  } else if (state.kind === "product") {
    const o = state.object || "fles";
    body =
      o === "pan"
        ? '<ellipse cx="300" cy="220" rx="100" ry="45" fill="#99aaba" stroke="#16233b" stroke-width="4"/><path d="M200 215v-90h200v90m0-75h100" fill="#c9d4e5" stroke="#16233b" stroke-width="10"/>'
        : o === "stoel"
          ? '<path d="M220 90v130h160V90M220 220v90m160-90v90m-160-90h160" fill="#dac39e" stroke="#7a5a12" stroke-width="15"/>'
          : o === "draad"
            ? '<path d="M130 200q70-130 150 0t170 0" fill="none" stroke="#c2410c" stroke-width="20"/>'
            : `<g transform="translate(180 25)">${materialShape("erlenmeyer")}</g>`;
    body += `<text x="300" y="340" font-size="22" text-anchor="middle">${state.part ? `Keuze voor ${esc(state.part)}: ${esc(state.material)}` : `${esc(o)}: gemaakt van ${esc(state.material || "glas")}`}</text>`;
    label = "Voorwerp en materiaal";
  } else if (state.kind === "quantity") {
    body =
      '<rect x="130" y="110" width="340" height="70" rx="8" fill="#c2410c"/><path d="M130 200v30h340v-30" stroke="#16233b" stroke-width="3" fill="none"/><g font-size="23" text-anchor="middle"><text x="300" y="270">lengte = 24 cm</text><text x="110" y="330">grootheid</text><text x="300" y="330">meetwaarde: 24</text><text x="500" y="330">eenheid: cm</text></g>';
    label = "Lengte is de grootheid, 24 de meetwaarde en cm de eenheid.";
  } else if (state.kind === "bench") {
    body = `<g transform="translate(5 45) scale(.95)">${materialShape("bekerglas")}</g><g transform="translate(210 30)">${materialShape("brander")}</g><g transform="translate(415 40) scale(.9)">${materialShape("maatcilinder")}</g>`;
    if(state.practicum13) {
      body=[['bekerglas','translate(5 45) scale(.95)'],['brander','translate(210 30)'],['maatcilinder','translate(415 40) scale(.9)']].map(([id,t])=>`<g data-pick="${id}" tabindex="0" role="button" aria-label="${MATERIALS.find(m=>m.id===id).name}"><g transform="${t}">${materialShape(id)}</g></g>`).join('');
      return svg(body,'Kies een voorwerp op de werkbank').replace('role="img"','role="group"');
    }
    label = "Practicumbank met bekerglas, brander en maatcilinder";
  } else if (state.kind === "material") {
    const m = MATERIALS.find((x) => x.id === state.material) || MATERIALS[0];
    body = `<g transform="translate(180 28) scale(1.1)">${materialShape(m.id)}</g>${state.hideName ? "" : `<text x="300" y="340" font-size="23" text-anchor="middle">${m.name}</text>`}`;
    label = state.hideName ? (state.practicum13 ? `Vorm: ${SHAPE_DESCRIPTIONS[m.id]}` : "Practicummateriaal") : m.name;
  } else if (state.kind === "burner") {
    body = `<g transform="translate(140 55)">${burnerShape(state.gas, state.air, state.progress || 0)}</g><g font-size="18"><text x="340" y="85">Schoorsteen: mengen</text><text x="340" y="115">van gas en lucht</text><text x="325" y="230" fill="#1d4fd8">← lucht (zuurstof)</text><text x="335" y="278">Gaskraan</text><text x="60" y="245">Luchtschijf</text><text x="340" y="310">Gas →</text></g>`;
    if(state.practicum13 && state.hideName) {
      body=`<g transform="translate(140 55)">${burnerShape(state.gas,state.air,state.progress||0)}</g>`;
    }
    if(state.practicum13 && state.parts13) {
      body += [['gas',365,265,300,272],['air',180,230,260,228],['openings',365,200,248,209],['chimney',365,130,260,140],['feed',410,310,325,285]].map(([id,x,y,px,py],i)=>`<path d="M${x} ${y}L${px} ${py}" stroke="#c2410c" stroke-width="2"/><g data-pick="${id}" tabindex="0" role="button" aria-label="Onderdeel ${i+1}"><circle cx="${x}" cy="${y}" r="18" fill="white" stroke="#c2410c" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="18">${i+1}</text></g>`).join('');
      return svg(body,'Wijs een onderdeel aan. De nummers horen bij de keuzeknoppen.').replace('role="img"','role="group"');
    }
    label = state.practicum13 && state.hideName ? 'Virtuele brander zonder verklarende labels' : `Brander: gas ${state.gas} procent, lucht ${state.air} procent. ${flameName(state.gas, state.air)}`;
  } else if (state.kind === "instrument") {
    body = instrumentBody(state.instrument, state.value, state);
    label = "Meetinstrument met schaal en eenheid";
  } else if (state.kind === "change") {
    const c = CHANGES.find((x) => x.id === state.change) || CHANGES[0],
      p = state.progress || 0;
    body = `<text x="300" y="35" font-size="23" text-anchor="middle">${esc(p < 0.5 ? c.before : c.after)}</text>`;
    if (!c.chemical) {
      const phase =
        p < 0.5 ? (c.id === "smelten" ? "solid" : "liquid") : c.phase;
      body += Array.from({ length: 24 }, (_, k) => {
        const x =
            phase === "gas"
              ? 60 + ((k * 73) % 490)
              : 150 +
                (k % 6) * 50 +
                Math.sin(k + p * 20) * (phase === "solid" ? 0 : 10),
          y =
            phase === "gas"
              ? 75 + ((k * 47) % 220)
              : 140 +
                Math.floor(k / 6) * 43 +
                Math.cos(k + p * 20) * (phase === "solid" ? 0 : 8);
        return `<circle cx="${x}" cy="${y}" r="10" fill="#c2410c"/><circle cx="${x - 10}" cy="${y - 8}" r="6" fill="#1d4fd8"/><circle cx="${x + 10}" cy="${y - 8}" r="6" fill="#1d4fd8"/>`;
      }).join("");
      body +=
        '<text x="300" y="340" font-size="19" text-anchor="middle">Dezelfde waterdeeltjes (sterk vergroot model)</text>';
    } else if (c.phase === "rust") {
      body += `<rect x="130" y="140" width="340" height="80" rx="20" fill="#99aaba" stroke="${ink}"/>${Array.from({ length: 24 }, (_, k) => `<circle cx="${145 + ((k * 43) % 310)}" cy="${155 + ((k * 17) % 50)}" r="${p * 13}" fill="#a74924"/>`).join("")}<text x="300" y="290" text-anchor="middle" font-size="20">${p < 0.5 ? "IJzer, water en zuurstof" : "Andere stof: roest"}</text>`;
    } else {
      body += `<path d="m140 240 270-90 20 60-270 90Z" fill="${p < 0.5 ? "#7a5a12" : "#55647e"}"/><path d="M240 230Q190 130 270 ${210 - p * 150}q100 100 60 130Z" fill="#df9619" opacity="${p}"/><text x="300" y="340" text-anchor="middle" font-size="18">${p < 0.5 ? "Hout + zuurstof" : "Andere stoffen: o.a. CO₂, water en as"}</text>`;
    }
    label = c.name;
  } else if (state.kind === "smell") {
    const step = state.step || 0;
    body = `<g transform="translate(80 60)">${materialShape("erlenmeyer")}</g><circle cx="470" cy="115" r="44" fill="#ead2b8" stroke="${ink}"/><path d="m440 120-22 10 22 7" fill="none" stroke="${ink}" stroke-width="3"/><rect x="181" y="${step === 0 ? 80 : 50}" width="40" height="14" fill="#55647e"/>${step >= 2 ? '<path d="M260 170q70-60 130-35m-15-12 15 12-18 8" fill="none" stroke="#1d4fd8" stroke-width="5"/>' : ""}<text x="300" y="320" text-anchor="middle" font-size="20">${["Geschikte proef · toestemming · afstand", "Voorbereiding docent · gezicht op afstand", "Wuif een beetje damp naar je neus", "Een kleine hoeveelheid lucht, niet diep inademen"][step]}</text>`;
    label = "Veilig ruiken, stap " + (step + 1);
  } else if (state.kind === "safety" || state.kind === "emergency") {
    return safetyIcon(state.item);
  }
  return svg(body, label);
}

