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


/* Christmas snow — homepages only (body.xmas), respects reduced motion */
(function(){
  if(!document.body||!document.body.classList.contains('xmas'))return;
  if(document.documentElement.classList.contains('xm-over'))return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var c=document.createElement('canvas');c.id='xmas-snow';c.setAttribute('aria-hidden','true');
  document.body.appendChild(c);
  var x=c.getContext('2d'),W,H,flakes=[],N=Math.min(110,Math.max(70,Math.floor(window.innerWidth/11)||90));
  function size(){W=c.width=window.innerWidth;H=c.height=window.innerHeight;}
  size();window.addEventListener('resize',size);
  for(var i=0;i<N;i++)flakes.push({x:Math.random()*2000,y:Math.random()*1200,r:1.5+Math.random()*2.5,o:.5+Math.random()*.45,s:.4+Math.random()*.9,ph:Math.random()*6.28,sw:.3+Math.random()*.8});
  var t=0,running=true;
  document.addEventListener('visibilitychange',function(){running=!document.hidden;if(running)requestAnimationFrame(draw);});
  function draw(){
    if(!running)return;
    t+=.008;x.clearRect(0,0,W,H);x.shadowColor='rgba(255,255,255,.8)';x.shadowBlur=4;
    for(var i=0;i<flakes.length;i++){var f=flakes[i];
      f.y+=f.s;f.x+=Math.sin(t*2+f.ph)*f.sw*.3;
      if(f.y>H+4){f.y=-4;f.x=Math.random()*W;}
      if(f.x>W+4)f.x=-4; if(f.x<-4)f.x=W+4;
      x.fillStyle='rgba(255,255,255,'+f.o+')';x.beginPath();x.arc(f.x% (W+8),f.y,f.r,0,6.283);x.fill();}
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
