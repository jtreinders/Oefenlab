import test from "node:test";import assert from "node:assert/strict";import {compareStorage} from "./energie-vergelijken.mjs";
test("drie opslagvormen onderscheiden massa, volume en rendement",()=>{const x=compareStorage();assert.equal(x.length,3);assert.equal(x[0].efficiencyPercent,80);assert.equal(x[1].specificMJkg,0.75);assert.equal(x[2].volumetricMJL,1.4);});
test("fysisch onmogelijke invoer wordt afgewezen",()=>{assert.throws(()=>compareStorage([{inputMJ:2,returnedMJ:3,massKg:1,volumeL:1}]),RangeError);assert.throws(()=>compareStorage([]),RangeError);});
