(function(root){'use strict';
function li(x){if(!Number.isFinite(x)||x<2||x>1000000)throw RangeError('Use 2 ≤ x ≤ 1000000.');if(x===2)return 0;
// Substituição t=exp(u): integral de exp(u)/u, Simpson composto.
const a=Math.log(2),b=Math.log(x),n=2048,h=(b-a)/n,f=u=>Math.exp(u)/u;let s=f(a)+f(b);for(let j=1;j<n;j++)s+=(j%2?4:2)*f(a+j*h);return s*h/3;}
function stats(x,pi){if(!Number.isInteger(x)||x<2||x>1000000||!Number.isInteger(pi)||pi<1||pi>x)throw RangeError('Dados inválidos');const l=li(x),a=x/Math.log(x),scale=Math.sqrt(x)*Math.log(x);return {x,pi,li:l,estimate:a,error:Math.abs(pi-l),relative:100*Math.abs(pi-l)/pi,scale,ratio:Math.abs(pi-l)/scale};}
function polynomial(n){if(!Number.isInteger(n)||n<0||n>1000)throw RangeError('Use inteiro de 0 a 1000.');const value=n*n+n+41;let divisor=null;for(let d=2;d*d<=value;d++)if(value%d===0){divisor=d;break;}return {n,value,divisor,prime:divisor===null};}
function bigOExample(x,C,x0){if(!Number.isFinite(x)||x<1||!Number.isFinite(C)||C<=0||!Number.isFinite(x0)||x0<1)throw RangeError('Dados inválidos');return {applies:x>=x0,holds:3*x+2<=C*x,bound:C*x,value:3*x+2};}
const api={li,stats,polynomial,bigOExample};if(typeof module==='object'&&module.exports)module.exports=api;else root.ARTFrontiers=api;
})(globalThis);