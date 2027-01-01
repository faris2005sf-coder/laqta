# لقطة | LAQTA

**استوديو تصوير في جيبك**

مشروع فردي لمساق إدارة المحتوى الرقمي وتحسين محركات البحث (Digital Content Management & SEO).

- الطالب: فـارس سـالـم محمـود أبـونـوفـل
- الرقم الجامعي: 1320231034
- الجامعة: جامعة الأقصى
- [GitHub Repository](https://github.com/faris2005sf-coder/laqta)
- [رابط الموقع المتوقع بعد النشر](https://faris2005sf-coder.github.io/laqta/)

## فكرة المشروع

لقطة موقع عربي تعليمي يساعد المبتدئين على تحسين التصوير بالهاتف والكاميرا، من خلال دليل عملي ومقالات وأداة تفاعلية باسم **جهّز لقطتك**. تختار الأداة خطة تصوير مناسبة وفق الهدف والجهاز والإضاءة والمكان، باستخدام قواعد JavaScript.

## التقنيات المستخدمة

- HTML5: بناء الصفحات والمحتوى الدلالي.
- CSS3: الهوية البصرية والتصميم المتجاوب وحالات الروابط.
- JavaScript: قائمة الهاتف، توليد خطة التصوير ومعاينة نموذج التواصل.
- JSON-LD: البيانات المنظمة لمحركات البحث.

## هيكل المشروع

```text
laqta/
├── index.html
├── about.html
├── guide.html
├── blog.html
├── phone-products.html
├── natural-light.html
├── faq.html
├── planner.html
├── contact.html
├── assets/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── fonts/
├── sitemap.xml
├── robots.txt
├── llms.txt
├── .nojekyll
└── README.md
```

## الهوية البصرية

يعتمد التصميم على الألوان الأخضر الداكن والطوبي والعاجي، وخط Noto Sans Arabic للنصوص وNoto Kufi Arabic للعناوين. الخطوط محلية ومرخصة وفق SIL OFL 1.1. الموقع عربي باتجاه RTL ومتجاوب مع الهواتف.

## تطبيق مفاهيم المساق

| المفهوم | التطبيق |
| --- | --- |
| On-page SEO | عنوان ووصف وCanonical لكل صفحة، وH1 واضح |
| Social Metadata | Open Graph وTwitter Cards |
| Internal Links | روابط التنقل والمقالات |
| Breadcrumb | مسار التنقل والبيانات المنظمة في الصفحات الداخلية |
| Image Alt | أوصاف الصور ومثال تعليمي مقصود دون alt في دليل التصوير |
| Structured Data | WebSite وBlogPosting وBreadcrumbList وFAQPage |
| AEO | أسئلة وأجوبة مباشرة في faq.html |
| GEO | محتوى منظم ومراجع وملف llms.txt |
| Technical SEO | sitemap.xml وrobots.txt وfavicon |
| Accessibility | RTL وتسميات الحقول والتصفح بلوحة المفاتيح |
| Documentation | README وملف Word مستقل للتسليم |

ملف llms.txt اقتراح للتعريف بالمحتوى ولا يضمن استخدامه من جميع أدوات الذكاء الاصطناعي. لا تضمن البيانات المنظمة ظهور نتائج غنية. أُدرجت meta keywords ضمن تطبيق المساق، وليست عامل ترتيب في Google.

## طريقة التشغيل

1. افتح مجلد المشروع في VS Code.
2. افتح index.html مباشرة في المتصفح أو استخدم Live Server.
3. تنقل بين الصفحات وجرّب أداة جهّز لقطتك.

لا يحتاج الموقع إلى Backend أو تثبيت مكتبات.

## النشر والتحقق

ارفع محتويات مجلد laqta إلى جذر المستودع، ثم فعّل GitHub Pages من Settings > Pages باختيار الفرع main والمجلد /(root). بعد النشر تأكد من الرابط الفعلي ومن عمل جميع الصفحات والروابط.

- افحص الموقع باستخدام Lighthouse وW3C Validator.
- تحقق من البيانات المنظمة باستخدام Schema Markup Validator وRich Results Test.
- لا تعتبر درجات الفحص مؤكدة قبل إجراء الاختبارات.
- ملف robots.txt في مستودع فرعي على GitHub Pages ليس في جذر النطاق، لذلك لا يضبط زحف النطاق تلقائيًا.
- ملف Word منفصل عن ملفات الموقع ويُسلّم للدكتور.

## المراجع

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Schema.org](https://schema.org/)
- [llms.txt](https://llmstxt.org/)
- [Adobe – Product photography](https://www.adobe.com/creativecloud/photography/type/product-photography.html)
- [Adobe – Diffused light photography](https://www.adobe.com/uk/creativecloud/photography/discover/diffused-light-photography.html)

## استخدام الذكاء الاصطناعي

استُخدم ChatGPT للمساعدة في تطوير الفكرة وإعداد مسودات الكود ومراجعتها وتنظيم التوثيق، واستُخدم توليد الصور لإنشاء الأمثلة التعليمية. أداة جهّز لقطتك نفسها تعتمد على قواعد JavaScript وليست نموذج ذكاء اصطناعي. يراجع الطالب الكود والمحتوى ويتأكد من فهمه قبل التسليم والمناقشة.

## حدود المشروع

الموقع ثابت ولا يخزن بيانات المستخدم أو يرسل رسائل حقيقية. خطة التصوير إرشادية وتعتمد على الخيارات المدخلة.
