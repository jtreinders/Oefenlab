import {solveVisible} from '../bouwronde4m/orakel.mjs';

export const answer=q=>solveVisible({prompt:q.prompt,fields:q.data.labels,visual:q.data.visual}).join(';');
