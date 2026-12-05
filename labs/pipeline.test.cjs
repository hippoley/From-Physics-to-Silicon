'use strict';
const assert=require('node:assert/strict'),{pipeline}=require('./pipeline.js');
for(const [depths,modes] of [[[1,1,1],[true,true,true]],[[2,2,2],[false,false,false]],[[1,2,1],[true,false,true]]]){
 const p=pipeline(depths,modes);let sent=0,got=0,cycles=0;
 while(got<256){assert.ok(cycles<4096);const r=p.tick({inValid:sent<256,data:sent%256,outReady:cycles%17>=8});if(r.push)sent++;if(r.pop)assert.equal(r.output,got++%256);assert.equal(sent-got,r.after.reduce((n,s)=>n+s.count,0));cycles++}
 assert.equal(sent,256);p.reset();assert.ok(p.snapshot().every(s=>s.count===0));
}
const p=pipeline([1,1,1],[true,true,true]);let sent=0,got=0,cycles=0;while(got<64){const r=p.tick({inValid:sent<64,data:sent,outReady:true});sent+=+r.push;got+=+r.pop;cycles++;assert.ok(cycles<100)}assert.equal(cycles,67);
console.log('PASS: pipeline ordering, conservation, stalls, reset, latency');
