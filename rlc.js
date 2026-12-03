(function(root){'use strict';
// Step response of the same R-L source and ESR-C shunt topology as pdn.js.
// SI units; x = capacitor voltage minus final equilibrium.
function step(p){const {vs,r,l,c,esr,i0,i1}=p;if(![vs,r,l,c,esr,i0,i1].every(Number.isFinite)||r<=0||l<=0||c<=0||esr<0||i0<0||i1<i0)throw new RangeError('invalid RLC');const di=i1-i0,vinf=vs-r*i1,x0=r*di,d0=-di/c,a=(r+esr)/(2*l),w0=1/Math.sqrt(l*c),disc=a*a-w0*w0;
function at(t){if(!Number.isFinite(t)||t<0)throw new RangeError('invalid time');let x,d;
if(Math.abs(disc)<1e-10*w0*w0){const b=d0+a*x0,e=Math.exp(-a*t);x=e*(x0+b*t);d=e*(b-a*(x0+b*t));}
else if(disc<0){const w=Math.sqrt(-disc),b=(d0+a*x0)/w,e=Math.exp(-a*t),u=x0*Math.cos(w*t)+b*Math.sin(w*t);x=e*u;d=e*(-a*u-x0*w*Math.sin(w*t)+b*w*Math.cos(w*t));}
else{const q=Math.sqrt(disc),s1=-w0*w0/(a+q),s2=-a-q,A=(d0-s2*x0)/(s1-s2),B=x0-A;x=A*Math.exp(s1*t)+B*Math.exp(s2*t);d=s1*A*Math.exp(s1*t)+s2*B*Math.exp(s2*t);}
const capV=vinf+x,capI=c*d,sourceI=i1+capI,nodeV=capV+esr*capI;return {capV,capI,sourceI,nodeV};}
return {at,vinf,zeta:a/w0,f0:w0/(2*Math.PI),regime:Math.abs(disc)<1e-10*w0*w0?'critical':disc<0?'under':'over'};}
if(typeof module!=='undefined')module.exports={step};else root.RLC={step};
})(typeof globalThis==='undefined'?this:globalThis);
