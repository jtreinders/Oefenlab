/* Expliciet plaatsingspunt: <oefenlab-visie></oefenlab-visie> onder de paginatitel.
 * Geen titelzoeker, globale events, opslag of externe afhankelijkheden.
 * Shadow DOM beschermt de component én apps tegen elkaars CSS/selectors.
 */
(() => {
  'use strict';
  if (customElements.get('oefenlab-visie')) return;
  class Onderwijsvisie extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      // Ingebedde werkbladen hebben al het motto van hun bovenliggende leerpad.
      if (window.frameElement) { this.hidden = true; return; }
      this.attachShadow({mode: 'open'}).innerHTML = `
        <style>
          :host { display:block; max-width:68ch; margin:.25rem 0 .65rem;
            font-family:var(--ol-font, inherit); font-size:16px; font-weight:400; line-height:1.5;
            color:inherit; text-align:left; letter-spacing:normal;
            white-space:normal; overflow-wrap:anywhere; }
          :host([hidden]) { display:none; }
          details { margin:0; padding:0; border:0; background:none; }
          summary { box-sizing:border-box; display:block; min-height:44px;
            width:fit-content; max-width:100%; cursor:pointer; list-style:none; }
          summary::-webkit-details-marker { display:none; }
          summary:focus-visible { outline:3px solid currentColor; outline-offset:3px; border-radius:3px; }
          .motto { font-weight:400; }
          .question { display:inline-grid; place-items:center; vertical-align:middle;
            width:44px; height:44px; }
          .question::before { content:'?'; display:grid; place-items:center; width:22px;
            height:22px; border:1px solid currentColor; border-radius:50%; font-weight:700; }
          .sr { position:absolute; width:1px; height:1px; padding:0; overflow:hidden;
            clip-path:inset(50%); white-space:nowrap; }
          .explanation { max-width:65ch; padding:.25rem 0; }
          p { margin:0 0 .65rem; } p:last-child { margin-bottom:0; }
          @media print { .question { display:none; } }
        </style>
        <details>
          <summary><span class="motto">Uitleg wijst je de weg. Leren doe je zelf.</span><span class="question" aria-hidden="true"></span><span class="sr"> Waarom zelf oefenen? Lees de onderwijsvisie.</span></summary>
          <div class="explanation">
            <p>Of de uitleg nu komt van je docent, een video of AI: begrijpen is pas het begin.</p>
            <p>Leren lijkt op het maken van een olifantenpaadje in je hersenen. De eerste keer is de weg nog moeilijk te vinden. Maar door zelf na te denken, te oefenen, fouten te maken en het opnieuw te proberen, wordt het pad steeds duidelijker.</p>
            <p>Hoe vaker je zelf de weg vindt, hoe beter je hem leert kennen.</p>
          </div>
        </details>`;
      // Apps met documentbrede sneltoetsen zien door event-retargeting de host,
      // niet SUMMARY. Houd alleen de native activeringstoetsen binnen dit blok.
      for (const type of ['keydown', 'keyup']) {
        this.shadowRoot.addEventListener(type, event => {
          if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
        });
      }
    }
  }
  customElements.define('oefenlab-visie', Onderwijsvisie);
})();
