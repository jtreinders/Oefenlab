import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const html=readFileSync(new URL("./energiebronnen-prototype.html",import.meta.url),"utf8");
test("PEM-animatie heeft aparte elektronen- en protonenbanen",()=>{
 for(const id of ["electronPath","electronParticles","protonPath","protonParticles"])assert.match(html,new RegExp('id="'+id+'"'));
});
test("bediening voor animeren, pauzeren en snelheid",()=>{
 for(const id of ["animateParticles","resetParticles","particleSpeed"])assert.match(html,new RegExp('id="'+id+'"'));
 assert.match(html,/cancelAnimationFrame\(frame\)/);
 assert.match(html,/reducedMotion\.matches/);
});
test("alleen PEM toont specifieke deeltjes",()=>{
 assert.match(html,/const pem=\$\("source"\)\.value==="fuelCell"/);
 assert.match(html,/\$\("particleControls"\)\.hidden=!pem/);
});

test("PEM-visualisatie heeft invoer en waterafvoer zonder andere systemen te claimen",()=>{
 assert.match(html,/id="pemIllustration"/);
 assert.match(html,/H₂O/);
 assert.match(html,/O₂/);
 assert.match(html,/\$\("pemIllustration"\)\.setAttribute\("opacity",pem\?/);
});
