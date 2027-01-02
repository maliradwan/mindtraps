/* بكسل ميتا: الزيارات، ومشاهدة صفحة الكتاب، والضغط على الدفع.
   الشراء نفسه يسجّله ووب ببكسله، فلا يُرسل من هنا حتى لا يُحسب مرتين. */
(function () {
  /* من أوقف القياس من صفحة الخصوصية، أو فعّل إشارة الخصوصية في متصفحه، لا يُحمَّل له شيء */
  try { if (navigator.globalPrivacyControl || localStorage.getItem('mt_noads') === '1') return; } catch (e) {}
  var ID = '2213695362536891';
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* في الرادار وصفحات تكلفة المعيشة لا يُقرأ من الصفحة شيء تلقائياً: لا نصوص الأزرار ولا أسماء الخانات */
  if (/^\/(radar|cost)\//.test(location.pathname)) fbq('set', 'autoConfig', false, ID);
  fbq('init', ID);
  fbq('track', 'PageView');

  var BOOKS = {
    money: ['عقلك يكره الغنى', 9], ai: ['العقل الذي لا ينام', 8], screen: ['تسعون يوماً بلا شاشة', 8],
    people: ['فن قراءة الناس', 7], dua: ['قوانين الاستجابة', 7]
  };
  var PLANS = {
    plan_7P6MW0h7WLnxi: ['عقلك يكره الغنى', 9], plan_8Aelw6xgkN47I: ['العقل الذي لا ينام', 8],
    plan_9gefyDljAxVpw: ['تسعون يوماً بلا شاشة', 8], plan_cdCmxdbfKqxKV: ['فن قراءة الناس', 7],
    plan_0o8S1shtTj58W: ['قوانين الاستجابة', 7], plan_9YX1vvuvZfA19: ['المجموعة الكاملة', 25],
    plan_Hd3B9xXvNoBkl: ['ترقية المجموعة بعد عقلك يكره الغنى', 16],
    plan_3fRQVviDn8Rng: ['خطة رادار الراتب', 15]
  };
  /* رادار الراتب: رمز دفعه في radar/config.js */
  var RC = window.RADAR_CFG; if (RC && RC.plan) PLANS[RC.plan] = ['خطة رادار الراتب', RC.price];
  var page = (location.pathname.split('/').filter(Boolean)[0] || 'home');
  if (BOOKS[page] && !document.querySelector('meta[name="robots"][content*="noindex"]')) fbq('track', 'ViewContent', { content_name: BOOKS[page][0], content_type: 'product', value: BOOKS[page][1], currency: 'USD' });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="whop.com/checkout/"]');
    if (!a) return;
    var p = /plan_[A-Za-z0-9]+/.exec(a.getAttribute('href') || ''), info = p && PLANS[p[0]];
    fbq('track', 'InitiateCheckout', info ? { content_name: info[0], value: info[1], currency: 'USD' } : {});
  }, true);
})();
