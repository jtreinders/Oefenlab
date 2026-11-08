import {gardenAssets} from './visual-assets.mjs';
import {gardenNewAssets} from './garden-production-assets.mjs';
export const assets=Object.freeze({...gardenAssets,...gardenNewAssets});
