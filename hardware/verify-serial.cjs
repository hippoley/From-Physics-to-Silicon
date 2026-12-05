'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),v=require('./vectors.json');
function verify(text){
 const lines=text.split(/\r?\n/).map(s=>s.trim()),starts=lines.flatMap((s,i)=>s==='SIGNAL_HUNTER_BEGIN v1'?[i]:[]),ends=lines.flatMap((s,i)=>s==='SIGNAL_HUNTER_END'?[i]:[]);
 if(starts.length!==1||ends.length!==1||ends[0]<=starts[0])throw Error('expected exactly one complete capture');
 const records=lines.slice(starts[0]+1,ends[0]).filter(s=>s.startsWith('RECORD'));
 assert.equal(records.length,v.expected.length);
 records.forEach((s,i)=>{const e=v.expected[i];assert.equal(s,'RECORD '+[e.index,e.sum,+e.armed,+e.event].join(' '),'record '+i)});
 return records.length;
}
if(require.main===module){if(!process.argv[2])throw Error('usage: node hardware/verify-serial.cjs capture.txt');console.log('PASS: '+verify(fs.readFileSync(process.argv[2],'utf8'))+' captured records match fixture (capture provenance not verified)')}
module.exports={verify};
