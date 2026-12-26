/* WoodArc pop-up: click on a picture to see the product alone, with measurements and zoom. Used by sign.js and plate.js.
   o.spec(id) gives what to show, o.count(id) / o.total() / o.max the cart, o.add(id) / o.take(id) / o.buy(id) the buttons. */
window.WoodArcLook=function(o){
  var NS='http://www.w3.org/2000/svg', $=function(i){return document.getElementById(i)}, lk=$('lk'), st=$('lk-stage'), sv=$('lk-svg'), cur=null, Z={k:1,x:0,y:0}, ZM=5, pt={}, moved=0, tap=0, back=null;
  function en(){return document.documentElement.getAttribute('data-lang')==='en'?1:0}
  function set(e,a){e.textContent='';['nb','en'].forEach(function(l,i){var s=document.createElement('span');s.lang=l;s.textContent=a[i];e.appendChild(s)})}
  function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
  function look(id){
    cur=id; back=document.activeElement; paint(); lk.showModal(); setZ(1,0,0); document.documentElement.classList.add('lk-open'); $('lk-x').focus({preventScroll:true}); history.pushState({look:1},'');
  }
  function shut(){if(lk.open)lk.close();pt={};document.documentElement.classList.remove('lk-open');o.cards();if(back)back.focus({preventScroll:true})}
  function leave(){if(history.state&&history.state.look)history.back();else shut()}
  /* spec: img, W, H (photo), view (part to show), box (the product in the photo), cm [width, height] (either can be missing), side 'r' = height on the right */
  function paint(){
    var s=o.spec(cur), e=en(), v=s.view, b=s.box, W=s.W, H=s.H; sv.textContent=''; sv.setAttribute('viewBox',v.join(' ')); sv.setAttribute('aria-label',s.name[e]+', '+s.size[e]); st.style.background=s.bg||'';
    var a={href:s.img,x:0,y:0,width:W,height:H};
    if(!s.cut){ /* soft edge, so the photo runs into the background */
      var df=el('defs',{},sv), fl=el('filter',{id:'lk-b',x:'-5%',y:'-5%',width:'110%',height:'110%'},df), q=s.soft||20; el('feGaussianBlur',{stdDeviation:q*.45},fl);
      var mk=el('mask',{id:'lk-m',maskUnits:'userSpaceOnUse',x:0,y:0,width:W,height:H},df); el('rect',{x:q,y:q,width:W-2*q,height:H-2*q,fill:'#fff',filter:'url(#lk-b)'},mk); a.mask='url(#lk-m)';
    }
    el('image',a,sv); if(s.draw)s.draw(sv,el);
    if(b){
      var k=v[2]/1140, x=b[0], y=b[1], w=b[2], h=b[3], r=s.side==='r', yy=y+h+44*k, xx=r?x+w+38:x-34*k, tk=11*k, f={'text-anchor':'middle','font-size':40*k,'class':'dt'}, c=s.cm.map(function(t){return t&&(e?t.replace(',','.'):t)+' cm'});
      if(c[0]){el('path',{d:'M'+x+' '+yy+'H'+(x+w)+'M'+x+' '+(yy-tk)+'v'+2*tk+'M'+(x+w)+' '+(yy-tk)+'v'+2*tk,'class':'dl'},sv);el('text',Object.assign({x:x+w/2,y:yy+46*k},f),sv).textContent=c[0]}
      if(c[1]){var tx=r?xx+48*k:xx-18*k;el('path',{d:'M'+xx+' '+y+'V'+(y+h)+'M'+(xx-tk)+' '+y+'h'+2*tk+'M'+(xx-tk)+' '+(y+h)+'h'+2*tk,'class':'dl'},sv);el('text',Object.assign({x:tx,y:y+h/2,transform:'rotate(-90 '+tx+' '+(y+h/2)+')'},f),sv).textContent=c[1]}
    }
    set($('lk-n'),s.name); set($('lk-p'),s.price); set($('lk-d'),s.size); set($('lk-w'),s.wood); set($('lk-t'),s.note); btns();
  }
  function btns(){
    var n=o.count(cur), mx=o.total()>=o.max;
    set($('lk-buy'),n?o.go:o.order); $('lk-buy').disabled=mx&&!n; set($('lk-add'),n?o.more:['Legg i kurven og se flere','Add to cart and keep looking']); $('lk-add').disabled=mx;
    $('lk-in').hidden=!n; if(n)set($('lk-inn'),[n+' i kurven',n+' in your cart']); $('lk-max').hidden=!mx;
  }
  function setZ(k,x,y){
    k=Math.max(1,Math.min(ZM,k)); var mx=st.clientWidth*(k-1)/2, my=st.clientHeight*(k-1)/2;
    Z={k:k,x:Math.max(-mx,Math.min(mx,x)),y:Math.max(-my,Math.min(my,y))}; sv.style.transform='translate('+Z.x+'px,'+Z.y+'px) scale('+k+')';
    st.classList.toggle('in',k>1); $('lk-out').disabled=k<=1; $('lk-inz').disabled=k>=ZM;
  }
  /* zoom around a point on the screen */
  function zoomAt(k,cx,cy){var r=st.getBoundingClientRect(), px=cx-r.left-r.width/2, py=cy-r.top-r.height/2, q=Math.max(1,Math.min(ZM,k))/Z.k; setZ(k,px-(px-Z.x)*q,py-(py-Z.y)*q)}
  function mid(k){var r=st.getBoundingClientRect();sv.classList.add('ease');zoomAt(k,r.left+r.width/2,r.top+r.height/2)}
  $('lk-inz').addEventListener('click',function(){mid(Z.k*1.6)}); $('lk-out').addEventListener('click',function(){mid(Z.k/1.6<1.1?1:Z.k/1.6)});
  st.addEventListener('wheel',function(e){e.preventDefault();sv.classList.remove('ease');zoomAt(Z.k*Math.exp(-e.deltaY*(e.deltaMode?.05:.0022)),e.clientX,e.clientY)},{passive:false});
  function pts(){return Object.keys(pt).map(function(i){return pt[i]})}
  st.addEventListener('pointerdown',function(e){if(e.button||e.target.closest('button'))return;st.setPointerCapture(e.pointerId);pt[e.pointerId]={x:e.clientX,y:e.clientY};sv.classList.remove('ease');moved=pts().length>1?99:0});
  st.addEventListener('pointermove',function(e){
    var o=pt[e.pointerId]; if(!o)return; var a=pts(), n={x:e.clientX,y:e.clientY};
    if(a.length===1){moved+=Math.abs(n.x-o.x)+Math.abs(n.y-o.y);pt[e.pointerId]=n;setZ(Z.k,Z.x+n.x-o.x,Z.y+n.y-o.y)}
    else if(a.length===2){
      var d0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y), m0=[(a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2]; pt[e.pointerId]=n; a=pts();
      var d1=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y), m1=[(a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2]; setZ(Z.k,Z.x+m1[0]-m0[0],Z.y+m1[1]-m0[1]); if(d0>0)zoomAt(Z.k*d1/d0,m1[0],m1[1]);
    }
  });
  st.addEventListener('pointerup',function(e){
    if(!pt[e.pointerId])return; delete pt[e.pointerId]; if(moved>8)return; sv.classList.add('ease');
    /* mouse: one click zooms in or out. Finger: double tap */
    if(e.pointerType!=='mouse'){var t=Date.now();if(t-tap>320){tap=t;return}tap=0}
    if(Z.k>1)setZ(1,0,0);else zoomAt(2.5,e.clientX,e.clientY);
  });
  st.addEventListener('pointercancel',function(e){delete pt[e.pointerId]});
  $('lk-x').addEventListener('click',leave); lk.addEventListener('cancel',function(e){e.preventDefault();leave()});
  lk.addEventListener('click',function(e){if(e.target===lk)leave()});
  window.addEventListener('popstate',function(){if(lk.open)shut()});
  window.addEventListener('resize',function(){if(lk.open)setZ(1,0,0)});
  $('lk-add').addEventListener('click',function(){var n=o.count(cur);o.add(cur);o.cards();if(n)btns();else leave()});
  $('lk-less').addEventListener('click',function(){o.take(cur);o.cards();btns()});
  $('lk-buy').addEventListener('click',function(){o.buy(cur);back=null;shut();location.replace('#bestill')});
  return look;
};
