const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const br=await chromium.launch({headless:true,args:['--no-sandbox']});let count=0;
for(const width of [1280,390]){
 const page=await br.newPage({viewport:{width,height:850}});
 page.on('pageerror',e=>console.log('PAGE ERROR',e.message));
 for(const file of ['index.html','kpi-guide.html','fill-rate.html','5s-warehouse.html','dashboard.html','glossary.html','articles.html','cash-flow-management-ar.html','cash-flow-management-en.html','assistant.html','mailing-list.html']){
 await page.goto('http://127.0.0.1:8173/'+file); await page.locator('.portfolio-updates').waitFor({timeout:12000});
 const row=await page.evaluate(()=>({first:document.querySelector('.portfolio-updates-group a')?.href,scroll:document.documentElement.scrollWidth,viewport:innerWidth,marks:[...document.querySelectorAll('[data-owner-watermark]')].length,domain:[...document.querySelectorAll('[data-owner-watermark]')].every(x=>x.dataset.ownerWatermark.includes('\ndribrahimsu1ie.github.io')),svg:[...document.querySelectorAll('.portfolio-owner-chart-stamp')].every(x=>x.querySelectorAll('text')[1]?.textContent==='dribrahimsu1ie.github.io'),overlays:[...document.querySelectorAll('.portfolio-owner-chart-overlay')].every(x=>x.querySelector('small')?.textContent==='dribrahimsu1ie.github.io')}));
 assert(row.first.endsWith('mailing-list.html')); assert(row.domain&&row.svg&&row.overlays);
 await page.locator('.portfolio-updates-toggle').click();assert.equal(await page.locator('.portfolio-updates').getAttribute('data-paused'),'true');
 if(file==='5s-warehouse.html'){await page.locator('#demo').click();assert.equal(await page.locator('#total').innerText(),'63.3%');assert.equal(await page.locator('#download').isVisible(),false);assert.equal(await page.locator('#download').isEnabled(),false);assert.equal(await page.locator('#print').isVisible(),false);assert.equal(await page.locator('#print').isEnabled(),false);}
 if(file==='kpi-guide.html'){assert.ok((await page.locator('#chart').textContent()).includes('415.5'));assert.equal(await page.locator('#chart .portfolio-owner-chart-stamp').count(),1)}
 if(file==='dashboard.html'){assert.equal(await page.locator('.modebar-btn[data-title*="Download plot"]').count(),0);assert.ok(await page.locator('.portfolio-owner-chart-overlay').count()>=2)}
 if(file==='mailing-list.html'){assert.ok((await page.locator('main').innerText()).includes('Registration opening soon'));assert.equal(await page.locator('input[type=email]').count(),0)}
 await page.emulateMedia({media:'print'});assert.equal(await page.locator('#portfolio-print-block').isVisible(),true);assert.equal(await page.locator('header').isVisible(),false);await page.emulateMedia({media:'screen'});
 console.log('PASS',width,file,JSON.stringify(row));count++;
 }
 await page.close();}
 await br.close();console.log('PASS COUNT',count);
})().catch(e=>{console.error(e);process.exit(1)})
