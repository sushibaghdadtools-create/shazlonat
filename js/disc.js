(function(){
var SC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4H19Q22 4 22 7V14Q22 17 19 17H5Q2 17 2 14V7Q2 4 5 4Z M12 17V21 M7 21H17 M7 8L8.6 11.5Q9.2 12.8 10.6 12.2L16.8 9.5"/></svg>';
var ST='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 21V10L6 4.5Q6.5 3.5 8 3.5H16Q17.5 3.5 18 4.5L20.5 10V21 M3.5 10Q7.7 13.4 12 10Q16.3 13.4 20.5 10 M9 21V17.5a3 3 0 0 1 6 0V21"/></svg>';
var m=document.createElement('div');m.id='dcm';m.setAttribute('role','menu');
m.innerHTML='<div class="dh">اكتشفوا تشكيلتنا</div><button type="button" role="menuitem" data-a="on">'+SC+'<span><b>أونلاين</b><small>تصفّحوا التشكيلة على راحتكم</small></span></button><hr><button type="button" role="menuitem" data-a="sh">'+ST+'<span><b>بالمعرض</b><small>الصور ما تنطي الگعدة حقّها.</small></span></button>';
document.body.appendChild(m);
var SQ='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 19.5V13C2 10.2 5.6 9.9 6.4 12.3L7.2 14.5Q7.6 15.5 9 15.5H15Q16.4 15.5 16.8 14.5L17.6 12.3C18.4 9.9 22 10.2 22 13V19.5 M4.3 10.7V8Q4.3 4.5 8 4.5H16Q19.7 4.5 19.7 8V10.7"/></svg>';
m.insertAdjacentHTML('beforeend','<hr><button type="button" role="menuitem" data-a="qz" data-sq>'+SQ+'<span><b>شنو يناسب بيتكم؟</b><small>٧ أسئلة، وندلّكم على گعدتكم.</small></span></button>');
var cur=null;
function pos(t){var r=t.getBoundingClientRect(),w=m.offsetWidth,up=r.top>innerHeight*.55;m.classList.toggle('up',up);
 var left=t.id==='dcb'?r.left:r.right-w;left=Math.max(12,Math.min(innerWidth-w-12,left));m.style.left=left+'px';
 if(up){m.style.top='auto';m.style.bottom=(innerHeight-r.top+10)+'px'}else{m.style.bottom='auto';m.style.top=(r.bottom+8)+'px'}}
function open(t){cur=t;pos(t);m.classList.add('on');t.setAttribute('aria-expanded','true');var f=m.querySelector('button');if(f)setTimeout(function(){f.focus({preventScroll:true})},60)}
function close(back){if(!cur)return;m.classList.remove('on');cur.setAttribute('aria-expanded','false');if(back)cur.focus({preventScroll:true});cur=null}
function toggle(t){if(cur===t)close(true);else{if(cur)close();open(t)}}
function logo(){var d=document.querySelector('#hd .lg path'),p=document.getElementById('dclg');if(d&&p)p.setAttribute('d',d.getAttribute('d'))}
logo();
[].forEach.call(document.querySelectorAll('#dcb,#dch'),function(t){t.setAttribute('aria-controls','dcm');t.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();toggle(t)})});
m.addEventListener('click',function(e){var b=e.target.closest('button[data-a]');if(!b)return;var a=b.dataset.a;close();if(a==='qz')return;
 if(a==='on'){window.open('https://claude.ai/artifact/Q2mJw7AruEGq7fJRFPKCn9','_blank','noopener')}
 else{if(typeof openWA==='function')openWA('مرحبا، أريد أحجز موعد لزيارة المعرض وأجرّب الگعدة بنفسي');else{var s=document.getElementById('show');if(s)s.scrollIntoView({behavior:'smooth'})}}});
document.addEventListener('click',function(e){if(cur&&!m.contains(e.target))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close(true)});
addEventListener('resize',function(){close()});addEventListener('scroll',function(){if(cur)close()},{passive:true});
})();
