'use strict';
// Abstract frame scheduling benchmark, equal total capacity, one input, two outputs.
// Atomic frame slots, not the byte-clock switch RTL. Admit all frames at t=0.
function compareHOL(destinations,ready,mode){
 if(!Array.isArray(destinations)||destinations.some(d=>d!==0&&d!==1)||!['fifo','voq'].includes(mode)||typeof ready!=='function')throw Error('configuration');
 const q=destinations.map((dest,id)=>({dest,id})),out=[],trace=[];
 for(let t=0;q.length&&t<1024;t++){
 const r=[!!ready(t,0),!!ready(t,1)];
 // One input can send at most one complete frame per slot. VOQ selects oldest eligible frame.
 const i=mode==='fifo'?(r[q[0].dest]?0:-1):q.findIndex(f=>r[f.dest]);
 if(i>=0){const f=q.splice(i,1)[0];out.push({...f,t});trace.push({t,id:f.id})}else trace.push({t,id:null});
 }
 return {mode,capacity:destinations.length,delivered:out,remaining:q,slots:trace.length,trace};
}
if(typeof module==='object'&&module.exports)module.exports={compareHOL};else globalThis.HOLLab={compareHOL};
