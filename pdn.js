(function(root){'use strict';
function impedance({r,l,c,esr,f}){if(![r,l,c,esr,f].every(Number.isFinite)||r<=0||l<=0||c<=0||esr<0||f<0)throw new RangeError('invalid PDN');if(f===0)return {z:r,bare:r};const w=2*Math.PI*f,a=w*l,b=-1/(w*c);const bare=Math.hypot(r,a);return {z:bare*Math.hypot(esr,b)/Math.hypot(r+esr,a+b),bare};}
function sweep(p,n=601){if(!Number.isInteger(n)||n<2)throw new RangeError('invalid sweep');return Array.from({length:n},(_,i)=>{const f=1e4*1000**(i/(n-1));return {f,...impedance({...p,f})}});}
if(typeof module!=='undefined')module.exports={impedance,sweep};else root.PDN={impedance,sweep};
})(typeof globalThis==='undefined'?this:globalThis);
