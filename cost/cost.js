/* أداة صفحة تكلفة المعيشة: تستعمل محرك الرادار نفسه، فيطابق جوابها ما يراه الزائر هناك */
(()=>{const D=window.COST,$=i=>document.getElementById(i),L=RD.LAND[D.k],rd=v=>Math.round(v/D.st)*D.st,nf=v=>v.toLocaleString('en-US',{maximumFractionDigits:0}),val=n=>document.querySelector('input[name='+n+']:checked').value;
const make=sal=>{const w=val('who'),own=val('own'),mod=val('mod')==='1',m=D.m;return {c:D.k,v:{sal,rent:own==='2'?m.room:own==='1'?(w==='four'?(mod?m.r3:m.r3c):(mod?m.r1:m.r1c)):0,home:rd(m[w]*(mod?D.mod:1))},y:{},dep:D.dep[w],fee:{},x:[],p:1}};
let S;
function show(){const n=RD.read($('sal').value,!L.d)||0,a=$('ans');S=make(n);const r=RD.calc(S),need=Math.ceil((r.daily+r.fixed)/D.st)*D.st,M=v=>nf(v)+' '+L.c;
 a.classList.toggle('r',!n||r.left<0);
 const parts=r.items.map(i=>i.n+' '+nf(i.a)).join('، ');
 a.innerHTML=!n?'<strong>اكتب الراتب بالأرقام.</strong>':'<strong>'+(r.left>=0?(rd(r.left)<D.st?'يكفي الشهر، ولا يبقى منه شيء.':'يكفي الشهر، ويبقى لك نحو '+M(rd(r.left))+'.'):r.sal<=r.fixed?'الإيجار والرسوم وحدها أكبر من هذا الراتب.':'يكفي '+(r.days<1?'أقل من يوم':RD.dayN(r.days))+' فقط، وينقصك نحو '+M(Math.max(D.st,rd(-r.left)))+'.')+'</strong><span>أقل راتب يغطي هذا الشهر: <em>'+M(need)+'</em></span><span>'+parts+'.</span>'}
document.querySelectorAll('#tool input').forEach(e=>{e.addEventListener('input',show)});
$('sal').addEventListener('blur',e=>{const n=RD.read(e.target.value,!L.d);if(n)e.target.value=nf(n)});$('sal').addEventListener('focus',e=>e.target.select());
/* تنتقل أرقام المثال إلى الرادار ليعدّلها الزائر، ولا تمس أرقاماً كتبها من قبل */
$('go').addEventListener('click',()=>{try{const o=RD.clean(JSON.parse(localStorage.getItem('mt_radar2')));if(o&&Object.keys(o.v).length&&localStorage.getItem('mt_from')!=='cost')return;if(!(S.v.sal>0))return;if(!S.v.rent)delete S.v.rent;localStorage.setItem('mt_radar2',JSON.stringify(S));localStorage.setItem('mt_from','cost')}catch(e){}});
show()})();
