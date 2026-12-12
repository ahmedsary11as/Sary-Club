/* ================================================================
   SARY'S CLUB — site behaviour (plain JS, no dependencies)
   ================================================================ */
(function () {
  var C = window.SARYS;
  if (!C) return;

  /* ---------- helpers ---------- */
  var AR_MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  var AR_DAYS = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];

  function money(n) { return n.toLocaleString("en-US"); }

  function waUrl(text) {
    return "https://wa.me/" + C.contact.whatsapp + "?text=" + encodeURIComponent(text);
  }
  function telUrl() { return "tel:" + C.contact.phoneTel; }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* ---------- default WhatsApp messages ---------- */
  function msgGeneral() {
    return "مرحبًا كوتش أحمد، أنا جاي من موقع SARY'S CLUB وعايز أعرف تفاصيل التسجيل والمواعيد.";
  }
  function msgPackage(p) {
    return "مرحبًا كوتش أحمد، عايز أسأل عن باقة " + p.name + " (" + money(p.price) + " ج.م شهريًا) في SARY'S CLUB.";
  }
  function msgSignup(d) {
    return [
      "مرحبًا كوتش أحمد، عايز أسجّل لاعب في SARY'S CLUB.",
      "اسم اللاعب: " + d.name,
      "السن: " + d.age + " سنة",
      "المركز: " + d.position,
      "الباقة: " + d.packageLabel
    ].join("\n");
  }

  /* ---------- wire every WhatsApp / call control ---------- */
  function wireContacts() {
    var was = document.querySelectorAll("[data-wa]");
    for (var i = 0; i < was.length; i++) {
      var a = was[i];
      var text = a.getAttribute("data-wa-text");
      a.setAttribute("href", waUrl(text || msgGeneral()));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    }
    var tels = document.querySelectorAll("[data-tel]");
    for (var j = 0; j < tels.length; j++) tels[j].setAttribute("href", telUrl());

    var show = document.querySelectorAll("[data-phone-show]");
    for (var k = 0; k < show.length; k++) show[k].textContent = C.contact.phoneShow;

    var hrs = document.querySelectorAll("[data-hours]");
    for (var m = 0; m < hrs.length; m++) hrs[m].textContent = C.contact.hours;
  }

  /* ---------- packages ---------- */
  /* Arabic count agreement: 1 singular, 2 dual, 3-10 plural, 11+ singular */
  function sessionsWord(n) { return n === 2 ? "جلستان" : (n >= 3 && n <= 10 ? "جلسات" : "جلسة"); }
  function weekWord(n) {
    if (n === 2) return "جلستان أسبوعيًا";
    return n + " " + sessionsWord(n) + " أسبوعيًا";
  }

  function packageCard(p) {
    var card = el("article", "pkg" + (p.featured ? " featured" : ""));
    var html = "";
    if (p.featured && p.badge) html += '<span class="pkg-badge">' + p.badge + "</span>";
    html += '<h3 class="pkg-name">' + p.name + "</h3>";
    html += '<div class="pkg-price">' + money(p.price) + ' <small>ج.م / شهر</small></div>';
    html += '<div class="pkg-sessions">' + p.sessions + " " + sessionsWord(p.sessions) +
            " شهريًا · " + weekWord(p.perWeek) + "</div>";
    html += '<p class="pkg-sum">' + p.summary + "</p>";
    html += "<ul>";
    for (var i = 0; i < p.includes.length; i++) html += "<li>" + p.includes[i] + "</li>";
    html += "</ul>";
    html += '<a class="btn btn-sm btn-wa" data-wa data-wa-text="' + msgPackage(p).replace(/"/g, "&quot;") + '">اسأل عن ' + p.name + "</a>";
    card.innerHTML = html;
    return card;
  }

  function renderPackages() {
    var grid = document.querySelector("[data-pkg-grid]");
    if (grid) {
      grid.innerHTML = "";
      for (var i = 0; i < C.packages.length; i++) grid.appendChild(packageCard(C.packages[i]));
    }
    var teaser = document.querySelector("[data-pkg-teaser]");
    if (teaser) {
      var html = "";
      for (var j = 0; j < C.packages.length; j++) {
        var p = C.packages[j];
        html += '<div class="stat"><b>' + money(p.price) +
                ' <i class="stat-unit">ج.م</i></b><span class="latin stat-name">' + p.name + "</span></div>";
      }
      teaser.innerHTML = html;
    }
    var common = document.querySelector("[data-pkg-common]");
    if (common) {
      var list = "";
      for (var k = 0; k < C.packageCommon.length; k++) list += "<li>" + C.packageCommon[k] + "</li>";
      common.innerHTML = list;
    }
  }

  /* ---------- coaches ---------- */
  function renderCoaches() {
    var grid = document.querySelector("[data-coach-grid]");
    if (!grid) return;
    grid.innerHTML = "";
    for (var i = 0; i < C.coaches.length; i++) {
      var c = C.coaches[i];
      var card = el("article", "coach");
      card.innerHTML =
        '<div class="coach-av">' + c.initials + "</div>" +
        '<div><div class="coach-name">' + c.name + "</div>" +
        '<div class="coach-role">' + c.role + "</div>" +
        "<p>" + c.bio + "</p></div>";
      grid.appendChild(card);
    }
  }

  /* ---------- events ---------- */
  function renderEvents() {
    var list = document.querySelector("[data-event-list]");
    if (!list) return;
    var rows = C.events.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    if (!rows.length) {
      list.innerHTML = '<p class="small">لا توجد مواعيد معلنة حاليًا.</p>';
      return;
    }
    list.innerHTML = "";
    for (var i = 0; i < rows.length; i++) {
      var e = rows[i];
      var d = new Date(e.date + "T12:00:00");
      var row = el("article", "event");
      row.innerHTML =
        '<div class="event-date"><b>' + d.getDate() + "</b><span>" + AR_MONTHS[d.getMonth()] + "</span></div>" +
        "<div><div class=\"event-t\">" + e.title + "</div>" +
        '<div class="event-m">' + AR_DAYS[d.getDay()] + " " + d.getDate() + " " + AR_MONTHS[d.getMonth()] + " · " + e.time +
        " · " + e.place + "</div></div>" +
        (e.status === "sample" ? '<span class="tag">نموذج</span>' : "");
      list.appendChild(row);
    }
  }

  /* ---------- signup form ---------- */
  function fillSelect(sel, items, placeholder) {
    if (!sel) return;
    var html = placeholder ? '<option value="">' + placeholder + "</option>" : "";
    for (var i = 0; i < items.length; i++) html += '<option value="' + items[i].value + '">' + items[i].label + "</option>";
    sel.innerHTML = html;
  }

  function setupForm() {
    var form = document.querySelector("[data-signup]");
    if (!form) return;

    fillSelect(form.querySelector("[data-pos-select]"), C.positions.map(function (p) {
      return { value: p, label: p };
    }), "اختار المركز");

    fillSelect(form.querySelector("[data-pkg-select]"), C.packages.map(function (p) {
      return { value: p.id, label: p.name + " — " + money(p.price) + " ج.م/شهر" };
    }).concat([{ value: "advice", label: "مش متأكد — عايز أستشير" }]), "اختار الباقة");

    var out = form.querySelector("[data-msg-preview]");
    var note = form.querySelector("[data-form-note]");
    var link = form.querySelector("[data-wa-send]");

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = (form.querySelector("[name=player]").value || "").trim();
      var age = (form.querySelector("[name=age]").value || "").trim();
      var pos = form.querySelector("[data-pos-select]").value;
      var pkgId = form.querySelector("[data-pkg-select]").value;

      if (!name || !age || !pos || !pkgId) {
        if (note) { note.className = "form-err"; note.textContent = "من فضلك اكتب اسم اللاعب والسن واختار المركز والباقة."; }
        return;
      }
      var pkg = null;
      for (var i = 0; i < C.packages.length; i++) if (C.packages[i].id === pkgId) pkg = C.packages[i];
      var label = pkg ? pkg.name + " — " + money(pkg.price) + " ج.م شهريًا" : "مش متأكد (محتاج استشارة)";

      var text = msgSignup({ name: name, age: age, position: pos, packageLabel: label });
      var url = waUrl(text);

      if (out) { out.textContent = text; }
      if (link) { link.setAttribute("href", url); link.hidden = false; }
      if (note) { note.className = "form-ok"; note.textContent = "الرسالة جاهزة — بنفتح واتساب دلوقتي، ابعت الرسالة وهنرد عليك."; }

      window.__lastWaUrl = url;
      window.open(url, "_blank");
    });
  }

  /* ---------- mobile menu ---------- */
  function setupMenu() {
    var btn = document.querySelector("[data-menu-btn]");
    var nav = document.querySelector("[data-mobile-nav]");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- year ---------- */
  function stampYear() {
    var y = document.querySelectorAll("[data-year]");
    for (var i = 0; i < y.length; i++) y[i].textContent = "2026";
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderPackages();
    renderCoaches();
    renderEvents();
    setupForm();
    setupMenu();
    wireContacts();
    stampYear();
  });

  window.SarysSite = { waUrl: waUrl, msgSignup: msgSignup, msgGeneral: msgGeneral, money: money };
})();
