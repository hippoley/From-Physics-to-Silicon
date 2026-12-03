const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');const {step}=require('../rlc.js');const dir=fs.mkdtempSync(path.join(os.tmpdir(),'physics-spice-'));try{for(const esr of [.002,.19,.4]){const deck=`RLC step comparison
Vsrc supply 0 1
Rpath supply n1 0.01
Lpath n1 out 10n
Resr out cap ${esr}
Cdec cap 0 1u
Iload out 0 PWL(0 0.1 1u 0.1 1.00001u 0.2 7u 0.2)
.tran 1n 6u 0 1n
.control
set wr_singlescale
set wr_vecnames
run
wrdata result.dat v(out) v(cap)
quit
.endc
.end
`;fs.writeFileSync(path.join(dir,'case.cir'),deck);cp.execFileSync('ngspice',['-b','case.cir'],{cwd:dir,stdio:'pipe'});const data=fs.readFileSync(path.join(dir,'result.dat'),'utf8').trim().split(/\r?\n/).slice(1).map(s=>s.trim().split(/\s+/).map(Number));const m=step({vs:1,r:.01,l:1e-8,c:1e-6,esr,i0:.1,i1:.2});let max=0,n=0;for(const [t,v,u] of data){if(t<1.005e-6)continue;const a=m.at(t-1.000005e-6);assert.ok(Number.isFinite(v)&&Number.isFinite(u));max=Math.max(max,Math.abs(v-a.nodeV),Math.abs(u-a.capV));n++;}assert.ok(n>1000);assert.ok(max<1e-4,'SPICE discrepancy '+max);console.log('ESR',esr,'samples',n,'max error V',max);}}finally{fs.rmSync(dir,{recursive:true,force:true});}