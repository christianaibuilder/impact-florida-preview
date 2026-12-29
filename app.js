(function(){
  var d=document,root=d.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');
  var bar=d.querySelector('.bar'),hero=d.querySelector('.hero'),panes=[].slice.call(d.querySelectorAll('.pane')),sheets=d.querySelector('.sheets'),call=d.querySelector('.call'),quote=d.querySelector('.quote');
  var clamp=function(n){return Math.max(0,Math.min(1,n))},ease=function(t){return t*t*(3-2*t)};
  var lenis=null;
  if(!calm&&window.Lenis){lenis=new Lenis({lerp:.11,anchors:{offset:-80}});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}
  function paint(){
    var y=scrollY,vh=innerHeight;
    if(hero){
      var run=hero.offsetHeight-vh,p=calm?0:ease(clamp(y/(run*.92||1)));
      // each panel slides left behind the one before it, the way a pocket door does
      panes.forEach(function(el,i){el.style.setProperty('--x',(-p*(i+1)*104).toFixed(2))});
      bar.classList.toggle('solid',y>run+40);
      if(call)call.classList.toggle('on',y>vh*.8&&!(quote&&quote.getBoundingClientRect().top<vh*.7));
    }
    if(sheets&&!calm){var r=sheets.getBoundingClientRect();sheets.style.setProperty('--o',ease(clamp((vh*.86-r.top)/(vh*.62))).toFixed(3))}
  }
  addEventListener('scroll',paint,{passive:true});addEventListener('resize',paint);paint();

  if('IntersectionObserver' in window&&!calm){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    d.querySelectorAll('.up').forEach(function(e){io.observe(e)});
  }else d.querySelectorAll('.up').forEach(function(e){e.classList.add('in')});

  var b=d.querySelector('.burger'),sh=d.querySelector('.sheet');
  function menu(on){root.classList.toggle('menu-on',on);b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Close menu':'Open menu');if(lenis)on?lenis.stop():lenis.start()}
  if(b){b.addEventListener('click',function(){menu(!root.classList.contains('menu-on'))});
    sh.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
    addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('menu-on')){menu(false);b.focus()}});
    matchMedia('(min-width:1081px)').addEventListener('change',function(m){if(m.matches)menu(false)})}

  d.querySelectorAll('.num').forEach(function(n){var o=n.querySelector('output');n.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;o.value=Math.max(0,Math.min(99,(+o.value||0)+(+t.dataset.by)))})});
  var f=d.querySelector('form');
  if(f)f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.said').textContent='This is a draft of the site, so nothing was sent. Please call (941) 357-1977.'});
})();
