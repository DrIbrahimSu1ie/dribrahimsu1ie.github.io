/* Site identity and print attribution — Dr. Ibrahim ElSayed. */
(() => {
  if (document.getElementById('portfolio-owner-rights')) return;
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
    @media screen{#portfolio-owner-byline.owner-embed{display:none}}
    @page{margin:24mm 13mm 23mm;
      @top-center{content:"Dr. Ibrahim ElSayed | Business Analytics\\A https://dribrahimsu1ie.github.io/";white-space:pre-wrap;font:700 9pt Arial,sans-serif;color:#173047;vertical-align:middle;border-bottom:0.5pt solid #809cae}
      @bottom-center{content:"© 2026 Dr. Ibrahim ElSayed — All rights reserved | جميع الحقوق محفوظة\\A No unauthorized reproduction or distribution • " "Page " counter(page);white-space:pre-wrap;font:8pt Arial,sans-serif;color:#173047;vertical-align:middle;border-top:0.5pt solid #809cae}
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
    const meta=document.createElement('meta');meta.name='author';meta.content='Dr. Ibrahim ElSayed';document.head.append(meta);
  }
  const byline=document.createElement('aside');
  byline.id='portfolio-owner-byline';
  if(embed)byline.classList.add('owner-embed');
  byline.setAttribute('aria-label','Author and website identity | هوية المؤلف والموقع');
  byline.innerHTML='<strong>د. إبراهيم السيد | Dr. Ibrahim ElSayed</strong><br>الموقع المهني لتحليل الأعمال | Business Analytics <a class="owner-url" href="'+site+'">'+site+'</a>';
  const heading=document.querySelector('article h1')||document.querySelector('main h1')||document.querySelector('header h1');
  const main=document.querySelector('main');
  if(heading)heading.after(byline);else if(main)main.prepend(byline);else document.body.prepend(byline);
  const rights=document.createElement('aside');
  rights.id='portfolio-owner-rights';
  rights.setAttribute('aria-label','Copyright and intellectual property | حقوق النشر والملكية الفكرية');
  rights.innerHTML='<strong>© 2026 د. إبراهيم السيد | Dr. Ibrahim ElSayed — جميع الحقوق محفوظة | All rights reserved.</strong><p lang="ar" dir="rtl">لا يجوز إعادة نشر أو نسخ أو توزيع أو تداول أي جزء من المحتوى الأصلي لهذا الموقع، بما في ذلك المقالات والتقارير والأدوات التفاعلية والمواد التحليلية، دون الحصول على إذن كتابي مسبق من صاحب الموقع، مع مراعاة الاستثناءات التي يجيزها القانون. وتظل حقوق المواد والمراجع المملوكة لأطراف أخرى محفوظة لأصحابها.</p><p lang="en" dir="ltr">No original content from this website, including articles, reports, interactive tools and analytical materials, may be reproduced, republished, distributed or circulated without the prior written permission of the website owner, except as permitted by applicable law. Third-party materials and references remain the property of their respective rights holders.</p><strong>Dr. Ibrahim ElSayed | Business Analytics</strong><a class="owner-url" href="'+site+'">'+site+'</a>';
  const footer=document.querySelector('footer');if(footer)footer.after(rights);else document.body.append(rights);
})();