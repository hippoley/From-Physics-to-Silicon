'use strict';
const fs=require('node:fs'),path=require('node:path'),v=require('./vectors.json');
const out='/* Generated from hardware/vectors.json; do not edit. */\n#ifndef SIGNAL_VECTORS_H\n#define SIGNAL_VECTORS_H\n#include <stdint.h>\nstatic const int16_t samples[] = {'+v.samples.join(', ')+'};\n#endif\n';
const dest=path.join(__dirname,'esp32/main/vectors.h');
if(process.argv.includes('--check')){if(fs.readFileSync(dest,'utf8')!==out)throw Error('stale firmware vectors');console.log('PASS: firmware vectors match frozen fixture');}else fs.writeFileSync(dest,out);
