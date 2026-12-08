'use strict';
const assert=require('node:assert/strict'),{arbiter}=require('./arbiter.js');
const a=arbiter();
let r=a.tick({valid:[false,true],data:[0,42],ready:false});assert.equal(r.selected,1);
r=a.tick({valid:[true,true],data:[7,42],ready:false});assert.equal(r.selected,1);assert.equal(r.outData,42);
r=a.tick({valid:[true,true],data:[7,42],ready:true});assert.deepEqual(r.inReady,[false,true]);
r=a.tick({valid:[true,true],data:[7,43],ready:true});assert.equal(r.selected,0);
a.reset();let served=[0,0],last=null;
for(let i=0;i<1000;i++){const ready=i%7>2;r=a.tick({valid:[true,true],data:served.map(x=>x%256),ready});if(last&&!last.transfer){assert.equal(r.selected,last.selected);assert.equal(r.outData,last.outData)}if(r.transfer){served[r.selected]++;assert.ok(Math.abs(served[0]-served[1])<=1)}last=r}
assert.ok(served.every(x=>x>0));console.log('PASS: arbiter stalled selection, output stability and round-robin fairness');
