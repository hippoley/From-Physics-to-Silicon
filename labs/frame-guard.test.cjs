'use strict';
const assert=require('node:assert/strict'),{frameGuard}=require('./frame-guard.js');
const f=frameGuard(3,2),put=(data,last=false)=>f.tick({valid:true,data,last,ready:true});
assert.equal(put(1).pop,false);assert.equal(put(2).pop,false);assert.equal(put(3,true).pop,false);
const stalled=f.tick();assert.equal(stalled.before.outData,1);assert.equal(stalled.after.outData,1);
for(const n of [1,2,3]){const r=f.tick({ready:true});assert.equal(r.output,n);assert.equal(r.last,n===3)}
put(4);put(5);let r=put(6);assert.equal(r.after.state,'drain');assert.equal(r.after.dropped,1);assert.equal(put(7,true).after.state,'collect');
put(8);f.tick();r=f.tick();assert.equal(r.after.state,'quarantine');assert.equal(r.after.dropped,2);assert.equal(put(9,true).push,false);
assert.equal(f.tick({restart:true}).after.state,'collect');put(10,true);assert.equal(f.tick({ready:true}).output,10);
assert.throws(()=>f.tick({restart:true}));f.reset();put(1);put(2);put(3);f.tick();assert.equal(f.tick().after.state,'quarantine');
console.log('PASS: frame admission, exact limit, overlength drain, gap quarantine, explicit recovery, output stability');
