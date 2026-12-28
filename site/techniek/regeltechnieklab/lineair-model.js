const dt = .02;
const add = (a,b,factor) => a.map((v,i)=>v+factor*b[i]);

// Vier hellingen per tijdstap, met dezelfde invoer gedurende de hele stap.
function integrate(matrix, input, length) {
  const derivative = ([a,b]) => matrix.map(([m,n],i) => m*a+n*b+input[i]);
  let state = [0,0];
  return Array.from({length}, (_,i) => {
    const row = {x:i*dt, a:state[0], b:state[1]};
    const k1 = derivative(state);
    const k2 = derivative(add(state,k1,dt/2));
    const k3 = derivative(add(state,k2,dt/2));
    const k4 = derivative(add(state,k3,dt));
    state = state.map((v,j) => v+dt*(k1[j]+2*k2[j]+2*k3[j]+k4[j])/6);
    return row;
  });
}

export function cascade({gain = 2, t1 = 1, t2 = 2, feedback = 1} = {}) {
  const matrix = [[-1/t1,-gain*feedback/t1],[1/t2,-1/t2]];
  const rows = integrate(matrix, [gain/t1,0], 801)
    .map(row => ({...row, error:1-feedback*row.b}));
  return {rows, coefficients:[t1*t2,t1+t2,1+gain*feedback], final:gain/(1+gain*feedback)};
}

export function stateSpace({mass = 1, damping = .7, spring = 2, force = 1} = {}) {
  const matrix = [[0,1],[-spring/mass,-damping/mass]];
  const input = [0,1/mass];
  const rows = integrate(matrix, input.map(v=>v*force), 801)
    .map(row => ({...row, y:row.a, springForce:-spring*row.a, damperForce:-damping*row.b}));
  return {rows,matrix,input};
}
