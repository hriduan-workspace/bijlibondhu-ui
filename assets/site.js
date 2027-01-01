
(function(){var t=localStorage.getItem('bb-theme')||'dark';document.documentElement.dataset.theme=t;
var lang=localStorage.getItem('bb-lang')||'en';
function applyLang(){document.documentElement.lang=lang==='bn'?'bn':'en';document.querySelectorAll('[data-bn]').forEach(function(e){if(!e.dataset.en)e.dataset.en=e.textContent;e.textContent=lang==='bn'?e.dataset.bn:e.dataset.en;});var b=document.getElementById('langBtn');if(b)b.textContent=lang==='bn'?'English':'বাংলা';}
document.addEventListener('DOMContentLoaded',function(){applyLang();
var tb=document.getElementById('themeBtn');if(tb){tb.textContent=t==='dark'?'☀ Light':'● Dark';tb.onclick=function(){t=t==='dark'?'light':'dark';document.documentElement.dataset.theme=t;localStorage.setItem('bb-theme',t);tb.textContent=t==='dark'?'☀ Light':'● Dark';};}
var lb=document.getElementById('langBtn');if(lb)lb.onclick=function(){lang=lang==='bn'?'en':'bn';localStorage.setItem('bb-lang',lang);applyLang();};
var bg=document.getElementById('burger');if(bg)bg.onclick=function(){var l=document.getElementById('links');l.classList.toggle('open');bg.setAttribute('aria-expanded',l.classList.contains('open'));};
var cart=JSON.parse(localStorage.getItem('bb-interest')||'[]');var cc=document.getElementById('cartCount');if(cc)cc.textContent=cart.length;
document.querySelectorAll('[data-interest]').forEach(function(b){b.onclick=function(){cart.push(b.dataset.interest);localStorage.setItem('bb-interest',JSON.stringify(cart));if(cc)cc.textContent=cart.length;b.textContent='Saved ✓';};});
var f=document.getElementById('interestForm');if(f)f.onsubmit=function(e){e.preventDefault();localStorage.setItem('bb-contact',JSON.stringify(Object.fromEntries(new FormData(f))));document.getElementById('formMsg').textContent='Saved on this device. No payment was taken.';};
var cfg=(window.BB_SITE_CONFIG||{}).baseUrl||'';var base=cfg?cfg.replace(/\/$/,''):location.origin;var pageUrl=base+location.pathname;
var c=document.querySelector('link[rel=canonical]');if(c)c.href=pageUrl;
var og=document.querySelector('meta[property="og:url"]');if(og)og.content=pageUrl;
document.querySelectorAll('[data-share]').forEach(function(a){a.href='https://wa.me/?text='+encodeURIComponent(document.title+' '+pageUrl);});
var sd=document.getElementById('bb-structured');if(sd){try{var j=JSON.parse(sd.textContent);j.url=base+'/';sd.textContent=JSON.stringify(j);}catch(e){}}
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();});})();
