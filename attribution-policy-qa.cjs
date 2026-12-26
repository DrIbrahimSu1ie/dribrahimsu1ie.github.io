const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true});
  await context.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8765/')?r.continue():r.abort());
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
   if(name==='kpi-guide.html'){
    await page.getByRole('textbox',{name:'Sales M',exact:true}).fill('1530');
    assert.match(await page.locator('#result').innerText(),/645/);
    await page.getByRole('textbox',{name:'Sales M',exact:true}).fill('153');
    assert.match(await page.locator('#result').innerText(),/415\.5/);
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
     await page.waitForFunction(()=>document.querySelectorAll('.js-plotly-plot.portfolio-owner-visual').length===2&&!!document.querySelector('table.portfolio-owner-mark'));
    }
   }
   console.log('PASS',width,name,JSON.stringify(result));
  }
  await context.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1;});
