/* SI units: metres, coulombs, volts, V/m. Ideal electrostatic point charges. */
(function(root){'use strict';const K=8.9875517923e9;
function sample(sources,x,y){let v=0,ex=0,ey=0;for(const s of sources){if(s.q===0)continue;const dx=x-s.x,dy=y-s.y,r=Math.hypot(dx,dy);if(r<.01)return null;v+=K*s.q/r;ex+=K*s.q*dx/r**3;ey+=K*s.q*dy/r**3}return{v,ex,ey,mag:Math.hypot(ex,ey)}}
const api={sample,K};if(typeof module==='object'&&module.exports)module.exports=api;else root.Field=api;
})(globalThis);
