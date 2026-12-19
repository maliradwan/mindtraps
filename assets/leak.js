/* عدّاد الخسارة الشخصي: من حسب رقمه في الحاسبة ثم عاد بعد يوم أو أكثر ولم يشترِ،
   يرى كم تسرّب منه منذ أن حسبه. الرقم من إجاباته المحفوظة على جهازه فقط، ولا يُرسل لأحد. */
(function () {
  var path = location.pathname;
  try {
    if (/thanks/.test(path)) { localStorage.setItem('mt_bought', '1'); return; }
    if (localStorage.getItem('mt_bought') || sessionStorage.getItem('mt_lb_x')) return;
  } catch (e) { return; }
  if (/\/partners\//.test(path)) return;

  var d = null;
  try { d = JSON.parse(localStorage.getItem('mt_leak') || 'null'); } catch (e) {}
  if (!d || !d.usd || d.usd < 30 || !d.t) return;
  var days = (Date.now() - d.t) / 864e5;
  if (days < 0.8) return;

  var n = Math.max(1, Math.floor(days));
  var when = n === 1 ? 'أمس' : n === 2 ? 'قبل يومين' : (n <= 10 ? 'قبل ' + n + ' أيام' : 'قبل ' + n + ' يوماً');
  var lost = d.usd / 365 * days * (d.rate || 1);
  function nice(v) { return v >= 1000 ? Math.round(v / 10) * 10 : v >= 20 ? Math.round(v) : Math.round(v * 10) / 10; }
  var short = d.short || '$';

  var onMoney = /^\/money\/?$/.test(path) || /\/money\/index\.html$/.test(path);
  var href = onMoney ? 'https://whop.com/checkout/plan_7P6MW0h7WLnxi' : '/money/';

  var css = '' +
    '.mtlb{position:relative;z-index:60;overflow:hidden;max-height:0;transition:max-height .7s cubic-bezier(.2,.8,.2,1);' +
    'background:linear-gradient(90deg,#3a0f22,#2a0d35 55%,#1d0b2e);border-bottom:1px solid rgba(255,211,110,.45);' +
    'box-shadow:0 10px 30px rgba(0,0,0,.45);font-family:Cairo,system-ui,sans-serif;direction:rtl}' +
    '.mtlb.on{max-height:260px}' +
    '.mtlb .w{max-width:980px;margin:0 auto;padding:14px 52px 14px 18px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;text-align:center}' +
    '.mtlb .t{color:#ffe3ea;font-weight:800;font-size:.98rem;line-height:1.7}' +
    '.mtlb .t b{color:#fff;font-weight:900;font-size:1.25rem}' +
    '.mtlb .t b bdi{color:#ffd36e}' +
    '.mtlb .t small{display:block;color:#d8c4ea;font-weight:700;font-size:.82rem}' +
    '.mtlb a{flex:0 0 auto;background:linear-gradient(180deg,#ffd36e,#e0a83a);color:#2a1800;font-weight:900;font-size:.95rem;' +
    'padding:10px 20px;border-radius:12px;text-decoration:none;box-shadow:0 8px 22px rgba(255,211,110,.3)}' +
    '.mtlb button{position:absolute;top:10px;right:12px;width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.25);' +
    'background:rgba(255,255,255,.06);color:#fff;font-size:1rem;line-height:1;cursor:pointer}';

  function go() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var bar = document.createElement('div'); bar.className = 'mtlb'; bar.setAttribute('role', 'status');
    bar.innerHTML = '<div class="w"><div class="t">منذ أن حسبت رقمك ' + when + '، تسرّب منك نحو ' +
      '<b><bdi dir="ltr" id="mtlbN">0</bdi> ' + short + '</b><small>والرقم يكبر كل يوم ما دامت الأفخاخ نفسها تعمل.</small></div>' +
      '<a href="' + href + '" data-value="9">أوقفه الآن بـ <bdi dir="ltr">$9</bdi></a></div>' +
      '<button type="button" aria-label="إغلاق">×</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    requestAnimationFrame(function () { requestAnimationFrame(function () { bar.classList.add('on'); }); });

    var el = document.getElementById('mtlbN'), to = nice(lost), t0 = 0;
    function step(now) {
      if (!t0) t0 = now;
      var p = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - p, 4);
      el.textContent = (p < 1 ? Math.round(to * e) : to).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    setTimeout(function () { requestAnimationFrame(step); }, 450);

    bar.querySelector('button').onclick = function () {
      bar.classList.remove('on');
      try { sessionStorage.setItem('mt_lb_x', '1'); } catch (e) {}
    };
    bar.querySelector('a').addEventListener('click', function () {
      if (window.fbq) fbq('trackCustom', 'LeakReturnClick', { days: n });
    });
    if (window.fbq) fbq('trackCustom', 'LeakReturnSeen', { days: n, lost_usd: Math.round(d.usd / 365 * days) });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
