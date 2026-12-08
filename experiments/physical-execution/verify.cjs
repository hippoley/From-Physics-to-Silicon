'use strict';
// Synthetic trace contract v0.1. All times use one trusted monotonic clock (ms).
// Input provenance and sensor independence are assumptions, not verified here.
function verify(t) {
  const c=t?.command, a=t?.ack, samples=t?.observations;
  const result=(status,reason)=>({status,reason});
  const num=Number.isFinite;
  if(!c || typeof c.id!=='string' || !c.id || typeof c.device!=='string' || !c.device ||
     !num(c.issuedMs)||!num(c.deadlineMs)||c.deadlineMs<=c.issuedMs||
     !num(c.targetDeg)||c.targetDeg<0||c.targetDeg>70||
     !num(c.toleranceDeg)||c.toleranceDeg<0||c.toleranceDeg>2)
    return result('UNKNOWN','INVALID_COMMAND');
  if(!a || a.commandId!==c.id || a.device!==c.device || !num(a.atMs) ||
     a.atMs<c.issuedMs || a.atMs>c.deadlineMs)
    return result('UNKNOWN','MISSING_OR_INVALID_ACK');
  if(a.accepted===false) return result('REJECTED','DEVICE_REJECTED');
  if(a.accepted!==true || !Array.isArray(samples)) return result('UNKNOWN','MISSING_EVIDENCE');
  // Only a configured independent position sensor is accepted in this teaching fixture.
  const relevant=samples.filter(s=>s && s.device===c.device && s.source==='position-sensor');
  if(relevant.some(s=>!num(s.atMs)||!num(s.angleDeg)||s.angleDeg<0||s.angleDeg>70))
    return result('UNKNOWN','INVALID_OBSERVATION');
  const final=relevant.filter(s=>s.atMs===c.deadlineMs);
  if(!final.length) return result('UNKNOWN','NO_DEADLINE_OBSERVATION');
  if(final.some(s=>s.angleDeg!==final[0].angleDeg)) return result('UNKNOWN','CONFLICTING_OBSERVATIONS');
  return Math.abs(final[0].angleDeg-c.targetDeg)<=c.toleranceDeg
    ?result('CONFIRMED','TARGET_OBSERVED'):result('FAILED','TARGET_NOT_OBSERVED');
}
module.exports={verify};
if(require.main===module){
  const fs=require('node:fs');
  const trace=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
  console.log(JSON.stringify(verify(trace),null,2));
}
