/* Site identity and print attribution — Dr. Ibrahim El-Sayed. */
(() => {
  if (document.getElementById('portfolio-owner-style')) return;
  const embed = window !== window.top && new URLSearchParams(location.search).get('embed') === '1';
  const site = 'https://dribrahimsu1ie.github.io/';
  const css = document.createElement('style');
  css.id = 'portfolio-owner-style';
  css.textContent = `
    #portfolio-owner-byline,#portfolio-owner-rights{box-sizing:border-box;color:#173047;background:#f0f6f9;border:1px solid #b4cbd8;border-inline-start:4px solid #147ca5;padding:12px 16px;margin:16px auto;max-width:1100px;font:14px/1.65 Arial,Tahoma,sans-serif;overflow-wrap:anywhere;text-align:center;direction:ltr}
    #portfolio-owner-byline{max-width:none;margin:12px 0}
    #portfolio-owner-rights{width:calc(100% - 32px);margin:24px auto 32px}
    #portfolio-owner-byline strong,#portfolio-owner-rights strong{font-weight:700;color:#173047}
    #portfolio-owner-rights p{margin:8px 0;color:#173047;line-height:1.65;text-align:start}
    #portfolio-owner-byline a,#portfolio-owner-rights a{color:#005c83;text-decoration:underline;font:inherit}
    #portfolio-owner-byline .owner-url,#portfolio-owner-rights .owner-url{display:block;direction:ltr;text-align:center}
    .portfolio-owner-mark{position:relative!important}
    .portfolio-owner-mark::after{content:"Dr. Ibrahim El-Sayed";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-20deg);font:700 clamp(12px,2.3vw,27px)/1 Arial,sans-serif;color:rgba(49,85,109,.16);white-space:nowrap;pointer-events:none;z-index:4}
    .portfolio-owner-visual::before{content:"Dr. Ibrahim El-Sayed · dribrahimsu1ie.github.io";position:absolute;left:0;right:0;bottom:2px;text-align:center;font:600 clamp(8px,1.2vw,10px)/1.2 Arial,sans-serif;color:#31556d;pointer-events:none;z-index:4;overflow:hidden}
    .portfolio-owner-caption{display:block;font:600 11px/1.5 Arial,Tahoma,sans-serif;color:#31556d;padding:5px 4px;text-align:center;direction:ltr;overflow-wrap:anywhere}
    .portfolio-owner-caption a{color:inherit}
    .portfolio-owner-mobile-credit{display:none}
    @media screen and (max-width:600px){
      .portfolio-owner-caption{display:none}
      .portfolio-owner-mobile-credit{display:block;box-sizing:border-box;max-width:100%;font:600 11px/1.5 Arial,Tahoma,sans-serif;color:#31556d;padding:5px 4px;text-align:center;direction:ltr;white-space:normal;overflow-wrap:anywhere}
      .portfolio-owner-mobile-credit a{color:inherit}
      table.portfolio-owner-mark::after{left:min(50%,calc((100vw - 76px)/2));font-size:16px}
    }
    @media print{.portfolio-owner-mark::after{color:rgba(49,85,109,.22)!important;print-color-adjust:exact}.portfolio-owner-visual::before{color:#173047}}
    @media screen{#portfolio-owner-byline{display:none!important}}
    @page{margin:24mm 13mm 23mm;
      @top-center{content:"Dr. Ibrahim El-Sayed، Business Analytics\\A https://dribrahimsu1ie.github.io/";white-space:pre-wrap;font:700 9pt Arial,sans-serif;color:#173047;vertical-align:middle;border-bottom:0.5pt solid #809cae}
      @bottom-center{content:"© 2026 Dr. Ibrahim El-Sayed — All rights reserved، جميع الحقوق محفوظة\\A No unauthorized reproduction or distribution • " "Page " counter(page);white-space:pre-wrap;font:8pt Arial,sans-serif;color:#173047;vertical-align:middle;border-top:0.5pt solid #809cae}
    }
    @media print{
      #portfolio-chat,#portfolio-language-switch,.portfolio-language-switch{display:none!important}
      #portfolio-owner-byline,#portfolio-owner-rights{background:#fff!important;color:#000!important;border:1pt solid #555!important;box-shadow:none!important;break-inside:avoid;width:100%;max-width:none;margin:10pt 0;padding:8pt;display:block!important}
      #portfolio-owner-rights p,#portfolio-owner-byline strong,#portfolio-owner-rights strong,#portfolio-owner-byline a,#portfolio-owner-rights a{color:#000!important}
      #portfolio-owner-rights{font-size:9pt}
      #portfolio-owner-byline{font-size:10pt}
    }`;
  document.head.append(css);
  if (!document.querySelector('meta[name="author"]')) {
    const meta=document.createElement('meta');meta.name='author';meta.content='Dr. Ibrahim El-Sayed';document.head.append(meta);
  }
  const existingRights=document.getElementById('portfolio-owner-rights');
  if (!existingRights && !document.getElementById('portfolio-owner-byline')) {
  const byline=document.createElement('aside');
  byline.id='portfolio-owner-byline';
  if(embed)byline.classList.add('owner-embed');
  byline.setAttribute('aria-label','Author and website identity، هوية المؤلف والموقع');
  byline.innerHTML='<strong>د. إبراهيم السيد، Dr. Ibrahim El-Sayed</strong><br>الموقع المهني لتحليل الأعمال، Business Analytics <a class="owner-url" href="'+site+'">'+site+'</a>';
  const heading=document.querySelector('article h1')||document.querySelector('main h1')||document.querySelector('header h1');
  const main=document.querySelector('main');
  if(heading)heading.after(byline);else if(main)main.prepend(byline);else document.body.prepend(byline);
  const rights=document.createElement('aside');
  rights.id='portfolio-owner-rights';
  rights.setAttribute('aria-label','Copyright and intellectual property، حقوق النشر والملكية الفكرية');
  rights.innerHTML='<strong>© 2026 د. إبراهيم السيد، Dr. Ibrahim El-Sayed — جميع الحقوق محفوظة، All rights reserved.</strong><p lang="ar" dir="rtl">لا يجوز إعادة نشر أو نسخ أو توزيع أو تداول أي جزء من المحتوى الأصلي لهذا الموقع، بما في ذلك المقالات والتقارير والأدوات التفاعلية والمواد التحليلية، دون الحصول على إذن كتابي مسبق من صاحب الموقع، مع مراعاة الاستثناءات التي يجيزها القانون. وتظل حقوق المواد والمراجع المملوكة لأطراف أخرى محفوظة لأصحابها.</p><p lang="en" dir="ltr">No original content from this website, including articles, reports, interactive tools and analytical materials, may be reproduced, republished, distributed or circulated without the prior written permission of the website owner, except as permitted by applicable law. Third-party materials and references remain the property of their respective rights holders.</p><strong>Dr. Ibrahim El-Sayed، Business Analytics</strong><a class="owner-url" href="'+site+'">'+site+'</a>';
  const footer=document.querySelector('footer');if(footer)footer.after(rights);else document.body.append(rights);
  }
  // Attribution is presentation-only. No calculator formulas or data changed.
  // Dynamic tables/charts are branded again after re-rendering.
  const visualSelector='#chart,#bars,.js-plotly-plot';
  const mobileCredits=new Map();
  function mark(){
    for(const [table,credit] of mobileCredits){if(!table.isConnected){credit.remove();mobileCredits.delete(table);}}
    for (const table of document.querySelectorAll('table')) {
      table.classList.add('portfolio-owner-mark');
      const caption=table.caption||table.createCaption();
      if(!caption.querySelector('.portfolio-owner-caption')){
        const credit=document.createElement('span');
        credit.className='portfolio-owner-caption';
        credit.append('Dr. Ibrahim El-Sayed · ');
        const link=document.createElement('a');link.href=site;link.textContent='dribrahimsu1ie.github.io';
        credit.append(link,' · © '+new Date().getFullYear()+' All rights reserved.');
        caption.append(credit);
      }
      if(!mobileCredits.has(table)){
        const copy=caption.querySelector('.portfolio-owner-caption').cloneNode(true);
        copy.className='portfolio-owner-mobile-credit';
        let target=table;
        for(let p=table.parentElement;p&&p!==document.body;p=p.parentElement){
          if(/auto|scroll|hidden/.test(getComputedStyle(p).overflowX)){target=p;break;}
          if(p.matches('section,article,main'))break;
        }
        target.before(copy);
        mobileCredits.set(table,copy);
      }
    }
    // Miniature homepage graphs are real SVGs: put attribution inside the SVG.
    for (const svg of document.querySelectorAll('#projects #cards svg,#cards svg')) {
      if(svg.querySelector('.portfolio-owner-svg-credit')) continue;
      const ns='http://www.w3.org/2000/svg', box=svg.viewBox.baseVal;
      if(!box.width||!box.height) continue;
      const credit=document.createElementNS(ns,'g');credit.setAttribute('class','portfolio-owner-svg-credit');credit.setAttribute('pointer-events','none');
      const text=document.createElementNS(ns,'text');
      const x=box.x+box.width/2,y=box.y+box.height/2;
      for(const [k,v] of Object.entries({x,y,'text-anchor':'middle','font-size':14,'font-family':'Arial,sans-serif','font-weight':'700',fill:'#31556d',opacity:.30,transform:'rotate(-20 '+x+' '+y+')'}))text.setAttribute(k,v);
      text.textContent='Dr. Ibrahim El-Sayed';credit.append(text);svg.append(credit);
    }
    for (const visual of document.querySelectorAll(visualSelector)) {
      if (visual.closest('.portfolio-owner-visual') && !visual.classList.contains('portfolio-owner-visual')) continue;
      visual.classList.add('portfolio-owner-mark','portfolio-owner-visual');
    }
  }
  mark();
  let pending=false;
  const observer=new MutationObserver(()=>{
    if(pending)return;
    pending=true;
    requestAnimationFrame(()=>{pending=false;mark();});
  });
  observer.observe(document.body,{childList:true,subtree:true});
  document.addEventListener('portfolio-language-change',mark);
  window.addEventListener('beforeprint',mark);
})();