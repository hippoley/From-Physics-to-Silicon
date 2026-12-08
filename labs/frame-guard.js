'use strict';
// Store-and-forward admission guard: no incomplete frame reaches output.
// One input frame and one committed output frame share bounded storage.
function frameGuard(max=4,timeout=8){
 if(!Number.isInteger(max)||max<1||max>256||!Number.isInteger(timeout)||timeout<1||timeout>65536)throw Error('configuration');
 let bytes=[],state='collect',idle=0,dropped=0,reason=null;
 function snapshot(){return {state,bytes:[...bytes],idle,dropped,reason,inReady:state!=='emit'&&state!=='quarantine',outValid:state==='emit',outData:state==='emit'?bytes[0]:null,outLast:state==='emit'&&bytes.length===1}}
 return {snapshot,reset(){bytes=[];state='collect';idle=dropped=0;reason=null},tick({valid=false,data=0,last=false,ready=false,restart=false}={}){
 if([valid,last,ready,restart].some(v=>typeof v!=='boolean')||(valid&&(!Number.isInteger(data)||data<0||data>255)))throw Error('input');
 const before=snapshot(),push=valid&&before.inReady,pop=ready&&before.outValid;
 // Restart is a coordinated source boundary acknowledgement, never an implicit timeout.
 if(restart&&state!=='quarantine')throw Error('restart requires quarantine');
 if(state==='quarantine'){if(restart){state='collect';idle=0}}
 else if(state==='emit'){if(pop){bytes.shift();if(!bytes.length)state='collect'}}
 else if(state==='drain'){if(push){idle=0;if(last)state='collect'}else if(++idle>=timeout){state='quarantine';idle=0}}
 else if(push){idle=0;bytes.push(data);if(last)state='emit';else if(bytes.length===max){bytes=[];dropped++;reason='length';state='drain'}}
 else if(bytes.length&&++idle>=timeout){bytes=[];dropped++;reason='gap';state='quarantine';idle=0}
 return {before,after:snapshot(),push,pop,output:pop?before.outData:null,last:pop&&before.outLast};
 }};
}
if(typeof module==='object'&&module.exports)module.exports={frameGuard};else globalThis.FrameGuardLab={frameGuard};
