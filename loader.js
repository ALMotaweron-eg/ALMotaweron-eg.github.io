(function(){
var U='https://zlvgjtzfquvpjfrzmurd.supabase.co',K='sb_publishable_Gj2F1b_WoVCkqIcYVNlH4g_JofS8usQ';
var H={apikey:K,Authorization:'Bearer '+K};
function g(p){return fetch(U+'/rest/v1/'+p,{headers:H}).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]})}
g('site_content?select=key,value').then(function(rows){
 var c={};rows.forEach(function(r){c[r.key]=r.value});
 if(c.team){var WA='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.3-.5.1-1.1.1-1.8-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.600-.1l2 .9c.3.1.5.2.5.3.100.200.100.900-.100 1.700z"/></svg>',CALL='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .7-.2 1z"/></svg>';var h='';c.team.split(/\n+/).forEach(function(p){p=p.trim();if(!p)return;var n=p.replace(/\D/g,''),w=n.charAt(0)==='0'?'2'+n:n;h+='<div class="tm"><b dir="ltr">'+p+'</b><span class="tb"><a class="ic w" href="https://wa.me/'+w+'" target="_blank" rel="noopener" aria-label="WhatsApp">'+WA+'</a><a class="ic c" href="tel:'+n+'" aria-label="Call">'+CALL+'</a></span></div>'});document.querySelectorAll('.tl').forEach(function(e){e.innerHTML=h})}
 var w=(c.whatsapp||'').replace(/\D/g,'');
 if(w){if(w.charAt(0)==='0')w='2'+w;document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){a.href='https://wa.me/'+w})}
});
var slug=location.pathname.split('/').pop().replace('.html','');
var cats=['pumping-inverter','off-grid-inverter','pumps','cables','panels','batteries','combiner-boxes','mounting-structure','pipes'];
if(cats.indexOf(slug)<0)return;
g('products?select=*&visible=eq.true&category=eq.'+slug+'&order=sort.asc,created_at.asc').then(function(ps){
 if(!ps.length)return;
 var ar=(document.documentElement.lang||'ar')==='ar';
 var s=document.createElement('section');s.className='sec';
 s.innerHTML='<div class="wrap"><h2 style="margin:24px 0 14px">'+(ar?'الموديلات المتاحة':'Available models')+'</h2><div id="dbp" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px"></div></div>';
 var f=document.querySelector('footer');f.parentNode.insertBefore(s,f);
 var box=s.querySelector('#dbp');
 ps.forEach(function(p){
  var d=document.createElement('div');d.className='bcard';
  var h='';
  if(p.image_url){var i=document.createElement('img');i.src=p.image_url;i.alt='';i.style.cssText='width:100%;height:170px;object-fit:contain;background:#fff;border-radius:12px';d.appendChild(i)}
  var t=document.createElement('div');t.style.padding='10px 4px';
  var n=document.createElement('b');n.textContent=p.name;t.appendChild(n);
  if(p.brand){var b=document.createElement('div');b.textContent=p.brand;b.style.opacity='.7';t.appendChild(b)}
  if(p.details){var e=document.createElement('div');e.textContent=p.details;e.style.cssText='font-size:.9em;margin-top:4px';t.appendChild(e)}
  d.appendChild(t);box.appendChild(d);
 });
});
})();
