'use strict';
const factory=typeof module==='object'&&module.exports?require('./fifo.js').fifo:globalThis.FIFOLab.fifo;
function pipeline(depths,elastic){
 if(!Array.isArray(depths)||depths.length<1||depths.length>8||!Array.isArray(elastic)||elastic.length!==depths.length)throw Error('configuration');
 const stages=depths.map((d,i)=>factory(d,elastic[i]));
 function snapshot(outReady=false){const s=[];let ready=outReady;for(let i=stages.length-1;i>=0;i--){s[i]=stages[i].snapshot(ready);ready=s[i].inReady}return s}
 return {snapshot,reset(){stages.forEach(s=>s.reset())},tick({inValid=false,data=0,outReady=false}={}){
 if(typeof inValid!=='boolean'||typeof outReady!=='boolean'||(inValid&&(!Number.isInteger(data)||data<0||data>255)))throw Error('input');
 const before=snapshot(outReady),r=stages.map((f,i)=>f.tick({inValid:i?before[i-1].outValid:inValid,data:i?(before[i-1].outData??0):data,outReady:i===stages.length-1?outReady:before[i+1].inReady}));
 return {before,after:snapshot(outReady),push:r[0].push,pop:r.at(-1).pop,output:r.at(-1).output,transfers:r.map(x=>x.pop)};
 }};
}
if(typeof module==='object'&&module.exports)module.exports={pipeline};else globalThis.PipelineLab={pipeline};
