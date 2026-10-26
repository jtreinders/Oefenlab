import test from "node:test";import assert from "node:assert/strict";
import {HYDROGEN_CHAIN,energyFlow,compareHydrogenRoute} from "./waterstofketen.mjs";
test("waterstofketen sluit de energiebalans",()=>{const x=compareHydrogenRoute();assert.ok(Math.abs(x.hydrogen.outputMJ-28.35)<1e-10);assert.ok(Math.abs(x.direct.outputMJ-80)<1e-10);assert.ok(Math.abs(x.hydrogen.lossMJ+x.hydrogen.outputMJ-100)<1e-10);assert.ok(x.hydrogen.steps.every(t=>Math.abs(t.inputMJ-t.outputMJ-t.lossMJ)<1e-10))});
test("schaalt met input",()=>{assert.ok(Math.abs(compareHydrogenRoute(200).hydrogen.outputMJ-56.7)<1e-10)});
test("grenzen en behoud",()=>{assert.equal(energyFlow(100,[{id:"full",name:"Geen verlies",efficiency:1}]).lossMJ,0);assert.equal(energyFlow(100,[{id:"zero",name:"Volledig verlies",efficiency:0}]).outputMJ,0);assert.throws(()=>energyFlow(0,HYDROGEN_CHAIN.stages),RangeError);assert.throws(()=>energyFlow(100,[{efficiency:1.01}]),RangeError);assert.throws(()=>energyFlow(100,[]),RangeError)});
