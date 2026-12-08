'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{arbiter}=require('../labs/arbiter.js');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'arbiter-')),p=n=>path.join(__dirname,n);
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:30000});if(r.error)throw r.error;if(r.status!==0)throw Error(r.stderr+r.stdout);return r.stdout}
try{const a=arbiter(),inputs=[],expected=[],pending=[null,null],seq=[0,0];let seed=42;
for(let i=0;i<3000;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;for(let j=0;j<2;j++)if(pending[j]===null&&(seed&(256<<j)))pending[j]=(seq[j]++%128)+128*j;const valid=pending.map(x=>x!==null),data=pending.map(x=>x??0),ready=!!(seed&1024),r=a.tick({valid,data,ready});inputs.push([...valid.map(Number),...data,+ready].join(' '));expected.push([+r.inReady[0]+2*+r.inReady[1],+r.outValid,r.outData??0,r.outValid?r.selected:0].join(' '));if(r.transfer)pending[r.selected]=null;}
fs.writeFileSync(path.join(dir,'arbiter-input.txt'),inputs.join('\n')+'\n');run('iverilog',['-g2012','-s','arbiter_replay','-o','a.vvp',p('arbiter2.sv'),p('arbiter-replay.sv')]);assert.deepEqual(run('vvp',['a.vvp']).trim().split(/\r?\n/).filter(s=>!s.includes('$finish called')),expected);console.log('PASS arbiter RTL: 3000 protocol-compliant cycles');
}finally{fs.rmSync(dir,{recursive:true,force:true})}
