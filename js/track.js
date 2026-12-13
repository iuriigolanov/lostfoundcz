/* Lost & Found — GA4 click & interaction tracking (all pages).
   Param names deliberately avoid GA4-reserved "source"/"medium"/"campaign",
   which would overwrite the session traffic source.
   Every event carries language + page_type so reports can split bookings
   and menu use by language version without parsing URLs. */
(function(){
  var path = location.pathname;
  var language = (document.documentElement.lang || 'en').toLowerCase();
  var page_type =
    /catering-calculator/.test(path) ? 'calculator' :
    /\/menu\//.test(path) ? 'menu' :
    /\/hookah\//.test(path) ? 'hookah' :
    /\/cocktails\//.test(path) ? 'cocktails' :
    /\/halloween\//.test(path) ? 'halloween' :
    /privacy/.test(path) ? 'privacy' :
    /^\/(cs|de|ua)?\/?$/.test(path) ? 'home' : 'other';
  function t(n,p){
    try{
      if(typeof gtag!=='function')return;
      var params={language:language,page_type:page_type};
      if(p)for(var k in p)params[k]=p[k];
      gtag('event',n,params);
    }catch(e){}
  }
  window.lfTrack = t;

  var rules=[
    [/^tel:/i,'click_call'],
    [/(wa\.me|api\.whatsapp\.com|whatsapp:)/i,'click_whatsapp'],
    [/^mailto:/i,'click_email'],
    [/resmio\.com/i,'reserve_click'],
    [/(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.|mapy\.(cz|com))/i,'click_directions'],
    [/instagram\.com/i,'click_instagram'],
    [/(facebook\.com|fb\.com)/i,'click_facebook'],
    [/tiktok\.com/i,'click_tiktok'],
    [/(^|\.)t\.me\//i,'click_telegram']
  ];
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
    if(!a)return;
    var h=a.getAttribute('href')||'';
    // Language switcher links (nav) and the language suggestion banner.
    if(a.closest && (a.closest('.lang-switch') || a.closest('#lf-lang-bar'))){
      t('language_switch',{from_language:language,
        to_language:(a.getAttribute('hreflang')||h).toString().slice(0,20),
        transport_type:'beacon'});
      return;
    }
    for(var i=0;i<rules.length;i++){
      if(rules[i][0].test(h)){
        t(rules[i][1],{cta_location:(a.className||a.id||'link').toString().trim().slice(0,90),link_url:h.slice(0,200)});
        return;
      }
    }
  },true);
  var langSelect=document.querySelector('select.lang-select');
  if(langSelect)langSelect.addEventListener('change',function(){
    t('language_switch',{from_language:language,to_language:langSelect.value,transport_type:'beacon'});
  });

  // Menu search: debounced, query text is NOT sent — only its length and
  // how many items stayed visible.
  var search=document.getElementById('menuSearch');
  if(search){
    var timer=null;
    search.addEventListener('input',function(){
      clearTimeout(timer);
      timer=setTimeout(function(){
        var q=search.value.trim();
        if(q.length<2)return;
        var visible=0;
        document.querySelectorAll('ul.items > li').forEach(function(li){
          if(li.style.display!=='none')visible++;
        });
        t('menu_search',{query_length:q.length,results_count:visible});
      },800);
    });
  }

  // Catering calculator funnel: first interaction = start; a priced
  // estimate (package chosen) = estimate, debounced. No personal data —
  // only guest count, package id and the displayed total.
  var guests=document.getElementById('guest-count');
  if(guests){
    var started=false, estTimer=null;
    function calcParams(){
      var pkg=document.querySelector('input[name="package"]:checked');
      var sticky=document.querySelector('[data-field="sticky-total"]');
      var total=sticky?parseInt(sticky.textContent.replace(/[^0-9]/g,''),10):NaN;
      return {guests:Number(guests.value)||0,
              package:pkg?pkg.value:'none',
              estimate_total:isNaN(total)?0:total};
    }
    function onCalcInput(){
      if(!started){started=true;t('calculator_start',calcParams());}
      clearTimeout(estTimer);
      estTimer=setTimeout(function(){
        var p=calcParams();
        if(p.package!=='none' && p.estimate_total>0)t('calculator_estimate',p);
      },1200);
    }
    guests.addEventListener('input',onCalcInput);
    ['packages-list','food-list','addons-list'].forEach(function(id){
      var el=document.getElementById(id);
      if(el)el.addEventListener('change',onCalcInput);
    });
  }
})();


/* Christmas snow — homepages only (body.xmas), DESKTOP ONLY: mobile (<=860px
   or coarse pointer on a small screen) gets no canvas at all (perf/readability).
   Cheap desktop version: 35 flakes, no shadowBlur, DPR capped at 1.
   Respects reduced motion, pauses when tab hidden, off after 2027-01-01 (xm-over) */
(function(){
  if(!document.body||!document.body.classList.contains('xmas'))return;
  if(document.documentElement.classList.contains('xm-over'))return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(window.innerWidth<=860)return;
  if(window.matchMedia&&(window.matchMedia('(max-width:860px)').matches||
     (window.matchMedia('(pointer:coarse)').matches&&window.innerWidth<=1024)))return;
  var c=document.createElement('canvas');c.id='xmas-snow';c.setAttribute('aria-hidden','true');
  document.body.appendChild(c);
  var x=c.getContext('2d'),W=0,H=0,flakes=[],N=35,running=true,raf=0,last=0;
  function size(){var d=Math.min(1,window.devicePixelRatio||1);W=window.innerWidth;H=window.innerHeight;c.width=W*d;c.height=H*d;c.style.width=W+'px';c.style.height=H+'px';}
  size();
  var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(size,150);});
  function spawn(top){
    var r=3+Math.random()*5; /* radius 3-8px => flake 6-16px across */
    return {x:Math.random()*W,y:top?-20:Math.random()*H,r:r,
      o:.45+Math.random()*.5,               /* opacity */
      vy:.35+r*.09+Math.random()*.35,       /* fall speed, bigger = faster */
      ph:Math.random()*6.283,               /* sway phase */
      sw:.4+Math.random()*.9,               /* sway amplitude */
      rot:Math.random()*6.283,              /* rotation */
      vr:(Math.random()-.5)*.012};          /* rotation speed */
  }
  for(var i=0;i<N;i++)flakes.push(spawn(false));
  /* one 6-arm crystalline flake: main arms, side branches, centre dot */
  function flake(f){
    x.save();x.translate(f.x,f.y);x.rotate(f.rot);
    x.strokeStyle='rgba(255,255,255,'+f.o+')';
    x.lineWidth=Math.max(.7,f.r*.16);x.lineCap='round';
    x.beginPath();
    for(var a=0;a<6;a++){
      var ang=a*Math.PI/3,dx=Math.cos(ang),dy=Math.sin(ang);
      x.moveTo(0,0);x.lineTo(dx*f.r,dy*f.r);
      /* two pairs of side branches along each arm */
      for(var b=0;b<2;b++){
        var d=f.r*(.45+b*.3),bl=f.r*(.42-b*.14),bx=dx*d,by=dy*d;
        for(var sgn=-1;sgn<=1;sgn+=2){
          var ba=ang+sgn*.7;
          x.moveTo(bx,by);x.lineTo(bx+Math.cos(ba)*bl,by+Math.sin(ba)*bl);
        }
      }
    }
    x.stroke();
    x.fillStyle='rgba(255,255,255,'+f.o+')';
    x.beginPath();x.arc(0,0,Math.max(.8,f.r*.14),0,6.283);x.fill();
    x.restore();
  }
  function draw(ts){
    if(!running)return;
    var dt=Math.min(50,ts-(last||ts));last=ts;
    x.clearRect(0,0,W,H);
    for(var i=0;i<flakes.length;i++){var f=flakes[i];
      f.ph+=.008*dt/16.7;
      f.y+=f.vy*dt/16.7;
      f.x+=Math.sin(f.ph)*f.sw*.35*dt/16.7;
      f.rot+=f.vr*dt/16.7;
      if(f.y>H+20){flakes[i]=spawn(true);continue;}
      if(f.x>W+20)f.x=-20; else if(f.x<-20)f.x=W+20;
      flake(f);
    }
    raf=requestAnimationFrame(draw);
  }
  document.addEventListener('visibilitychange',function(){
    running=!document.hidden;last=0;
    if(running)raf=requestAnimationFrame(draw);else cancelAnimationFrame(raf);
  });
  raf=requestAnimationFrame(draw);
})();
