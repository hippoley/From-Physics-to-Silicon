'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const sources={led:'sweep-47468817049',divider:'divider-47469543424',rc:'rc-47470228607',rlc:'rlc-47470954801'};
function check(html,records){
 const matches=[...html.matchAll(/<script id="evidence" type="application\/json">([\s\S]*?)<\/script>/g)];
 assert.equal(matches.length,1,'exactly one embedded evidence payload required');
 const embedded=JSON.parse(matches[0][1]);
 assert.deepStrictEqual(embedded,records,'embedded evidence differs from source records');
 return Object.keys(records).length;
}
function read(){return Object.fromEntries(Object.entries(sources).map(([k,v])=>[k,JSON.parse(fs.readFileSync(path.join(root,'experiments/ohmlet/evidence',v+'.json'),'utf8'))]));}
function verify(){return check(fs.readFileSync(path.join(root,'labs/evidence.html'),'utf8'),read());}
if(require.main===module)console.log('PASS: '+verify()+' embedded evidence records match original JSON');
module.exports={check,read,verify};
