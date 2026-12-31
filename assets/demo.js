/* «شاهد الخطة تعمل»: مثال حي بأرقام توضيحية. النتائج محسوبة مسبقاً بمحرك الخطة نفسه لكل اختيار ممكن. */
(function(){
  var N=['مصروف البيت','تحويل الأهل','الترفيه','الطوارئ','الفواتير'],A=[3000,1500,700,300,500],DAY=[1,0,1,0,0],SAL=9000,FIX=3800,RENT=2900,
  R=[[250,210,190,100,50],[0,300,280,150,70],[330,0,260,140,70],[0,0,280,150,70],[330,270,0,140,60],[0,300,0,150,70],[360,0,0,150,70],[0,0,0,150,70],[280,240,220,0,60],[0,300,280,0,70],[360,0,280,0,70],[0,0,280,0,70],[360,300,0,0,70],[0,300,0,0,70],[360,0,0,0,70],[0,0,0,0,70],[260,220,210,110,0],[0,300,280,150,0],[360,0,280,150,0],[0,0,280,150,0],[350,300,0,150,0],[0,300,0,150,0],[360,0,0,150,0],[0,0,0,150,0],[310,250,240,0,0],[0,300,280,0,0],[360,0,280,0,0],[0,0,280,0,0],[360,300,0,0,0],[0,300,0,0,0],[360,0,0,0,0],[0,0,0,0,0]];
  var css='.dm{background:#241650;border:1.5px solid #5a4498;border-radius:20px;padding:20px 18px 18px;color:#fff;text-align:center;max-width:460px;margin:16px auto 0;font-family:Cairo,system-ui,sans-serif}'+
  '.dm h2{font-size:21px;font-weight:900;line-height:1.5;margin:0}.dm p{color:#d9cdf3;font-size:15.5px;line-height:1.7;margin:4px 0 0}'+
  '.dm .hd{position:sticky;top:0;z-index:2;display:grid;grid-template-columns:146px 1fr;gap:12px;align-items:center;background:#241650;margin:8px -6px 0;padding:6px}.dm .dd{position:relative;width:146px;height:146px}.dm svg{display:block;width:100%;height:100%;overflow:visible}'+
  '.dm line{stroke-width:16;stroke-linecap:round;stroke:#ff7272;transition:stroke .35s,stroke-width .35s}.dm line.g{stroke:#4fe0b0}.dm line.y{stroke:#ffd36e;stroke-width:19}'+
  '.dm .dd>div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#c3b5e3;font-size:12.5px;font-weight:700}.dm .dd b{font-size:38px;font-weight:900;line-height:1.1;color:#fff}'+
  '.dm .dd.ok svg{animation:dmp 1s ease-out}@keyframes dmp{35%{filter:drop-shadow(0 0 16px #ffd36e)}}'+
  '.dm .go{display:block;width:100%;min-height:56px;margin-top:16px;border:0;border-radius:14px;background:#4fe0b0;color:#06281d;font:900 19px Cairo,system-ui,sans-serif;cursor:pointer}'+
  '.dm .go.s{min-height:44px;background:none;color:#c3b5e3;font-size:15px;font-weight:800;margin-top:8px}.dm button:focus-visible{outline:3px solid #ffd36e;outline-offset:2px}'+
  '.dm ul{list-style:none;margin:14px 0 0;padding:0;text-align:right}.dm li{display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center;padding:6px 0;border-top:1px solid #3b2a70;font-weight:800;font-size:15.5px}'+
  '.dm li>span:first-child i{font-style:normal;color:#c3b5e3;font-weight:700;margin-right:8px;font-size:14.5px;white-space:nowrap;display:inline-block}.dm li em{font-style:normal;color:#ffd36e;font-weight:900}'+
  '.dm .lk{grid-column:2;grid-row:1/3}.dm .tr{grid-column:1;height:9px;border-radius:5px;background:#ffd36e;overflow:hidden}.dm .tr u{display:block;height:100%;width:100%;background:#9a78f5;border-radius:0 5px 5px 0;transition:width .45s cubic-bezier(.3,1.3,.5,1)}'+
  '.dm .lk{visibility:hidden;border:1.5px solid #5a4498;border-radius:11px;background:none;color:#d9cdf3;font:800 14px Cairo,system-ui,sans-serif;min-height:44px;min-width:84px;padding:0 8px;cursor:pointer}.dm.on .lk{visibility:visible}.dm .lk[aria-pressed=true]{background:#ffd36e;border-color:#ffd36e;color:#2a1900}'+
  '.dm .st{min-height:146px;display:flex;align-items:center;font-weight:800;font-size:15px;line-height:1.65;color:#fff;text-align:right}@media(max-width:345px){.dm{padding:16px 12px}.dm .hd{grid-template-columns:112px 1fr;gap:8px}.dm .dd{width:112px;height:112px}.dm .dd b{font-size:30px}.dm .st{font-size:13.5px}.dm li{font-size:14px}.dm li>span:first-child i{font-size:13px;margin-right:4px}}'+
  '.dm .wk{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.dm .wk div{background:#0d0622;border-radius:14px;padding:9px;font-size:14px;font-weight:700;color:#c3b5e3}.dm .wk b{display:block;font-size:20px;font-weight:900;color:#fff}'+
  '.dm .mv{display:flex;align-items:center;justify-content:center;min-height:48px;margin-top:10px;color:#ffd36e;font-weight:900;text-underline-offset:6px}@media print{.dm *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
  '@media(prefers-reduced-motion:reduce){.dm *{transition:none!important;animation:none!important}}';
  var f=function(v){return Math.round(v).toLocaleString('en-US')},slow=!matchMedia('(prefers-reduced-motion:reduce)').matches;
  function days(c){var fix=FIX,day=0;for(var i=0;i<5;i++){if(DAY[i])day+=A[i]-c[i];else fix+=A[i]-c[i]}return SAL-fix-day>=0?30:Math.min(29,Math.floor((SAL-fix)/(day/30)+1e-9))}
  function mount(el){
    var L='';for(var k=0;k<30;k++){var a=(k+.5)/30*2*Math.PI,s=Math.sin(a),c=Math.cos(a);L+='<line x1="'+(150+92*s).toFixed(1)+'" y1="'+(150-92*c).toFixed(1)+'" x2="'+(150+128*s).toFixed(1)+'" y2="'+(150-128*c).toFixed(1)+'"/>'}
    el.className='dm';el.innerHTML='<h2>شاهد الخطة تعمل</h2><p>مثال: راتب 9,000، ومصاريفه 9,800، فينقصه 800.</p><div class="hd"><div class="dd"><svg viewBox="0 0 300 300" aria-hidden="true">'+L+'</svg><div><b></b><span>من 30</span></div></div><div class="st" role="status">الراتب ينتهي يوم 23. شغّل الخطة، وراقب الأيام الحمراء.</div></div><button type="button" class="go">شغّل الخطة</button><ul>'+
      N.map(function(n,i){return '<li><span>'+n+'<i></i></span><button type="button" class="lk" data-i="'+i+'" aria-pressed="false" aria-label="لا تلمس '+n+'">لا تلمسه</button><div class="tr"><u></u></div></li>'}).join('')+'<li class="fx"><span>الإيجار والقسط<i>3,800 ثابت</i></span></li><li class="fx to"><span>مجموع المصاريف<i></i></span></li></ul><div class="wk"><div>البيت كل أسبوع<b></b></div><div>الترفيه كل أسبوع<b></b></div></div><a class="mv" href="../radar/">جرّبها على راتبك أنت، مجاناً</a>';
    var q=function(s){return el.querySelector(s)},ln=el.querySelectorAll('line'),sm=q('.to i'),am=el.querySelectorAll('li:not(.fx) i'),br=el.querySelectorAll('.tr u'),wk=el.querySelectorAll('.wk b'),cur=[0,0,0,0,0],off=0,run=0,go=q('.go'),st=q('.st');
    function paint(){var d=days(cur);q('.dd b').textContent=d;for(var k=0;k<30;k++)ln[k].setAttribute('class',k<23?'g':k<d?'y':'');
      for(var i=0;i<5;i++){am[i].innerHTML=cur[i]?'<bdi>'+f(A[i])+'</bdi> ← <em><bdi>'+f(A[i]-cur[i])+'</bdi></em>':'<bdi>'+f(A[i])+'</bdi>';br[i].style.width=(100-cur[i]/A[i]*100)+'%'}
      var c0=cur.reduce(function(x,y){return x+y},0);sm.innerHTML=c0?'<bdi>9,800</bdi> ← <em><bdi>'+f(9800-c0)+'</bdi></em>':'<bdi>9,800</bdi>';wk[0].textContent=f((A[0]-cur[0])*7/30);wk[1].textContent=f((A[2]-cur[2])*7/30);return d}
    function to(t,end){var me=++run,i=0;q('.dd').classList.remove('ok');(function nx(){if(me!==run)return;while(i<5&&cur[i]===t[i])i++;if(i>=5){end();return}cur[i]=t[i];i++;paint();slow?setTimeout(nx,430):nx()})()}
    function done(){var g=800-cur.reduce(function(x,y){return x+y},0),o=N.filter(function(n,i){return off>>i&1}),d=days(cur);
      if(d===30){q('.dd').classList.add('ok');try{slow&&navigator.vibrate&&navigator.vibrate(25)}catch(e){}}
      st.textContent=g>0?'بقي '+f(g)+'. تسدّه الخطة بإيجار '+f(RENT-g)+' بدل '+f(RENT)+'، أو دخل إضافي '+Math.ceil(g/30)+' في اليوم.'
        :o.length?'لم تلمس '+o.join(' ولا ')+'، فوجدت الخطة طريقاً آخر إلى 30 يوماً.':'الراتب نفسه، ويكفي 30 يوماً. الآن اضغط «لا تلمسه» بجانب أي بند.'}
    go.onclick=function(){if(el.classList.contains('on')){off=0;run++;el.classList.remove('on');cur=[0,0,0,0,0];el.querySelectorAll('.lk').forEach(function(b){b.setAttribute('aria-pressed','false')});paint();q('.dd').classList.remove('ok');go.className='go';go.textContent='شغّل الخطة';st.textContent='الراتب ينتهي يوم 23. شغّل الخطة، وراقب الأيام الحمراء.';return}
      el.classList.add('on');go.className='go s';go.textContent='أعد من البداية';st.textContent='الخطة توزّع التخفيض، فلا يتحمله بند واحد…';to(R[off],done)};
    el.addEventListener('click',function(e){var b=e.target.closest('.lk');if(!b)return;var i=+b.dataset.i;off^=1<<i;b.setAttribute('aria-pressed',off>>i&1?'true':'false');st.textContent='أعيد الحساب…';to(R[off],done)});
    paint();
  }
  window.mtDemo=function(){if(!document.getElementById('dmc')){var s=document.createElement('style');s.id='dmc';s.textContent=css;document.head.appendChild(s)}document.querySelectorAll('[data-demo]').forEach(function(e){if(!e.firstChild)mount(e)})};
  window.mtDemo();
})();
