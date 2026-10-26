import test from "node:test";
import assert from "node:assert/strict";
import {STORAGE_CASE,assessStorageStep} from "./energie-casus.mjs";
test("vijf unieke examenstappen",()=>{assert.equal(STORAGE_CASE.steps.length,5);assert.equal(new Set(STORAGE_CASE.steps.map(x=>x.id)).size,5)});
test("correcte antwoorden en decimale komma",()=>{for(const step of STORAGE_CASE.steps)assert.equal(assessStorageStep(step.id,String(step.expected)).correct,true,step.id);assert.equal(assessStorageStep("input","4,32").correct,true)});
test("ongeldige invoer afgewezen",()=>{for(const value of ["","onzin","-1","1e3","0x10","20"])assert.equal(assessStorageStep("input",value).correct,false,value);assert.throws(()=>assessStorageStep("unknown","3"),RangeError)});
test("rendementen fysisch consistent",()=>{const steps=Object.fromEntries(STORAGE_CASE.steps.map(x=>[x.id,x.expected]));assert.ok(steps.storage>steps.total);assert.ok(Math.abs(steps.useful/steps.input*100-steps.total)<1e-10)});
