'use strict';
const assert=require('node:assert/strict'),{fifo}=require('../labs/fifo.js');
const fs=require('node:fs');
const workloads={continuous:()=>true,periodic:c=>c%4!==0,burst:c=>c%16>=8};
function measure(depth,elastic,ready,total=256){
 const f=fifo(depth,elastic);let sent=0,received=0,blocked=0,cycles=0,latency=0,peak=0;const arrivals=[];
 while(received<total){
  if(cycles>=total*32)throw Error('deadline exceeded');
  const r=f.tick({inValid:sent<total,data:sent%256,outReady:ready(cycles)});
  if(r.pop){assert.equal(r.output,received%256);latency+=cycles-arrivals.shift();received++}
  if(r.push){arrivals.push(cycles);sent++}
  blocked+=+r.blocked;peak=Math.max(peak,r.after.count);
  assert.equal(sent-received,r.after.count);cycles++;
 }
 assert.equal(sent,total);assert.equal(f.snapshot().count,0);
 return {depth,elastic,total,cycles,blocked,peak,meanLatency:latency/total,bytesPerCycle:total/cycles};
}
const results=[];
for(const [workload,ready] of Object.entries(workloads))for(const depth of [1,2,4,8])for(const elastic of [false,true])results.push({workload,...measure(depth,elastic,ready)});
assert.equal(measure(1,false,workloads.continuous,64).cycles,128);
assert.equal(measure(1,true,workloads.continuous,64).cycles,65);
assert.equal(measure(2,false,workloads.continuous,64).cycles,65);
assert.equal(measure(2,true,workloads.continuous,64).cycles,65);
const report={kind:'behavior-model benchmark; not device timing',results};
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
