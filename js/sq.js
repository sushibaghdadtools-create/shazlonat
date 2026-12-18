/* شنو يناسب بيتكم؟ — full-screen questionnaire.
   Architecture: Q (questions+weights) -> rank() deterministic scoring over D (verified catalogue only)
   -> narrate() optional server-side AI hook (SQ_ENDPOINT) -> local Iraqi-Arabic templates as fallback. */
(function(){
var SQ_ENDPOINT='';
var CUT={'corner-burgundy':1,'corner-gold-legs':1,'corner-olive-pillows':1,'beige-sectional':1,'mwrwql21-gympln':1};
var L='premium-b1',H='estro',B='premium-b2',A='dough-corner',R='the-slim',S='loom',E='the-edge',V='vera',F='repose-plus',K='premium-b3';
function w(){var o={},a=arguments;for(var i=0;i<a.length;i+=2)o[a[i]]=a[i+1];return o}
var SV={
u:'<svg viewBox="0 0 120 90"><rect x="26" y="58" width="82" height="12" rx="5"/><rect x="98" y="24" width="10" height="46" rx="5"/><circle cx="80" cy="22" r="7"/><path d="M82 30 L84 56 L54 56 L54 78"/></svg>',
s:'<svg viewBox="0 0 120 90"><rect x="8" y="58" width="100" height="12" rx="5"/><rect x="98" y="24" width="10" height="46" rx="5"/><circle cx="78" cy="26" r="7"/><path d="M80 34 L84 56 L16 56 L12 48"/></svg>',
g:'<svg viewBox="0 0 120 90"><rect x="26" y="60" width="82" height="16" rx="8"/><rect x="92" y="30" width="16" height="46" rx="8"/><circle cx="72" cy="38" r="7"/><path d="M76 46 Q84 52 84 62 L54 62 L50 82"/></svg>',
c:'<svg viewBox="0 0 120 90"><rect x="26" y="62" width="82" height="12" rx="5"/><rect x="98" y="30" width="10" height="44" rx="5"/><circle cx="66" cy="26" r="6"/><path d="M68 33 L72 60 L50 60"/><path d="M20 30 a22 22 0 0 1 28 -12 m0 0 l-7 -1 m7 1 l-2 7" /><path d="M26 56 a20 20 0 0 0 -10 -16 m0 0 l1 7 m-1 -7 l6 3"/></svg>'};
var Q=[
{id:'n',t:'چم واحد بالبيت؟',type:'one',o:[
 {k:'بس آني',l:'بس آني',w:w(R,2,V,2,F,1,A,1)},
 {k:'اثنين',l:'اثنين',w:w(V,2,R,1,F,2,A,1)},
 {k:'٣ إلى ٥',l:'٣ إلى ٥',w:w(B,2,L,2,E,1,K,1)},
 {k:'أكثر من ٥',l:'أكثر من ٥',w:w(L,3,B,2,H,1)},
 {k:'العدد حسب العزيمة',l:'العدد حسب العزيمة',w:w(H,2,L,2,B,1)}]},
{id:'u',t:'شلون تقضّون وكتكم بالصالة؟',type:'one',o:[
 {k:'سوالف ولمّة أهل',l:'سوالف ولمّة أهل',w:w(L,3,B,1,H,1)},
 {k:'أفلام ومسلسلات',l:'أفلام ومسلسلات',w:w(A,2,F,2,S,1)},
 {k:'استقبال ضيوف',l:'استقبال ضيوف',w:w(H,3,B,1,E,1)},
 {k:'استرخاء وغفوات',l:'استرخاء وغفوات',w:w(A,3,F,2)},
 {k:'كلشي يصير بالصالة',l:'كلشي يصير بالصالة',w:w(B,2,L,1,K,1)}]},
{id:'s',t:'شلون تحبّون گعدتكم؟',type:'seat',o:[
 {k:'أگعد عدل وظهري مسنود',l:'أگعد عدل وظهري مسنود',svg:'u',w:w(E,2,H,1,B,1)},
 {k:'أحب أمدّ رجلي',l:'أحب أمدّ رجلي',svg:'s',w:w(S,2,R,1,H,1)},
 {k:'أحب أغوص بالقنفة',l:'أحب أغوص بالقنفة',svg:'g',w:w(A,3,F,2)},
 {k:'كل شويّة أغيّر گعدتي',l:'كل شويّة أغيّر گعدتي',svg:'c',w:w(K,3,S,1)}]},
{id:'t',t:'شنو الأقرب لذوقكم؟',type:'photo',o:[
 {k:'بسيطة ونازكة',l:'بسيطة ونازكة',img:'cream-chaise-room',w:w(R,3,V,1)},
 {k:'دافية وبيها روح',l:'دافية وبيها روح',img:'burgundy-sectional-room',w:w(F,2,A,1,L,1)},
 {k:'جريئة وتلفت النظر',l:'جريئة وتلفت النظر',img:'mwrzlfea-pl5u5z',w:w(S,3,V,1)},
 {k:'أصيلة وما تبطل موضتها',l:'أصيلة وما تبطل موضتها',img:'gray-sectional-room',w:w(E,3,B,1)}]},
{id:'m',t:'شنو أهم شي باختياركم؟',h:'اختاروا واحد أو اثنين.',type:'multi',o:[
 {k:'الراحة',l:'الراحة',w:w(A,2,F,1,K,1)},
 {k:'تتحمّل الاستعمال اليومي',l:'تتحمّل الاستعمال اليومي',w:w(B,2,E,1)},
 {k:'تستوعب الكل',l:'تستوعب الكل',w:w(L,2,B,1,H,1)},
 {k:'التصميم والتفاصيل',l:'التصميم والتفاصيل',w:w(V,2,S,1)},
 {k:'سهولة التنظيف',l:'سهولة التنظيف',w:w(R,1,E,1)}]},
{id:'r',t:'شنو قياسات صالتكم؟',h:'القياس يساعدنا نتأكد من المساحة. القياس النهائي نأكده ويّاكم بالفرع.',type:'room'},
{id:'b',t:'شكد حاطّين ببالكم؟',type:'one',o:[
 {k:'أقل من مليون',l:'أقل من مليون',max:1e6},
 {k:'مليون إلى مليون ونص',l:'مليون إلى مليون ونص',max:1.5e6},
 {k:'مليون ونص إلى مليونين',l:'مليون ونص إلى مليونين',max:2e6},
 {k:'أكثر من مليونين',l:'أكثر من مليونين',max:1e12},
 {k:'خلّ نشوف وبعدين نقرّر',l:'خلّ نشوف وبعدين نقرّر',max:1e12}]}];
var INS={n:{'بس آني':'بيتكم لعدد قليل، فالراحة والتفاصيل أهم من السعة','اثنين':'بيتكم لعدد قليل، فالراحة والتفاصيل أهم من السعة','٣ إلى ٥':'بيتكم عايلي والگعدة لازم تسع الكل','أكثر من ٥':'باب بيتكم مفتوح والعدد دائماً قابل للزيادة','العدد حسب العزيمة':'باب بيتكم مفتوح والعدد دائماً قابل للزيادة'},
u:{'سوالف ولمّة أهل':'السوالف واللمّة تاخذ أحلى وكتكم','أفلام ومسلسلات':'الأفلام والمسلسلات إلها حصة من وكتكم','استقبال ضيوف':'ضيوفكم عزيزين عليكم','استرخاء وغفوات':'الصالة عندكم مكان راحة واسترخاء','كلشي يصير بالصالة':'كلشي يصير بالصالة'}};
var WHY={};
WHY[L]={b:'توزيع مقاعدها يخلي الكل گبال بعض، وحتى اللي يگعد بالطرف يبقى ويّا السالفة.',r:['تناسب الگعدات العائلية','توزيع يشجّع على السوالف','تتفصّل حسب مساحة صالتكم']};
WHY[H]={b:'تستقبلكم بطرف ممتد حتى تمدّون رجليكم وتاخذون راحتكم.',r:['تناسب الضيوف الكثار','طرف ممتد للتمدّد','تتفصّل حسب مساحة صالتكم']};
WHY[B]={b:'ضلعين يلتگن بالزاوية ومقاعد متجاورة تخلّي أهل البيت ياخذون راحتهم، وإذا إجوا ضيوف أكو مجال.',r:['تناسب الگعدات العائلية الواسعة','مقاعد متجاورة وراحة للكل','تتفصّل حسب مساحة صالتكم']};
WHY[A]={b:'حشوة المقعد والمسند تاخذ شكل گعدتكم.',r:['راحة تشبه الغوص بالقنفة','حشوة تاخذ شكل گعدتكم','تتفصّل حسب مساحة صالتكم']};
WHY[R]={b:'الفراغ الصغير بين القاعدة والأرض وخطّ الذراع الرفيع يعطونها خفّتها، وتخلّي مجال للضو والحركة.',r:['خفيفة عالعين','تخلّي مجال للضو والحركة','تتفصّل حسب مساحة صالتكم']};
WHY[S]={b:'ضلعها الممتد يخلي واحد منكم يمدّ رجليه، والباقين ياخذون راحتهم يمّه.',r:['حضور واضح بالصالة','طرف ممتد للتمدّد','تتفصّل حسب مساحة صالتكم']};
WHY[E]={b:'تلگى مع أكثر من سجادة وستاير وتبقى لايگة عالبيت، وطرفها الممتد يصير مكانكم المعتاد.',r:['تصميم ما تبطل موضته','تتقبّل أكثر من لون','تتفصّل حسب مساحة صالتكم']};
WHY[V]={b:'أرجلها الذهبية الرفيعة تخلّي شكلها خفيف، وبالطرف مكان للشال.',r:['تفاصيل مدروسة','أرجل ذهبية رفيعة','تتفصّل حسب مساحة صالتكم']};
WHY[F]={b:'كل واحد يعرف مكانه، واحد عالطرف الطويل والثاني يمّ المخدّة.',r:['گعدات دافية لأمسيات البيت','مكان معتاد لكل واحد','تتفصّل حسب مساحة صالتكم']};
WHY[K]={b:'تگدرون تعدّلون المقعد ومسند الظهر على راحتكم.',r:['مقعد ومسند قابلين للتعديل','تناسب كل واحد وطريقة گعدته','تتفصّل حسب مساحة صالتكم']};
var root,body,bar,cnt,backb,idx=0,ans={},res=null,prevFocus=null,tm=0;
function $q(i){return document.getElementById(i)}
function fmt(n){try{return n.toLocaleString('ar-IQ')}catch(e){return String(n)}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function build(){
 root=document.createElement('div');root.id='sq';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','شنو يناسب بيتكم؟');
 root.innerHTML='<div class="sqt"><button type="button" id="sqb">← رجوع</button><span class="sqn" id="sqc"></span><button type="button" id="sqx" aria-label="إغلاق">✕</button></div><div class="sqp"><svg id="sqsvg" aria-hidden="true"><path class="b" pathLength="1" id="sqbp"/><path class="f" id="sqf" pathLength="1"/></svg></div><div class="sqb" id="sqbd"></div>';
 document.body.appendChild(root);body=$q('sqbd');bar=$q('sqf');wave();addEventListener('resize',wave);cnt=$q('sqc');backb=$q('sqb');
 backb.onclick=function(){if(idx>0){idx--;render()}};
 $q('sqx').onclick=close;
 root.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
}
function wave(){var W=Math.max(200,root.clientWidth*.9),d='M0 7',x=0;while(x<W){d+='c7.5 -8 22.5 8 30 0';x+=30}$q('sqsvg').setAttribute('viewBox','0 0 '+W+' 14');$q('sqf').setAttribute('d',d);$q('sqbp').setAttribute('d',d)}
function open(){if(!root)build();prevFocus=document.activeElement;idx=0;ans={};res=null;document.documentElement.style.overflow='hidden';render();root.offsetWidth;root.classList.add('on');setTimeout(function(){$q('sqx').focus()},300)}
function close(){clearTimeout(tm);root.classList.remove('on');document.documentElement.style.overflow='';if(prevFocus&&prevFocus.focus)prevFocus.focus()}
function prog(p){bar.style.strokeDashoffset=String(1-p)}
function render(){
 clearTimeout(tm);var q=Q[idx];cnt.textContent=fmt(idx+1)+' / '+fmt(Q.length);backb.disabled=idx===0;prog((idx)/Q.length);body.scrollTop=0;
 var h='';
 if(q.type==='room')return renderRoom(q);
 var cur=ans[q.id];
 if(q.type==='photo'){h+='<div class="sqph">'+q.o.map(function(o,i){return '<div class="ph'+(i===0?' on':'')+'" style="background-image:url(img/'+o.img+'.webp)"></div>'}).join('')+'</div>'}
 h+='<div class="sqs1"><h3>'+q.t+'</h3>'+(q.h?'<p class="sqh">'+q.h+'</p>':'')+'<div class="sqo'+(q.type==='seat'?' sqg':'')+'">'+q.o.map(function(o,i){var on=q.type==='multi'?(cur||[]).indexOf(o.k)>-1:cur===o.k;return '<button type="button" data-i="'+i+'" aria-pressed="'+on+'">'+(o.svg?SV[o.svg]:'')+'<span>'+o.l+'</span></button>'}).join('')+'</div>'+(q.type==='multi'?'<div class="sqf"><button type="button" class="sqx pri" id="sqn"'+((cur&&cur.length)?'':' disabled')+'>التالي</button></div>':'')+'</div>';
 body.innerHTML=h;
 var btns=body.querySelectorAll('.sqo button');
 [].forEach.call(btns,function(b){var i=+b.dataset.i;
  if(q.type==='photo'){var sw=function(){[].forEach.call(body.querySelectorAll('.ph'),function(p,j){p.classList.toggle('on',j===i)})};b.addEventListener('pointerenter',sw);b.addEventListener('focus',sw)}
  b.onclick=function(){var k=q.o[i].k;
   if(q.type==='multi'){var a=ans[q.id]||[],p=a.indexOf(k);if(p>-1)a.splice(p,1);else{if(a.length>=2)a.shift();a.push(k)}ans[q.id]=a;[].forEach.call(btns,function(x,j){x.setAttribute('aria-pressed',String(a.indexOf(q.o[j].k)>-1))});$q('sqn').disabled=!a.length}
   else{ans[q.id]=k;[].forEach.call(btns,function(x,j){x.setAttribute('aria-pressed',String(j===i))});if(q.type==='photo'){var sw=body.querySelectorAll('.ph');[].forEach.call(sw,function(p,j){p.classList.toggle('on',j===i)})}tm=setTimeout(next,320)}}});
 if(q.type==='multi')$q('sqn').onclick=next;
}
function next(){if(idx<Q.length-1){idx++;render()}else finish()}
function plan(){var l=+ans.len,wd=+ans.wid,s=$q('sqpl');if(!s)return;
 if(!(l>0&&wd>0)||ans.skip){s.innerHTML='<text x="120" y="80" text-anchor="middle">اكتبوا الطول والعرض</text>';return}
 var W0=215,H0=125,k=Math.min(W0/l,H0/wd),rw=l*k,rh=wd*k,x=(240-rw)/2,y=(150-rh)/2,cw=Math.min(rw*.5,rw),ch=Math.min(rh*.22,26);
 var cx=ans.side==='L'?x:x+rw-cw*0.6;if(!ans.side)cx=x+(rw-cw)/2;
 s.innerHTML='<rect class="r" x="'+x+'" y="'+y+'" width="'+rw+'" height="'+rh+'" rx="3"/><rect class="c" x="'+(x+rw*.08)+'" y="'+(y+rh-ch-6)+'" width="'+(rw*.84-(ans.side?rw*.34:0))+'" height="'+ch+'" rx="4" opacity=".85" transform="translate('+(ans.side==='L'?rw*.34:0)+' 0)"/>'+(ans.side?'<rect class="c" x="'+(ans.side==='L'?x+rw*.08:x+rw*.92-rw*.34)+'" y="'+(y+rh-ch*2.2-6)+'" width="'+rw*.34+'" height="'+ch*1.2+'" rx="4" opacity=".6"/>':'')+'<text x="'+(x+rw/2)+'" y="'+(y-5)+'" text-anchor="middle">'+l+' م</text><text x="'+(x-5)+'" y="'+(y+rh/2)+'" text-anchor="end">'+wd+' م</text>'}
function renderRoom(q){
 var side=ans.side||'';
 body.innerHTML='<div class="sqs1"><h3>'+q.t+'</h3><p class="sqh">'+q.h+'</p><div id="sqmb"><div class="sqm"><div><label class="sl" for="sql">الطول بالمتر</label><input id="sql" type="number" inputmode="decimal" min="1" max="15" step="0.1" value="'+(ans.len||'')+'"></div><div><label class="sl" for="sqw">العرض بالمتر</label><input id="sqw" type="number" inputmode="decimal" min="1" max="15" step="0.1" value="'+(ans.wid||'')+'"></div></div><svg class="sqpl" id="sqpl" viewBox="0 0 240 150" role="img" aria-label="مخطط الصالة"></svg><div class="sqo" id="sqsd" style="flex-direction:row;gap:8px"><button type="button" data-v="R" aria-pressed="'+(side==='R')+'" style="flex:1;text-align:center;padding:12px 6px;font-size:16px">الشيزلونغ يمين</button><button type="button" data-v="L" aria-pressed="'+(side==='L')+'" style="flex:1;text-align:center;padding:12px 6px;font-size:16px">الشيزلونغ يسار</button></div></div><label class="sqchk"><input type="checkbox" id="sqk"'+(ans.skip?' checked':'')+'>بعدني ما قستها</label><div class="sqph2"><label class="sl" for="sqph">اختياري — حمّلوا صورة صالتكم</label><label class="sqx" for="sqph" style="padding:10px 18px;font-size:15px;margin-top:2px">اختاروا صورة</label><input type="file" id="sqph" accept="image/*" style="position:absolute;opacity:0;width:1px;height:1px"><p id="sqpr" class="sqph2" style="margin:6px 0 0">'+(ans.photo?esc(ans.photo.txt):'الصورة تنقرأ على جهازكم بس، وما تنرسل لأي مكان.')+'</p></div><div class="sqf"><button type="button" class="sqx pri" id="sqn">التالي</button></div></div>';
 var l=$q('sql'),wd=$q('sqw'),sk=$q('sqk'),mb=$q('sqmb');
 function sync(){ans.len=l.value;ans.wid=wd.value;ans.skip=sk.checked;mb.style.opacity=ans.skip?.35:1;l.disabled=wd.disabled=ans.skip;plan()}
 l.oninput=wd.oninput=sk.onchange=sync;sync();
 [].forEach.call($q('sqsd').querySelectorAll('button'),function(b){b.onclick=function(){ans.side=ans.side===b.dataset.v?'':b.dataset.v;[].forEach.call($q('sqsd').querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',String(x.dataset.v===ans.side))});plan()}});
 $q('sqph').onchange=function(){var f=this.files&&this.files[0];if(!f)return;var im=new Image(),u=URL.createObjectURL(f);im.onload=function(){try{var c=document.createElement('canvas');c.width=c.height=40;var x=c.getContext('2d');x.drawImage(im,0,0,40,40);var d=x.getImageData(0,0,40,40).data,r=0,g=0,b=0,n=0;for(var i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2];n++}r=Math.round(r/n);g=Math.round(g/n);b=Math.round(b/n);var lum=(r*.3+g*.59+b*.11),tone=lum>170?'فاتحة':lum>105?'متوسطة':'غامقة',wm=r-b>18?'دافئة':b-r>8?'باردة':'محايدة';ans.photo={txt:'لاحظنا إنّ ألوان صالتكم '+tone+' وبدرجات '+wm+'. هذا انطباع أولي من الصورة، ونأكده معكم بالفرع.',tone:tone,warm:wm};$q('sqpr').textContent=ans.photo.txt}catch(e){$q('sqpr').textContent='ما گدرنا نقرأ الصورة، تگدرون تكملون بدونها.'}URL.revokeObjectURL(u)};im.onerror=function(){$q('sqpr').textContent='ما گدرنا نقرأ الصورة، تگدرون تكملون بدونها.'};im.src=u};
 $q('sqn').onclick=next;
}
function rank(){
 var len=ans.skip?0:+ans.len||0,bq=Q[6].o.filter(function(o){return o.k===ans.b})[0],max=bq?bq.max:1e12;
 var sc={};D.forEach(function(p){sc[p.s]=0});
 Q.forEach(function(q){if(!q.o||!q.o[0].w)return;var a=ans[q.id];if(!a)return;(Array.isArray(a)?a:[a]).forEach(function(k){q.o.forEach(function(o){if(o.k===k)for(var s in o.w)if(s in sc)sc[s]+=o.w[s]})})});
 return D.map(function(p,i){var est=len?Math.round(p.p*len):0,s=sc[p.s];if(est&&est>max)s-=2;return{p:p,s:s,est:est,i:i}}).filter(function(x){return x.p.p&&x.p.h}).sort(function(a,b){return b.s-a.s||a.i-b.i})}
function msg(rk,extra){
 var t=['مرحبا، جاوبت على «شنو يناسب بيتكم؟»:'];
 var labs={n:'عدد الأفراد',u:'وكتنا بالصالة',s:'گعدتنا',t:'الذوق',m:'الأهم عندنا',b:'الميزانية'};
 Object.keys(labs).forEach(function(k){var a=ans[k];if(a&&(!Array.isArray(a)||a.length))t.push('- '+labs[k]+': '+(Array.isArray(a)?a.join('، '):a))});
 t.push('- القياسات: '+((ans.skip||!(+ans.len>0&&+ans.wid>0))?'بعدني ما قستها':ans.len+' م × '+ans.wid+' م'+(ans.side?'، الشيزلونغ '+(ans.side==='R'?'يمين':'يسار'):'')));
 if(ans.photo)t.push('- لون الصالة: '+ans.photo.tone+' / '+ans.photo.warm);
 t.push('الگعدة المقترحة: '+rk[0].p.e+' ('+rk[0].p.o+')'+(rk[1]?'، والبدائل: '+rk[1].p.e+' و '+rk[2].p.e:''));
 if(extra)t.push(extra);return t.join('\n')}
function narrate(rk,cb){
 if(!SQ_ENDPOINT)return cb(null);
 var done=false,ctl=window.AbortController?new AbortController():null,to=setTimeout(function(){if(!done){done=true;cb(null);if(ctl)ctl.abort()}},6000);
 try{fetch(SQ_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},signal:ctl&&ctl.signal,body:JSON.stringify({answers:ans,candidates:rk.slice(0,3).map(function(x){return{slug:x.p.s,name:x.p.e,en:x.p.l,model:x.p.o,price:x.p.p,tagline:x.p.t,description:x.p.d}})})}).then(function(r){return r.json()}).then(function(j){if(done)return;done=true;clearTimeout(to);cb(j&&j.intro&&j.because?j:null)}).catch(function(){if(!done){done=true;clearTimeout(to);cb(null)}})}catch(e){if(!done){done=true;cb(null)}}}
function finish(){
 prog(1);cnt.textContent='';backb.disabled=true;
 body.innerHTML='<div class="sqld"><h3>أخذوا راحتكم…</h3><p>دا نختارلكم گعدتكم.</p><i></i></div>';
 var rk=rank(),t0=Date.now(),ai=undefined;
 narrate(rk,function(j){ai=j||null;go()});
 function go(){var rest=Math.max(0,3200-(Date.now()-t0));tm=setTimeout(function(){reveal(rk,0,ai)},rest)}}
function reveal(rk,k,ai){
 var order=[rk[0],rk[1],rk[2]];res={rk:rk,ai:ai};backb.disabled=false;backb.onclick=function(){idx=Q.length-1;backb.onclick=function(){if(idx>0){idx--;render()}};render()};
 var x=order[k],p=x.p,why=WHY[p.s]||{b:'',r:[]},alts=order.filter(function(_,i){return i!==k});
 var i1=INS.n[ans.n]||'',i2=INS.u[ans.u]||'';
 var intro=ai&&ai.intro?ai.intro:('من أجوبتكم، واضح إنّ '+[i1,i2].filter(Boolean).join('، و')+'.');
 var because=ai&&ai.because?ai.because:('اخترنالكم '+p.e+' لأن '+why.b);
 var h='<div class="sqr"><p class="k">الگعدة اللي تشبهكم</p><h3>'+p.e+'</h3><div class="en">'+esc(p.l)+' · '+esc(p.o)+'</div><p class="tg">'+esc(p.t)+'</p><div class="sqim"><img class="'+(CUT[p.h]?'ct':'')+'" src="img/'+p.h+'.webp" alt="'+esc(p.e)+'"></div><p>'+esc(intro)+'</p><p>'+esc(because)+'</p><h4>ليش اخترناها إلكم؟</h4><ul>'+why.r.map(function(r){return '<li>'+r+'</li>'}).join('')+'</ul><p class="pc">'+fmt(p.p)+' د.ع للمتر</p><p class="nt">'+(x.est?'تقدير أولي حوالي '+fmt(x.est)+' د.ع على أساس '+ans.len+' م. ':'')+'السعر النهائي والقياسات نأكدهم ويّاكم بالفرع قبل التفصيل.'+(ans.photo?'<br>'+esc(ans.photo.txt):'')+'</p><div class="sqf"><button type="button" class="sqx pri" id="sqtl">فصّلوا '+p.e+'</button><button type="button" class="sqx" id="sqal">شوفوا اختيار ثاني</button><button type="button" class="sqx" id="sqbk">احجزوا موعد</button></div><div class="sqf" style="margin-top:8px"><button type="button" class="sqx" id="sqwa" style="padding:10px 18px;font-size:15px">ارسلوا اختياركم واتساب</button><button type="button" class="sqx" id="sqsv" style="padding:10px 18px;font-size:15px">احفظوا النتيجة</button><button type="button" class="sqx" id="sqre" style="padding:10px 18px;font-size:15px">نعيد من جديد</button></div><p class="sqsv" id="sqsm" aria-live="polite"></p><h4>بدائل تشبهكم</h4><div class="sqa">'+alts.map(function(a){return '<button type="button" data-s="'+a.p.s+'"><span class="t"><img class="'+(CUT[a.p.h]?'ct':'')+'" src="img/'+a.p.h+'.webp" alt=""></span><b>'+a.p.e+'</b><small>'+fmt(a.p.p)+' د.ع للمتر</small></button>'}).join('')+'</div></div>';
 body.innerHTML=h;body.scrollTop=0;
 function sel(s){var j=order.map(function(o){return o.p.s}).indexOf(s);reveal(rk,j,ai)}
 [].forEach.call(body.querySelectorAll('.sqa button'),function(b){b.onclick=function(){sel(b.dataset.s)}});
 $q('sqal').onclick=function(){reveal(rk,(k+1)%3,ai)};
 var rr=[x].concat(alts);
 $q('sqwa').onclick=function(){openWA(msg(rr,'أريد أعرف أكثر عن هالگعدة.'))};
 $q('sqbk').onclick=function(){openWA(msg(rr,'أريد أحجز موعد لزيارة المعرض ومعاينة '+p.e+'.'))};
 $q('sqtl').onclick=function(){close();try{var c=document.querySelector('#chips [data-s="'+p.s+'"]');if(c)c.click();var fm=$q('fm');if(fm)[].some.call(fm.options,function(o){if(o.value===p.s||o.textContent.indexOf(p.e)>-1||o.textContent.indexOf(p.l)>-1){fm.value=o.value;fm.dispatchEvent(new Event('change',{bubbles:true}));return true}});var b=$q('bespoke');if(b)setTimeout(function(){b.scrollIntoView({behavior:'smooth',block:'start'})},350)}catch(e){}};
 $q('sqsv').onclick=function(){var m=$q('sqsm');try{localStorage.setItem('sq_last',JSON.stringify({a:ans,s:p.s,t:Date.now()}));m.textContent='انحفظت النتيجة بهالمتصفح.'}catch(e){m.textContent='ما گدرنا نحفظها هنا، بس تگدرون ترسلونها واتساب.'}};
 $q('sqre').onclick=function(){backb.onclick=function(){if(idx>0){idx--;render()}};idx=0;ans={};render()};
}
var go=document.getElementById('sqgo');if(go)go.onclick=open;
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-sq]');if(a){e.preventDefault();open()}});
})();
