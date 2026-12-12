/* ================================================================
   SARY — admin.js
   لوحة التحكم: باسورد → تعديل المحتوى والباقات والأسعار واللاعبين
   والتقييمات والخطط، والنشر على جيت هاب.
   ملاحظة صريحة: الموقع ثابت (GitHub Pages) — الباسورد ده قفل على
   الواجهة مش تشفير على سيرفر. الحماية الحقيقية إن التعديل والنشر
   محتاجين توكن جيت هاب بتاعك.
   ================================================================ */
(function () {
  var C = window.SC, E = window.SC_EDITOR;
  if (!C || !E) return;
  var LS_DRAFT = 'sc.draft', LS_GH = 'sc.github', LS_ADMIN = 'sc.admin', LS_PASS = 'sc.admin.pass';
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var esc = E.esc;

  var state = {
    tab: 'content',
    draft: (function () { try { var d = localStorage.getItem(LS_DRAFT); if (d) return JSON.parse(d); } catch (e) {} return clone(C); })(),
    players: [], player: null, playerPath: '', msg: '', msgKind: '', section: 'brand'
  };

  /* ---------------- crypto + github ---------------- */
  function sha256(s) {
    return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  }
  function gh() { try { return JSON.parse(localStorage.getItem(LS_GH) || '{}'); } catch (e) { return {}; } }
  function setGh(o) { localStorage.setItem(LS_GH, JSON.stringify(o)); }
  function apiUrl(path) {
    var g = gh();
    return 'https://api.github.com/repos/' + (g.owner || 'ahmedsary11as') + '/' + (g.repo || 'Sary-Club') + '/contents/' + path;
  }
  function ghHeaders() {
    var g = gh();
    return { Authorization: 'Bearer ' + g.token, Accept: 'application/vnd.github+json' };
  }
  function b64(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function unb64(b) {
    var bin = atob(String(b).replace(/\s/g, ''));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function putFile(path, text, message) {
    var g = gh(), branch = g.branch || 'main';
    return fetch(apiUrl(path) + '?ref=' + encodeURIComponent(branch), { headers: ghHeaders() })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cur) {
        var body = { message: message, content: b64(text), branch: branch };
        if (cur && cur.sha) body.sha = cur.sha;
        return fetch(apiUrl(path), { method: 'PUT', headers: ghHeaders(), body: JSON.stringify(body) });
      })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.message || ('HTTP ' + r.status)); return j; }); });
  }

  /* ---------------- gate ---------------- */
  function isIn() { return sessionStorage.getItem(LS_ADMIN) === '1'; }
  function gate(msg) {
    var main = document.getElementById('main');
    main.innerHTML = '<section class="auth-wrap"><div class="container"><div class="auth-card" style="margin-inline:auto">' +
      '<div class="kicker">لوحة التحكم</div>' +
      '<h1 class="h2" style="margin-top:10px;font-size:1.5rem">دخول المدرب</h1>' +
      '<p class="lead" style="margin-top:10px;font-size:.92rem">الصفحة دي ليك انت. منها بتعدّل الصفحات والباقات والأسعار ونصوص كل حاجة، وبتدير اللاعبين والتقييمات.</p>' +
      '<form class="form" data-gate style="margin-top:16px;padding:0;border:none;background:none">' +
        '<div class="field"><label for="a-pass">الباسورد</label><input id="a-pass" type="password" name="pass" required autocomplete="current-password"></div>' +
        '<button class="btn btn-block" type="submit">دخول</button>' +
        '<p class="form-err" data-gate-err' + (msg ? '' : ' hidden') + '>' + esc(msg || '') + '</p>' +
      '</form>' +
      '<p class="demo-note">الباسورد بيتغيّر من الإعدادات بعد الدخول.</p>' +
      '</div></div></section>';
    var f = main.querySelector('[data-gate]');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = f.querySelector('[name="pass"]').value;
      sha256(v).then(function (h) {
        if (h === C.admin.passHash) { sessionStorage.setItem(LS_ADMIN, '1'); render(); }
        else gate('الباسورد غلط.');
      });
    });
  }

  /* ---------------- shell ---------------- */
  function render() {
    if (!isIn()) { gate(); return; }
    var main = document.getElementById('main');
    var tabs = [['content', 'المحتوى'], ['players', 'اللاعبون'], ['settings', 'الإعدادات']].map(function (t) {
      return '<button class="st-tab" type="button" data-tab="' + t[0] + '" aria-selected="' + (state.tab === t[0]) + '">' + t[1] + '</button>';
    }).join('');
    main.innerHTML =
      '<div class="studio-bar"><div class="container studio-bar-in">' +
        '<strong style="font-family:var(--font-display);letter-spacing:.16em;font-size:.72rem">SARY ADMIN</strong>' +
        '<span class="studio-status ' + (state.msgKind || '') + '" data-msg>' + esc(state.msg) + '</span>' +
        '<button class="btn btn-sm btn-ghost" type="button" data-logout style="margin-inline-start:auto">خروج</button>' +
      '</div></div>' +
      '<section class="section" style="padding-top:18px"><div class="container">' +
        '<div class="st-tabs">' + tabs + '</div>' +
        '<div class="st-panel"' + (state.tab === 'content' ? '' : ' hidden') + ' data-panel="content">' + contentPanel() + '</div>' +
        '<div class="st-panel"' + (state.tab === 'players' ? '' : ' hidden') + ' data-panel="players">' + playersPanel() + '</div>' +
        '<div class="st-panel"' + (state.tab === 'settings' ? '' : ' hidden') + ' data-panel="settings">' + settingsPanel() + '</div>' +
      '</div></section>';
    wire();
  }

  /* ---------------- content tab ---------------- */
  var SECTIONS = [
    ['brand', 'الهوية'], ['contact', 'التواصل'], ['home', 'الرئيسية'], ['programs', 'البرنامج'],
    ['packages', 'الباقات'], ['evaluation', 'التقييم'], ['templates', 'النماذج'],
    ['videos', 'الفيديوهات'], ['portal', 'بوابة اللاعب'], ['login', 'دخول اللاعب'],
    ['contactPage', 'صفحة التواصل'], ['form', 'نموذج الحجز'], ['ui', 'نصوص الواجهة'],
    ['nav', 'القائمة'], ['footer', 'الفوتر']
  ];
  function contentPanel() {
    var chips = SECTIONS.map(function (x) {
      return '<button type="button" class="st-tab" data-section="' + x[0] + '" aria-selected="' + (state.section === x[0]) + '">' + x[1] + '</button>';
    }).join('');
    return '<div class="btn-row" style="margin-bottom:14px">' +
        '<button class="btn btn-sm" type="button" data-act="save">حفظ المسودة</button>' +
        '<button class="btn btn-sm btn-ghost" type="button" data-act="preview">معاينة</button>' +
        '<button class="btn btn-sm btn-ghost" type="button" data-act="download">تنزيل content.js</button>' +
        '<button class="btn btn-sm btn-ghost" type="button" data-act="publish">نشر المحتوى</button>' +
      '</div>' +
      '<div class="note-box" style="margin-bottom:16px">اختار القسم اللي عايز تعدله. كل نص وسعر ولينك وصورة على الموقع موجود هنا. ' +
        'بعد التعديل: <b>حفظ المسودة</b> ← <b>معاينة</b> ← <b>نشر المحتوى</b>. النشر بيرفع ملف واحد (<code>assets/js/content.js</code>) وجيت هاب بيبني الموقع لوحده.</div>' +
      '<div class="st-tabs" style="margin-bottom:14px">' + chips + '</div>' +
      '<div data-editor="content"></div>';
  }

  /* ---------------- players tab ---------------- */
  function playersPanel() {
    var g = gh();
    if (!g.token) {
      return '<div class="note-box">عشان تدير اللاعبين لازم توكن جيت هاب (من <b>الإعدادات</b>). ' +
        'التوكن هو اللي بيخليك تقرا وتكتب ملفات اللاعبين في الريبو من المتصفح.</div>';
    }
    var list = state.players.length
      ? state.players.map(function (p) {
          return '<button type="button" class="card" data-player="' + esc(p.path) + '" style="text-align:start;cursor:pointer;display:block;width:100%;margin-bottom:8px">' +
            '<div style="display:flex;justify-content:space-between;gap:10px;align-items:center">' +
              '<div><h3>' + esc(p.name || p.file) + '</h3>' +
              '<p style="margin-top:4px">' + esc(p.code || '') + (p.level ? ' · ' + esc(p.level) : '') + '</p></div>' +
              '<span class="chip">' + (p.evals ? p.evals + ' تقييم' : '') + '</span></div></button>';
        }).join('')
      : '<p class="lead">مفيش لاعبين في الريبو لسه. اعمل أول لاعب من الزرار تحت.</p>';
    var editor = state.player
      ? '<div style="margin-top:22px"><div class="btn-row" style="margin-bottom:12px">' +
          '<button class="btn btn-sm" type="button" data-act="save-player">حفظ اللاعب على جيت هاب</button>' +
          '<button class="btn btn-sm btn-ghost" type="button" data-act="close-player">إغلاق</button></div>' +
          '<div class="note-box" style="margin-bottom:14px">الكود: <b>' + esc(state.player.code || '') + '</b> — ' +
          'ده اللي اللاعب بيدخل بيه مع الباسورد اللي حددته. الدرجات من ١ لـ٥ في كل معيار.</div>' +
          '<div data-editor="player"></div></div>'
      : '';
    return '<div class="btn-row" style="margin-bottom:14px">' +
        '<button class="btn btn-sm" type="button" data-act="refresh-players">تحديث القائمة</button>' +
        '<button class="btn btn-sm btn-ghost" type="button" data-act="new-player">+ لاعب جديد</button>' +
      '</div>' +
      '<div data-new-player hidden style="margin-bottom:16px">' +
        '<div class="st-item"><div class="st-body">' +
          '<div class="st-bi">' +
            '<div class="st-cell"><em>الاسم (عربي)</em><input data-np="nameAr"></div>' +
            '<div class="st-cell"><em>Name (English)</em><input data-np="nameEn"></div>' +
          '</div>' +
          '<div class="st-bi">' +
            '<div class="st-cell"><em>كود اللاعب</em><input data-np="code" placeholder="SC-1002"></div>' +
            '<div class="st-cell"><em>الباسورد</em><input data-np="pass" placeholder="اختيار اللاعب"></div>' +
          '</div>' +
          '<div class="st-bi">' +
            '<div class="st-cell"><em>المستوى</em><input data-np="level" placeholder="تطوير · U13"></div>' +
            '<div class="st-cell"><em>المركز</em><input data-np="position" placeholder="وسط ملعب"></div>' +
          '</div>' +
          '<button class="btn btn-sm" type="button" data-act="create-player">إنشاء اللاعب وحفظه</button>' +
        '</div></div>' +
      '</div>' +
      '<div>' + list + '</div>' + editor;
  }

  /* ---------------- settings tab ---------------- */
  function settingsPanel() {
    var g = gh();
    return '<fieldset class="st-fieldset"><legend>جيت هاب</legend><div class="st-body">' +
        '<div class="st-row"><label class="st-lbl">توكن (Fine-grained token — صلاحية Contents: Read and write على الريبو)</label>' +
          '<input type="password" data-gh="token" value="' + esc(g.token || '') + '" placeholder="github_pat_..."></div>' +
        '<div class="st-bi">' +
          '<div class="st-cell"><em>Owner</em><input data-gh="owner" value="' + esc(g.owner || 'ahmedsary11as') + '"></div>' +
          '<div class="st-cell"><em>Repo</em><input data-gh="repo" value="' + esc(g.repo || 'Sary-Club') + '"></div>' +
        '</div>' +
        '<div class="st-bi">' +
          '<div class="st-cell"><em>Branch</em><input data-gh="branch" value="' + esc(g.branch || 'main') + '"></div>' +
          '<div class="st-cell"><em>مجلد اللاعبين</em><input data-gh="players" value="' + esc(g.players || 'assets/data/players') + '"></div>' +
        '</div>' +
        '<p class="form-note">التوكن بيتحفظ في المتصفح بس، ومش بيتبعت لأي حاجة غير جيت هاب.</p>' +
      '</div></fieldset>' +
      '<fieldset class="st-fieldset"><legend>باسورد لوحة التحكم</legend><div class="st-body">' +
        '<div class="st-bi">' +
          '<div class="st-cell"><em>الباسورد الجديد</em><input type="password" data-newpass></div>' +
          '<div class="st-cell"><em>تأكيد</em><input type="password" data-newpass2></div>' +
        '</div>' +
        '<button class="btn btn-sm" type="button" data-act="change-pass">تغيير الباسورد</button>' +
        '<p class="form-note">التغيير بيتحفظ في المحتوى — لازم تعمل <b>نشر المحتوى</b> بعده عشان يثبت.</p>' +
      '</div></fieldset>' +
      '<div class="note-box">الموقع ثابت على GitHub Pages، يعني الباسورد ده قفل على الواجهة مش تشفير على سيرفر: ' +
        'اللي يعرف اللينك ويقرا ملفات الموقع يقدر يشوف الكود. الحماية الحقيقية إن أي تعديل أو نشر محتاج توكن جيت هاب بتاعك — ' +
        'وملفات اللاعبين مشفّرة باسم مش قابل للتخمين من الكود والباسورد، فمحدش بيوصل لملف لاعب غير صاحبه. ' +
        'لو عايز خصوصية كاملة (مفيش أي محاولة تخمين)، اللاعبين يبقوا على نسخة فيها سيرفر.</div>';
  }

  /* ---------------- wiring ---------------- */
  function wire() {
    var main = document.getElementById('main');
    if (!main || main.dataset.wired === '1') {
      if (main) {
        main.dataset.wired = '1';
        main.addEventListener('click', onClick);
        main.addEventListener('input', onInput);
      }
    }
    var ce = main.querySelector('[data-editor="content"]');
    if (ce) {
      var one = {}; one[state.section] = state.draft[state.section];
      E.create(one, ce, { onChange: function () {} });
    }
    var pe = main.querySelector('[data-editor="player"]');
    if (pe && state.player) E.create(state.player, pe, { onChange: function () {} });
  }

  function onInput(e) {
    var el = e.target;
    if (el.dataset.gh) { var g = gh(); g[el.dataset.gh] = el.value; setGh(g); }
  }

  function onClick(e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.logout) { sessionStorage.removeItem(LS_ADMIN); render(); return; }
    if (b.dataset.tab) { state.tab = b.dataset.tab; state.msg = ''; render(); return; }
    if (b.dataset.section) { state.section = b.dataset.section; render(); return; }
    if (b.dataset.player) { loadPlayer(b.dataset.player); return; }

    var act = b.dataset.act;
    if (act === 'save') {
      localStorage.setItem(LS_DRAFT, JSON.stringify(state.draft));
      flash('المسودة اتحفظت', 'ok');
    }
    if (act === 'preview') {
      localStorage.setItem(LS_DRAFT, JSON.stringify(state.draft));
      window.open('index.html?preview=1', '_blank');
    }
    if (act === 'download') {
      download(contentFile(), 'content.js');
      flash('نزل content.js — ارفعه مكان assets/js/content.js', 'ok');
    }
    if (act === 'publish') {
      if (!gh().token) { flash('محتاج توكن جيت هاب من الإعدادات', 'err'); return; }
      flash('بينشر…');
      putFile('assets/js/content.js', contentFile(), 'content: update from the admin panel')
        .then(function () { flash('المحتوى اتنشر ✓ — جيت هاب بيبني الموقع دلوقتي', 'ok'); })
        .catch(function (err) { flash('النشر فشل: ' + err.message, 'err'); });
    }
    if (act === 'refresh-players') loadPlayers();
    if (act === 'new-player') {
      var box = document.querySelector('[data-new-player]');
      if (box) box.hidden = !box.hidden;
    }
    if (act === 'create-player') createPlayer();
    if (act === 'close-player') { state.player = null; render(); }
    if (act === 'save-player') savePlayer();
    if (act === 'change-pass') changePass();
  }

  function flash(msg, kind) {
    state.msg = msg; state.msgKind = kind || '';
    var el = document.querySelector('[data-msg]');
    if (el) { el.textContent = msg; el.className = 'studio-status ' + (kind || ''); }
  }
  function contentFile() {
    return '/* SARY — content.js (من لوحة التحكم ' + new Date().toISOString().slice(0, 10) + ') */\n' +
      'window.SC = ' + JSON.stringify(state.draft, null, 2) + ';\n';
  }
  function download(text, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/javascript;charset=utf-8' }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1200);
  }

  /* ---------------- players ---------------- */
  function playerDir() { return gh().players || 'assets/data/players'; }
  function loadPlayers() {
    flash('بيجيب اللاعبين…');
    fetch(apiUrl(playerDir()) + '?ref=' + encodeURIComponent(gh().branch || 'main'), { headers: ghHeaders() })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (list) {
        var files = (Array.isArray(list) ? list : []).filter(function (f) { return /\.json$/.test(f.name); });
        return Promise.all(files.map(function (f) {
          return fetch(apiUrl(f.path), { headers: ghHeaders() })
            .then(function (r) { return r.json(); })
            .then(function (j) {
              try {
                var p = JSON.parse(unb64(j.content));
                return { path: f.path, file: f.name, name: p.name && (p.name.ar || p.name.en), code: p.code,
                  level: p.level && (p.level.ar || p.level.en), evals: (p.evals || []).length };
              } catch (e) { return { path: f.path, file: f.name }; }
            });
        }));
      })
      .then(function (arr) { state.players = arr; flash(arr.length + ' لاعب', 'ok'); render(); })
      .catch(function (err) { flash('مقدرتش أجيب القائمة: ' + err.message, 'err'); });
  }
  function loadPlayer(path) {
    flash('بيفتح ملف اللاعب…');
    fetch(apiUrl(path), { headers: ghHeaders() })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        state.player = JSON.parse(unb64(j.content));
        state.playerPath = path;
        flash('', '');
        render();
      })
      .catch(function (err) { flash('مقدرتش أفتح الملف: ' + err.message, 'err'); });
  }
  function savePlayer() {
    if (!state.player) return;
    var text = JSON.stringify(state.player, null, 2) + '\n';
    flash('بيحفظ…');
    putFile(state.playerPath, text, 'player: update ' + (state.player.code || state.playerPath))
      .then(function () { flash('اتحفظ ✓ — اللاعب هيشوف التحديث أول ما يفتح صفحته', 'ok'); })
      .catch(function (err) { flash('الحفظ فشل: ' + err.message, 'err'); });
  }
  function createPlayer() {
    var g = function (n) { var el = document.querySelector('[data-np="' + n + '"]'); return el ? el.value.trim() : ''; };
    var code = g('code'), pass = g('pass');
    if (!code || !pass) { flash('اكتب الكود والباسورد', 'err'); return; }
    var scores = {};
    C.evaluation.axes.forEach(function (a) {
      a.criteria.forEach(function (c) { scores[c.id] = 3; });
    });
    var today = new Date().toISOString().slice(0, 10);
    var player = {
      code: code.toUpperCase(),
      name: { ar: g('nameAr'), en: g('nameEn') || g('nameAr') },
      level: { ar: g('level'), en: g('level') },
      position: { ar: g('position'), en: g('position') },
      since: today.slice(0, 7),
      nextDate: '',
      evals: [{
        id: today.slice(0, 7), date: today,
        label: { ar: 'تقييم البداية', en: 'Baseline evaluation' },
        scores: scores, note: { ar: '', en: '' }
      }],
      plan: [], sessions: []
    };
    flash('بينشئ الملف…');
    window.SC_PLAYER.key(code, pass).then(function (h) {
      var path = playerDir() + '/' + h + '.json';
      return putFile(path, JSON.stringify(player, null, 2) + '\n', 'player: add ' + player.code)
        .then(function () {
          flash('اللاعب اتعمل ✓ — الكود ' + player.code + ' والباسورد اللي كتبته', 'ok');
          loadPlayers();
        });
    }).catch(function (err) { flash('فشل: ' + err.message, 'err'); });
  }
  function changePass() {
    var a = document.querySelector('[data-newpass]'), b = document.querySelector('[data-newpass2]');
    if (!a || !b || !a.value) { flash('اكتب الباسورد الجديد', 'err'); return; }
    if (a.value !== b.value) { flash('الباسوردين مش زي بعض', 'err'); return; }
    sha256(a.value).then(function (h) {
      state.draft.admin = state.draft.admin || {};
      state.draft.admin.passHash = h;
      localStorage.setItem(LS_DRAFT, JSON.stringify(state.draft));
      flash('الباسورد اتغير — اضغط نشر المحتوى عشان يثبت', 'ok');
      a.value = ''; b.value = '';
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    if (document.getElementById('main')) render();
    else document.addEventListener('DOMContentLoaded', render);
  }
  boot();
})();
