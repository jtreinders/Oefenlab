import test from "node:test";
import assert from "node:assert/strict";
import {EXAM_CASE,assessExamAnswer} from "./pem-examencasus.mjs";
test("PEM casus heeft vier afzonderlijke stappen",()=>assert.equal(EXAM_CASE.steps.length,4));
test("berekende antwoorden zijn juist",()=>{for(const q of EXAM_CASE.steps)assert.equal(assessExamAnswer(q.key,String(q.expected)).correct,true)});
test("komma en afronding worden geaccepteerd",()=>assert.equal(assessExamAnswer("energy","6,72").correct,true));
test("foutieve en ongeldige getallen worden afgekeurd",()=>{assert.equal(assessExamAnswer("charge","900").correct,false);assert.equal(assessExamAnswer("energy","").correct,false);assert.throws(()=>assessExamAnswer("mist","5"),RangeError)});

test("onbedoelde notaties zoals hex, exponenten en witruimte binnen getallen worden geweigerd",()=>{
 for(const raw of ["0x2580","9.6e3","9 600","9600 C","Infinity"])assert.equal(assessExamAnswer("charge",raw).correct,false,raw);
});
test("alle tussenstappen accepteren tweecijferige afronding en komma",()=>{
 for(const [key,raw] of [["charge","9600"],["electrons","0,099"],["hydrogen","0,10"],["energy","6,7"]])assert.equal(assessExamAnswer(key,raw).correct,true,raw);
});
test("iedere stap controleert marge, eenhedenfouten en ongeldige invoer",()=>{
 for(const item of EXAM_CASE.steps){
  for(const factor of [.991,1.009])assert.equal(assessExamAnswer(item.key,String(item.expected*factor)).correct,true);
  for(const factor of [.989,1.011,1000,1/60])assert.equal(assessExamAnswer(item.key,String(item.expected*factor)).correct,false);
  for(const raw of ["-1","0","NaN","1,2,3","<script>","1e999","1.000,5"])assert.equal(assessExamAnswer(item.key,raw).correct,false);
 }
});
