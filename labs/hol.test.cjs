'use strict';
const assert=require('node:assert/strict'),{compareHOL}=require('./hol.js');
const dest=[0,1,1,0],ready=(t,j)=>j===1||t>=4;
const a=compareHOL(dest,ready,'fifo'),b=compareHOL(dest,ready,'voq');
assert.equal(a.slots,8);assert.equal(b.slots,6);
assert.deepEqual(a.delivered.map(f=>f.id),[0,1,2,3]);assert.deepEqual(b.delivered.map(f=>f.id),[1,2,0,3]);
for(const r of [a,b]){assert.equal(r.remaining.length,0);assert.equal(new Set(r.delivered.map(f=>f.id)).size,dest.length);for(const j of [0,1])assert.deepEqual(r.delivered.filter(f=>f.dest===j).map(f=>f.id),dest.map((d,i)=>d===j?i:-1).filter(i=>i>=0))}
const stalled=compareHOL([0,1],(t,j)=>j===1,'voq');assert.equal(stalled.remaining.length,1);assert.equal(stalled.slots,1024);console.log('PASS HOL: equal capacity, per-destination ordering, permanent stall bounded observation');
