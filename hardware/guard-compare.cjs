'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{frameGuard}=require('../labs/frame-guard.js');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'guard-')),p=n=>path.join(__dirname,n);
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:30000});if(r.error)throw r.error;if(r.status!==0)throw Error(r.stderr+r.stdout);return r.stdout}
try{for(const [max,gap] of [[1,1],[3,2],[4,3],[16,8]]){
 const f=frameGuard(max,gap),inputs=[],expected=[],states=new Set();let seed=42;
 function tick(x={},reset=false){const {valid=false,data=0,last=false,ready=false,restart=false}=x,b=f.snapshot();if(reset)f.reset();else f.tick(x);const a=f.snapshot();states.add(a.state);
 inputs.push([+valid,data,+last,+ready,+restart,+reset].join(' '));
 expected.push([+b.inReady,+b.outValid,b.outData??0,+b.outLast,['collect','emit','drain','quarantine'].indexOf(a.state),a.bytes.length,a.idle,a.dropped,{length:1,gap:2}[a.reason]??0].join(' '));}
 // Directed maximum-length frame, stalled output, overlength and explicit recovery.
 for(let i=0;i<max;i++)tick({valid:true,data:i,last:i===max-1});
 for(let i=0;i<gap+1;i++)tick();
 for(let i=0;i<max;i++)tick({ready:true});
 for(let i=0;i<max;i++)tick({valid:true,data:i});
 for(let i=0;i<gap;i++)tick();
 tick({restart:true});tick({valid:true,data:99,last:true});tick({ready:true});tick({},true);
 for(let i=0;i<2000;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const b=f.snapshot();tick({valid:!!(seed&256),data:seed>>>24,last:!!(seed&512),ready:!!(seed&1024),restart:b.state==='quarantine'&&!!(seed&2048)},i%257===0);}
 assert.equal(states.size,4);
 fs.writeFileSync(path.join(dir,'guard-input.txt'),inputs.join('\n')+'\n');
 run('iverilog',['-g2012','-s','guard_replay','-P','guard_replay.MAX_BYTES='+max,'-P','guard_replay.GAP_LIMIT='+gap,'-o','g.vvp',p('frame-guard.sv'),p('guard-replay.sv')]);
 assert.deepEqual(run('vvp',['g.vvp']).trim().split(/\r?\n/).filter(s=>!s.includes('$finish called')),expected);
 console.log('PASS frame guard RTL',max,gap,inputs.length,'cycles');
}}finally{fs.rmSync(dir,{recursive:true,force:true})}
