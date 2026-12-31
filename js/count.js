/* Visitor statistics: woodarc.goatcounter.com. No cookies and nothing stored in the visitor's browser.
   Sends only: page, page title, which site the visitor came from (no search text or parameters) and utm_ campaign tags.
   Never sends what customers type. To leave out your own visits, open woodarc.no/#ikke-tell once in each browser (#tell counts again). */
(function(){
  var TO='https://woodarc.goatcounter.com/count';
  function own(){
    var h=location.hash, v=null;
    try{
      if(h==='#ikke-tell'){localStorage.setItem('woodarc-ikke-tell','1');alert('Besøk fra denne nettleseren telles ikke.')}
      if(h==='#tell'){localStorage.removeItem('woodarc-ikke-tell');alert('Besøk fra denne nettleseren telles igjen.')}
      v=localStorage.getItem('woodarc-ikke-tell');
    }catch(e){}
    return v==='1';
  }
  var off=!/^(www\.)?woodarc\.no$/.test(location.hostname)||navigator.webdriver||window!==window.top||own();
  function from(){
    try{var u=new URL(document.referrer);return /(^|\.)woodarc\.no$/.test(u.hostname)?'':u.origin+u.pathname}catch(e){return''}
  }
  function tags(){
    var q=new URLSearchParams(location.search), o=new URLSearchParams();
    ['utm_source','utm_medium','utm_campaign'].forEach(function(k){if(q.get(k))o.set(k,q.get(k))});
    return o.toString();
  }
  function send(d){
    if(off)return;
    try{
      d.rnd=Math.random().toString(36).slice(2,7);
      var u=TO+'?'+new URLSearchParams(d);
      if(!navigator.sendBeacon||!navigator.sendBeacon(u))new Image().src=u;
    }catch(e){}
  }
  /* A step in an order, e.g. "til-betaling-skilt". Must never stop the order itself. */
  window.waCount=function(name,title){send({p:name,t:title,e:'true'})};
  var d={p:location.pathname.replace(/index\.html$/,''),t:document.title}, r=from(), t=tags();
  if(r)d.r=r; if(t)d.q='?'+t;
  send(d);
})();
