'use strict';
// One ingress, two destination queues, fixed-size frame slots.
// No same-cycle reuse of a freed slot; output selection is oldest eligible frame.
function pool(capacity=4,mode='shared',reserve=1){
 if(!Number.isInteger(reserve)||reserve<0||reserve>capacity/2)throw Error('reserve');
 if(!Number.isInteger(capacity)||capacity<2||capacity>32||capacity%2!==0||!['shared','partitioned','reserved'].includes(mode))throw Error('configuration');
 let slots=Array(capacity).fill(null),queues=[[],[]],free=Array.from({length:capacity},(_,i)=>i),seq=0;
 function snapshot(){return {capacity,mode,reserve:mode==='reserved'?reserve:mode==='partitioned'?capacity/2:0,slots:slots.map(f=>f?{...f}:null),queues:queues.map(q=>[...q]),free:[...free]}}
 function tick({valid=false,dest=0,data=0,ready=[false,false]}={}){
 if(typeof valid!=='boolean'||![0,1].includes(dest)||!Number.isInteger(data)||data<0||data>255||!Array.isArray(ready)||ready.length!==2||ready.some(v=>typeof v!=='boolean'))throw Error('input');
 const before=snapshot();
 // Preserve the other queue's unused minimum entitlement, not a fixed address range.
 const protectedFree=mode==='reserved'?Math.max(0,reserve-queues[1-dest].length):0;
 const available=free.length>protectedFree?free.find(i=>mode!=='partitioned'||Math.floor(i/(capacity/2))===dest):undefined;
 const candidates=queues.map((q,d)=>q.length&&ready[d]?q[0]:null).filter(i=>i!==null);
 const selected=candidates.sort((a,b)=>slots[a].seq-slots[b].seq)[0]??null;
 const output=selected===null?null:{...slots[selected]},pop=output!==null&&ready[output.dest],push=valid&&available!==undefined;
 if(pop){queues[output.dest].shift();slots[selected]=null;free.push(selected)}
 if(push){free.splice(free.indexOf(available),1);slots[available]={dest,data,seq:seq++};queues[dest].push(available)}
 return {before,after:snapshot(),inReady:available!==undefined,push,pop,output:pop?output:null};
 }
 return {snapshot,tick,reset(){slots.fill(null);queues=[[],[]];free=Array.from({length:capacity},(_,i)=>i);seq=0}};
}
if(typeof module==='object'&&module.exports)module.exports={pool};else globalThis.PoolLab={pool};
