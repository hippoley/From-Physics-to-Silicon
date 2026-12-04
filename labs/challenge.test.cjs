const assert=require('node:assert/strict'),C=require('./challenge.js'),W=require('./wire.js');
const initial={voltage:5,res:330,wires:[['P','N']]},s=C.create(initial,W.solve);
assert.equal(s.expected,'short');initial.wires.length=0;assert.equal(s.initial.wires.length,1);
assert.equal(C.evaluate(s,{state:'pass',i:.01}),'DIAGNOSIS');assert.equal(C.diagnose(s,'reverse').accepted,false);assert.equal(s.diagnosed,false);
const d=C.diagnose(s,'short').session;assert.equal(d.diagnosed,true);assert.equal(C.evaluate(d,{state:'pass',i:.01}),'REPAIRED');assert.equal(C.evaluate(d,{state:'short',i:null}),'REPAIR');assert.equal(C.evaluate(d,{state:'pass',i:0}),'REPAIR');assert.equal(C.evaluate(d,{state:'pass',i:NaN}),'REPAIR');assert.equal(C.evaluate(d,{state:'pass',i:.021}),'REPAIR');assert.throws(()=>C.create({voltage:5,res:330,wires:[]},W.solve));assert.equal(C.evaluate(null,{}),'FREE');console.log('PASS: 13 challenge lifecycle checks');
