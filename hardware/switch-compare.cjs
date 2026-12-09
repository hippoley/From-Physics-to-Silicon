'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{switch2}=require('../labs/switch2.js');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'switch-')),p=n=>path.join(__dirname,n);
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:30000});if(r.error)throw r.error;if(r.status!==0)throw Error(r.stderr+r.stdout);return r.stdout}
const mask=a=>Number(a[0])+2*Number(a[1]),state=s=>['collect','emit','drain','quarantine'].indexOf(s);
try{
 const f=switch2(4,3),inputs=[],expected=[];let seed=123;
 for(let i=0;i<4000;i++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;const b=f.snapshot(),x=[0,1].map(j=>({valid:!!(seed&(256<<j)),last:!!(seed&(1024<<j)),data:(seed>>>(j*8+16))&255,restart:b[j].state==='quarantine'&&!!(seed&(4096<<j))})),ready=[!!(seed&16384),!!(seed&32768)],r=f.tick(x,ready),o=r.outputs;
 inputs.push([mask(x.map(t=>t.valid)),mask(x.map(t=>t.last)),mask(x.map(t=>t.restart)),mask(ready),x[0].data,x[1].data].join(' '));
 expected.push([mask(b.map(t=>t.inReady)),mask(o.map(t=>t.outValid)),mask(o.map(t=>t.outLast)),o[0].outData??0,o[1].outData??0,mask(o.map(t=>t.outValid&&t.selected===1)),mask(r.after.map(t=>t.dest)),state(r.after[0].state)+4*state(r.after[1].state),r.after[0].dropped,r.after[1].dropped].join(' '));
 }
 fs.writeFileSync(path.join(dir,'switch-input.txt'),inputs.join('\n')+'\n');
 run('iverilog',['-g2012','-s','switch_replay','-o','s.vvp',p('frame-guard.sv'),p('arbiter2.sv'),p('switch2.sv'),p('switch-replay.sv')]);
 assert.deepEqual(run('vvp',['s.vvp']).trim().split(/\r?\n/).filter(s=>!s.includes('$finish called')),expected);
 console.log('PASS switch RTL: 4000 cycles (fault-injection stimuli; not protocol-compliant traffic)');
}finally{fs.rmSync(dir,{recursive:true,force:true})}
