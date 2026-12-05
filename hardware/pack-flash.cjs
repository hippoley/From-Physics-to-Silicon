'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
function pack(build,dest,revision){
 if(!/^[a-f0-9]{40}$/.test(revision))throw Error('invalid revision');
 const root=fs.realpathSync(build),manifest=JSON.parse(fs.readFileSync(path.join(root,'flasher_args.json'),'utf8'));
 if(manifest.extra_esptool_args?.chip!=='esp32s3')throw Error('wrong chip');
 if(!manifest.flash_files||typeof manifest.flash_files!=='object'||Array.isArray(manifest.flash_files))throw Error('missing flash map');
 const entries=Object.entries(manifest.flash_files).map(([addr,file])=>{
  if(!/^0x[0-9a-f]+$/i.test(addr)||typeof file!=='string'||!/^[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)*\.bin$/.test(file)||file.split('/').some(s=>s==='..'||s==='.'))throw Error('invalid flash entry');
  const src=fs.realpathSync(path.join(root,file));if(!src.startsWith(root+path.sep)||!fs.statSync(src).isFile())throw Error('unsafe source');
  const bytes=fs.statSync(src).size,offset=Number(addr);if(!bytes||!Number.isSafeInteger(offset)||offset<0||!Number.isSafeInteger(offset+bytes))throw Error('invalid address or size');
  return {addr,file,src,offset,bytes};
 }).sort((a,b)=>a.offset-b.offset);
 for(const required of ['bootloader/bootloader.bin','partition_table/partition-table.bin','signal_hunter.bin'])if(!entries.some(e=>e.file===required))throw Error('missing '+required);
 if(new Set(entries.map(e=>e.file)).size!==entries.length)throw Error('duplicate image');
 entries.forEach((e,i)=>{if(i&&entries[i-1].offset+entries[i-1].bytes>e.offset)throw Error('overlapping flash ranges')});
 fs.mkdirSync(dest,{recursive:false});const files=['flasher_args.json','signal_hunter.elf','signal_hunter.map',...entries.map(e=>e.file)];
 for(const name of files){const src=fs.realpathSync(path.join(root,name));if(!src.startsWith(root+path.sep)||!fs.statSync(src).isFile())throw Error('unsafe file');const out=path.join(dest,name);fs.mkdirSync(path.dirname(out),{recursive:true});fs.copyFileSync(src,out);}
 fs.writeFileSync(path.join(dest,'SOURCE-REVISION.txt'),revision+'\n');files.push('SOURCE-REVISION.txt');
 const report={chip:'esp32s3',revision,images:entries.map(({addr,file,bytes})=>({addr,file,bytes}))};
 fs.writeFileSync(path.join(dest,'FLASH-MANIFEST.json'),JSON.stringify(report,null,2)+'\n');files.push('FLASH-MANIFEST.json');
 fs.writeFileSync(path.join(dest,'SHA256SUMS'),files.sort().map(n=>crypto.createHash('sha256').update(fs.readFileSync(path.join(dest,n))).digest('hex')+'  '+n).join('\n')+'\n');
 return report;
}
if(require.main===module){console.log(JSON.stringify(pack(...process.argv.slice(2)),null,2))}
module.exports={pack};
