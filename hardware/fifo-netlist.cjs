'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
function summarize(file){
 const m=JSON.parse(fs.readFileSync(file,'utf8')).modules.fifo;
 assert.ok(m&&m.cells&&m.ports);
 const types={};for(const c of Object.values(m.cells))types[c.type]=(types[c.type]||0)+1;
 // Trace combinational reachability only, stopping at sequential cells.
 const reach=new Set(m.ports.out_ready.bits);let changed=true;
 const comb=Object.values(m.cells).filter(c=>!/(DFF|LATCH|MEM)/i.test(c.type));
 while(changed){changed=false;for(const c of comb){
  const input=Object.entries(c.connections).filter(([p])=>c.port_directions[p]==='input').flatMap(([,b])=>b);
  if(!input.some(b=>reach.has(b)))continue;
  for(const [p,bits] of Object.entries(c.connections))if(c.port_directions[p]==='output')for(const b of bits)if(typeof b==='number'&&!reach.has(b)){reach.add(b);changed=true}
 }}
 return {cells:Object.keys(m.cells).length,types,outReadyToInReady:m.ports.in_ready.bits.some(b=>reach.has(b))};
}
const basic=summarize(process.argv[2]),elastic=summarize(process.argv[3]);
assert.equal(basic.outReadyToInReady,false);assert.equal(elastic.outReadyToInReady,true);
const report={kind:'generic synthesized netlist; no physical timing',basic,elastic};
fs.writeFileSync(process.argv[4],JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
