/* The footer of every page. Change it here, and it changes everywhere. */
(function(){
  var me=document.currentScript, base=me.src.replace(/js\/footer\.js.*$/,'');
  if(!/(^|\.)woodarc\.no$|^localhost$/.test(location.hostname))var links='https://woodarc.no/';
  function t(nb,en){return'<span lang="nb">'+nb+'</span><span lang="en">'+en+'</span>'}
  var pay=[['visa','Visa'],['mastercard','Mastercard'],['applepay','Apple Pay'],['googlepay','Google Pay'],['vipps','Vipps']];
  var l=links||base, f=document.querySelector('footer');
  f.innerHTML='<div class="wrap"><img src="'+base+'img/logo.svg" alt="WoodArc"><div class="foot-info">'+
    '<span>\u00a9 2026 WoodArc Dashtpour \u00b7 '+t('Org.nr.','Org. no.')+' 938 798 745 \u00b7 Bergen \u00b7 <a href="mailto:post@woodarc.no">post@woodarc.no</a></span>'+
    '<span class="pay" role="group" aria-label="Betaling / Payment">'+pay.map(function(p){return'<img src="'+base+'img/pay/'+p[0]+'.svg?v=2" alt="'+p[1]+'" width="44" height="27">'}).join('')+'</span>'+
    '<span class="foot-links"><a href="'+l+'salgsbetingelser/">'+t('Salgsbetingelser','Terms of sale')+'</a> \u00b7 <a href="'+l+'angreskjema/">'+t('Angreskjema','Withdrawal form')+'</a> \u00b7 <a href="'+l+'personvern/">'+t('Personvern','Privacy')+'</a></span></div></div>';
})();
