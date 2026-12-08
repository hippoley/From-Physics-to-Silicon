'use strict';
const assert=require('node:assert/strict');
const {verify}=require('./verify.cjs');
const base=()=>({command:{id:'c1',device:'window1',issuedMs:100,deadlineMs:200,targetDeg:35,toleranceDeg:1},ack:{commandId:'c1',device:'window1',atMs:110,accepted:true},observations:[{device:'window1',source:'position-sensor',atMs:200,angleDeg:35}]});
const cases=[
 ['normal','CONFIRMED',t=>{}],
 ['jammed','FAILED',t=>t.observations[0].angleDeg=0],
 ['no sensor','UNKNOWN',t=>t.observations=[]],
 ['stale','UNKNOWN',t=>t.observations[0].atMs=99],
 ['late','UNKNOWN',t=>t.observations[0].atMs=201],
 ['wrong device','UNKNOWN',t=>t.observations[0].device='window2'],
 ['self report','UNKNOWN',t=>t.observations[0].source='actuator'],
 ['wrong ack','UNKNOWN',t=>t.ack.commandId='c0'],
 ['rejected','REJECTED',t=>t.ack.accepted=false],
 ['contradiction','UNKNOWN',t=>t.observations.push({...t.observations[0],angleDeg:0})],
 ['invalid reading','UNKNOWN',t=>t.observations[0].angleDeg=NaN],
 ['unsafe target','UNKNOWN',t=>t.command.targetDeg=90],
 ['tolerance boundary','CONFIRMED',t=>t.observations[0].angleDeg=36],
 ['outside tolerance','FAILED',t=>t.observations[0].angleDeg=36.01],
 ['expired ack','UNKNOWN',t=>t.ack.atMs=201]
];
for(const [name,expected,mutate] of cases){const t=base();mutate(t);assert.equal(verify(t).status,expected,name);}
console.log(cases.length+' synthetic cases passed');
