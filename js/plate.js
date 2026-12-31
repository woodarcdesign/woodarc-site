/* WoodArc plate order: pick one or more animals, write the names, pay. Price, shipping and Stripe links live at the top. */
(function(){
  /* Address of the payment service (Cloudflare Worker) */
  var PAY='https://betaling.woodarcdesign.workers.dev/';
  var PRICE=480, SHIP=89, MAX=5;
  var IMG=document.currentScript.getAttribute('data-img')||'../img/';
  /* at: name position on the photo (900 x 900): x, y, letter height, max width, rotation */
  var D=[
   {id:'katt',c:'ka',n:['Katt','Cat'],d:'20 × 14 cm',i:'kids-blank-cat.jpg',at:[605,556,27,118,90]},
   {id:'ugle',c:'ug',n:['Ugle','Owl'],d:'20 × 14 cm',i:'kids-blank-owl.jpg',at:[265,235,47,185,0]},
   {id:'rev',c:'re',n:['Rev','Fox'],d:'20 × 14 cm',i:'kids-blank-fox.jpg',at:[91,419,25,104,-90]},
   {id:'elefant',c:'el',n:['Elefant','Elephant'],d:'20 × 16 cm',i:'kids-blank-elephant.jpg',at:[280,281,39,135,0]},
   {id:'hai',c:'ha',n:['Hai','Shark'],d:'20 × 14 cm',i:'kids-blank-shark.jpg',at:[300,720,44,140,0]},
   {id:'kanin',c:'kn',n:['Kanin','Rabbit'],d:'20 × 13 cm',i:'kids-blank-rabbit.jpg',at:[270,293,40,140,0]},
   {id:'dinosaur',c:'di',n:['Dinosaur','Dinosaur'],d:'18 × 17 cm',i:'kids-dinosaur.jpg'},
   {id:'bjorn',c:'bj',n:['Bjørn','Bear'],d:'20 cm',i:'kids-draw-bear.jpg',dr:1},
   {id:'skilpadde',c:'sk',n:['Skilpadde','Turtle'],d:'20 cm',i:'kids-draw-turtle.jpg',dr:1},
   {id:'fisk',c:'fi',n:['Fisk','Fish'],d:'20 cm',i:'kids-draw-fish.jpg',dr:1},
   {id:'hval',c:'hv',n:['Hval','Whale'],d:'20 cm',i:'kids-draw-whale.jpg',dr:1}];
  var NS='http://www.w3.org/2000/svg', $=function(i){return document.getElementById(i)}, cart=[], act=0, y=0;
  function en(){return document.documentElement.getAttribute('data-lang')==='en'?1:0}
  function kr(n){return n.toLocaleString('nb-NO')+' kr'}
  function two(a){var f=document.createDocumentFragment();['nb','en'].forEach(function(l,i){var s=document.createElement('span');s.lang=l;s.textContent=a[i];f.appendChild(s)});return f}
  function set(e,a){e.textContent='';e.appendChild(two(a))}
  function find(id){return D.filter(function(x){return x.id===id})[0]}
  function count(id){return cart.filter(function(p){return p.a.id===id}).length}
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
  var cv=document.createElement('canvas').getContext('2d');
  function add(id){if(cart.length<MAX){cart.push({a:find(id),n:'',no:false});return true}return false}
  function take(id){for(var i=cart.length-1;i>=0;i--)if(cart[i].a.id===id){cart.splice(i,1);break}}

  /* ---- 1: the pictures, with a counter on each */
  function cards(){
    document.querySelectorAll('.pk').forEach(function(c){
      var n=count(c.dataset.id), full=cart.length>=MAX; c.classList.toggle('on',n>0);
      c.querySelector('.add').hidden=n>0; c.querySelector('.cnt').hidden=n===0; c.querySelector('.cnt output').textContent=n; c.querySelector('.more').disabled=full; c.querySelector('.add').disabled=full;
    });
    var n=cart.length, b=$('kd-bar'); b.hidden=n===0||!$('lag').hidden; document.body.classList.toggle('hasbar',!b.hidden); if(!n)return;
    set($('kd-barn'),[n===1?'1 tallerken valgt':n+' tallerkener valgt',n===1?'1 plate chosen':n+' plates chosen']);
    set($('kd-bart'),n===1?['Velg én til, så er frakten gratis','Add one more for free shipping']:[kr(n*PRICE)+' · gratis frakt',kr(n*PRICE)+' · free shipping']);
    $('kd-barm').hidden=n<MAX;
  }

  /* ---- 2: one line per plate */
  function rows(){
    var w=$('kd-rows'); w.textContent='';
    cart.forEach(function(p,i){
      var r=document.createElement('div'); r.className='prow'; r.dataset.i=i;
      var im=document.createElement('img'); im.src=IMG+p.a.i; im.alt=''; r.appendChild(im);
      var m=document.createElement('div'); m.className='pm';
      var h=document.createElement('label'); h.className='ph'; h.htmlFor='kd-n'+i; var b=document.createElement('b'); b.appendChild(two([p.a.n[0]+': barnets navn',p.a.n[1]+': child\u2019s name'])); h.appendChild(b); m.appendChild(h);
      var t=document.createElement('input'); t.type='text'; t.id='kd-n'+i; t.maxLength=12; t.value=p.n; t.autocomplete='off'; t.spellcheck=false; t.placeholder=p.no?(en()?'No name':'Uten navn'):(en()?'e.g. Ella':'f.eks. Ella'); t.disabled=p.no; m.appendChild(t);
      var l=document.createElement('label'); l.className='kd-none'; var c=document.createElement('input'); c.type='checkbox'; c.id='kd-u'+i; c.checked=p.no; l.appendChild(c); var s=document.createElement('span'); s.appendChild(two(['Uten navn','No name'])); l.appendChild(s); m.appendChild(l); r.appendChild(m);
      var x=document.createElement('button'); x.type='button'; x.className='px'; x.textContent='×'; x.setAttribute('aria-label',(en()?'Remove ':'Fjern ')+p.a.n[en()]); r.appendChild(x);
      t.addEventListener('focus',function(){on(i)}); t.addEventListener('input',function(){p.n=t.value;t.classList.remove('bad');on(i);sum()});
      c.addEventListener('change',function(){p.no=c.checked;t.disabled=p.no;t.classList.remove('bad');t.placeholder=p.no?(en()?'No name':'Uten navn'):(en()?'e.g. Ella':'f.eks. Ella');t.value=p.no?'':p.n;on(i);sum();if(!p.no)t.focus()});
      im.addEventListener('click',function(){on(i)});
      x.addEventListener('click',function(){cart.splice(i,1);act=Math.max(0,Math.min(act,cart.length-1));if(!cart.length){location.hash='dyr';return}rows();on(act);sum()});
      w.appendChild(r);
    });
    $('kd-more').hidden=cart.length>=MAX; $('kd-max').hidden=cart.length<MAX;
    set($('kd-moretext'),cart.length>1?['Legg til en tallerken til','Add another plate']:['Legg til en tallerken til – gratis frakt','Add another plate – free shipping']);
    set($('kd-h'),cart.length>1?['Skriv navnene','Type the names']:['Skriv navnet','Type the name']);
  }
  function on(i){act=i;document.querySelectorAll('.prow').forEach(function(r,j){r.classList.toggle('on',j===i&&cart.length>1)});draw()}
  function draw(){
    var p=cart[act]; if(!p)return; var d=p.a, name=p.no?'':p.n.trim(), g=$('kd-art'), im=$('kd-img'), small=false; g.textContent=''; im.setAttribute('href',IMG+d.i); im.setAttribute('preserveAspectRatio',d.dr?'xMidYMid meet':'xMidYMid slice');
    var t=name||'Ella';
    if(d.at&&!p.no){
      var a=d.at, fs=a[2]/.716; cv.font='200px Plate, Arial, sans-serif'; var w=cv.measureText(t).width*fs/200, k=w>a[3]?a[3]/w:1; small=k<.5; fs*=k;
      var G=el('g',{transform:'translate('+a[0]+' '+a[1]+') rotate('+a[4]+')',opacity:name?1:.45},g), q={x:0,y:(fs*.358).toFixed(1),'text-anchor':'middle','font-family':'Plate, Arial, sans-serif','font-size':fs.toFixed(1)};
      el('text',Object.assign({},q,{fill:'#fff1da',opacity:.6,transform:'rotate('+(-a[4])+') translate(1 1.4) rotate('+a[4]+')'}),G).textContent=t;
      el('text',Object.assign({},q,{fill:'#65401f',stroke:'#65401f','stroke-width':.5}),G).textContent=t;
    }
    $('kd-small').hidden=!small;
    $('kd-tag').hidden=!!d.at||p.no; set($('kd-tag'),['«'+t+'» freses inn på tallerkenen','«'+t+'» is carved into the plate']);
    set($('kd-cap'),[d.n[0]+', ca. '+d.d+'. '+(d.dr?'Tegning.':'Ekte tallerken. Tre varierer i farge og årer.'),d.n[1]+', approx. '+d.d+'. '+(d.dr?'Drawing.':'Real plate. Wood varies in colour and grain.')]);
  }
  function sum(){
    var n=cart.length, free=n>1;
    $('kd-price').textContent=kr(n*PRICE); set($('kd-count'),[n===1?'1 tallerken i bøk':n+' tallerkener i bøk, '+kr(PRICE)+' per stk',n===1?'1 beech plate':n+' beech plates, '+kr(PRICE)+' each']);
    if(free)set($('kd-ship'),['Gratis','Free']); else $('kd-ship').textContent=kr(SHIP);
    var got=cart.filter(function(p){return !p.no&&p.n.trim()}); $('kd-ok').hidden=!got.length; $('kd-oktext').textContent=got.map(function(p){return '«'+p.n.trim()+'»'}).join(', ');
    $('kd-fa').hidden=cart.every(function(p){return p.no}); $('kd-msg').hidden=true;
  }
  function code(){var b=new TextEncoder().encode(cart.map(function(p){return p.a.c+':'+(p.no?'':p.n.trim())}).join('|')),o='';b.forEach(function(x){o+=String.fromCharCode(x)});return btoa(o).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  function decode(c){try{var s=atob(c.replace(/-/g,'+').replace(/_/g,'/')),b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return new TextDecoder().decode(b).split('|').map(function(x){var k=x.indexOf(':'),a=D.filter(function(q){return q.c===x.slice(0,k)})[0];return a&&{a:a,n:x.slice(k+1),no:!x.slice(k+1)}}).filter(Boolean)}catch(e){return[]}}
  window.WoodArcPlate={code:code,decode:decode};

  /* ---- click on a picture: the pop-up in look.js. b = the plate with the measurements (photo pixels), cm = width, height, y = top and bottom of the part shown */
  var LK={katt:{i:'kids-blank-cat.jpg',b:[27,302,662,458],cm:['20','14'],y:[40,900],bg:'#EBD9C6'},ugle:{i:'kids-owl.jpg',b:[34,144,466,625],cm:['14','20'],y:[90,910],bg:'#DDC8B5'},rev:{i:'kids-fox.jpg',b:[25,266,432,324],cm:['20','14'],y:[180,740],bg:'#E6D4C3'},elefant:{i:'kids-elephant.jpg',b:[45,202,477,536],cm:['16','20'],y:[140,880],bg:'#E3CFBC'},hai:{i:'kids-shark.jpg',b:[43,81,529,729],cm:['14','20'],y:[30,930],bg:'#E8D2BF'},kanin:{i:'kids-rabbit.jpg',b:[58,108,428,652],cm:['13','20'],y:[60,900],bg:'#DBC8B8'},dinosaur:{i:'kids-dinosaur.jpg',b:[22,175,506,527],cm:['17','18'],y:[90,840],bg:'#E8D5C4'},
    bjorn:{b:[33,68,392,535],cm:[0,'20'],y:[20,655],bg:'#E0D8D5'},skilpadde:{b:[31,85,387,464],cm:[0,'20'],y:[40,610],bg:'#EBE3E0'},fisk:{b:[23,153,409,342],cm:['20',0],y:[100,630],bg:'#EFE7E4'},hval:{b:[16,126,416,396],cm:['20',0],y:[80,660],bg:'#EFE8E5'}};
  var go=-1, look=WoodArcLook({max:MAX,count:count,total:function(){return cart.length},add:add,take:take,cards:cards,
    more:['Legg til én til','Add one more'],order:['Bestill denne tallerkenen','Order this plate'],go:['Skriv navn og betal','Add name and pay'],
    /* the plate that opens first in the order: the new one, or the first of this kind without a name */
    buy:function(id){if(!count(id)){add(id);go=cart.length-1;return} for(var i=0;i<cart.length;i++)if(cart[i].a.id===id&&(go<0||!cart[i].no&&!cart[i].n.trim()&&(cart[go].no||cart[go].n.trim())))go=i},
    spec:function(id){
      var d=find(id), l=LK[id];
      return{img:IMG+(l.i||d.i),W:900,H:d.dr?675:900,soft:d.dr?14:36,bg:l.bg,box:l.b,cm:l.cm,view:[-70,l.y[0],980,l.y[1]-l.y[0]],name:d.n,price:[kr(PRICE),kr(PRICE)],
        size:['Ca. '+d.d,'Approx. '+d.d],wood:['Massiv bøk','Solid beech'],
        note:d.dr?['Tegning som viser begge sidene. Med eller uten navn, du velger i neste steg.','Drawing showing both sides. With or without a name, you choose in the next step.']:['Bildet viser begge sidene. Med eller uten navn, du velger i neste steg.','The picture shows both sides. With or without a name, you choose in the next step.'],
        draw:id==='katt'?function(p,el){var a=d.at;el('text',{x:0,y:13,'text-anchor':'middle','font-family':'Plate, Arial, sans-serif','font-size':a[2]/.716,fill:'#65401f',transform:'translate('+a[0]+' '+a[1]+') rotate('+a[4]+')'},p).textContent='Ella'}:null}
    }});

  function jump(t){window.scrollTo({top:t,left:0,behavior:'instant'});setTimeout(function(){window.scrollTo({top:t,left:0,behavior:'instant'})},30)}
  function order(){
    if($('lag').hidden)y=window.scrollY; $('kd-start').hidden=true; $('lag').hidden=false; cards(); rows();
    var i=0; while(i<cart.length&&(cart[i].no||cart[i].n.trim()))i++; if(i>=cart.length)i=cart.length-1; if(go>=0&&go<cart.length)i=go; go=-1; on(i); sum(); jump(0); $('kd-h').focus({preventScroll:true});
    if(matchMedia('(hover:hover)').matches&&!cart[i].no)$('kd-n'+i).focus({preventScroll:true});
  }
  function gallery(){var was=!$('lag').hidden; $('lag').hidden=true; $('kd-start').hidden=false; cards(); if(was)jump(y||$('velg').getBoundingClientRect().top+window.scrollY-84)}
  function route(){
    var h=location.hash.slice(1); if(find(h)){if(!count(h))add(h);history.replaceState(null,'','#bestill');h='bestill'}
    if(h==='bestill'){if(cart.length)order();else{history.replaceState(null,'',location.pathname+location.search);gallery()}} else if(!h||h==='dyr')gallery(); else if(h==='velg'&&!$('lag').hidden){gallery()}
  }
  window.addEventListener('hashchange',route);
  document.querySelectorAll('.pk').forEach(function(c){
    var id=c.dataset.id; function up(){add(id);cards()} function dn(){take(id);cards()}
    c.querySelector('.hit').addEventListener('click',function(){look(id)});
    c.querySelector('.add').addEventListener('click',function(){up();c.querySelector('.more').focus({preventScroll:true})}); c.querySelector('.more').addEventListener('click',up); c.querySelector('.less').addEventListener('click',dn);
  });
  $('kd-baropen').addEventListener('click',function(){location.hash='bestill'});
  $('kd-more').addEventListener('click',function(){location.hash='dyr'});
  $('kd-go').addEventListener('click',function(){
    var bad=-1; cart.forEach(function(p,i){var m=!p.no&&!p.n.trim(); $('kd-n'+i).classList.toggle('bad',m); if(m&&bad<0)bad=i});
    if(bad>=0){var m=$('kd-msg'); m.textContent=(en()?'Type the name for ':'Skriv navnet til ')+cart[bad].a.n[en()].toLowerCase()+(en()?', or tick «No name».':', eller kryss av for «Uten navn».'); $('kd-n'+bad).focus(); m.hidden=false; return}
    var c=code();
    $('py-o').value=c;$('py-l').value=en()?'en':'nb';$('kd-pay').action=PAY;if(window.waCount)waCount('to-payment-plates','Clicked through to payment: kids plates');$('kd-pay').submit();
  });
  document.querySelectorAll('[data-l],.lang-btn').forEach(function(b){b.addEventListener('click',function(){setTimeout(function(){cards();if(!$('lag').hidden){var a=act;rows();on(a);sum()}},0)})});
  var o=new URLSearchParams(location.search).get('o'), q=o?decode(o).slice(0,MAX):[];
  if(q.length){cart=q;order()} else {cards();if(location.hash)route()}
  if(document.fonts)document.fonts.load('40px Plate','Aø').then(draw);
})();
