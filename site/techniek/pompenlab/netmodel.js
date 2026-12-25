import { pumpHeadCurve } from './stromingsmodel.js';

// H in m waterkolom, Q in m³/h. De kleine lineaire term houdt ook Q≈0 oplosbaar.
const linear = .02;

function branch(edge, from, to) {
  const pump = edge.type === 'Pomp';
  const curve = pumpHeadCurve(edge.rpm);
  const drive = from - to + (pump ? curve.shutoff : 0);
  if (edge.closed || ((pump || edge.check) && drive < 0)) return {q:0, slope:0};
  const r = edge.resistance + (pump ? curve.curvature : 0);
  const root = Math.sqrt(linear ** 2 + 4 * r * Math.abs(drive));
  return {q:2 * drive / (linear + root), slope:1 / root};
}

function solveLinear(matrix, values) {
  const n = values.length;
  for (let k = 0; k < n; k++) {
    for (let i = k + 1; i < n; i++) {
      const factor = matrix[i][k] / matrix[k][k];
      for (let j = k + 1; j < n; j++) matrix[i][j] -= factor * matrix[k][j];
      values[i] -= factor * values[k];
    }
  }
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) values[i] -= matrix[i][j] * values[j];
    values[i] /= matrix[i][i];
  }
  return values;
}

export function solveNetwork(nodes, edges) {
  const index = new Map(nodes.map((node, i) => [node.id, i]));
  const links = edges.map(edge => ({edge, a:index.get(edge.from), b:index.get(edge.to)}));
  const head = nodes.map(node => node.type === 'Reservoir' ? node.head : 0);
  const equations = nodes.flatMap((node, i) => node.type === 'Reservoir' ? [] : [i]);
  const row = new Map(equations.map((i, j) => [i, j]));
  function evaluate() {
    const balance = nodes.map(() => 0);
    const flows = links.map(({edge,a,b}) => {
      const flow = branch(edge, head[a], head[b]);
      balance[a] -= flow.q;
      balance[b] += flow.q;
      return flow;
    });
    const error = Math.hypot(...equations.map(i => balance[i]));
    return {balance, flows, error};
  }
  let result = evaluate();
  for (let iteration = 0; iteration < 90 && result.error > 1e-8; iteration++) {
    const matrix = equations.map((_, i) => equations.map((__, j) => i === j ? .000001 : 0));
    links.forEach(({a,b}, k) => {
      const i = row.get(a), j = row.get(b), {slope} = result.flows[k];
      if (i !== undefined) matrix[i][i] += slope;
      if (j !== undefined) matrix[j][j] += slope;
      if (i !== undefined && j !== undefined) {
        matrix[i][j] -= slope;
        matrix[j][i] -= slope;
      }
    });
    const adjustment = solveLinear(matrix, equations.map(i => result.balance[i]));
    const original = equations.map(i => head[i]);
    let improvement = false;
    for (let fraction = 1; fraction >= 2 ** -32; fraction /= 2) {
      equations.forEach((i,j) => {head[i] = original[j] + adjustment[j] * fraction;});
      const trial = evaluate();
      if (trial.error < result.error) {
        result = trial;
        improvement = true;
        break;
      }
    }
    if (!improvement) {
      equations.forEach((i,j) => {head[i] = original[j];});
      break;
    }
  }
  return {...result, head};
}

export const networkExample = {
  nodes:[
    {id:1,type:'Reservoir',head:4,x:62,y:76},
    {id:2,type:'Knooppunt',head:0,x:268.4,y:76},
    {id:3,type:'Knooppunt',head:0,x:371.6,y:76},
    {id:4,type:'Reservoir',head:20,x:578,y:76},
    {id:5,type:'Reservoir',head:0,x:62,y:265},
    {id:6,type:'Reservoir',head:5,x:578,y:265}
  ],
  edges:[
    {id:1,from:1,to:2,type:'Pomp',rpm:1200,resistance:.05},
    {id:2,from:2,to:3,type:'Buis',rpm:0,resistance:.08},
    {id:3,from:4,to:3,type:'Pomp',rpm:1050,resistance:.05},
    {id:4,from:5,to:2,type:'Buis',rpm:0,resistance:.12},
    {id:5,from:3,to:6,type:'Buis',rpm:0,resistance:.08}
  ]
};
