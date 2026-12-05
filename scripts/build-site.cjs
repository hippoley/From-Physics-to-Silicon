'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),out=path.join(root,'_site');
const files=['index.html','labs/invention.html','labs/invention.js','labs/evidence.html',...['sweep-47468817049','divider-47469543424','rc-47470228607','rlc-47470954801'].map(n=>'experiments/ohmlet/evidence/'+n+'.json'),'challenges/short.json','challenges/reverse.json','challenges/overcurrent.json','labs/state.js','labs/challenge.js','models.js','energy.js','chapter-markdown.js','rail.js','pdn.js','rlc.js','tline.js','chapters/01-energy.html','chapters/01-energy.md','chapters/figures/rc-time.svg',...['field','drude','wire','lc'].flatMap(n=>['labs/'+n+'.html','labs/'+n+'.js'])];
require('./check-evidence.cjs').verify();
fs.rmSync(out,{recursive:true,force:true});
for(const file of files){const src=path.join(root,file),dest=path.join(out,file);assert.ok(fs.statSync(src).isFile(),file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(src,dest)}
for(const file of files.filter(f=>f.endsWith('.html'))){const html=fs.readFileSync(path.join(out,file),'utf8');for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){const link=m[1];if(/^(?:https?:|mailto:|data:|#)/i.test(link))continue;const [target,fragment]=link.split('#');const dest=path.resolve(out,path.dirname(file),target);assert.ok(dest.startsWith(out+path.sep)&&fs.existsSync(dest),file+' broken link '+link);if(fragment&&dest.endsWith('.html'))assert.ok(fs.readFileSync(dest,'utf8').includes('id="'+fragment+'"'),file+' broken fragment '+link)}}
fs.writeFileSync(path.join(out,'.nojekyll'),'');console.log('PASS: '+files.length+' public files, relative links and cross-page fragments');
