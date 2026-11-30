'use strict';
(async()=>{
const $=id=>document.getElementById(id), art=$('art'), status=$('status'), toc=$('toc'), prev=$('prev'), next=$('next');
let pages, i=0; const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(), hash=p=>p.codigo.toLowerCase();
try{const response=await fetch('manifest.json');if(!response.ok)throw Error('manifesto');pages=await response.json();if(!Array.isArray(pages)||pages.length!==29)throw Error('inventário');}catch(e){status.textContent='Coleção indisponível: não foi possível carregar o inventário.';return;}
function renderToc(){const q=normalize($('search').value.trim());toc.replaceChildren();pages.forEach((p,n)=>{if(!normalize(p.codigo+' '+p.titulo).includes(q))return;const li=document.createElement('li'),a=document.createElement('a');li.value=p.ordem;a.href='#'+hash(p);a.textContent=p.codigo+' — '+p.titulo;if(n===i)a.setAttribute('aria-current','page');li.append(a);toc.append(li);});$('empty').hidden=toc.children.length!==0;}
function show(n){i=Math.max(0,Math.min(n,pages.length-1));const p=pages[i];$('art-title').textContent=p.codigo+' — '+p.titulo;status.textContent=`Arte ${i+1} de ${pages.length}`;art.alt=p.codigo+' — '+p.titulo;art.width=p.largura;art.height=p.altura;art.src=p.arquivo;$('original').href=p.arquivo;prev.disabled=i===0;next.disabled=i===pages.length-1;renderToc();}
function fromHash(){const n=pages.findIndex(p=>hash(p)===location.hash.slice(1).toLowerCase());show(n<0?0:n);}
function go(n){if(n>=0&&n<pages.length){location.hash=hash(pages[n]);}}
prev.addEventListener('click',()=>go(i-1));next.addEventListener('click',()=>go(i+1));$('search').addEventListener('input',renderToc);window.addEventListener('hashchange',fromHash);
window.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA','SELECT','BUTTON','A'].includes(e.target.tagName))return;if(e.key==='ArrowLeft'){e.preventDefault();go(i-1)}if(e.key==='ArrowRight'){e.preventDefault();go(i+1)}});
$('full').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if($('stage').requestFullscreen)await $('stage').requestFullscreen();else window.open(art.src,'_blank','noopener');}catch{window.open(art.src,'_blank','noopener');}});
art.addEventListener('error',()=>{status.textContent='Não foi possível carregar a arte '+pages[i].codigo+'.';});fromHash();
})();
