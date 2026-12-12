/* ================================================================
   SARY — pages.js
   صفحات: البرنامج / الباقات / التقييم / النماذج / بوابة اللاعب / تواصل
   + تشغيل الصفحة (الهيدر، الفوتر، اللغة، القائمة، الفورم، الطباعة)
   ================================================================ */
(function () {
  var S = window.SC_SITE;
  if (!S) return;
  var C = S.C, A = S.A, t = S.t, esc = S.esc, ui = S.ui, lang = S.lang;
  var secHead = S.secHead, ctaBand = S.ctaBand, faqList = S.faqList;

  function pageHead(k, title, lead) {
    return '<section class="section" style="padding-bottom:0"><div class="container">' +
      '<div class="kicker">' + A(k) + '</div><h1 class="h1" style="margin-top:12px;font-size:clamp(1.9rem,7vw,3rem)">' + A(title) + '</h1>' +
      '<p class="lead" style="margin-top:14px;max-width:64ch">' + A(lead) + '</p></div></section>';
  }

  /* ---------------- programmes ---------------- */
  function programs() {
    var P = C.programs;
    var modes = P.modes.map(function (m) {
      return '<article class="mode">' +
        '<div class="mode-top"><span class="mode-name">' + A(m.name) + '</span><span class="mode-tag">' + esc(m.tag) + '</span></div>' +
        '<p>' + A(m.desc) + '</p>' +
        '<div class="mode-meta"><span>' + A(m.length) + '</span><span>' + A(m.best) + '</span></div>' +
        '<ul>' + m.includes.map(function (i) { return '<li>' + A(i) + '</li>'; }).join('') + '</ul></article>';
    }).join('');
    var steps = P.steps.map(function (s) {
      return '<div class="step"><div class="step-n">' + esc(s.n) + '</div>' +
        '<div><h4>' + A(s.title) + '</h4><p>' + A(s.body) + '</p></div><div class="step-out">' + A(s.out) + '</div></div>';
    }).join('');
    var levels = P.levels.items.map(function (l) {
      return '<tr><td class="crit-name">' + A(l.name) + '<span>' + esc(l.ages) + '</span></td><td>' + A(l.focus) + '</td></tr>';
    }).join('');
    return pageHead(P.kicker, P.title, P.lead) +
      '<section class="section"><div class="container"><div class="grid grid-2">' + modes + '</div></div></section>' +
      '<section class="section section-alt"><div class="container">' +
        secHead({ ar: 'الخطوات', en: 'Steps' }, C.home.howTitle, C.home.howLead) +
        '<div class="steps">' + steps + '</div></div></section>' +
      '<section class="section"><div class="container">' +
        secHead({ ar: 'المستويات', en: 'Levels' }, P.levels.title, P.levels.lead) +
        '<div class="table-wrap"><table><thead><tr><th>' + A({ ar: 'المستوى', en: 'Level' }) + '</th><th>' +
        A({ ar: 'التركيز', en: 'Focus' }) + '</th></tr></thead><tbody>' + levels + '</tbody></table></div>' +
      '</div></section>' +
      '<section class="section section-alt"><div class="container">' +
        secHead({ ar: 'أسئلة', en: 'Questions' }, { ar: 'أسئلة بتتكرر', en: 'Questions that come up' }) +
        faqList(P.faq) + '</div></section>' +
      ctaBand(C.home.ctaTitle, C.home.ctaLead);
  }

  /* ---------------- packages ---------------- */
  function packages() {
    var K = C.packages;
    return pageHead(K.kicker, K.title, K.lead) +
      '<section class="section"><div class="container"><div class="pkg-grid">' +
        K.items.map(function (p) { return S.pkgCard(p); }).join('') + '</div>' +
        '<div class="note-box" style="margin-top:20px">' + A(K.note) + '</div>' +
      '</div></section>' +
      '<section class="section section-alt"><div class="container"><div class="split">' +
        '<div>' + secHead(null, ui.allPackages) + '<ul class="list-check">' +
          K.common.map(function (c) { return '<li>' + A(c) + '</li>'; }).join('') + '</ul></div>' +
        '<div>' + secHead(null, K.addons.title) + '<div class="stack">' +
          K.addons.items.map(function (a) {
            return '<div class="card" style="display:flex;justify-content:space-between;gap:14px;align-items:center">' +
              '<div><h3>' + A(a.name) + '</h3><p style="margin-top:4px">' + A(a.note) + '</p></div>' +
              '<div class="latin" style="font-size:1.1rem;white-space:nowrap">' + S.money(a.price) + ' <span style="font-size:.7rem;color:var(--muted-2)">' + A(ui.currency) + '</span></div>' +
            '</div>';
          }).join('') + '</div></div>' +
      '</div></div></section>' +
      '<section class="section"><div class="container">' +
        secHead({ ar: 'أسئلة', en: 'Questions' }, { ar: 'أسئلة عن الدفع والغياب', en: 'Payment and missed sessions' }) +
        faqList(K.faq) + '</div></section>' +
      ctaBand(C.home.ctaTitle, C.home.ctaLead);
  }

  /* ---------------- evaluation ---------------- */
  function evaluation() {
    var E = C.evaluation;
    var scale = E.scale.map(function (s) {
      return '<div class="scale-i"><b>' + esc(s.n) + '</b><span>' + A(s.label) + '</span><small>' + A(s.desc) + '</small></div>';
    }).join('');
    var axes = E.axes.map(function (a) {
      var rows = a.criteria.map(function (c) {
        return '<tr><td class="crit-name">' + A(c.en) + '<span>' + (lang === 'ar' ? esc(c.ar) : '') + '</span></td>' +
          '<td class="crit-how">' + A(c.how) + '</td></tr>';
      }).join('');
      return '<div class="axis-block">' +
        '<div class="axis-head">' +
          '<div class="axis-top"><span class="axis-en">' + esc(a.en) + '</span>' +
            '<span class="axis-name">' + A(lang === 'ar' ? a.ar : a.en) + '</span>' +
            '<span class="axis-weight">' + esc(a.weight) + '</span></div>' +
          '<p class="axis-sum">' + A(a.summary) + '</p>' +
          '<p class="axis-how"><b>' + A(ui.howMeasured) + ':</b> ' + A(a.how) + '</p>' +
        '</div>' +
        '<table class="crit-table"><thead><tr><th>' + A(ui.criterion) + '</th><th>' + A(ui.howMeasured) + '</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table>' +
      '</div>';
    }).join('');
    return pageHead(E.kicker, E.title, E.lead) +
      '<section class="section" style="padding-top:26px"><div class="container">' +
        secHead(null, E.scaleTitle) + '<div class="scale">' + scale + '</div></div></section>' +
      '<section class="section section-alt"><div class="container">' + axes + '</div></section>' +
      '<section class="section"><div class="container"><div class="split">' +
        '<div>' + secHead(null, E.reportTitle, E.reportLead) + '<ul class="list-check">' +
          E.reportPoints.map(function (p) { return '<li>' + A(p) + '</li>'; }).join('') + '</ul>' +
          '<div class="btn-row" style="margin-top:18px">' +
            '<a class="btn" href="login.html">' + A(ui.openPortal) + '</a>' +
            '<a class="btn btn-ghost" href="templates.html">' + A({ ar: 'نماذج التقييم', en: 'Evaluation sheets' }) + '</a>' +
          '</div></div>' +
        '<div>' + S.evalHeroCard(C.portal.demo, C.portal.demo.evals[1], C.portal.demo.evals[0]) + '</div>' +
      '</div></div></section>' +
      ctaBand(C.home.ctaTitle, C.home.ctaLead);
  }

  /* ---------------- templates + videos ---------------- */
  function templates() {
    var T = C.templates;
    var progs = T.programs.map(function (p) {
      var rows = p.week.map(function (d) {
        return '<tr><td class="tpl-day">' + A(d.day) + '</td><td>' + A(d.focus) + '</td>' +
          '<td><div class="tpl-blocks">' + d.blocks.map(function (b) { return '<span>' + A(b) + '</span>'; }).join('') + '</div></td></tr>';
      }).join('');
      return '<div class="tpl">' +
        '<div class="tpl-head"><div><div class="tpl-title">' + A(p.level) + ' · ' + esc(p.ages) + '</div>' +
          '<div class="tpl-sub">' + esc(p.weeks) + ' ' + A({ ar: 'أسابيع', en: 'weeks' }) + ' — ' + A(p.goal) + '</div></div>' +
          '<button class="btn btn-sm btn-ghost no-print" type="button" data-print>' + A(ui.print) + '</button></div>' +
        '<table class="tpl-week"><thead><tr><th>' + A(ui.day) + '</th><th>' + A(ui.focus) + '</th><th>' + A(ui.block) + '</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table>' +
        '<ul class="tpl-notes">' + p.notes.map(function (n) { return '<li>' + A(n) + '</li>'; }).join('') + '</ul>' +
      '</div>';
    }).join('');
    var sheets = T.sheets.map(function (s) {
      return '<div class="card"><h3>' + A(s.name) + '</h3><ul class="list-check" style="margin-top:12px">' +
        s.fields.map(function (f) { return '<li>' + A(f) + '</li>'; }).join('') + '</ul>' +
        '<button class="btn btn-sm btn-ghost no-print" type="button" data-print style="margin-top:14px">' + A(ui.print) + '</button></div>';
    }).join('');
    var vids = C.videos.map(function (v) {
      var cat = (C.evaluation.axes.filter(function (a) { return a.id === v.axis; })[0] || { en: v.axis, ar: v.axis });
      return '<a class="video" href="' + esc(v.url || '#') + '" target="_blank" rel="noopener">' +
        '<span class="video-thumb">' + (v.thumb ? '<img src="' + esc(v.thumb) + '" alt="" loading="lazy">' : '') +
          '<span class="video-play"><i></i></span></span>' +
        '<span class="video-body"><span class="video-cat">' + A(lang === 'ar' ? cat.ar : cat.en) + '</span>' +
          '<span class="video-t">' + A(v.title) + '</span>' +
          '<span class="video-d">' + esc(v.source || '') + '</span></span></a>';
    }).join('');
    return pageHead(T.kicker, T.title, T.lead) +
      '<section class="section" style="padding-top:26px"><div class="container">' +
        secHead({ ar: 'برامج', en: 'Programmes' }, T.programTitle, T.programLead) + progs + '</div></section>' +
      '<section class="section section-alt"><div class="container">' +
        secHead({ ar: 'أوراق', en: 'Sheets' }, T.sheetTitle, T.sheetLead) +
        '<div class="grid grid-2">' + sheets + '</div></div></section>' +
      '<section class="section"><div class="container">' +
        secHead({ ar: 'فيديو', en: 'Video' }, T.videoTitle, T.videoLead) +
        '<div class="video-grid">' + vids + '</div>' +
        '<div class="note-box" style="margin-top:18px">' + A(C.videosNote) + '</div></div></section>' +
      ctaBand(C.home.ctaTitle, C.home.ctaLead);
  }

  /* ---------------- login ---------------- */
  function loginPage() {
    var L = C.login;
    return '<section class="auth-wrap"><div class="container">' +
      '<div class="auth-card" style="margin-inline:auto">' +
        '<div class="kicker">' + A(L.kicker) + '</div>' +
        '<h1 class="h2" style="margin-top:10px;font-size:1.5rem">' + A(L.title) + '</h1>' +
        '<p class="lead" style="margin-top:10px;font-size:.94rem">' + A(L.lead) + '</p>' +
        '<form class="form" data-login-form style="margin-top:18px;padding:0;border:none;background:none">' +
          '<div class="field"><label for="p-code">' + A(L.code) + '</label>' +
            '<input id="p-code" name="code" autocomplete="username" autocapitalize="characters" placeholder="SC-1001" required></div>' +
          '<div class="field"><label for="p-pass">' + A(L.pass) + '</label>' +
            '<input id="p-pass" name="pass" type="password" autocomplete="current-password" required></div>' +
          '<button class="btn btn-block" type="submit">' + A(L.submit) + '</button>' +
          '<p class="form-err" data-login-err hidden></p>' +
        '</form>' +
        '<div class="demo-hint"><b>' + A(L.demoTitle) + '</b><br>' + A(L.demoBody) + '</div>' +
        '<p class="demo-note">' + A(L.note) + '</p>' +
      '</div></div></section>';
  }

  /* ---------------- player page ---------------- */
  function portal() {
    var P = window.SC_PLAYER ? window.SC_PLAYER.load() : null;
    if (!P) {
      location.replace('login.html');
      return '<section class="section"><div class="container"><p class="lead">' + A(C.login.noSession) + '</p></div></section>';
    }
    var L = C.login, uiP = C.ui;
    var evals = P.evals || [];
    var cur = evals[evals.length - 1], prev = evals.length > 1 ? evals[evals.length - 2] : null;
    var axes = C.evaluation.axes;
    var head = '<section class="dash-top"><div class="container"><div class="dash-id">' +
      '<div class="avatar-ring"><img src="' + C.brand.logoMark + '" alt=""></div>' +
      '<div><div class="dash-name">' + A(P.name) + '</div><div class="dash-meta">' +
        '<span class="chip">' + A(uiP.playerCode) + ' <b>' + esc(P.code) + '</b></span>' +
        (P.level ? '<span class="chip">' + A(P.level) + '</span>' : '') +
        (P.position ? '<span class="chip">' + A(P.position) + '</span>' : '') +
      '</div></div>' +
      '<div style="margin-inline-start:auto" class="btn-row no-print">' +
        '<button class="btn btn-sm btn-ghost" type="button" data-print>' + A(uiP.print) + '</button>' +
        '<button class="btn btn-sm btn-ghost" type="button" data-logout>' + A(L.logout) + '</button>' +
      '</div></div></div></section>';

    if (!cur) {
      return head + '<section class="section"><div class="container"><div class="note-box">' +
        A({ ar: 'مفيش تقييم متسجل لسه. أول تقييم بيظهر هنا بعد أول ٤ أسابيع.', en: 'No evaluation recorded yet. The first one appears here after the first 4 weeks.' }) +
        '</div></div></section>';
    }

    var overall = axes.reduce(function (s, a) { return s + S.axisScore(cur.scores, a); }, 0) / axes.length;
    var prevOverall = prev ? axes.reduce(function (s, a) { return s + S.axisScore(prev.scores, a); }, 0) / axes.length : null;

    var detail = axes.map(function (a) {
      var rows = a.criteria.map(function (c) {
        var v = cur.scores[c.id] || 0, p = prev ? prev.scores[c.id] : null;
        var dots = '';
        for (var i = 1; i <= 5; i++) dots += '<i class="' + (i <= v ? 'on' : '') + '"></i>';
        return '<div class="crit-row"><div class="crit-row-name">' + A(lang === 'ar' && c.ar ? c.ar : c.en) +
          '<small>' + A(c.how) + '</small></div>' +
          '<div class="crit-row-val"><span class="crit-score">' + v + '/5</span>' +
          '<span class="crit-dots">' + dots + '</span>' + S.deltaBadge(v, p) + '</div></div>';
      }).join('');
      return '<div class="axis-block"><div class="axis-head"><div class="axis-top">' +
        '<span class="axis-en">' + esc(a.en) + '</span><span class="axis-name">' + A(lang === 'ar' ? a.ar : a.en) + '</span>' +
        '<span class="axis-weight">' + S.axisScore(cur.scores, a).toFixed(1) + ' / 5</span></div>' +
        '<p class="axis-sum">' + A(a.summary) + '</p></div>' +
        '<div style="padding:6px 20px 14px">' + rows + '</div></div>';
    }).join('');

    var plan = (P.plan || []).map(function (p) {
      return '<div class="card"><span class="card-num">' + A({ ar: 'أولوية', en: 'Priority' }) + ' ' + p.pri + '</span>' +
        '<h3>' + A(p.target) + '</h3><p style="margin-top:6px">' + A(p.action) + '</p>' +
        '<div class="area-foot" style="margin-top:10px"><span class="area-prev">' + esc(p.from) + ' → <b>' + esc(p.to) + '</b></span></div></div>';
    }).join('');

    var sessions = (P.sessions || []).map(function (s) {
      return '<div class="session"><div class="session-t">' + A(s.day) + ' — ' + A(s.focus) + '</div>' +
        '<div class="session-m"><span class="session-mode">' + A(s.mode) + '</span><span>' + esc(s.time) + '</span></div></div>';
    }).join('');

    var history = evals.slice(0, -1).reverse().map(function (e) {
      var o = axes.reduce(function (s, a) { return s + S.axisScore(e.scores, a); }, 0) / axes.length;
      return '<div class="event"><div class="event-date"><b>' + esc((e.date || '').slice(8, 10)) + '</b><span>' + esc((e.date || '').slice(5, 7)) + '</span></div>' +
        '<div><div class="event-t">' + A(e.label) + '</div><div class="event-m">' + A(uiP.overall) + ' ' + o.toFixed(1) + ' / 5</div></div></div>';
    }).join('');

    return head +
      '<section class="section" style="padding-top:18px"><div class="container">' +
        '<div class="eval-hero" style="margin-top:0">' +
          '<div class="eval-hero-top">' +
            '<div class="eval-score"><span class="eval-label">' + A(uiP.overall) + ' · ' + A(cur.label) + '</span>' +
              '<div class="eval-big"><b>' + overall.toFixed(1) + '</b><small>/ 5</small></div>' +
              '<div class="eval-foot">' + S.deltaBadge(overall, prevOverall) + '<span class="small">' + A(uiP.previous) + '</span></div>' +
              (P.level ? '<div class="chip" style="margin-top:10px">' + A(L.level) + ': <b>' + A(P.level) + '</b></div>' : '') +
            '</div>' +
            '<div class="chart" style="flex:1 1 220px;max-width:300px">' + S.radar(cur, prev) + '</div>' +
          '</div>' +
          '<div class="area-grid">' + axes.map(function (a) {
            var v = S.axisScore(cur.scores, a), p = prev ? S.axisScore(prev.scores, a) : null;
            return '<div class="area"><div class="area-top"><span class="area-name">' + A(lang === 'ar' ? a.ar : a.en) +
              '<span>' + esc(a.en) + '</span></span><span class="area-val">' + v.toFixed(1) + '</span></div>' +
              '<div class="bar"><i style="width:' + (v / 5 * 100).toFixed(0) + '%"></i></div>' +
              '<div class="area-foot">' + S.deltaBadge(v, p) + '<span class="area-prev">' + A(uiP.previous) + ' <b>' + (p == null ? '—' : p.toFixed(1)) + '</b></span></div></div>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="next-eval"><div><b>' + A(uiP.nextEval) + '</b><span>' + esc(P.nextDate || '—') + '</span></div>' +
          '<div class="chip">' + A({ ar: 'كل ٤ أسابيع', en: 'Every 4 weeks' }) + '</div></div>' +
        (cur.note ? '<div class="coach-note"><div class="coach-note-head"><span class="eval-label">' + A(uiP.coachNote) + '</span></div>' +
          '<p>' + A(cur.note) + '</p><div class="coach-sign">— ' + esc(C.brand.name) + ' · ' + esc(C.brand.descriptor) + '</div></div>' : '') +
        '<h2 class="h2" style="margin-top:34px">' + A({ ar: 'كل معيار لوحده', en: 'Every criterion on its own' }) + '</h2>' +
        '<p class="lead" style="margin-top:10px;max-width:62ch">' + A({
          ar: 'الدرجة، والفرق عن الشهر اللي فات، وإزاي اتقاس. نفس اللي في التقرير الورقي.',
          en: 'The score, the change since last month, and how it was measured. The same as the printed report.'
        }) + '</p><div style="margin-top:18px">' + detail + '</div>' +
        (plan ? '<h2 class="h2" style="margin-top:34px">' + A({ ar: 'خطة الشهر', en: "This month's plan" }) + '</h2><div class="grid grid-3" style="margin-top:16px">' + plan + '</div>' : '') +
        (sessions ? '<h2 class="h2" style="margin-top:34px">' + A({ ar: 'مواعيد الجلسات', en: 'Session times' }) + '</h2><div class="stack" style="margin-top:16px">' + sessions + '</div>' : '') +
        (history ? '<h2 class="h2" style="margin-top:34px">' + A(L.history) + '</h2><div class="stack" style="margin-top:16px">' + history + '</div>' : '') +
        '<div class="dash-foot no-print"><span class="small" style="max-width:46ch">' + A(L.note) + '</span>' +
          '<button class="btn btn-sm btn-ghost" type="button" data-logout>' + A(L.logout) + '</button></div>' +
      '</div></section>';
  }

  /* ---------------- contact ---------------- */
  function contact() {
    var K = C.contactPage, F = C.form;
    var opts = function (arr) {
      return '<option value="">' + A(ui.selectPlaceholder) + '</option>' + arr.map(function (o) {
        return '<option value="' + A(o) + '">' + A(o) + '</option>';
      }).join('');
    };
    return pageHead(K.kicker, K.title, K.lead) +
      '<section class="section" style="padding-top:26px"><div class="container"><div class="split">' +
        '<form class="form" data-book-form>' +
          '<div class="field"><label for="f-name">' + A(ui.formName) + '</label><input id="f-name" name="name" required></div>' +
          '<div class="field-2">' +
            '<div class="field"><label for="f-age">' + A(ui.formAge) + '</label><select id="f-age" name="age">' + opts(F.ages) + '</select></div>' +
            '<div class="field"><label for="f-pos">' + A(ui.position) + '</label><select id="f-pos" name="position">' + opts(F.positions) + '</select></div>' +
          '</div>' +
          '<div class="field"><label for="f-mode">' + A(ui.formMode) + '</label><select id="f-mode" name="mode">' + opts(C.programs.modes.map(function (m) { return m.name; })) + '</select></div>' +
          '<div class="field"><label for="f-notes">' + A(ui.formNotes) + '</label><textarea id="f-notes" name="notes" rows="3"></textarea></div>' +
          '<button class="btn btn-wa" type="submit">' + A(ui.formSubmit) + '</button>' +
          '<p class="form-note">' + A(ui.formNote) + '</p>' +
          '<p class="form-err" data-form-err hidden></p>' +
        '</form>' +
        '<div>' +
          secHead(null, K.introTitle) + '<ul class="list-check">' +
            K.intro.map(function (i) { return '<li>' + A(i) + '</li>'; }).join('') + '</ul>' +
          '<div class="card" style="margin-top:18px">' +
            '<h3>' + A(K.placeTitle) + '</h3>' +
            '<p style="margin-top:8px">' + A(C.contact.venue) + (t(C.contact.venueDetail) ? ' — ' + A(C.contact.venueDetail) : '') + '</p>' +
            '<p style="margin-top:6px">' + A(C.contact.hours) + '</p>' +
            '<div class="btn-row" style="margin-top:14px">' +
              '<a class="btn btn-sm btn-wa" href="' + S.wa(S.waGeneral()) + '" target="_blank" rel="noopener">' + A(ui.whatsapp) + '</a>' +
              '<a class="btn btn-sm btn-ghost" href="tel:' + C.contact.phoneTel + '">' + esc(C.contact.phoneShow) + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></div></section>' +
      '<section class="section section-alt"><div class="container">' +
        secHead(null, K.faqTitle) + faqList(K.faq) + '</div></section>';
  }

  var RENDER = {
    home: S.home, programs: programs, packages: packages, evaluation: evaluation,
    templates: templates, portal: portal, login: loginPage, contact: contact
  };
  var TITLES = {
    home: { ar: 'SARY — تدريب فردي لكرة القدم في الإسكندرية', en: 'SARY — Private football training in Alexandria' },
    programs: { ar: 'البرنامج — SARY', en: 'Programme — SARY' },
    packages: { ar: 'الباقات والأسعار — SARY', en: 'Packages and prices — SARY' },
    evaluation: { ar: 'التقييم: ٤ محاور و٢٠ معيار — SARY', en: 'Evaluation: 4 axes, 20 criteria — SARY' },
    templates: { ar: 'نماذج التدريب والتقييم — SARY', en: 'Training and evaluation templates — SARY' },
    portal: { ar: 'بوابة اللاعب — SARY', en: 'Player portal — SARY' },
    login: { ar: 'دخول اللاعب — SARY', en: 'Player login — SARY' },
    contact: { ar: 'تواصل واحجز — SARY', en: 'Contact and booking — SARY' },
    studio: { ar: 'الاستوديو — تعديل الموقع', en: 'Studio — edit the site' }
  };

  /* ---------------- boot ---------------- */
  function boot() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var head = document.getElementById('sc-head'), foot = document.getElementById('sc-foot'), main = document.getElementById('main');
    if (head) head.innerHTML = S.header();
    if (foot) foot.innerHTML = S.footer();
    if (main && RENDER[S.page]) main.innerHTML = RENDER[S.page]();
    if (TITLES[S.page]) document.title = t(TITLES[S.page]);
    var md = document.querySelector('meta[name="description"]');
    if (md && C.home && C.home.lead) md.setAttribute('content', t(C.home.lead).slice(0, 180));
    if (S.isPreview) {
      var b = document.createElement('div');
      b.className = 'draft-banner no-print';
      b.textContent = t({ ar: 'معاينة مسودة من الاستوديو — مش منشورة', en: 'Studio draft preview — not published' });
      document.body.insertBefore(b, document.body.firstChild);
    }
    wire();
  }

  function wire() {
    var sw = document.querySelector('[data-lang-sw]');
    if (sw) sw.addEventListener('click', function () {
      var next = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('sc.lang', next); } catch (e) {}
      var u = location.pathname + location.search.replace(/[?&]lang=(ar|en)/, '');
      location.href = u;
    });
    var mb = document.querySelector('[data-menu-btn]');
    var mn = document.querySelector('[data-mobile-nav]');
    if (mb && mn) mb.addEventListener('click', function () {
      var open = mn.classList.toggle('open');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-print]'), function (b) {
      b.addEventListener('click', function () { window.print(); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-logout]'), function (b) {
      b.addEventListener('click', function () {
        if (window.SC_PLAYER) window.SC_PLAYER.logout();
        location.href = 'login.html';
      });
    });
    var lf = document.querySelector('[data-login-form]');
    if (lf) lf.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = lf.querySelector('[data-login-err]');
      var code = lf.querySelector('[name="code"]').value.trim();
      var pass = lf.querySelector('[name="pass"]').value;
      function fail(msg) { if (err) { err.hidden = false; err.textContent = msg; } }
      if (!code || !pass) { fail(t(C.login.missing)); return; }
      if (!window.SC_PLAYER) { fail(t(C.login.err)); return; }
      window.SC_PLAYER.login(code, pass).then(function () {
        location.href = 'portal.html';
      }).catch(function () { fail(t(C.login.err)); });
    });
    var form = document.querySelector('[data-book-form]');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
      if (!g('name')) {
        var err = form.querySelector('[data-form-err]');
        if (err) { err.hidden = false; err.textContent = t({ ar: 'اكتب اسم اللاعب الأول.', en: 'Add the player name first.' }); }
        return;
      }
      var lines = [
        t({ ar: 'مرحبًا كوتش ساري، عايز أحجز تقييم البداية في ساريز كلوب.', en: "Hello Coach Sary, I'd like to book the first assessment at SARY'S CLUB." }),
        t({ ar: 'اسم اللاعب: ', en: 'Player: ' }) + g('name'),
        t({ ar: 'السن: ', en: 'Age: ' }) + g('age'),
        t({ ar: 'المركز: ', en: 'Position: ' }) + g('position'),
        t({ ar: 'البداية: ', en: 'Start with: ' }) + g('mode'),
        g('notes') ? t({ ar: 'ملاحظات: ', en: 'Notes: ' }) + g('notes') : ''
      ].filter(Boolean);
      window.open(S.wa(lines.join('\n')), '_blank', 'noopener');
    });
  }

  if (document.getElementById('main')) boot();
  else document.addEventListener('DOMContentLoaded', boot);
})();
