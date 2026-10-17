/* Expliciet aangemelde hoofdkeuzes. Secundaire instellingen blijven native. */
export function hoofdkeuzes(root = document) {
  root.querySelectorAll('select[data-hoofdkeuze]').forEach(select => {
    if (select.dataset.keuzeKlaar) return;
    select.dataset.keuzeKlaar = 'true';
    const label = select.closest('label');
    if (!label) return;
    label.classList.add('ol-hoofdkeuze');
    if (select.dataset.hoofdkeuze !== 'kaarten' || select.options.length > 6) return;
    const group = document.createElement('div');
    group.className = 'ol-keuzekaarten';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', select.dataset.keuzelabel || 'Kies een activiteit');
    const buttons = [...select.options].map(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ol-btn-ghost';
      button.textContent = option.textContent;
      button.disabled = option.disabled;
      button.setAttribute('aria-pressed', String(select.value === option.value));
      button.addEventListener('click', () => {
        select.value = option.value;
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(select.options[i].value === select.value)));
        select.dispatchEvent(new Event('change', {bubbles: true}));
        // Sommige apps bouwen hun hele werkvlak opnieuw op.
        const replacement = document.getElementById(select.id);
        replacement?.closest('label')?.nextElementSibling?.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
      });
      group.append(button);
      return button;
    });
    select.addEventListener('change', () => buttons.forEach((b,i) => b.setAttribute('aria-pressed', String(select.options[i].value === select.value))));
    // De zichtbare tekst blijft vóór de groep staan; alleen het dubbele veld verdwijnt.
    select.hidden = true;
    label.after(group);
  });
}
