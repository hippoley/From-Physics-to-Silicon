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
const api={create,diagnose,evaluate};if(typeof module==='object'&&module.exports)module.exports=api;else root.Challenge=api})(globalThis);
