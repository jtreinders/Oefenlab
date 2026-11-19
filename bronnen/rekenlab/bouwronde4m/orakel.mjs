// Los uitsluitend de zichtbare vraag op; geen generatorgegevens of antwoordspecificatie.
export function solveVisible({prompt, visual, fields}) {
  const text = prompt.replaceAll('−', '-');
  const numbers = (text.match(/-?\d+/g) ?? []).map(Number);
  const [a, b, c] = numbers;
  if (['Aantal rijen','Eerste factor'].includes(fields[0])) {
    let rows, columns;
    if (visual?.kind === 'array') {
      const cells = visual.cells.filter(row => row.some(Boolean));
      rows = cells.length;
      columns = cells[0].filter(Boolean).length;
      if (text.includes('kwartslag')) [rows, columns] = [columns, rows];
    } else if (text.includes('eerste factor')) {
      [rows, columns] = text.includes('per rij') ? [b, a] : [a, b];
    } else if (text.includes('kwartslag')) {
      [rows, columns] = [b, a];
    } else if (text.includes('liggen links')) {
      [rows, columns] = [a, b + c];
    } else if (text.includes('oude rechthoek')) {
      [rows, columns] = [b + 1, a / b];
    } else {
      [rows, columns] = [b, a / b];
    }
    return [rows, columns, rows * columns, ...(fields.length === 4 ? [rows] : [])];
  }
  if (fields[0].startsWith('Betekenis')) {
    const sharing = text.includes('Verdeel ');
    const adjusted = text.includes('apart') || text.includes('Na het toevoegen');
    const total = text.includes('Na het toevoegen') ? b - a : adjusted ? a - b : a;
    const divisor = adjusted ? c : b;
    const result = total / divisor;
    const role=(fields[0].includes('1 = aantal groepjes') === sharing) ? 2 : 1;
    return [role,result,...(fields[2]?.includes('na toevoegen')?[(total+c)/divisor]:fields.length===3?[3-role]:[])];
  }
  if (visual?.kind === 'line') {
    const [tick, value] = Object.entries(visual.labels)[0];
    return [value + visual.marker - Number(tick)];
  }
  if (fields[0] === 'Getal 1') return numbers.sort((x,y) => x-y);
  if (fields[0] === 'Tegengestelde getal') return [-a, Math.abs(a)];
  if (fields[0] === 'Kleinste waarde') return [Math.min(a,b),Math.abs(Math.min(a,b)),...(fields.length === 3 ? [Math.abs(a-b)] : [])];
  if (text.includes('temperatuur stijgt')) return [a+b];
  if (fields[0] === 'Uitkomst van som A') {
    const expressions = text.match(/Som [AB] is ([^.]+)\./g);
    return expressions.map(expression=>solveVisible({prompt:expression,fields:['Uitkomst']})[0]);
  }
  const operator = /(?:\d|\)) ([+×÷-]) /.exec(text)?.[1];
  if (text.includes('□')) {
    if (operator === '+') return [b-a];
    if (operator === '-') return [a-b];
    if (operator === '×') return [b/a];
    if (operator === '÷') return [a/b];
  } else {
    if (operator === '+') return [a+b];
    if (operator === '-') return [a-b];
    if (operator === '×') return [a*b];
    if (operator === '÷') return [a/b];
  }
  throw new Error('Onbekende zichtbare opgave: '+prompt);
}
