/* Restricted six-terminal topology model; not a general SPICE solver. */
(function(root){'use strict';
const pins=['P','N','A','B','C','D'];
function solve(wires,v,r){
 if(!Array.isArray(wires)||!Number.isFinite(v)||v<0||!Number.isFinite(r)||r<=0)throw Error('invalid circuit parameters');
 const parent=Object.fromEntries(pins.map(p=>[p,p]));
 function find(x){while(parent[x]!==x)x=parent[x];return x}
 for(const pair of wires){if(!Array.isArray(pair)||pair.length!==2||!pair.every(p=>pins.includes(p))||pair[0]===pair[1])throw Error('invalid terminal pair');parent[find(pair[0])]=find(pair[1])}
 const eq=(a,b)=>find(a)===find(b),result=(state,i=0,p=0)=>({state,i,p});
 if(eq('P','N'))return result('short',null,null);
 if(eq('P','C')&&eq('D','N'))return result('bypass',null,null);
 if(eq('P','D')&&eq('C','N'))return result('unsupported',null,null);
 if((eq('P','A')&&eq('B','N'))||(eq('P','B')&&eq('A','N')))return result('unsupported',null,null);
 const forward=(eq('P','A')&&eq('B','C')&&eq('D','N'))||(eq('P','B')&&eq('A','C')&&eq('D','N'))||(eq('P','C')&&eq('D','A')&&eq('B','N'))||(eq('P','C')&&eq('D','B')&&eq('A','N'));
 const reverse=(eq('P','A')&&eq('B','D')&&eq('C','N'))||(eq('P','B')&&eq('A','D')&&eq('C','N'))||(eq('P','D')&&eq('C','A')&&eq('B','N'))||(eq('P','D')&&eq('C','B')&&eq('A','N'));
 if(forward){const i=Math.max(0,(v-2)/r);return result(i===0?'open':i>.02?'overcurrent':'pass',i,i*i*r)}
 if(reverse)return result('reverse');
 return result('open');
}
const api={solve};if(typeof module==='object'&&module.exports)module.exports=api;else root.Wire=api})(globalThis);
