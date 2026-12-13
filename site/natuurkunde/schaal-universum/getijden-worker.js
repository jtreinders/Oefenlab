import { berekenGetijden } from './banen.js';

const result = berekenGetijden();
postMessage(result,result.frames.map(frame=>frame.stars.buffer));
