'use strict';
const guardFactory=typeof module==='object'&&module.exports?require('./frame-guard.js').frameGuard:globalThis.FrameGuardLab.frameGuard;
const arbFactory=typeof module==='object'&&module.exports?require('./arbiter.js').arbiter:globalThis.ArbiterLab.arbiter;
// First accepted byte in COLLECT is a one-bit destination header (bit 0).
// Header is forwarded unchanged. Routing remains latched until the next frame.
function switch2(max=4,gap=3){
 const guards=[guardFactory(max,gap),guardFactory(max,gap)],arbs=[arbFactory(true),arbFactory(true)];
 let dest=[0,0];
 function snapshot(){return guards.map((g,i)=>({...g.snapshot(),dest:dest[i]}))}
 return {snapshot,reset(){guards.forEach(g=>g.reset());arbs.forEach(a=>a.reset());dest=[0,0]},tick(inputs=[{},{}],ready=[false,false]){
 if(!Array.isArray(inputs)||inputs.length!==2||!Array.isArray(ready)||ready.length!==2||ready.some(v=>typeof v!=='boolean'))throw Error('ports');
 const x=inputs.map(v=>({valid:false,data:0,last:false,restart:false,...v}));
 const before=snapshot();
 for(let i=0;i<2;i++){const t=x[i];if([t.valid,t.last,t.restart].some(v=>typeof v!=='boolean')||(t.valid&&(!Number.isInteger(t.data)||t.data<0||t.data>255))||(t.restart&&before[i].state!=='quarantine'))throw Error('input')}
 const outputs=arbs.map((arb,j)=>arb.tick({valid:before.map(b=>b.outValid&&b.dest===j),data:before.map(b=>b.outData??0),last:before.map(b=>b.outLast),ready:ready[j]}));
 const ingress=guards.map((g,i)=>{const b=before[i],t=x[i];if(b.state==='collect'&&b.bytes.length===0&&t.valid)dest[i]=t.data&1;return g.tick({...t,ready:outputs.some(o=>o.inReady[i])})});
 return {before,after:snapshot(),ingress,outputs};
 }};
}
if(typeof module==='object'&&module.exports)module.exports={switch2};else globalThis.SwitchLab={switch2};
