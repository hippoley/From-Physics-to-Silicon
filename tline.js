(function(root){'use strict';
// Ideal lossless two-conductor line, resistive source and load; step at t=0.
function line(p){const {vs,rs,rl,z0,length,velocity}=p;if(![vs,rs,rl,z0,length,velocity].every(Number.isFinite)||rs<0||rl<0||z0<=0||length<=0||velocity<=0)throw new RangeError('invalid line');const delay=length/velocity,gs=(rs-z0)/(rs+z0),gl=(rl-z0)/(rl+z0),launch=vs*z0/(rs+z0),q=gs*gl;
function at(t,x=length){if(!Number.isFinite(t)||!Number.isFinite(x)||x<0||x>length)throw new RangeError('invalid sample');const sum=n=>n<0?0:q===1?n+1:(1-q**(n+1))/(1-q);const nf=Math.floor((t-x/velocity)/(2*delay)+1e-10),nb=Math.floor((t-(2*length-x)/velocity)/(2*delay)+1e-10);const forward=launch*sum(nf),back=launch*gl*sum(nb);return {v:forward+back,i:(forward-back)/z0,forward,back};}
return {at,delay,gs,gl,launch,settled:Math.abs(q)<1,dc:rs+rl>0?vs*rl/(rs+rl):null};}
if(typeof module!=='undefined')module.exports={line};else root.TLINE={line};
})(typeof globalThis==='undefined'?this:globalThis);
