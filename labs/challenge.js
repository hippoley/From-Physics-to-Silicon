/* Pure challenge lifecycle: independent of DOM and renderer. */
(function(root){'use strict';
const faults=['short','reverse','overcurrent'];
function create(initial,solve){
 const snapshot=JSON.parse(JSON.stringify(initial));
 const expected=solve(snapshot.wires,snapshot.voltage,snapshot.res).state;
 if(!faults.includes(expected))throw Error('unsupported initial fault');
 return {initial:snapshot,expected,diagnosed:false};
}
function diagnose(session,answer){if(!session)return {accepted:false,session};if(session.diagnosed)return {accepted:true,session};const accepted=answer===session.expected;return {accepted,session:accepted?{...session,diagnosed:true}:session}}
function evaluate(session,result){if(!session)return 'FREE';if(!session.diagnosed)return 'DIAGNOSIS';return result.state==='pass'&&Number.isFinite(result.i)&&result.i>0&&result.i<=.02?'REPAIRED':'REPAIR'}
/* Portable task: no executable content, no author-supplied answer. */
function exportTask(initial,codec,solve){
 const state=codec.decode('wire',codec.encode('wire',initial));
 const session=create(state,solve);
 return JSON.stringify({version:1,lab:'wire',initial:session.initial,goal:'led-current-budget'},null,2);
}
function importTask(raw,codec,solve){
 if(typeof raw!=='string'||raw.length>4096)throw Error('invalid task length');
 const task=JSON.parse(raw);
 if(!task||typeof task!=='object'||Array.isArray(task)||Object.keys(task).length!==4||task.version!==1||task.lab!=='wire'||task.goal!=='led-current-budget')throw Error('unsupported task format');
 const initial=codec.decode('wire',codec.encode('wire',task.initial));
 return create(initial,solve);
}
const api={create,diagnose,evaluate,exportTask,importTask};if(typeof module==='object'&&module.exports)module.exports=api;else root.Challenge=api})(globalThis);
