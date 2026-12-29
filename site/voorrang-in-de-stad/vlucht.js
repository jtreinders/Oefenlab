// Vrij rondkijken: geen speler, geen score en geen wijziging van de wegsimulatie.
const LIM = [65, 145], clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export class Vlucht {
  constructor([x, y, z = 0], richting = 0) {
    this.begin = [x, y, z]; this.richting0 = richting; this.reset();
  }
  reset() { [this.x, this.y, this.grond] = this.begin; this.richting = this.richting0; this.hoogte = 100; this.kijkhoek=.35; this.snelheid = 0; this.auto = false; this.rand = false; }
  draai(rad) { this.richting = Math.atan2(Math.sin(this.richting + rad), Math.cos(this.richting + rad)); }
  kantel(delta) { if(Number.isFinite(delta)) this.kijkhoek=clamp(this.kijkhoek+delta,.12,.58); }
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
  // Een neerwaartse kijkhoek houdt het zicht binnen de lokaal geladen tegels.
  stand() { const z = this.grond + this.hoogte, f = this.hoogte * this.kijkhoek; return { positie: [this.x, z, -this.y], doel: [this.x + Math.cos(this.richting) * f, this.grond, -(this.y + Math.sin(this.richting) * f)] }; }
}
