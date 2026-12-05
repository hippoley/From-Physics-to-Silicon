'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{fifo}=require('../labs/fifo.js');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'fifo-rtl-'));const p=n=>path.join(__dirname,n);
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:30000});if(r.error)throw r.error;if(r.status!==0)throw Error(cmd+' '+r.stderr+' '+r.stdout);return r.stdout}
try{
 for(const elastic of [false,true]){
 let seed=42;
 for(const depth of [1,2,3,4,8,16]){
 const f=fifo(depth,elastic),inputs=[],expected=[];
 for(let i=0;i<1000;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const inValid=!!(seed&256),outReady=!!(seed&512),data=seed>>>24,r=f.tick({inValid,outReady,data});inputs.push([+inValid,+outReady,data].join(' '));expected.push([+r.before.inReady,+r.before.outValid,r.before.outData??0,r.before.count,r.after.count].join(' '))}
 fs.writeFileSync(path.join(dir,'fifo-input.txt'),inputs.join('\n')+'\n');
 run('iverilog',['-g2012','-s','fifo_replay','-P','fifo_replay.DEPTH='+depth,'-P','fifo_replay.ELASTIC='+Number(elastic),'-o','fifo.vvp',p('fifo.sv'),p('fifo-replay.sv')]);
 assert.deepEqual(run('vvp',['fifo.vvp']).trim().split(/\r?\n/).filter(s=>!s.includes('$finish called')),expected,'depth '+depth);
 console.log('PASS FIFO RTL elastic='+Number(elastic)+' depth '+depth+' · 1000 cycles');
 }
}
}finally{fs.rmSync(dir,{recursive:true,force:true})}
