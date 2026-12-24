
const kirchhoffDialog = $('#kirchhoff');
const kirchhoffNode = $('#kirchhoff-node');
const kirchhoffRef = $('#kirchhoff-ref');
const kirchhoffResult = $('#kirchhoff-result');
const nodeLabel = id => 'K' + (id + 1);

function showKirchhoff() {
  if (!Sol.audit) return;
  const { sums, edges } = Sol.audit;
  const node = sums[Number(kirchhoffNode.value)];
  if (!node) {
    kirchhoffResult.textContent = 'Plaats eerst onderdelen en sluit ze aan.';
    return;
  }
  const reference = sums[Number(kirchhoffRef.value)];
  const potential = node.volts - reference.volts;
  const loop = firstMesh(edges, sums);
  const amps = current => Math.abs(current) < 1e-12 ? '0' : nlNum(current * 1000, 5);
  const potentialText = voltage => nlNum(voltage, 7);
  const escape = value => String(value).replace(/[&<>]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[character]);
  const table = (headers, rows) => '<table><thead><tr>' + headers.map(text => '<th scope="col">' + text + '</th>').join('')
    + '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(text => '<td>' + escape(text) + '</td>').join('')).join('') + '</tbody></table>';
  kirchhoffResult.innerHTML = '<h3>Stroomwet · ' + nodeLabel(node.id) + '</h3>'
    + '<p>Potentiaal: ' + potentialText(potential) + ' V ten opzichte van ' + nodeLabel(reference.id) + '. Een positief teken betekent stroom die het knooppunt verlaat.</p>'
    + table(['Aansluiting', 'Uitgaande stroom (mA)'], node.currents.map(row => [row.name, amps(row.amps)]))
    + '<p>Som takstromen: ' + amps(node.residual - node.leakage) + ' mA. Na de rekengeleiding is het restverschil ' + amps(node.residual) + ' mA.</p>'
    + '<h3>Spanningswet · één gevonden lus</h3>'
    + (loop.length ? table(['Stap', 'Onderdeel', 'Spanningsverandering (V)'], loop.map(
      branch => [nodeLabel(branch.from) + ' → ' + nodeLabel(branch.to), branch.name, potentialText(branch.volts)]
    )) + '<p>Som rond de lus: ' + potentialText(loop.reduce((sum, branch) => sum + branch.volts, 0)) + ' V.</p>'
      : '<p>Maak een gesloten lus van geleidende verbindingen om de spanningsveranderingen te vergelijken.</p>');
}

function readKirchhoff() {
  Sol.showNodeLabels = $('#kirchhoff-labels').checked;
  Sol.auditRequested = true;
  kirchhoffResult.textContent = 'Knooppunten worden gemeten…';
  Sol.afterAudit = () => {
    Sol.afterAudit = null;
    const sums = Sol.audit.sums;
    for (const select of [kirchhoffNode, kirchhoffRef]) {
      const previous = select.value;
      select.replaceChildren(...sums.map(node => new Option(nodeLabel(node.id), node.id)));
      select.disabled = sums.length === 0;
      if (previous && sums[Number(previous)]) select.value = previous;
    }
    showKirchhoff();
  };
}

$('#btnKirchhoff').addEventListener('click', () => {
  readKirchhoff();
  kirchhoffDialog.showModal();
});
$('#kirchhoff-read').addEventListener('click', readKirchhoff);
$('#kirchhoff-close').addEventListener('click', () => kirchhoffDialog.close());
kirchhoffNode.addEventListener('change', showKirchhoff);
kirchhoffRef.addEventListener('change', showKirchhoff);

$('#kirchhoff-labels').addEventListener('change', event => { Sol.showNodeLabels = event.target.checked; draw(); });
