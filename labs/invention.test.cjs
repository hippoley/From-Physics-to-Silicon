const assert=require('node:assert/strict'),I=require('./invention.js');
assert.deepEqual(I.trace(1),I.trace(1));assert.notDeepEqual(I.trace(1),I.trace(2));
assert.equal(I.trace().length,400);
assert.deepEqual(I.detect([0,1,0,1,0],1,.5,.1).hits,[1,3]);
assert.deepEqual(I.detect([0,1,0,1,0],2,.5,.1).hits,[1]);
assert.deepEqual(I.detect([0,1,2,3],3,10,0).filtered,[0,.5,1,2]);
assert.equal(I.score([90,255]).pass,true);
assert.equal(I.score([101,255]).pass,false);
assert.equal(I.score([90,91,255]).falseHits,1);
assert.equal(I.score([90]).missed,1);
assert.equal(I.score([]).maxDelay,null);
assert.throws(()=>I.detect([NaN],1,.3,0));assert.throws(()=>I.detect([0],0,.3,0));
let solution=null;for(let w=2;w<=40&&!solution;w++)for(let t=25;t<=55&&!solution;t++)for(let h=0;h<=19&&!solution;h+=3){const p=[w,t/100,h/100];if([1,2,3,7].every(s=>I.score(I.detect(I.trace(s),...p).hits).pass))solution=p}
assert.ok(solution,'mission must have a feasible design');console.log('PASS: causal detector, event matching, invalid parameters and feasible four-trace design',solution);

assert.deepEqual(I.detect([0,1,.45,.2,1],1,.5,.1).armedTrace,[1,0,0,1,0]);

const step=I.detect([1,1,1,1],2,.5,.1,'rc').filtered;step.forEach((v,i)=>assert.ok(Math.abs(v-(1-Math.exp(-(i+1)/2)))<1e-12));assert.throws(()=>I.detect([1],2,.5,.1,'unknown'));
