/* Gedeeld motto. Voeg dit script toe op pagina's waar de titel een h1 is. */
(function () {
  'use strict';
  const title = document.querySelector('main h1, header h1');
  if (!title || document.querySelector('.ol-motto')) return;
  const section = document.createElement('section');
  section.className = 'ol-motto';
  section.setAttribute('aria-label', 'Zo werkt leren bij Oefenlab');
  const details = document.createElement('details');
  details.className = 'ol-motto-details';
  const summary = document.createElement('summary');
  summary.setAttribute('aria-label', 'Waarom moet ik zelf oefenen? Lees de onderwijsvisie');
  const slogan = document.createElement('span');
  slogan.className = 'ol-motto-slogan';
  slogan.textContent = 'Uitleg wijst je de weg. Leren doe je zelf.';
  const question = document.createElement('span');
  question.className = 'ol-motto-question';
  question.setAttribute('aria-hidden', 'true');
  question.textContent = '?';
  summary.append(slogan, question);
  const explanation = document.createElement('div');
  explanation.className = 'ol-motto-explanation';
  const p1 = document.createElement('p');
  p1.textContent = 'Of de uitleg nu komt van je docent, een video of AI: begrijpen is pas het begin.';
  const p2 = document.createElement('p');
  p2.textContent = 'Leren lijkt op het maken van een geitenpaadje in je hersenen. De eerste keer is de weg nog moeilijk te vinden. Maar door zelf na te denken, te oefenen, fouten te maken en het opnieuw te proberen, wordt het pad steeds duidelijker.';
  const p3 = document.createElement('p');
  const strong = document.createElement('strong');
  strong.textContent = 'Hoe vaker je zelf de weg vindt, hoe beter je hem leert kennen.';
  p3.append(strong);
  explanation.append(p1, p2, p3);
  details.append(summary, explanation);
  section.append(details);
  const header = title.closest('header');
  if (header && header.classList.contains('home-header')) {
    const wrap = title.parentElement;
    wrap.append(section);
  } else {
    title.insertAdjacentElement('afterend', section);
  }
})();
