(function(root){'use strict';
function energy({v,r,ri,closed,t}){if(![v,r,ri,t].every(Number.isFinite)||v<0||r<=0||ri<0||t<0)throw new RangeError('invalid parameters');const i=closed?v/(r+ri):0;const terminalVoltage=closed?i*r:v;const loadVoltage=closed?i*r:0;return {i,terminalVoltage,loadVoltage,sourcePower:v*i,loadPower:i*i*r,internalPower:i*i*ri,charge:i*t,energy:v*i*t,loadEnergy:i*i*r*t,electrons:i*t/1.602176634e-19};}
if(typeof module!=='undefined')module.exports={energy};else root.energy=energy;
})(typeof globalThis==='undefined'?this:globalThis);
