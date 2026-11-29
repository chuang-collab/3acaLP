document.documentElement.classList.add('js');

(function(){
  var btn=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
  function close(){btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','メニューを開く');nav.classList.remove('is-open');}
  btn.addEventListener('click',function(){
    if(btn.getAttribute('aria-expanded')==='true'){close();return;}
    btn.setAttribute('aria-expanded','true');btn.setAttribute('aria-label','メニューを閉じる');nav.classList.add('is-open');
  });
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();

(function(){
  var top=document.querySelector('.side__top'),dog=document.querySelector('.side__dog');
  if(!top||!dog)return;
  top.addEventListener('click',function(){dog.classList.remove('is-wiggle');void dog.offsetWidth;dog.classList.add('is-wiggle');});
  dog.addEventListener('animationend',function(){dog.classList.remove('is-wiggle')});
})();

(function(){
  var wrap=document.querySelector('.rec-buy'),end=document.querySelector('.buy__dog');
  if(!wrap||!end)return;
  function update(){
    var pc=window.innerWidth>=1024,stick=window.innerHeight-(pc?94:76),h=pc?64:60;
    var fixed=wrap.getBoundingClientRect().top+6<stick;
    wrap.style.setProperty('--stick',stick+'px');
    wrap.classList.toggle('is-fixed',fixed);
    wrap.classList.toggle('is-gone',fixed&&end.getBoundingClientRect().top<stick+h);
  }
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  update();
})();

document.querySelectorAll('.guide a').forEach(function(a){
  a.addEventListener('click',function(){
    document.querySelectorAll('.guide li').forEach(function(li){li.classList.remove('is-current')});
    a.parentElement.classList.add('is-current');
  });
});

(function(){
  var els=document.querySelectorAll('.fade,.stagger,.say,.bubbles,.happy__icons');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('is-in')});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      var r=en.boundingClientRect;
      if(en.isIntersecting||r.bottom<0){
        if(r.top<0)en.target.classList.add('no-anim');
        en.target.classList.add('is-in');io.unobserve(en.target);
      }
    });
  },{rootMargin:'0px 0px -10% 0px'});
  els.forEach(function(e){io.observe(e)});
})();

(function(){
  var boxes=document.querySelectorAll('#checkList input'),out=document.getElementById('checkCount');
  function update(){
    var n=0;boxes.forEach(function(b){if(b.checked)n++});
    out.innerHTML=n?'<b>'+n+'</b>個 当てはまりました':'ひとつでも当てはまったら…';
  }
  boxes.forEach(function(b){b.addEventListener('change',update)});
})();

(function(){
  var btn=document.getElementById('renewalBtn'),box=document.getElementById('renewalPoints'),
      label=btn.querySelector('.more-btn__label'),icon=btn.querySelector('.more-btn__icon');
  btn.addEventListener('click',function(){
    var open=box.classList.toggle('is-open');
    btn.setAttribute('aria-expanded',String(open));
    label.textContent=open?'閉じる':'うれしい2つの改良を見る';
    icon.textContent=open?'ー':'＋';
    if(!open)document.getElementById('renewal').scrollIntoView({behavior:'smooth'});
  });
})();

document.querySelectorAll('.faq__q,.info__q').forEach(function(q){
  q.addEventListener('click',function(){
    var item=q.parentElement,open=item.classList.toggle('is-open');
    q.setAttribute('aria-expanded',String(open));
  });
});
document.querySelectorAll('[data-open-info]').forEach(function(a){
  a.addEventListener('click',function(){
    var item=document.getElementById('infoDose');
    item.classList.add('is-open');item.querySelector('.info__q').setAttribute('aria-expanded','true');
  });
});

(function(){
  var btn=document.getElementById('pagetop'),fv=document.getElementById('fv');
  var foot=document.querySelector('.footer');
  function update(){
    btn.classList.toggle('is-show',fv.getBoundingClientRect().bottom<0);
    btn.style.bottom=Math.max(16,window.innerHeight-foot.getBoundingClientRect().top+16)+'px';
  }
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
})();

(function(){
  var box=document.getElementById('cmPlayer'),btn=box.querySelector('button');
  btn.addEventListener('click',function(){
    var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/w9BnTgygz6Q?autoplay=1&rel=0&playsinline=1';
    f.title='3AマグネシアS テレビCM';
    f.referrerPolicy='strict-origin-when-cross-origin';
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen=true;
    box.replaceChildren(f);
  });
})();
