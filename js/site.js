
function openLightbox(img) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.classList.add('active');
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
}

document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) {
    closeLightbox();
  }
});

// --- мобильное меню: закрытие по клику на пункт и вне меню ---
function toggleNav(e){
  if(e) e.stopPropagation();
  document.getElementById('navlinks').classList.toggle('open');
}
document.addEventListener('click', function(e){
  var nav = document.getElementById('navlinks');
  var burger = document.querySelector('.burger');
  if(!nav || !nav.classList.contains('open')) return;
  // клик по ссылке внутри меню -> закрыть
  if(e.target.closest('#navlinks a')){ nav.classList.remove('open'); return; }
  // клик вне меню и не по бургеру -> закрыть
  if(!nav.contains(e.target) && e.target!==burger){ nav.classList.remove('open'); }
});




(function(){var lb=document.getElementById("posterLB");if(!lb)return;var c=lb.querySelector(".poster-lb-close");var im=lb.querySelector(".poster-lb-img");function O(u){im.src=u;lb.classList.add("open");lb.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}window.__lfOpen=O;function o(el){var p=el.getAttribute("data-poster");var al=el.getAttribute("aria-label");if(al)im.alt=al;if(p){O(p);}else{lb.classList.add("open");lb.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}}function x(){lb.classList.remove("open");lb.setAttribute("aria-hidden","true");document.body.style.overflow="";}document.querySelectorAll("[data-poster]").forEach(function(el){el.addEventListener("click",function(){o(el);});el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();o(el);}});});c.addEventListener("click",x);lb.addEventListener("click",function(e){if(e.target===lb)x();});document.addEventListener("keydown",function(e){if(e.key==="Escape")x();});})();


(function(){var nav=document.getElementById("menuNav");if(nav){nav.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){var d=document.getElementById(a.getAttribute("data-cat"));if(d)d.open=true;});});if("IntersectionObserver" in window){var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){nav.querySelectorAll("a").forEach(function(x){x.classList.toggle("active",x.getAttribute("data-cat")===e.target.id);});}});},{rootMargin:"-110px 0px -72% 0px"});document.querySelectorAll(".menu-cat").forEach(function(d){ob.observe(d);});}}var now=new Date();now.setHours(0,0,0,0);var pl=document.querySelector(".past-list");document.querySelectorAll(".upcoming .uc, .upcoming .evt-banner").forEach(function(el){var dn=el.querySelector(".uc-date");if(!dn||!pl)return;var mm=dn.textContent.trim().match(/(\d{2})\.(\d{2})/);if(!mm)return;var d=new Date(now.getFullYear(),+mm[2]-1,+mm[1]);d.setHours(0,0,0,0);if(d<now){el.style.display="none";var pp=el.getAttribute("data-poster")||"";var nm=pp?"<div class=\"past-name past-link\" data-poster=\""+pp+"\" role=\"button\" tabindex=\"0\">LOST PARTY</div>":"<div class=\"past-name\">LOST PARTY</div>";var hn=el.querySelector(".evt-banner-hint");var ds=hn?hn.textContent.replace(/\s*\u00b7?\s*[^\u00b7]*\u2197\s*$/,"").trim():"";var it=document.createElement("div");it.className="past-item";it.innerHTML="<div class=\"past-date\">"+mm[1]+"."+mm[2]+"</div><div class=\"past-info\">"+nm+"<div class=\"past-desc\"></div></div>";it.querySelector(".past-desc").textContent=ds;var ln=it.querySelector(".past-link");if(ln&&window.__lfOpen)ln.addEventListener("click",function(){window.__lfOpen(pp);});pl.insertBefore(it,pl.firstChild);}});})();

(function(){var b=document.getElementById("peMore"),o=document.getElementById("peOlder");if(!b||!o)return;b.addEventListener("click",function(){o.classList.add("pe-open");b.style.display="none";});})();
(function(){function t(n,p){try{if(typeof gtag==='function')gtag('event',n,p||{});}catch(e){}}document.querySelectorAll('a[href="#finder"]').forEach(function(a){a.addEventListener('click',function(){t('finder_open',{cta_location:(a.className||'link').trim()});});});document.querySelectorAll('[data-poster]').forEach(function(el){el.addEventListener('click',function(){t('poster_open',{poster:el.getAttribute('data-poster')});});});})();
(function(){try{var p=location.pathname;var onCS=/^\/cs(\/|$)/.test(p),onDE=/^\/de(\/|$)/.test(p),onUA=/^\/ua(\/|$)/.test(p);var L=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'']).map(function(s){return(s||'').toLowerCase();});var wDE=L.some(function(l){return l.indexOf('de')===0;}),wCS=L.some(function(l){return l.indexOf('cs')===0||l.indexOf('cz')===0;}),wUK=L.some(function(l){return l.indexOf('uk')===0;});var t=null;if(wUK&&!onUA)t={h:'/ua/',x:'Переглянути цю сторінку українською →',k:'uk'};else if(wDE&&!onDE)t={h:'/de/',x:'Diese Seite auf Deutsch anzeigen →',k:'de'};else if(wCS&&!onCS)t={h:'/cs/',x:'Zobrazit tuto stránku česky →',k:'cs'};if(!t)return;try{if(localStorage.getItem('lf-lh-'+t.k)==='1')return;}catch(e){}var LF_FLAG={cs:'<svg viewBox=\"0 0 60 40\" width=\"18\" height=\"12\" style=\"vertical-align:-2px;margin-right:7px;border-radius:2px\" aria-hidden=\"true\"><path fill=\"#fff\" d=\"M0 0h60v20H0z\"/><path fill=\"#D7141A\" d=\"M0 20h60v20H0z\"/><path fill=\"#11457E\" d=\"M0 0l30 20L0 40z\"/></svg>',de:'<svg viewBox=\"0 0 5 3\" width=\"18\" height=\"12\" style=\"vertical-align:-2px;margin-right:7px;border-radius:2px\" aria-hidden=\"true\"><rect width=\"5\" height=\"3\" fill=\"#000\"/><rect width=\"5\" height=\"2\" y=\"1\" fill=\"#D00\"/><rect width=\"5\" height=\"1\" y=\"2\" fill=\"#FFCE00\"/></svg>',uk:'<svg viewBox=\"0 0 60 40\" width=\"18\" height=\"12\" style=\"vertical-align:-2px;margin-right:7px;border-radius:2px\" aria-hidden=\"true\"><rect width=\"60\" height=\"20\" fill=\"#0057B7\"/><rect y=\"20\" width=\"60\" height=\"20\" fill=\"#FFD700\"/></svg>'};var b=document.createElement('div');b.id='lf-lang-bar';var a=document.createElement('a');a.href=t.h;a.innerHTML=(LF_FLAG[t.k]||'')+t.x;var c=document.createElement('button');c.className='lf-x';c.setAttribute('aria-label','Close');c.textContent='×';c.onclick=function(){b.parentNode&&b.parentNode.removeChild(b);try{localStorage.setItem('lf-lh-'+t.k,'1');}catch(e){}};b.appendChild(a);b.appendChild(c);document.body.insertBefore(b,document.body.firstChild);}catch(e){}})();
/* open-now status (v1.30). Usual hours: Su-Tu 17-00, We-Th 16-01, Fr-Sa 16-03 (Europe/Prague).
   Special Dec 2026: 23rd 16-01, 24-26th 16-03, 27-29th 17-00, 30th 16-01, 31st 16-05. */
(function(){try{
var el=document.getElementById('scStatus');if(!el)return;
var HB={0:[17,24],1:[17,24],2:[17,24],3:[16,25],4:[16,25],5:[16,27],6:[16,27]};
var SP={'2026-12-23':[16,25],'2026-12-24':[16,27],'2026-12-25':[16,27],'2026-12-26':[16,27],
'2026-12-27':[17,24],'2026-12-28':[17,24],'2026-12-29':[17,24],'2026-12-30':[16,25],'2026-12-31':[16,29]};
var L=(document.documentElement.lang||'en').slice(0,2);
var T={en:{o:'Open now · till ',s:'Closing soon · till ',c:'Closed · opens ',t:'today ',m:'tomorrow '},
cs:{o:'Otevřeno · do ',s:'Brzy zavíráme · do ',c:'Zavřeno · otevíráme ',t:'dnes v ',m:'zítra v '},
de:{o:'Jetzt geöffnet · bis ',s:'Schließt bald · bis ',c:'Geschlossen · öffnet ',t:'heute ',m:'morgen '},
uk:{o:'Відчинено · до ',s:'Скоро зачиняємось · до ',c:'Зачинено · відчиняємось ',t:'сьогодні о ',m:'завтра о '}}[L]||null;
if(!T)T={o:'Open now · till ',s:'Closing soon · till ',c:'Closed · opens ',t:'today ',m:'tomorrow '};
function hh(h){h=h%24;return(h<10?'0':'')+h+':00';}
function shift(y,m,d,off){ /* shift [open,close] for Prague date (y,m,d)+off days; close>24 = after midnight */
 var u=new Date(Date.UTC(y,m-1,d+off));
 var iso=u.toISOString().slice(0,10);
 return SP[iso]||HB[u.getUTCDay()];
}
function upd(){
 var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Prague',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
 var g={};p.forEach(function(x){g[x.type]=x.value;});
 var y=+g.year,m=+g.month,d=+g.day,t=(+g.hour%24)+(+g.minute)/60;
 var yest=shift(y,m,d,-1),today=shift(y,m,d,0),tmrw=shift(y,m,d,1);
 var cls,txt,left=null;
 if(t<yest[1]-24){left=(yest[1]-24)-t;txt=hh(yest[1]);}      /* after midnight, yesterday's shift */
 else if(t>=today[0]&&t<today[1]){left=today[1]-t;txt=hh(today[1]);}
 if(left!==null){cls=left<=1?'soon':'open';txt=(left<=1?T.s:T.o)+txt;}
 else{cls='closed';txt=T.c+(t<today[0]?T.t+hh(today[0]):T.m+hh(tmrw[0]));}
 el.className='sc-status on '+cls;el.innerHTML='<i></i>';el.appendChild(document.createTextNode(txt));
}
upd();setInterval(upd,60000);
}catch(e){}})();

(function(){var u=document.querySelector(".upcoming"),e=document.querySelector(".evt-empty");if(!u||!e)return;var any=[].some.call(u.querySelectorAll(".evt-banner,.uc"),function(x){return x.offsetParent!==null;});if(!any)e.hidden=false;})();

(function(){function o(){if(location.hash==="#menu-photos"){var d=document.getElementById("menu-photos");if(d){d.open=true;d.scrollIntoView({block:"start"});}}}o();window.addEventListener("hashchange",o);})();

/* logo -> home page top; if already on home, smooth-scroll to top and clear the hash */
(function(){var a=document.querySelector(".brand-home");if(!a)return;a.addEventListener("click",function(e){var t=new URL(a.href,location.href);if(t.pathname===location.pathname){e.preventDefault();try{history.replaceState(null,"",location.pathname+location.search)}catch(_){}window.scrollTo({top:0,behavior:"smooth"});}});})();

/* v2: compact signature list, gallery arrows, scroll reveal */
(function(){
  var g=document.getElementById('gal');
  if(g){document.querySelectorAll('.gal-nav button').forEach(function(btn){btn.addEventListener('click',function(){
    var w=g.querySelector('.gal-i');g.scrollBy({left:(w?w.offsetWidth+12:300)*(+btn.dataset.d),behavior:'smooth'});});});}
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.documentElement.classList.add('js-reveal');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  }
})();

/* v3: menu tiles + search + collapsible spirit groups */
(function(){
  var tiles=document.getElementById('mTiles'), q=document.getElementById('mSearch'), empty=document.getElementById('mEmpty');
  if(!tiles) return;
  var cats=[].slice.call(document.querySelectorAll('#menu .menu-cat'));
  var btns=[].slice.call(tiles.querySelectorAll('.m-tile'));
  function ids(b){return b.getAttribute('data-cats').split(',');}
  btns.forEach(function(b){var n=0;ids(b).forEach(function(id){var c=document.getElementById(id);if(c)n+=c.querySelectorAll('.mi').length;});b.querySelector('.m-cnt').textContent=n||'';});
  /* spirits groups: collapsed by default */
  var sp=document.getElementById('cat-spirits');
  function spiritGroups(){
    if(!sp) return;
    var g=null;
    [].forEach.call(sp.querySelectorAll('.cat-items > *'),function(el){
      if(el.classList.contains('mi-group')){g=el;}
      else if(g&&el.classList.contains('mi')){el.hidden=!g.classList.contains('g-open');}
    });
  }
  if(sp){
    [].forEach.call(sp.querySelectorAll('.mi-group'),function(h){
      h.setAttribute('role','button');h.setAttribute('tabindex','0');
      function t(){h.classList.toggle('g-open');spiritGroups();}
      h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t();}});
    });
    spiritGroups();
  }
  var cur=0;
  function setActive(i){
    cur=i;
    btns.forEach(function(x,j){var on=j===i;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');});
    [].forEach.call(document.querySelectorAll('#mBar .m-mini'),function(m,j){m.classList.toggle('on',j===i);});
  }
  /* all sections are always on the page; a tile just opens its sections and jumps there */
  function show(b){
    var list=ids(b);
    cats.forEach(function(c){c.hidden=false;c.open=list.indexOf(c.id)>-1;});
    setActive(btns.indexOf(b));
  }
  var bar=document.getElementById('mBar'), minis=bar?[].slice.call(bar.querySelectorAll('.m-mini')):[];
  if(bar){ document.body.appendChild(bar);
    var hdr=document.querySelector('header');
    var fit=function(){ if(hdr) bar.style.top=Math.round(hdr.getBoundingClientRect().height)+'px'; };
    fit(); window.addEventListener('resize',fit); }
  var jumping=false;
  function pick(i){
    var b=btns[i]; if(q&&q.value){q.value='';reset();}
    show(b);
    var first=document.getElementById(ids(b)[0]);
    if(first){ jumping=true; first.scrollIntoView({block:'start'}); setTimeout(function(){jumping=false;},400); }
  }
  btns.forEach(function(b,i){b.addEventListener('click',function(){pick(i);});});
  /* scroll-spy: highlight the tile of the section being read */
  if('IntersectionObserver' in window){
    var spy=new IntersectionObserver(function(es){
      if(jumping) return;
      es.forEach(function(e){ if(!e.isIntersecting) return;
        btns.forEach(function(b,i){ if(ids(b).indexOf(e.target.id)>-1) setActive(i); }); });
    },{rootMargin:'-150px 0px -60% 0px'});
    cats.forEach(function(c){spy.observe(c);});
  }
  minis.forEach(function(m,i){m.addEventListener('click',function(){pick(i);});});
  if(bar&&'IntersectionObserver' in window){
    var tilesVis=true, menuVis=false, menu=document.getElementById('menu');
    function upd(){var on=!tilesVis&&menuVis;bar.classList.toggle('show',on);bar.setAttribute('aria-hidden',on?'false':'true');}
    new IntersectionObserver(function(es){tilesVis=es[0].isIntersecting;upd();},{rootMargin:'-64px 0px 0px 0px'}).observe(tiles);
    new IntersectionObserver(function(es){menuVis=es[0].isIntersecting;upd();},{rootMargin:'-140px 0px -40% 0px'}).observe(menu);
  }
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');}
  function reset(){
    [].forEach.call(document.querySelectorAll('#menu .mi, #menu .mi-group'),function(e){e.hidden=false;});
    spiritGroups(); if(empty) empty.hidden=true;
  }
  if(q){
    q.addEventListener('input',function(){
      var v=norm(q.value.trim());
      if(v.length<2){reset();cats.forEach(function(c){c.hidden=false;c.open=ids(btns[cur]).indexOf(c.id)>-1;});setActive(cur);return;}
      var any=false;
      cats.forEach(function(c){
        var hit=0, items=c.querySelectorAll('.cat-items > *'), grp=null, grpHit=false;
        [].forEach.call(items,function(el){
          if(el.classList.contains('mi-group')){ if(grp) grp.hidden=!grpHit; grp=el; grpHit=false; return; }
          if(!el.classList.contains('mi')) return;
          var m=norm(el.textContent).indexOf(v)>-1; el.hidden=!m; if(m){hit++;grpHit=true;}
        });
        if(grp) grp.hidden=!grpHit;
        c.hidden=!hit; c.open=!!hit; if(hit) any=true;
      });
      btns.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});
      if(empty) empty.hidden=any;
    });
  }
  cats.forEach(function(c){c.hidden=false;c.open=(c.id==='cat-signature');});
  setActive(0);
})();

/* holiday hours block: visible only 12-31 Dec 2026 (Europe/Prague) */
(function(){try{
var el=document.querySelector('.holiday-hours');if(!el)return;
var q=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Prague',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
if(q>='2026-12-12'&&q<='2026-12-31')el.classList.add('on');
}catch(e){}})();
