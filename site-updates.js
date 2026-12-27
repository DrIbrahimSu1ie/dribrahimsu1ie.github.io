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
  if(embedded)return;
  // Once the private Google Form is configured, replace the first link and wording.
  const news=[
    {en:'Mailing list — registration opening soon',ar:'القائمة البريدية — التسجيل قريبًا',href:'mailing-list.html'},
    {en:'Explore the 13 interactive KPI indicators',ar:'استكشف 13 مؤشر أداء تفاعليًا',href:'kpi-guide.html'},
    {en:'5S warehouse guide and interactive assessment',ar:'دليل 5S للمخازن والتقييم التفاعلي',href:'5s-warehouse.html'},
    {en:'Explore 7 business analytics dashboards',ar:'استكشف 7 لوحات لتحليل الأعمال',href:'dashboard.html'},
    {en:'Cash flow and working capital article',ar:'مقال إدارة التدفقات النقدية ورأس المال العامل',href:'cash-flow-management-ar.html'}
  ];
  const bar=document.createElement('aside');bar.className='portfolio-updates';bar.dataset.paused='false';bar.setAttribute('aria-label','Site news / جديد الموقع');
  const label=document.createElement('span');label.className='portfolio-updates-label';
  const viewport=document.createElement('div');viewport.className='portfolio-updates-window';
  const track=document.createElement('div');track.className='portfolio-updates-track';
  const pause=document.createElement('button');pause.className='portfolio-updates-toggle';pause.type='button';
  viewport.append(track);bar.append(label,viewport,pause);
  function language(){
    const ar=document.documentElement.lang.startsWith('ar');
    label.textContent=ar?'جديد الموقع':'Latest updates';
    track.replaceChildren();
    for(let n=0;n<2;n++){
      const group=document.createElement('div');group.className='portfolio-updates-group';
      if(n)group.setAttribute('aria-hidden','true');
      for(const entry of news){const a=document.createElement('a');a.href=entry.href;a.textContent=entry[ar?'ar':'en'];a.dir=ar?'rtl':'ltr';if(n)a.tabIndex=-1;group.append(a);}
      track.append(group);
    }
    updateButton();
  }
  function updateButton(){const ar=document.documentElement.lang.startsWith('ar'),st=bar.dataset.paused==='true';pause.textContent=st?'▶':'Ⅱ';pause.setAttribute('aria-label',ar?(st?'تشغيل الحركة':'إيقاف الحركة'):(st?'Resume ticker':'Pause ticker'));pause.setAttribute('aria-pressed',String(st));}
  pause.addEventListener('click',()=>{bar.dataset.paused=String(bar.dataset.paused!=='true');updateButton();});
  const header=document.body.querySelector(':scope > header');
  if(header)header.after(bar);else document.body.prepend(bar);
  language();
  document.addEventListener('portfolio-language-change',language);
  new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
