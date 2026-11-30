(function(root){'use strict';
function validate(a,b){if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a)>1000||Math.abs(b)>1000)throw RangeError('Coordenadas reais entre -1000 e 1000.');}
function complex(a,b){validate(a,b);return {a,b,modulus:Math.hypot(a,b),argument:a===0&&b===0?null:Math.atan2(b,a)};}
function squarePlus(a,b,c){validate(a,b);if(!Number.isFinite(c))throw RangeError('Constante inválida');return {real:a*a-b*b+c,imag:2*a*b};}
function region(a){if(!Number.isFinite(a))throw RangeError('Parte real inválida');return a===.5?'reta':a>0&&a<1?'faixa':'fora';}
function symmetry(a,b){validate(a,b);return [[a,b],[a,-b],[1-a,b],[1-a,-b]].filter((p,i,arr)=>arr.findIndex(q=>q[0]===p[0]&&q[1]===p[1])===i);}
function trivial(a,b){return b===0&&Number.isInteger(a)&&a<0&&a%2===0;}
const zeros=Object.freeze([14.134725141734694,21.022039638771555,25.01085758014569]);
const api={complex,squarePlus,region,symmetry,trivial,zeros};if(typeof module==='object'&&module.exports)module.exports=api;else root.ARTRiemann=api;
})(globalThis);
