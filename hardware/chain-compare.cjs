'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process'),{pipeline}=require('../labs/pipeline.js');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'chain-')),p=n=>path.join(__dirname,n);
function run(cmd,args){const r=spawnSync(cmd,args,{cwd:dir,encoding:'utf8',timeout:30000});if(r.error)throw r.error;if(r.status!==0)throw Error(r.stderr+r.stdout);return r.stdout}
try{for(const [d,e,m] of [[1,1,1],[2,0,0],[2,1,0]]){
 const f=pipeline([d,d,d],[!!e,!!m,!!e]),inputs=[],expected=[];let sent=0,got=0;
 for(let i=0;got<256;i++){assert.ok(i<4096);const iv=sent<256,od=i%17>=8,b=sent%256,r=f.tick({inValid:iv,outReady:od,data:b});inputs.push([+iv,+od,b].join(' '));expected.push([+r.before[0].inReady,+r.before[2].outValid,r.before[2].outData??0].join(' '));sent+=+r.push;if(r.pop)assert.equal(r.output,got++%256)}
 fs.writeFileSync(path.join(dir,'chain-input.txt'),inputs.join('\n')+'\n');
 run('iverilog',['-g2012','-s','chain_replay','-P','chain_replay.DEPTH='+d,'-P','chain_replay.ELASTIC='+e,'-P','chain_replay.MIDDLE_ELASTIC='+m,'-o','chain.vvp',p('fifo.sv'),p('fifo-chain.sv'),p('chain-replay.sv')]);
 assert.deepEqual(run('vvp',['chain.vvp']).trim().split(/\r?\n/).filter(s=>!s.includes('$finish called')),expected);
 console.log('PASS chain RTL',d,e,m,inputs.length,'cycles');
}}finally{fs.rmSync(dir,{recursive:true,force:true})}
