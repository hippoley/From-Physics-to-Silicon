'use strict';
function detector(){let ring=[0,0,0,0],head=0,sum=0,index=0,armed=true;return {reset(){ring.fill(0);head=0;sum=0;index=0;armed=true},step(v){if(!Number.isInteger(v)||v< -32768||v>32767)throw Error('signed 16-bit millivolts required');sum+=v-ring[head];ring[head]=v;head=(head+1)%4;let event=false;if(armed&&sum>=1480){event=true;armed=false}else if(!armed&&sum<880)armed=true;return {index:index++,sum,armed,event}}}}
if(typeof module==='object'&&module.exports)module.exports={detector};else globalThis.HardwareDetector={detector};
