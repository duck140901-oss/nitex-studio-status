/* NITEX motion, phase 4: navigation glide, number count-up, cursor spotlight, ripple and theme fade. */
(function(){
'use strict';
var RM=window.matchMedia('(prefers-reduced-motion:reduce)'),$=function(s){return document.querySelector(s)},pill,cur,t1,t2;
function count(root){
 if(!root||RM.matches)return;
 root.querySelectorAll('.overview-hero-number,.st-center .big,.st-val,.big').forEach(function(el){
  if(el.dataset.fx||el.children.length)return;
  var txt=el.textContent.trim(),m=txt.match(/^([\d,]+(?:\.\d+)?)(%?)$/);
  if(!m)return;
  el.dataset.fx=1;
  var to=parseFloat(m[1].replace(/,/g,'')),dec=(m[1].split('.')[1]||'').length,comma=m[1].indexOf(',')>-1;
  if(!(to>0))return;
  var t0=performance.now();
  (function f(n){
   var p=Math.min(1,(n-t0)/800),v=to*(1-Math.pow(1-p,3));
   if(p<1){el.textContent=(comma?v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}):v.toFixed(dec))+m[2];requestAnimationFrame(f)}
   else el.textContent=txt;
  })(t0);
 });
}
function glide(){
 var nav=$('#nav');if(!nav)return;
 if(!pill||!pill.isConnected){pill=document.createElement('i');pill.className='fx-glide';pill.setAttribute('aria-hidden','true');nav.prepend(pill);cur=null}
 var on=nav.querySelector('.nav.on,.nav.selected');
 if(!on||!on.offsetWidth){if(pill.classList.contains('ready'))pill.classList.remove('ready');if(nav.classList.contains('fx-on'))nav.classList.remove('fx-on');return}
 var first=!pill.classList.contains('ready');
 if(first)pill.style.transition='none';
 pill.style.width=on.offsetWidth+'px';pill.style.height=on.offsetHeight+'px';pill.style.borderRadius=getComputedStyle(on).borderRadius;
 pill.style.transform='translate3d('+on.offsetLeft+'px,'+on.offsetTop+'px,0)';
 if(first){pill.offsetWidth;pill.classList.add('ready');requestAnimationFrame(function(){pill.style.transition=''})}
 if(!nav.classList.contains('fx-on'))nav.classList.add('fx-on');
 if(cur!==on){
  var moved=!!cur;cur=on;
  if(!RM.matches){
   clearTimeout(t1);clearTimeout(t2);
   if(moved){
    pill.classList.add('moving');on.classList.add('fx-arrive');
    var top=$('main .top');if(top){top.classList.remove('fx-title');void top.offsetWidth;top.classList.add('fx-title')}
    t1=setTimeout(function(){pill.classList.remove('moving');on.classList.remove('fx-arrive')},800);
   }
   t2=setTimeout(function(){count($('#pg'))},140);
  }
 }
}
var q=0;
function queue(){if(q)return;q=requestAnimationFrame(function(){q=0;glide()})}
var iv=setInterval(function(){
 var nav=$('#nav');if(!nav)return;clearInterval(iv);
 new MutationObserver(function(ms){if(ms.some(function(m){return m.target!==pill}))queue()}).observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 if(window.ResizeObserver)new ResizeObserver(queue).observe(nav);
 window.addEventListener('resize',queue);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(queue);
 queue();
},200);
/* Cursor spotlight */
var T='.c,.team-directory-card,.btn,.profile-trigger,.header-icon-button,#nav .nav',raf=0,pe;
document.addEventListener('pointermove',function(e){
 if(RM.matches||e.pointerType==='touch')return;pe=e;if(raf)return;
 raf=requestAnimationFrame(function(){
  raf=0;var el=pe.target.closest&&pe.target.closest(T);if(!el)return;
  var s=el.querySelector(':scope>.fx-spot');
  if(!s){s=document.createElement('i');s.className='fx-spot';s.setAttribute('aria-hidden','true');el.appendChild(s)}
  var r=el.getBoundingClientRect();el.style.setProperty('--mx',pe.clientX-r.left+'px');el.style.setProperty('--my',pe.clientY-r.top+'px');
 });
},{passive:true});
/* Button and navigation ripple */
document.addEventListener('pointerdown',function(e){
 if(RM.matches)return;
 var el=e.target.closest&&e.target.closest('.btn,#nav .nav');if(!el||el.disabled)return;
 var r=el.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement('i');
 s.className='fx-ripple';s.style.cssText='--rx:'+(e.clientX-r.left)+'px;--ry:'+(e.clientY-r.top)+'px;--rs:'+d+'px';
 el.appendChild(s);s.addEventListener('animationend',function(){s.remove()});
},{passive:true});
/* Smooth theme switch and toggle icon spin */
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('#themeToggle');if(!b||RM.matches)return;
 var h=document.documentElement;h.classList.add('fx-theme');b.classList.add('fx-spin');
 setTimeout(function(){h.classList.remove('fx-theme');b.classList.remove('fx-spin')},650);
},true);
})();
