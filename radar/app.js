(()=>{
const {LAND,esc,read,V,B,O,G,count,dayN}=RD,CFG=window.RADAR_CFG||{},KEY='mt_radar2',$=i=>document.getElementById(i);
const TZ={'Asia/Riyadh':'SA','Asia/Dubai':'AE','Asia/Kuwait':'KW','Asia/Qatar':'QA','Asia/Bahrain':'BH','Asia/Muscat':'OM','Asia/Amman':'JO','Asia/Baghdad':'IQ','Africa/Tripoli':'LY','Africa/Cairo':'EG','Asia/Beirut':'LB','Africa/Casablanca':'MA','Africa/Algiers':'DZ','Africa/Tunis':'TN'};
const px=ev=>{try{window.fbq&&fbq('trackCustom',ev)}catch(e){}},paid=()=>{try{return !!localStorage.getItem('mt_plan_key')}catch(e){return false}};
let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
const fresh=()=>({c:TZ[tz]||'SA',v:{},y:{},dep:0,fee:{},x:[],p:1});
let S=fresh();try{const o=JSON.parse(localStorage.getItem(KEY));if(RD.valid(o))S=o}catch(e){}
let edit=false,all=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const L=()=>LAND[S.c];
const fmt=v=>RD.fmt(S,v);
const M=v=>`<bdi dir="ltr">${fmt(v)}</bdi> ${L().c}`;
const feeOf=()=>RD.feeOf(S),calc=()=>RD.calc(S);
function strip(){
  const r=calc(),s=$('strip');s.hidden=S.p===3||!r.sal;if(s.hidden)return;s.classList.toggle('neg',r.left<0);
  $('sl').textContent=r.left<0?'ينقصك كل شهر':'يبقى من راتبك';$('sv').innerHTML=`<bdi dir="ltr">${fmt(Math.abs(r.left))}</bdi> <small>${L().c}</small>`;
  const T=Math.max(r.sal,r.daily+r.fixed);let room=r.sal;
  $('tr').innerHTML=[V,B,O,G].map(c=>{const a=Math.min(room,r.items.filter(i=>i.c===c).reduce((t,i)=>t+i.a,0));room-=a;return a>0?`<i style="width:${a/T*100}%;background:${c}"></i>`:''}).join('');
}
const box=(k,ph)=>`<div class="in"><input id="f-${k}" data-k="${k}" inputmode="decimal" autocomplete="off" placeholder="${ph||0}" value="${S.v[k]!=null?fmt(S.v[k]):''}"><span>${L().c}</span></div>`;
const row=(k,l,s,yr)=>`<div class="row"><div class="t"><label for="f-${k}">${l}</label>${s?`<span class="sm">${s}</span>`:''}${yr?`<div class="tg" role="group" aria-label="${l}: شهري أم سنوي"><button type="button" data-y="${k}" data-v="" aria-pressed="${!S.y[k]}">شهري</button><button type="button" data-y="${k}" data-v="1" aria-pressed="${!!S.y[k]}">سنوي</button></div><span class="cut" id="y-${k}">${ynote(k)}</span>`:''}</div>${box(k)}</div>`;
const ynote=k=>S.y[k]&&S.v[k]>0?`خُصم ${M(S.v[k]/12)} شهرياً`:'';
const depNote=()=>S.dep?`خُصم ${M(S.dep*feeOf())}`:'';

const page1=()=>`<h1 id="h" tabindex="-1">راتبك وبيتك</h1><p class="priv"><b>خصوصيتك محفوظة.</b> أرقامك لك وحدك: تبقى على جهازك، ولا تصل إلينا ولا إلى غيرنا.</p>
 <div class="row"><div class="t"><label for="land">أين تعمل؟</label></div><select id="land">${Object.keys(LAND).map(k=>`<option value="${k}"${k===S.c?' selected':''}>${LAND[k].n}</option>`).join('')}</select></div>
 ${row('sal','راتبك الصافي','ما يصل إلى حسابك')}${row('rent','الإيجار','',1)}${row('home','مصروف البيت','طعام ومشتريات وبنزين')}${row('bills','الفواتير','كهرباء وجوال وإنترنت')}
 <p class="err" id="err" role="alert" hidden></p><button type="button" class="btn" data-go="2">التالي: أسرتك وحياتك</button><p class="sm ctr" style="margin-top:10px">${paid()?'خطتك مفتوحة. اكتب أرقامك، فتظهر محسوبة عليها.':'الحساب مجاني وبلا تسجيل، وخطة الحل اختيارية ومدفوعة'}</p>`;
function page2(){
  const l=L(),fam=l.fee!=null?`<div class="row"><div class="t"><b>${l.t}</b><span class="sm">${M(feeOf())} شهرياً عن كل فرد${l.s?`. ${l.s}`:''}</span><span class="cut" id="dn">${depNote()}</span><button type="button" class="lnk s" id="ef">${edit?'إغلاق التعديل':'عدّل الرسم'}</button></div><div class="stp"><button type="button" data-d="1" aria-label="زد فرداً">+</button><output id="dep">${S.dep}</output><button type="button" data-d="-1" aria-label="أنقص فرداً"${S.dep?'':' disabled'}>−</button></div></div>${edit?`<div class="row"><div class="t"><label for="fee">الرسم الشهري للفرد</label><span class="sm">اكتب 0 إن كان عملك يدفعه</span></div><div class="in"><input id="fee" inputmode="decimal" value="${fmt(feeOf())}"><span>${l.c}</span></div></div>`:''}`:row('res','رسوم الإقامة','اتركها فارغة إن لم توجد',1);
  return `<h1 id="h" tabindex="-1">أسرتك وحياتك</h1><p class="sm">اترك ما لا يخصك فارغاً.</p>${fam}${row('school','المدرسة','',1)}${row('remit','التحويل إلى الأهل')}${row('loan','الأقساط','قرض أو سيارة أو جمعية')}${row('fun','الترفيه','مطاعم وخروجات وهدايا')}${row('emg','الطوارئ','مبلغ تضعه جانباً كل شهر')}
  ${S.x.map((q,i)=>`<div class="row"><div class="t"><input class="nm" data-xn="${i}" maxlength="24" placeholder="اسم البند" aria-label="اسم البند" value="${esc(q.n)}"><button type="button" class="lnk s" data-xd="${i}">احذف البند</button></div><div class="in"><input data-xa="${i}" inputmode="decimal" placeholder="0" aria-label="المبلغ الشهري" value="${q.a!=null?fmt(q.a):''}"><span>${l.c}</span></div></div>`).join('')}
  ${S.x.length<6?'<button type="button" class="lnk" id="ax">أضف بنداً آخر</button>':''}<button type="button" class="btn" data-go="3">اعرض نتيجتي</button><button type="button" class="back" data-go="1">رجوع</button>`;
}
function dial(good,mid){
  let s='';for(let k=0;k<30;k++){const a=(k+.5)/30*2*Math.PI,q=r=>[150+r*Math.sin(a),150-r*Math.cos(a)].map(v=>v.toFixed(1)),[x1,y1]=q(92),[x2,y2]=q(128);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${k<good?'#4fe0b0':'#ff7272'}" stroke-width="${k<good?15:17}" stroke-linecap="round" style="animation-delay:${k*28}ms"/>`}
  return `<div class="dial"><svg viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="ثلاثون يوماً، يكفي الراتب ${good} منها">${s}</svg><div>${mid}</div></div>`;
}
function bars(r){const I=r.items.slice().sort((a,b)=>b.a-a.a),mx=I[0].a;return `<div class="card"><h2>أين يذهب راتبك؟</h2>${(all?I:I.slice(0,5)).map(i=>`<div class="bar"><div><span>${esc(i.n)}</span><span><bdi dir="ltr">${fmt(i.a)}</bdi></span></div><i><u style="width:${i.a/mx*100}%;background:${i.c}"></u></i></div>`).join('')}${I.length>5&&!all?`<button type="button" class="lnk" id="more">اعرض كل البنود</button>`:''}</div>`}
function step1(r){
  const cut=Math.min(-r.left/2,r.daily*.15),w=cut*7/30,st=L().d?1:10,wk=Math.max(st,Math.round(w/st)*st),nd=Math.floor(r.run(wk*30/7)+1e-9),big=r.items.filter(i=>!i.day).sort((a,b)=>b.a-a.a)[0];
  if(r.sal<=r.fixed||nd<=r.days&&big&&big.a>r.daily) return `ابدأ بأكبر التزام: «${esc(big.n)}» يأخذ ${Math.round(big.a/r.sal*100)}% من راتبك. اطلب هذا الأسبوع تخفيضه أو تأجيل جزء منه، فتخفيض الطعام وحده لن يكفيك.`;
  return nd>r.days?`خفّض مصروف البيت والترفيه ${M(wk)} في الأسبوع، فيكفي راتبك ${dayN(Math.min(30,nd))} بدل ${dayN(r.days)}.`:`خفّض مصروف البيت والترفيه ${M(wk)} في الأسبوع، فينقص عجزك ${M(wk*30/7)} كل شهر.`;
}
const mine=()=>paid()?`<div class="card" style="border:2px solid var(--gold)"><h2>خطتك مفتوحة على هذا الجهاز</h2><p>تُحسب من جديد على الأرقام التي كتبتها الآن.</p><a class="btn" style="margin-top:14px" href="plan/">افتح خطتي</a></div>`:'';
/* سعر الصرف التقريبي للدولار، لمقارنة ثمن الخطة بعجز الزائر فقط */
const FX={SA:3.75,AE:3.67,KW:.31,QA:3.64,BH:.376,OM:.385,JO:.709,IQ:1400,LY:6.5,EG:54,LB:1,MA:10,DZ:135,TN:3.1};
/* إلى أي يوم توصله الخطة بحدودها المريحة. الطريق نفسه داخل الخطة */
const reach=r=>{const x=r.sal/1000,p=Math.pow(10,Math.floor(Math.log10(x))),q=x/p,st=Math.max(.5,(q<1.5?1:q<3.5?2:q<7.5?5:10)*p),W={home:.12,fun:.4,bills:.15,remit:.2,emg:.5};let d=0,f=0;
  r.items.forEach(i=>{const c=W[i.k]?Math.floor(i.a*W[i.k]/st+1e-6)*st:0;i.day?d+=c:f+=c});const gap=RD.r2(Math.max(0,-r.left-d-f)),m=r.sal-r.fixed+f;
  return {gap,days:gap<=.005?30:m<=0?0:Math.min(29,Math.floor(m/((r.daily-d)/30)+1e-9))}};
const road=(r,g)=>`<div class="road" role="img" aria-label="${r.days} من 30 الآن، و${g.days} مع الخطة">${Array.from({length:30},(_,k)=>`<i class="${k<r.days?'g':k<g.days?'y':''}"${k>=r.days&&k<g.days?` style="animation-delay:${(k-r.days)*90}ms"`:''}></i>`).join('')}</div><p>الأيام الذهبية تعيدها لك الخطة، على أرقامك أنت.${g.gap?` ويبقى ${M(g.gap)} كل شهر، وتريك كيف تسدّه.`:' الراتب نفسه، بلا سلفة.'}</p>`;
const worth=sh=>{const n=Math.ceil(CFG.price*(FX[S.c]||1e9)*1.2/(sh/30));return n>10?'':`<p style="color:var(--gold);font-weight:800">ثمنها مرة واحدة أقل من عجز ${n===1?'يوم واحد':n===2?'يومين':n+' أيام'} عندك.</p>`};
const share=d=>{if(paid())return '';let a='';try{const o=JSON.parse(localStorage.getItem('mt_aff')||'null');if(o&&o.a&&Date.now()-o.t<30*864e5)a='?a='+encodeURIComponent(o.a)}catch(e){}
  const u='https://mindtraps.online/radar/'+a,w=t=>'https://wa.me/?text='+encodeURIComponent(t+'\n'+u);
  return `<div class="card shr"><h2>ومن حولك، كم يوماً يكفيهم راتبهم؟</h2><p>الرسالة لا تذكر راتبك ولا مصاريفك.</p><a class="wa" target="_blank" rel="noopener" href="${esc(w('راتبي يكفي '+(d>=30?'الشهر كله':dayN(d)+' من 30')+'. وراتبك أنت يكفي كم يوم؟\nاحسبها مجاناً:'))}">أرسل رقم أيامي في واتساب</a><a class="lnk" target="_blank" rel="noopener" href="${esc(w('راتبك يكفي كم يوم؟ خمّن أولاً، ثم احسبها مجاناً:'))}">أو أرسل الحاسبة بلا رقمي</a></div>`};
const buy=(t,h)=>{
  if(paid())return '';
  const go=CFG.plan?`<a class="btn" style="margin-top:14px" data-buy href="https://whop.com/checkout/${CFG.plan}">افتح الخطة بـ${CFG.price} ${CFG.price>10?'دولاراً':'دولارات'}</a>`:`<a class="btn" style="margin-top:14px" href="mailto:${CFG.email}?subject=${encodeURIComponent('أريد خطة رادار الراتب')}">اطلب الخطة بالبريد</a>`;
  return `<div class="card" style="border:2px solid var(--gold)"><h2>${h}</h2>${t}${go}<p class="sm ctr" style="font-size:13.5px"><span class="loc" data-usd="${CFG.price}"></span> دفعة واحدة بلا اشتراك، بالبطاقة أو أبل باي أو جوجل باي. تفتح خطتك فور الدفع، وتحفظها PDF.</p></div>`};
function page3(){
  const r=calc(),end='<button type="button" class="back" data-go="2" style="margin-top:14px">عدّل أرقامي</button><button type="button" class="back" id="new">ابدأ من جديد</button>',soon='<div class="card"><h2>رادار المواسم</h2><p>السفر والسيارة ورمضان والعيد لها حساب منفصل، لمن يريد تجهيز سنته. قريباً.</p></div>';
  if(r.left>=0){const z=r.left<(L().d?.5:1);
    return `<h1 id="h" tabindex="-1" class="ctr">راتبك يكفي الشهر كله</h1><p class="lead ctr">${z?'لكن لا يبقى منه شيء قبل الراتب التالي.':`ويجب أن يبقى معك ${M(r.left)} قبل الراتب التالي.`}</p>${mine()}${dial(30,z?'<strong style="font-size:44px">0</strong><span>لا يبقى شيء</span>':`<strong style="font-size:${fmt(r.left).length>5?30:42}px"><bdi dir="ltr">${fmt(r.left)}</bdi></strong><span>${L().c} تبقى لك</span>`)}
    ${z?`<div class="card" style="border-color:#ffb84d"><h2>أي مصروف مفاجئ يعني عجزاً</h2><p>راتبك ومصاريفك متساويان تماماً، فلا مكان لعطل سيارة أو علاج.</p></div>`:`<div class="card" style="border-color:#ffb84d"><h2>لا تجد هذا المبلغ آخر الشهر؟</h2><p>إذن هو يذهب في مشتريات لم تكتبها هنا. في السنة يصبح ${M(r.left*12)}${r.left*12>=r.sal?'، أي أكثر من راتب شهر':''}.</p><a class="mid2" href="../calc/">اعرف أين يذهب: حاسبة التسرّب</a></div>`}
    ${bars(r)}${buy('<p>كم يذهب للطوارئ وكم لهدفك، ومصروف كل أسبوع، ومعها كتاب «عقلك يكره الغنى» هدية.</p>',z?'خطة تصنع لك هامش أمان':`خطة تحفظ لك هذا المبلغ`)}${share(30)}${soon}${end}`}
  const sh=-r.left,d=r.days,yr=sh*12/r.sal,g=reach(r),up=g.days>d&&g.days>1;
  return `<h1 id="h" tabindex="-1" class="ctr">${r.sal<=r.fixed?'التزاماتك تأخذ راتبك كله':d<1?'راتبك يكفي أقل من يوم':`راتبك يكفي ${dayN(d)}`}</h1><p class="lead ctr">${r.sal<=r.fixed?'قبل أن تشتري طعاماً ليوم واحد.':`ومن اليوم ${d+1} حتى الراتب التالي تصرف من خارج راتبك.`}</p>${mine()}${dial(d,`<strong style="font-size:54px">${d}</strong><span>${d>2&&d<11?'أيام':'يوماً'} من 30</span>`)}
  <div class="two"><div>ينقصك كل شهر<strong>${M(sh)}</strong></div><div>في السنة<strong>${M(sh*12)}</strong></div></div>${yr>=.9?`<p class="lead ctr" style="margin-top:10px">عجز السنة يساوي نحو ${yr<1.25?'راتب شهر كامل':yr<2.5&&yr>=1.75?'راتب شهرين':(Math.round(yr*10)/10)+' من رواتبك'}.</p>`:''}
  ${bars(r)}<div class="card" style="border-color:var(--ok)"><h2>خطوتك الأولى، مجاناً</h2><p>${step1(r)}</p></div>
  <div data-demo></div>
  ${buy(`${up?road(r,g):''}<div style="margin-top:8px">${['كم تخفض من كل بند','مصروف كل أسبوع','كيف تسد ما يبقى'].map(t=>`<div class="lock"><span>${t}</span><i role="img" aria-label="مخفي"></i></div>`).join('')}</div><p>ومعها كتاب «عقلك يكره الغنى» هدية.</p>${worth(sh)}`,!up?'خطة الحل على أرقامك':d>1?`خطتك تنقلك من ${d} إلى ${dayN(g.days)}`:`خطتك توصلك إلى ${dayN(g.days)}`)}
  ${share(d)}
  <div class="card"><h2>سألت الذكاء الاصطناعي؟ اختبر جوابه مجاناً</h2><p>انسخ السؤال الجاهز إليه، ثم اكتب هنا كم نصحك أن تخفض من مصروف البيت والترفيه كل شهر.</p><button type="button" class="ghost" id="cp">انسخ السؤال الجاهز</button><form class="ask" id="ai"><div class="in"><input id="aiv" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="التخفيض الشهري المقترح"><span>${L().c}</span></div><button class="btn">اختبره</button></form><div id="air" aria-live="polite"></div></div>${soon}${end}`;
}
function draw(top){
  $('where').textContent=S.p===3?'نتيجتك':`الصفحة ${S.p} من 2`;$('view').innerHTML=[page1,page2,page3][S.p-1]();strip();save();
  if(S.p===3&&window.mtFx)window.mtFx();
  if(window.mtDemo)window.mtDemo();
  if(top){scrollTo(0,0);$('h').focus({preventScroll:true})}
}
const keep=id=>{const y=scrollY;draw();scrollTo(0,y);const e=id&&document.querySelector(id);e&&e.focus({preventScroll:true})};
const view=$('view');
view.addEventListener('input',e=>{const t=e.target,d=t.dataset;if($('err'))$('err').hidden=true;
  if(d.k){S.v[d.k]=read(t.value);const n=$('y-'+d.k);if(n)n.innerHTML=ynote(d.k)}
  else if(t.id==='fee'){S.fee[S.c]=read(t.value)||0;$('dn').innerHTML=depNote()}
  else if(d.xn){S.x[d.xn].n=t.value}else if(d.xa){S.x[d.xa].a=read(t.value)}else return;
  strip();save()});
view.addEventListener('change',e=>{const t=e.target,d=t.dataset;
  if(t.id==='land'){S.c=t.value;edit=false;keep('#land')}
  else if(d.k&&S.v[d.k]!=null)t.value=fmt(S.v[d.k]);else if(d.xa&&S.x[d.xa].a!=null)t.value=fmt(S.x[d.xa].a)});
view.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go){const n=+d.go;
    if(S.p===1&&n===2||n===3){const bad=!(S.v.sal>0)?['sal','اكتب راتبك الصافي لنكمل.']:!(S.v.home>0)?['home','اكتب مصروف البيت ولو بالتقريب، فهو أكبر ما يغيّر النتيجة.']:null;
      if(bad){if(S.p!==1){S.p=1;draw(1)}$('err').textContent=bad[1];$('err').hidden=false;$('f-'+bad[0]).focus();return}}
    all=false;S.p=n;draw(1);if(n===2)px('RadarStart');if(n===3)px('RadarComplete')}
  else if(d.y){S.y[d.y]=!!d.v;keep(`[data-y="${d.y}"][data-v="${d.v}"]`)}
  else if(d.d){S.dep=Math.max(0,Math.min(12,S.dep+ +d.d));keep(`[data-d="${S.dep?d.d:1}"]`)}
  else if(b.id==='ef'){edit=!edit;keep(edit?'#fee':'#ef')}
  else if(b.id==='ax'){S.x.push({n:'',a:null});keep(`[data-xn="${S.x.length-1}"]`)}
  else if(d.xd){S.x.splice(+d.xd,1);keep('#ax')}
  else if(b.id==='more'){all=true;keep()}
  else if(b.id==='new'){S=fresh();all=edit=false;draw(1)}
  else if(b.id==='cp'){const r=calc(),q=`راتبي الصافي ${fmt(r.sal)} ${L().c} شهرياً، ومصاريفي الشهرية:\n${r.items.map(i=>`- ${i.n}: ${fmt(i.a)}`).join('\n')}\n\nكم أخفض من مصروف البيت والترفيه كل شهر حتى يكفي راتبي 30 يوماً؟ أعطني رقماً واحداً.`;
    (navigator.clipboard?navigator.clipboard.writeText(q):Promise.reject()).then(()=>b.textContent='نُسخ السؤال',()=>{$('air').innerHTML=`<p class="res" style="white-space:pre-line;user-select:text">${esc(q)}</p>`})}
});
view.addEventListener('submit',e=>{e.preventDefault();const v=read($('aiv').value),o=$('air'),r=calc();
  if(!(v>0)){o.innerHTML='<p class="err">اكتب مبلغ التخفيض بالأرقام.</p>';return}
  const n=Math.floor(r.run(v)+1e-9),gap=-r.left-v;let t;
  if(v>r.daily)t=`لا يمكن تطبيقه: ${M(v)} أكبر من مصروف البيت والترفيه معاً (${M(r.daily)}).`;
  else if(gap>.5)t=`لا يكفي: يصل راتبك إلى ${n<1?'أقل من يوم':dayN(Math.min(29,n))} فقط، ويبقى ناقصاً ${M(gap)} كل شهر.`;
  else t=`يسد العجز على الورق. لكنه يعني تخفيض ${Math.round(v/r.daily*100)}% من مصروف البيت والترفيه${v/r.daily>.25?'، وهذا صعب الاستمرار. قسّمه على بنود أخرى':'، أي '+M(v*7/30)+' كل أسبوع'}.`;
  o.innerHTML=`<p class="res">${t}</p>`});
if(S.p===3&&!(S.v.sal>0&&S.v.home>0))S.p=1;
draw();
})();
