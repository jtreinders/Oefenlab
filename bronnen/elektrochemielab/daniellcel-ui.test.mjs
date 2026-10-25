import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const html=readFileSync(new URL("./daniellcel-prototype.html",import.meta.url),"utf8");
test("halfreactie-keuzes links en rechts",()=>{
 for(const id of ["leftReaction","rightReaction","reactionFeedback"])assert.match(html,new RegExp('id="'+id+'"'));
 assert.match(html,/left==="oxidation"&&right==="reduction"/);
});
test("animatiepaden zijn onderscheiden",()=>{
 for(const id of ["electronTrack","chlorideTrack","potassiumTrack","externalWire"])assert.match(html,new RegExp('id="'+id+'"'));
 assert.match(html,/move\("chlorideTrack","chlorideParticles"/);
 assert.match(html,/move\("potassiumTrack","potassiumParticles"/);
});
test("niet laten afspelen zonder complete cel of correcte halfreacties",()=>{
 assert.match(html,/continuousCurrent&&reactions\.correct/);
 assert.match(html,/\$\("play"\)\.disabled=!closed\|\|reducedMotion\.matches/);
});
test("reset en draadweergave",()=>{
 assert.match(html,/\$\("externalWire"\)\.setAttribute\("opacity",wire\?/);
 assert.match(html,/\$\("leftReaction"\)\.value=""/);
 assert.match(html,/\$\("rightReaction"\)\.value=""/);
});
