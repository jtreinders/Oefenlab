// Vrij rondkijken: geen speler, geen score en geen wijziging van de wegsimulatie.
const LIM = [65, 145], KIJKHOEK = [5, 90], STANDAARD_KIJKHOEK = Math.atan2(1, .35) * 180 / Math.PI, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export class Vlucht {
  constructor([x, y, z = 0], richting = 0) {
    this.begin = [x, y, z]; this.richting0 = richting; this.reset();
  }
  reset() { [this.x, this.y, this.grond] = this.begin; this.richting = this.richting0; this.hoogte = 100; this.kijkhoek = STANDAARD_KIJKHOEK; this.snelheid = 0; this.auto = false; this.rand = false; }
  draai(rad) { this.richting = Math.atan2(Math.sin(this.richting + rad), Math.cos(this.richting + rad)); }
  // Graden omlaag vanaf de horizon; de kijkhoek verandert nooit hoogte of beweging.
  zetKijkhoek(graden) { if (Number.isFinite(graden)) this.kijkhoek = clamp(graden, ...KIJKHOEK); }
  // Oude app: de drag gebruikte de horizontale/verticale verhouding, niet graden.
  kantel(delta) { if (Number.isFinite(delta)) this.zetKijkhoek(Math.atan2(1, clamp(1 / Math.tan(this.kijkhoek * Math.PI / 180) + delta, .12, .58)) * 180 / Math.PI); }
  kantelGraden(delta) { if (Number.isFinite(delta)) this.zetKijkhoek(this.kijkhoek + delta); }
  zetHoogte(m) { if (Number.isFinite(m)) this.hoogte = clamp(m, ...LIM); }
  stil() { this.auto = false; this.snelheid = 0; }
  stap(dt, invoer, gedekt) {
    dt = clamp(Number.isFinite(dt) ? dt : 0, 0, .05);
    this.draai(clamp(invoer.draai || 0, -1, 1) * dt * 1.15);
    const doel = clamp(invoer.voor || 0, -1, 1) * 24 || (this.auto ? 16 : 0);
    this.snelheid += (doel - this.snelheid) * Math.min(1, dt * 3);
    const dx = Math.cos(this.richting) * this.snelheid * dt, dy = Math.sin(this.richting) * this.snelheid * dt;
    this.rand = false;
    if (gedekt(this.x + dx / 2, this.y + dy / 2) && gedekt(this.x + dx, this.y + dy)) { this.x += dx; this.y += dy; }
    else { this.rand = true; this.stil(); }
    this.zetHoogte(this.hoogte + clamp(invoer.hoog || 0, -1, 1) * dt * 30);
  }
  // De originele standaard is atan(1/.35) omlaag. De richting-afhankelijke omhoogvector
  // voorkomt de lookAt-singulariteit op 90°: recht omlaag blijft voorwaarts boven in beeld.
  stand() {
    const p = this.kijkhoek * Math.PI / 180, z = this.grond + this.hoogte,
      c = Math.cos(this.richting), s = Math.sin(this.richting), f = this.hoogte / Math.tan(p),
      sp = Math.sin(p), cp = Math.cos(p);
    return { positie: [this.x, z, -this.y], doel: [this.x + c * f, this.grond, -(this.y + s * f)], omhoog: [c * sp, cp, -s * sp] };
  }
}
