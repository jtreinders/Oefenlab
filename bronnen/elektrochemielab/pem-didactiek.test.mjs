import test from "node:test";
import assert from "node:assert/strict";
import {PEM_PREDICTIONS,PEM_HALF_REACTIONS,checkPrediction,checkPEMAssembly} from "./pem-didactiek.mjs";
test("drie PEM voorspelvragen uniek",()=>{assert.equal(PEM_PREDICTIONS.length,3);assert.equal(new Set(PEM_PREDICTIONS.map(x=>x.id)).size,3)});
test("waterstof stopt en membraanfunctie",()=>{assert.equal(checkPrediction("fuel-stop",0).correct,true);assert.equal(checkPrediction("membrane",1).correct,false);assert.equal(checkPrediction("cathode",0).correct,true)});
test("halfreacties en nettovergelijking",()=>{assert.equal(checkPEMAssembly(PEM_HALF_REACTIONS).correct,true);assert.equal(checkPEMAssembly({...PEM_HALF_REACTIONS,total:"onjuist"}).correct,false)});
test("ongeldige voorspelling",()=>{assert.throws(()=>checkPrediction("ontbreekt",0),RangeError);assert.equal(checkPrediction("fuel-stop",-1).correct,false)});
