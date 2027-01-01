/* LAQTA — vanilla JavaScript for progressive enhancement */
document.documentElement.classList.add('js');

// Mobile navigation stays usable without JavaScript.
const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.site-nav');
if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const open = mainNav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? 'إغلاق القائمة' : 'القائمة';
  });
}

// A small rule-based tool: four independent inputs, then a readable shot plan.
const shotForm = document.querySelector('#shot-form');
if (shotForm) {
  const subjectTips = {
    product: { angle: 'زاوية 45° للعمق، ثم لقطة أمامية واضحة وتفاصيل قريبة.', background: 'ورق أو قماش سادة؛ أبعد العناصر المشتتة عن المنتج.' },
    portrait: { angle: 'ابدأ عند مستوى العين وجرّب تغيير ارتفاع الكاميرا قليلاً.', background: 'اختر خلفية هادئة واترك مسافة بين الشخص والخلفية.' },
    food: { angle: '45° للأطباق المرتفعة، ومن الأعلى للأطباق المسطحة.', background: 'طاولة بسيطة وعناصر قليلة مكملة لألوان الطبق.' }
  };
  const lightTips = {
    natural: { inside: 'ضع الهدف بجانب نافذة مع ستارة خفيفة إذا كان الضوء قاسياً.', outside: 'ابحث عن ظل مفتوح ومضيء أو جرّب وقت الصباح أو المساء.' },
    artificial: { inside: 'ضع مصباحاً ثابتاً بزاوية جانبية واستخدم ناشراً مناسباً وآمناً.', outside: 'اختر ضوءاً محمولاً مناسباً للموقع، وراقب اختلافه عن ضوء البيئة.' }
  };
  const deviceTips = {
    phone: 'نظّف العدسة، استخدم الكاميرا الأساسية، اضغط على العنصر للتركيز وتجنب التكبير الرقمي الزائد.',
    camera: 'ابدأ بوضع الأولوية للفتحة إذا كنت تعرفه؛ راقب التعريض والتركيز، وعدّل الفتحة وISO حسب الضوء.'
  };
  const resultTitle = document.querySelector('#result-title');
  const resultBody = document.querySelector('#result-body');
  const copyButton = document.querySelector('#copy-plan');
  const copyStatus = document.querySelector('#copy-status');
  let latestPlan = '';
  shotForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(shotForm);
    const subject = data.get('subject');
    const device = data.get('device');
    const light = data.get('light');
    const place = data.get('place');
    const entries = [
      ['الإضاءة', lightTips[light][place]],
      ['زاوية التصوير', subjectTips[subject].angle],
      ['الخلفية', subjectTips[subject].background],
      ['الجهاز والإعدادات', deviceTips[device]],
      ['قبل التقاط الصورة', 'خذ لقطة اختبار، افحص الحدة والظلال والحواف، ثم عدّل شيئاً واحداً في كل محاولة.']
    ];
    resultTitle.textContent = 'خطتك للتصوير جاهزة';
    resultBody.replaceChildren();
    const list = document.createElement('ul');
    list.className = 'result-list';
    for (const [label, tip] of entries) {
      const item = document.createElement('li');
      const heading = document.createElement('strong');
      heading.textContent = label;
      const detail = document.createElement('span');
      detail.textContent = tip;
      item.append(heading, detail);
      list.append(item);
    }
    resultBody.append(list);
    latestPlan = entries.map(([label, tip]) => label + ': ' + tip).join('\n');
    copyButton.hidden = false;
    copyStatus.textContent = '';
    resultTitle.focus();
  });
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(latestPlan);
      copyStatus.textContent = 'تم نسخ الخطة.';
    } catch {
      copyStatus.textContent = 'تعذر النسخ التلقائي؛ يمكنك تحديد الخطة ونسخها يدوياً.';
    }
  });
}

// Static site: prepare a message locally; do not pretend to send it.
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const messagePreview = document.querySelector('#message-preview');
  const messageStatus = document.querySelector('#message-status');
  const prepareMessage = document.querySelector('#prepare-message');
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    messagePreview.value = 'الاسم: ' + data.get('name') + '\nالبريد: ' + data.get('email') + '\nالرسالة: ' + data.get('message');
    messageStatus.textContent = 'تم تجهيز النص محلياً. لم يتم إرساله إلى أي جهة.';
    messagePreview.focus();
  });
  // Without JS the form cannot send personal data.
  prepareMessage.disabled = false;
}
