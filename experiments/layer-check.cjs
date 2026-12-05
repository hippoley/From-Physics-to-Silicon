'use strict';
// Evidence assessment only; this does not execute a solver or authenticate provenance.
const layers=['topology','placement','numerical','fidelity'];
function assess(spec,record){
 if(!spec||typeof spec.revision!=='string'||!spec.revision||!Array.isArray(spec.checks)||!spec.checks.length)throw Error('invalid specification');
 const ids=new Set();
 for(const c of spec.checks){
  if(!c||typeof c.id!=='string'||!c.id||ids.has(c.id)||!layers.includes(c.layer)||typeof c.unit!=='string'||!c.unit||!Number.isFinite(c.target)||!Number.isFinite(c.tolerance)||c.tolerance<0)throw Error('invalid check');
  ids.add(c.id);
 }
 const out=Object.fromEntries(layers.map(l=>[l,{status:'UNRESOLVED',checks:[]}]));
 const obs=record?.observations;
 const matching=record?.revision===spec.revision;
 if(matching&&Array.isArray(obs)){
  const seen=new Set();
  for(const o of obs){
   if(!o||typeof o.id!=='string'||seen.has(o.id)||!ids.has(o.id))throw Error('duplicate or unknown observation');
   seen.add(o.id);
  }
 }
 for(const c of spec.checks){
  const o=matching&&Array.isArray(obs)?obs.find(x=>x.id===c.id):undefined;
  let status='UNRESOLVED',reason=matching?'missing observation':'revision mismatch';
  if(o){
   if(o.unit!==c.unit||!Number.isFinite(o.value)){status='FAIL';reason='invalid value or unit'}
   else {status=Math.abs(o.value-c.target)<=c.tolerance?'PASS':'FAIL';reason='declared tolerance'}
  }
  out[c.layer].checks.push({id:c.id,status,reason});
 }
 for(const l of layers){const cs=out[l].checks;out[l].status=cs.some(c=>c.status==='FAIL')?'FAIL':cs.length&&cs.every(c=>c.status==='PASS')?'PASS':'UNRESOLVED'}
 return out;
}
module.exports={assess};
