'use strict';
const assert=require('node:assert/strict'),{switch2}=require('./switch2.js');
const sw=switch2(4,3),put=(a,b,ready=[true,true])=>sw.tick([a??{},b??{}],ready);
let r=put({valid:true,data:0,last:false},{valid:true,data:1,last:false});
assert.ok(r.outputs.every(o=>!o.outValid));
put({valid:true,data:20,last:true},{valid:true,data:21,last:true});
r=put();assert.deepEqual(r.outputs.map(o=>o.outData),[0,1]);assert.ok(r.outputs.every(o=>o.transfer));
r=put();assert.deepEqual(r.outputs.map(o=>o.outData),[20,21]);assert.ok(r.outputs.every(o=>o.outLast));
sw.reset();put({valid:true,data:0,last:false},{valid:true,data:0,last:false});put({valid:true,data:30,last:true},{valid:true,data:40,last:true});
const seq=[];for(let i=0;i<4;i++){r=put();seq.push([r.outputs[0].selected,r.outputs[0].outData,r.outputs[0].outLast]);assert.equal(r.outputs[1].outValid,false)}
assert.deepEqual(seq,[[0,0,false],[0,30,true],[1,0,false],[1,40,true]]);
sw.reset();put({valid:true,data:0},{valid:true,data:1,last:true},[false,true]);for(let i=0;i<3;i++)r=put(null,i===1?{valid:true,data:1,last:true}:null,[false,true]);assert.equal(r.after[0].state,'quarantine');assert.equal(r.after[0].dropped,1);
r=put(null,{valid:true,data:1,last:true},[false,true]);r=put(null,null,[false,true]);assert.equal(r.outputs[1].transfer,true);
console.log('PASS switch: parallel outputs, contention, frame integrity and ingress fault isolation');
