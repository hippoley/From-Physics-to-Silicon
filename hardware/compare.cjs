'use strict';
const {spawnSync}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const fixture=require('./vectors.json'),{detector}=require('./detector.cjs');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'signal-detector-'));
function run(cmd,args,input){const r=spawnSync(cmd,args,{cwd:dir,input,encoding:'utf8',timeout:30000});if(r.error)throw r.error;if(r.status!==0)throw Error(cmd+' '+r.stderr+' '+r.stdout);return r.stdout;}
try{
 let seed=42;const extra=Array.from({length:2048},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)-32768});
 const samples=[...fixture.samples,...extra],d=detector(),records=samples.map(v=>d.step(v));
 assert.deepEqual(records.slice(0,fixture.samples.length),fixture.expected);
 const input=samples.join('\n')+'\n',expected=records.map(r=>[r.index,r.sum,+r.armed,+r.event].join(' '));
 const p=n=>path.join(__dirname,n);
 fs.writeFileSync(path.join(dir,'samples.txt'),input);
 run('cc',['-std=c11','-Wall','-Wextra','-Werror',p('replay.c'),'-o','replay']);
 assert.deepEqual(run('./replay',[],input).trim().split(/\r?\n/),expected);
 run('iverilog',['-g2012','-s','replay','-o','replay.vvp',p('detector.sv'),p('replay.sv')]);
 const rtl=run('vvp',['replay.vvp']).trim().split(/\r?\n/).filter(s=>!/\$finish called/.test(s));
 assert.deepEqual(rtl,expected);
 console.log('PASS: C and RTL match '+samples.length+' records; RTL stalls checked');
}finally{fs.rmSync(dir,{recursive:true,force:true})}
