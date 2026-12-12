/* ================================================================
   SARY — site.js
   بيرسم كل الصفحات من content.js. مفيش نص ثابت في الـHTML.
   اللغة: ar / en — كل نص في content.js مكتوب بالاتنين.
   ================================================================ */
(function () {
  var C = window.SC;
  if (!C) { document.body.innerHTML = '<p style="padding:24px;font-family:sans-serif">content.js missing</p>'; return; }

  /* ---- preview mode: read the Studio draft ---- */
  var isPreview = /[?&]preview=1/.test(location.search);
  if (isPreview) {
    try { var d = localStorage.getItem('sc.draft'); if (d) C = JSON.parse(d); } catch (e) {}
  }

  /* ---- language ---- */
  var LS = 'sc.lang';
  var q = (location.search.match(/[?&]lang=(ar|en)/) || [])[1];
  var lang = q || localStorage.getItem(LS) || 'ar';

  function t(v) {
    if (v === null || v === undefined) return '';
    if (typeof v === 'string') return v;
    if (typeof v === 'number') return String(v);
    if (Array.isArray(v)) return v.map(t).join(' · ');
    return v[lang] != null ? v[lang] : (v.ar || v.en || '');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function money(n) { return Number(n || 0).toLocaleString('en-US'); }
  function wa(text) {
    return 'https://wa.me/' + C.contact.whatsapp + '?text=' + encodeURIComponent(text);
  }
  function waGeneral() {
    return t({
      ar: 'مرحبًا كوتش ساري، أنا جاي من الموقع وعايز أعرف تفاصيل التدريب الفردي والتقييم.',
      en: "Hello Coach Sary, I'm coming from the website and want to know about private training and the assessment."
    });
  }
  function phone() { return C.contact.phoneTel; }
  var A = function (v) { return esc(t(v)); };

  /* ---- page ---- */
  var page = document.body.getAttribute('data-page') || 'home';
  var ui = C.ui;

  /* ================= header / footer ================= */
  function header() {
    var nav = C.nav.map(function (n) {
      return '<a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : '') + '>' + A(n.label) + '</a>';
    }).join('');
    return '' +
      '<header class="site-head"><div class="container head-in">' +
        '<a class="lockup" href="index.html" aria-label="SARY">' +
          '<img class="lockup-mark" src="' + C.brand.logoMark + '" alt="">' +
          '<span class="lockup-txt"><span class="lockup-word">' + esc(C.brand.name) + '</span>' +
          '<span class="lockup-desc">' + esc(C.brand.descriptor) + '</span></span>' +
        '</a>' +
        '<nav class="head-nav" aria-label="' + A(ui.menu) + '">' + nav + '</nav>' +
        '<button class="lang-sw" type="button" data-lang-sw aria-label="language">' + A(ui.langOther) + '</button>' +
        '<a class="btn btn-sm head-cta" href="contact.html">' + A(ui.book) + '</a>' +
        '<button class="menu-btn" type="button" data-menu-btn aria-expanded="false" aria-label="' + A(ui.menu) + '"><span></span></button>' +
      '</div>' +
      '<nav class="mobile-nav container" data-mobile-nav aria-label="' + A(ui.menu) + '">' + nav + '</nav>' +
      '</header>';
  }

  function footer() {
    var links = C.nav.map(function (n) { return '<a href="' + n.href + '">' + A(n.label) + '</a>'; }).join('');
    var addr = t(C.contact.venueDetail) ? esc(t(C.contact.venueDetail)) : A(C.contact.venue);
    return '' +
      '<footer class="site-foot"><div class="container">' +
        '<div class="foot-grid">' +
          '<div class="foot-brand">' +
            '<div class="lockup"><img class="lockup-mark" src="' + C.brand.logoMark + '" alt="">' +
              '<span class="lockup-txt"><span class="lockup-word">' + esc(C.brand.name) + '</span>' +
              '<span class="lockup-desc">' + esc(C.brand.descriptor) + '</span></span></div>' +
            '<p>' + A(C.footer.note) + '</p>' +
            '<p class="brand-motto" style="margin-top:14px">' + esc(C.brand.motto) + '</p>' +
          '</div>' +
          '<div class="foot-links"><div class="foot-h">' + A(ui.quickLinks) + '</div>' + links +
            '<a href="admin.html">' + A(ui.studio) + '</a></div>' +
          '<div class="foot-links"><div class="foot-h">' + A(ui.contactTitle) + '</div>' +
            '<a href="' + wa(waGeneral()) + '" target="_blank" rel="noopener">' + esc(C.contact.phoneShow) + '</a>' +
            '<a href="tel:' + phone() + '">' + A(ui.call) + '</a>' +
            '<a href="contact.html">' + addr + '</a>' +
            '<a>' + A(C.contact.hours) + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="foot-bot"><span>© ' + new Date().getFullYear() + ' ' + esc(C.brand.club ? t(C.brand.club) : C.brand.name) + ' — ' + A(ui.rights) + '</span>' +
          '<span class="latin" style="letter-spacing:.2em;font-size:.66rem">' + esc(C.brand.signoff) + '</span></div>' +
      '</div></footer>';
  }

  /* ================= small building blocks ================= */
  function secHead(kicker, title, lead, center) {
    return '<div class="sec-head' + (center ? ' center' : '') + '">' +
      (kicker ? '<div class="kicker">' + A(kicker) + '</div>' : '') +
      '<h2 class="h2">' + A(title) + '</h2>' +
      (lead ? '<p>' + A(lead) + '</p>' : '') + '</div>';
  }
  function ctaBand(title, lead, extra) {
    return '<section class="section"><div class="container"><div class="cta-band">' +
      '<div><h2 class="h2">' + A(title) + '</h2><p>' + A(lead) + '</p></div>' +
      '<div class="btn-row"><a class="btn" href="' + wa(waGeneral()) + '" target="_blank" rel="noopener">' + A(ui.whatsapp) + '</a>' +
      (extra || '<a class="btn btn-ghost" href="contact.html">' + A(ui.book) + '</a>') + '</div>' +
      '</div></div></section>';
  }
  function chipRow(items) {
    return '<div class="hero-meta">' + items.map(function (c) {
      return '<span class="chip">' + A(c) + '</span>';
    }).join('') + '</div>';
  }
  function faqList(items) {
    return '<div class="stack">' + items.map(function (f) {
      return '<div class="card"><h3>' + A(f.q) + '</h3><p style="margin-top:6px">' + A(f.a) + '</p></div>';
    }).join('') + '</div>';
  }

  /* ================= home ================= */
  function pageHome() {
    var h = C.home, progs = C.programs;
    var stats = h.stats.map(function (s) {
      return '<div class="stat"><b>' + esc(s.value) + '</b><span class="stat-name">' + A(s.name) + '</span><span>' + A(s.sub) + '</span></div>';
    }).join('');
    var compare =
      '<div class="compare">' +
        '<div class="compare-col is-them"><div class="compare-h">' + A(h.compare.academy.label) + '</div><ul>' +
          h.compare.academy.items.map(function (i) { return '<li><i>✕</i><span>' + A(i) + '</span></li>'; }).join('') +
        '</ul></div>' +
        '<div class="compare-col is-us"><div class="compare-h">' + A(h.compare.private.label) + '</div><ul>' +
          h.compare.private.items.map(function (i) { return '<li><i>✓</i><span>' + A(i) + '</span></li>'; }).join('') +
        '</ul></div>' +
      '</div>';
    var modes = progs.modes.map(function (m) {
      return '<article class="mode">' +
        '<div class="mode-top"><span class="mode-name">' + A(m.name) + '</span><span class="mode-tag">' + A(m.tag) + '</span></div>' +
        '<p>' + A(m.desc) + '</p>' +
        '<div class="mode-meta"><span>' + A(m.length) + '</span><span>' + A(m.best) + '</span></div>' +
        '<ul>' + m.includes.map(function (i) { return '<li>' + A(i) + '</li>'; }).join('') + '</ul>' +
      '</article>';
    }).join('');
    var steps = progs.steps.map(function (s) {
      return '<div class="step"><div class="step-n">' + esc(s.n) + '</div>' +
        '<div><h4>' + A(s.title) + '</h4><p>' + A(s.body) + '</p></div>' +
        '<div class="step-out">' + A(s.out) + '</div></div>';
    }).join('');
    var axes = C.evaluation.axes.map(function (a) {
      return '<div class="card"><span class="card-num">' + esc(a.en) + ' · ' + a.criteria.length + '</span>' +
        '<h3>' + A(a.ar && lang === 'ar' ? a.ar : a.en) + '</h3>' +
        '<p style="margin-top:6px">' + A(a.summary) + '</p>' +
        '<ul class="crit-mini" style="margin-top:10px;display:grid;gap:5px">' +
        a.criteria.map(function (c) { return '<li style="font-size:.82rem;color:var(--muted-2)">· ' + A(lang === 'ar' ? c.ar : c.en) + '</li>'; }).join('') +
        '</ul></div>';
    }).join('');
    var pkgs = C.packages.items.slice(0, 4).map(function (p) { return pkgCard(p, true); }).join('');
    var demo = C.portal.demo, cur = demo.evals[demo.evals.length - 1], prev = demo.evals[demo.evals.length - 2];

    return '' +
      '<section class="hero"><div class="hero-bg"><svg class="pitch-lines" viewBox="0 0 400 300" preserveAspectRatio="none">' +
        '<g fill="none" stroke="#fff" stroke-width="1.4"><rect x="14" y="14" width="372" height="272"/>' +
        '<circle cx="200" cy="150" r="52"/><path d="M14 90h56v120H14M386 90h-56v120h56"/></g></svg></div>' +
        '<div class="container hero-in">' +
          '<div class="split">' +
            '<div>' +
              '<div class="kicker">' + A(h.kicker) + '</div>' +
              '<h1 class="h1" style="margin-top:14px">' + A(h.title1) + '<br>' + A(h.title2) + '</h1>' +
              '<div class="hero-tag" style="margin-top:14px">' + A(h.tagline) + '</div>' +
              '<p class="hero-ar">' + A(h.lead) + '</p>' +
              '<div class="btn-row">' +
                '<a class="btn" href="' + wa(waGeneral()) + '" target="_blank" rel="noopener">' + A(ui.book) + '</a>' +
                '<a class="btn btn-ghost" href="packages.html">' + A(ui.seePackages) + '</a>' +
              '</div>' + chipRow(h.chips) +
            '</div>' +
            '<div class="lockup-stacked" style="padding-block:10px">' +
              '<img src="' + C.brand.logoMark + '" alt="SARY — AS monogram" style="width:clamp(120px,30vw,168px)">' +
              '<div class="wordmark">' + esc(C.brand.name) + '</div>' +
              '<div class="brand-desc">' + esc(C.brand.descriptor) + '</div>' +
              '<div class="brand-motto">' + esc(C.brand.motto).replace(/•/g, '<b>•</b>') + '</div>' +
            '</div>' +
          '</div>' +
        '</div></section>' +

      '<section class="section"><div class="container"><div class="grid grid-4">' + stats + '</div></div></section>' +

      '<section class="section section-alt"><div class="container">' +
        secHead({ ar: 'ليه', en: 'Why' }, h.compareTitle, h.compareLead) + compare +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        secHead({ ar: 'البرنامج', en: 'Programme' }, h.modesTitle, h.modesLead) +
        '<div class="grid grid-2">' + modes + '</div>' +
        '<div class="btn-row" style="margin-top:22px"><a class="btn btn-ghost" href="programs.html">' + A({ ar: 'تفاصيل البرنامج', en: 'The programme in detail' }) + '</a></div>' +
      '</div></section>' +

      '<section class="section section-alt"><div class="container">' +
        secHead({ ar: 'الخطوات', en: 'Steps' }, h.howTitle, h.howLead) +
        '<div class="steps">' + steps + '</div>' +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        secHead({ ar: 'التقييم', en: 'Evaluation' }, h.evalTitle, h.evalLead) +
        '<div class="grid grid-4">' + axes + '</div>' +
        '<div class="btn-row" style="margin-top:22px"><a class="btn" href="evaluation.html">' + A(ui.seeEvaluation) + '</a>' +
        '<a class="btn btn-ghost" href="templates.html">' + A({ ar: 'النماذج والفيديوهات', en: 'Templates and videos' }) + '</a></div>' +
      '</div></section>' +

      '<section class="section section-alt"><div class="container">' +
        secHead({ ar: 'الباقات', en: 'Packages' }, C.packages.title, C.packages.lead) +
        '<div class="pkg-grid">' + pkgs + '</div>' +
        '<div class="btn-row" style="margin-top:22px"><a class="btn btn-ghost" href="packages.html">' + A({ ar: 'كل تفاصيل الباقات', en: 'All package details' }) + '</a></div>' +
      '</div></section>' +

      '<section class="section"><div class="container"><div class="split">' +
        '<div>' + secHead({ ar: 'البوابة', en: 'Portal' }, h.portalTitle, h.portalLead) +
          '<div class="btn-row"><a class="btn" href="login.html">' + A(ui.openPortal) + '</a></div>' +
          '<div class="note-box" style="margin-top:16px">' + A(C.portal.lead) + '</div>' +
        '</div>' +
        '<div>' + evalHeroCard(demo, cur, prev) + '</div>' +
      '</div></div></section>' +

      ctaBand(h.ctaTitle, h.ctaLead);
  }

  /* ================= package card ================= */
  function pkgCard(p, compact) {
    return '<article class="pkg' + (p.featured ? ' featured' : '') + '">' +
      (p.badge ? '<span class="pkg-badge">' + A(p.badge) + '</span>' : '') +
      '<div class="pkg-name">' + esc(p.name) + '</div>' +
      '<div class="pkg-price">' + money(p.price) + ' <small>' + A(ui.currency) + ' / ' + A(ui.perMonth) + '</small></div>' +
      '<span class="pkg-sessions">' + p.sessions + ' ' + A(ui.sessions) + ' · ' + A({ ar: 'أوضاع: ', en: 'modes: ' }) + p.modes + '</span>' +
      '<p class="pkg-sum">' + A(p.summary) + '</p>' +
      '<ul>' + p.includes.map(function (i) { return '<li>' + A(i) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn' + (p.featured ? '' : ' btn-ghost') + '" href="' + wa(t({
        ar: 'مرحبًا كوتش ساري، عايز أعرف تفاصيل باقة ' + p.name + ' (' + money(p.price) + ' ج.م شهريًا) في ساريز كلوب.',
        en: "Hello Coach Sary, I'd like details on the " + p.name + ' package (' + money(p.price) + ' EGP per month) at SARY\'S CLUB.'
      })) + '" target="_blank" rel="noopener">' + A(ui.choosePackage) + '</a>' +
    '</article>';
  }

  /* ================= evaluation maths + radar ================= */
  function axisScore(scores, axis) {
    var sum = 0, n = 0;
    axis.criteria.forEach(function (c) { if (scores[c.id] != null) { sum += scores[c.id]; n++; } });
    return n ? sum / n : 0;
  }
  function radar(cur, prev) {
    var axes = C.evaluation.axes, n = axes.length, cx = 150, cy = 138, R = 104;
    function pt(i, v) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, r = R * (v / 5);
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    }
    var g = '';
    [1, 2, 3, 4, 5].forEach(function (v) {
      var pts = axes.map(function (_, i) { return pt(i, v).map(function (x) { return x.toFixed(1); }).join(','); }).join(' ');
      g += '<polygon points="' + pts + '" fill="none" stroke="#242A26" stroke-width="1"/>';
    });
    axes.forEach(function (_, i) {
      var p = pt(i, 5);
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="#242A26"/>';
    });
    function poly(sc, color, fill, dash) {
      var pts = axes.map(function (a, i) { return pt(i, axisScore(sc, a)).map(function (x) { return x.toFixed(1); }).join(','); }).join(' ');
      return '<polygon points="' + pts + '" fill="' + fill + '" stroke="' + color + '" stroke-width="2"' + (dash ? ' stroke-dasharray="4 4"' : '') + '/>';
    }
    if (prev) g += poly(prev.scores, '#6B736D', 'rgba(107,115,109,.10)', true);
    g += poly(cur.scores, '#22C55E', 'rgba(34,197,94,.20)', false);
    axes.forEach(function (a, i) {
      var p = pt(i, 5.62);
      var anchor = Math.abs(p[0] - cx) < 6 ? 'middle' : (p[0] > cx ? 'start' : 'end');
      var label = lang === 'ar' ? a.ar : a.en;
      g += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 4).toFixed(1) + '" text-anchor="' + anchor + '" ' +
        'font-size="12.5" fill="#B9C0BB" font-family="inherit" font-weight="600">' + esc(label) + '</text>';
    });
    return '<svg viewBox="0 0 300 268" role="img" aria-label="radar">' + g + '</svg>';
  }
  function deltaBadge(cur, prev) {
    if (prev == null) return '<span class="delta flat">—</span>';
    var d = cur - prev;
    if (Math.abs(d) < 0.05) return '<span class="delta flat">0.0</span>';
    return '<span class="delta ' + (d > 0 ? 'up' : 'down') + '">' + (d > 0 ? '+' : '') + d.toFixed(1) + '</span>';
  }
  function evalHeroCard(demo, cur, prev) {
    var axes = C.evaluation.axes;
    var overall = 0;
    axes.forEach(function (a) { overall += axisScore(cur.scores, a); });
    overall = overall / axes.length;
    var prevOverall = prev ? axes.reduce(function (s, a) { return s + axisScore(prev.scores, a); }, 0) / axes.length : null;
    return '<div class="eval-hero">' +
      '<div class="eval-hero-top">' +
        '<div class="eval-score"><span class="eval-label">' + A(ui.overall) + ' · ' + A(cur.label) + '</span>' +
          '<div class="eval-big"><b>' + overall.toFixed(1) + '</b><small>/ 5</small></div>' +
          '<div class="eval-foot">' + deltaBadge(overall, prevOverall) + '<span class="small">' + A(ui.previous) + '</span></div>' +
        '</div>' +
        '<div class="chart" style="flex:1 1 220px;max-width:300px">' + radar(cur, prev) + '</div>' +
      '</div>' +
      '<div class="area-grid">' + axes.map(function (a) {
        var v = axisScore(cur.scores, a), p = prev ? axisScore(prev.scores, a) : null;
        return '<div class="area"><div class="area-top"><span class="area-name">' + A(lang === 'ar' ? a.ar : a.en) +
          '<span>' + esc(a.en) + '</span></span><span class="area-val">' + v.toFixed(1) + '</span></div>' +
          '<div class="bar"><i style="width:' + (v / 5 * 100).toFixed(0) + '%"></i></div>' +
          '<div class="area-foot">' + deltaBadge(v, p) + '<span class="area-prev">' + A(ui.previous) + ' <b>' + (p == null ? '—' : p.toFixed(1)) + '</b></span></div></div>';
      }).join('') + '</div>' +
    '</div>';
  }

  /* ================= export for pages ================= */
  window.SC_SITE = {
    t: t, A: A, esc: esc, money: money, wa: wa, waGeneral: waGeneral, ui: ui, C: C, lang: lang,
    header: header, footer: footer, secHead: secHead, ctaBand: ctaBand, faqList: faqList,
    pkgCard: pkgCard, radar: radar, axisScore: axisScore, deltaBadge: deltaBadge, evalHeroCard: evalHeroCard,
    chipRow: chipRow, isPreview: isPreview, page: page, home: pageHome
  };
})();
