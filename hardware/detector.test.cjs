'use strict';
const assert=require('node:assert/strict'),{detector}=require('./detector.cjs'),v=require('./vectors.json');
const d=detector();assert.deepEqual(v.samples.map(x=>d.step(x)),v.expected);
d.reset();assert.deepEqual(v.samples.map(x=>d.step(x)),v.expected);
d.reset();assert.deepEqual([370,370,370,370].map(x=>d.step(x).event),[false,false,false,true]);
assert.throws(()=>d.step(32768));assert.throws(()=>d.step(-32769));assert.throws(()=>d.step(.5));
d.reset();assert.equal(Array.from({length:4},()=>d.step(-32768)).at(-1).sum,-131072);
d.reset();assert.equal(Array.from({length:4},()=>d.step(32767)).at(-1).sum,131068);
console.log('PASS: integer detector vectors, reset, threshold equality and signed extremes');
