(() => {
  const dictionaries = {"home":[["About","نبذة"],["Portfolio","الأعمال"],["Analytics projects","مشاريع التحليل"],["شروح","المصطلحات"],["/ Glossary",""],["Services","الخدمات"],["Ask the assistant","اسأل المساعد"],["Contact","تواصل"],["DR. IBRAHIM ELSAYED","د. إبراهيم السيد"],["Dr. Ibrahim ElSayed","د. إبراهيم السيد"],["Website visitor statistics","إحصاءات زيارات الموقع"],["Total visits","إجمالي الزيارات"],["Active visitors in the last 5 minutes","الزوار النشطون خلال آخر 5 دقائق"],["Visitor counts are temporarily unavailable.","عدادات الزيارة غير متاحة مؤقتًا."],["Automotive Business Analytics","تحليلات أعمال السيارات"],["Turning data into better business decisions.","تحليل البيانات لاتخاذ قرارات أفضل."],["Automotive Spare Parts Management · Inventory Optimization · Business Intelligence · Decision Support","إدارة قطع غيار السيارات · تحسين المخزون · ذكاء الأعمال · دعم القرار"],["Tools","الأدوات"],["Explore portfolio →","استعرض الأعمال ←"],["Connect with me","تواصل معي"],["Portrait of Dr. Ibrahim ElSayed","صورة د. إبراهيم السيد"],["Professional profile","الملف المهني"],["Experience meets analytics.","خبرة تشغيلية وتحليل بيانات"],["Automotive spare parts and supply chain management professional with over 30 years of experience. My focus combines operational management, inventory planning, procurement, pricing and ERP processes with business intelligence and analytical decision support. I am currently pursuing an MBA, with expected completion in 2027, and developing practical skills in advanced analytics and interactive applications.","متخصص في إدارة قطع غيار السيارات وسلاسل الإمداد بخبرة تزيد على 30 عامًا. يجمع عملي بين الإدارة التشغيلية وتخطيط المخزون والمشتريات والتسعير وعمليات ERP، وبين ذكاء الأعمال ودعم القرار بالتحليل. أدرس حاليًا ماجستير إدارة الأعمال، والمتوقع إتمامه في 2027، وأطوّر مهاراتي العملية في التحليل المتقدم والتطبيقات التفاعلية."],["Spare parts operations","عمليات قطع الغيار"],["Inventory planning","تخطيط المخزون"],["Demand forecasting","التنبؤ بالطلب"],["ERP & business intelligence","تخطيط موارد المؤسسة وذكاء الأعمال"],["Data confidentiality notice","إشعار سرية البيانات"],["Data Confidentiality & Disclaimer","سرية البيانات وإخلاء المسؤولية"],["The figures presented in this portfolio are simulated for demonstration and educational purposes. Actual confidential business data has been excluded to protect corporate confidentiality, commercial interests, and data privacy. These demonstrations do not represent the actual performance of any organization.","الأرقام في هذا الموقع تجريبية لأغراض العرض والتعليم. استُبعدت البيانات التجارية الفعلية السرية لحماية الخصوصية والمصالح التجارية. الأمثلة المعروضة لا تمثل الأداء الفعلي لأي مؤسسة."],["Interactive demonstrations","أمثلة تفاعلية"],["CarGo Automotive Analytics","تحليلات CarGo لقطاع السيارات"],["Fictional demonstration project using synthetic data. Not affiliated with an existing automotive company. Miniature charts are illustrative previews.","مشروع افتراضي للعرض ببيانات تجريبية، ولا يتبع أي شركة سيارات قائمة. الرسوم المصغّرة معاينات توضيحية."],["Live demonstration","عرض تفاعلي"],["Open dashboard →","افتح لوحة المعلومات ←"],["Executive Dashboard","لوحة الإدارة التنفيذية"],["Management KPIs and performance","مؤشرات الأداء الإدارية"],["Inventory Analytics","تحليل المخزون"],["Stock value, turnover and coverage","قيمة المخزون ودورانه وتغطيته"],["Demand Forecasting","التنبؤ بالطلب"],["Moving-average demand projection","توقع الطلب بالمتوسط المتحرك"],["Intelligent Purchasing","تخطيط المشتريات"],["Interactive replenishment calculator","حاسبة تفاعلية لإعادة التوريد"],["Sales & Profitability","المبيعات والربحية"],["Revenue and gross margin analysis","تحليل الإيرادات وهامش مجمل الربح"],["Cash Flow Management","إدارة التدفقات النقدية"],["13-week cash balance scenario","سيناريو الرصيد النقدي على مدى 13 أسبوعًا"],["Supplier Performance","أداء الموردين"],["Lead time and supplier scorecards","مهلة التوريد وتقييم الموردين"],["Applied learning","تطبيقات عملية"],["Analytics projects & development","مشاريع التحليل والتطوير"],["SAS Viya · Academic project","مشروع أكاديمي · SAS Viya"],["Sales Performance & Ranking","أداء المبيعات والترتيب"],["Multi-criteria evaluation of products, sales teams and regions; quarterly trends and sensitivity analysis.","تقييم المنتجات وفرق المبيعات والمناطق وفق عدة معايير، مع تحليل الاتجاهات الربعية والحساسية."],["Project files not yet published","ملفات المشروع لم تُنشر بعد"],["Power BI · Academic project","مشروع أكاديمي · Power BI"],["ByteBasket Marketplace","منصة ByteBasket"],["Marketplace performance, customer and product analytics, and interactive reporting.","تحليل أداء المنصة والعملاء والمنتجات، وإعداد تقارير تفاعلية."],["Streamlit · Learning in progress","تعلّم مستمر · Streamlit"],["Interactive Business Applications","تطبيقات أعمال تفاعلية"],["Exploring Python-based dashboards and decision-support applications for automotive operations.","استكشاف لوحات المعلومات وتطبيقات دعم القرار لقطاع السيارات باستخدام Python."],["External learning reference ↗","مرجع تعليمي خارجي ↗"],["Third-party demo; not my own work.","عرض توضيحي من جهة أخرى."],["Professional collaboration","التعاون المهني"],["Consulting & freelance focus","الاستشارات والعمل المستقل"],["Inventory & demand planning","تخطيط المخزون والطلب"],["Stock health, replenishment policies, availability and working capital analysis.","تحليل حالة المخزون وسياسات إعادة التوريد والتوافر ورأس المال العامل."],["Business intelligence","ذكاء الأعمال"],["KPI design, operational reporting and management dashboards.","تصميم مؤشرات الأداء والتقارير التشغيلية ولوحات الإدارة."],["Automotive decision support","دعم القرار في قطاع السيارات"],["Purchasing scenarios, pricing analysis, profitability and process improvement.","سيناريوهات الشراء وتحليل التسعير والربحية وتحسين العمليات."],["Connect","التواصل"],["Let's discuss your next project.","لنناقش مشروعك القادم."],["Open to professional collaboration in automotive operations and business analytics.","متاح للتعاون المهني في عمليات قطاع السيارات وتحليلات الأعمال."],["© 2026 Dr. Ibrahim ElSayed · Professional portfolio · Simulated data · Actual confidential business data not disclosed","© 2026 د. إبراهيم السيد · ملف أعمال مهني · بيانات تجريبية · البيانات الفعلية السرية غير معروضة"],["Dr. Ibrahim ElSayed | Business Analytics","د. إبراهيم السيد | تحليلات الأعمال"]],"dash":[["CarGo Automotive","CarGo للسيارات"],["CarGo Automotive | Spare Parts Analytics","CarGo | تحليلات قطع الغيار"],["Demonstration portfolio • Synthetic data • EGP • 2026","عرض توضيحي • بيانات تجريبية • جنيه مصري • 2026"],["Data Confidentiality Notice:","إشعار سرية البيانات:"],["All figures are simulated for demonstration and educational purposes. Actual confidential business data has been excluded to protect corporate confidentiality, commercial interests, and data privacy. These figures do not represent actual company performance.","الأرقام تجريبية لأغراض العرض والتعليم. استُبعدت البيانات التجارية الفعلية السرية لحماية الخصوصية والمصالح التجارية. هذه الأرقام لا تمثل الأداء الفعلي لأي شركة."],["Illustrative data only. Not actual company results. Forecasts and purchasing calculations are simplified teaching examples.","البيانات توضيحية. التوقعات وحسابات الشراء أمثلة تعليمية مبسطة."],["All","الكل"],["Branch","الفرع"],["Category","الفئة"],["Executive","الإدارة التنفيذية"],["Inventory","المخزون"],["Demand Forecast","توقع الطلب"],["Purchasing","المشتريات"],["Sales & Profit","المبيعات والربحية"],["Cash Flow","التدفقات النقدية"],["Cairo","القاهرة"],["Giza","الجيزة"],["Alexandria","الإسكندرية"],["Mansoura","المنصورة"],["Tanta","طنطا"],["Filters","الفلاتر"],["Brakes","الفرامل"],["Body","أجزاء الهيكل"],["Electrical","الكهرباء"],["Suspension","التعليق"],["Sales EGP","المبيعات بالجنيه"],["Gross profit EGP","مجمل الربح بالجنيه"],["GP margin","هامش مجمل الربح"],["December inventory EGP","مخزون ديسمبر بالجنيه"],["Order fill rate","معدل تلبية الطلبات"],["Sales","المبيعات"],["Gross profit","مجمل الربح"],["Monthly performance","الأداء الشهري"],["Sales by category","المبيعات حسب الفئة"],["Closing inventory","مخزون نهاية الفترة"],["Average month-end inventory","متوسط مخزون نهاية الشهر"],["Inventory turnover","دوران المخزون"],["Coverage proxy (months)","تغطية المخزون التقديرية (بالشهور)"],["Month-end stock value","قيمة المخزون بنهاية الشهر"],["Closing stock mix","توزيع مخزون نهاية الفترة"],["Closing stock EGP","مخزون نهاية الفترة بالجنيه"],["Annual demand","الطلب السنوي"],["Last month","الشهر الأخير"],["Next month forecast","توقع الشهر التالي"],["Actual","الفعلي"],["Forecast","التوقع"],["3-month moving average forecast","التوقع بالمتوسط المتحرك لثلاثة أشهر"],["Annual demand by category","الطلب السنوي حسب الفئة"],["Forecast month","شهر التوقع"],["Units","الوحدات"],["Monthly demand","الطلب الشهري"],["Lead time months","مهلة التوريد بالشهور"],["Review cycle months","دورة المراجعة بالشهور"],["Safety stock","مخزون الأمان"],["On hand","الرصيد المتاح فعليًا"],["On order","كميات قيد التوريد"],["Backorders","الطلبات المؤجلة"],["Unit cost EGP","تكلفة الوحدة بالجنيه"],["Reorder point","نقطة إعادة الطلب"],["Inventory position","موقف المخزون"],["Suggested quantity","الكمية المقترحة"],["Budget EGP","الميزانية بالجنيه"],["Target","المستوى المستهدف"],["Order","كمية الطلب"],["Purchase planning","تخطيط الشراء"],["Existing stock","المخزون الحالي"],["New order","الطلب الجديد"],["EGP","جنيه مصري"],["Capital allocation","توزيع رأس المال"],["Method","الطريقة"],["Assumptions","الافتراضات"],["Periodic review","مراجعة دورية"],["Constant demand; no MOQ or shipment timing constraints","طلب ثابت، دون قيود الحد الأدنى للطلب أو مواعيد الشحن"],["Collections","التحصيلات"],["Payments","المدفوعات"],["Closing cash","النقدية بنهاية الفترة"],["Minimum closing cash","أقل رصيد ختامي للنقدية"],["Inflow","التدفقات الداخلة"],["Outflow","التدفقات الخارجة"],["13-week cash flow","التدفقات النقدية خلال 13 أسبوعًا"],["Cash balance","الرصيد النقدي"],["Projected closing balance","الرصيد الختامي المتوقع"],["Week","الأسبوع"],["Suppliers","الموردون"],["Mean lead time days","متوسط مهلة التوريد بالأيام"],["Mean supplier fill rate","متوسط معدل تلبية الموردين"],["On-time delivery","التسليم في الموعد"],["Days","الأيام"],["Actual lead time","مهلة التوريد الفعلية"],["Fill %","نسبة التلبية"],["On time %","نسبة الالتزام بالموعد"],["Supplier scorecard","بطاقة تقييم الموردين"],["Supplier","المورد"],["Lead time days","مهلة التوريد بالأيام"],["Fill rate","معدل التلبية"],["On time","في الموعد"],["Supplier A","المورد A"],["Supplier B","المورد B"],["Supplier C","المورد C"],["Supplier D","المورد D"],["Jan","يناير"],["Feb","فبراير"],["Mar","مارس"],["Apr","أبريل"],["May","مايو"],["Jun","يونيو"],["Jul","يوليو"],["Aug","أغسطس"],["Sep","سبتمبر"],["Oct","أكتوبر"],["Nov","نوفمبر"],["Dec","ديسمبر"]],"chrome":[["Portfolio Assistant","مساعد الموقع"],["Portfolio Assistant | Dr. Ibrahim ElSayed","مساعد الموقع | د. إبراهيم السيد"],["Portfolio · الموقع الرئيسي","الموقع الرئيسي"],["Glossary · المصطلحات","المصطلحات"],["Ask about spare parts terminology, dashboards, or how to get in touch.","اسأل عن مصطلحات قطع الغيار أو لوحات المعلومات أو طريقة التواصل."],["Your question · سؤالك","سؤالك"],["Ask · اسأل","اسأل"],["Example questions","أمثلة للأسئلة"],["What is safety stock? / ما معنى مخزون الأمان؟","ما معنى مخزون الأمان؟"],["What is safety stock?","ما معنى مخزون الأمان؟"],["How do I use the purchasing calculator?","إزاي أستخدم حاسبة الشراء؟"],["Analytics preferences","تفضيلات الإحصاءات"],["Allow optional Google Analytics to measure visits and the portfolio sections and dashboards opened?","هل تسمح باستخدام Google Analytics اختياريًا لقياس الزيارات والأقسام ولوحات المعلومات التي تفتحها؟"],["Allow analytics","السماح بالإحصاءات"],["Decline","رفض"],["Chat · اسأل المساعد","اسأل المساعد"],["Close chat · إغلاق","إغلاق المحادثة"],["Bilingual portfolio chat · محادثة المساعد","محادثة المساعد"]],"glossary":[["مصطلحات قطع الغيار وخدمات ما بعد البيع | Dr. Ibrahim ElSayed","Spare Parts and Aftersales Glossary | Dr. Ibrahim ElSayed"],["العودة إلى الموقع","Back to portfolio"],["مصطلحات قطع الغيار وخدمات ما بعد البيع","Spare Parts and Aftersales Glossary"],["قاموس عربي–إنجليزي للمصطلحات المستخدمة في قطع الغيار والمشتريات ومراكز الخدمة والمبيعات. ستُضاف معادلات مؤشرات الأداء في مرحلة لاحقة.","An Arabic–English glossary of terms used in spare parts, purchasing, service centers and sales. KPI formulas will be added in a later update."],["ابحث عن مصطلح","Search terms"],["مثال: Fill Rate أو المخزون","Example: Fill Rate or المخزون"],["المجال","Category"],["كل المجالات","All categories"],["المخزون والتخطيط · Inventory & Planning","Inventory & Planning"],["المشتريات والتوريد · Supplier & Purchasing","Supplier & Purchasing"],["Workshop & Service · الورشة وخدمات ما بعد البيع","Workshop & Service"],["Commercial & Reporting · المبيعات والربحية والأنظمة","Commercial & Reporting"],["مصطلحات التجارة الدولية · Incoterms® 2020","Incoterms® 2020"],["تحسين العمليات · Lean Operations","Lean Operations"],["المزايا والقيود والمخاطر · Benefits, limitations and risks","Benefits, limitations and risks"],["قد تختلف تعريفات المؤشرات التشغيلية بين الشركات بحسب نطاق القياس وقواعد التسجيل.","Operational metric definitions may vary by company, depending on measurement scope and recording rules."]]};
  const path = location.pathname.split('/').pop() || 'index.html';
  const isGlossary = path === 'glossary.html';
  const isDashboard = path === 'dashboard.html';
  const isEmbedded = window !== window.top;
  const preference = 'portfolio_language_v1';
  const englishToArabic = new Map([...dictionaries.home, ...dictionaries.dash, ...dictionaries.chrome, ["Glossary","المصطلحات"], ["Articles & Case Studies","المقالات ودراسات الحالة"]]);
  const arabicToEnglish = new Map(dictionaries.glossary);
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  let language = 'en';
  try {
    const saved = localStorage.getItem(preference);
    if (saved === 'ar' || saved === 'en') language = saved;
  } catch {}
  function setDirection() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }
  setDirection();
  function translate(value) {
    if (language !== 'ar' || typeof value !== 'string') return value;
    if (englishToArabic.has(value)) return englishToArabic.get(value);
    const monthYear = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})$/.exec(value);
    if (monthYear) return englishToArabic.get(monthYear[1]) + ' ' + monthYear[2];
    const week = /^W(\d+)$/.exec(value);
    return week ? 'الأسبوع ' + week[1] : value;
  }
  function textForPage(value) {
    if (language === 'en') return isGlossary ? (arabicToEnglish.get(value) ?? value) : value;
    return translate(value);
  }
  function apply(root = document.body) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement?.closest('script,style,svg,iframe,.chart,#reply,#portfolio-language')
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const original = originalText.get(node) ?? node.nodeValue;
      const trimmed = original.trim();
      if (!englishToArabic.has(trimmed) && !arabicToEnglish.has(trimmed)) continue;
      originalText.set(node, original);
      node.nodeValue = original.replace(trimmed, textForPage(trimmed));
    }
    const fields = ['aria-label', 'alt', 'title', 'placeholder'];
    const targets = [...root.querySelectorAll('[aria-label],[alt],[title],[placeholder]')];
    if (root.matches?.('[aria-label],[alt],[title],[placeholder]')) targets.unshift(root);
    for (const node of targets) {
      if (node.closest('#portfolio-language,#reply,.chart')) continue;
      const values = originalAttributes.get(node) ?? {};
      for (const field of fields) {
        if (!node.hasAttribute(field)) continue;
        const original = values[field] ?? node.getAttribute(field);
        values[field] = original;
        node.setAttribute(field, textForPage(original));
      }
      originalAttributes.set(node, values);
    }
  }
  const pageTitle = document.title;
  let switcher;
  function redraw() {
    setDirection();
    document.title = textForPage(pageTitle);
    apply();
    switcher?.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    });
    document.dispatchEvent(new Event('portfolio-language-change'));
  }
  window.portfolioLanguage = {get language() { return language; }, translate, apply};
  document.addEventListener('DOMContentLoaded', () => {
    if (!isEmbedded) {
      switcher = document.createElement('div');
      switcher.id = 'portfolio-language';
      switcher.setAttribute('role', 'group');
      switcher.setAttribute('aria-label', 'Language · اللغة');
      switcher.dir = 'ltr';
      switcher.innerHTML = '<button type="button" lang="ar" data-lang="ar">العربية</button><span aria-hidden="true">|</span><button type="button" lang="en" data-lang="en">English</button>';
      (document.querySelector(isDashboard ? 'header' : 'header nav') || document.querySelector('header') || document.body).append(switcher);
      switcher.addEventListener('click', event => {
        const selected = event.target.closest('button')?.dataset.lang;
        if (!selected) return;
        language = selected;
        try { localStorage.setItem(preference, selected); } catch {}
        redraw();
      });
    }
    redraw();
  });
  window.addEventListener('storage', event => {
    if (event.key !== preference || !['ar','en'].includes(event.newValue) || event.newValue === language) return;
    language = event.newValue;
    redraw();
  });
})();