(function(){
var U='https://zlvgjtzfquvpjfrzmurd.supabase.co',K='sb_publishable_Gj2F1b_WoVCkqIcYVNlH4g_JofS8usQ';
var H={apikey:K,Authorization:'Bearer '+K};
function g(p){return fetch(U+'/rest/v1/'+p,{headers:H}).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]})}
g('site_content?select=key,value').then(function(rows){
 var c={};rows.forEach(function(r){c[r.key]=r.value});
 var w=(c.whatsapp||'').replace(/\D/g,'');
 if(w){if(w.charAt(0)==='0')w='2'+w;document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){a.href='https://wa.me/'+w})}
});
var slug=location.pathname.split('/').pop().replace('.html','');
var cats=['pumping-inverter','off-grid-inverter','pumps','cables','panels','batteries','combiner-boxes','mounting-structure'];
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
