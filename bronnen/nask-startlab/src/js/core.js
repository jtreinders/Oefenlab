export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const fmt = (n) =>
  new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 12, useGrouping: false }).format(n);
export const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const load = (k, d) => {
  try {
    const x = JSON.parse(localStorage.getItem("nask-startlab-" + k));
    return x ?? d;
  } catch {
    return d;
  }
};
export const save = (k, v) => {
  try {
    localStorage.setItem("nask-startlab-" + k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
};
export function feedback(host, kind, text) {
  host.innerHTML = `<div class="ol-feedback is-${kind}" role="status"><span aria-hidden="true">${{ goed: "✓", fout: "✗", hint: "!" }[kind] || "!"}</span><p><strong>${{ goed: "Goed", fout: "Nog niet goed", hint: "Hint" }[kind] || "Let op"}</strong> ${text}</p></div>`;
}
export const btn = (text, attrs = "", primary = false) =>
  `<button type="button" class="${primary ? "ol-btn" : "ol-btn-ghost"}" ${attrs}>${text}</button>`;
export const reduced = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
// Eén klok per zichtbaar paneel; geen actieve animatielus op een verborgen tab.
export function player(host, draw, { duration = 6000, onEnd = () => {} } = {}) {
  let running = false,
    time = 0,
    last = 0,
    raf = 0,
    dead = false,
    drawn = -100;
  host.innerHTML = `${btn("▶︎", 'aria-label="Animatie afspelen" data-play')}${btn("❚❚", 'aria-label="Animatie pauzeren" data-pause')}${btn("↻", 'aria-label="Animatie opnieuw" data-reset')}`;
  const tick = (t) => {
    if (dead) return;
    if (!document.hidden && running) {
      if (last) time = Math.min(duration, time + t - last);
      if (time - drawn >= 50 || time >= duration) {
        draw(time / duration);
        drawn = time;
      }
      if (time >= duration) {
        running = false;
        onEnd();
      }
    }
    last = t;
    if (running && !document.hidden) raf = requestAnimationFrame(tick);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
    last = 0;
  };
  const play = () => {
    if (time >= duration) {
      time = 0;
      drawn = -100;
    }
    pause();
    running = true;
    raf = requestAnimationFrame(tick);
  };
  $("[data-play]", host).onclick = play;
  $("[data-pause]", host).onclick = pause;
  $("[data-reset]", host).onclick = () => {
    pause();
    time = 0;
    drawn = 0;
    draw(0);
  };
  const visibility = () => {
    last = 0;
    cancelAnimationFrame(raf);
    if (running && !document.hidden) raf = requestAnimationFrame(tick);
  };
  document.addEventListener("visibilitychange", visibility);
  draw(0);
  return {
    play,
    pause,
    seek: (p) => {
      pause();
      time = p * duration;
      drawn = time;
      draw(p);
    },
    destroy() {
      dead = true;
      pause();
      document.removeEventListener("visibilitychange", visibility);
    },
  };
}
