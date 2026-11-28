import { test, expect } from '@playwright/test';
import { spawn } from 'node:child_process';
let server;
test.beforeAll(async()=>{server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{stdio:'ignore'});for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:8765/')).ok)return}catch{}await new Promise(r=>setTimeout(r,200));}throw Error('Local server unavailable');});
test.afterAll(()=>server?.kill());
const base='http://127.0.0.1:8765/';
test('portal: routes, themes, languages and all dispersion values',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base);
 await expect(page.locator('#cards a')).toHaveCount(8);
 for(const lang of ['en','es','pt']){await page.locator('#lang').selectOption(lang);await expect(page.locator('html')).toHaveAttribute('lang',lang==='pt'?'pt-BR':lang);}
 for(const f of [0.5,1,2,3]){await page.locator('#spread').fill(String(f));await expect(page.locator('#mean')).toHaveText('10');const v=Number((await page.locator('#variance').textContent()).replace(',','.'));expect(v).toBeCloseTo(20*f*f/3,1);}
 await page.locator('#theme').click();await expect(page.locator('html')).toHaveAttribute('data-theme','light');await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 await page.locator('#cards a[href="notebook.html#m3"]').click();await expect(page.locator('#m3')).toBeVisible();await expect(page.locator('html')).toHaveAttribute('data-theme','light');expect(errors).toEqual([]);
});
test('notebook: HQ, answers, stats and graphs',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'notebook.html#hq-section');
 await expect(page.locator('.mission-card')).toHaveCount(8);
 for(let i=0;i<6;i++){await page.locator('.hq-pill').nth(i).click();await expect(page.locator('.hq-progress')).toHaveText((i+1)+' / 6');await expect(page.locator('.hq-svg-frame svg')).toBeVisible();await page.locator('.hq-challenge-box button').first().click();await expect(page.locator('#hq-feedback')).not.toBeEmpty();}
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
 await page.setViewportSize({width,height:900});for(const file of ['index.html','notebook.html']){await page.goto(base+file);await expect(page.locator('h1')).toBeVisible();await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+2);await page.screenshot({path:'test-results/'+file+'-'+width+'.png',fullPage:false});}
});
