import {formatNumber, populationBalance} from './berekeningen.js';

export const bevolkingslabHref = '../bevolkingslab/index.html';

export function mountPopulationModel() {
  const form = document.querySelector('#model-form');
  const output = document.querySelector('#model-result');
  function calculate() {
    const fields = new FormData(form);
    const values = ['start', 'births', 'deaths', 'immigration', 'emigration'].map(name => Number(fields.get(name)));
    const balance = populationBalance(...values);
    output.textContent = balance
      ? `Eindstand ${formatNumber(balance.end)} inwoners. Natuurlijke groei ${formatNumber(balance.natural)}. Migratiesaldo ${formatNumber(balance.migration)}.`
      : 'De eindstand wordt negatief. Verlaag de uitstroom of verhoog de beginstand.';
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    calculate();
  });
  calculate();
}
