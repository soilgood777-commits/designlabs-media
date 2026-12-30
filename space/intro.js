/* 디자인랩스 메인 첫 로딩: 주황 점 → DESIGN LABS → 빅뱅 → 블랙홀(메인 영상 첫 장면).
   상단 코드(Header Code)의 dl-intro 묶음이 이 파일을 불러요. 그 묶음을 지우면 로딩 화면이 없어져요. */
(function(){
var el=document.getElementById('dlin');if(!el||el.__on)return;el.__on=1;
var me=document.currentScript&&document.currentScript.src||'',B=window.__dlInBase||me.replace(/space\/intro\.js.*$/,'');
var ff=document.createElement('style');ff.textContent='@font-face{font-family:dlKanit;font-weight:700;src:url(data:font/woff2;base64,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) format("woff2")}#dlinv{position:fixed;left:0;top:0;width:100%;height:100vh;object-fit:cover;opacity:0;z-index:2147483001;pointer-events:none;mix-blend-mode:screen}';document.head.appendChild(ff);
function make(el,W,H,mob){
 var a=mob?9/16:16/9,s=Math.max(W/a,H),vw=s*a,vh=s,cx=(W-vw)/2+vw*(mob?.513:.51),cy=(H-vh)/2+vh*(mob?.459:.481),D=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))+180;
 var fs=mob?Math.min(34,W*.088):Math.min(64,W*.044);
 el.innerHTML='<canvas></canvas><canvas></canvas><i></i>';
 var cv=el.firstChild,b=cv.nextSibling,dot=el.lastChild;/* 로고는 글자 대신 그림으로 그려요. 구글이 본문 글로 착각해 속도를 늦게 재지 않게 */
 var st=document.createElement('style');st.textContent='#dlin canvas{position:absolute;inset:0;width:100%;height:100%}#dlin i{position:absolute;left:0;top:0;width:'+fs*7+'px;height:'+fs*7+'px;background:radial-gradient(circle,#ffab4d 0 2.1%,#ff9a2e 2.5%,rgba(255,138,0,.5) 2.9%,rgba(255,138,0,.2) 7%,rgba(255,138,0,.07) 18%,transparent 48%);will-change:transform}';
 document.head.appendChild(st);
 var KL=Math.min(3,devicePixelRatio||1),lh=Math.ceil(fs*2),lg=b.getContext('2d'),fn='700 '+fs+'px dlKanit,Kanit,sans-serif',LT='DESIGN LABS'.split('');
 b.width=Math.ceil(W*KL);b.height=lh*KL;b.style.cssText='width:'+W+'px;height:'+lh+'px;top:'+(cy-lh/2)+'px;bottom:auto';
 lg.font=fn;var ms=lg.measureText('D'),by=lh/2+((ms.actualBoundingBoxAscent||fs*.7)-(ms.actualBoundingBoxDescent||0))/2,bx=0,S=LT.map(function(c){var w=lg.measureText(c).width+fs*.01,o={c:c,x:bx,w:w};bx+=w;return o});
 var ds=fs*.36,gap=fs*.42,tw=bx,x0=W/2-(tw+gap+ds)/2,tx=x0+ds+gap,P=S.map(function(o){return tx+o.x+o.w/2});
 var c=function(v){return v<0?0:v>1?1:v},out=function(v){return 1-Math.pow(1-c(v),3)},inn=function(v){v=c(v);return v*v*v},io=function(v){v=c(v);return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2};

 /* 빅뱅: 씨앗을 고정해서 언제나 같은 모양으로 터져요 */
 var K=mob?.8:Math.min(1.25,devicePixelRatio||1),g=cv.getContext('2d'),sd=7,rnd=function(){sd=(sd*16807)%2147483647;return sd/2147483647};
 cv.width=W*K;cv.height=H*K;g.scale(K,K);
 var CO=['255,255,255','255,240,214','255,190,110','255,138,0','255,96,40','120,170,255','150,190,255'],N=mob?150:420,Q=[];
 for(var n=0;n<N;n++){var u=rnd(),f=rnd();Q.push({a:rnd()*6.2832,v:.12+1.25*Math.pow(u,.8),w:.7+2.1*f*f,c:CO[Math.min(6,rnd()*7|0)],d:rnd()*.07,l:.55+rnd()*.45})}
 function spr(c){var x=document.createElement('canvas');x.width=x.height=128;var y=x.getContext('2d'),z=y.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,'rgba('+c+',.42)');z.addColorStop(.4,'rgba('+c+',.15)');z.addColorStop(1,'rgba('+c+',0)');y.fillStyle=z;y.fillRect(0,0,128,128);return x}
 var GS=[spr('255,120,20'),spr('255,176,84'),spr('70,110,255'),spr('255,86,24')],NB=[];for(n=0;n<(mob?16:22);n++)NB.push({a:rnd()*6.2832,v:.18+rnd()*.75,s:.3+rnd()*.55,g:GS[n%4]});
 function rad(r,st){var z=g.createRadialGradient(cx,cy,0,cx,cy,Math.max(1,r));st.forEach(function(q){z.addColorStop(q[0],q[1])});g.fillStyle=z;g.fillRect(0,0,W,H)}
 function bang(e){
  g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);
  /* 충격파 바깥은 아직 아무것도 없는 어둠 */
  var R=D*1.25*(1-Math.exp(-4.2*e)),k=Math.max(0,1-e/.62);
  if(k>0){var z=g.createRadialGradient(cx,cy,R*.72,cx,cy,R*1.02+1);z.addColorStop(0,'rgba(5,7,13,'+(.3*k)+')');z.addColorStop(1,'rgba(5,7,13,'+Math.min(1,k*2.2)+')');g.fillStyle=z;g.fillRect(0,0,W,H)}
  g.globalCompositeOperation='lighter';
  NB.forEach(function(o){var r=D*o.v*(1-Math.exp(-3*e)),s=D*o.s*(.25+1.5*out(e)),al=Math.pow(1-e,1.5)*c(e/.05);g.globalAlpha=al;g.drawImage(o.g,cx+Math.cos(o.a)*r-s/2,cy+Math.sin(o.a)*r-s/2,s,s)});
  g.globalAlpha=1;
  /* 섬광 */
  var F=Math.pow(1-c(e/.42),1.6);if(F>0)rad(D*(.12+1.35*out(e/.3)),[[0,'rgba(255,255,255,'+F+')'],[.28,'rgba(255,246,226,'+F*.95+')'],[.55,'rgba(255,176,84,'+F*.6+')'],[1,'rgba(255,110,10,0)']]);
  /* 불꽃 */
  g.lineCap='round';Q.forEach(function(o){var x=e-o.d;if(x<=0||x>o.l)return;var r=D*o.v*(1-Math.exp(-3.4*x)),q=D*o.v*(1-Math.exp(-3.4*Math.max(0,x-.055))),al=Math.pow(1-x/o.l,1.1),co=Math.cos(o.a),si=Math.sin(o.a);g.strokeStyle='rgba('+o.c+','+al+')';g.lineWidth=o.w*(mob?.9:1.15);g.beginPath();g.moveTo(cx+co*q,cy+si*q);g.lineTo(cx+co*r,cy+si*r);g.stroke()});
  /* 충격파 고리 두 겹 */
  [[1.25,4.2,1,'255,236,208',.34],[.95,3,.55,'255,146,46',.5]].forEach(function(h,i){var r=D*h[0]*(1-Math.exp(-h[1]*Math.max(0,e-i*.05))),al=Math.pow(1-c(e/.8),1.5)*h[2],r0=r*(1-h[4]),r1=r*1.05;if(al<=.01||r<2)return;
   var z=g.createRadialGradient(cx,cy,r0,cx,cy,r1),f=(r-r0)/(r1-r0);z.addColorStop(0,'rgba('+h[3]+',0)');z.addColorStop(f*.7,'rgba('+h[3]+','+al*.07+')');z.addColorStop(f*.95,'rgba('+h[3]+','+al*.34+')');z.addColorStop(f,'rgba('+h[3]+','+al*.95+')');z.addColorStop(Math.min(1,f+.012),'rgba(255,138,0,'+al*.45+')');z.addColorStop(1,'rgba(255,100,0,0)');
   g.fillStyle=z;g.beginPath();g.arc(cx,cy,r1,0,6.2832);g.fill()});
 }
 var T0=1290,LEN=950;
 return {cx:cx,cy:cy,D:D,el:el,end:T0+LEN,bang:T0,draw:function(t){
  var m=io((t-150)/340),k=inn((t-860)/270),dx=cx+(x0+ds/2-cx)*m;dx+=(cx-dx)*k;
  /* 글자를 삼킨 점이 한 번 부풀었다가, 숨을 참듯 바늘 끝만큼 작아져요 */
  var fl=Math.exp(-Math.pow((t-1130)/55,2)),sh0=io((t-1150)/120),sc=out(t/170)*(1+.9*Math.exp(-Math.pow((t-140)/80,2)))*(1+1.5*fl)*(1-.82*sh0);
  dot.style.transform='translate('+(dx-fs*3.5)+'px,'+(cy-fs*3.5)+'px) scale('+sc+')';dot.style.opacity=t>=T0?0:1;
  if(t<T0){lg.setTransform(KL,0,0,KL,0,0);lg.clearRect(0,0,W,lh);lg.font=fn;lg.textAlign='center';
  S.forEach(function(e,i){var p=out((t-330-i*18)/230),q=inn((t-830-(S.length-i)*9)/220),z=1-.85*q,sh=Math.exp(-Math.pow((t-540-i*20)/65,2)),al=p*(1-c((q-.75)/.25)),X=P[i]-(1-p)*fs*.6+(dx-P[i])*q,m2=Math.max(1-p,sh*.9);if(al<.01||e.c===' ')return;
   lg.setTransform(KL*z,0,0,KL*z,KL*X,KL*lh/2);lg.globalAlpha=al;if('filter' in lg)lg.filter=p<1?'blur('+(1-p)*7+'px)':q>0?'blur('+q*4+'px)':'none';
   lg.fillStyle='rgb(255,'+Math.round(255-95*m2)+','+Math.round(255-190*m2)+')';lg.fillText(e.c,0,by-lh/2)});lg.globalAlpha=1;if('filter' in lg)lg.filter='none'}else if(b.width>1)b.width=1;
  var e=(t-T0)/LEN;el.style.background=e>=0?'none':'#05070d';if(e>=0)bang(Math.min(1,e));
  return e<0?1.35:1+.35*Math.pow(1-c(e),3);
 }}
}

var W=innerWidth,mob=W<768,done=0,I,v=document.createElement('video'),hero=function(){return document.querySelector('#dlm-hero video')};
v.id='dlinv';v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=B+'v/'+(mob?'bang_mo':'bang_pc')+'.mp4';v.load();
/* 폭발이 걷히는 동안 메인 영상을 첫 장면(블랙홀)에 세워 뒀다가, 거의 다 걷히면 재생해요. 그래야 첫 블랙홀이 온전히 보여요 */
var held=0;
function hold0(){var h=hero();if(!h)return;try{if(!held||h.currentTime>.05)h.currentTime=0;if(!h.paused)h.pause();held=1}catch(e){}}
function go0(){if(!held)return;held=0;var h=hero();try{if(h){var p=h.play();if(p&&p.catch)p.catch(function(){})}}catch(e){}}
/* 끝내기: 메인 영상을 처음으로 돌리고 덮개를 걷어요. fast면 바로 */
function rew(){var h=hero();try{if(h){h.currentTime=0;var p=h.play();if(p&&p.catch)p.catch(function(){})}}catch(e){}}
function end(fast,keep){if(done)return;done=1;if(!keep)rew();go0();
 el.style.transition='opacity '+(fast?.18:.3)+'s';el.style.pointerEvents='none';el.style.opacity=0;v.style.transition='opacity .18s';v.style.opacity=0;setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);if(v.parentNode)v.parentNode.removeChild(v);try{v.removeAttribute('src');v.load()}catch(e){}},fast?220:340);
 removeEventListener('click',skip,true);removeEventListener('keydown',key,true);['wheel','touchmove'].forEach(function(n){removeEventListener(n,hold,true)})}
/* 톡 누르면(또는 Enter·Esc·스페이스) 넘어가고, 스크롤하거나 손가락으로 쓸면 무시하고 계속 나와요 */
/* 사이트 프로그램이 스스로 보내는 누르기 신호는 무시하고, 사람이 누른 것만 받아요 */
function skip(e){if(!e.isTrusted)return;e.preventDefault();e.stopPropagation();end(1)}
function hold(e){if(e.cancelable)e.preventDefault()}
function key(e){if(/^(Enter|Escape| )$/.test(e.key))skip(e);else if(/^(Arrow|Page|Home|End)/.test(e.key))hold(e)}
el.style.touchAction=v.style.touchAction='none';
addEventListener('click',skip,true);addEventListener('keydown',key,true);['wheel','touchmove'].forEach(function(n){addEventListener(n,hold,{capture:true,passive:false})});
document.addEventListener('visibilitychange',function(){if(document.hidden)end(1)});
setTimeout(function(){end(1)},6900);
function run(){
 if(done)return;var m=document.createElement('div');m.style.cssText='position:absolute;height:100vh';el.appendChild(m);var H=m.offsetHeight||innerHeight;el.removeChild(m);
 I=make(el,W,H,mob);document.documentElement.appendChild(v);I.draw(0);
 var t0=0,mode=0,b0=0,s0=0;
 function boom(){mode=1;var q=0,ok=function(){if(q||done)return;q=1;v.style.opacity=1;[].slice.call(el.children).forEach(function(x){x.style.display='none'})};
  var h=hero();if(h){var r=h.parentNode.getBoundingClientRect();if(r.width)v.style.width=r.width+'px'}
  v.addEventListener('playing',function(){requestAnimationFrame(function(){requestAnimationFrame(ok)})},{once:true});

  var p=v.play();if(p&&p.catch)p.catch(function(){if(!q)light()});setTimeout(function(){if(!q)light()},700)}
 /* 영상이 제때 안 오면: 화면에서 바로 그리는 가벼운 폭발 */
 function light(){if(done||mode===2)return;mode=2;v.style.display='none';b0=performance.now()-I.bang}
 function tick(n){if(done)return;if(!t0)t0=n;var t=(n-t0)*.78;
  if(mode===2){t=n-b0;el.style.background='none';if(t>=I.end){end(0,1);return}if(t<I.end-250)hold0();else go0();I.draw(t)}
  else if(mode===1&&v.style.opacity){
   /* 빛은 '더하기'로 겹쳐서, 뒤의 어둠이 걷히면 빛줄기 사이로 메인의 블랙홀이 드러나요 */
   var h=hero(),d=v.duration||3.2,left=d-v.currentTime;
   if(!s0&&(left<d*.46||v.ended)&&(!h||h.readyState>=2||(v.ended&&(b0=b0||n)&&n-b0>1400))){s0=n}
   if(s0){var L=d*460,o=(n-s0)/L;if(o>=1){v.style.opacity=0;el.style.opacity=0;end(1,1);return}
    if(o<.82)hold0();else go0();var u=o/.85;u=u>1?1:u;el.style.opacity=1-u*u*(3-2*u);v.style.opacity=o<.55?1:1-Math.pow((o-.55)/.45,1.4)}}
  else if(mode===0){if(t<I.bang-10)I.draw(t);else{I.draw(I.bang-10);if(v.readyState>=3)boom();else if(t>I.bang+650)light()}}
  requestAnimationFrame(tick)}
 requestAnimationFrame(tick)}
var go=0,start=function(){if(!go){go=1;run()}};
try{document.fonts.load('700 34px dlKanit','DESIGN LABS').then(start,start)}catch(e){}setTimeout(start,350);
})();
