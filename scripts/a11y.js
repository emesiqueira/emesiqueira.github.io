/* painel de acessibilidade: tema, tamanho do texto, contraste e animação, salvo para todas as páginas */
(function(){
  /* monta o botão e o painel quando a página só tem o ponto de montagem */
  /* páginas sem o painel (cases, currículo): só seguem o que foi escolhido na página inicial */
  function swapImgs(){var p0;try{p0=JSON.parse(localStorage.getItem('em-a11y')||'{}')}catch(_){p0={}}var th=p0.theme==='light'?'light':'dark';
    document.querySelectorAll('img[data-light-srcset],source[data-light-srcset]').forEach(function(im){if(!im.dataset.darkSrcset)im.dataset.darkSrcset=im.getAttribute('srcset');var v=th==='light'?im.dataset.lightSrcset:im.dataset.darkSrcset;if(im.getAttribute('srcset')!==v)im.setAttribute('srcset',v)});}
  if(!document.getElementById('a11yBtn')){var slot=document.querySelector('[data-a11y-mount]');if(!slot){swapImgs();window.addEventListener('pageshow',swapImgs);return;}
    var w=document.createElement('div');w.className='a11y';w.id='a11y';w.innerHTML='<button type="button" class="a11y-btn px-notch" id="a11yBtn" aria-haspopup="dialog" aria-expanded="false" aria-controls="a11yPop" title="Acessibilidade" aria-label="Opções de acessibilidade">Aa</button><div class="a11y-pop" id="a11yPop" role="dialog" aria-label="Acessibilidade"><div class="a11y-row"><span class="a11y-lbl" data-a="theme">Tema</span><div class="a11y-seg" role="group"><button type="button" data-theme-set="dark" data-a="dark">Escuro</button><button type="button" data-theme-set="light" data-a="light">Claro</button></div></div><div class="a11y-row"><span class="a11y-lbl" data-a="text">Tamanho do texto</span><div class="a11y-seg three" role="group"><button type="button" id="fsDown" aria-label="Diminuir texto">A−</button><button type="button" class="a11y-val" id="fsVal" title="Voltar ao padrão">100%</button><button type="button" id="fsUp" aria-label="Aumentar texto">A+</button></div></div><button type="button" class="a11y-sw" role="switch" aria-checked="false" id="swContrast"><span data-a="contrast">Alto contraste</span><i aria-hidden="true"></i></button><button type="button" class="a11y-sw" role="switch" aria-checked="false" id="swMotion"><span data-a="motion">Menos animação</span><i aria-hidden="true"></i></button><button type="button" class="a11y-reset" id="a11yReset" data-a="reset">Restaurar padrão</button></div>';slot.appendChild(w);}
  var d=document.documentElement,btn=document.getElementById('a11yBtn'),pop=document.getElementById('a11yPop');
  if(!btn)return;
  var FS=['-1','0','1','2'],PCT={'-1':'92%','0':'100%','1':'112%','2':'125%'};
  var T={pt:{theme:'Tema',dark:'Escuro',light:'Claro',text:'Tamanho do texto',contrast:'Alto contraste',motion:'Menos animação',reset:'Restaurar padrão',title:'Acessibilidade'},
         en:{theme:'Theme',dark:'Dark',light:'Light',text:'Text size',contrast:'High contrast',motion:'Reduce motion',reset:'Reset to default',title:'Accessibility'},
         es:{theme:'Tema',dark:'Oscuro',light:'Claro',text:'Tamaño del texto',contrast:'Alto contraste',motion:'Menos animación',reset:'Restablecer',title:'Accesibilidad'}};
  function get(){try{return JSON.parse(localStorage.getItem('em-a11y')||'{}')}catch(_){return{}}}
  function save(p){try{localStorage.setItem('em-a11y',JSON.stringify(p))}catch(_){}}
  var p=get();
  function apply(){
    if(p.theme==='light')d.dataset.theme='light';else delete d.dataset.theme;
    if(p.fs&&p.fs!=='0')d.dataset.fs=p.fs;else delete d.dataset.fs;
    if(p.contrast)d.dataset.contrast='high';else delete d.dataset.contrast;
    if(p.motion)d.dataset.motion='reduce';else delete d.dataset.motion;
    var th=p.theme==='light'?'light':'dark';
    pop.querySelectorAll('[data-theme-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.themeSet===th)});
    var fs=p.fs||'0',i=FS.indexOf(fs);
    document.getElementById('fsVal').textContent=PCT[fs];
    document.getElementById('fsDown').disabled=i<=0;document.getElementById('fsUp').disabled=i>=FS.length-1;
    document.getElementById('swContrast').setAttribute('aria-checked',!!p.contrast);
    document.getElementById('swMotion').setAttribute('aria-checked',!!p.motion);
    document.querySelectorAll('img[data-light-srcset],source[data-light-srcset]').forEach(function(im){if(!im.dataset.darkSrcset)im.dataset.darkSrcset=im.getAttribute('srcset');var v=th==='light'?im.dataset.lightSrcset:im.dataset.darkSrcset;if(im.getAttribute('srcset')!==v)im.setAttribute('srcset',v)});
    var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=th==='light'?'#FFFFFF':'#141318';
    save(p);
  }
  function lang(){var l=(d.lang||'pt').slice(0,2);var t=T[l]||T.pt;
    pop.querySelectorAll('[data-a]').forEach(function(e){if(t[e.dataset.a])e.textContent=t[e.dataset.a]});
    btn.title=t.title;btn.setAttribute('aria-label',t.title);pop.setAttribute('aria-label',t.title);}
  function open(o){pop.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);
    if(o){var f=pop.querySelector('[aria-pressed="true"]');f&&f.focus({preventScroll:true});}}
  btn.addEventListener('click',function(e){e.stopPropagation();open(!pop.classList.contains('open'))});
  document.addEventListener('click',function(e){if(!e.target.closest('#a11y'))open(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.classList.contains('open')){open(false);btn.focus()}});
  pop.querySelectorAll('[data-theme-set]').forEach(function(b){b.addEventListener('click',function(){
    var nt=b.dataset.themeSet==='light'?'light':'';if((p.theme||'')===nt)return;
    if(p.motion){p.theme=nt;apply();return;}                     /* "Menos animação" no site: troca direta */
    var osReduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    var r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,
        R=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)));
    var from='circle(0px at '+x+'px '+y+'px)',to='circle('+R+'px at '+x+'px '+y+'px)';
    /* 1) navegadores com View Transitions: a página nova se revela em círculo a partir do botão */
    if(document.startViewTransition&&!osReduce){
      d.classList.add('theme-vt');
      var t=document.startViewTransition(function(){p.theme=nt;apply();});
      t.ready.then(function(){d.animate({clipPath:[from,to]},{duration:650,easing:'cubic-bezier(.25,.8,.25,1)',pseudoElement:'::view-transition-new(root)'});});
      t.finished.then(function(){d.classList.remove('theme-vt')},function(){d.classList.remove('theme-vt')});
      return;
    }
    /* 2) demais navegadores: um círculo da cor nova cresce a partir do botão e depois some */
    var ov=document.createElement('div');ov.setAttribute('aria-hidden','true');
    ov.style.cssText='position:fixed;inset:0;z-index:2147483000;pointer-events:none;background:'+(nt==='light'?'#FFFFFF':'#141318');
    document.body.appendChild(ov);
    var grow=osReduce?ov.animate({opacity:[0,1]},{duration:160,fill:'forwards'})
                     :ov.animate({clipPath:[from,to]},{duration:520,easing:'cubic-bezier(.25,.8,.25,1)',fill:'forwards'});
    grow.onfinish=function(){p.theme=nt;apply();
      var out=ov.animate({opacity:[1,0]},{duration:osReduce?160:260,easing:'ease-out',fill:'forwards'});
      out.onfinish=function(){ov.remove()};};
  })});
  function step(n){var i=FS.indexOf(p.fs||'0')+n;if(i<0||i>=FS.length)return;p.fs=FS[i];apply()}
  document.getElementById('fsDown').addEventListener('click',function(){step(-1)});
  document.getElementById('fsUp').addEventListener('click',function(){step(1)});
  document.getElementById('fsVal').addEventListener('click',function(){p.fs='0';apply()});
  document.getElementById('swContrast').addEventListener('click',function(){p.contrast=!p.contrast;apply()});
  document.getElementById('swMotion').addEventListener('click',function(){p.motion=!p.motion;apply()});
  document.getElementById('a11yReset').addEventListener('click',function(){p={};apply()});
  new MutationObserver(lang).observe(d,{attributes:true,attributeFilter:['lang']});
  apply();lang();
})();