/* Site identity and print attribution — Dr. Ibrahim El-Sayed. */
(() => {
  if (document.getElementById('portfolio-owner-style')) return;
  const embed = window !== window.top && new URLSearchParams(location.search).get('embed') === '1';
  const site = 'https://dribrahimsu1ie.github.io/';
  const siteName = 'Automotive Business Analytics';
  const domain = 'dribrahimsu1ie.github.io';
  const owner = 'Dr. Ibrahim El-Sayed';
  const year = new Date().getFullYear();
  const allowedModes = new Set(['owner','site-only','preserve']);
  const validMode = value => allowedModes.has(value) ? value : 'owner';
  const pageMode = validMode(document.querySelector('meta[name="portfolio-attribution"]')?.content);
  function modeFor(node) {
    return validMode(node?.closest?.('[data-portfolio-attribution]')?.getAttribute('data-portfolio-attribution') || pageMode);
  }
  function creditFor(mode) {
    return mode === 'owner' ? {mark:owner,credit:owner+' · '+domain+' · © '+year,rights:'© '+year+' '+owner+' · All rights reserved.'}
      : mode === 'site-only' ? {mark:siteName,credit:siteName+' · '+domain,rights:'Published on '+domain+' · Original authors retain their rights.'}
      : {mark:'',credit:'',rights:''};
  }
  const pageCredit=creditFor(pageMode);
  const watermarkText=mode=>creditFor(mode).mark+'\n'+domain;
  // One policy for screen, print and generated downloads. Existing author metadata
  // is not replaced; external authors must be named by the article itself.
  window.portfolioAttribution=Object.freeze({
    modeFor, creditFor, site, siteName, owner,
    csvRows(node) {
      const mode=modeFor(node);
      if(mode==='preserve')return [];
      if(mode==='site-only')return [['Published on',siteName],['Website',site],['Rights','Original authors retain their rights.']];
      return [['Author',owner],['Website',site],['Copyright','© '+year+' '+owner+'. All rights reserved. No unauthorized reproduction or distribution, except as permitted by law.']];
    }
  });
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
    .portfolio-owner-mark::after{content:attr(data-owner-watermark);position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-20deg);font:700 clamp(12px,2.3vw,27px)/1 Arial,sans-serif;color:rgba(25,65,92,.34);white-space:pre-line;text-align:center;line-height:1.25;direction:ltr;pointer-events:none;z-index:8}
    .portfolio-owner-visual::before{content:attr(data-owner-credit);position:absolute;left:0;right:0;bottom:2px;text-align:center;font:600 clamp(8px,1.2vw,10px)/1.2 Arial,sans-serif;color:#31556d;pointer-events:none;z-index:4;overflow:hidden}

    .portfolio-owner-svg-marked::after,.portfolio-owner-svg-marked::before{content:none!important}
    .portfolio-owner-chart-stamp{pointer-events:none;user-select:none}
    .portfolio-owner-chart-overlay{position:absolute!important;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-20deg);z-index:20;pointer-events:none;user-select:none;text-align:center;white-space:nowrap;font:700 clamp(13px,2.4vw,26px)/1.25 Arial,sans-serif;color:rgba(25,65,92,.47)}
    .portfolio-owner-chart-overlay small{display:block;font-size:.55em}
    .portfolio-owner-chart-stamp text{font-family:Arial,sans-serif;font-weight:700;fill:#19415c;opacity:.48;paint-order:stroke;stroke:#fff;stroke-width:.5;stroke-opacity:.35}
    .portfolio-owner-chart-credit{display:block!important;direction:ltr;text-align:center;font:600 11px/1.5 Arial,sans-serif;color:#31556d;padding:5px 2px;overflow-wrap:anywhere}
    .portfolio-owner-chart-credit a{color:#31556d}
    @media print{.portfolio-owner-chart-stamp text{opacity:.48}.portfolio-owner-chart-overlay{color:rgba(25,65,92,.47)!important;print-color-adjust:exact}}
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
    .portfolio-print-watermark{display:none}
    @media screen{#portfolio-owner-byline{display:none!important}body.portfolio-article #portfolio-owner-byline{display:block!important}}
    @media print{.portfolio-print-watermark{display:block;position:fixed;top:47%;left:50%;transform:translate(-50%,-50%) rotate(-25deg);color:rgba(49,85,109,.14);font:700 24pt Arial,sans-serif;white-space:pre-line;text-align:center;line-height:1.25;direction:ltr;pointer-events:none;z-index:100;print-color-adjust:exact}}
    .portfolio-article-mark::after{opacity:.55}
    .portfolio-image-mark{position:relative!important}
    .portfolio-image-mark::after{content:attr(data-owner-watermark);position:absolute;left:50%;top:40%;transform:translate(-50%,-50%) rotate(-20deg);font:700 clamp(12px,2.5vw,24px) Arial,sans-serif;color:rgba(255,255,255,.65);text-shadow:0 1px 3px #173047;pointer-events:none;white-space:pre-line;text-align:center;line-height:1.25;direction:ltr;z-index:2}
    @page{margin:24mm 13mm 23mm;
      @top-center{content:"${pageMode==="preserve"?"":pageCredit.credit}\\A ${pageMode==="preserve"?"":site}";white-space:pre-wrap;font:700 9pt Arial,sans-serif;color:#173047;vertical-align:middle;border-bottom:0.5pt solid #809cae}
      @bottom-center{content:"${pageMode==="preserve"?"":pageCredit.rights}\\A " "Page " counter(page);white-space:pre-wrap;font:8pt Arial,sans-serif;color:#173047;vertical-align:middle;border-top:0.5pt solid #809cae}
    }
    @media print{
      #portfolio-chat,#portfolio-language-switch,.portfolio-language-switch{display:none!important}
      #portfolio-owner-byline,#portfolio-owner-rights{background:#fff!important;color:#000!important;border:1pt solid #555!important;box-shadow:none!important;break-inside:avoid;width:100%;max-width:none;margin:10pt 0;padding:8pt;display:block!important}
      #portfolio-owner-rights p,#portfolio-owner-byline strong,#portfolio-owner-rights strong,#portfolio-owner-byline a,#portfolio-owner-rights a{color:#000!important}
      #portfolio-owner-rights{font-size:9pt}
      #portfolio-owner-byline{font-size:10pt}
    }`;
  document.head.append(css);
  if(pageMode!=='preserve'&&!document.querySelector('meta[name="publisher"]')){const meta=document.createElement('meta');meta.name='publisher';meta.content=siteName;document.head.append(meta);}
  if (pageMode==='owner' && !document.querySelector('meta[name="author"]')) {
    const meta=document.createElement('meta');meta.name='author';meta.content='Dr. Ibrahim El-Sayed';document.head.append(meta);
  }
  if(document.querySelector('article h1') || /5s-warehouse\.html$/.test(location.pathname))document.body.classList.add('portfolio-article');
  if(pageMode!=='preserve'){
    const printMark=document.createElement('div');printMark.className='portfolio-print-watermark';printMark.setAttribute('aria-hidden','true');printMark.textContent=watermarkText(pageMode);document.body.append(printMark);
  }
  const existingRights=document.getElementById('portfolio-owner-rights');
  if(pageMode!=='owner'){
    existingRights?.remove();document.getElementById('portfolio-owner-byline')?.remove();
  }
  if (pageMode!=='preserve' && (!existingRights || pageMode!=='owner') && !document.getElementById('portfolio-owner-byline')) {
  const byline=document.createElement('aside');
  byline.id='portfolio-owner-byline';
  if(embed)byline.classList.add('owner-embed');
  byline.setAttribute('aria-label','Author and website identity، هوية المؤلف والموقع');
  byline.innerHTML='<strong>د. إبراهيم السيد، Dr. Ibrahim El-Sayed</strong><br>الموقع المهني لتحليل الأعمال، Business Analytics <a class="owner-url" href="'+site+'">'+site+'</a>';
  if(pageMode==='site-only')byline.innerHTML='<strong>Published on '+siteName+'، نُشر على الموقع</strong><a class="owner-url" href="'+site+'">'+site+'</a>';
  const heading=document.querySelector('article h1')||document.querySelector('main h1')||document.querySelector('header h1');
  const main=document.querySelector('main');
  if(heading)heading.after(byline);else if(main)main.prepend(byline);else document.body.prepend(byline);
  const rights=document.createElement('aside');
  rights.id='portfolio-owner-rights';
  rights.setAttribute('aria-label','Copyright and intellectual property، حقوق النشر والملكية الفكرية');
  rights.innerHTML='<strong>© '+year+' د. إبراهيم السيد، Dr. Ibrahim El-Sayed — جميع الحقوق محفوظة، All rights reserved.</strong><p lang="ar" dir="rtl">لا يجوز إعادة نشر أو نسخ أو توزيع أو تداول أي جزء من المحتوى الأصلي لهذا الموقع، بما في ذلك المقالات والتقارير والأدوات التفاعلية والمواد التحليلية، دون الحصول على إذن كتابي مسبق من صاحب الموقع، مع مراعاة الاستثناءات التي يجيزها القانون. وتظل حقوق المواد والمراجع المملوكة لأطراف أخرى محفوظة لأصحابها.</p><p lang="en" dir="ltr">No original content from this website, including articles, reports, interactive tools and analytical materials, may be reproduced, republished, distributed or circulated without the prior written permission of the website owner, except as permitted by applicable law. Third-party materials and references remain the property of their respective rights holders.</p><strong>Dr. Ibrahim El-Sayed، Business Analytics</strong><a class="owner-url" href="'+site+'">'+site+'</a>';
  if(pageMode==='site-only')rights.innerHTML='<strong>Published on '+siteName+'، نُشر على الموقع</strong><p lang="ar" dir="rtl">حقوق المحتوى الأصلي محفوظة لمؤلفه أو لأصحاب الحقوق. النشر هنا لا يعني انتقال حقوق التأليف للموقع.</p><p lang="en" dir="ltr">Original authors and rights holders retain their rights. Publication here does not transfer authorship or ownership to the website.</p><a class="owner-url" href="'+site+'">'+site+'</a>';
  const footer=document.querySelector('footer');if(footer)footer.after(rights);else document.body.append(rights);
  }
  // Attribution is presentation-only. No calculator formulas or data changed.
  // Dynamic tables/charts are branded again after re-rendering.
  const visualSelector='#chart,#bars,.js-plotly-plot,[data-portfolio-visual]';
  function applyMark(element, className) {
    const mode=modeFor(element),credit=creditFor(mode);
    if(mode==='preserve')return false;
    element.classList.add(className);
    element.dataset.ownerWatermark=watermarkText(mode);
    element.dataset.ownerCredit=credit.credit;
    return true;
  }

  // Stamp native chart SVGs directly (not just a CSS pseudo-element).
  // Recreated charts receive the same stamp without touching their data.
  const ns='http://www.w3.org/2000/svg';
  function stampSvg(svg, mode) {
    if(mode==='preserve'||svg.querySelector('.portfolio-owner-chart-stamp'))return false;
    const box=svg.viewBox?.baseVal;
    if(!box?.width||!box.height)return false;
    const x=box.x+box.width/2,y=box.y+box.height/2;
    const fs=Math.max(12,Math.min(29,box.width*.052));
    const group=document.createElementNS(ns,'g');
    group.setAttribute('class','portfolio-owner-chart-stamp');group.setAttribute('pointer-events','none');
    group.setAttribute('transform','rotate(-20 '+x+' '+y+')');
    const add=(value,dy,size)=>{
      const text=document.createElementNS(ns,'text');
      for(const [k,v] of Object.entries({x,y:y+dy,'text-anchor':'middle','font-size':size}))text.setAttribute(k,v);
      text.textContent=value;group.append(text);
    };
    add(creditFor(mode).mark,0,fs);
    add(domain,fs*.85,fs*.55);
    svg.append(group);
    return true;
  }
  function addChartCredit(visual,mode){
    if(visual.nextElementSibling?.classList.contains('portfolio-owner-chart-credit'))return;
    const credit=document.createElement('div');
    credit.className='portfolio-owner-chart-credit';
    credit.append(creditFor(mode).mark,document.createElement('br'));
    const link=document.createElement('a');link.href=site;link.textContent=domain;
    credit.append(link,' · '+creditFor(mode).rights);
    visual.after(credit);
  }
  const mobileCredits=new Map();
  function mark(){
    for(const [table,credit] of mobileCredits){if(!table.isConnected){credit.remove();mobileCredits.delete(table);}}
    for (const table of document.querySelectorAll('table')) {
      if(!applyMark(table,'portfolio-owner-mark'))continue;
      const mode=modeFor(table),creditInfo=creditFor(mode);
      const caption=table.caption||table.createCaption();
      if(!caption.querySelector('.portfolio-owner-caption')){
        const credit=document.createElement('span');
        credit.className='portfolio-owner-caption';
        credit.append((mode==='owner'?owner:siteName),document.createElement('br'));
        const link=document.createElement('a');link.href=site;link.textContent='dribrahimsu1ie.github.io';
        credit.append(link,' · '+creditInfo.rights);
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
    // Homepage miniatures use the same embedded SVG watermark.
    for (const svg of document.querySelectorAll('#projects #cards svg,#cards svg')) {
      stampSvg(svg,modeFor(svg));
    }
    for(const figure of document.querySelectorAll('figure:has(img),[data-portfolio-image]')){
      // Illustrations with uncertain third-party ownership receive publisher credit only unless
      // the author explicitly identifies the image as original.
      if(modeFor(figure)==='preserve')continue;
      const mode=figure.closest('[data-portfolio-attribution]')?modeFor(figure):'site-only';
      figure.classList.add('portfolio-image-mark');figure.dataset.ownerWatermark=watermarkText(mode);
    }
    for(const article of document.querySelectorAll('article:has(h1),[data-portfolio-article]')){
      if(applyMark(article,'portfolio-owner-mark'))article.classList.add('portfolio-article-mark');
    }
    for (const visual of document.querySelectorAll(visualSelector)) {
      if (visual.closest('.portfolio-owner-visual') && !visual.classList.contains('portfolio-owner-visual')) continue;
      if(!applyMark(visual,'portfolio-owner-mark'))continue;
      visual.classList.add('portfolio-owner-visual');
      const mode=modeFor(visual);
      if(visual.matches('#chart') && visual.querySelector('svg')){
        for(const svg of visual.querySelectorAll('svg'))stampSvg(svg,mode);
        if(visual.querySelector('.portfolio-owner-chart-stamp')){
          visual.classList.add('portfolio-owner-svg-marked');
          addChartCredit(visual,mode);
        }
      }else{
        if(!visual.querySelector(':scope > .portfolio-owner-chart-overlay')){
          const overlay=document.createElement('div');
          overlay.className='portfolio-owner-chart-overlay';
          overlay.textContent=creditFor(mode).mark;
          const sub=document.createElement('small');sub.textContent=domain;overlay.append(sub);
          visual.append(overlay);
        }
        visual.classList.add('portfolio-owner-svg-marked');
      }
    }
  }
  mark();
  const updates=document.createElement('script');updates.src='site-updates.js?v=20261227-policy1';document.head.append(updates);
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
