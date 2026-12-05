'use strict';
const assert=require('node:assert/strict'),{fifo}=require('./fifo.js');
const f=fifo(2);
assert.equal(f.tick({outReady:true}).emptyRead,true);
f.tick({inValid:true,data:7});f.tick({inValid:true,data:8});
const full=f.tick({inValid:true,data:9,outReady:true});assert.equal(full.blocked,true);assert.equal(full.output,7);assert.equal(full.push,false);
const both=f.tick({inValid:true,data:9,outReady:true});assert.equal(both.output,8);assert.equal(both.push,true);assert.equal(both.after.count,1);
assert.equal(f.tick({outReady:true}).output,9);assert.equal(f.snapshot().count,0);
const empty=f.tick({inValid:true,data:3,outReady:true});assert.equal(empty.pop,false);assert.equal(empty.push,true);
assert.throws(()=>f.tick({inValid:true,data:256}));assert.equal(f.snapshot().count,1);
f.reset();assert.equal(f.snapshot().cycle,0);
let seed=12;for(const depth of [1,2,3,4,8,16]){const x=fifo(depth),q=[];for(let i=0;i<1000;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const inValid=!!(seed&256),outReady=!!(seed&512),data=seed>>>24,canPush=inValid&&q.length<depth,canPop=outReady&&q.length>0,expected=canPop?q.shift():null;if(canPush)q.push(data);const r=x.tick({inValid,outReady,data});assert.equal(r.push,canPush);assert.equal(r.pop,canPop);assert.equal(r.output,expected);assert.equal(r.after.count,q.length);assert.deepEqual(Array.from({length:q.length},(_,j)=>r.after.mem[(r.after.rd+j)%depth]),q)}}
console.log('PASS: FIFO boundaries, wraparound, simultaneous transfer and 6000 queue-oracle cycles');

for(const depth of [1,2,3,4,8,16]){const x=fifo(depth,true),q=[];let next=0,pending=null,seed=71;for(let i=0;i<1000;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;if(pending===null&&(seed&256))pending=next++%256;const outReady=!!(seed&512),pop=outReady&&q.length>0,push=pending!==null&&(q.length<depth||pop),expected=pop?q.shift():null;if(push)q.push(pending);const r=x.tick({inValid:pending!==null,data:pending??0,outReady});assert.equal(r.push,push);assert.equal(r.pop,pop);assert.equal(r.output,expected);assert.equal(r.after.count,q.length);assert.deepEqual(Array.from({length:q.length},(_,j)=>r.after.mem[(r.after.rd+j)%depth]),q);if(push)pending=null;}}
const elasticOne=fifo(1,true);elasticOne.tick({inValid:true,data:7});const replace=elasticOne.tick({inValid:true,data:8,outReady:true});assert.equal(replace.output,7);assert.equal(replace.push,true);assert.equal(replace.after.count,1);assert.equal(elasticOne.tick({outReady:true}).output,8);
console.log('PASS: elastic FIFO 6000 protocol-compliant queue-oracle cycles');
