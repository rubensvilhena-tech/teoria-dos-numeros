/* WEB-09: pure statistical functions, shared by the UI and automated tests. */
(function(root){
'use strict';
function stats(a){if(!a.length||a.some(x=>!Number.isFinite(x)))throw Error('Invalid data');const b=[...a].sort((x,y)=>x-y),n=b.length,m=b.reduce((s,x)=>s+x,0)/n,v=b.reduce((s,x)=>s+(x-m)**2,0)/n;return {mean:m,median:(b[Math.floor((n-1)/2)]+b[Math.floor(n/2)])/2,variance:v,sd:Math.sqrt(v)};}
function sample(n,p,rng=Math.random){if(!Number.isInteger(n)||n<1||!(p>=0&&p<=1))throw Error('Invalid parameters');let count=0;for(let j=0;j<n;j++)if(rng()<p)count++;return count/n;}
function sampling(n,p,reps,rng=Math.random){return Array.from({length:reps},()=>sample(n,p,rng));}
function binomial(n,p){if(!Number.isInteger(n)||n<1||!(p>=0&&p<=1))throw Error('Invalid parameters');let a=[1];for(let j=0;j<n;j++){const b=Array(a.length+1).fill(0);a.forEach((v,k)=>{b[k]+=v*(1-p);b[k+1]+=v*p});a=b;}return a;}
function correlation(points){const x=stats(points.map(p=>p[0])),y=stats(points.map(p=>p[1]));const cov=points.reduce((s,p)=>s+(p[0]-x.mean)*(p[1]-y.mean),0)/points.length;return {r:x.sd&&y.sd?cov/(x.sd*y.sd):null,slope:x.variance?cov/x.variance:null,intercept:x.variance?y.mean-cov/x.variance*x.mean:null};}
function rng(seed){let state=seed>>>0;return ()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};}
const api={stats,sample,sampling,binomial,correlation,rng};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LupaMath=api;
})(typeof globalThis!=='undefined'?globalThis:this);
