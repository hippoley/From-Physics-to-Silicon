'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{arbiter}=require('../labs/arbiter.js');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'frame-')),p=n=>path.join(__dirname,n);
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:30000});if(r.error)throw r.error;if(r.status!==0)throw Error(r.stderr+r.stdout);return r.stdout}
try{const a=arbiter(true),inputs=[],expected=[],pending=[false,false],pos=[0,0],frames=[0,0];let seed=42,owner=null,received=0;
for(let i=0;i<5000;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;for(let j=0;j<2;j++)if(frames[j]<100&&(seed&(256<<j)))pending[j]=true;
const valid=[...pending],data=pos.map((x,j)=>128*j+x),last=pos.map((x,j)=>x===(frames[j]%5)),ready=!!(seed&1024)||i>=4500,r=a.tick({valid,data,last,ready});
inputs.push([...valid.map(Number),...data,...last.map(Number),+ready].join(' '));expected.push([+r.inReady[0]+2*+r.inReady[1],+r.outValid,r.outData??0,r.outValid?r.selected:0,+r.outLast].join(' '));
if(r.transfer){const j=r.selected;if(owner!==null)assert.equal(j,owner,'frame interleaving');owner=r.outLast?null:j;received++;pending[j]=false;if(r.outLast){frames[j]++;pos[j]=0}else pos[j]++}
}
assert.deepEqual(frames,[100,100]);assert.equal(received,600);assert.equal(owner,null);
fs.writeFileSync(path.join(dir,'frame-input.txt'),inputs.join('\n')+'\n');run('iverilog',['-g2012','-s','frame_replay','-o','a.vvp',p('arbiter2.sv'),p('frame-replay.sv')]);assert.deepEqual(run('vvp',['a.vvp']).trim().split(/\r?\n/).filter(s=>!s.includes('$finish called')),expected);console.log('PASS frame RTL: 5000 cycles, 200 complete frames, 600 bytes');
}finally{fs.rmSync(dir,{recursive:true,force:true})}
