const assert=require('node:assert/strict');const {LABS}=require('./models.js');assert.equal(LABS.length,8);for(const m of LABS){for(const i of [1,2,4]){const a=m.run(m.p.map(p=>p[i]));assert.ok(a.result);for(const s of a.series)for(const p of s.points)assert.ok(p.every(Number.isFinite));}}assert.match(LABS[0].run([5,100]).result,/0.250 W/);assert.match(LABS[4].run([14,3,1]).result,/寄存器 = 1 /);assert.match(LABS[5].run([.5,20,500,.2]).result,/0.500 mW/);assert.match(LABS[7].run([193,1.35,.3]).result,/42.89 nm/);console.log('PASS: 8 labs, 24 parameter sets, 4 reference checks');
require('./energy.test.cjs');

require('./chapter.test.cjs');

require('./rail.test.cjs');

require('./pdn.test.cjs');

require('./rlc.test.cjs');

require('./tline.test.cjs');

require('./labs/field.test.cjs');
require('./labs/wire.test.cjs');
require('./experiments/verify.test.cjs');

require('./labs/drude.test.cjs');

require('./labs/lc.test.cjs');

require('./labs/state.test.cjs');

require('./labs/challenge.test.cjs');

require('./challenges/catalog.test.cjs');

require('./scripts/check-evidence.test.cjs');

require('./experiments/layer-check.test.cjs');

require('./labs/invention.test.cjs');

require('./hardware/detector.test.cjs');

require('./labs/fifo.test.cjs');

require('./labs/pipeline.test.cjs');

require('./labs/arbiter.test.cjs');

require('./labs/frame.test.cjs');

require('./labs/frame-guard.test.cjs');

require('./labs/switch2.test.cjs');

require('./labs/hol.test.cjs');

require('./labs/pool.test.cjs');
