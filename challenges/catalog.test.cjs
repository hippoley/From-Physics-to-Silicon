const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),C=require('../labs/challenge.js'),S=require('../labs/state.js'),W=require('../labs/wire.js');
for(const name of ['short','reverse','overcurrent']){
 const raw=fs.readFileSync(path.join(__dirname,name+'.json'),'utf8'),session=C.importTask(raw,S,W.solve);
 assert.equal(session.expected,name);
 assert.equal(C.evaluate(session,W.solve(session.initial.wires,session.initial.voltage,session.initial.res)),'DIAGNOSIS');
 const d=C.diagnose(session,name).session;
 const fixed={voltage:5,res:330,wires:[['P','A'],['B','C'],['D','N']]};
 assert.equal(C.evaluate(d,W.solve(fixed.wires,fixed.voltage,fixed.res)),'REPAIRED');
 assert.equal(C.evaluate(d,W.solve(session.initial.wires,session.initial.voltage,session.initial.res)),'REPAIR');
}
console.log('PASS: 3 published challenges, 12 lifecycle assertions');
