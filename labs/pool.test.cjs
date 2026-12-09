'use strict';
const assert=require('node:assert/strict'),{pool}=require('./pool.js');
for(const mode of ['shared','partitioned']){
 const p=pool(4,mode);let accepted=0;
 for(let i=0;i<4;i++)accepted+=+p.tick({valid:true,dest:0,data:i}).push;
 assert.equal(accepted,mode==='shared'?4:2);
 const s=p.snapshot();assert.equal(s.free.length,4-accepted);
 for(let i=0;i<accepted;i++)assert.equal(p.tick({ready:[true,false]}).output.data,i);
 assert.equal(p.snapshot().free.length,4);
}
for(const mode of ['shared','partitioned'])for(const capacity of [2,4,8,16]){
 const p=pool(capacity,mode),q=[[],[]];let seed=43,pending=null,seq=0,admitted=0;
 for(let t=0;t<2000;t++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 if(!pending&&(seed&256))pending={dest:(seed>>>9)&1,data:seq++%256};
 const ready=[!!(seed&1024),!!(seed&2048)],x=p.tick({valid:!!pending,...(pending??{}),ready});
 const eligible=q.map((v,d)=>ready[d]?v[0]:undefined).filter(Boolean).sort((a,b)=>a.seq-b.seq);
 const expected=eligible[0]??null;
 assert.equal(x.pop,!!expected);if(expected){assert.deepEqual(x.output,expected);q[expected.dest].shift()}
 const pre=x.before;const canPush=mode==='shared'?pre.free.length>0:pre.free.some(i=>Math.floor(i/(capacity/2))===(pending?.dest??0));
 assert.equal(x.push,!!pending&&canPush);
 if(x.push){q[pending.dest].push({dest:pending.dest,data:pending.data,seq:admitted++});pending=null}
 const s=x.after,indices=[...s.free,...s.queues.flat()];assert.equal(indices.length,capacity);assert.equal(new Set(indices).size,capacity);
 for(let d=0;d<2;d++)assert.deepEqual(s.queues[d].map(i=>s.slots[i]),q[d]);
 for(const i of s.free)assert.equal(s.slots[i],null);
 }
 p.reset();assert.equal(p.snapshot().free.length,capacity);
}
console.log('PASS pool: equal capacity, dynamic allocation, oldest eligible, 16000 reference cycles');
