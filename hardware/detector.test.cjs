'use strict';
const assert=require('node:assert/strict'),{detector}=require('./detector.cjs'),v=require('./vectors.json');
const d=detector();assert.deepEqual(v.samples.map(x=>d.step(x)),v.expected);
d.reset();assert.deepEqual(v.samples.map(x=>d.step(x)),v.expected);
d.reset();assert.deepEqual([370,370,370,370].map(x=>d.step(x).event),[false,false,false,true]);
assert.throws(()=>d.step(32768));assert.throws(()=>d.step(-32769));assert.throws(()=>d.step(.5));
d.reset();assert.equal(Array.from({length:4},()=>d.step(-32768)).at(-1).sum,-131072);
d.reset();assert.equal(Array.from({length:4},()=>d.step(32767)).at(-1).sum,131068);
console.log('PASS: integer detector vectors, reset, threshold equality and signed extremes');

const probe=detector();probe.step(10);probe.step(20);assert.deepEqual(probe.snapshot().ring,[10,20,0,0]);assert.equal(probe.snapshot().head,2);const copy=probe.snapshot();copy.ring[0]=999;assert.equal(probe.snapshot().ring[0],10);probe.reset();assert.deepEqual(probe.snapshot(),{ring:[0,0,0,0],head:0,sum:0,index:0,armed:true});
