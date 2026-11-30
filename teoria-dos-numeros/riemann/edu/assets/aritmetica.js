(function(root){
'use strict';
function factors(n){if(!Number.isSafeInteger(n)||n<2||n>1000000)throw RangeError('Inteiro de 2 a 1000000');const a=[];for(let d=2;d*d<=n;d++){while(n%d===0){a.push(d);n/=d;}}if(n>1)a.push(n);return a;}
function prime(n){return Number.isSafeInteger(n)&&n>=2&&n<=1000000&&factors(n).length===1;}
function floorRoot(n){if(!Number.isSafeInteger(n)||n<0||n>1000000)throw RangeError('Limite inválido');let k=Math.floor(Math.sqrt(n));while((k+1)*(k+1)<=n)k++;while(k*k>n)k--;return k;}
function trials(n){if(!Number.isSafeInteger(n)||n<2||n>1000000)throw RangeError('Limite inválido');return Array.from({length:Math.max(0,floorRoot(n)-1)},(_,i)=>i+2).filter(prime).map(p=>({p,r:n%p}));}
function factorAnswer(s,n){const parts=s.trim().replace(/[×·xX]/g,'*').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\s+/g,'').split('*');if(!parts.length||parts.length>30)return false;let a=[];for(const t of parts){const m=/^([1-9]\d*)(?:\^([1-9]\d*))?$/.exec(t);if(!m)return false;const p=Number(m[1]),k=Number(m[2]||1);if(!prime(p)||k>20)return false;for(let i=0;i<k;i++)a.push(p);}return a.sort((a,b)=>a-b).join(',')===factors(n).join(',');}
function euclid(ps){if(!Array.isArray(ps)||!ps.length||new Set(ps).size!==ps.length||!ps.every(prime))throw Error('Selecione primos distintos');let product=1;for(const p of ps){if(product>Math.floor(999999/p))throw RangeError('O produto mais 1 deve ser menor ou igual a 1000000.');product*=p;}const n=product+1;return {n,factors:factors(n),rests:ps.map(p=>n%p)};}
const api={factors,prime,floorRoot,trials,factorAnswer,euclid};if(typeof module==='object'&&module.exports)module.exports=api;else root.ARTMath=api;
})(typeof globalThis==='object'?globalThis:this);
