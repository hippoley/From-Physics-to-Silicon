'use strict';
const assert=require('node:assert/strict'),{check,read,verify}=require('./check-evidence.cjs');
assert.equal(verify(),4);
const source=read(),wrap=x=>'<script id="evidence" type="application/json">'+JSON.stringify(x)+'</script>';
const altered=structuredClone(source);altered.led.points[0].currentAmps*=1000;assert.throws(()=>check(wrap(altered),source));
const missing=structuredClone(source);missing.rc.runs[0].points.pop();assert.throws(()=>check(wrap(missing),source));
const revision=structuredClone(source);revision.rlc.upstreamRevision='wrong';assert.throws(()=>check(wrap(revision),source));
assert.throws(()=>check(wrap(source)+wrap(source),source));assert.throws(()=>check('',source));
console.log('PASS: embedded evidence integrity and five negative cases');
