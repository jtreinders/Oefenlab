import {startLab} from '../fietstechnieklab/werkbank.js';
import {modules} from './proeven.js';
import {scenes} from './beelden.js';
import {oefenvragen} from './oefenvragen.js';

startLab({id:'spoorwegtechnieklab', modules, scenes, oefenvragen});
