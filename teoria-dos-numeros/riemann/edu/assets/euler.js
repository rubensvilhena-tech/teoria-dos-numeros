(function(root){'use strict';
function integer(n,min,max){if(!Number.isInteger(n)||n<min||n>max)throw RangeError('Informe um inteiro entre '+min+' e '+max+'.');return n;}
function exponent(s){if(!Number.isFinite(s)||s<=1||s>10)throw RangeError('Use 1 < s ≤ 10.');return s;}
function sum(n,s){integer(n,1,100000);exponent(s);let a=0,c=0;for(let k=1;k<=n;k++){const y=k**(-s)-c,t=a+y;c=(t-a)-y;a=t;}return a;}
function geometric(n,q=.5){integer(n,1,50);if(!Number.isFinite(q)||q<0||q>=1)throw RangeError('Use 0 ≤ q < 1.');let a=0;for(let k=1;k<=n;k++)a+=q**k;return {sum:a,limit:q/(1-q),tail:q**(n+1)/(1-q)};}
function harmonic(n){integer(n,1,100000);let a=0;for(let k=1;k<=n;k++)a+=1/k;return a;}
function primeList(y){integer(y,2,10000);const a=[];for(let p=2;p<=y;p++){let ok=true;for(let d=2;d*d<=p;d++)if(p%d===0){ok=false;break;}if(ok)a.push(p);}return a;}
function product(y,s){exponent(s);let log=0;for(const p of primeList(y))log-=Math.log1p(-(p**(-s)));return Math.exp(log);}
function bounds(n,s){const a=sum(n,s);return {sum:a,lower:a+(n+1)**(1-s)/(s-1),upper:a+n**(1-s)/(s-1)};}
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}
function rationalSum(n){integer(n,1,30);let a=0n,b=1n;for(let k=1n;k<=BigInt(n);k++){a=a*k*k+b;b=b*k*k;const g=gcd(a,b);a/=g;b/=g;}return [a.toString(),b.toString()];}
function rationalProduct(y){integer(y,2,100);let a=1n,b=1n;for(const p of primeList(y)){const q=BigInt(p)**2n;a*=q;b*=q-1n;const g=gcd(a,b);a/=g;b/=g;}return [a.toString(),b.toString()];}
function expansion(a,b){integer(a,0,8);integer(b,0,8);const terms=[];for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)terms.push({i,j,n:2**i*3**j});return terms.sort((x,y)=>x.n-y.n);}
const api={sum,geometric,harmonic,primeList,product,bounds,rationalSum,rationalProduct,expansion};if(typeof module==='object'&&module.exports)module.exports=api;else root.ARTEuler=api;
})(globalThis);
