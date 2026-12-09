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

for(const capacity of [2,4,8,16])for(let reserve=0;reserve<=capacity/2;reserve++){
 const p=pool(capacity,'reserved',reserve),q=[[],[]];let serial=0,seed=43,pending=null,admitted=0;
 for(let t=0;t<1000;t++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 if(!pending&&(seed&256))pending={dest:(seed>>>9)&1,data:serial++%256};
 const ready=[!!(seed&1024),!!(seed&2048)],d=pending?.dest??0;
 // Independent count-based admission oracle, evaluated before dequeue.
 const canPush=capacity-q[0].length-q[1].length>Math.max(0,reserve-q[1-d].length);
 const eligible=q.map((v,j)=>ready[j]?v[0]:undefined).filter(Boolean).sort((a,b)=>a.seq-b.seq);
 const expected=eligible[0]??null;
 const x=p.tick({valid:!!pending,...(pending??{}),ready});
 assert.equal(x.push,!!pending&&canPush);assert.equal(x.pop,!!expected);assert.deepEqual(x.output,expected);
 if(expected)q[expected.dest].shift();
 if(x.push){q[d].push({...pending,seq:admitted++});pending=null}
 const after=x.after;
 assert.equal(new Set([...after.free,...after.queues.flat()]).size,capacity);
 assert.equal(after.free.length+after.queues.flat().length,capacity);
 for(let j=0;j<2;j++){assert.deepEqual(after.queues[j].map(i=>after.slots[i]),q[j]);assert.ok(after.free.length>=Math.max(0,reserve-q[j].length))}
 }
}
const protectedPool=pool(4,'reserved',1);
for(let i=0;i<3;i++)assert.equal(protectedPool.tick({valid:true,dest:0,data:i}).push,true);
assert.equal(protectedPool.tick({valid:true,dest:0,data:3}).push,false);
assert.equal(protectedPool.tick({valid:true,dest:1,data:9}).push,true);
assert.equal(protectedPool.tick({ready:[false,true]}).output.data,9);
assert.throws(()=>pool(4,'reserved',3));
console.log('PASS reserved pool: 19000 reference cycles, minimum entitlement, no eviction');
