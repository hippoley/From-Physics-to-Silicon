/* Drude steady state, SI units. Illustrative classical effective parameters. */
(function(root){const e=1.602176634e-19,m=9.1093837139e-31,n=8.5e28;
function solve({voltage,length,area,tau}){if(![voltage,length,area,tau].every(Number.isFinite)||length<=0||area<=0||tau<=0)throw Error('invalid Drude parameters');const E=voltage/length,sigma=n*e*e*tau/m,vd=-e*E*tau/m,J=sigma*E,I=J*area,R=length/(sigma*area);return{E,sigma,vd,J,I,R,P:voltage*I,heatDensity:J*E}}
const api={solve};if(typeof module==='object'&&module.exports)module.exports=api;else root.Drude=api})(globalThis);
