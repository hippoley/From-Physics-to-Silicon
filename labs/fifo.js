'use strict';
// Single-clock, non-fall-through FIFO. Ready is based on pre-edge occupancy.
function fifo(depth=4,elastic=false){
 if(typeof elastic!=='boolean')throw Error('elastic');
 if(!Number.isInteger(depth)||depth<1||depth>16)throw Error('depth');
 let mem=Array(depth).fill(null),rd=0,wr=0,count=0,cycle=0;
 function snapshot(outReady=false){return {depth,mem:[...mem],rd,wr,count,cycle,inReady:count<depth||(elastic&&outReady&&count>0),outValid:count>0,outData:count?mem[rd]:null}}
 return {snapshot,reset(){mem.fill(null);rd=wr=count=cycle=0},tick({inValid=false,data=0,outReady=false}={}){
 if(typeof inValid!=='boolean'||typeof outReady!=='boolean'||(inValid&&(!Number.isInteger(data)||data<0||data>255)))throw Error('invalid input');
 const before=snapshot(outReady),push=inValid&&before.inReady,pop=outReady&&before.outValid,output=pop?before.outData:null;
 if(pop){mem[rd]=null;rd=(rd+1)%depth;count--}
 if(push){mem[wr]=data;wr=(wr+1)%depth;count++}
 cycle++;
 return {before,after:snapshot(outReady),push,pop,output,blocked:inValid&&!before.inReady,emptyRead:outReady&&!before.outValid};
 }};
}
if(typeof module==='object'&&module.exports)module.exports={fifo};else globalThis.FIFOLab={fifo};
