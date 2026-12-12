/* ================================================================
   SARY — player.js
   دخول اللاعب على موقع ثابت (GitHub Pages):
   الكود + الباسورد بيتحوّلوا لمفتاح (SHA-256)، والمفتاح ده هو اسم ملف
   اللاعب. غلط في البيانات = مفيش ملف = مفيش دخول. الباسورد نفسه
   مش متخزن في أي مكان.
   ملاحظة: ده حماية بكود مش مشفّر على سيرفر. لخصوصية كاملة
   (مفيش أي محاولات تخمين) اللاعبين لازم يبقوا على التطبيق اللي فيه سيرفر.
   ================================================================ */
window.SC_PLAYER = (function () {
  var SS = 'sc.player', KEY_CACHE = 'sc.player.key';

  function norm(code, pass) {
    return String(code || '').trim().toUpperCase() + ':' + String(pass || '');
  }
  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('');
  }
  function key(code, pass) {
    if (!window.crypto || !window.crypto.subtle) {
      return Promise.reject(new Error('crypto.subtle unavailable (needs https)'));
    }
    var data = new TextEncoder().encode(norm(code, pass));
    return window.crypto.subtle.digest('SHA-256', data).then(hex);
  }
  function dir() { return 'assets/data/players/'; }

  /* returns the player object, or throws {code:'auth'} */
  function login(code, pass) {
    return key(code, pass).then(function (k) {
      return fetch(dir() + k + '.json', { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error('auth');
        return r.json().then(function (p) {
          p._key = k;
          save(p);
          return p;
        });
      });
    });
  }
  function save(p) {
    try {
      sessionStorage.setItem(SS, JSON.stringify(p));
      sessionStorage.setItem(KEY_CACHE, p._key || '');
    } catch (e) {}
  }
  function load() {
    try {
      var s = sessionStorage.getItem(SS);
      return s ? JSON.parse(s) : null;
    } catch (e) { return null; }
  }
  function logout() {
    try { sessionStorage.removeItem(SS); sessionStorage.removeItem(KEY_CACHE); } catch (e) {}
  }
  return { login: login, load: load, logout: logout, key: key, norm: norm, save: save };
})();
