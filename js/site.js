(function(){
  // always start a new page at the top (unless a #section link was used)
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  if(!location.hash) window.scrollTo(0,0);
  var root=document.documentElement, key='woodarc-lang';
  function lang(){return root.getAttribute('data-lang')==='en'?'en':'nb'}
  function applyLang(){
    var l=lang();
    document.querySelectorAll('[data-ph-nb]').forEach(function(el){el.placeholder=el.getAttribute('data-ph-'+l)});
    document.querySelectorAll('option[data-nb]').forEach(function(o){o.textContent=o.getAttribute('data-'+l)});
  }
  function set(l){root.setAttribute('data-lang',l);root.setAttribute('lang',l);try{localStorage.setItem(key,l)}catch(e){}applyLang()}
  document.querySelectorAll('[data-l]').forEach(function(b){b.addEventListener('click',function(){set(b.getAttribute('data-l'))})});
  document.querySelectorAll('.lang-btn').forEach(function(b){b.addEventListener('click',function(){set(lang()==='en'?'nb':'en')})});
  applyLang();

  var bar=document.getElementById('bar');
  function onScroll(){bar.classList.toggle('scrolled',window.scrollY>8)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // phone menu
  var mb=bar.querySelector('.menu-btn');
  function menu(open){bar.classList.toggle('open',open);if(mb)mb.setAttribute('aria-expanded',open?'true':'false')}
  if(mb){
    mb.addEventListener('click',function(e){e.stopPropagation();menu(!bar.classList.contains('open'))});
    bar.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
    document.addEventListener('click',function(e){if(!bar.contains(e.target))menu(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
  }

  // order form: builds an email the visitor sends from their own mail program
  var form=document.getElementById('orderform');
  if(!form) return;
  var lev=null;
  var pre=new URLSearchParams(location.search).get('hva');
  if(pre&&form.hva.querySelector('option[value="'+pre+'"]')) form.hva.value=pre;
  // chosen sign design from the signs page (?design=...&str=...&pris=...&bilde=...)
  var P=new URLSearchParams(location.search), dz=P.get('design');
  if(dz){
    dz=dz.slice(0,60); var st=(P.get('str')||'').slice(0,40), pr=(P.get('pris')||'').replace(/[^0-9]/g,'');
    var im=(P.get('bilde')||'').replace(/[^a-z0-9-]/g,''), mn=(P.get('min')||'').replace(/[^0-9]/g,'');
    var en=document.documentElement.getAttribute('data-lang')==='en';
    var kid=P.get('hva')==='barnetallerken';
    form.hva.value=kid?'barnetallerken':'skilt';
    if(kid&&form.treslag) form.treslag.value='bok';
    if(st&&!form.storrelse.value) form.storrelse.value=st;
    if(kid&&!form.ide.value) form.ide.value=(dz==='Barnetallerken')?(en?'I would like a kids\' plate. Animal: ___. The name is in the text field.':'Jeg vil gjerne ha en barnetallerken. Dyr: ___. Navnet står i tekstfeltet.'):(en?('I would like the '+dz+' kids\' plate. The name is in the text field.'):('Jeg vil gjerne ha barnetallerkenen «'+dz+'». Navnet står i tekstfeltet.'));
    if(!form.ide.value) form.ide.value=en?('I would like the '+dz+' sign'+(st?', standard size '+st:'')+(mn?', '+mn+' pieces (minimum)':'')+'.'):('Jeg vil gjerne ha skiltet «'+dz+'»'+(st?', standardstørrelse '+st:'')+(mn?', '+mn+' stk (minimum)':'')+'.');
    var pick=document.createElement('div'); pick.className='order-pick';
    var t=document.createElement('div'), b=document.createElement('b'); b.textContent=dz; t.appendChild(b);
    var sp=document.createElement('span'); sp.textContent=(st?st+' · ':'')+(pr?(kid?'':(en?'from ':'fra '))+pr+' kr'+(kid?(en?' incl. name':' inkl. navn'):'')+(mn?(en?'/pc · min. '+mn+' pcs':'/stk · min. '+mn+' stk'):''):''); t.appendChild(sp);
    var a=document.createElement('a'); a.href=kid?'../barnetallerken/':'../skilt/'; a.textContent=en?'← Choose another design':'← Velg et annet design'; t.appendChild(document.createElement('br')); t.appendChild(a);
    if(im){var i=document.createElement('img'); i.src='../img/'+im+(im==='sign-kids'?'.png':'.jpg'); i.alt=''; pick.appendChild(i);}
    pick.appendChild(t); form.insertBefore(pick,form.firstChild);
    var tx=form.tekst; if(tx) setTimeout(function(){tx.focus({preventScroll:true})},0);
    if(kid){
      var two=function(nb,en,tag){var w=document.createElement(tag||'span');var a=document.createElement('span');a.lang='nb';a.textContent=nb;var b=document.createElement('span');b.lang='en';b.textContent=en;w.appendChild(a);w.appendChild(b);return w};
      var lab=form.querySelector('label[for="f-tekst"]'); if(lab){var req=lab.querySelector('.req'); lab.textContent=''; lab.appendChild(two('Navn på tallerkenen','Name on the plate')); if(req)lab.appendChild(req);}
      var small=tx&&tx.parentNode.querySelector('small'); if(small){small.textContent=''; var sb=document.createElement('strong'); sb.appendChild(two('Skriv navnet nøyaktig slik det skal stå, og sjekk stavemåten én gang til.','Type the name exactly as it should appear, and check the spelling once more.')); small.appendChild(sb);}
      var fld=document.createElement('div'); fld.className='field wide';
      var ll=document.createElement('label'); ll.setAttribute('for','f-lev'); ll.appendChild(two('Henting eller sending','Pickup or shipping')); var rq=document.createElement('span'); rq.className='req'; rq.setAttribute('aria-hidden','true'); rq.textContent=' *'; ll.appendChild(rq);
      lev=document.createElement('select'); lev.id='f-lev'; lev.name='lev';
      [['','Velg …','Choose …'],['henting','Henting i Bergen (gratis)','Pickup in Bergen (free)'],['sending','Sending med Posten (89 kr, gratis ved 2 eller flere)','Shipping with Posten (NOK 89, free for 2 or more)']].forEach(function(o){var op=document.createElement('option'); op.value=o[0]; op.setAttribute('data-nb',o[1]); op.setAttribute('data-en',o[2]); op.textContent=en?o[2]:o[1]; lev.appendChild(op);});
      fld.appendChild(ll); fld.appendChild(lev);
      var tf=tx&&tx.closest('.field'); if(tf) tf.parentNode.insertBefore(fld,tf);
      var nx=document.querySelector('.next'); if(nx){nx.textContent='';
        [['Du sender e-posten','You send the email','Husk å sjekke at navnet er stavet riktig.','Remember to check the name is spelled correctly.'],
         ['Du får ordrebekreftelse og betalingslenke','You get an order confirmation and a payment link','Navnet står i fet skrift – sjekk det en gang til.','The name is shown in bold – check it once more.'],
         ['Du betaler','You pay','Da er navnet godkjent, og tallerkenen blir laget.','That approves the name, and the plate is made.']
        ].forEach(function(r){var li=document.createElement('li'),bb=document.createElement('b');bb.appendChild(two(r[0],r[1]));li.appendChild(bb);li.appendChild(two(r[2],r[3]));nx.appendChild(li);});}
    }
  }
  // chosen cutting board from the configurator (?valg=...)
  var B=window.WoodArcBoard, board=null;
  if(B&&new URLSearchParams(location.search).get('valg')){
    board=B.parse();
    form.hva.value='skjaerefjoler'; form.treslag.value='eik';
    var card=document.createElement('div'); card.className='cfg-card';
    card.innerHTML='<div class="cfg-views"><svg viewBox="0 0 400 290" aria-hidden="true"></svg>'+(board.grep==='fing'?'<svg viewBox="0 0 400 290" aria-hidden="true"></svg>':'')+'</div><div><h3><span lang="nb">Fjøla du har valgt</span><span lang="en">The board you chose</span></h3><ul class="cfg-sum">'+B.summaryHTML(board)+'</ul><p class="cfg-price"><span class="k"><span lang="nb">Pris</span><span lang="en">Price</span></span> <span>'+B.priceHTML(board)+'</span></p>'+B.attachHTML(board)+'<a href="../skjaerefjoler/?'+B.query(board)+'#velg"><span lang="nb">← Endre valgene</span><span lang="en">← Change the options</span></a>'+(board.tekst==='uten'&&board.form!=='egen'?'<p class="cfg-fine"><span lang="nb">En fjøl uten tekst, i standard form og størrelse, har 14 dagers angrerett (<a href="../angreskjema/">angreskjema</a>).</span><span lang="en">A board without text, in a standard shape and size, has a 14-day right of withdrawal (<a href="../angreskjema/">form</a>).</span></p>':'<p class="cfg-fine"><span lang="nb">Fjøla lages spesielt til deg, og har derfor ikke angrerett (angrerettloven § 22 bokstav e).</span><span lang="en">The board is made specially for you, so there is no right of withdrawal (Norwegian Cancellation Act § 22 e).</span></p>')+'</div>';
    form.insertBefore(card,form.firstChild);
    var sv=card.querySelectorAll('.cfg-views svg'); B.draw(sv[0],board); if(sv[1])B.draw(sv[1],board,'back');
    var ide=form.ide; ide.removeAttribute('required');
    var star=ide.closest('.field').querySelector('.req'); if(star) star.remove();
    ide.setAttribute('data-ph-nb','Noe mer jeg bør vite? F.eks. at det er en gave, eller når du trenger den.');
    ide.setAttribute('data-ph-en','Anything else I should know? E.g. that it is a gift, or when you need it.');
    applyLang();
  }
  var L={
    nb:{subj:'Forespørsel',name:'Navn',contact:'Kontakt',what:'Hva',wood:'Treslag',size:'Størrelse',text:'Tekst',idea:'Idé',when:'Når',deliv:'Levering',hello:'Hei WoodArc,',end:'(Legg gjerne ved bilder eller skisser.)',missing:'Fyll ut feltene merket med *.',copied:'Kopiert!'},
    en:{subj:'Request',name:'Name',contact:'Contact',what:'What',wood:'Wood',size:'Size',text:'Text',idea:'Idea',when:'When',deliv:'Delivery',hello:'Hi WoodArc,',end:'(Feel free to attach photos or sketches.)',missing:'Please fill in the fields marked *.',copied:'Copied!'}
  };
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var t=L[lang()], bad=null;
    if(lev) t=Object.assign({},t,{text:lang()==='en'?'Name on the plate':'Navn på tallerkenen'});
    (board?['navn','kontakt','hva']:['navn','kontakt','hva','ide']).forEach(function(n){var f=form[n];var ok=f.value.trim()!=='';f.classList.toggle('invalid',!ok);if(!ok&&!bad)bad=f});
    if(lev){var okl=lev.value!=='';lev.classList.toggle('invalid',!okl);if(!okl&&!bad)bad=lev}
    if(bad){bad.focus();alertBox(t.missing);return}
    alertBox('');
    var what=form.hva.options[form.hva.selectedIndex].textContent;
    var lines=[t.hello,'',
      t.what+': '+what,
      t.wood+': '+form.treslag.options[form.treslag.selectedIndex].textContent,
      form.storrelse.value.trim()?t.size+': '+form.storrelse.value.trim():null,
      form.nar.value.trim()?t.when+': '+form.nar.value.trim():null,
      lev&&lev.value?t.deliv+': '+lev.options[lev.selectedIndex].textContent:null,
      form.tekst.value.trim()?'\n'+t.text+':\n'+form.tekst.value.trim():null,
      board?'\n'+B.emailLines(board).join('\n'):null,
      form.ide.value.trim()?'\n'+t.idea+':\n'+form.ide.value.trim():null,
      '\n'+t.name+': '+form.navn.value.trim(),
      t.contact+': '+form.kontakt.value.trim(),
      '',t.end].filter(function(x){return x!==null});
    var body=lines.join('\n'), subject=t.subj+': '+what+' – '+form.navn.value.trim();
    document.getElementById('fallback-text').value='Til: post@woodarc.no\nEmne: '+subject+'\n\n'+body;
    document.getElementById('fallback').hidden=false;
    location.href='mailto:post@woodarc.no?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });
  function alertBox(msg){var a=document.getElementById('formmsg');if(!a){a=document.createElement('p');a.id='formmsg';a.className='formmsg';a.setAttribute('role','alert');form.querySelector('.submit').prepend(a)}a.textContent=msg;a.hidden=!msg}
  document.getElementById('copybtn').addEventListener('click',function(){
    var ta=document.getElementById('fallback-text');ta.select();
    try{navigator.clipboard.writeText(ta.value)}catch(e){document.execCommand('copy')}
    this.textContent=L[lang()].copied;
  });
  form.addEventListener('input',function(e){e.target.classList.remove('invalid')});
})();
