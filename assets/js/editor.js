/* ================================================================
   SARY — editor.js
   محرّك تعديل عام: بيبني فورم من أي كائن JSON (نصوص عربي/إنجليزي،
   أرقام، قوائم، عناصر متداخلة). مستخدم في لوحة التحكم للمحتوى
   وملفات اللاعبين — عشان أي حقل جديد يظهر لوحده من غير كود.
   ================================================================ */
window.SC_EDITOR = (function () {
  var LBL = {
    brand: 'الهوية', contact: 'بيانات التواصل', nav: 'القائمة', ui: 'نصوص الواجهة',
    home: 'الصفحة الرئيسية', programs: 'البرنامج', packages: 'الباقات', evaluation: 'التقييم',
    templates: 'النماذج', videos: 'الفيديوهات', videosNote: 'ملاحظة الفيديوهات', portal: 'بوابة اللاعب',
    form: 'نموذج الحجز', footer: 'الفوتر', meta: 'إصدار المحتوى', login: 'دخول اللاعب',
    contactPage: 'صفحة التواصل', admin: 'لوحة التحكم',
    name: 'الاسم', club: 'اسم النادي', monogram: 'المونوجرام', descriptor: 'الوصف',
    motto: 'الشعار', signoff: 'توقيع الفوتر', claim: 'الجملة المختصرة', logo: 'اللوجو',
    logoMark: 'علامة اللوجو', city: 'المدينة', footerNote: 'نص تحت اللوجو',
    whatsapp: 'واتساب (أرقام فقط)', phoneTel: 'رقم الاتصال', phoneShow: 'الرقم كما يظهر',
    email: 'الإيميل', hours: 'المواعيد', venue: 'المكان', venueDetail: 'العنوان التفصيلي',
    instagram: 'إنستجرام', tiktok: 'تيك توك', href: 'اللينك', label: 'الاسم', id: 'المعرّف',
    kicker: 'السطر الصغير', title: 'العنوان', title1: 'العنوان ١', title2: 'العنوان ٢',
    lead: 'المقدمة', tagline: 'الجملة', chips: 'الشرائط', stats: 'الأرقام', value: 'الرقم',
    sub: 'تحت الرقم', compare: 'المقارنة', academy: 'الأكاديمية', private: 'التدريب الفردي',
    items: 'العناصر', compareTitle: 'عنوان المقارنة', compareLead: 'مقدمة المقارنة',
    modesTitle: 'عنوان الأوضاع', modesLead: 'مقدمة الأوضاع', howTitle: 'عنوان الخطوات',
    howLead: 'مقدمة الخطوات', evalTitle: 'عنوان التقييم', evalLead: 'مقدمة التقييم',
    portalTitle: 'عنوان البوابة', portalLead: 'مقدمة البوابة', ctaTitle: 'عنوان الدعوة',
    ctaLead: 'مقدمة الدعوة', modes: 'أوضاع التدريب', steps: 'الخطوات', levels: 'المستويات',
    faq: 'الأسئلة', summary: 'الملخص', includes: 'اللي جواها', price: 'السعر', sessions: 'الجلسات',
    badge: 'الشارة', featured: 'مميزة', common: 'المشترك', note: 'ملاحظة', addons: 'إضافات',
    scale: 'سلّم الدرجات', scaleTitle: 'عنوان السلّم', axes: 'المحاور', criteria: 'المعايير',
    weight: 'الوزن', how: 'إزاي بيتقاس', howMeasured: 'إزاي بيتقاس', reportTitle: 'عنوان التقرير',
    reportLead: 'مقدمة التقرير', reportPoints: 'نقاط التقرير', sheetTitle: 'عنوان النماذج',
    sheetLead: 'مقدمة النماذج', programTitle: 'عنوان البرامج', programLead: 'مقدمة البرامج',
    sheets: 'الأوراق', fields: 'الحقول', week: 'الأسبوع', day: 'اليوم',
    focus: 'التركيز', blocks: 'البلوكات', notes: 'ملاحظات', goal: 'الهدف', ages: 'الأعمار',
    weeks: 'الأسابيع', level: 'المستوى', videoTitle: 'عنوان الفيديو', videoLead: 'مقدمة الفيديو',
    url: 'اللينك', thumb: 'الصورة', source: 'المصدر', axis: 'المحور', dur: 'المدة',
    demo: 'البيانات النموذجية', player: 'اللاعب', code: 'الكود', position: 'المركز',
    since: 'من', nextDate: 'التقييم الجاي', evals: 'التقييمات', scores: 'الدرجات', date: 'التاريخ',
    plan: 'الخطة', pri: 'الأولوية', target: 'الهدف', action: 'الإجراء',
    from: 'من', to: 'إلى', time: 'الوقت', mode: 'الوضع', positions: 'المراكز',
    ar: 'عربي', en: 'إنجليزي', n: 'الرقم', desc: 'الوصف', out: 'المخرج', body: 'النص',
    q: 'السؤال', a: 'الجواب', text: 'النص', passHash: 'هاش باسورد لوحة التحكم', uiNote: 'ملاحظة'
  };
  function lbl(k) { return LBL[k] || k; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }
  function isBi(v) {
    return v && typeof v === 'object' && !Array.isArray(v) &&
      Object.keys(v).length === 2 && 'ar' in v && 'en' in v &&
      typeof v.ar === 'string' && typeof v.en === 'string';
  }
  function blankLike(v) {
    if (typeof v === 'string') return '';
    if (typeof v === 'number') return 0;
    if (typeof v === 'boolean') return false;
    if (Array.isArray(v)) return [];
    if (v && typeof v === 'object') {
      var o = {}; Object.keys(v).forEach(function (k) { o[k] = blankLike(v[k]); }); return o;
    }
    return '';
  }
  function getPath(o, path) { return path.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function setPath(o, path, v) {
    var parts = path.split('.'), last = parts.pop(), cur = o;
    parts.forEach(function (k) { cur = cur[k]; });
    cur[last] = v;
  }

  var uid = 0;
  function field(path, val) {
    var id = 'e' + (++uid);
    var key = path.split('.').pop();
    if (isBi(val)) {
      return '<div class="st-row"><div class="st-bi">' +
        '<div class="st-cell"><em>عربي</em><textarea data-path="' + path + '.ar" rows="' + (val.ar.length > 80 ? 3 : 1) + '">' + esc(val.ar) + '</textarea></div>' +
        '<div class="st-cell"><em>English</em><textarea data-path="' + path + '.en" rows="' + (val.en.length > 80 ? 3 : 1) + '">' + esc(val.en) + '</textarea></div>' +
        '</div></div>';
    }
    if (typeof val === 'number') {
      return '<div class="st-row"><label class="st-lbl" for="' + id + '">' + esc(lbl(key)) + '</label>' +
        '<input id="' + id + '" type="number" step="any" data-path="' + path + '" value="' + val + '"></div>';
    }
    if (typeof val === 'boolean') {
      return '<div class="st-row"><label class="st-lbl"><input type="checkbox" data-path="' + path + '"' + (val ? ' checked' : '') + '> ' + esc(lbl(key)) + '</label></div>';
    }
    var long = typeof val === 'string' && val.length > 60;
    var tag = long ? 'textarea' : 'input';
    var attr = long ? ' rows="' + (val.length > 200 ? 4 : 2) + '"' : ' type="text"';
    return '<div class="st-row"><label class="st-lbl" for="' + id + '">' + esc(lbl(key)) + '</label>' +
      '<' + tag + ' id="' + id + '"' + attr + ' data-path="' + path + '">' + esc(val) + '</' + tag + '></div>';
  }
  function renderValue(path, val) {
    if (val === null || typeof val !== 'object') return field(path, val);
    if (isBi(val)) return field(path, val);
    if (Array.isArray(val)) return renderArray(path, val);
    var out = '<fieldset class="st-fieldset"><legend>' + esc(lbl(path.split('.').pop())) + '</legend><div class="st-body">';
    Object.keys(val).forEach(function (k) { out += renderValue(path + '.' + k, val[k]); });
    return out + '</div></fieldset>';
  }
  function renderArray(path, arr) {
    var out = '<div class="st-row"><div class="st-lbl">' + esc(lbl(path.split('.').pop())) + ' (' + arr.length + ')</div>';
    arr.forEach(function (item, i) {
      var ip = path + '.' + i, title = '';
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        title = item.name || item.title || item.label || item.id || item.en || ('#' + (i + 1));
        if (typeof title === 'object') title = title.ar || title.en || ('#' + (i + 1));
      } else title = String(item).slice(0, 40) || ('#' + (i + 1));
      out += '<div class="st-item"><div class="st-item-head">' +
        '<span class="st-item-title">' + esc(title) + '</span>' +
        '<button type="button" class="st-mini" data-move="' + ip + '" data-dir="-1" title="فوق">↑</button>' +
        '<button type="button" class="st-mini" data-move="' + ip + '" data-dir="1" title="تحت">↓</button>' +
        '<button type="button" class="st-mini" data-del="' + ip + '" title="حذف">✕</button></div>';
      if (item && typeof item === 'object' && !isBi(item) && !Array.isArray(item)) {
        Object.keys(item).forEach(function (k) { out += renderValue(ip + '.' + k, item[k]); });
      } else out += field(ip, item);
      out += '</div>';
    });
    out += '<button type="button" class="btn btn-sm btn-ghost st-add" data-add="' + path + '">+ إضافة</button></div>';
    return out;
  }

  function create(root, container, opts) {
    opts = opts || {};
    function paint() {
      container.innerHTML = Object.keys(root).map(function (k) { return renderValue(k, root[k]); }).join('');
    }
    container.addEventListener('input', function (e) {
      var el = e.target;
      if (!el.dataset.path) return;
      var v = el.type === 'checkbox' ? el.checked : (el.type === 'number' ? Number(el.value) : el.value);
      setPath(root, el.dataset.path, v);
      if (opts.onChange) opts.onChange();
    });
    container.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.del) {
        var p = b.dataset.del.split('.'), i = Number(p.pop());
        getPath(root, p.join('.')).splice(i, 1); paint(); return;
      }
      if (b.dataset.move) {
        var mp = b.dataset.move.split('.'), mi = Number(mp.pop());
        var arr = getPath(root, mp.join('.')), ni = mi + Number(b.dataset.dir);
        if (ni < 0 || ni >= arr.length) return;
        var t = arr[mi]; arr[mi] = arr[ni]; arr[ni] = t; paint(); return;
      }
      if (b.dataset.add) {
        var ap = b.dataset.add, aarr = getPath(root, ap);
        aarr.push(aarr.length ? blankLike(aarr[aarr.length - 1]) : '');
        paint(); return;
      }
    });
    paint();
    return { paint: paint, root: root };
  }
  return { create: create, esc: esc, isBi: isBi, blankLike: blankLike, getPath: getPath, setPath: setPath };
})();
