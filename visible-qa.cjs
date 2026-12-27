const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {PNG}=require('pngjs');
(async()=>{
 await fs.writeFile("qa-site-only.html","<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"portfolio-attribution\" content=\"site-only\"><meta name=\"author\" content=\"Guest author (QA example)\"><title>QA site-only</title></head><body><main><article><h1>Guest author attribution example</h1><p>Guest author (QA example), simulated content.</p><table><tr><th>Example</th></tr><tr><td>42</td></tr></table><div data-portfolio-visual style=\"height:120px\">Example chart</div></article></main><footer>Publication QA</footer><script defer src=\"site-identity.js?v=qa\"></script></body></html>");
 await fs.writeFile("qa-preserve.html","<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"portfolio-attribution\" content=\"preserve\"><meta name=\"author\" content=\"Guest author (QA example)\"><title>QA preserve</title></head><body><main><article><h1>Guest author attribution example</h1><p>Guest author (QA example), simulated content.</p><table><tr><th>Example</th></tr><tr><td>42</td></tr></table><div data-portfolio-visual style=\"height:120px\">Example chart</div></article></main><footer>Publication QA</footer><script defer src=\"site-identity.js?v=qa\"></script></body></html>");

 const browser=await chromium.launch({headless:true});
 try{
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true});
  await context.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8765/')?r.continue():r.request().url().startsWith('https://script.google.com/macros/s/')?r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({totalViews:1045,totalVisits:105,activeLast5Minutes:0})}):r.abort());
  const page=await context.newPage();
  for(const name of ['index.html','kpi-guide.html','fill-rate.html','dashboard.html','5s-warehouse.html','glossary.html','articles.html','cash-flow-management-ar.html','cash-flow-management-en.html','assistant.html','qa-site-only.html','qa-preserve.html']){
   await page.goto('http://127.0.0.1:8765/'+name);
   await page.waitForFunction(()=>!!window.portfolioAttribution);
   if(name==='qa-site-only.html'){
    assert.match(await page.locator('#portfolio-owner-rights').innerText(),/Original authors/);
    assert.doesNotMatch(await page.locator('#portfolio-owner-rights').innerText(),/Dr\. Ibrahim/);
    assert.equal(await page.locator('table').getAttribute('data-owner-watermark'),'Automotive Business Analytics');
    assert.equal(await page.locator('meta[name=author]').getAttribute('content'),'Guest author (QA example)');
   } else if(name==='qa-preserve.html'){
    assert.equal(await page.locator('.portfolio-owner-mark,#portfolio-owner-rights,.portfolio-print-watermark').count(),0);
   } else {
    await page.locator('#portfolio-owner-rights').waitFor();
    await page.waitForFunction(()=>[...document.querySelectorAll('table')].every(t=>t.classList.contains('portfolio-owner-mark')));
   }
   let result=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,tables:document.querySelectorAll('table').length,marks:document.querySelectorAll('.portfolio-owner-mark').length,rights:!!document.querySelector('#portfolio-owner-rights')}));
   assert.ok(result.scrollWidth<=result.viewport+2,JSON.stringify(result));
   if(name==='index.html'){
    await page.waitForFunction(()=>document.querySelector('#total-visits').textContent==='1,045');
    assert.ok(await page.locator('#view-label').isVisible());
    assert.ok(!(await page.locator('#visit-label').isVisible()));
    assert.equal(await page.locator('#view-label').innerText(),'Total page views');
    await page.locator('#portfolio-language button[data-lang=ar]').click();
    assert.equal(await page.locator('#view-label').innerText(),'إجمالي مشاهدات الصفحات');
    await page.locator('#portfolio-language button[data-lang=en]').click();
    assert.equal(await page.locator('#view-label').innerText(),'Total page views');
    assert.equal(await page.locator('#active-visitors').innerText(),'0');
    console.log('PASS live-contract counter English/Arabic',width);
   }
   if(name==='kpi-guide.html'||name==='fill-rate.html'){
    const chart=page.locator('#chart');
    const mark=chart.locator('.portfolio-owner-chart-stamp,.portfolio-owner-chart-overlay').first();
    await mark.waitFor({state:'visible'});
    assert.match(await mark.textContent(),/Dr\. Ibrahim El-Sayed/);
    assert.match(await mark.textContent(),/dribrahimsu1ie\.github\.io/);
    if(await chart.locator('svg .portfolio-owner-chart-stamp').count())assert.ok(await page.locator('#chart + .portfolio-owner-chart-credit').isVisible());
    const before=PNG.sync.read(await chart.screenshot({animations:'disabled'}));
    await mark.evaluate(el=>el.style.visibility='hidden');
    const after=PNG.sync.read(await chart.screenshot({animations:'disabled'}));
    await mark.evaluate(el=>el.style.removeProperty('visibility'));
    assert.equal(before.width,after.width); assert.equal(before.height,after.height);
    let changed=0;for(let i=0;i<before.data.length;i+=4){if(Math.abs(before.data[i]-after.data[i])+Math.abs(before.data[i+1]-after.data[i+1])+Math.abs(before.data[i+2]-after.data[i+2])>25)changed++}
    assert.ok(changed>40,'watermark does not materially change rendered chart pixels: '+changed);
    console.log('PASS rendered watermark pixels',width,name,changed);
   }
   if(name==='kpi-guide.html'){
    await page.getByRole('textbox',{name:'Sales M',exact:true}).fill('1530');
    assert.match(await page.locator('#result').innerText(),/645/);
    await page.getByRole('textbox',{name:'Sales M',exact:true}).fill('153');
    assert.match(await page.locator('#result').innerText(),/415\.5/);
    await page.locator('#chart svg .portfolio-owner-chart-stamp').first().waitFor({state:'visible'});
   }
   if(name==='5s-warehouse.html'){
    await page.locator('#demo').click();
    assert.match(await page.locator('#total').innerText(),/63\.3%/);
    const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#download').click()]);
    const contents=await fs.readFile(await download.path(),'utf8');
    assert.match(contents,/Dr\. Ibrahim El-Sayed/);
    assert.match(contents,/dribrahimsu1ie\.github\.io/);
    assert.match(contents,/63\.3/);
   }
   if(name==='dashboard.html'){
    for(const tab of ['Inventory','Demand Forecast','Purchasing','Sales & Profit','Cash Flow','Supplier Performance','Executive']){
     await page.getByRole('button',{name:tab,exact:true}).click();
     await page.waitForFunction(()=>document.querySelectorAll('.js-plotly-plot.portfolio-owner-visual').length===2&&document.querySelectorAll('.js-plotly-plot > .portfolio-owner-chart-overlay').length===2&&!!document.querySelector('table.portfolio-owner-mark'));
    }
   }
   console.log('PASS',width,name,JSON.stringify(result));
  }
  await context.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1;});
