/* =====================================================================
   "Vorige stap": een cirkel in het 3D-beeld rond het gebied van de
   vorige (kleinere) stap, op echte grootte. Is de cirkel kleiner dan
   een paar pixels, dan wordt hij gestippeld op een minimale maat getekend
   en zegt het label dat het gebied veel kleiner is.
   De cirkel is een HTML-element in de labellaag en staat altijd recht
   naar de kijker (een bol op echte maat, gezien als cirkel).
   ===================================================================== */
import * as THREE from 'three';

const MIN = 10;                                  // kleinste straal op het scherm (px)
const v = new THREE.Vector3(), w = new THREE.Vector3(), op = new THREE.Vector3();

export function maakMarkering(laag) {
  const ring = document.createElement('div'); ring.className = 'mark3'; ring.hidden = true;
  const lb = document.createElement('span'); lb.className = 'lb3 afst mark3t'; lb.hidden = true;
  laag.append(ring, lb);
  const M = {aan: false, p: null, r: 0, tekst: ''};
  return {
    /* p: middelpunt (Vector3, mag meebewegen); r: straal in scène-eenheden of een functie die de straal geeft */
    zet(p, r, tekst) { M.p = p; M.r = r; M.tekst = tekst; },
    aan(a) { M.aan = a; },
    get isAan() { return M.aan; },
    teken(camera, W, H) {
      const verberg = () => { ring.hidden = lb.hidden = true; };
      if (!M.aan || !M.p) return verberg();
      const r = typeof M.r === 'function' ? M.r() : M.r;
      if (camera.position.distanceTo(M.p) < r * 1.05) return verberg();      // de camera zit er zelf in
      v.copy(M.p).project(camera); if (v.z > 1) return verberg();
      op.set(0, 1, 0).applyQuaternion(camera.quaternion);
      w.copy(M.p).addScaledVector(op, r).project(camera);
      const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, rp = Math.hypot((w.x - v.x) / 2 * W, (w.y - v.y) / 2 * H);
      if (x < -rp || x > W + rp || y < -rp || y > H + rp) return verberg();
      const klein = rp < MIN, R = Math.max(rp, MIN);
      ring.hidden = lb.hidden = false; ring.classList.toggle('klein', klein);
      ring.style.width = ring.style.height = `${2 * R}px`; ring.style.transform = `translate(${x - R}px,${y - R}px)`;
      lb.textContent = M.tekst + (klein ? ': veel kleiner dan dit rondje' : '');
      const lw = lb.offsetWidth; let lx = x + R * .71 + 2;              // past het label niet rechts, dan links van de cirkel
      if (lx + lw > W - 4) lx = Math.max(4, x - R * .71 - 2 - lw);
      lb.style.transform = `translate(${lx}px,${y + R * .71 - 4}px)`;
    }
  };
}
