'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{pack}=require('./pack-flash.cjs');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'flash-')),build=path.join(root,'build');fs.mkdirSync(build);
const map={'0x0':'bootloader/bootloader.bin','0x8000':'partition_table/partition-table.bin','0x10000':'signal_hunter.bin'};
try{
for(const f of [...Object.values(map),'signal_hunter.elf','signal_hunter.map']){const p=path.join(build,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,'test')}
const manifest=(m,chip='esp32s3')=>fs.writeFileSync(path.join(build,'flasher_args.json'),JSON.stringify({extra_esptool_args:{chip},flash_files:m}));
manifest(map);const rev='a'.repeat(40);assert.equal(pack(build,path.join(root,'ok'),rev).images.length,3);
assert.ok(fs.existsSync(path.join(root,'ok/bootloader/bootloader.bin')));
manifest({...map,'0x1':'extra.bin'});fs.writeFileSync(path.join(build,'extra.bin'),'x');assert.throws(()=>pack(build,path.join(root,'overlap'),rev),/overlapping/);
manifest({...map,'0x20000':'../outside.bin'});assert.throws(()=>pack(build,path.join(root,'escape'),rev));
manifest({'0x10000':'signal_hunter.bin'});assert.throws(()=>pack(build,path.join(root,'missing'),rev),/missing/);
manifest(map,'esp32');assert.throws(()=>pack(build,path.join(root,'chip'),rev),/wrong chip/);
console.log('PASS: flash packaging, missing image, overlap, path traversal, wrong chip');
}finally{fs.rmSync(root,{recursive:true,force:true})}
