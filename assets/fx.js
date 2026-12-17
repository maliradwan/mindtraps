/* يعرض تحت كل سعر بالدولار قيمته التقريبية بعملة بلد الزائر.
   البلد يُعرف من المنطقة الزمنية للجهاز، فلا تُجمع أي بيانات عن الزائر. */
(function () {
  var TZ = {
    'Asia/Riyadh': 'SAR', 'Asia/Dubai': 'AED', 'Asia/Qatar': 'QAR', 'Asia/Kuwait': 'KWD',
    'Asia/Bahrain': 'BHD', 'Asia/Muscat': 'OMR', 'Asia/Amman': 'JOD', 'Africa/Cairo': 'EGP',
    'Asia/Baghdad': 'IQD', 'Africa/Casablanca': 'MAD', 'Africa/El_Aaiun': 'MAD',
    'Africa/Algiers': 'DZD', 'Africa/Tunis': 'TND', 'Africa/Tripoli': 'LYD',
    'Europe/London': 'GBP', 'Europe/Istanbul': 'TRY',
    'Europe/Berlin': 'EUR', 'Europe/Paris': 'EUR', 'Europe/Madrid': 'EUR', 'Europe/Rome': 'EUR',
    'Europe/Amsterdam': 'EUR', 'Europe/Brussels': 'EUR', 'Europe/Vienna': 'EUR',
    'Europe/Dublin': 'EUR', 'Europe/Lisbon': 'EUR', 'Europe/Athens': 'EUR', 'Europe/Helsinki': 'EUR'
  };
  var SYM = { SAR: 'ر.س', AED: 'د.إ', QAR: 'ر.ق', KWD: 'د.ك', BHD: 'د.ب', OMR: 'ر.ع', JOD: 'د.أ',
    EGP: 'ج.م', IQD: 'د.ع', MAD: 'د.م', DZD: 'د.ج', TND: 'د.ت', LYD: 'د.ل', GBP: '£', TRY: '₺', EUR: '€' };
  var LATIN = { GBP: 1, TRY: 1, EUR: 1 };
  /* عملات مربوطة بالدولار بسعر ثابت: لا تحتاج أي اتصال خارجي */
  var PEG = { SAR: 3.75, AED: 3.6725, QAR: 3.64, BHD: 0.376, OMR: 0.3845, JOD: 0.709 };
  var MARKUP = 1.02; /* ما تضيفه منصة الدفع تقريباً عند تحويل العملة */

  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var cur = TZ[tz];
  if (!cur) return;

  function fmt(v) {
    var n = v >= 20 ? Math.round(v) : Math.round(v * 10) / 10;
    return n.toLocaleString('en-US');
  }
  function paint(rate, fromApi) {
    var els = document.querySelectorAll('.loc[data-usd]');
    for (var i = 0; i < els.length; i++) {
      var usd = parseFloat(els[i].getAttribute('data-usd'));
      if (!usd) continue;
      var num = fmt(usd * rate * MARKUP);
      els[i].innerHTML = LATIN[cur]
        ? 'حوالي <bdi dir="ltr">' + SYM[cur] + num + '</bdi> بعملتك'
        : 'حوالي <bdi dir="ltr">' + num + '</bdi> ' + SYM[cur] + ' بعملتك';
    }
    if (fromApi) { var c = document.getElementById('fxcredit'); if (c) c.hidden = false; }
  }

  if (PEG[cur]) { paint(PEG[cur], false); return; }

  var KEY = 'mt_fx_v1', cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
  if (cached && cached.r && cached.r[cur] && Date.now() - cached.t < 12 * 3600 * 1000) {
    paint(cached.r[cur], true); return;
  }
  fetch('https://open.er-api.com/v6/latest/USD')
    .then(function (r) { return r.json(); })
    .then(function (d) {
      if (!d || d.result !== 'success' || !d.rates || !d.rates[cur]) return;
      try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), r: d.rates })); } catch (e) {}
      paint(d.rates[cur], true);
    })
    .catch(function () { /* عند أي عطل يبقى السعر بالدولار وحده */ });
})();
