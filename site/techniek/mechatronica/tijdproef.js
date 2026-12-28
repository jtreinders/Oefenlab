import {button, node, range, reducedMotion} from './lab.js';

// De tijd schuift pas op nadat het beeld in beeld is. Elke renderer krijgt één index.
export function tijdproef({stage, actions}, max, paint, speed = 5) {
  const clock = window.OefenlabAnimatie;
  let index = 0, job, last, fraction = 0, visible = false, running = false;
  function show(next) {
    index = Math.max(0, Math.min(next, max()));
    slider.max = max();
    seek(index);
    paint(index);
  }
  function pause() {
    running = false;
    clock.cancelFrame(job);
    job = undefined;
    play.textContent = 'Start';
  }
  function frame(now) {
    if (!running || !visible || document.hidden) { last = undefined; job = undefined; return; }
    fraction += last === undefined ? 0 : Math.min(.1, (now - last) / 1000) * speed;
    last = now;
    if (fraction >= 1) {
      show(index + Math.floor(fraction));
      fraction %= 1;
    }
    if (index >= max()) pause();
    else job = clock.frame(frame);
  }
  function resume() {
    last = undefined;
    if (running && visible && !document.hidden && job === undefined) job = clock.frame(frame);
  }
  const play = button('Start', () => {
    if (running) { pause(); return; }
    if (index >= max()) show(0);
    fraction = 0;
    running = true;
    clock.pause(false);
    play.textContent = 'Pauzeren';
    resume();
  });
  const reset = button('Opnieuw', () => { pause(); show(0); });
  reset.setAttribute('data-tijdproef-herstart', '');
  const advance = button('Volgende tijdstap', () => { pause(); show(index + 1); });
  actions.append(play, advance, reset);
  const position = node('div', undefined, {className:'mc-controls'});
  actions.after(position);
  const seek = range(position, 'Tijdstap', 0, max(), 1, 0, n => { pause(); show(n); });
  const slider = position.querySelector("input");
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); });
  observer.observe(stage);
  document.addEventListener('visibilitychange', resume);
  function motion() {
    play.hidden = reducedMotion.matches;
    if (reducedMotion.matches) pause();
  }
  reducedMotion.addEventListener('change', motion);
  motion();
  show(0);
  return {pause, reset:() => { pause(); show(0); }, show:n => { pause(); show(n); }};
}
