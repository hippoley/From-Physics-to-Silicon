'use strict';
const fs=require('node:fs'),crypto=require('node:crypto');
function verify(f,m){
 if(f.version!==1||f.units!=='SI'||typeof f.id!=='string'||!Array.isArray(f.observations)||!f.observations.length)throw Error('invalid fixture');
 if(m.experimentId!==f.id||typeof m.solver!=='string'||!m.solver.trim()||!Array.isArray(m.observations))throw Error('invalid measurement envelope');
 const key=o=>JSON.stringify([o.quantity,o.timeSeconds]);
 const map=new Map(),expected=new Set();
 for(const o of m.observations){if(typeof o.quantity!=='string'||!Number.isFinite(o.timeSeconds)||o.timeSeconds<0||!Number.isFinite(o.value)||map.has(key(o)))throw Error('invalid or duplicate measurement');map.set(key(o),o.value)}
 const observations=f.observations.map(o=>{
 if(typeof o.quantity!=='string'||!Number.isFinite(o.timeSeconds)||o.timeSeconds<0||!Number.isFinite(o.expected)||!Number.isFinite(o.absoluteTolerance)||o.absoluteTolerance<0||expected.has(key(o)))throw Error('invalid or duplicate expectation');
 expected.add(key(o));const value=map.get(key(o));const error=value===undefined?null:Math.abs(value-o.expected);
 return {...o,value:value??null,error,status:error===null?'MISSING':error<=o.absoluteTolerance?'PASS':'FAIL'};
 });
 if([...map.keys()].some(k=>!expected.has(k)))throw Error('unexpected measurement');
 return {experimentId:f.id,solver:m.solver,status:observations.some(o=>o.status==='FAIL')?'FAIL':observations.some(o=>o.status==='MISSING')?'UNRESOLVED':'PASS',observations};
}
if(require.main===module){try{const [fixture,measurement]=process.argv.slice(2);const raw=fs.readFileSync(fixture);const report=verify(JSON.parse(raw),JSON.parse(fs.readFileSync(measurement)));report.fixtureSha256=crypto.createHash('sha256').update(raw).digest('hex');console.log(JSON.stringify(report,null,2));process.exitCode=report.status==='PASS'?0:report.status==='FAIL'?1:2}catch(e){console.error(e.message);process.exitCode=2}}
module.exports={verify};
