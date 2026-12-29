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
  const read=t=>{t=String(t).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/[^\d.]/g,'');const n=parseFloat(t);return isFinite(n)?Math.min(n,99999999):null};
  const valid=o=>!!(o&&LAND[o.c]&&o.v&&typeof o.v==='object'&&o.y&&o.fee&&Array.isArray(o.x));
  const feeOf=S=>S.fee[S.c]!=null?S.fee[S.c]:LAND[S.c].fee;
  const fmt=(S,v)=>(Math.abs(v)<.005?0:v).toLocaleString('en-US',{maximumFractionDigits:LAND[S.c].d?2:0});
  const r2=v=>Math.round(v*100)/100;
  function calc(S){
    const L=LAND[S.c],m=k=>(S.v[k]||0)/(S.y[k]?12:1),items=[
      {k:'rent',n:'الإيجار',a:m('rent'),c:V},{k:'home',n:'مصروف البيت',a:m('home'),c:V,day:1},{k:'bills',n:'الفواتير',a:m('bills'),c:V},
      {k:'fam',n:L.t||'رسوم الإقامة',a:L.fee!=null?(S.dep||0)*feeOf(S):m('res'),c:B},{k:'school',n:'المدرسة',a:m('school'),c:B},
      {k:'remit',n:'التحويل إلى الأهل',a:m('remit'),c:O},{k:'loan',n:'الأقساط',a:m('loan'),c:O},
      {k:'fun',n:'الترفيه',a:m('fun'),c:G,day:1},{k:'emg',n:'الطوارئ',a:m('emg'),c:G},
      ...S.x.map((q,i)=>({k:'x'+i,n:String(q.n||'').trim()||'بند آخر',a:q.a||0,c:G}))].filter(i=>i.a>0);
    const sal=S.v.sal||0,sum=f=>items.filter(f).reduce((t,i)=>t+i.a,0),daily=sum(i=>i.day),fixed=sum(i=>!i.day),left=r2(sal-daily-fixed);
    /* الالتزامات تُدفع أول الشهر، ثم يُصرف البيت والترفيه يوماً بيوم */
    const run=cut=>{const d=daily-(cut||0);return sal-fixed<=0?0:d<=0?30:Math.min(30,(sal-fixed)/(d/30))};
    return {items,sal,daily,fixed,left,run,days:left>=0?30:Math.min(29,Math.floor(run(0)+1e-9))};
  }
  const count=(n,one,two,few,many)=>n===1?one:n===2?two:n%100>=3&&n%100<=10?n+' '+few:n+' '+many;
  const dayN=n=>count(n,'يوماً واحداً','يومين','أيام','يوماً');
  return {LAND,V,B,O,G,esc,read,valid,feeOf,fmt,calc,r2,count,dayN};
})();
