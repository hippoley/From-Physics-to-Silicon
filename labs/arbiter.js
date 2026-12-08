'use strict';
// Two-source round-robin byte arbiter. Sources hold valid and data until accepted.
function arbiter(){
 let turn=0,lock=null;
 function tick({valid=[false,false],data=[0,0],ready=false}={}){
 if(valid.length!==2||data.length!==2||valid.some(v=>typeof v!=='boolean')||typeof ready!=='boolean'||data.some((v,i)=>valid[i]&&(!Number.isInteger(v)||v<0||v>255)))throw Error('input');
 const selected=lock!==null?lock:valid[turn]?turn:valid[1-turn]?1-turn:null;
 const outValid=selected!==null&&valid[selected],outData=outValid?data[selected]:null,transfer=outValid&&ready;
 const inReady=[0,1].map(i=>selected===i&&ready);
 if(transfer){turn=1-selected;lock=null}else if(outValid)lock=selected;
 return {selected,outValid,outData,inReady,transfer,turn,lock};
 }
 return {tick,reset(){turn=0;lock=null}};
}
if(typeof module==='object'&&module.exports)module.exports={arbiter};else globalThis.ArbiterLab={arbiter};
