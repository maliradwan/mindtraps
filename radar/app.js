(()=>{
const {LAND,esc,read,V,B,O,G,dayN}=RD,CFG=window.RADAR_CFG||{},KEY='mt_radar2',$=i=>document.getElementById(i);
const TZ={'Asia/Riyadh':'SA','Asia/Dubai':'AE','Asia/Kuwait':'KW','Asia/Qatar':'QA','Asia/Bahrain':'BH','Asia/Muscat':'OM','Asia/Amman':'JO','Asia/Baghdad':'IQ','Africa/Tripoli':'LY','Africa/Cairo':'EG','Asia/Beirut':'LB','Africa/Casablanca':'MA','Africa/Algiers':'DZ','Africa/Tunis':'TN'};
const px=ev=>{try{window.fbq&&fbq('trackCustom',ev)}catch(e){}},paid=()=>{try{return !!localStorage.getItem('mt_plan_key')}catch(e){return false}};
let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
const fresh=()=>({c:TZ[tz]||'SA',v:{},y:{},dep:0,fee:{},x:[],p:1});
const load=()=>{try{return RD.clean(JSON.parse(localStorage.getItem(KEY)))||fresh()}catch(e){return fresh()}};
/* من يمنع متصفحه الحفظ لن تجد خطته أرقامه بعد الدفع، فلا نعرض عليه الشراء هنا */
const keeps=(()=>{try{localStorage.setItem('mt_t','1');localStorage.removeItem('mt_t');return true}catch(e){return false}})();
let S=load(),edit=false,all=false;
/* الشاشة الأولى: تخمين بلا أي بيانات. تظهر لمن لم يكتب رقماً بعد، لا لمن اشترى */
const blank=()=>!paid()&&!Object.keys(S.v).length;
let intro=blank(),G0=null;
const guess=n=>{if(n!==undefined){G0=n;try{n?localStorage.setItem('mt_guess',n):localStorage.removeItem('mt_guess')}catch(e){}}return G0};
try{const n=+localStorage.getItem('mt_guess');if(n>=1&&n<=30)G0=Math.round(n)}catch(e){}
const plan2=f=>{try{const T=JSON.parse(localStorage.getItem('mt_plan2')||'{}')||{};f(T);localStorage.setItem('mt_plan2',JSON.stringify(T))}catch(e){}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const L=()=>LAND[S.c];
const fmt=v=>RD.fmt(S,v);
const M=v=>`<bdi dir="ltr">${fmt(v)}</bdi> ${L().c}`;
const ready=()=>{const r=calc();return r.sal>0&&r.items.some(i=>i.k==='home')};
const feeOf=()=>RD.feeOf(S),calc=()=>RD.calc(S);
function strip(){
  const r=calc(),s=$('strip'),sum=r.daily+r.fixed,el=document.activeElement,at=el&&view.contains(el)?el.getBoundingClientRect().top:null;s.hidden=intro||S.p===3||!r.sal&&!sum;
  /* ظهور الشريط لا يزيح الخانة التي يكتب فيها الزائر */
  if(at!==null){const d=el.getBoundingClientRect().top-at;if(Math.abs(d)>1)scrollBy(0,d)}
  if(s.hidden)return;s.classList.toggle('neg',r.sal>0&&r.left<0);
  $('sl').textContent=!r.sal?'مصاريفك حتى الآن':r.left<0?'ينقصك كل شهر':'يبقى من راتبك';$('sv').innerHTML=`<bdi dir="ltr">${fmt(r.sal?Math.abs(r.left):sum)}</bdi> <small>${L().c}</small>`;
  const T=Math.max(r.sal,sum);let room=r.sal||sum;
  $('tr').innerHTML=[V,B,O,G].map(c=>{const a=Math.min(room,r.items.filter(i=>i.c===c).reduce((t,i)=>t+i.a,0));room-=a;return a>0?`<i style="width:${a/T*100}%;background:${c}"></i>`:''}).join('');
}
const box=(k,ph)=>`<div class="in"><input id="f-${k}" data-k="${k}" inputmode="decimal" autocomplete="off" placeholder="${ph||0}" value="${S.v[k]!=null?fmt(S.v[k]):''}"><span>${L().c}</span></div>`;
const row=(k,l,s,yr,ph)=>`<div class="row"><div class="t"><label for="f-${k}">${l}</label>${s?`<span class="sm">${s}</span>`:''}${yr?`<div class="tg" role="group" aria-label="${l}: شهري أم سنوي"><button type="button" data-y="${k}" data-v="" aria-pressed="${!S.y[k]}">شهري</button><button type="button" data-y="${k}" data-v="1" aria-pressed="${!!S.y[k]}">سنوي</button></div><span class="cut" id="y-${k}">${ynote(k)}</span>`:''}</div>${box(k,ph)}</div>`;
const ynote=k=>S.y[k]&&S.v[k]>0?`خُصم ${M(S.v[k]/12)} شهرياً`:'';
const depNote=()=>S.dep?`خُصم ${M(S.dep*feeOf())}`:'';

const LOCK='<svg class="lk" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><rect x="4" y="10" width="16" height="11.5" rx="3.2" fill="currentColor"/></svg>';
const CUR={SA:'ريال سعودي',AE:'درهم إماراتي',KW:'دينار كويتي',QA:'ريال قطري',BH:'دينار بحريني',OM:'ريال عُماني',JO:'دينار أردني',IQ:'دينار عراقي',LY:'دينار ليبي',EG:'جنيه مصري',LB:'دولار (لبنان)',MA:'درهم مغربي',DZ:'دينار جزائري',TN:'دينار تونسي'};
const tick=(k,r1,r2)=>{const a=(k+.5)/30*2*Math.PI,x=Math.sin(a),y=Math.cos(a);return `x1="${(150+r1*x).toFixed(1)}" y1="${(150-r1*y).toFixed(1)}" x2="${(150+r2*x).toFixed(1)}" y2="${(150-r2*y).toFixed(1)}"`};
const page0=()=>`<div class="hi"><h1 id="h" tabindex="-1">راتبك يكفي كم يوم؟</h1><p class="lead">خمّن أولاً، ثم احسب الرقم الحقيقي.</p>
 <div class="gs" id="ring"><svg viewBox="0 0 300 300" aria-hidden="true">${Array.from({length:30},(_,k)=>`<line ${tick(k,92,128)} style="animation-delay:${k*32}ms"/>`).join('')}</svg><div><b></b><span></span></div></div>
 <input type="range" id="gr" min="1" max="30" step="1" value="${guess()||15}" aria-label="تخمينك: كم يوماً يكفيك راتبك؟"><div class="ends" aria-hidden="true"><span>يوم 1</span><span>آخر الشهر</span></div>
 <button type="button" class="btn" data-go="1" id="gb"></button><p class="sure">${LOCK}<span>بلا تسجيل، وأرقامك لا تخرج من جهازك</span></p></div>`;
function ring(){const e=$('ring');if(!e)return;const g=guess(),x=$('gr');e.classList.toggle('on',!!g);x.classList.toggle('on',!!g);
  e.querySelectorAll('line').forEach((l,k)=>l.setAttribute('class',!g?'':k<g?'g':'r'));e.querySelector('b').textContent=g||'؟';e.querySelector('span').textContent=g?`${g>2?(g<11?'أيام':'يوماً')+' ':''}من 30`:'اسحب المؤشر';
  x.style.setProperty('--p',((+x.value-1)/29*100).toFixed(1)+'%');x.setAttribute('aria-valuetext',g?dayN(g):'لم تخمّن بعد');$('gb').textContent=g?'هل أصبت؟ احسب الحقيقي':'احسبها الآن'}
/* الوعد يُثبت نفسه: من يفصل الإنترنت يرى البطاقة تتغير والحاسبة ما زالت تعمل */
const safe=()=>{const o=navigator.onLine===false;return `<div class="safe${o?' off':''}" id="safe" role="status"><svg viewBox="0 0 64 84" aria-hidden="true"><rect x="5" y="3" width="54" height="78" rx="12" fill="#06281d"/><rect x="25" y="9" width="14" height="4" rx="2" fill="#4fe0b0" opacity=".55"/><g class="sh"><path d="M23 42v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#ffd36e" stroke-width="5" stroke-linecap="round"/></g><rect x="17" y="41" width="30" height="23" rx="6" fill="#ffd36e"/><circle cx="32" cy="51" r="3.4" fill="#06281d"/><path d="M32 52v5.5" stroke="#06281d" stroke-width="3.2" stroke-linecap="round"/></svg><div><h2>${o?'بلا إنترنت، وما زالت تعمل':'أرقامك لا تخرج من جهازك'}</h2><p>${o?'اكتب براحتك، فلا طريق لأرقامك إلى أحد.':'لا نراها نحن ولا غيرنا، ولا نسألك عن اسمك أو جوالك.'}</p></div>${o?'':'<p class="try"><b>جرّب بنفسك:</b> افصل الإنترنت، والحاسبة تعمل.</p>'}</div>`};
['online','offline'].forEach(n=>addEventListener(n,()=>{const e=$('safe');if(e)e.outerHTML=safe()}));
/* من جاء من صفحة تكلفة المعيشة يجد أرقام مثاله، وأول تعديل يجعلها أرقامه */
const from=()=>{try{return localStorage.getItem('mt_from')==='cost'}catch(e){return false}};
const page1=()=>`<h1 id="h" tabindex="-1">بيتك وراتبك</h1><p class="sm">${from()?'نقلنا أرقام المثال إلى هنا. عدّلها على بيتك.':'أربعة أرقام في هذه الصفحة، والتقريب يكفي.'}</p>${safe()}
 <div class="cur"><label for="land">العملة</label><select id="land">${Object.keys(LAND).map(k=>`<option value="${k}"${k===S.c?' selected':''}>${CUR[k]}</option>`).join('')}</select></div>
 ${row('home','مصروف البيت','طعام ومشتريات وبنزين',0,'تقريباً')}${row('rent','الإيجار','',1,'تقريباً')}${row('bills','الفواتير','كهرباء وجوال وإنترنت',0,'تقريباً')}${row('sal','راتبك','ما يصلك كل شهر',0,'تقريباً')}
 <p class="err" id="err" role="alert" hidden></p><button type="button" class="btn" data-go="2">التالي: أسرتك وحياتك</button><p class="sm ctr" style="margin-top:10px">${paid()?'خطتك مفتوحة. اكتب أرقامك، فتظهر محسوبة عليها.':'الحساب مجاني وبلا تسجيل، وخطة الحل اختيارية ومدفوعة'}</p>`;
/* ما خمّنه الزائر أمام ما ظهر له */
const by=n=>n===1?'بيوم واحد':n===2?'بيومين':`بـ${dayN(n)}`;
const told=d=>{const g=guess();if(!g)return '';const w=g===30?'الشهر كله':dayN(g);
  return `<p class="gl"><i></i>خمّنت ${w}${g===d?'، وأصبت تماماً.':d>=30?'، وراتبك يكفي الشهر كله.':d<1?'، والحقيقة أقل من يوم.':g>d?`. الحقيقة أقل ${by(g-d)}.`:`. الحقيقة أكثر ${by(d-g)}.`}</p>`};
function page2(){
  const l=L(),fam=l.fee!=null?`<div class="row"><div class="t"><b>${l.t}</b><span class="sm">${M(feeOf())} شهرياً عن كل فرد${l.s?`. ${l.s}`:''}</span><span class="cut" id="dn">${depNote()}</span><button type="button" class="lnk s" id="ef">${edit?'إغلاق التعديل':'عدّل الرسم'}</button></div><div class="stp"><button type="button" data-d="1" aria-label="زد فرداً">+</button><output id="dep">${S.dep}</output><button type="button" data-d="-1" aria-label="أنقص فرداً"${S.dep?'':' disabled'}>−</button></div></div>${edit?`<div class="row"><div class="t"><label for="fee">الرسم الشهري للفرد</label><span class="sm">اكتب 0 إن كان عملك يدفعه</span></div><div class="in"><input id="fee" inputmode="decimal" value="${fmt(feeOf())}"><span>${l.c}</span></div></div>`:''}`:row('res','رسوم الإقامة','اتركها فارغة إن لم توجد',1);
  return `<h1 id="h" tabindex="-1">أسرتك وحياتك</h1><p class="sm">اترك ما لا يخصك فارغاً.</p>${fam}${row('school','المدرسة','',1)}${row('remit','التحويل إلى الأهل')}${row('loan','الأقساط','قرض أو سيارة أو جمعية')}${row('fun','الترفيه','مطاعم وخروجات وهدايا')}${row('emg','الطوارئ','مبلغ تضعه جانباً كل شهر')}
  ${S.x.map((q,i)=>`<div class="row"><div class="t"><input class="nm" data-xn="${i}" maxlength="24" placeholder="اسم البند" aria-label="اسم البند" value="${esc(q.n)}"><button type="button" class="lnk s" data-xd="${i}">احذف البند</button></div><div class="in"><input data-xa="${i}" inputmode="decimal" placeholder="0" aria-label="المبلغ الشهري" value="${q.a!=null?fmt(q.a):''}"><span>${l.c}</span></div></div>`).join('')}
  ${S.x.length<6?'<button type="button" class="lnk" id="ax">أضف بنداً آخر</button>':''}<button type="button" class="btn" data-go="3">اعرض نتيجتي</button><button type="button" class="back" data-go="1">رجوع</button>`;
}
function dial(good,mid){
  let s='';for(let k=0;k<30;k++){const a=(k+.5)/30*2*Math.PI,q=r=>[150+r*Math.sin(a),150-r*Math.cos(a)].map(v=>v.toFixed(1)),[x1,y1]=q(92),[x2,y2]=q(128);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${k<good?'#4fe0b0':'#ff7272'}" stroke-width="${k<good?15:17}" stroke-linecap="round" style="animation-delay:${k*28}ms"/>`}
  const g=guess(),ga=((g||1)-.5)/30*2*Math.PI;if(g)s+=`<circle cx="${(150+143*Math.sin(ga)).toFixed(1)}" cy="${(150-143*Math.cos(ga)).toFixed(1)}" r="6" fill="#ffd36e"/>`;
  return `<div class="dial"><svg viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="ثلاثون يوماً، يكفي الراتب ${good} منها${g?`، وتخمينك ${g}`:''}">${s}</svg><div>${mid}</div></div>`;
}
function bars(r){const I=r.items.slice().sort((a,b)=>b.a-a.a),mx=I[0].a;return `<div class="card"><h2>أين يذهب راتبك؟</h2>${(all||I.length<7?I:I.slice(0,5)).map(i=>`<div class="bar"><div><span>${esc(i.n)}</span><span><bdi dir="ltr">${fmt(i.a)}</bdi></span></div><i><u style="width:${i.a/mx*100}%;background:${i.c}"></u></i></div>`).join('')}${I.length>6&&!all?`<button type="button" class="lnk" id="more">اعرض كل البنود</button>`:''}</div>`}
const food=r=>r.items.some(i=>i.k==='fun')?'مصروف البيت والترفيه':'مصروف البيت';
function step1(r){
  const lack=-r.left,st=Math.max(L().d?1:10,stepOf(r.sal)),full=Math.ceil(lack*7/30/st-1e-9)*st;
  if(lack<=r.daily*.05&&full*30/7<=r.daily*.1) return `خفّض ${food(r)} ${M(full)} في الأسبوع، فينسد العجز كله ويكفي راتبك الشهر.`;
  const cut=Math.min(lack/2,r.daily*.15),w=cut*7/30,wk=Math.max(st,Math.round(w/st)*st),nd=Math.floor(r.run(wk*30/7)+1e-9),big=r.items.filter(i=>!i.day).sort((a,b)=>b.a-a.a)[0];
  if(big&&(r.sal<=r.fixed||nd<=r.days&&big.a>r.daily)) return `ابدأ بأكبر التزام: «${esc(big.n)}» يأخذ ${Math.round(big.a/r.sal*100)}% من راتبك. اطلب هذا الأسبوع تخفيضه أو تأجيل جزء منه، فتخفيض الطعام وحده لن يكفيك.`;
  return nd>r.days?`خفّض ${food(r)} ${M(wk)} في الأسبوع، فيكفي راتبك ${dayN(Math.min(30,nd))} بدل ${dayN(r.days)}.`:`خفّض ${food(r)} ${M(wk)} في الأسبوع، فينقص عجزك ${M(Math.min(lack,wk*30/7))} كل شهر.`;
}
const mine=()=>paid()?`<div class="card" style="border:2px solid var(--gold)"><h2>خطتك مفتوحة على هذا الجهاز</h2><p>تُحسب من جديد على الأرقام التي كتبتها الآن.</p><a class="btn" style="margin-top:14px" href="plan/">افتح خطتي</a></div>`:'';
/* سعر الصرف التقريبي للدولار، لمقارنة ثمن الخطة بعجز الزائر فقط */
const FX={SA:3.75,AE:3.67,KW:.31,QA:3.64,BH:.376,OM:.385,JO:.709,IQ:1400,LY:6.5,EG:54,LB:1,MA:10,DZ:135,TN:3.1};
/* إلى أين توصله الخطة بحدودها المريحة، وإن أغلق بنوداً لا يريد لمسها. المبالغ نفسها داخل الخطة */
const W={home:.12,fun:.4,bills:.15,remit:.2,emg:.5};
const stepOf=s=>RD.stepOf(s,L().d);
const roomOf=(r,i)=>W[i.k]?Math.floor(i.a*W[i.k]/stepOf(r.sal)+1e-6)*stepOf(r.sal):0;
const reach=(r,off)=>{const st=stepOf(r.sal),band=Math.max(st,r.sal*.05),margin=r.left<band/2&&r.left>-band,lack=Math.max(0,-r.left),I=r.items.map(i=>({k:i.k,day:i.day,c:off&&off[i.k]?0:roomOf(r,i)})),sum=f=>I.filter(f).reduce((t,i)=>t+i.c,0);
  if(margin&&sum(i=>i.k!=='emg')>=lack-1e-6)I.forEach(i=>{if(i.k==='emg')i.c=0});
  const all=sum(()=>1),need=margin?Math.max(st,Math.ceil(band/st-1e-6)*st-r.left):lack,cut=Math.min(all,Math.ceil(need/st-1e-6)*st),gap=RD.r2(Math.max(0,lack-all)),m=r.sal-r.fixed+sum(i=>!i.day);
  return {gap,margin,after:RD.r2(r.left+cut),days:gap<=.005?30:m<=0?0:Math.min(29,Math.floor(m/((r.daily-sum(i=>i.day))/30)+1e-9))}};
const worth=(sh,g,keep)=>{const c=CFG.price*(FX[S.c]||1e9)*1.2,p=x=>`<p style="color:var(--gold);font-weight:800">${x}</p>`,n=Math.ceil(c/((keep||sh)/30)),w=n===1?'يوم واحد':n===2?'يومين':n+' أيام';
  if(g.margin)return g.after-(sh?-sh:calc().left)>c?p('ثمنها مرة واحدة أقل مما توفّره لك في شهر واحد.'):'';
  return n>10?'':p(keep?`إن كنت لا تجد هذا المبلغ آخر الشهر، فثمن الخطة أقل مما يضيع منك في ${w}.`:`ثمنها مرة واحدة أقل من عجز ${w} عندك.`)};
/* الخطة تعمل على أرقام الزائر نفسه: يرى أين يصل ويختار ما لا يلمسه، وتبقى المبالغ مقفلة */
let off={},cur=0,job=0;
const names=a=>a.length<2?a.join(''):a.slice(0,-1).join(' و')+' و'+a[a.length-1];
function live(r){
  const keepEmg=reach(r).margin&&r.items.reduce((t,i)=>t+(i.k==='emg'?0:roomOf(r,i)),0)>=-r.left,cuts=i=>roomOf(r,i)>0&&!(i.k==='emg'&&keepEmg),can=r.items.filter(cuts),fix=r.items.filter(i=>!cuts(i));let s='';
  for(let k=0;k<30;k++){const a=(k+.5)/30*2*Math.PI,x=Math.sin(a),y=Math.cos(a);s+=`<line x1="${(150+92*x).toFixed(1)}" y1="${(150-92*y).toFixed(1)}" x2="${(150+128*x).toFixed(1)}" y2="${(150-128*y).toFixed(1)}"/>`}
  return `<div class="lv" id="lv"><div class="hd"><div class="dd"><svg viewBox="0 0 300 300" aria-hidden="true">${s}</svg><div><b></b><span>من 30</span></div></div><div class="st" role="status"></div></div>
  <ul>${can.map(i=>`<li><span>${esc(i.n)}<i><bdi dir="ltr">${fmt(i.a)}</bdi> ← <em>مقفل</em></i></span><button type="button" data-off="${i.k}" aria-pressed="${!!off[i.k]}" aria-label="لا تلمس ${esc(i.n)}">لا تلمسه</button></li>`).join('')}</ul>
  ${fix.length?`<p class="fx"><b>ثابت كما هو:</b> ${fix.map(i=>`${esc(i.n)} <bdi dir="ltr">${fmt(i.a)}</bdi>`).join('، ')}.</p>`:''}<p class="fx"><b>مجموع مصاريفك الآن:</b> ${M(r.daily+r.fixed)}، وراتبك ${M(r.sal)}.</p></div>`;
}
function paint(r){const e=$('lv');if(!e)return;e.querySelector('.dd b').textContent=cur;e.querySelectorAll('line').forEach((l,k)=>l.setAttribute('class',k<r.days?'g':k<cur?'y':''))}
function play(first){
  const e=$('lv');if(!e)return;const r=calc(),g=reach(r,off),me=++job,o=r.items.filter(i=>off[i.k]).map(i=>i.n),st=e.querySelector('.st'),to=Math.max(r.days,g.days),slow=!matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(first){cur=r.days;paint(r)}
  st.textContent=first?'الخطة تعمل على أرقامك…':'أعيد الحساب…';
  const end=()=>{const c=`${fmt(g.gap)} ${L().c}`;
    st.textContent=g.gap>.005?(o.length?`بلا لمس ${names(o)} يبقى ناقصاً ${c}.`:to>r.days?`تصل إلى ${dayN(to)}، ويبقى ناقصاً ${c}.`:`التخفيض ينزل عجزك إلى ${c}.`)+' والخطة تريك كيف تسدّه.'
      :o.length?`لم تلمس ${names(o)}، ووجدت الخطة طريقاً آخر إلى 30 يوماً${g.margin&&g.after>=stepOf(r.sal)?`، ويبقى لك ${fmt(g.after)} ${L().c}`:''}.`
      :`الراتب نفسه، ويكفي 30 يوماً${g.margin&&g.after>=stepOf(r.sal)?`، ويبقى لك ${fmt(g.after)} ${L().c}`:''}. هل تريد ألا تلمس بنداً؟ جرّب.`;
    if(to===30){e.querySelector('.dd').classList.remove('ok');void e.offsetWidth;e.querySelector('.dd').classList.add('ok')}};
  (function nx(){if(me!==job||!$('lv'))return;if(cur===to){paint(r);end();return}cur+=cur<to?1:-1;paint(r);slow?setTimeout(nx,Math.max(70,220-Math.abs(to-r.days)*8)):nx()})();
}
let eye=null;
function wake(){const e=$('lv');if(eye){eye.disconnect();eye=null}if(!e)return;const r=calc();cur=r.days;paint(r);e.querySelector('.st').textContent=`راتبك ينتهي الآن ${r.days<1?'في يومه الأول':'يوم '+r.days}.`;
  if(!('IntersectionObserver' in window)){play(1);return}eye=new IntersectionObserver(x=>{if(x.some(v=>v.isIntersecting)){eye.disconnect();eye=null;setTimeout(()=>play(1),500)}},{threshold:.35});eye.observe(e)}
const share=d=>{if(paid())return '';let a='';try{const o=JSON.parse(localStorage.getItem('mt_aff')||'null');if(o&&o.a&&Date.now()-o.t<30*864e5)a='?a='+encodeURIComponent(o.a)}catch(e){}
  const g=guess(),u='https://mindtraps.online/radar/'+a,w=t=>'https://wa.me/?text='+encodeURIComponent(t+'\n'+u);
  return `<div class="card shr"><h2>ومن حولك، كم يوماً يكفيهم راتبهم؟</h2><p>الرسالة لا تذكر راتبك ولا مصاريفك.</p><a class="wa" target="_blank" rel="noopener" href="${esc(w(d>=1&&d<30&&g&&g!==d?`خمّنت أن راتبي يكفي ${g===30?'الشهر كله':dayN(g)}، والحقيقة ${dayN(d)}${g>d?' فقط':''} من 30. وراتبك أنت يكفي كم يوم؟\nخمّن أولاً، ثم احسبها مجاناً:`:'راتبي يكفي '+(d>=30?'الشهر كله':dayN(d)+' من 30')+'. وراتبك أنت يكفي كم يوم؟\nاحسبها مجاناً:'))}">أرسل رقم أيامي في واتساب</a><a class="lnk" target="_blank" rel="noopener" href="${esc(w('راتبك يكفي كم يوم؟ خمّن أولاً، ثم احسبها مجاناً:'))}">أو أرسل الحاسبة بلا رقمي</a></div>`};
/* الهدية تُرى بغلافها. الصورة تُحمَّل مع الصفحة الأولى، فتظهر حتى لمن فصل الإنترنت */
const COVER='../img/money.jpg',gift=()=>`<div class="gift"><div class="cv"><img src="${COVER}" width="112" height="168" alt="غلاف كتاب عقلك يكره الغنى"><i>هدية</i></div><div><span>يصلك مع الخطة</span><h3>عقلك يكره الغنى</h3><p>33 فخاً نفسياً، وخطة 14 يوماً. بالعربية والإنجليزية.</p><p class="pz">يُباع وحده بـ9 دولارات، ومع الخطة <b>مجاناً</b></p></div></div>`;
if(!paid())(new Image()).src=COVER;
const buy=(t,h)=>{
  if(paid())return '';
  if(!keeps)return `<div class="card" style="border:2px solid var(--gold)"><h2>${h}</h2>${t}<p class="err">متصفحك هذا يمنع حفظ الأرقام، والخطة تُبنى عليها. افتح الرابط في سفاري أو كروم لتشتريها: <bdi dir="ltr">mindtraps.online/radar</bdi></p></div>`;
  const go=CFG.plan?`<a class="btn" style="margin-top:14px" data-buy href="https://whop.com/checkout/${CFG.plan}">افتح الخطة بـ${CFG.price} ${CFG.price>10?'دولاراً':'دولارات'}</a>`:`<a class="btn" style="margin-top:14px" href="mailto:${CFG.email}?subject=${encodeURIComponent('أريد خطة رادار الراتب')}">اطلب الخطة بالبريد</a>`;
  return `<div class="card" style="border:2px solid var(--gold)"><h2>${h}</h2>${t}${gift()}${go}<p class="sm ctr" style="font-size:13.5px"><span class="loc" data-usd="${CFG.price}"></span> دفعة واحدة بلا اشتراك، بالبطاقة أو أبل باي أو جوجل باي. تفتح خطتك فور الدفع، وتحفظها PDF. السعر النهائي يظهر لك عند الدفع.</p></div>`};
function page3(){
  const r=calc(),end='<button type="button" class="back" data-go="2" style="margin-top:14px">عدّل أرقامي</button><button type="button" class="back" id="new">ابدأ من جديد</button>',soon='<div class="card"><h2>رادار المواسم</h2><p>السفر والسيارة ورمضان والعيد لها حساب منفصل، لمن يريد تجهيز سنته. قريباً.</p></div>';
  if(r.left>=0){const z=r.left<(L().d?.5:1);
    return `<h1 id="h" tabindex="-1" class="ctr">راتبك يكفي الشهر كله</h1><p class="lead ctr">${z?'لكن لا يبقى منه شيء قبل الراتب التالي.':`ويجب أن يبقى معك ${M(r.left)} قبل الراتب التالي.`}</p>${told(30)}${mine()}${dial(30,z?'<strong style="font-size:44px">0</strong><span>لا يبقى شيء</span>':`<strong style="font-size:${fmt(r.left).length>5?30:42}px"><bdi dir="ltr">${fmt(r.left)}</bdi></strong><span>${L().c} تبقى لك</span>`)}
    ${z?`<div class="card" style="border-color:#ffb84d"><h2>أي مصروف مفاجئ يعني عجزاً</h2><p>راتبك ومصاريفك متساويان تماماً، فلا مكان لعطل سيارة أو علاج.</p></div>`:`<div class="card" style="border-color:#ffb84d"><h2>لا تجد هذا المبلغ آخر الشهر؟</h2><p>إذن هو يذهب في مشتريات لم تكتبها هنا. في السنة يصبح ${M(r.left*12)}${r.left*12>=r.sal?'، أي أكثر من راتب شهر':''}.</p><a class="mid2" href="../calc/">اعرف أين يذهب: حاسبة التسرّب</a></div>`}
    ${bars(r)}${(g=>g.margin?buy(`<p>${z?'لا يبقى لك شيء الآن':`يبقى لك ${M(r.left)} فقط`}. الخطة توزّع تخفيضات صغيرة على بنودك، بلا أن تلمس ما تغلقه أنت.</p><p>ومعها مصروف كل أسبوع، وملف PDF.</p>${worth(0,g)}`,g.after<=r.left?'خطة تصنع لك هامش أمان':z?`خطة تترك لك <span class="nb">${M(g.after)}</span> كل شهر لأي مفاجأة`:`خطة ترفع ما يبقى لك من ${fmt(r.left)} إلى <span class="nb">${M(g.after)}</span>`):buy(`<p>المال الذي بلا وجهة يضيع. الخطة تحدد لك كم يذهب للطوارئ، وكم لهدفك، وكم يبقى حراً، وكم تصرف كل أسبوع.</p>${worth(0,g,r.left)}`,`خطة تحفظ لك <span class="nb">الـ${M(r.left)}</span> قبل أن تضيع`))(reach(r))}${share(30)}${soon}${end}`}
  const sh=-r.left,d=r.days,yr=sh*12/r.sal,g=reach(r),up=g.days>d&&g.days>1;
  return `<h1 id="h" tabindex="-1" class="ctr">${r.sal<=r.fixed?'التزاماتك تأخذ راتبك كله':d<1?'راتبك يكفي أقل من يوم':`راتبك يكفي ${dayN(d)}`}</h1><p class="lead ctr">${r.sal<=r.fixed?'قبل أن تشتري طعاماً ليوم واحد.':`ومن اليوم ${d+1} حتى الراتب التالي تصرف من خارج راتبك.`}</p>${told(d)}${mine()}${dial(d,`<strong style="font-size:54px">${d}</strong><span>${d>2?(d<11?'أيام':'يوماً')+' ':''}من 30</span>`)}
  <div class="two"><div>ينقصك كل شهر<strong>${M(sh)}</strong></div><div>في السنة<strong>${M(sh*12)}</strong></div></div>${yr>=.9?`<p class="lead ctr" style="margin-top:10px">عجز السنة يساوي نحو ${yr<1.25?'راتب شهر كامل':yr<2.5&&yr>=1.75?'راتب شهرين':(Math.round(yr*10)/10)+' من رواتبك'}.</p>`:''}
  ${bars(r)}<div class="card" style="border-color:var(--ok)"><h2>خطوتك الأولى، مجاناً</h2><p>${step1(r)}</p></div>
  ${buy(`${live(r)}<p>داخل الخطة: كم تخفض من كل بند، ومصروف كل أسبوع، وترتيب يوم الراتب${g.gap?'، وكيف تسد الباقي':''}، وملف PDF.</p>${worth(sh,g)}`,g.margin&&!g.gap&&g.after>=stepOf(r.sal)?`خطتك تسد عجزك، وتترك لك <span class="nb">${M(g.after)}</span> كل شهر`:!up?'خطة الحل على أرقامك':d>1?`خطتك تنقلك من ${d} إلى ${dayN(g.days)}`:`خطتك توصلك إلى ${dayN(g.days)}`)}
  ${share(d)}
  <details class="card ai"><summary>سألت الذكاء الاصطناعي؟ اختبر جوابه</summary><ol><li>انسخ السؤال، وفيه أرقامك.<br><button type="button" class="ghost" id="cp">انسخ السؤال الجاهز</button></li><li>ألصقه في ChatGPT أو Gemini، لا هنا.</li><li>سيجيبك برقم واحد. اكتبه هنا:<form class="ask" id="ai"><div class="in"><input id="aiv" inputmode="decimal" autocomplete="off" placeholder="مثل 300" aria-label="الرقم الذي أجابك به"><span>${L().c}</span></div><button class="btn">اختبره</button></form></li></ol><div id="air" aria-live="polite"></div></details>${soon}${end}`;
}
function draw(top){
  $('where').textContent=intro?'الحاسبة مجانية':S.p===3?'نتيجتك':`الصفحة ${S.p} من 2`;$('view').innerHTML=(intro?page0:[page1,page2,page3][S.p-1])();ring();strip();save();
  if(S.p===3&&window.mtFx)window.mtFx();
  wake();
  if(top){scrollTo(0,0);$('h').focus({preventScroll:true})}
}
const keep=id=>{const y=scrollY;draw();scrollTo(0,y);const e=id&&document.querySelector(id);e&&e.focus({preventScroll:true})};
const view=$('view');
view.addEventListener('input',e=>{const t=e.target,d=t.dataset;if($('err'))$('err').hidden=true;
  if(t.id==='gr'){guess(+t.value);ring();return}
  try{localStorage.removeItem('mt_from')}catch(x){}
  if(d.k){S.v[d.k]=read(t.value,!L().d);const n=$('y-'+d.k);if(n)n.innerHTML=ynote(d.k)}
  else if(t.id==='fee'){S.fee[S.c]=read(t.value,!L().d)||0;$('dn').innerHTML=depNote()}
  else if(d.xn){S.x[d.xn].n=t.value}else if(d.xa){S.x[d.xa].a=read(t.value,!L().d)}else return;
  strip();save()});
view.addEventListener('change',e=>{const t=e.target,d=t.dataset;
  if(t.id==='land'){S.c=t.value;edit=false;keep('#land')}});
/* أثناء الكتابة يظهر الرقم بلا فواصل، فلا يُقرأ «3,00» بعد حذف خانة على أنه 3 */
const held=t=>{const d=t.dataset;return d.k?S.v[d.k]:d.xa?S.x[d.xa]&&S.x[d.xa].a:t.id==='fee'?feeOf():false};
view.addEventListener('focusin',e=>{const v=held(e.target);if(v!=null&&v!==false){e.target.value=String(v);/* الكتابة تستبدل الرقم القديم بدل أن تلتصق به */e.target.select()}});
view.addEventListener('focusout',e=>{const v=held(e.target);if(v!==false)e.target.value=v==null?'':fmt(v)});
/* زر الرجوع في الجوال يعيد إلى الصفحة السابقة من الحاسبة، ولا يخرج منها */
const mark=(n,push)=>{try{history[push?'pushState':'replaceState']({p:n},'')}catch(e){}};
addEventListener('popstate',e=>{const n=e.state&&e.state.p||1;all=false;off={};intro=!!e.state&&e.state.p===0&&blank();S.p=n>1&&!ready()?1:n;draw(1)});
/* العودة من صفحة الدفع أو الخطة: لا يبقى زر الشراء ظاهراً لمن اشترى */
addEventListener('pageshow',e=>{if(e.persisted){S=load();if(S.p===3&&!ready())S.p=1;intro=blank()&&intro;draw()}});
view.addEventListener('click',e=>{
  if(e.target.closest('[data-buy]')){/* ما اختاره الآن وحده، لا ما أغلقه في زيارة سابقة ثم تراجع عنه */plan2(T=>{T.off={};Object.keys(off).forEach(x=>{if(off[x])T.off[x]=true})});
    /* فصل الإنترنت ليجرّب الوعد ثم أراد الشراء */
    if(navigator.onLine===false){e.preventDefault();e.stopPropagation();const a=e.target.closest('[data-buy]');if(!a.nextElementSibling.matches('.err'))a.insertAdjacentHTML('afterend','<p class="err" role="alert">الإنترنت مفصول على جهازك. أعد تشغيله، ثم اضغط مرة ثانية.</p>')}return}
  if(intro&&e.target.closest('#ring')){const q=$('ring').getBoundingClientRect(),x=e.clientX-q.left-q.width/2,y=e.clientY-q.top-q.height/2;if(Math.hypot(x,y)>q.width*.22){const n=Math.floor(((Math.atan2(x,-y)/2/Math.PI+1)%1)*30)+1;$('gr').value=n;guess(n);ring()}return}
  /* لمس المؤشر في مكانه يُحسب تخميناً أيضاً */
  if(e.target.id==='gr'){guess(+e.target.value);ring();return}
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go){const n=+d.go;
    if(intro){intro=false;S.p=1;mark(1,true);draw(1);px('RadarOpen');return}
    if(S.p===1&&n===2||n===3){const bad=!calc().items.some(i=>i.k==='home')?['home','اكتب مصروف البيت ولو بالتقريب، فهو أكبر ما يغيّر النتيجة.']:!(calc().sal>0)?['sal','بقي راتبك وحده. اكتبه ولو بالتقريب، ولن يراه غيرك.']:null;
      if(bad){if(S.p!==1){S.p=1;mark(1);draw(1)}$('err').textContent=bad[1];$('err').hidden=false;$('f-'+bad[0]).focus();return}}
    all=false;off={};mark(n,n>S.p);S.p=n;draw(1);if(n===2)px('RadarStart');if(n===3)px('RadarComplete')}
  else if(d.y){S.y[d.y]=!!d.v;keep(`[data-y="${d.y}"][data-v="${d.v}"]`)}
  else if(d.d){S.dep=Math.max(0,Math.min(12,S.dep+ +d.d));keep(`[data-d="${S.dep?d.d:1}"]`)}
  else if(b.id==='ef'){edit=!edit;keep(edit?'#fee':'#ef')}
  else if(b.id==='ax'){S.x.push({n:'',a:null});keep(`[data-xn="${S.x.length-1}"]`)}
  else if(d.xd){S.x.splice(+d.xd,1);plan2(T=>['cap','off'].forEach(g=>{for(const k in T[g]||{})if(k[0]==='x')delete T[g][k]}));keep('#ax')}
  else if(d.off){off[d.off]=!off[d.off];b.setAttribute('aria-pressed',!!off[d.off]);if(eye){eye.disconnect();eye=null}play()}
  else if(b.id==='more'){all=true;keep()}
  else if(b.id==='new'){if(!d.s){d.s=1;b.textContent='اضغط مرة ثانية لتمسح كل أرقامك';return}S=fresh();all=edit=false;off={};guess(0);try{localStorage.removeItem('mt_from');localStorage.removeItem('mt_plan2')}catch(e){}intro=blank();mark(intro?0:1);draw(1)}
  else if(b.id==='cp'){const r=calc(),q=`راتبي الصافي ${fmt(r.sal)} ${L().c} شهرياً، ومصاريفي الشهرية:\n${r.items.map(i=>`- ${i.n}: ${fmt(i.a)}`).join('\n')}\n\nكم أخفض من ${food(r)} كل شهر حتى يكفي راتبي 30 يوماً؟ أعطني رقماً واحداً فقط، بلا شرح.`;
    (navigator.clipboard?navigator.clipboard.writeText(q):Promise.reject()).then(()=>b.textContent='نُسخ السؤال',()=>{$('air').innerHTML=`<p class="res" style="white-space:pre-line;user-select:text">${esc(q)}</p>`})}
});
view.addEventListener('submit',e=>{e.preventDefault();const raw=$('aiv').value,o=$('air'),r=calc(),n0=RD.nums(raw,!L().d),v=read(raw,!L().d);
  if(/راتبي/.test(raw)){o.innerHTML='<p class="err">هذا هو السؤال نفسه. ألصقه في ChatGPT أو Gemini، ثم اكتب هنا الرقم الذي يجيبك به.</p>';return}
  if(n0.length>1){o.innerHTML='<p class="err">وجدت أكثر من رقم. اكتب رقم التخفيض وحده، مثل 300.</p>';return}
  if(!(v>0)){o.innerHTML='<p class="err">اكتب مبلغ التخفيض بالأرقام.</p>';return}
  const n=Math.floor(r.run(v)+1e-9),gap=-r.left-v;let t;
  if(v>r.daily)t=`لا يمكن تطبيقه: ${M(v)} أكبر من ${food(r)} كله (${M(r.daily)}).`;
  else if(gap>.5)t=`لا يكفي: يصل راتبك إلى ${n<1?'أقل من يوم':dayN(Math.min(29,n))} فقط، ويبقى ناقصاً ${M(gap)} كل شهر.`;
  else t=`يسد العجز على الورق. لكنه يعني تخفيض ${Math.round(v/r.daily*100)}% من ${food(r)}${v/r.daily>.25?'، وهذا صعب الاستمرار. قسّمه على بنود أخرى':'، أي '+M(v*7/30)+' كل أسبوع'}.`;
  o.innerHTML=`<p class="res">${t}</p>`});
if(S.p>1&&!ready())S.p=1;
mark(intro?0:S.p);draw();
})();
