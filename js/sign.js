/* WoodArc sign designer. Prices, sizes, text fields and Stripe links live at the top. */
(function(){
  /* Address of the payment service (Cloudflare Worker) */
  var PAY='https://betaling.woodarcdesign.workers.dev/';
  /* Own picture: price per width, height per layout (v = picture left, o = picture on top, b = picture only) */
  var OWN={30:{p:890,v:15,o:20,b:20},40:{p:1090,v:18,o:25,b:25},60:{p:1590,v:25,o:30,b:30}};
  /* Launch offer: free shipping on the first 10 signs. Set FREE=false when they are sold (and change the Stripe links). */
  var FREE=true;
  var SHIP=89, SHIPBIG=159, IMG=document.currentScript.getAttribute('data-img')||'../img/';
  /* line: x, baseline, cap height, max width (photo is 1200 x 900), max characters, sample, label, anchor, optional */
  function L(x,b,c,w,m,s,nb,en,a,o){return{x:x,b:b,c:c,w:w,m:m,s:s,l:[nb,en],a:a||'middle',o:!!o}}
  var D=[
   {id:'fjellro',n:['Fjellro','Fjellro'],p:690,d:'30 × 16 cm',i:'blank-fjellro.jpg',t:'sign-fjellro.jpg',f:'klassisk',l:[L(636,569,82,560,16,'FJELLRO','Navn på hytta eller familien','Cabin or family name')]},
   {id:'sjoro',n:['Sjøro','Sjøro'],p:590,d:'22 × 12,5 cm',i:'blank-sjoro.jpg',t:'sign-sjoro.jpg',f:'klassisk',l:[L(601,576,132,620,12,'SJØRO','Navn','Name')]},
   {id:'husnummer',n:['Husnummer','House number'],p:549,d:'30 × 10 cm',i:'blank-house-number.jpg',t:'sign-house-number.jpg',f:'moderne',l:[L(354,534,212,240,4,'27','Nummer','Number'),L(532,437,54,415,18,'SOLBAKKEN','Gate','Street','start'),L(532,497,36,415,24,'5052 BERGEN','Linje 2 (valgfri)','Line 2 (optional)','start',1)]},
   {id:'fjordglott',n:['Fjordgløtt','Fjordgløtt'],p:690,d:'30,5 × 15 cm',i:'blank-fjordglott.jpg',t:'sign-fjordglott.jpg',f:'klassisk',l:[L(593,610,94,890,18,'FJORDGLØTT','Navn på hytta eller familien','Cabin or family name')]},
   {id:'bryggen',n:['Bryggen','Bryggen'],p:690,d:'24 × 16,5 cm',i:'blank-bryggen.jpg',t:'sign-bryggen.jpg',f:'klassisk',l:[L(592,537,62,500,18,'FAMILIEN','Linje 1 (valgfri)','Line 1 (optional)','middle',1),L(588,690,128,800,14,'HANSEN','Navn','Name')]},
   {id:'velkommen',n:['Velkommen','Welcome'],p:749,d:'32 × 18 cm',i:'blank-velkommen.jpg',t:'sign-velkommen.jpg',f:'play',l:[L(645,473,112,665,14,'Velkommen','Tekst','Text')]},
   {id:'familiehjerte',n:['Familiehjerte','Family heart'],p:549,d:'17 × 17 cm',i:'blank-heart-berg.jpg',t:'sign-heart-berg.jpg',f:'klassisk',l:[L(593,420,44,420,16,'FAMILIEN','Linje 1 (valgfri)','Line 1 (optional)','middle',1),L(593,540,96,430,12,'BERG','Navn','Name')]},
   {id:'bryllupshjerte',n:['Bryllupshjerte','Wedding heart'],p:549,d:'17 × 17 cm',i:'blank-heart-wedding.jpg',t:'sign-heart-wedding.jpg',f:'play',l:[L(594,535,72,470,24,'Elin & Marius','To navn','Two names')]},
   {id:'butikkskilt',n:['Butikkskilt','Shop signs'],p:747,d:'15 × 7 cm',q:['3 stk, 249 kr per stk','3 pcs, 249 kr each'],tri:1,t:'sign-shop-tre.jpg',f:'play',l:[L(0,0,0,0,22,'Nye modeller','Skilt 1','Sign 1'),L(0,0,0,0,22,'New Year Collection','Skilt 2','Sign 2'),L(0,0,0,0,22,'Worldwide Shipping','Skilt 3','Sign 3')]},
   {id:'navneskilt',n:['Navneskilt med ornament','Ornate name sign'],p:590,d:'26 × 11 cm',i:'sign-ornate.jpg',t:'sign-ornate.jpg',fixed:1,f:'klassisk',l:[L(0,0,0,0,20,'Emma Hansen','Navn','Name')]},
   {id:'barnerom',n:['Barnerom','Kids\' door sign'],p:449,d:'26 × 10 cm',i:'sign-kids.png',t:'sign-kids.png',fixed:1,f:'rund',l:[L(0,0,0,0,24,'Sofie & Jakob','Navn på barna','Children\'s names')]},
   {id:'eget',n:['Ditt eget design','Your own design'],p:890,d:'',own:1,f:'klassisk',l:[L(0,0,0,0,18,['DITT EGET SKILT','YOUR OWN SIGN'],'Linje 1','Line 1'),L(0,0,0,0,18,['Din tekst her','Your text here'],'Linje 2 (valgfri)','Line 2 (optional)','middle',1)]}
  ];
/* Fonts. low = looks best in lower case. Files: fonts/sign-ID.woff2 */
  var FG=[
   {g:['Script','Script'],low:1,f:[['evas','Yesteryear','Yesteryear'],['lob','Lobster','Lobster'],['play','Playball','Playball'],['grand','Grand Hotel','Grand Hotel']]},
   {g:['Blackletter / Medieval','Blackletter / Medieval'],low:1,f:[['got','Manufacturing Consent','Manufacturing Consent'],['mid','Almendra Bold','Almendra Bold'],['saga','MedievalSharp','MedievalSharp']]},
   {g:['Serif','Serif'],low:0,f:[['klassisk','Noto Serif Bold','Noto Serif Bold'],['bok','Rokkitt Bold','Rokkitt Bold'],['rom','Cinzel Bold','Cinzel Bold']]},
   {g:['Display','Display'],low:0,f:[['west','Rye','Rye'],['smal','Amatic SC Bold','Amatic SC Bold']]},
   {g:['Sans serif','Sans serif'],low:0,f:[['moderne','Oswald SemiBold','Oswald SemiBold'],['ren','Outfit Bold','Outfit Bold'],['rund','Fredoka SemiBold','Fredoka SemiBold']]}];
  var F=[]; FG.forEach(function(g){g.f.forEach(function(f){F.push({id:f[0],fam:'Sg-'+f[0],n:[f[1],f[2]],low:g.low,k:f[0]==='smal'||g.g[1]==='Script'?1.32:g.low?1.12:1})})});
  /* room below the last line before it meets the border or motif (photo pixels) */
  var ROOM={velkommen:20,fjellro:50,sjoro:26,fjordglott:38,bryggen:32,familiehjerte:38,bryllupshjerte:24,butikkskilt:60};
  /* room above each line */
  var HEAD={velkommen:[122],fjellro:[118],sjoro:[138],fjordglott:[112],bryggen:[72,132],familiehjerte:[56,104],bryllupshjerte:[80]};
  var NS='http://www.w3.org/2000/svg', $=function(i){return document.getElementById(i)};
  var MAX=5, cart=[], KO={velkommen:'ve',fjellro:'fj',sjoro:'sj',husnummer:'hu',fjordglott:'fg',bryggen:'br',familiehjerte:'fh',bryllupshjerte:'bh',butikkskilt:'bu',navneskilt:'na',barnerom:'ba',eget:'eg'};
  /* every sign in the order is one item; S is the one being edited */
  function item(d){return{d:d,f:d.f,place:'inne',t:{},pic:null,img:null,shape:'rekt',size:'40',lay:'v',thr:135,inv:false,name:''}}
  var S=item(D[0]), act=0, y=0;
  /* example text; the own design has one per language */
  function ex(l){return l.s.map?l.s[en()]:l.s}
  function en(){return document.documentElement.getAttribute('data-lang')==='en'?1:0}
  function kr(n){return n.toLocaleString('nb-NO')+' kr'}
  function two(a,tag){var f=document.createDocumentFragment();['nb','en'].forEach(function(l,i){var s=document.createElement(tag||'span');s.lang=l;s.textContent=a[i];f.appendChild(s)});return f}
  function font(k){return F.filter(function(f){return f.id===k})[0]}
  function title(t){return t.toLowerCase().replace(/(^|[\s\-])([^\s\-])/g,function(m,a,b){return a+b.toUpperCase()})}
  function caps(t){return t.length>2&&t===t.toUpperCase()&&t!==t.toLowerCase()}
  function tx(o){if(o.d.own&&o.lay==='b')return['',''];return o.d.l.map(function(l,i){return(o.t[i]||'').trim()})}
  function texts(){return tx(S)}
  var cv=document.createElement('canvas').getContext('2d');
  function size(f,cap,txt,w){
    cv.font='200px '+f.fam;
    var h=cv.measureText('H').actualBoundingBoxAscent/200||.7, fs=cap*f.k/h, m=cv.measureText(txt), tw=Math.max(m.width,(m.actualBoundingBoxLeft||0)+(m.actualBoundingBoxRight||0))*fs/200;
    var k=tw>w?w/tw:1; return{fs:fs*k,k:Math.min(1,k*f.k),de:(m.actualBoundingBoxDescent||0)*fs*k/200,as:(m.actualBoundingBoxAscent||0)*fs*k/200};
  }
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
  function cm(){return{w:+S.size,h:OWN[S.size][S.lay]}}
  function price(){return S.d.own?OWN[S.size].p:S.d.p}
  function outline(sh,x,y,w,h){
    if(sh==='oval'){var a=w/2,b=h/2;return'M'+x+' '+(y+b)+'a'+a+' '+b+' 0 1 1 '+w+' 0a'+a+' '+b+' 0 1 1 '+(-w)+' 0Z'}
    if(sh==='bue')return'M'+x+' '+(y+h)+'V'+(y+h*.26)+'Q'+(x+w/2)+' '+(y-h*.26)+' '+(x+w)+' '+(y+h*.26)+'V'+(y+h)+'Z';
    var q=Math.min(16,h*.06);return'M'+(x+q)+' '+y+'H'+(x+w-q)+'q'+q+' 0 '+q+' '+q+'V'+(y+h-q)+'q0 '+q+' '+(-q)+' '+q+'H'+(x+q)+'q'+(-q)+' 0 '+(-q)+' '+(-q)+'V'+(y+q)+'q0 '+(-q)+' '+q+' '+(-q)+'Z';
  }
  function put(g,f,txt,cx,top,w,h,dim){
    var z=size(f,h*.62,txt,w), t=z.as+z.de, q=t>h?h/t:1; z.fs*=q;z.as*=q;z.de*=q;
    var b=top+(h-z.as-z.de)/2+z.as, a={x:cx,y:b,'text-anchor':'middle','font-family':f.fam,'font-size':z.fs.toFixed(1),opacity:dim?.55:1};
    el('text',Object.assign({},a,{x:cx+1.6,y:b+2,fill:'#F6DDB4',opacity:dim?.4:.75}),g).textContent=txt;
    el('text',Object.assign({},a,{fill:'#1f262b'}),g).textContent=txt;
    return !dim&&z.as*S.size/{30:640,40:800,60:1000}[S.size]<1.1; /* letters lower than about 11 mm */
  }
  /* Own picture: the board is drawn in the chosen shape and size */
  function drawOwn(g,f){
    var c=cm(), w={30:640,40:800,60:1000}[S.size], h=w*c.h/c.w, x=600-w/2, y=435-h/2, small=false, l=en();
    el('rect',{x:0,y:0,width:1200,height:900,fill:'#F3EAE0'},g);
    var df=el('defs',{},g), cp=el('clipPath',{id:'sd-clip'},df); el('path',{d:outline(S.shape,x,y,w,h)},cp);
    var fl=el('filter',{id:'sd-sh',x:'-10%',y:'-10%',width:'125%',height:'135%'},df); el('feGaussianBlur',{stdDeviation:11},fl);
    el('path',{d:outline(S.shape,x+9,y+15,w,h),fill:'#5b4330',opacity:.45,filter:'url(#sd-sh)'},g);
    el('image',{href:IMG+(S.place==='ute'?'wood-furu.jpg':'wood-eik.jpg'),x:x,y:y,width:w,height:h,preserveAspectRatio:'xMidYMid slice','clip-path':'url(#sd-clip)'},g);
    el('path',{d:outline(S.shape,x+1.5,y+1.5,w-3,h-3),fill:'none',stroke:'#8A5A2B','stroke-width':3,opacity:.7},g);
    var m=16; el('path',{d:outline(S.shape,x+m,y+m,w-2*m,h-2*m),fill:'none',stroke:'#1f262b','stroke-width':4.5},g);
    var B=S.shape==='oval'?[.16,.15,.68,.7]:S.shape==='bue'?(S.lay==='v'?[.08,.27,.84,.6]:[.08,.17,.84,.71]):[.07,.12,.86,.76];
    var bx=x+B[0]*w, by=y+B[1]*h, bw=B[2]*w, bh=B[3]*h, P;
    var tt=texts(), typed=tt.some(Boolean), ln=typed?tt.filter(Boolean):S.d.l.slice(0,1).map(function(q){return f.low?title(ex(q)):ex(q)});
    if(S.lay==='b')P=[bx,by,bw,bh];
    else if(S.lay==='o'){
      var th=bh*(ln.length>1?.44:.32); P=[bx,by,bw,bh-th-bh*.04];
      var r1=ln.length>1?.6:1; small=put(g,f,ln[0],600,by+bh-th,bw,th*r1,!typed)||small; if(ln[1])small=put(g,f,ln[1],600,by+bh-th*.38,bw*.8,th*.38,!typed)||small;
    }else{
      var pw=Math.min(bw*.4,bh*1.25), gap=bw*.05, tx=bx+pw+gap, tw=bw-pw-gap; P=[bx,by,pw,bh];
      if(ln.length>1){small=put(g,f,ln[0],tx+tw/2,by+bh*.12,tw,bh*.46,!typed);small=put(g,f,ln[1],tx+tw/2,by+bh*.6,tw*.85,bh*.28,!typed)||small}
      else small=put(g,f,ln[0],tx+tw/2,by+bh*.16,tw,bh*.68,!typed);
    }
    if(S.pic)el('image',{href:S.pic,x:P[0],y:P[1],width:P[2],height:P[3],preserveAspectRatio:'xMidYMid meet'},g);
    else{
      var s2=Math.min(P[2],P[3]), qx=P[0]+P[2]/2, qy=P[1]+P[3]/2, rw=Math.min(P[2],s2*1.25);
      el('rect',{x:qx-rw/2,y:P[1],width:rw,height:P[3],rx:14,fill:'rgba(255,255,255,.3)',stroke:'#3b2a1c','stroke-width':3,'stroke-dasharray':'13 10'},g);
      var q=el('text',{x:qx,y:qy+10,'text-anchor':'middle','font-family':'Inter,sans-serif','font-size':30,'font-weight':600,fill:'#3b2a1c'},g); q.textContent=l?'Your picture':'Ditt bilde';
    }
    function dim(x1,y1,x2,y2,t,tx,ty,rot){
      el('path',{d:'M'+x1+' '+y1+'L'+x2+' '+y2+(rot?'M'+(x1-9)+' '+y1+'h18M'+(x2-9)+' '+y2+'h18':'M'+x1+' '+(y1-9)+'v18M'+x2+' '+(y2-9)+'v18'),stroke:'#6E6259','stroke-width':2.5,fill:'none'},g);
      var e=el('text',{x:tx,y:ty,'text-anchor':'middle','font-family':'Inter,sans-serif','font-size':30,'font-weight':600,fill:'#4A3F38'},g); if(rot)e.setAttribute('transform','rotate(-90 '+tx+' '+ty+')'); e.textContent=t;
    }
    dim(x,y+h+48,x+w,y+h+48,c.w+' cm',600,y+h+90); dim(x-32,y,x-32,y+h,c.h+' cm',x-44,y+h/2,1);
    $('sd-small').hidden=!small;
  }
  /* Three shop signs: one text each, split over two lines when that fits better */
  function split(t){
    if(t.length<9||t.indexOf(' ')<0)return[t]; var m=-1,d=99; for(var i=0;i<t.length;i++)if(t[i]===' '&&Math.abs(i-t.length/2)<d){d=Math.abs(i-t.length/2);m=i}
    return[t.slice(0,m),t.slice(m+1)];
  }
  function drawTri(g,f){
    var tt=texts(), small=false, w=500, h=238; el('rect',{x:0,y:0,width:1200,height:900,fill:'#F1E9E2'},g);
    var fl=el('filter',{id:'sd-sh3',x:'-10%',y:'-10%',width:'125%',height:'140%'},el('defs',{},g)); el('feGaussianBlur',{stdDeviation:9},fl);
    [[110,82],[590,331],[110,580]].forEach(function(p,i){
      var x=p[0], y=p[1], cx=x+w/2, cy=y+h/2, txt=tt[i]||(caps(ex(S.d.l[i]))?title(ex(S.d.l[i])):ex(S.d.l[i])), ln=split(txt), dim=tt[i]?1:.38;
      el('rect',{x:x+7,y:y+12,width:w,height:h,fill:'#5b4330',opacity:.45,filter:'url(#sd-sh3)'},g);
      el('image',{href:IMG+(S.place==='ute'?'board-furu.jpg':'board-eik.jpg'),x:x,y:y,width:w,height:h,preserveAspectRatio:'none',transform:i===1?'rotate(180 '+cx+' '+cy+')':''},g);
      var cap=ln.length>1?52:72, z=ln.map(function(t){return size(f,cap,t,w*.84)}), fs=Math.min.apply(null,z.map(function(q){return q.fs*Math.min(1,h*(ln.length>1?.33:.6)/q.as)}));
      if(Math.min.apply(null,z.map(function(q){return q.k}))<.5)small=small||!!tt[i];
      ln.forEach(function(t,j){
        var q=z[j], k=fs/q.fs, b=ln.length>1?(j?y+h*.8:y+h*.43):cy+q.as*k/2-q.de*k*.2, a={x:cx,y:b.toFixed(1),'text-anchor':'middle','font-family':f.fam,'font-size':fs.toFixed(1)};
        el('text',Object.assign({},a,{x:cx+1.4,y:(b+1.8).toFixed(1),fill:'#F6DDB4',opacity:.75*dim}),g).textContent=t;
        el('text',Object.assign({},a,{fill:'#1f262b',opacity:dim}),g).textContent=t;
      });
    });
    $('sd-small').hidden=!small;
  }
  function draw(){
    var g=$('sd-art'), d=S.d, f=font(S.f), small=false; g.textContent='';
    if(d.own){$('sd-img').setAttribute('visibility','hidden');drawOwn(g,f);return}
    if(d.tri){$('sd-img').setAttribute('visibility','hidden');drawTri(g,f);return}
    var im=$('sd-img'), src=IMG+(S.place==='ute'?d.i.replace(/^(blank|sign)-/,'furu-'):d.i); im.setAttribute('visibility','visible'); if(im.getAttribute('href')!==src)im.setAttribute('href',src);
    im.setAttribute('preserveAspectRatio',d.id==='barnerom'?'xMidYMid meet':'xMidYMid slice');
    var typed=texts().some(Boolean);
    if(!d.fixed){
      var tt=texts();
      d.l.forEach(function(l,i){
        var txt=typed?tt[i]:(f.low&&caps(ex(l))?title(ex(l)):ex(l)); if(!txt)return;
        var b=l.b; 
        var z=size(f,l.c,txt,l.w), H=(HEAD[d.id]||[])[i];
        var R=i===d.l.length-1?ROOM[d.id]:0, q2=1;
        if(H&&R)q2=Math.min(1,(H+R)/(z.as+z.de)); else if(H)q2=Math.min(1,H/z.as); else if(R)q2=Math.min(1,(R+l.c*.2)/z.de);
        z.fs*=q2;z.as*=q2;z.de*=q2;
        if(R&&z.de>R)b-=z.de-R; else if(H&&R&&z.as>H)b+=z.as-H;
        if(z.k<.5)small=true;
        var a={x:l.x,y:b,'text-anchor':l.a,'font-family':f.fam,'font-size':z.fs.toFixed(1),opacity:typed?1:.8};
        var hi=el('text',Object.assign({},a,{x:l.x+1.6,y:b+2,fill:'#F6DDB4',opacity:.75}),g); hi.textContent=txt;
        var t=el('text',Object.assign({},a,{fill:'#1f262b'}),g); t.textContent=txt;
      });
    }
    $('sd-small').hidden=!small;
  }
  /* ---- 1: the pictures, with a counter on each */
  function find(id){return D.filter(function(d){return d.id===id})[0]}
  function count(id){return cart.filter(function(o){return o.d.id===id}).length}
  function add(id){if(cart.length>=MAX)return false;cart.push(item(find(id)));return true}
  function take(id){for(var i=cart.length-1;i>=0;i--)if(cart[i].d.id===id){cart.splice(i,1);break}}
  function cost(o){return o.d.own?OWN[o.size].p:o.d.p}
  function total(){return cart.reduce(function(q,o){return q+cost(o)},0)}
  function full(o){var t=tx(o);return o.d.l.every(function(l,i){return l.o||t[i]||(o.d.own&&o.lay==='b')})&&(!o.d.own||!!o.pic)}
  function set(e,a){e.textContent='';e.appendChild(two(a))}
  function cards(){
    var n=cart.length, mx=n>=MAX;
    document.querySelectorAll('.pk').forEach(function(c){
      var k=count(c.dataset.id); c.classList.toggle('on',k>0); c.querySelector('.add').hidden=k>0; c.querySelector('.cnt').hidden=k===0; c.querySelector('.cnt output').textContent=k; c.querySelector('.more').disabled=mx; c.querySelector('.add').disabled=mx; 
    });
    var b=$('sd-bar'); b.hidden=!n||!$('lag').hidden; document.body.classList.toggle('hasbar',!b.hidden); if(!n)return;
    set($('sd-barn'),[n===1?'1 skilt valgt':n+' skilt valgt',n===1?'1 sign chosen':n+' signs chosen']);
    var s=kr(total()); set($('sd-bart'),FREE?[s+' · gratis frakt',s+' · free shipping']:[s,s]); $('sd-barm').hidden=!mx;
  }

  /* ---- 2: one block per sign; the open one holds the editor */
  function dims(o){return o.d.own?o.size+' × '+OWN[o.size][o.lay]+' cm':o.d.d}
  function thumb(o){return IMG+(o.d.own?(en()?'sign-own-example.jpg':'sign-eget-eksempel.jpg'):o.d.t)}
  function rows(){
    var w=$('sd-rows'), ed=$('sd-edit'); $('sd-panel').appendChild(ed); w.textContent='';
    cart.forEach(function(o,i){
      var r=document.createElement('div'); r.className='srow'+(i===act?' on':''); r.dataset.i=i;
      var h=document.createElement('button'); h.type='button'; h.className='sh'; h.setAttribute('aria-expanded',i===act);
      var im=document.createElement('img'); im.src=thumb(o); im.alt=''; h.appendChild(im);
      var t=document.createElement('span'); t.className='st'; var b=document.createElement('b'); b.appendChild(two(o.d.n)); var s=document.createElement('span'); s.className='ss'; t.appendChild(b); t.appendChild(s); h.appendChild(t); r.appendChild(h);
      var x=document.createElement('button'); x.type='button'; x.className='px'; x.textContent='×'; x.setAttribute('aria-label',(en()?'Remove ':'Fjern ')+o.d.n[en()]); r.appendChild(x);
      var bd=document.createElement('div'); bd.className='sb'; r.appendChild(bd); if(i===act)bd.appendChild(ed); w.appendChild(r);
      h.addEventListener('click',function(){if(i!==act)open(i,true)});
      x.addEventListener('click',function(){cart.splice(i,1);if(!cart.length){location.hash='skilt';return}open(Math.max(0,Math.min(act>i?act-1:act,cart.length-1)))});
    });
    marks(); $('sd-more').hidden=cart.length>=MAX; $('sd-max').hidden=cart.length<MAX;
  }
  /* what each closed block says: the text, or that it is missing */
  function marks(){
    document.querySelectorAll('.srow').forEach(function(r,i){
      var o=cart[i], t=tx(o).filter(Boolean).join(' / '), ok=full(o), s=r.querySelector('.ss'); s.textContent='';
      var p=kr(cost(o)), z=dims(o); if(i===act||!t&&ok)s.appendChild(two([p+' · ca. '+z,p+' · approx. '+z.replace(/,/g,'.')])); else if(t&&ok)s.textContent='«'+t+'» · '+p; else s.appendChild(two(o.d.own&&!o.pic?['Mangler bilde','Picture missing']:['Mangler tekst','Text missing']));
      r.classList.toggle('miss',i!==act&&!ok); r.classList.toggle('ok',ok);
    });
    var nx=-1; for(var k=1;k<cart.length;k++){var j=(act+k)%cart.length;if(!full(cart[j])){nx=j;break}}
    var nb=$('sd-nextsign'); nb.hidden=nx<0||!full(S); if(nx>=0){nb.dataset.i=nx;set(nb,['Neste skilt: '+cart[nx].d.n[0],'Next sign: '+cart[nx].d.n[1]])}
  }
  function open(i,scroll){
    act=i; S=cart[i]; if(S.d.id==='barnerom')S.place='inne'; rows(); sync(); fields(); openList(false); draw(); info(); if(document.fonts)document.fonts.load('40px '+font(S.f).fam,'Aø').then(draw);
    if(scroll){var r=document.querySelector('.srow.on'), ph=matchMedia('(max-width:900px)').matches, gap=ph?document.querySelector('.sd-view').offsetHeight+76:84, t=r.getBoundingClientRect().top; if(ph||t<90)window.scrollTo({top:Math.max(0,t+window.scrollY-gap),behavior:'smooth'})}
    if(matchMedia('(hover:hover)').matches&&!S.d.own){var f=$('sd-line'+S.d.l.map(function(l){return l.o?1:0}).indexOf(0));if(f)f.focus({preventScroll:true})}
  }
  function info(){
    var d=S.d, t=texts(), out=S.place==='ute', big=cart.some(function(o){return o.d.own&&o.size!=='30'});
    $('sd-price').textContent=kr(total()); set($('sd-count'),[cart.length===1?'1 skilt':cart.length+' skilt',cart.length===1?'1 sign':cart.length+' signs']);
    if(FREE)set($('sd-ship'),['Gratis','Free']); else $('sd-ship').textContent=kr(big?SHIPBIG:SHIP);
    document.querySelectorAll('.sd-offer2').forEach(function(o){o.hidden=!FREE});
    $('sd-placeset').hidden=d.id==='barnerom'; $('sd-lines').hidden=!!d.own&&S.lay==='b';
    set($('sd-cap'),d.fixed?['Bildet viser et eksempel. Skiltet lages med teksten du skriver.','The picture shows an example. The sign is made with your text.']:d.own?['Skisse. Du får en nøyaktig tegning før jeg freser.','Sketch. You get an exact drawing before I cut.']:out?['Forhåndsvisning. Fargen på malmfuru er illustrert, og ekte tre varierer.','Preview. The pine colour is illustrated, and real wood varies.']:['Forhåndsvisning. Ekte tre varierer i farge og årer.','Preview. Real wood varies in colour and grain.']);
    $('sd-fontset').hidden=!!d.fixed||(!!d.own&&S.lay==='b'); $('sd-hint').hidden=!!d.fixed||!font(S.f).low||!t.some(caps);
    var sm=t.filter(Boolean)[0]||title(ex(d.l[d.l.length>1&&d.l[0].o?1:0])); document.querySelectorAll('.sd-flist .smp').forEach(function(e){e.textContent=sm});
    set($('sd-fname2'),font(S.f).n); $('sd-fname2').style.fontFamily=font(S.f).fam;
    $('sd-own').hidden=!d.own; document.querySelectorAll('.sd-ownset').forEach(function(e){e.hidden=!d.own}); $('sd-ownnote').hidden=!cart.some(function(o){return o.d.own});
    $('sd-msg').hidden=true; marks();
  }
  function fields(){
    var w=$('sd-lines'); w.textContent='';
    if(S.d.tri){var lg=document.createElement('legend'); lg.appendChild(two(['Én tekst til hvert av de tre skiltene','One text for each of the three signs'])); w.appendChild(lg)}
    S.d.l.forEach(function(l,i){
      var lab=document.createElement('label'); lab.className='ln';
      var h=document.createElement('span'); h.className='lab'; var nm=document.createElement('span'); nm.appendChild(two(l.l)); var c=document.createElement('i'); h.appendChild(nm); h.appendChild(c);
      var inp=document.createElement('input'); inp.type='text'; inp.id='sd-line'+i; inp.maxLength=l.m; inp.placeholder=S.d.own?(en()?'Your text':'Din tekst'):(en()?'e.g. ':'f.eks. ')+l.s; inp.value=S.t[i]||''; inp.autocomplete='off'; inp.spellcheck=false;
      function cnt(){c.textContent=inp.value.length+'/'+l.m} cnt();
      inp.addEventListener('input',function(){S.t[i]=inp.value;inp.classList.remove('bad');cnt();draw();info()});
      lab.appendChild(h); lab.appendChild(inp); w.appendChild(lab);
    });
    if(S.d.tri){var bt=document.createElement('button'); bt.type='button'; bt.className='same'; bt.id='sd-same'; bt.appendChild(two(['Samme tekst på alle tre','Same text on all three'])); bt.addEventListener('click',function(){var t=texts().filter(Boolean)[0]; if(!t){$('sd-line0').focus();return} [0,1,2].forEach(function(i){S.t[i]=t}); fields();draw();info()}); w.appendChild(bt)}
  }
  function sync(){
    ['f','place','shape','size','lay'].forEach(function(n){var r=document.querySelector('input[name="sd-'+n+'"][value="'+S[n]+'"]');if(r)r.checked=true});
    $('sd-file').value=''; var f=$('sd-fname'); if(S.name)f.textContent=S.name; else set(f,['Velg bildefil','Choose an image file']); $('sd-adj').hidden=!S.img; $('sd-thr').value=S.thr; $('sd-inv').checked=S.inv; $('sd-picerr').hidden=true;
  }

  /* own picture -> black carving look, all in the browser */
  function trace(){
    var pic=S.img; if(!pic)return; var m=600, k=Math.min(m/pic.width,m/pic.height), w=Math.max(1,Math.round(pic.width*k)), h=Math.max(1,Math.round(pic.height*k));
    var c=document.createElement('canvas'); c.width=w;c.height=h; var x=c.getContext('2d'); x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(pic,0,0,w,h);
    var id=x.getImageData(0,0,w,h), a=id.data;
    for(var i=0;i<a.length;i+=4){
      var y=.3*a[i]+.59*a[i+1]+.11*a[i+2]; if(S.inv)y=255-y;
      var o=Math.max(0,Math.min(1,(S.thr-y)/24+.5)); a[i]=31;a[i+1]=38;a[i+2]=43;a[i+3]=Math.round(o*255);
    }
    x.putImageData(id,0,0);
    var x0=w,y0=h,x1=0,y1=0; for(var j=3,p=0;j<a.length;j+=4,p++)if(a[j]>40){var px=p%w,py=p/w|0;if(px<x0)x0=px;if(px>x1)x1=px;if(py<y0)y0=py;if(py>y1)y1=py}
    if(x1>x0&&y1>y0){var c2=document.createElement('canvas');c2.width=x1-x0+1;c2.height=y1-y0+1;c2.getContext('2d').drawImage(c,-x0,-y0);c=c2}
    S.pic=c.toDataURL('image/png'); draw();
  }
  $('sd-file').addEventListener('change',function(){
    var f=this.files[0], o=S; if(!f)return; var u=URL.createObjectURL(f), im=new Image(), e=$('sd-picerr'); e.hidden=true;
    im.onload=function(){o.img=im;o.name=f.name;if(o===S){$('sd-fname').textContent=f.name;$('sd-adj').hidden=false;trace();info()}URL.revokeObjectURL(u)};
    im.onerror=function(){e.hidden=false;URL.revokeObjectURL(u)}; im.src=u;
  });
  $('sd-thr').addEventListener('input',function(){S.thr=+this.value;trace()});
  $('sd-inv').addEventListener('change',function(){S.inv=this.checked;trace()});

  /* order code: goes to the payment service, and restores the order at /skilt/?o=CODE */
  function code(){
    var s=cart.map(function(o){var pl=o.place==='ute'?'u':'i';return[KO[o.d.id],o.f,o.d.own?[pl,o.shape,o.size,o.lay].join('.'):pl].concat(tx(o).map(function(t){return t.replace(/[|~]/g,' ')})).join('|').replace(/\|+$/,'')}).join('~'), b=new TextEncoder().encode(s), x=''; b.forEach(function(q){x+=String.fromCharCode(q)});
    return btoa(x).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }
  function decode(c){
    try{var s=atob(c.replace(/-/g,'+').replace(/_/g,'/')), b=new Uint8Array(s.length); for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
      return new TextDecoder().decode(b).split('~').map(function(q){var v=q.split('|'), d=D.filter(function(x){return KO[x.id]===v[0]})[0]; if(!d)return null; var g=(v[2]||'i').split('.'), o=item(d);
        if(font(v[1]))o.f=v[1]; o.place=g[0]==='u'?'ute':'inne'; if(d.own&&OWN[g[2]]){o.shape=g[1];o.size=g[2];o.lay=g[3]||'v'} d.l.forEach(function(l,i){o.t[i]=v[3+i]||''}); return o}).filter(Boolean)}catch(e){return[]}
  }
  window.WoodArcSign={code:code,decode:decode};

  function label(o){var e=en(), t=tx(o).filter(Boolean).join(' / ');return o.d.n[e]+(t?' «'+t+'»':'')}
  function check(){
    for(var i=0;i<cart.length;i++)if(!full(cart[i])){
      if(i!==act)open(i,true); var o=S, t=tx(o), k=-1, m=$('sd-msg'); if(!(o.d.own&&o.lay==='b'))o.d.l.forEach(function(l,j){if(k<0&&!l.o&&!t[j])k=j});
      if(o.d.own&&!o.pic){m.textContent=en()?'Choose the picture for your own design.':'Velg bildet til ditt eget design.';$('sd-file').focus()}
      else{m.textContent=(en()?'Type the text for ':'Skriv teksten til ')+(o.d.tri?(en()?'sign ':'skilt ')+(k+1):o.d.n[en()])+'.';var x=$('sd-line'+k);x.classList.add('bad');x.focus()}
      m.hidden=false; return false}
    return true;
  }
  $('sd-go').addEventListener('click',function(){
    if(!check())return; var c=code(), e=en();
    $('py-o').value=c;$('py-l').value=e?'en':'nb';$('sd-pay').action=PAY;if(window.waCount)waCount('to-payment-signs','Clicked through to payment: signs');$('sd-pay').submit();
  });
  $('sd-more').addEventListener('click',function(){location.hash='skilt'});
  $('sd-nextsign').addEventListener('click',function(){open(+this.dataset.i,true)});
  $('sd-baropen').addEventListener('click',function(){location.hash='bestill'});

  var list=$('sd-flist'), op=$('sd-fopen');
  function setFont(id){S.f=id;sync();draw();info();if(document.fonts)document.fonts.load('40px '+font(id).fam,'Aø').then(draw)}
  function openList(o){list.hidden=!o;op.setAttribute('aria-expanded',o);if(o){var c=list.querySelector('input:checked');if(c){var l=c.parentNode;list.scrollTop=l.offsetTop-list.offsetTop-60}}}
  FG.forEach(function(g){
    var h=document.createElement('h4');h.appendChild(two(g.g));list.appendChild(h);
    g.f.forEach(function(f){
      var l=document.createElement('label'),r=document.createElement('input');r.type='radio';r.name='sd-f';r.value=f[0];l.appendChild(r);
      var m=document.createElement('span');m.className='smp';m.style.fontFamily='Sg-'+f[0];l.appendChild(m);
      var n=document.createElement('span');n.className='nm';n.appendChild(two([f[1],f[2]]));l.appendChild(n);list.appendChild(l);
      r.addEventListener('change',function(){setFont(f[0])});
      l.addEventListener('click',function(e){if(e.detail)setTimeout(function(){openList(false)},120)});
    });
  });
  op.addEventListener('click',function(){openList(list.hidden)});
  function step(n){var i=F.map(function(f){return f.id}).indexOf(S.f);setFont(F[(i+n+F.length)%F.length].id)}
  $('sd-fprev').addEventListener('click',function(){step(-1)}); $('sd-fnext').addEventListener('click',function(){step(1)});
  $('sd-low').addEventListener('click',function(){S.d.l.forEach(function(l,i){if(S.t[i]&&caps(S.t[i]))S.t[i]=title(S.t[i])});fields();draw();info()});
  document.querySelectorAll('input[name="sd-place"]').forEach(function(r){r.addEventListener('change',function(){S.place=r.value;draw();info()})});
  ['shape','size','lay'].forEach(function(n){document.querySelectorAll('input[name="sd-'+n+'"]').forEach(function(r){r.addEventListener('change',function(){S[n]=r.value;draw();info()})})});
  document.querySelectorAll('[data-l],.lang-btn').forEach(function(b){b.addEventListener('click',function(){setTimeout(function(){cards();if(!$('lag').hidden)open(act)},0)})});
  document.querySelectorAll('.pk').forEach(function(c){
    var id=c.dataset.id; function up(){add(id);cards()} function dn(){take(id);cards()}
    c.querySelector('.hit').addEventListener('click',function(){look(id)});
    c.querySelector('.add').addEventListener('click',function(){up();c.querySelector('.more').focus({preventScroll:true})}); c.querySelector('.more').addEventListener('click',up); c.querySelector('.less').addEventListener('click',dn);
  });

  /* ---- click on a picture: the pop-up in look.js */
  /* where the sign is in its photo: x, y, width, height (photo pixels) */
  var BOX={velkommen:[96,143,996,560],fjellro:[95,151,1007,535],fjordglott:[96,175,992,485],sjoro:[96,117,996,612],husnummer:[96,259,991,336],navneskilt:[96,208,1001,430],bryggen:[96,72,984,692],familiehjerte:[227,68,727,716],bryllupshjerte:[222,67,745,738],barnerom:[2,2,855,368],butikkskilt:[809,194,602,280]};
  var go=-1, look=WoodArcLook({max:MAX,count:count,total:function(){return cart.length},add:add,take:take,cards:cards,
    more:['Legg til ett til','Add one more'],order:['Bestill dette skiltet','Order this sign'],go:['Skriv tekst og betal','Add text and pay'],
    /* the sign that opens first in the order: the new one, or the first of this kind without text */
    buy:function(id){if(!count(id)){add(id);go=cart.length-1;return} for(var i=0;i<cart.length;i++)if(cart[i].d.id===id&&(go<0||!full(cart[i])&&full(cart[go])))go=i},
    spec:function(id){
      var d=find(id), own=!!d.own, b=BOX[id], kid=id==='barnerom', x=d.tri?[' per skilt',' each']:['',''], ex=['Teksten på bildet er et eksempel. Du skriver din egen i neste steg.','The text in the picture is an example. You type your own in the next step.'];
      return{img:thumb({d:d}),W:kid?859:d.tri?1500:own?1000:1200,H:kid?372:d.tri?760:own?473:900,cut:kid,box:b,side:d.tri?'r':'l',cm:d.d.replace(' cm','').split(' × '),
        view:own?[20,0,960,473]:d.tri?[60,10,1480,710]:[b[0]-100,b[1]-40,b[2]+140,b[3]+(b[3]>650?230:150)],
        name:d.tri?[d.n[0]+', 3 stk',d.n[1]+', set of 3']:d.n, price:own?['Fra '+kr(d.p),'From '+kr(d.p)]:[kr(d.p),kr(d.p)],
        size:own?['30, 40 eller 60 cm bredt','30, 40 or 60 cm wide']:['Ca. '+d.d+x[0],'Approx. '+d.d.replace(/,/g,'.')+x[1]],
        wood:kid?['Eik','Oak']:['Eik (inne) eller malmfuru (ute)','Oak (indoors) or pine heartwood (outdoors)'],
        note:own?['Bildet er et eksempel. Du laster opp ditt eget og skriver teksten i neste steg.','The picture is an example. You upload your own and type the text in the next step.']:ex}
    }});

  /* two views: the pictures, and the order (#bestill). #sjoro opens the order with that sign in it */
  function jump(to){window.scrollTo({top:to,left:0,behavior:'instant'});setTimeout(function(){window.scrollTo({top:to,left:0,behavior:'instant'})},30)}
  function order(){if($('lag').hidden)y=window.scrollY;$('sg-start').hidden=true;$('lag').hidden=false;cards();var i=0;while(i<cart.length&&full(cart[i]))i++;if(go>=0&&go<cart.length)i=go;go=-1;open(i<cart.length?i:cart.length-1);jump(0)}
  function gallery(){var was=!$('lag').hidden;$('lag').hidden=true;$('sg-start').hidden=false;cards();if(was)jump(y||$('velg').getBoundingClientRect().top+window.scrollY-84)}
  function route(){
    var h=location.hash.slice(1); if(find(h)){if(!count(h))add(h);history.replaceState(null,'','#bestill');h='bestill'}
    if(h==='bestill'){if(cart.length)order();else{history.replaceState(null,'',location.pathname+location.search);gallery()}} else if(!h||h==='skilt'||(h==='velg'&&!$('lag').hidden))gallery();
  }
  window.addEventListener('hashchange',route);
  var q=new URLSearchParams(location.search).get('o'), v=q?decode(q).slice(0,MAX):[];
  if(v.length){cart=v;order()} else{cards();if(location.hash)route()}
  if(document.fonts)document.fonts.load('40px '+font(S.f).fam,'Aø').then(function(){if(!$('lag').hidden)draw()});
})();
