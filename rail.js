(function(root){'use strict';
function rail({vs,r,c,i0,i1,t,limit}){if(![vs,r,c,i0,i1,t,limit].every(Number.isFinite)||r<=0||c<=0||t<0||i0<0||i1<i0)throw new RangeError('invalid rail');const v0=vs-r*i0,vinf=vs-r*i1,tau=r*c;const at=x=>vinf+(v0-vinf)*Math.exp(-x/tau);const crossing=v0<limit?0:vinf>=limit?Infinity:tau*Math.log((v0-vinf)/(limit-vinf));return {v0,vinf,tau,end:at(t),crossing,pass:at(t)>=limit,at};}
if(typeof module!=='undefined')module.exports={rail};else root.rail=rail;
})(typeof globalThis==='undefined'?this:globalThis);