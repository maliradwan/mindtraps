/* يحفظ رمز المسوّق القادم من رابطه (?a=اسمه) 30 يوماً،
   ويضيفه تلقائياً إلى كل رابط دفع في ووب، فتُسجَّل العمولة باسمه. */
(function () {
  var KEY = 'mt_aff', DAYS = 30, code = null;
  var m = /[?&]a=([A-Za-z0-9_.\-]{1,40})(?:&|#|$)/.exec(location.search);
  try {
    if (m) {
      code = m[1];
      localStorage.setItem(KEY, JSON.stringify({ a: code, t: Date.now() }));
    } else {
      var s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && s.a && Date.now() - s.t < DAYS * 864e5) code = s.a;
      else if (s) localStorage.removeItem(KEY);
    }
  } catch (e) { if (m) code = m[1]; }
  window.mtAff = code;
  if (!code) return;

  function tag(a) {
    var h = a.getAttribute('href') || '';
    if (h.indexOf('whop.com/checkout/') === -1 || /[?&]a=/.test(h)) return;
    a.setAttribute('href', h + (h.indexOf('?') === -1 ? '?' : '&') + 'a=' + encodeURIComponent(code));
  }
  function all() { var l = document.querySelectorAll('a[href*="whop.com/checkout/"]'); for (var i = 0; i < l.length; i++) tag(l[i]); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
  /* للروابط التي تظهر لاحقاً، كزر الحاسبة */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="whop.com/checkout/"]');
    if (a) tag(a);
  }, true);
})();
