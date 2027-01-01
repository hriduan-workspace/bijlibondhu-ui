(function(){
var t=localStorage.getItem('bb-theme')||'dark';document.documentElement.dataset.theme=t;
var lang=localStorage.getItem('bb-lang')||'en';
function applyLang(){document.documentElement.lang=lang==='bn'?'bn':'en';
document.querySelectorAll('[data-bn]').forEach(function(e){if(!e.dataset.en)e.dataset.en=e.textContent;e.textContent=lang==='bn'?e.dataset.bn:e.dataset.en;});
var b=document.getElementById('langBtn');if(b)b.textContent=lang==='bn'?'English':'বাংলা';}
function cart(){try{return JSON.parse(localStorage.getItem('bb-cart')||'[]')}catch(e){return[]}}
function saveCart(c){localStorage.setItem('bb-cart',JSON.stringify(c));renderCart();}
function renderCart(){var c=cart();var cc=document.getElementById('cartCount');if(cc)cc.textContent=c.reduce(function(s,i){return s+i.qty},0);
var box=document.getElementById('cartItems');if(!box)return;
if(!c.length){box.textContent='Cart is empty.';document.getElementById('cartTotal').textContent='';return;}
box.innerHTML=c.map(function(i){return '<div class="citem"><span>'+i.label+' × '+i.qty+'</span><b>৳'+(i.price*i.qty).toLocaleString('en-IN')+'</b></div>'}).join('');
var total=c.reduce(function(s,i){return s+i.price*i.qty},0);
document.getElementById('cartTotal').textContent='Target total ৳'+total.toLocaleString('en-IN')+' — pre-order interest only, no payment taken.';}
document.addEventListener('DOMContentLoaded',function(){applyLang();renderCart();
var tb=document.getElementById('themeBtn');
function themeLabel(){if(tb)tb.innerHTML=(t==='dark'?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.5 4.5l1.5 1.5M18 18l1.5 1.5M19.5 4.5 18 6M6 18l-1.5 1.5"/></svg> Light':'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z"/></svg> Dark');}
themeLabel();
if(tb)tb.onclick=function(){t=t==='dark'?'light':'dark';document.documentElement.dataset.theme=t;localStorage.setItem('bb-theme',t);themeLabel();};
var lb=document.getElementById('langBtn');if(lb)lb.onclick=function(){lang=lang==='bn'?'en':'bn';localStorage.setItem('bb-lang',lang);applyLang();};
var bg=document.getElementById('burger');if(bg)bg.onclick=function(){var l=document.getElementById('links');l.classList.toggle('open');bg.setAttribute('aria-expanded',l.classList.contains('open'));};
var sb=document.getElementById('searchBtn'),sr=document.getElementById('searchRow'),si=document.getElementById('searchInput');
if(sb)sb.onclick=function(){sr.hidden=!sr.hidden;if(!sr.hidden)si.focus();};
if(si)si.oninput=function(){var q=si.value.trim().toLowerCase();var n=0;
document.querySelectorAll('.pcard').forEach(function(c){var hit=!q||c.dataset.name.indexOf(q)>-1;c.style.display=hit?'':'none';if(hit)n++;});
document.getElementById('searchMsg').textContent=q?(n+' product'+(n===1?'':'s')+' match'):'';
if(q&&!document.querySelector('.pcard'))document.getElementById('searchMsg').textContent='Open Products to search the full family.';};
document.querySelectorAll('[data-add]').forEach(function(b){b.onclick=function(){var c=cart();var slug=b.dataset.add;
var found=c.filter(function(i){return i.slug===slug})[0];
if(found)found.qty++;else c.push({slug:slug,label:b.dataset.label,price:+b.dataset.price,qty:1});
saveCart(c);b.textContent='Added ✓';setTimeout(function(){b.textContent='Add to cart'},1600);};});
var drawer=document.getElementById('cartDrawer');
var cb=document.getElementById('cartBtn');if(cb)cb.onclick=function(){drawer.hidden=false;renderCart();};
var cx=document.getElementById('cartClose');if(cx)cx.onclick=function(){drawer.hidden=true;};
if(drawer)drawer.addEventListener('click',function(e){if(e.target===drawer)drawer.hidden=true;});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer)drawer.hidden=true;});
var f=document.getElementById('interestForm');if(f)f.onsubmit=function(e){e.preventDefault();
var ref='BB-'+Date.now().toString(36).toUpperCase();
localStorage.setItem('bb-interest',JSON.stringify({ref:ref,data:Object.fromEntries(new FormData(f)),cart:cart()}));
document.getElementById('formMsg').textContent='Saved on this device. Reference '+ref+'. No payment was taken.';};
var f2=document.getElementById('interestForm2');if(f2)f2.onsubmit=function(e){e.preventDefault();
localStorage.setItem('bb-contact',JSON.stringify(Object.fromEntries(new FormData(f2))));
document.getElementById('formMsg2').textContent='Saved on this device. No payment was taken.';};
var cfg=(window.BB_SITE_CONFIG||{}).baseUrl||'';
var base=cfg?cfg.replace(/\/$/,''):location.origin;
var pageUrl=base+location.pathname;
var c=document.querySelector('link[rel=canonical]');if(c)c.href=pageUrl;
var og=document.querySelector('meta[property="og:url"]');if(og)og.content=pageUrl;
document.querySelectorAll('[data-share]').forEach(function(a){a.href='https://wa.me/?text='+encodeURIComponent(document.title+' '+pageUrl);});
var sd=document.getElementById('bb-structured');if(sd){try{var j=JSON.parse(sd.textContent);j.url=base+'/';sd.textContent=JSON.stringify(j);}catch(e){}}
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
});})();
