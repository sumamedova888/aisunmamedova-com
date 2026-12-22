/* Shared by the three app pages: menu, cookie choice and click tracking. Same names as on the homepage. */
(function(){
  var d=document,w=window;w.dataLayer=w.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  function get(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  d.getElementById('yr').textContent=new Date().getFullYear();
  var cookie=d.getElementById('cookie'),c=get('consent_analytics');
  if(c!=='yes'&&c!=='no')cookie.hidden=false;
  d.getElementById('cookie-yes').onclick=function(){set('consent_analytics','yes');cookie.hidden=true;gtag('consent','update',{analytics_storage:'granted'});dataLayer.push({event:'consent_granted'});};
  d.getElementById('cookie-no').onclick=function(){set('consent_analytics','no');cookie.hidden=true;gtag('consent','update',{analytics_storage:'denied'});};
  d.getElementById('cookie-settings').onclick=function(){cookie.hidden=false;};
  var nav=d.getElementById('nav'),mb=d.getElementById('menu-btn');
  mb.onclick=function(){mb.setAttribute('aria-expanded',nav.classList.toggle('open'));};
  d.addEventListener('click',function(e){
    var a=e.target.closest('a[data-cta]');if(!a)return;
    dataLayer.push({event:'cta_click',cta_id:a.dataset.cta,cta_text:(a.textContent||'').trim().slice(0,60),page_path:location.pathname});
    if(/calendly\.com/i.test(a.href))dataLayer.push({event:'calendly_click',cta_id:a.dataset.cta,page_path:location.pathname});
    if(/wa\.me/i.test(a.href))dataLayer.push({event:'whatsapp_click',cta_id:a.dataset.cta,page_path:location.pathname});
  });
  /* The apps call this. It records only that a tool was used, never the answers or messages. */
  var sent={};
  w.appEvent=function(name){if(sent[name])return;sent[name]=1;dataLayer.push({event:name,page_path:location.pathname});};
})();
