import { test, expect } from '@playwright/test';
import { spawn } from 'node:child_process';
let server;
test.beforeAll(async()=>{server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:8765/')).ok)return}catch{}await new Promise(r=>setTimeout(r,200));}throw Error('Local server unavailable');});
test.afterAll(()=>server?.kill());
const base='http://127.0.0.1:8765/';
test('portal: routes, themes, languages and all dispersion values',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'estatistica.html');
 await expect(page.locator('#cards a')).toHaveCount(8);
 for(const lang of ['en','es','pt']){await page.locator('#lang').selectOption(lang);await expect(page.locator('html')).toHaveAttribute('lang',lang==='pt'?'pt-BR':lang);}
 for(const f of [0.5,1,2,3]){await page.locator('#spread').fill(String(f));await expect(page.locator('#mean')).toHaveText('10');const v=Number((await page.locator('#variance').textContent()).replace(',','.'));expect(v).toBeCloseTo(20*f*f/3,1);}
 await page.locator('#theme').click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 await page.locator('#cards a[href="notebook.html#m3"]').click();await expect(page.locator('#m3')).toBeVisible();await expect(page.locator('html')).toHaveAttribute('data-theme','light');expect(errors).toEqual([]);
});
test('notebook: HQ, answers, stats and graphs',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'notebook.html#hq-section');
 await expect(page.locator('.mission-card')).toHaveCount(8);
 for(let i=0;i<6;i++){await page.locator('.hq-pill').nth(i).click();await expect(page.locator('.hq-progress')).toHaveText((i+1)+' / 6');await expect(page.locator('.hq-svg-frame img')).toBeVisible();await expect.poll(()=>page.locator('.hq-svg-frame img').evaluate(x=>x.naturalWidth)).toBe(1296);await page.locator('.hq-challenge-box button').first().click();await expect(page.locator('#hq-feedback')).not.toBeEmpty();}
 await page.locator('#ymin-slider').fill('40');await expect(page.locator('#ymin-val')).toHaveText('40');await expect(page.locator('#scale-verdict')).toContainText('3:1');
 await page.locator('#m3 button[onclick="setTravelOutlier(19)"]').click();await expect(page.locator('#travel-stats-grid')).toContainText('3.21');
 for(const n of [100,1000,10000]){await page.locator('button[onclick="runDiceSim('+n+')"]').click();await expect(page.locator('#dice-sim-out svg rect')).toHaveCount(6);}
 for(const [n,pct] of [[1,'68.27%'],[2,'95.45%'],[3,'99.73%']]){await page.locator('button[onclick="drawNormalCurve('+n+')"]').click();await expect(page.locator('#normal-svg-box')).toContainText(pct);}
 await page.locator('button[onclick="toggleScatterOutlier(true)"]').click();await expect(page.locator('#scatter-svg-box')).toContainText('0.556');
 const sol=page.locator('button[aria-controls]').first();await sol.click();await expect(sol).toHaveAttribute('aria-expanded','true');
 await page.locator('#ui-btn-legal').click();await expect(page.locator('#legal-modal')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#legal-modal')).not.toBeVisible();
 for(const l of ['en','es','pt']){await page.locator('.lang-btn[data-lang="'+l+'"]').click();await expect(page.locator('.mission-card')).toHaveCount(8);}
 expect(errors).toEqual([]);
});
for(const width of [360,768,1440])test('layout '+width,async({page})=>{
 await page.setViewportSize({width,height:900});for(const file of ['estatistica.html','notebook.html']){await page.goto(base+file);await expect(page.locator('h1')).toBeVisible();await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+2);await page.screenshot({path:'test-results/'+file+'-'+width+'.png',fullPage:false});}
});

test('WEB-09 labs: controls, translations and mathematical invariants',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'estatistica.html');
 await expect(page.locator('#cards .tile-art svg')).toHaveCount(7);await expect.poll(()=>page.locator('#cards .tile-art img').evaluate(x=>x.naturalWidth)).toBe(1296);
 await page.locator('nav a[href="laboratorios.html"]').click();
 await expect(page.locator('.experiment')).toHaveCount(4);
 await page.locator('#last').fill('50');await expect(page.locator('#read-0')).toContainText('15,75');await expect(page.locator('#read-0')).toContainText('13');
 await page.locator('#n').fill('100');await expect(page.locator('#read-1')).toContainText('0,05');
 await page.locator('#bp').fill('0.5');await expect(page.locator('#read-2')).toContainText('Σ P(X=k) = 1');
 await page.locator('#y').fill('9');await expect(page.locator('#read-3')).toContainText('0,5558');
 await page.locator('.exp-question summary').first().click();await expect(page.locator('.exp-question').first()).toHaveAttribute('open','');
 for(const l of ['en','es','pt']){await page.locator('#lang').selectOption(l);await expect(page.locator('.experiment')).toHaveCount(4);}
 for(const w of [360,768,1440]){await page.setViewportSize({width:w,height:900});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);await page.screenshot({path:'test-results/laboratorios-'+w+'.png'});}
 expect(errors).toEqual([]);
});

test('WEB-HQ-02: original artwork, fourteen challenges and responsive reader',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'estatistica.html');
 await page.locator('#cards a[href="plantao.html"]').click();await expect(page.locator('#chapters button')).toHaveCount(6);
 const answers=[[],[0,1,2,0],[0,1,2],[0,1,2],[0,1,2],[0]];let count=0;
 for(let i=0;i<6;i++){await page.locator('#chapters button').nth(i).click();await expect.poll(()=>page.locator('#art').evaluate(x=>x.complete?x.naturalWidth:0)).toBe(1296);await expect(page.locator('.question')).toHaveCount(answers[i].length);
 for(let j=0;j<answers[i].length;j++){const q=page.locator('.question').nth(j),a=answers[i][j];await q.locator('button').nth((a+1)%3).click();await expect(q.locator('.feedback')).toContainText('Tente novamente');await q.locator('button').nth(a).click();await expect(page.locator('#progress')).toHaveAttribute('value',String(++count));}}
 await expect(page.locator('#done')).toBeVisible();await page.reload();await expect(page.locator('#progress')).toHaveAttribute('value','14');
 await page.goto(base+'notebook.html#hq-section');await page.locator('.hq-pill').nth(3).click();await page.locator('.hq-svg-frame a').first().click();await expect(page.locator('#title')).toContainText('4 / 6');
 for(const w of [360,768,1440]){await page.setViewportSize({width:w,height:900});await page.locator('#chapters button').nth(1).click();await expect.poll(()=>page.locator('#art').evaluate(x=>x.complete?x.naturalWidth:0)).toBe(1296);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);await page.screenshot({path:'test-results/plantao-original-'+w+'.png'});await page.locator('#zoom').click();await expect(page.locator('#stage')).toHaveClass(/zoom/);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);await page.locator('#zoom').click();}
 page.once('dialog',d=>d.accept());await page.locator('#reset').click();await expect(page.locator('#progress')).toHaveAttribute('value','0');expect(errors).toEqual([]);
});

test('WEB-11 arena: hints, independent answers, review and persistence',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'estatistica.html');await page.locator('nav a[href="arena.html"]').click();
 await expect(page.locator('#challenge-list button')).toHaveCount(12);
 await page.locator('#options button').nth(0).click();await expect(page.locator('#count-solved')).toHaveText('1 / 12');
 await page.locator('#next').click();await page.locator('#hint').click();await expect(page.locator('#hints li')).toHaveCount(1);await page.locator('#options button').nth(1).click();await expect(page.locator('#count-assisted')).toHaveText('1 / 12');
 await page.locator('#next').click();await page.locator('#solution').click();await expect(page.locator('#explanation')).toBeVisible();await page.locator('#options button').nth(2).click();await expect(page.locator('#count-solved')).toHaveText('1 / 12');await expect(page.locator('#count-viewed')).toHaveText('1 / 12');
 await page.reload();await expect(page.locator('#count-attempted')).toHaveText('3 / 12');await expect(page.locator('#explanation')).toBeVisible();
 await page.locator('#levels button').nth(3).click();await expect(page.locator('#challenge-list button')).toHaveCount(4);
 for(const l of ['en','es','pt']){await page.locator('#lang').selectOption(l);await expect(page.locator('#challenge-list button')).toHaveCount(4);}
 for(const w of [360,768,1440]){await page.setViewportSize({width:w,height:900});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);await page.screenshot({path:'test-results/arena-'+w+'.png'});}
 expect(errors).toEqual([]);
});

test('WEB-12 teacher and WEB-13 computing resources',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'estatistica.html');
 await page.locator('nav a[href="professores.html"]').click();await expect(page.locator('.teacher-plan')).toHaveCount(7);await expect(page.locator('.teacher-key article')).toHaveCount(43);
 await page.locator('.teacher-key summary').first().click();await expect(page.locator('.teacher-key article').first()).toBeVisible();
 await page.goto(base+'computacao.html');await expect(page.locator('.compute-card')).toHaveCount(5);
 for(const c of await page.locator('.compute-card').all()){await c.getByRole('button',{name:'Wolfram Language',exact:true}).click();await expect(c.locator('a[download]')).toHaveAttribute('href',/\.wl$/);await c.getByRole('button',{name:'Python',exact:true}).click();await expect(c.locator('a[download]')).toHaveAttribute('href',/\.py$/);}
 for(const l of ['en','es','pt']){await page.locator('#lang').selectOption(l);await expect(page.locator('.compute-card')).toHaveCount(5);}
 for(const w of [360,768,1440]){await page.setViewportSize({width:w,height:900});for(const f of ['computacao.html','professores.html']){await page.goto(base+f);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);await page.screenshot({path:'test-results/'+f+'-'+w+'.png'});}}
 expect(errors).toEqual([]);
});


test('WEB-ORIGEM-03: founding art, original dimensions and responsive layout',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const routes=[['estatistica.html',[['F01',1632,2176]]],['notebook.html#m1',[['F02',2304,1536],['F04',2304,1536],['F07',2304,1536],['F12',2304,1536]]],['computacao.html',[['F12',2304,1536]]]];
 for(const [route,figures] of routes){await page.goto(base+route);
  for(const [id,w,h] of figures){const fig=page.locator('[data-origin="'+id+'"]');await expect(fig).toHaveCount(1);await expect(fig).toBeVisible();await expect.poll(()=>fig.locator('img').evaluate(i=>[i.naturalWidth,i.naturalHeight])).toEqual([w,h]);await expect(fig.locator('a')).toHaveAttribute('target','_blank');}
  for(const w of [360,768,1440]){await page.setViewportSize({width:w,height:900});for(const [id] of figures){const fig=page.locator('[data-origin="'+id+'"]');await fig.scrollIntoViewIfNeeded();await fig.locator('img').evaluate(async i=>{await i.decode();if(!i.complete||!i.naturalWidth)throw Error('Original image not decoded');});await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));expect(await fig.evaluate(e=>e.scrollWidth<=e.clientWidth+2)).toBeTruthy();await page.screenshot({path:'test-results/origem-'+route.split('.')[0]+'-'+id+'-'+w+'.png'});}expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);}
 }
 await page.goto(base+'estatistica.html');for(const lang of ['en','es','pt']){await page.locator('#lang').selectOption(lang);const fig=page.locator('[data-origin="F01"]');await expect(fig.locator('figcaption [lang="'+lang+'"]')).toBeVisible();await expect.poll(()=>fig.locator('img').evaluate(i=>i.alt===i.getAttribute('data-alt-'+document.documentElement.lang.slice(0,2)))).toBeTruthy();}
 expect(errors).toEqual([]);
});


test('WEB-ORIGEM-04: scientific and historical figures, credits and responsive layout',async({page})=>{
 test.setTimeout(90000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const figures=[['F03','m2',1565,806],['F05','m2',1565,690],['F06','m2',806,638],['F08','m3',1565,763],['F09','m3',1565,787],['F10','m4',1565,825],['F11','m5',1566,806]];
 await page.goto(base+'notebook.html#m2');
 for(const [id,m,w,h] of figures){const f=page.locator('#'+m+' [data-origin="'+id+'"]');await expect(f).toHaveCount(1);await expect(f).toBeVisible();await expect.poll(()=>f.locator('img').evaluate(i=>[i.naturalWidth,i.naturalHeight])).toEqual([w,h]);await expect(f.locator('a').first()).toHaveAttribute('href',/^fig-/);}
 await expect(page.locator('[data-origin="F06"] [lang="pt"] a')).toHaveAttribute('href','https://commons.wikimedia.org/wiki/File:Coxcomb.jpg');
 for(const lang of ['en','es','pt']){await page.locator('.lang-btn[data-lang="'+lang+'"]').click();for(const [id] of figures){const f=page.locator('[data-origin="'+id+'"]');await expect(f.locator('figcaption [lang="'+lang+'"]')).toBeVisible();await expect.poll(()=>f.locator('img').evaluate(i=>i.alt===i.getAttribute('data-alt-'+document.documentElement.lang.slice(0,2)))).toBeTruthy();}}
 for(const w of [360,768,1440]){await page.setViewportSize({width:w,height:900});for(const [id] of figures){const f=page.locator('[data-origin="'+id+'"]');await f.scrollIntoViewIfNeeded();await f.locator('img').evaluate(async i=>{await i.decode();if(!i.complete||!i.naturalWidth)throw Error('Image not decoded');});await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));expect(await f.evaluate(e=>e.scrollWidth<=e.clientWidth+2)).toBeTruthy();await page.screenshot({path:'test-results/origem-science-'+id+'-'+w+'.png'});}expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);}
 expect(errors).toEqual([]);
});


test('WEB-ORIGEM-05: founding teacher manual, original coverage and responsive layout',async({page})=>{
 test.setTimeout(90000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'professores.html');
 await expect(page.locator('.teacher-plan')).toHaveCount(7);
 await expect(page.locator('.teacher-key article')).toHaveCount(43);
 await page.locator('a[href="manual-professor.html"]').click();
 await expect(page.locator('.manual-lesson')).toHaveCount(12);
 await expect(page.locator('#principios ul:not(.manual-prep) li')).toHaveCount(8);
 await expect(page.locator('.manual-mediation')).toHaveCount(6);
 await expect(page.locator('.manual-inclusion')).toHaveCount(6);
 await expect(page.locator('.manual-intervention')).toHaveCount(8);
 await expect(page.locator('.manual-rubric')).toHaveCount(4);
 await expect(page.locator('.manual-rubric dd')).toHaveCount(16);
 await expect(page.locator('.manual-answer-group')).toHaveCount(6);
 await expect(page.locator('.manual-answer')).toHaveCount(29);
 await expect(page.locator('.manual-prep li')).toHaveCount(6);
 await expect(page.locator('.manual-references li')).toHaveCount(10);
 await expect(page.locator('.manual-references a')).toHaveCount(9);
 for(const d of await page.locator('.manual-answer-group').all()){await d.locator('summary').click();await expect(d.locator('.manual-answer').first()).toBeVisible();}
 await page.locator('#manual-theme').click();const theme=await page.locator('html').getAttribute('data-theme');await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
 for(const w of [360,768,1440]){await page.setViewportSize({width:w,height:900});for(const id of ['principios','aulas','mediacao','inclusao','intervencoes','avaliacao','gabarito','fontes']){const f=page.locator('#'+id);await f.scrollIntoViewIfNeeded();await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));await page.screenshot({path:'test-results/manual-'+id+'-'+w+'.png'});if(id==='gabarito'){const g=page.locator('.manual-answer-group').first();await g.locator('summary').click();await g.locator('.manual-answer').first().scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/manual-gabarito-expandido-'+w+'.png'});await g.locator('summary').click();}}expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);}
 expect(errors).toEqual([]);
});


test('WEB-ORIGEM-06: founding library, catalogue, filters and resource links',async({page})=>{
 test.setTimeout(90000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'estatistica.html');await expect(page.locator('#cards a')).toHaveCount(8);await page.locator('a[href="biblioteca.html"]').first().click();
 await expect(page.locator('.bib-book')).toHaveCount(2);await expect(page.locator('.bib-figure')).toHaveCount(12);
 for(const [cat,n] of [['Arte',5],['Ciência',6],['História',1],['Todas',12]]){await page.locator('#bib-filter').selectOption(cat);await expect(page.locator('.bib-figure:visible')).toHaveCount(n);await expect(page.locator('#bib-count')).toHaveText(n+' figuras');}
 const cards=await page.locator('.bib-figure').all();for(const c of cards){await c.locator('img').evaluate(async i=>{await i.decode();if(!i.naturalWidth)throw Error('Missing figure');});const href=await c.locator('a').first().getAttribute('href');expect((await page.request.get(base+href)).ok()).toBeTruthy();}
 await expect(page.locator('.bib-book a[href="notebook.html"]')).toHaveCount(1);await expect(page.locator('.bib-book a[href="manual-professor.html"]')).toHaveCount(1);
 await page.locator('#bib-theme').click();const theme=await page.locator('html').getAttribute('data-theme');await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
 for(const w of [360,768,1440]){await page.setViewportSize({width:w,height:900});for(const id of ['obras','acervo','genealogia']){const f=page.locator('#'+id);await f.scrollIntoViewIfNeeded();await f.locator('img').evaluateAll(async imgs=>Promise.all(imgs.map(i=>i.decode())));await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));await page.screenshot({path:'test-results/biblioteca-'+id+'-'+w+'.png'});}expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);}
 expect(errors).toEqual([]);
});


test('WEB-ORIGEM-06C: paginated reading, zoom and actual PDF downloads',async({page})=>{
 test.setTimeout(120000);
 const crypto=await import('node:crypto'), fs=await import('node:fs/promises');
 const manifestResponse=await page.request.get(base+'manifesto-paginas.json');
 expect(manifestResponse.ok()).toBeTruthy();
 const manifest=await manifestResponse.json();expect(manifest).toHaveLength(31);
 const files=[['estudante','Lupa_nos_Dados_Ebook_do_Estudante_final.pdf',21,'a1ee69be925c98a4dc14c7e3e373567b71ab1317'],['professor','Lupa_nos_Dados_Manual_do_Professor_final.pdf',10,'f4f76f887aac3806f28b915c565a2fdda02d0c93']];
 await page.goto(base+'biblioteca.html');await expect(page.locator('#acesso-gratuito')).toBeVisible();
 for(const [id,file,n,sha] of files){
 const response=await page.request.get(base+file);expect(response.ok()).toBeTruthy();const body=await response.body();expect(body.subarray(0,5).toString()).toBe('%PDF-');
 const gitHash=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');expect(gitHash(body)).toBe(sha);
 const card=page.locator('.bib-pdf[data-pdf="'+file+'"]');await expect(card.locator('.bib-read')).toBeVisible();
 const [download]=await Promise.all([page.waitForEvent('download'),card.locator('.bib-download').click()]);expect(download.suggestedFilename()).toBe(file);expect(gitHash(await fs.readFile(await download.path()))).toBe(sha);
 await card.locator('.bib-read').click();const img=page.locator('.bib-page-img'),sel=page.locator('.bib-page'),prev=page.locator('.bib-prev'),next=page.locator('.bib-next'),zoom=page.locator('.bib-zoom');
 const verify=async p=>{const name='leitura-'+id+'-'+String(p).padStart(2,'0')+'.webp';const record=manifest.find(x=>x.name===name);expect(record).toBeTruthy();await expect(img).toHaveAttribute('src',name);await expect(img).toBeVisible();await expect(page.locator('.bib-page-status')).toHaveText('Página '+p+' de '+n);expect(await img.evaluate(i=>[i.naturalWidth,i.naturalHeight])).toEqual([record.width,record.height]);const resp=await page.request.get(base+name);expect(resp.ok()).toBeTruthy();expect(crypto.createHash('sha256').update(await resp.body()).digest('hex')).toBe(record.sha256);};
 await verify(1);await expect(prev).toBeDisabled();await next.click();await verify(2);await prev.click();await verify(1);
 for(let p=2;p<=n;p++){await sel.selectOption(String(p));await verify(p);}await expect(next).toBeDisabled();
 for(const w of [360,768,1440]){await page.setViewportSize({width:w,height:900});await sel.selectOption('1');await verify(1);await img.scrollIntoViewIfNeeded();await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await page.screenshot({path:'test-results/leitura-'+id+'-'+w+'.png'});await zoom.click();await expect(zoom).toHaveAttribute('aria-pressed','true');expect(await img.evaluate(i=>i.getBoundingClientRect().width)).toBeGreaterThan(1000);await zoom.click();await expect(zoom).toHaveAttribute('aria-pressed','false');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);}
 await page.goto(base+'biblioteca.html');
 }
});


test('WEB-HQ-LUPA-07: integrity and all 12 pages',async({page})=>{
 test.setTimeout(120000);
 const crypto=await import('node:crypto');
 const dir='assets/hq-lupa/volume-01/';
 const m=await (await page.request.get(base+dir+'manifesto.json')).json();
 expect(m.volume).toBe(1);expect(m.paginas).toHaveLength(12);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'hq-lupa-volume-01.html');const img=page.locator('#lupa-image'),sel=page.locator('#lupa-page');
 await expect(sel.locator('option')).toHaveCount(12);await expect(page.locator('#lupa-prev')).toBeDisabled();
 for(const [j,p] of m.paginas.entries()){
 expect(p.pagina).toBe(j);expect(p.arquivo).toBe(j===0?'capa.webp':'pagina-'+String(j).padStart(2,'0')+'.webp');
 const r=await page.request.get(base+dir+p.arquivo);expect(r.ok()).toBeTruthy();const b=await r.body();expect(b.length).toBe(p.bytes_webp);expect(crypto.createHash('sha256').update(b).digest('hex')).toBe(p.sha256_webp);
 await sel.selectOption(String(j));await expect(img).toHaveAttribute('src',dir+p.arquivo);await expect(img).toBeVisible();await expect.poll(()=>img.evaluate(i=>[i.naturalWidth,i.naturalHeight])).toEqual([p.largura,p.altura]);await expect(page.locator('#lupa-progress')).toHaveJSProperty('value',j+1);
 }
 await expect(page.locator('#lupa-next')).toBeDisabled();await page.locator('#lupa-prev').click();await expect(sel).toHaveValue('10');await page.locator('#lupa-forward').click();await expect(sel).toHaveValue('11');await page.reload();await expect(sel).toHaveValue('11');await expect(img).toBeVisible();await page.locator('h1').click();await page.keyboard.press('ArrowLeft');await expect(sel).toHaveValue('10');expect(errors).toEqual([]);
});
for(const w of [360,768,1440])test('WEB-HQ-LUPA-07 reader layout '+w,async({page})=>{
 test.setTimeout(120000);await page.setViewportSize({width:w,height:900});await page.goto(base+'hq-lupa-volume-01.html');const img=page.locator('#lupa-image'),sel=page.locator('#lupa-page'),zoom=page.locator('#lupa-zoom');
 await expect(sel.locator('option')).toHaveCount(12);
 for(let j=0;j<12;j++){await sel.selectOption(String(j));await expect(img).toBeVisible();await img.evaluate(i=>i.decode());await img.scrollIntoViewIfNeeded();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);await page.screenshot({path:'test-results/lupa-p'+j+'-'+w+'.png'});}
 await zoom.click();await expect(zoom).toHaveAttribute('aria-pressed','true');expect(await img.evaluate(i=>i.getBoundingClientRect().width)).toBeGreaterThan(1000);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(w+2);await page.locator('#lupa-frame').scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/lupa-zoom-'+w+'.png'});await zoom.click();await expect(zoom).toHaveAttribute('aria-pressed','false');
 for(const id of ['lupa-trilhas','lupa-interesse']){await page.locator('#'+id).scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/'+id+'-'+w+'.png'});}
});
test('WEB-HQ-LUPA-07 downloads and pedagogical routes',async({page})=>{
 test.setTimeout(120000);const crypto=await import('node:crypto'),fs=await import('node:fs/promises');await page.goto(base+'hq-lupa-volume-01.html');await expect(page.locator('#lupa-page option')).toHaveCount(12);
 for(const [file,sha] of [['Lupa_nos_Dados_HQ_Volume_01.pdf','1e3eea7bb7b3bbe98cc3e2c7034ffeae7020f60a'],['Manual_do_Professor_HQ_Volume_01.pdf','4f7dbbb038c37184ebab532a884ed350d210cafa']]){
 const [d]=await Promise.all([page.waitForEvent('download'),page.locator('a[download][href="'+file+'"]').click()]);expect(d.suggestedFilename()).toBe(file);const b=await fs.readFile(await d.path());expect(b.subarray(0,5).toString()).toBe('%PDF-');expect(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')).toBe(sha);}
 await page.locator('[data-lupa-page="7"]').click();await expect(page.locator('#lupa-page')).toHaveValue('7');await page.locator('[data-lupa-page="1"]').click();await expect(page.locator('#lupa-page')).toHaveValue('1');
 const link=page.locator('#lupa-interesse a');await expect(link).toHaveAttribute('href',/^https:\/\/github\.com\/rubensvilhena-tech\/teoria-dos-numeros\/issues\/new\?/);await expect(page.locator('#lupa-interesse')).toContainText('pública');
 for(const route of ['estatistica.html','biblioteca.html']){await page.goto(base+route);await expect(page.locator('#hq-lupa-v1')).toBeVisible();}
 await page.goto(base+'professores.html#hq-lupa-docencia');await expect(page.locator('#hq-lupa-docencia')).toBeVisible();await page.goto(base+'laboratorios.html#lab-1');await expect(page.locator('#lab-1')).toBeVisible();await page.locator('a[href="hq-lupa-volume-01.html#pagina=11"]').click();await expect(page.locator('#lupa-page')).toHaveValue('11');
});
test('WEB-HQ-LUPA-07 fullscreen or explicit fallback',async({page})=>{
 await page.goto(base+'hq-lupa-volume-01.html');await expect(page.locator('#lupa-image')).toBeVisible();const b=page.locator('#lupa-full');
 if(await b.isEnabled()){await b.click();await expect.poll(()=>page.evaluate(()=>Boolean(document.fullscreenElement)||document.getElementById('lupa-status').textContent.includes('indisponível'))).toBeTruthy();if(await page.evaluate(()=>Boolean(document.fullscreenElement)))await b.click();}else expect(await page.evaluate(()=>typeof document.getElementById('lupa-reader').requestFullscreen)).toBe('undefined');
});
