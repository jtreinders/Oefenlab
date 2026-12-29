import {test} from 'node:test';
import assert from 'node:assert/strict';
import {imu, plan, telegram} from '../../site/techniek/mechatronica/embedded-model.js';
import {sequentie} from '../../site/techniek/plclab/sequentie-model.js';
import {cascade, stateSpace} from '../../site/techniek/regeltechnieklab/lineair-model.js';
import {forward, inversePose, limits, trajectory} from '../../site/techniek/roboticalab/model.js';
import {homing} from '../../site/techniek/roboticalab/homing-model.js';
import {werkstuk} from '../../site/techniek/roboticalab/visie-model.js';
import {magneticAngle, position, trigger, uartLevels, wave} from '../../site/techniek/industriele-meettechniek/model.js';
import {circuit} from '../../site/techniek/storingsdiagnoselab/elektronica-model.js';

const close = (actual, expected, tolerance=1e-6) => assert.ok(
  Math.abs(actual-expected)<=tolerance, `verwacht ${expected}, kwam ${actual}`);

test('UART 8N1: 0x53 laagste bit eerst; scope gebruikt dezelfde punten',()=>{
  const levels=uartLevels(0x53);
  assert.deepEqual(levels,[1,0,1,1,0,0,1,0,1,0,1,1]);
  levels.forEach((value,i)=>assert.equal(wave('uart',(i+.5)/levels.length,levels),value));
  close(trigger({shape:'uart',uartByte:0x53,falling:true,triggerLevel:1.6,amplitude:3.3}),1/12);
  assert.equal(trigger({shape:'uart',falling:true,triggerLevel:-1,amplitude:3.3}),null);
});

test('SPI modus 0: CS laag op alle stijgende flanken en beide bytes MSB eerst',()=>{
  const {frames}=telegram('SPI',0x53);
  const read=frames.filter(f=>f.lines[1]===1);
  assert.equal(read.length,8);
  assert.equal(frames[0].lines[3],null);
  assert.equal(frames.at(-1).lines[3],null);
  assert.ok(read.every(f=>f.lines[0]===0));
  assert.equal(parseInt(read.map(f=>f.lines[2]).join(''),2),0x53);
  assert.equal(parseInt(read.map(f=>f.lines[3]).join(''),2),0x5A);
});

test('I²C: START/STOP, adres + schrijfbits + negende klokpuls',()=>{
  const {frames}=telegram('I²C',0x53,{address:0x48});
  const bits=frames.filter((f,i)=>i>0&&f.lines[0]===1&&frames[i-1].lines[0]===0);
  assert.deepEqual(bits.slice(0,9).map(f=>f.lines[1]),[1,0,0,1,0,0,0,0,0]);
  assert.equal(parseInt(bits.slice(9,17).map(f=>f.lines[1]).join(''),2),0x53);
  assert.ok(bits[17].label.startsWith('ACK'));
  const startsAndStops=frames.filter((f,i)=>i>0&&f.lines[0]===1&&frames[i-1].lines[0]===1&&f.lines[1]!==frames[i-1].lines[1]);
  assert.equal(startsAndStops.length,2);
  assert.ok(startsAndStops[0].label.startsWith('START'));
  assert.ok(startsAndStops[1].label.startsWith('STOP'));
  assert.ok(!telegram('I²C',0x53,{ack:false}).frames.some(f=>f.label.includes('Databit')));
});

test('CAN: dominante nul wint, beide ID-volgordes en stuffing',()=>{
  for (const [address,rival,winner] of [[0x123,0x135,'A'],[7,1,'B']]) {
    const {frames,result}=telegram('CAN',0,{address,rival});
    assert.match(result,new RegExp('Knoop '+winner));
    assert.equal(frames.filter(f=>f.label.includes('haakt af')).length,1);
    const ack=frames.find(f=>f.label.startsWith('ACK ·'));
    assert.deepEqual(ack.lines,[1,1,0]);
    frames.filter(f=>f!==ack).forEach(f=>assert.equal(f.lines[0]&f.lines[1],f.lines[2]));
  }
  const equal=telegram('CAN',0,{address:0,rival:0});
  assert.match(equal.result,/Beide/);
  const sof=equal.frames.findIndex(f=>f.label==='Start of frame');
  const end=equal.frames.findIndex(f=>f.label==='CRC-delimiter');
  const destuffed=equal.frames.slice(sof,end).filter(f=>!f.label.startsWith('Stuffbit')).map(f=>f.lines[2]);
  const polynomial=0xC599;
  let remainder=BigInt('0b'+destuffed.join(''));
  for(let place=destuffed.length-1;place>=15;place--) {
    const shift=BigInt(place-15);
    if(remainder & (1n<<BigInt(place))) remainder^=BigInt(polynomial)<<shift;
  }
  assert.equal(remainder,0n);
  assert.ok(equal.frames.filter(f=>f.label.includes('Stuffbit')).length>=2);
});

test('Planner: preëmptie, hervatten en gemiste deadline',()=>{
  const normal=plan();
  assert.equal(normal[2].running,'Loggen');
  assert.equal(normal[3].running,'Interrupt');
  assert.equal(normal[4].running,'Interrupt');
  assert.equal(normal[5].running,'Loggen');
  assert.equal(normal[6].running,'Regelen');
  assert.deepEqual(plan({fastCost:8})[6].missed,['Regelen']);
});

test('Kalman: eerste update met handberekening en grotere R vermindert gewicht',()=>{
  const samples=imu();
  const first=samples[1];
  close(first.gain,4.5/20.5);
  close(first.estimate,1.9+(4.5/20.5)*(first.acceleration-1.9));
  close(first.variance,4.5*(1-4.5/20.5));
  close(samples.at(-1).truth,0);
  close(samples.at(-1).gyro,30);
  assert.ok(imu({trust:64})[1].gain<first.gain);
});

test('PLC: drie scanfasen, flankenteller, TON en start na afzonderlijke reset',()=>{
  const normal=sequentie();
  assert.deepEqual(normal.slice(9,12).map(f=>[f.phase,f.drive]),[[0,false],[1,false],[1,true]]);
  assert.equal(normal.at(-1).pulses,3);
  assert.equal(normal.at(-1).phase,3);
  const guarded=sequentie({fault:'hek'});
  assert.equal(guarded[9*3+2].drive,false);
  assert.equal(guarded[22*3+2].drive,false);
  assert.equal(guarded[24*3+2].released,true);
  assert.equal(guarded[24*3+2].drive,false);
  assert.equal(guarded[28*3+2].drive,true);
  assert.equal(sequentie({fault:'encoder'}).at(-1).pulses,0);
  assert.equal(sequentie({order:'before'})[11].phase,2);
  assert.equal(sequentie({order:'before'})[11].drive,false);
  assert.ok(sequentie({order:'skip'}).every(row=>row.phase!==2&&row.timer===0));
});

test('Overdracht: gelijke open-lustijdconstanten en gesloten stationaire versterking',()=>{
  const open=cascade({gain:1,t1:1,t2:1,feedback:0});
  close(open.rows[50].b,1-2/Math.E,1e-8);
  const closed=cascade();
  assert.deepEqual(closed.coefficients,[2,3,3]);
  close(closed.rows.at(-1).b,2/3,1e-4);
});

test('Toestandsruimte: ongedempte massa-veerstap en nul-input',()=>{
  const m=stateSpace({mass:1,spring:1,damping:0,force:1});
  assert.deepEqual(m.matrix,[[0,1],[-1,-0]]);
  close(m.rows[50].a,1-Math.cos(1),5e-9);
  close(m.rows[50].b,Math.sin(1),2e-9);
  assert.ok(stateSpace({force:0}).rows.every(r=>r.a===0&&r.b===0));
});

test('Pose-IK: voorwaartse rondgangen, polssingulier, onbereikbaar',()=>{
  for (const q of [[25,40,-61,34,41,-21],[10,56,-61,-55,-72,40],[20,12,-32,45,0,27]]) {
    const {tcp,rotation}=forward(q);
    const result=inversePose(tcp,rotation);
    assert.ok(result.solutions.length);
    for(const entry of result.solutions) {
      const expected=forward(entry.q);
      expected.tcp.forEach((v,i)=>close(v,tcp[i]));
      expected.rotation.flat().forEach((v,i)=>close(v,rotation.flat()[i]));
      assert.ok(entry.q.every((v,i)=>v>=limits[i][0]-1e-8&&v<=limits[i][1]+1e-8));
    }
    if (!q[4]) assert.ok(result.singular);
  }
  assert.equal(inversePose([2,0,1],forward([0,0,0,0,0,0]).rotation).solutions.length,0);
});

test('Robotcel: eerste contact valt tussen twee vaste grafiekmonsters',()=>{
  const plan=trajectory([[.88,-.39,.46],[.88,.36,.46]],{cell:true,seconds:1});
  assert.equal(plan.collisionAt.hit,'Opslagbak');
  assert.ok(plan.collisionAt.x>.31 && plan.collisionAt.x<.32);
  assert.ok(plan.frames.includes(plan.collisionAt));
});

test('Homing: nok eerst, index op 48°, ontbrekende index en verloren flanken',()=>{
  const normal=homing();
  const zero=normal.find(p=>p.phase==='Gereed');
  assert.equal(zero.angle,48);
  assert.equal(zero.position,0);
  assert.ok(normal.findIndex(p=>p.cam)<normal.indexOf(zero));
  assert.ok(normal.some(p=>p.index&&p.phase==='Zoek nok'));
  assert.equal(homing({fault:'index'}).at(-1).phase,'Index ontbreekt');
  assert.equal(homing({fault:'index'}).at(-1).position,null);
  assert.equal(homing({fault:'flank'}).at(-1).position,21);
});

test('Visie: onafhankelijke pixelomrekening en afwijzing',()=>{
  const sample=werkstuk();
  assert.deepEqual(sample.center,[15,10]);
  close(sample.point[0],.7875);
  close(sample.point[1],-.0125);
  assert.equal(werkstuk({threshold:250}).point,null);
  assert.equal(werkstuk({threshold:45}).point,null);
  assert.equal(werkstuk({position:1}).point,null);
  assert.equal(werkstuk({position:17,occlusion:true}).point,null);
});

test('Meetprincipes: twee Hall-componenten en materiaalafhankelijke detectie',()=>{
  for(const angle of [0,90,180,270,360,-90]) {
    const e=magneticAngle(angle,50,1,16);
    close(e.value,(angle+360)%360);
    close(Math.hypot(e.bx,e.by),50/1.125);
  }
  assert.equal(magneticAngle(35,0,6,16).value,null);
  const probe=(name,targetMaterial)=>position(name,{position:10},{targetMaterial,threshold:40}).raw[0];
  assert.equal(probe('inductive','metaal'),1);
  assert.equal(probe('inductive','kunststof'),0);
  assert.equal(probe('reflective','kunststof'),1);
  assert.equal(probe('reflective','magneet'),0);
});

test('Componentdiagnose: RC-tijdconstante en onafhankelijke foutkenmerken',()=>{
  const normal=circuit();
  close(normal[50].voltage,4.3*(1-Math.exp(-1)),1e-10);
  close(circuit('diode-open')[64].voltage,0);
  close(circuit('diode-kort')[64].forward,0);
  assert.ok(circuit('transistor-kort')[64].outgoing>0);
  assert.equal(circuit('transistor-open')[145].outgoing,0);
  assert.ok(circuit('condensator-klein')[25].voltage>normal[25].voltage);
  assert.ok(circuit('condensator-lek')[124].voltage<normal[124].voltage);
});
