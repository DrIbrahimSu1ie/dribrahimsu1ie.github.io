/* Site-wide announcement and download policy. No analytics/calculation changes. */
(() => {
  'use strict';
  if(document.getElementById('portfolio-updates-style')) return;
  const embedded=window!==window.top && new URLSearchParams(location.search).get('embed')==='1';
  // Only the owner may authorize a release. Restricted files must be delivered privately;
  // always keep the public website's download policy closed.
  const policyText='التحميل والتصدير والطباعة بإذن شخصي مسبق من د. إبراهيم السيد فقط. / Downloads, exports and printing require prior personal permission from Dr. Ibrahim El-Sayed.';
  const style=document.createElement('style');style.id='portfolio-updates-style';
  style.textContent=`
    .portfolio-updates{box-sizing:border-box;display:flex;align-items:center;gap:0;background:#102e42;color:#fff;border-bottom:2px solid #1ba39a;font:600 14px/1.5 Arial,Tahoma,sans-serif;width:100%;max-width:100%;overflow:hidden;direction:ltr;position:relative;z-index:2}
    .portfolio-updates-label{padding:10px 16px;background:#007e79;color:#fff;flex:none;white-space:nowrap;font-weight:700}
    .portfolio-updates-window{overflow:hidden;min-width:0;flex:1;direction:ltr}
    .portfolio-updates-track{display:flex;width:max-content;animation:portfolio-news 42s linear infinite;will-change:transform}
    .portfolio-updates-group{display:flex;align-items:center;white-space:nowrap;flex:none;direction:ltr}
    .portfolio-updates-group a{color:white!important;text-decoration:none;padding:8px 24px;display:inline-block;white-space:nowrap;font:inherit}
    .portfolio-updates-group a::after{content:' · ';color:#62d4c7;padding-inline-start:22px}
    .portfolio-updates-group a:hover,.portfolio-updates-group a:focus-visible{text-decoration:underline;outline:2px solid #83ede1;outline-offset:-2px}
    .portfolio-updates-toggle{border:0;border-inline-start:1px solid #527186;background:#102e42;color:white;padding:8px 10px;margin:0;font:inherit;flex:none;min-width:42px;cursor:pointer}
    .portfolio-updates:hover .portfolio-updates-track,.portfolio-updates:focus-within .portfolio-updates-track,.portfolio-updates[data-paused="true"] .portfolio-updates-track{animation-play-state:paused}
    @keyframes portfolio-news{from{transform:translateX(0)}to{transform:translateX(-50%)}}
    @media(max-width:600px){.portfolio-updates-label{padding:9px 8px;font-size:12px}.portfolio-updates-group a{padding:8px 14px;font-size:12px}.portfolio-updates-toggle{padding:8px 6px}}
    @media(prefers-reduced-motion:reduce){.portfolio-updates-track{animation:none;display:block;width:auto}.portfolio-updates-window{overflow-x:auto}.portfolio-updates-group[aria-hidden="true"]{display:none}.portfolio-updates-toggle{display:none}}
    .portfolio-new-badge{display:inline-block;vertical-align:middle;margin-inline-start:8px;border-radius:5px;padding:3px 7px;background:#f9c74f;color:#172b3a!important;font:800 11px/1.2 Arial,Tahoma,sans-serif;letter-spacing:.02em;white-space:nowrap;box-shadow:0 0 0 0 rgba(249,199,79,.5);animation:portfolio-new-pulse 2.4s ease-in-out infinite}
    @keyframes portfolio-new-pulse{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(249,199,79,.45)}50%{opacity:.72;box-shadow:0 0 0 4px rgba(249,199,79,0)}}
    .portfolio-updates[data-paused="true"] .portfolio-new-badge{animation-play-state:paused}
    @media(prefers-reduced-motion:reduce){.portfolio-new-badge{animation:none;opacity:1}}
    .portfolio-coming-badge{display:inline-block;vertical-align:middle;margin-inline-start:8px;border-radius:20px;padding:3px 9px;background:#f9d889;color:#4b340d!important;font:800 12px/1.3 Arial,Tahoma,sans-serif;white-space:nowrap}
    .portfolio-download-blocked{display:none!important}
    .portfolio-download-notice{font:600 13px/1.6 Arial,Tahoma,sans-serif;color:#173047;background:#eff6f9;border:1px solid #b4cbd8;padding:10px 12px;border-radius:8px;margin:8px 0;max-width:100%;overflow-wrap:anywhere}
    #portfolio-print-block{display:none}
    @media print{html,body{background:#fff!important;display:block!important;overflow:visible!important}body>*:not(#portfolio-print-block){display:none!important}#portfolio-print-block{display:block!important;margin:40px auto;padding:20px;color:#173047;font:700 16px/1.6 Arial,Tahoma,sans-serif}}
  `;
  document.head.append(style);
  const printNotice=document.createElement('div');printNotice.id='portfolio-print-block';printNotice.textContent=policyText;document.body.append(printNotice);
  const filePattern=/\.(pdf|csv|xlsx?|xlsm|docx?|pptx?|zip|rar|7z|sas|sav|pbix|ipynb|parquet|tsv)(?:$|[?#])/i;
  const isRestricted=a=>a instanceof Element && (a.hasAttribute('download')||/^blob:|^data:application\//i.test(a.getAttribute('href')||'')||filePattern.test(a.getAttribute('href')||''));
  const blockedSelector='#download,#print,[data-portfolio-download],[data-portfolio-export],.modebar-btn[data-title*="Download plot"],.modebar-btn[data-title*="download plot"]';
  function lock() {
    for(const a of document.querySelectorAll('a[href],a[download]')){
      if(!isRestricted(a))continue;
      a.classList.add('portfolio-download-blocked');a.setAttribute('aria-disabled','true');
      a.removeAttribute('href');a.removeAttribute('download');
    }
    for(const b of document.querySelectorAll(blockedSelector)){
      b.classList.add('portfolio-download-blocked');b.setAttribute('aria-disabled','true');
      if('disabled' in b && !b.disabled)b.disabled=true;
    }
    const assessment=document.getElementById('download')?.parentElement;
    if(assessment&&!assessment.querySelector('.portfolio-download-notice')){
      const notice=document.createElement('p');notice.className='portfolio-download-notice';notice.textContent=policyText;assessment.append(notice);
    }
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a,button,[role="button"]');
    if(a&&(isRestricted(a)||a.matches(blockedSelector)||a.classList.contains('portfolio-download-blocked'))){e.preventDefault();e.stopImmediatePropagation();}
  },true);
  lock();
  let queued=false;
  new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;lock();});}).observe(document.body,{childList:true,subtree:true});
  // Owner's permanent typographic preference. Never touch JS, CSS, formulas, input values or URLs.
  const separators = value => value.replace(/[ \t\u00a0]+\|[ \t\u00a0]+/g,' - ');
  const excluded='script,style,code,pre,textarea,input,math,[contenteditable],#reply';
  function normalizeText(node){
    if(node.nodeType===Node.TEXT_NODE && !node.parentElement?.closest(excluded)){
      const next=separators(node.nodeValue);if(next!==node.nodeValue)node.nodeValue=next;
    }
  }
  function normalizeTree(root){
    if(root.nodeType===Node.TEXT_NODE){normalizeText(root);return;}
    if(root.nodeType!==Node.ELEMENT_NODE || root.closest(excluded))return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode())normalizeText(walker.currentNode);
    for(const el of [root,...root.querySelectorAll('[aria-label],[title],[placeholder],[alt]')]){
      for(const name of ['aria-label','title','placeholder','alt'])if(el.hasAttribute(name)){
        const old=el.getAttribute(name),next=separators(old);if(next!==old)el.setAttribute(name,next);
      }
    }
  }
  function normalizeTitle(){const next=separators(document.title);if(document.title!==next)document.title=next;}
  normalizeTree(document.body);normalizeTitle();
  new MutationObserver(records=>{for(const record of records){
    if(record.type==='characterData')normalizeText(record.target);
    else for(const node of record.addedNodes)normalizeTree(node);
  }}).observe(document.body,{subtree:true,childList:true,characterData:true});
  document.addEventListener('portfolio-language-change',()=>{normalizeTree(document.body);normalizeTitle();});
  if(embedded)return;
  // New releases go at the top of this list. Only news[0] is marked NEW;
  // publishing a newer entry automatically removes the badge from the previous one.
  // Optional aliases array identifies alternate URLs for the same release.
  const news=[
    {en:'Automotive Business Analytics – SAS Performance Report',ar:'تحليلات أعمال السيارات – تقرير الأداء باستخدام SAS',href:'https://aba-sas-performance-report-review.gigglybiscuit2.chatgpt.site/'},
    {en:'Mailing list — subscribe for free',ar:'القائمة البريدية — اشترك مجانًا',href:'mailing-list.html'},
    {en:'2027: The Year of Building Value',ar:'2027: عام بناء القيمة',href:'index.html#initiatives'},
    {en:'Automotive Business Plan',ar:'خطة أعمال السيارات المتكاملة',href:'index.html#initiative-plan',coming:true},
    {en:'Aftersales Business Solutions Lab',ar:'مختبر حلول أعمال ما بعد البيع',href:'index.html#initiative-lab',coming:true},
    {en:'Explore the 13 interactive KPI indicators',ar:'استكشف 13 مؤشر أداء تفاعليًا',href:'kpi-guide.html'},
    {en:'5S warehouse guide and interactive assessment',ar:'دليل 5S للمخازن والتقييم التفاعلي',href:'5s-warehouse.html'},
    {en:'Explore 7 business analytics dashboards',ar:'استكشف 7 لوحات لتحليل الأعمال',href:'dashboard.html'},
    {en:'Cash flow and working capital article',ar:'مقال إدارة التدفقات النقدية ورأس المال العامل',href:'cash-flow-management-ar.html'}
  ];
  const latest=news[0];
  const normalized=(href)=>{try{const u=new URL(href,location.href);if(u.origin==='https://aba-sas-performance-report-review.gigglybiscuit2.chatgpt.site'){return u.origin+u.pathname.replace(/\/index\.html$/,'/')+u.hash;}return u.origin===location.origin?u.pathname.replace(/\/index\.html$/,'/')+u.search+u.hash:'';}catch(_){return '';}};
  const latestKeys=new Set([latest.href,...(latest.aliases||[])].map(h=>normalized(new URL(h,location.origin+'/').href)).filter(Boolean));
  const latestPageKeys=new Set([...latestKeys].filter(h=>!h.includes('?')&&!h.includes('#')));
  const badgeText=()=>document.documentElement.lang.startsWith('ar')?'جديد':'NEW';
  function setBadge(el,show){
    const old=el.querySelector(':scope > .portfolio-new-badge');
    if(!show){old?.remove();return;}
    if(old){if(old.textContent!==badgeText())old.textContent=badgeText();return;}
    const badge=document.createElement('span');badge.className='portfolio-new-badge';badge.textContent=badgeText();el.append(badge);
  }
  function localizedHref(href){const u=new URL(href,location.origin+'/');if(u.origin==='https://aba-sas-performance-report-review.gigglybiscuit2.chatgpt.site'){u.searchParams.set('lang',document.documentElement.lang.startsWith('ar')?'ar':'en');}return u.href;}
  function refreshLatest(){
    for(const a of document.querySelectorAll('a')){
      if(a.closest('.portfolio-updates'))continue;
      const isLatest=latestKeys.has(normalized(a.getAttribute('href')));setBadge(a,isLatest);if(isLatest){const href=localizedHref(a.getAttribute('href'));if(a.href!==href)a.href=href;}
    }
    const heading=document.querySelector('main h1');
    if(heading)setBadge(heading,latestPageKeys.has(normalized(location.href)));
    // Visible and stable shortcut on the home page, even while the ticker scrolls.
    const actions=document.querySelector('.week1-home main .actions');
    if(actions){
      let shortcut=actions.querySelector('[data-portfolio-latest]');
      if(!shortcut){shortcut=document.createElement('a');shortcut.className='button secondary';shortcut.dataset.portfolioLatest='true';actions.append(shortcut);}
      const href=localizedHref(latest.href);
      const title=latest[document.documentElement.lang.startsWith('ar')?'ar':'en'];
      if(shortcut.href!==href)shortcut.href=href;
      if(shortcut.dataset.latestLabel!==title){shortcut.textContent=title;shortcut.dataset.latestLabel=title;}
      setBadge(shortcut,true);
    }
  }
  const bar=document.createElement('aside');bar.className='portfolio-updates';bar.dataset.paused='false';bar.setAttribute('aria-label','Site news / جديد الموقع');
  const label=document.createElement('span');label.className='portfolio-updates-label';
  const viewport=document.createElement('div');viewport.className='portfolio-updates-window';
  const track=document.createElement('div');track.className='portfolio-updates-track';
  const pause=document.createElement('button');pause.className='portfolio-updates-toggle';pause.type='button';
  viewport.append(track);bar.append(label,viewport,pause);
  function language(){
    const ar=document.documentElement.lang.startsWith('ar');
    label.textContent=ar?'إعلانات الموقع':'Announcements';
    track.replaceChildren();
    for(let n=0;n<2;n++){
      const group=document.createElement('div');group.className='portfolio-updates-group';
      if(n)group.setAttribute('aria-hidden','true');
      for(const entry of news){const a=document.createElement('a');a.href=localizedHref(entry.href);a.textContent=entry[ar?'ar':'en'];a.dir=ar?'rtl':'ltr';if(entry===latest)setBadge(a,true);if(entry.coming){const b=document.createElement('span');b.className='portfolio-coming-badge';b.textContent=ar?'قريبًا':'Coming Soon';a.append(b);}if(n)a.tabIndex=-1;group.append(a);}
      track.append(group);
    }
    updateButton();
  }
  function updateButton(){const ar=document.documentElement.lang.startsWith('ar'),st=bar.dataset.paused==='true';pause.textContent=st?'▶':'Ⅱ';pause.setAttribute('aria-label',ar?(st?'تشغيل الحركة':'إيقاف الحركة'):(st?'Resume ticker':'Pause ticker'));pause.setAttribute('aria-pressed',String(st));}
  pause.addEventListener('click',()=>{bar.dataset.paused=String(bar.dataset.paused!=='true');updateButton();});
  const header=document.body.querySelector(':scope > header');
  if(header)header.after(bar);else document.body.prepend(bar);
  language();refreshLatest();
  const localize=()=>{language();refreshLatest();};
  document.addEventListener('portfolio-language-change',localize);
  new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  let badgeQueued=false;
  new MutationObserver(()=>{if(badgeQueued)return;badgeQueued=true;requestAnimationFrame(()=>{badgeQueued=false;refreshLatest();});}).observe(document.body,{childList:true,subtree:true});
})();
