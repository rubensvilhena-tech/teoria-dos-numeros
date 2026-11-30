(function(root){'use strict';
const max=1000000, sieve=new Uint8Array(max+1),counts=new Uint32Array(max+1),primes=[];
for(let p=2;p*p<=max;p++)if(!sieve[p])for(let j=p*p;j<=max;j+=p)sieve[j]=1;
for(let n=1;n<=max;n++){if(n>=2&&!sieve[n])primes.push(n);counts[n]=primes.length;}
function integer(n,min=0){if(!Number.isInteger(n)||n<min||n>max)throw RangeError('Informe um inteiro entre '+min+' e '+max+'.');return n;}
function pi(x){return counts[integer(x)];}
function interval(a,b){integer(a);integer(b);if(a>b)throw RangeError('O limite inicial deve ser menor ou igual ao final.');return primes.slice(a===0?0:pi(a-1),pi(b));}
function gaps(a,b){const p=interval(a,b);return p.slice(1).map((v,i)=>v-p[i]);}
function metrics(x){integer(x,2);const exact=pi(x),estimate=x/Math.log(x);return {x,exact,estimate,density:exact/x,relative:Math.abs(exact-estimate)/exact*100};}
function steps(x){integer(x,2);return [[0,0],...interval(2,x).flatMap((p,i)=>[[p,i],[p,i+1]]),[x,pi(x)]];}
const api={pi,interval,gaps,metrics,steps};if(typeof module==='object'&&module.exports)module.exports=api;else root.ARTDistribution=api;
})(globalThis);
