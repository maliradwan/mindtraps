/* محرك رادار الراتب: كل بند شهري، والمبلغ السنوي يُقسم على 12 */
const RD=(()=>{
  /* fee: الرسم الشهري التقريبي عن كل فرد من الأسرة. من لا رسم ثابت لديه يكتب الزائر ما يدفعه */
  const LAND={
    SA:{n:'السعودية',c:'ريال',fee:400,t:'المرافقون'},
    AE:{n:'الإمارات',c:'درهم',fee:30,t:'إقامة الأسرة',s:'الإقامة والهوية، بلا التأمين'},
    KW:{n:'الكويت',c:'دينار',d:1,fee:10,t:'إقامة الأسرة',s:'الإقامة والضمان الصحي'},
    QA:{n:'قطر',c:'ريال',fee:42,t:'إقامة الأسرة',s:'500 ريال في السنة'},
    BH:{n:'البحرين',c:'دينار',d:1,fee:8,t:'إقامة الأسرة',s:'95 ديناراً، محسوبة على سنة'},
    OM:{n:'عُمان',c:'ريال',d:1,fee:1.25,t:'إقامة الأسرة',s:'30 ريالاً، محسوبة على سنتين'},
    JO:{n:'الأردن',c:'دينار',d:1},IQ:{n:'العراق',c:'دينار'},LY:{n:'ليبيا',c:'دينار'},EG:{n:'مصر',c:'جنيه'},LB:{n:'لبنان',c:'دولار'},MA:{n:'المغرب',c:'درهم'},DZ:{n:'الجزائر',c:'دينار'},TN:{n:'تونس',c:'دينار'}
  };
  const V='#9a78f5',B='#4fa8ff',O='#ff9f5a',G='#ffd36e';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  /* يفهم 3,000 و3 000 و٣٠٠٠ و12,50. ولا يلصق رقمين مختلفين ببعضهما */
  const nums=(t,whole)=>{t=String(t).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/(\d)[,،٬'’ \u00a0\u202f](?=\d{3}(?!\d))/g,'$1').replace(/(\d)[,،٬](?=\d{4})/g,'$1').replace(/(\d)[,،](?=\d)/g,'$1.');
    if(whole||/\d\.\d+\.\d/.test(t))t=t.replace(/(\d)\.(?=\d{3}(?!\d))/g,'$1');return (t.match(/\d+(?:\.\d+)?/g)||[]).map(Number)};
  /* ويفهم «11 ألف» و«11 ألف و500» و«1.5 مليون» */
  const read=(t,whole)=>{const a=nums(t,whole);if(a[0]==null)return null;const u=/[\d٠-٩۰-۹]\s*(?:[أا]لف|[آأا]لاف|k\b)/i.test(t)?1e3:/[\d٠-٩۰-۹]\s*(?:مليون|ملايين)/.test(t)?1e6:1;return Math.min(a[0]*u+(u===1e3&&a[1]<1e3?a[1]:0),99999999)};
  /* يقبل المحفوظ على الجهاز بعد تنظيفه، فلا تعطّل قيمة تالفة الصفحة */
  const num=v=>{v=typeof v==='string'?read(v):v;return typeof v==='number'&&isFinite(v)&&v>=0?Math.min(v,99999999):null};
  const clean=o=>{if(!o||typeof o!=='object'||!LAND[o.c])return null;const v=o.v||{},y=o.y||{},fee=o.fee||{},S={c:o.c,v:{},y:{},dep:Math.min(12,Math.floor(num(o.dep)||0)),fee:{},x:[],p:[1,2,3].includes(o.p)?o.p:1};
    ['sal','rent','home','bills','res','school','remit','loan','fun','emg'].forEach(k=>{const n=num(v[k]);if(n!=null)S.v[k]=n});['rent','school','res'].forEach(k=>{if(y[k])S.y[k]=true});
    Object.keys(LAND).forEach(k=>{const n=num(fee[k]);if(n!=null)S.fee[k]=n});(Array.isArray(o.x)?o.x:[]).slice(0,6).forEach(q=>{if(q&&typeof q==='object')S.x.push({n:String(q.n==null?'':q.n).slice(0,24),a:num(q.a)})});return S};
  const feeOf=S=>S.fee[S.c]!=null?S.fee[S.c]:LAND[S.c].fee;
  const fmt=(S,v)=>(Math.abs(v)<.005?0:v).toLocaleString('en-US',{maximumFractionDigits:LAND[S.c].d?2:0});
  const r2=v=>Math.round(v*100)/100;
  /* كل بند يُحسب بالدقة التي يُعرض بها، فيساوي مجموع الأرقام الظاهرة ما نكتبه تماماً */
  const q=(S,v)=>LAND[S.c].d?r2(v):Math.round(v);
  /* أصغر وحدة تقريب تناسب العملة: 10 لراتب بالآلاف، ونصف دينار للراتب الصغير */
  const stepOf=(s,d)=>{const x=s/1000,p=Math.pow(10,Math.floor(Math.log10(x))),k=x/p;return Math.max(d?.5:1,Math.round((k<1.5?1:k<3.5?2:k<7.5?5:10)*p*100)/100)};
  function calc(S){
    const L=LAND[S.c],m=k=>(S.v[k]||0)/(S.y[k]?12:1),items=[
      {k:'rent',n:'الإيجار',a:m('rent'),c:V},{k:'home',n:'مصروف البيت',a:m('home'),c:V,day:1},{k:'bills',n:'الفواتير',a:m('bills'),c:V},
      {k:'fam',n:L.t||'رسوم الإقامة',a:L.fee!=null?(S.dep||0)*feeOf(S):m('res'),c:B},{k:'school',n:'المدرسة',a:m('school'),c:B},
      {k:'remit',n:'التحويل إلى الأهل',a:m('remit'),c:O},{k:'loan',n:'الأقساط',a:m('loan'),c:O},
      {k:'fun',n:'الترفيه',a:m('fun'),c:G,day:1},{k:'emg',n:'الطوارئ',a:m('emg'),c:G},
      ...S.x.map((b,i)=>({k:'x'+i,n:String(b.n||'').trim()||'بند آخر',a:b.a||0,c:G}))].map(i=>(i.a=q(S,i.a),i)).filter(i=>i.a>0);
    const sal=q(S,S.v.sal||0),sum=f=>items.filter(f).reduce((t,i)=>t+i.a,0),daily=sum(i=>i.day),fixed=sum(i=>!i.day),left=r2(sal-daily-fixed);
    /* الالتزامات تُدفع أول الشهر، ثم يُصرف البيت والترفيه يوماً بيوم */
    const run=cut=>{const d=daily-(cut||0);return sal-fixed<=0?0:d<=0?30:Math.min(30,(sal-fixed)/(d/30))};
    return {items,sal,daily,fixed,left,run,days:left>=0?30:Math.min(29,Math.floor(run(0)+1e-9))};
  }
  const count=(n,one,two,few,many)=>n===1?one:n===2?two:n%100>=3&&n%100<=10?n+' '+few:n+' '+many;
  const dayN=n=>count(n,'يوماً واحداً','يومين','أيام','يوماً');
  return {LAND,V,B,O,G,esc,read,nums,clean,feeOf,fmt,calc,r2,q,stepOf,count,dayN};
})();
