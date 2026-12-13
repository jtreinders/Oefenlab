import { berekenGetijden } from './banen.mjs';

const result = berekenGetijden();
postMessage(result,result.frames.map(frame=>frame.stars.buffer));
