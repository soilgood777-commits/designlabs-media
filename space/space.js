/* 디자인랩스 우주 효과: 소개 첫 화면(우주인), 메인 맨 아래(지구). 이 파일을 부르는 한 줄을 지우면 원래대로 돌아가요. */
(function(){
if(window.__dlsp)return;window.__dlsp=1;
var me=document.currentScript&&document.currentScript.src||'',B=window.__dlspBase||me.replace(/space\.js.*$/,''),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var S=innerWidth<=760,HA=S?'about_hero_s.webp':'about_hero.webp',HP=S?'proc_hero_s.webp':'proc_hero.webp',path=location.pathname;
/* 첫 화면 사진은 상단 코드(Header Code)가 먼저 부르기 시작해요. 같은 사진이면 그 주소를 그대로 써서 두 번 받지 않아요 */
function U(n){var h=window.__dlH;return h&&h.n===n?h.u:B+n}
function pre(u){var l=document.createElement('link');l.rel='preload';l.as='image';l.href=U(u);l.setAttribute('fetchpriority','high');document.head.appendChild(l)}
function css(t){var s=document.createElement('style');s.textContent=t;document.head.appendChild(s)}
function c(v){return v<0?0:v>1?1:v}
addEventListener('error',function(v){var i=v.target;if(!i||i.tagName!=='IMG'||!B||i.src.indexOf(B)!==0)return;var n=+(i.dataset.r||0);if(n<3){i.dataset.r=n+1;setTimeout(function(){i.src=i.src.split('?')[0]+'?r='+(n+1)},600*(n+1))}},true);
function wait(f,n){var x=f();if(x)return;if((n=n||0)<120)setTimeout(function(){wait(f,n+1)},100)}

/* ---------- 소개: 빛을 든 우주인 ---------- */
function about(){
 var S='section[data-screen-label="01 About Hero"]',sec=document.querySelector(S);if(!sec||sec.closest('.dl-pre'))return false;
 css('html{overflow-x:visible!important}body{overflow-x:clip!important;overflow-y:visible!important}'+
 '.dlsp-w{position:relative;height:260vh}.dlsp-w>'+S+'{position:sticky!important;top:0;height:100vh!important;height:100svh!important}'+
 '.dlsp-w>'+S+'>div:not(.dlsp):not(:last-child){visibility:hidden!important}'+
 '.dlsp-w>'+S+'>div:last-child{z-index:3}'+
 '.dlsp{position:absolute;inset:0;overflow:hidden;background:#05070d}.dlsp *{pointer-events:none}.dlsp-c{position:absolute;left:0;top:0}.dlsp-c img{display:block;width:100%!important;height:100%!important;max-width:none!important}'+
 '.dlsp-g{position:absolute;left:0;top:0;width:26vmax;height:26vmax;margin:-13vmax 0 0 -13vmax;border-radius:50%;background:radial-gradient(closest-side,rgba(255,170,80,.55),rgba(255,122,26,.2) 35%,rgba(255,122,26,0));mix-blend-mode:screen}'+
 '.dlsp canvas,.dlsp-s,.dlsp-b,.dlsp-o{position:absolute;inset:0;width:100%;height:100%}.dlsp-b,.dlsp-o{opacity:0}.dlsp-o{background:#05070d}'+
 '.dlsp-s{background:linear-gradient(90deg,rgba(5,7,13,.62),rgba(5,7,13,0) 52%),linear-gradient(rgba(5,7,13,.35),rgba(5,7,13,0) 14%,rgba(5,7,13,0) 62%,rgba(5,7,13,.78))}'+
 '@media(max-width:760px){.dlsp-s{background:linear-gradient(rgba(5,7,13,.3),rgba(5,7,13,0) 14%,rgba(5,7,13,0) 42%,rgba(5,7,13,.86) 64%,#05070d 82%)}.dlsp-c img{-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)}}');
 var w=document.createElement('div');w.className='dlsp-w';sec.parentNode.insertBefore(w,sec);w.appendChild(sec);
 var d=document.createElement('div');d.className='dlsp';d.innerHTML='<div class="dlsp-c"><img src="'+U(HA)+'" alt="블랙홀 아래에서 빛을 손에 든 우주인"></div><div class="dlsp-g"></div><canvas aria-hidden="true"></canvas><div class="dlsp-s"></div><div class="dlsp-b"></div><div class="dlsp-o"></div>';
 sec.insertBefore(d,sec.lastElementChild);
 var q=function(s){return d.querySelector(s)},cam=q('.dlsp-c'),gl=q('.dlsp-g'),cv=q('canvas'),sh=q('.dlsp-s'),bl=q('.dlsp-b'),ou=q('.dlsp-o'),x=cv.getContext('2d'),LX=.6247,LY=.6272,W,H,D,iw,ih,ox,oy,P=[],T=[],p=0,t=0,last=0,vis=true;
 cam.style.transformOrigin=LX*100+'% '+LY*100+'%';
 function s(a,b){return c((p-a)/(b-a))}function e(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
 function size(){W=d.clientWidth;H=d.clientHeight;D=Math.min(2,devicePixelRatio||1);var m=W<=760,bh=m?H*.8:H;iw=Math.max(W,bh*16/9);ih=iw*9/16;ox=m?-(iw*.645-W/2):-(iw-W)/2;oy=m?0:(H-ih)/2;ox=Math.min(0,Math.max(W-iw,ox));
  cam.style.width=iw+'px';cam.style.height=ih+'px';cv.width=W*D;cv.height=H*D;T=[];for(var i=0;i<(m?40:90);i++)T.push([Math.random()*W,Math.random()*H*.5,Math.random()*6.3,.4+Math.random()*1.1]);draw()}
 function draw(){p=c(-w.getBoundingClientRect().top/(w.offsetHeight-H));
  var k=e(s(.02,.92)),z=1+k*k*5.2+(calm?0:Math.sin(t*.25)*.006),lx=ox+iw*LX,ly=oy+ih*LY,mx=(W/2-lx)*k*.8,my=(H/2-ly)*k*.8,gx=lx+mx,gy=ly+my,b=s(.62,.86);
  cam.style.transform='translate('+(ox+mx).toFixed(1)+'px,'+(oy+my).toFixed(1)+'px) scale('+z.toFixed(4)+')';
  gl.style.transform='translate('+gx.toFixed(1)+'px,'+gy.toFixed(1)+'px) scale('+((1+Math.sin(t*2.1)*.1+Math.sin(t*5.3)*.04)*(.62+k*4)).toFixed(3)+')';
  sh.style.opacity=1-s(.1,.5);bl.style.background='radial-gradient(circle at '+gx+'px '+gy+'px,#FFE3BC 0%,#FF9A3C '+(18+b*20)+'%,rgba(255,110,10,.85) '+(34+b*36)+'%,rgba(120,40,0,.6) 100%)';bl.style.opacity=b;ou.style.opacity=s(.86,.99);
  var tx=sec.lastElementChild;tx.style.setProperty('opacity',1-s(.08,.3),'important');
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);if(b>=1)return;
  T.forEach(function(o){x.fillStyle='rgba(255,236,214,'+((.15+.6*Math.abs(Math.sin(t*.7+o[2])))*(1-k)).toFixed(3)+')';x.fillRect(o[0],o[1],o[3],o[3])});
  x.globalCompositeOperation='lighter';P.forEach(function(o){x.fillStyle='rgba(255,'+o.g+',60,'+(Math.sin(Math.PI*c(o.a/o.l))*.9).toFixed(3)+')';x.beginPath();x.arc(gx+o.x*(1+k*3),gy+o.y*(1+k*3),o.s*(1+k*1.5),0,6.3);x.fill()});x.globalCompositeOperation='source-over'}
 function loop(n){requestAnimationFrame(loop);var u=Math.min(.05,(n-last)/1000);last=n;if(!vis)return;t+=u;
  if(P.length<46&&Math.random()<.5)P.push({x:(Math.random()-.5)*8,y:(Math.random()-.5)*8,vx:(Math.random()-.5)*16,vy:-8-Math.random()*22,a:0,l:2+Math.random()*3.5,s:.5+Math.random()*1.3,g:120+Math.random()*90|0,w:Math.random()*6});
  for(var i=P.length;i--;){var o=P[i];o.a+=u;o.x+=(o.vx+Math.sin(t*1.6+o.w)*9)*u;o.y+=o.vy*u;if(o.a>o.l)P.splice(i,1)}draw()}
 if(calm)w.style.height='100vh';size();addEventListener('resize',size);
 if(calm)addEventListener('scroll',draw,{passive:true});else{requestAnimationFrame(loop);new IntersectionObserver(function(z){vis=z[0].isIntersecting}).observe(w)}
 return true}

/* ---------- 메인 맨 아래: 불이 켜지는 지구 ---------- */
function earthCss(){
 css('@property --dlr{syntax:"<percentage>";inherits:true;initial-value:0%}'+
 '#dlm .ft{overflow:hidden}#dlm .ft-top{border-bottom:0!important;padding-bottom:0!important;position:relative;z-index:2}#dlm .ft-mid{position:relative;z-index:2;padding-top:0!important}'+
 '.dlsp-e{position:relative;width:100vw;left:50%;margin:-5vw 0 -3vw -50vw;aspect-ratio:2560/1097;-webkit-mask-image:linear-gradient(transparent,#000 12%,#000 70%,transparent);mask-image:linear-gradient(transparent,#000 12%,#000 70%,transparent);pointer-events:none}'+
 '.dlsp-e img,.dlsp-l{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important}'+
 '.dlsp-l{--dlr:0%;-webkit-mask-image:radial-gradient(circle at 48.2% 54.5%,#000 calc(var(--dlr) - 14%),transparent var(--dlr));mask-image:radial-gradient(circle at 48.2% 54.5%,#000 calc(var(--dlr) - 14%),transparent var(--dlr))}'+
 '.dlsp-e.go .dlsp-l{--dlr:125%;transition:--dlr 5.2s cubic-bezier(.45,.05,.4,1) .9s}'+
 '.dlsp-d{position:absolute;left:48.2%;top:54.5%;width:10px;height:10px;margin:-5px;border-radius:50%;background:#FFB45E;box-shadow:0 0 14px 5px rgba(255,138,0,.9),0 0 60px 20px rgba(255,138,0,.4);transform:scale(0)}.dlsp-e.go .dlsp-d{transform:scale(1);transition:transform .5s cubic-bezier(.3,1.8,.5,1) .2s}'+
 '.dlsp-d::before,.dlsp-d::after{content:"";position:absolute;inset:-4px;border:1.5px solid #FFB45E;border-radius:50%;opacity:0}.dlsp-e.go .dlsp-d::before{animation:dlspR 3s ease-out 1s infinite}.dlsp-e.go .dlsp-d::after{animation:dlspR 3s ease-out 2.2s infinite}@keyframes dlspR{0%{transform:scale(1);opacity:.9}100%{transform:scale(9);opacity:0}}'+
 '.ft-m .dlsp-e{width:240vw;margin:-14px 0 -30px -115.7vw}'+
 '@media(prefers-reduced-motion:reduce){.dlsp-e.go .dlsp-l,.dlsp-e.go .dlsp-d{transition:none}.dlsp-d::before,.dlsp-d::after{animation:none!important}}');
}
function mk(){var a=document.createElement('div');a.className='dlsp-e';a.innerHTML='<img loading="lazy" src="'+B+'earth_off.webp" alt="밤의 지구와 한반도"><div class="dlsp-l"><img loading="lazy" src="'+B+'earth_on.webp" alt=""></div><div class="dlsp-d"></div>';
  new IntersectionObserver(function(z){z.forEach(function(q){var r=q.boundingClientRect,v=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);if(q.isIntersecting&&v>r.height*.4&&!a.__w)a.classList.add('go');else if(!q.isIntersecting&&!a.__w)a.classList.remove('go')})},{threshold:[0,.1,.17,.2,.25,.3,.42,.5,.6]}).observe(a);return a}
function earth(){
 var f=document.querySelector('#dlm footer.ft');if(!f)return false;var top=f.querySelector('.ft-d .ft-top'),mo=f.querySelector('.ft-m');if(!top||!mo||!mo.firstElementChild)return false;
 earthCss();
 var e1=mk(),e2=mk();top.after(e1);mo.firstElementChild.after(e2);lastLine([[top.querySelector('h2'),e1],[mo.querySelector('h2'),e2]]);return true}
/* 마지막 문장: 스크롤을 따라 한 글자씩 밝아지고, 다 켜지면 지구의 불빛이 이어서 켜져요 */
function lastLine(L){
 css('#dlm .ft h2.dlll{line-height:1.22!important;letter-spacing:-.03em}#dlm .ft-top h2.dlll{font-size:clamp(40px,4.7vw,78px)!important}#dlm .ft-m h2.dlll{font-size:clamp(30px,8.9vw,40px)!important}'+
 '.dlll .o{background:none!important;-webkit-text-fill-color:currentColor!important;animation:none!important}.dlll{word-break:keep-all}.dlll i{font-style:normal;display:inline!important;color:#252a37;transition:color .35s,text-shadow .7s}'+
 '.dlll i.on{color:#fffaf2}.dlll .o i.on{color:#ff8a00}.dlll i.now{color:#fff!important;text-shadow:0 0 14px #ffb35c,0 0 44px #ff8a00}.dlll.all i{text-shadow:0 0 34px rgba(255,138,0,.28)}');
 L=L.filter(function(a){return a[0]}).map(function(a){var h=a[0],C=[];if(calm)return null;h.setAttribute('aria-label',h.innerText.replace(/\s+/g,' ').trim());h.classList.add('dlll');
  (function cut(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.nodeValue.split('').forEach(function(x){if(!x.trim()){f.appendChild(document.createTextNode(x));return}var i=document.createElement('i');i.textContent=x;i.setAttribute('aria-hidden','true');f.appendChild(i);C.push(i)});n.replaceChild(f,c)}else if(c.nodeType===1)cut(c)})})(h);
  a[1].__w=1;return{h:h,e:a[1],C:C,n:-1}}).filter(Boolean);if(!L.length)return;
 function draw(){L.forEach(function(o){var r=o.h.getBoundingClientRect();if(!r.height)return;var H=innerHeight,t=(H*.9-r.top)/(H*.42),m=o.C.length,n=Math.max(0,Math.min(m,Math.round(t*m)));if(n===o.n)return;
  o.C.forEach(function(e,i){e.classList.toggle('on',i<n);e.classList.toggle('now',n<m&&i<n&&i>=n-2)});o.h.classList.toggle('all',n===m);if(n===m)o.e.classList.add('go');else if(n<m*.6)o.e.classList.remove('go');o.n=n})}
 var k=0;addEventListener('scroll',function(){if(!k){k=1;requestAnimationFrame(function(){k=0;draw()})}},{passive:true});addEventListener('resize',draw);draw()}

/* ---------- 제작 과정: 우주선이 완성돼 날아가는 여섯 장면 ---------- */
function proc(){
 var q=function(l){return [].slice.call(document.querySelectorAll('section[data-screen-label="'+l+'"]')).filter(function(e){return !e.closest('.dl-pre')})[0]},he=q('01 Process Hero'),st=q('02 Steps');if(!he||!st)return false;
 var g=st.firstElementChild,as=g.querySelector('aside'),pin=as&&as.firstElementChild,right=g.lastElementChild;if(!pin||!right)return false;
 css('.dlpr-h{position:absolute;inset:0;pointer-events:none;overflow:hidden}.dlpr-h img{width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;object-position:60% 45%;display:block;animation:dlprZ 14s ease-out both;-webkit-mask-image:linear-gradient(#000 62%,transparent);mask-image:linear-gradient(#000 62%,transparent)}@keyframes dlprZ{from{transform:scale(1.07)}to{transform:none}}'+
 '.dlpr-h::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,7,13,.72),rgba(5,7,13,.25) 45%,rgba(5,7,13,0) 60%),linear-gradient(rgba(5,7,13,.5),rgba(5,7,13,0) 22%)}'+
 'section[data-screen-label="01 Process Hero"]>div[aria-hidden]{visibility:hidden}'+
 '.dlpr-p{position:relative;margin-top:22px;border-radius:18px;overflow:hidden;background:#0a0e16;border:1px solid rgba(255,255,255,.1)}.dlpr-p img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;object-position:50% 58%}'+
 '.dlpr-p.sk{animation:dlprS .7s linear}@keyframes dlprS{0%,100%{transform:none}15%{transform:translate(-3px,2px)}30%{transform:translate(4px,-2px)}45%{transform:translate(-3px,-2px)}60%{transform:translate(3px,2px)}80%{transform:translate(-1px,1px)}}'+
 '.dlpr-p i{position:absolute;inset:0;background:radial-gradient(circle at 50% 78%,#FFE3BC,#FF9A3C 30%,rgba(255,110,10,.5) 60%,rgba(255,110,10,0));opacity:0}.dlpr-p.sk i{animation:dlprF 1.1s ease-out}@keyframes dlprF{0%{opacity:0}18%{opacity:.95}100%{opacity:0}}'+
 '.dlpr-m{display:none}@media(max-width:760px){.dlpr-m{display:block;position:absolute;left:0;right:0;top:32px;aspect-ratio:1/1;margin:0;border-radius:16px;overflow:hidden;background:#0a0e16}.dlpr-m img{width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;object-position:50% 62%;display:block}.dlpr-h img{object-position:66% 45%}.dlpr-h::after{background:linear-gradient(rgba(5,7,13,.55),rgba(5,7,13,.35) 40%,rgba(5,7,13,.55))}}'+
 '@media(prefers-reduced-motion:reduce){.dlpr-h img,.dlpr-p.sk,.dlpr-p.sk i{animation:none}.dlpr-p img{transition:none;transform:none}}');
 var A=['두 사람이 텅 빈 발사대를 바라보는 새벽','발사대에 주황 빛으로 그려진 우주선 설계도','설계도에 우주선의 모습이 입혀지는 장면','불꽃이 튀며 우주선이 조립되는 장면','우주선이 발사되는 장면','우주선이 지구 곁을 도는 장면'];
 function im(i,l){return '<img src="'+B+'proc_'+(i+1)+'.webp" alt="'+A[i]+'"'+(l?' loading="lazy"':'')+'>'}
 var h=document.createElement('div');h.className='dlpr-h';h.innerHTML='<img src="'+U(HP)+'" alt="">';he.insertBefore(h,he.firstChild);
 /* 스크롤을 따라 빛줄기가 올라가며 다음 단계의 우주선이 드러나요 */
 var X=g.parentNode===st?'section[data-screen-label="02 Steps"] aside>div':'',K='cubic-bezier(.2,.7,.2,1)';
 css('@media(min-width:761px){'+X+'{height:min(80vh,780px)!important;top:max(84px,calc((100vh - min(80vh,780px))/2 + 20px))!important;box-sizing:border-box;padding:30px 30px 26px;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;border:1px solid rgba(255,138,0,.22);background:#070b14}'+
 X+'>div:not(.dlpr-p){position:relative;z-index:2}'+X+'>div:nth-child(2)>div>div:first-child{font-size:clamp(84px,7.4vw,128px)!important}'+X+'>div:nth-child(2)>div>div:last-child{margin-top:12px!important;text-shadow:0 2px 14px #05070d}'+X+'>div:nth-child(3){margin-top:auto!important}'+
 X+'>.dlpr-p{position:absolute;inset:0;margin:0;border:0;border-radius:0}'+X+'>.dlpr-p::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(5,7,13,.5),rgba(5,7,13,0) 34%,rgba(5,7,13,0) 74%,rgba(5,7,13,.86))}}'+
 '.dlpr-p img{opacity:1;transform:none;transition:none;will-change:clip-path}'+
 '.dlpr-l{position:absolute;left:0;right:0;height:2px;margin-top:-1px;background:linear-gradient(90deg,rgba(255,150,50,0),#ffb35c 22%,#fff1dc 52%,#ffb35c 80%,rgba(255,150,50,0));box-shadow:0 0 18px 3px rgba(255,138,0,.75),0 0 70px 14px rgba(255,120,10,.35);opacity:0;z-index:1}'+
 '.dlpr-l::before{content:"";position:absolute;left:0;right:0;top:2px;height:90px;background:linear-gradient(rgba(255,150,50,.26),rgba(255,150,50,0))}'+
 '.dlpr-u{position:absolute;z-index:3;right:22px;top:26px;bottom:92px;width:46px;font:600 11px/1 Kanit,Pretendard,sans-serif;letter-spacing:.06em;color:#ffd9ae}.dlpr-u::before{content:"";position:absolute;right:0;top:0;bottom:0;width:9px;background:repeating-linear-gradient(rgba(255,255,255,.34) 0 1px,transparent 1px 2.5%);-webkit-mask-image:linear-gradient(transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(transparent,#000 6%,#000 94%,transparent)}'+
 '.dlpr-u b{position:absolute;right:0;top:100%;white-space:nowrap;font-weight:600;transform:translateY(-50%);padding-right:22px;text-shadow:0 1px 6px #05070d}.dlpr-u b::after{content:"";position:absolute;right:0;top:50%;width:16px;height:2px;margin-top:-1px;background:#ff8a00;box-shadow:0 0 10px #ff8a00}'+
 '.dlpr-m img+img{position:absolute;inset:0}');
 function ease(t){t=t<0?0:t>1?1:t;return t*t*(3-2*t)}
 var arts=[];function list(){arts=[].slice.call(right.children).filter(function(e){return e.tagName==='DIV'&&e.querySelector('article')}).slice(0,6).map(function(e){return e.querySelector('article')})}
 function mob(){arts.forEach(function(a,i){if(a.querySelector('.dlpr-m'))return;var m=document.createElement('div');m.className='dlpr-m';m.innerHTML=(i?im(i-1,1).replace(/alt="[^"]*"/,'alt=""'):'')+im(i,1)+(i?'<div class="dlpr-l"></div>':'');a.insertBefore(m,a.children[1]||null)})}
 var p=document.createElement('div');p.className='dlpr-p';p.innerHTML=A.map(function(_,i){return im(i)}).join('')+'<div class="dlpr-l"></div><i></i><div class="dlpr-u" aria-hidden="true"><b>0%</b></div>';
 var I=[].slice.call(p.querySelectorAll('img')),ln=p.querySelector('.dlpr-l'),pc=p.querySelector('.dlpr-u b'),old=-1,hot=0;
 function line(e,t){e.style.top=(1-t)*100+'%';e.style.opacity=t<=0||t>=1?0:Math.min(1,Math.sin(Math.PI*t)*2.2)}
 function at(){var m=innerHeight*.5,v=0,y=arts.map(function(a){var r=a.getBoundingClientRect();return r.top+Math.min(r.height,360)/2});for(var i=0;i<y.length;i++)if(y[i]<=m)v=i+(i<y.length-1?(m-y[i])/(y[i+1]-y[i]):0);return v}
 function draw(){
  if(!pin.offsetWidth||innerWidth<=760){arts.forEach(function(a,i){var x=a.querySelector('.dlpr-m');if(!x||!i)return;var r=x.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;var t=ease((innerHeight*.56-r.top)/(innerHeight*.34)),b=x.querySelectorAll('img')[1];if(calm)t=1;b.style.clipPath=i===5?'':'inset('+(1-t)*100+'% 0 0 0)';if(i===5)b.style.opacity=t;line(x.querySelector('.dlpr-l'),i===5?0:t)});return}
  var v=at(),n=Math.min(4,Math.floor(v)),t=ease((v-n-.32)/.6);if(calm)t=t>.5?1:0;var k=n+t;if(Math.abs(k-old)<.0005)return;
  I.forEach(function(e,i){var on=i<n?0:i===n?1:i===n+1?t:0;e.style.visibility=on>0?'visible':'hidden';e.style.clipPath=i===n+1&&i<5?'inset('+(1-t)*100+'% 0 0 0)':'none';e.style.opacity=i===5&&n===4?t:1;e.style.transform=i===5&&n===4?'translateY('+(1-t)*-9+'%) scale('+(1.12-.12*t)+')':i===4&&n===4?'translateY('+t*16+'%) scale('+(1+t*.16)+')':'none'});
  line(ln,n<4?t:0);if(old>=0&&old<3.45&&k>=3.45&&!calm&&Date.now()-hot>1500){hot=Date.now();p.classList.remove('sk');void p.offsetWidth;p.classList.add('sk')}
  old=k;pc.style.top=(1-k/5)*100+'%';pc.textContent=Math.round(k/5*100)+'%'}
 function size(){right.style.paddingBottom=innerWidth<=760||!pin.offsetWidth?'':Math.round(innerHeight*.24)+'px';old=-1;draw()}
 function sync(){list();if(!p.isConnected){pin.appendChild(p);old=-1}mob();draw()}
 pin.appendChild(p);sync();size();
 addEventListener('resize',size);addEventListener('load',size);setTimeout(size,1200);
 var k=0;addEventListener('scroll',function(){if(!k){k=1;requestAnimationFrame(function(){k=0;draw()})}},{passive:true});setInterval(sync,500);
 return true}

/* ---------- 비용안내: 상품이 올라갈수록 더 먼 우주로 ---------- */
function price(){
 var S='section[data-screen-label="02 Plans"] article',a='aspect-ratio:1000/482';
 css('section[data-screen-label="01 Pricing Hero"]{padding-bottom:clamp(32px,3.6vw,52px)!important}'+
 S+'{padding-top:clamp(104px,10vw,156px)!important}'+
 S+'::before{content:"";position:absolute;left:0;right:0;top:0;'+a+';background:center/cover no-repeat;pointer-events:none;-webkit-mask-image:linear-gradient(#000 38%,transparent 97%);mask-image:linear-gradient(#000 38%,transparent 97%);filter:brightness(.85) saturate(.9);transition:transform 1.8s cubic-bezier(.2,.7,.2,1),filter 1s;transform-origin:50% 40%}'+
 [1,2,3].map(function(i){return S+':nth-of-type('+i+')::before{background-image:url('+B+'plan_'+i+'.webp)}'}).join('')+
 S+':hover::before,'+S+'[data-lit]::before{transform:scale(1.09);filter:brightness(1.12)}'+
 S+':hover,'+S+'[data-lit]{border-color:rgba(255,138,0,.75)!important}'+
 S+'>div:nth-of-type(2){margin-top:22px!important}'+S+' h2,'+S+'>p{text-shadow:0 1px 10px #000}'+
 /* 폰에서 상품이 위아래로 쌓여 있으니 "옆으로 넘겨 비교하세요" 안내와 점은 감춰요 */
 ['height:6px','height: 6px'].map(function(x){return 'section[data-screen-label="02 Plans"] div:has(>span[style*="'+x+'"]){display:none!important}'}).join('')+
 '@media(prefers-reduced-motion:reduce){'+S+'::before{transition:none;transform:none!important}}');
}
/* 비용안내 "함께 정해요": 빈 칸 대신 사진, 버튼은 한 줄로 */
function talk(){
 var S='section[data-screen-label="04 Consult Form"]',X=S+'>div',G=X+'>div',L=G+'>div:first-child',R=G+'>div:last-child';
 css(X+'{background:linear-gradient(0deg,rgba(5,7,13,.92),rgba(5,7,13,.35) 38%,rgba(5,7,13,0) 60%) border-box,#05070d url('+B+'talk.webp) 50% 40%/cover no-repeat border-box!important;padding:clamp(32px,3.2vw,48px)!important}'+
 G+'{display:block!important}'+L+'{position:static!important}'+L+'>div:last-child{flex-flow:row wrap!important;gap:8px 22px!important;margin-top:18px!important}'+
 R+'{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px!important;margin-top:34px}'+
 R+'>a{padding:14px 18px!important;border-radius:14px!important}'+R+'>a:not(:nth-child(3)){background:rgba(10,12,18,.78)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}'+
 '@media(max-width:760px){'+X+'{background:#0b0d13!important;padding:min(46vw,200px) 20px 22px!important}'+
 X+'::before{content:"";position:absolute;left:0;right:0;top:0;aspect-ratio:5/3;background:url('+B+'talk_s.webp) center/cover no-repeat;-webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent)}'+
 G+'{position:relative}'+R+'{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px!important;margin-top:22px}'+R+'>a{padding:13px 14px!important}'+R+'>a>span:last-child{display:none}'+R+'>a>span>span:last-child{font-size:13px!important}}');
}
/* 폰에는 마우스가 없으니, 화면에 들어온 카드의 사진이 켜져요 */
function priceLit(){
 var c=[].slice.call(document.querySelectorAll('section[data-screen-label="02 Plans"] article')).filter(function(e){return !e.closest('.dl-pre')});if(c.length<3)return false;
 var m=matchMedia('(hover:none),(max-width:760px)'),o=new IntersectionObserver(function(z){z.forEach(function(q){if(q.isIntersecting&&m.matches)q.target.setAttribute('data-lit','');else q.target.removeAttribute('data-lit')})},{rootMargin:'-25% -30% -50% -30%'});
 c.forEach(function(e){o.observe(e)});
 return true}

/* ---------- 문의하기: 우주의 신호를 듣는 안테나 ---------- */
var SG=S?'sig_s.webp':'sig.webp';
function contactCss(){
 var C='section[data-screen-label="02 Channels"]>div>a',H='section[data-screen-label="01 Inquiry Hero"]',M='linear-gradient(#000 78%,transparent)';
 css(H+'>div[aria-hidden]{visibility:hidden}'+
 '.dlct{position:absolute;right:9%;top:64px;width:min(82vw,1240px);aspect-ratio:7/3;pointer-events:none;-webkit-mask-image:'+M+';mask-image:'+M+'}'+
 '.dlct img{display:block;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%,#000 84%,transparent);mask-image:linear-gradient(90deg,transparent,#000 45%,#000 84%,transparent);animation:dlctI 1.6s ease-out both}@keyframes dlctI{from{opacity:0}}'+
 '.dlct i{position:absolute;left:67.8%;top:12.6%;width:0;height:0}.dlct i::before,.dlct i::after{content:"";position:absolute;width:260px;height:260px;margin:-130px;border:1px solid #FFB45E;border-radius:50%;opacity:0;animation:dlctR 4.5s ease-in infinite}.dlct i::after{animation-delay:2.25s}@keyframes dlctR{0%{transform:scale(1);opacity:0}25%{opacity:.34}90%{opacity:.6}100%{transform:scale(.04);opacity:0}}'+
 '@media(min-width:761px){section[data-screen-label="03 Inquiry Form"]>div{overflow:clip!important}}'+
 '@media(max-width:760px){.dlct{left:0;right:0;top:0;width:100%;height:100%;aspect-ratio:auto}.dlct img{object-position:50% 0;filter:brightness(.42);-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,.25),#000 70%);mask-image:linear-gradient(90deg,rgba(0,0,0,.25),#000 70%)}.dlct i{display:none}}'+
 C+'{isolation:isolate}'+C+'::before{content:"";position:absolute;z-index:-1;right:0;top:0;height:100%;width:100%;background:right center/cover no-repeat;pointer-events:none;-webkit-mask-image:linear-gradient(90deg,transparent 30%,#000 64%);mask-image:linear-gradient(90deg,transparent 30%,#000 64%);filter:brightness(.8);transform-origin:80% 60%;transition:transform 1.6s cubic-bezier(.2,.7,.2,1),filter .8s}'+
 [1,2,3].map(function(i){return C+':nth-of-type('+i+')::before{background-image:url('+B+'ch_'+i+'.webp)}'}).join('')+
 C+':hover::before{transform:scale(1.07);filter:brightness(1.25)}'+C+':hover{border-color:rgba(255,138,0,.75)!important}'+
 '@media(max-width:760px){'+C+'::before{right:50px;width:auto;aspect-ratio:800/482;-webkit-mask-image:linear-gradient(90deg,transparent 30%,#000 64%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent 30%,#000 64%,#000 90%,transparent)}}'+
 '@media(prefers-reduced-motion:reduce){.dlct img,.dlct i::before,.dlct i::after{animation:none}}');
}
function contact(){
 var h=[].slice.call(document.querySelectorAll('section[data-screen-label="01 Inquiry Hero"]')).filter(function(e){return !e.closest('.dl-pre')})[0];if(!h)return false;
 var d=document.createElement('div');d.className='dlct';d.innerHTML='<img src="'+B+SG+'" alt=""><i></i>';h.insertBefore(d,h.firstChild);return true}

/* ---------- 상담 신청서: 관제 화면. 필수 칸을 채울수록 빛이 지구에서 달로 날아가요 (보내는 기능은 안 건드려요) ---------- */
function formCss(){
 var F='section[data-screen-label="03 Inquiry Form"]',X=F+'>div',G=X+'>div',I=F+' input,'+F+' textarea',ti=function(a){return I.split(',').map(function(q){return q+a}).join(',')},k='rgba(255,166,77,.75)',c1='linear-gradient('+k+','+k+')';
 css(X+'{border-color:rgba(255,166,77,.2)!important;background:'+[['0 0','26px 1.5px'],['0 0','1.5px 26px'],['100% 0','26px 1.5px'],['100% 0','1.5px 26px'],['0 100%','26px 1.5px'],['0 100%','1.5px 26px'],['100% 100%','26px 1.5px'],['100% 100%','1.5px 26px']].map(function(a){return c1+' '+a[0]+'/'+a[1]+' no-repeat'}).join(',')+',linear-gradient(rgba(130,160,220,.045) 1px,transparent 1px) 0 0/100% 44px,linear-gradient(90deg,rgba(130,160,220,.045) 1px,transparent 1px) 0 0/44px 100%,radial-gradient(90% 60% at 100% 0,rgba(255,138,0,.09),transparent 60%),#070a12!important;border-radius:6px!important}'+
 I+'{background:rgba(9,13,22,.86)!important;border-color:#263047!important;border-radius:8px!important;transition:border-color .3s,box-shadow .3s,background .3s!important}'+
 ti(':focus')+'{border-color:#ff9a2e!important;background:#0c111d!important;box-shadow:0 0 0 3px rgba(255,138,0,.14),0 0 34px rgba(255,138,0,.16)!important}'+
 ti(':not(:placeholder-shown):not(:focus)')+'{border-color:rgba(255,154,46,.5)!important;box-shadow:inset 3px 0 0 #ff8a00!important}'+
 ti('[style*="255, 106, 61"]')+','+ti('[style*="ff6a3d"]')+'{border-color:#ff6a3d!important;box-shadow:0 0 0 3px rgba(255,106,61,.16)!important}'+
 F+' textarea{height:40px;min-height:40px}'+F+' textarea.dlop,'+F+' textarea:not(:placeholder-shown){height:110px}'+
 F+' .dlgo{animation:dlgoP 2.2s ease-in-out infinite}@keyframes dlgoP{0%,100%{box-shadow:0 0 0 0 rgba(255,154,46,.5),0 10px 30px rgba(255,138,0,.25)}60%{box-shadow:0 0 0 15px rgba(255,154,46,0),0 14px 44px rgba(255,138,0,.5)}}'+
 '.dlfm{position:relative;overflow:hidden;margin-top:26px;aspect-ratio:3/2;border:1px solid #232c42;border-radius:8px;background:#05070d url('+B+'route.webp) center/cover no-repeat}.dlfm svg{position:absolute;inset:0;width:100%;height:100%}'+
 '.dlfm .a{fill:none;stroke:rgba(255,226,190,.42);stroke-width:1.2;stroke-dasharray:1 7;stroke-linecap:round}.dlfm .b{fill:none;stroke:#ff9a2e;stroke-width:2;stroke-linecap:round;filter:drop-shadow(0 0 5px #ff8a00);transition:stroke-dashoffset 1.3s cubic-bezier(.3,.7,.2,1)}'+
 '.dlfm .p{fill:#05070d;stroke:rgba(255,226,190,.6);stroke-width:1.2;transition:fill .5s .7s,stroke .5s .7s}.dlfm .p.on{fill:#ff9a2e;stroke:#ffd9a8}'+
 '.dlfm i{position:absolute;left:0;top:0;width:0;height:0;transition:transform 1.3s cubic-bezier(.3,.7,.2,1)}.dlfm i::before{content:"";position:absolute;width:64px;height:64px;margin:-32px;border-radius:50%;background:radial-gradient(closest-side,#fff 5%,#ffcf96 11%,rgba(255,138,0,.5) 26%,rgba(255,138,0,.12) 55%,transparent);animation:dlfmB 2.4s ease-in-out infinite}@keyframes dlfmB{50%{transform:scale(1.3)}}'+
 '.dlfm p{position:absolute;left:0;right:0;bottom:0;margin:0;padding:34px 16px 13px;display:flex;justify-content:space-between;gap:10px;align-items:baseline;font:600 14.5px/1.4 Pretendard,sans-serif;color:#f2f3f6;background:linear-gradient(transparent,rgba(5,7,13,.92))}.dlfm p b,.dlfb b{font:700 14px Kanit,Pretendard,sans-serif;color:#ff9a2e;white-space:nowrap}'+
 '.dlfm.ok::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 83% 21%,rgba(255,190,110,.55),transparent 34%);animation:dlfmO 1.8s ease-out 1.1s both;pointer-events:none}@keyframes dlfmO{0%{opacity:0}30%{opacity:1}100%{opacity:.35}}'+
 '.dlfb{display:none}@media(max-height:800px) and (min-width:761px){.dlfm{aspect-ratio:2/1;margin-top:18px}}'+
 '@media(max-width:760px){'+F+' textarea{height:62px;min-height:62px}.dlfm{display:none}'+X+'{overflow:clip!important}.dlfb{position:sticky;top:64px;z-index:5;display:block;margin:-10px -18px -8px;padding:11px 18px 13px;background:#070a12;box-shadow:0 -19px 0 #070a12;border-bottom:1px solid #1f2940}.dlfb p{display:flex;justify-content:space-between;margin:0 0 9px;font:600 14px/1.4 Pretendard,sans-serif;color:#e8eaf0}.dlfb u{display:block;position:relative;height:2px;border-radius:2px;background:#26304a}.dlfb u s{position:absolute;left:0;top:0;height:2px;width:0;border-radius:2px;background:linear-gradient(90deg,rgba(255,138,0,.25),#ff9a2e);transition:width 1s cubic-bezier(.3,.7,.2,1)}.dlfb u s::after{content:"";position:absolute;right:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:#fff1dc;box-shadow:0 0 12px 4px rgba(255,138,0,.8)}}'+
 '@media(prefers-reduced-motion:reduce){'+F+' .dlgo,.dlfm i::before,.dlfm.ok::after{animation:none}}');
}
function form(){
 var h=[].slice.call(document.querySelectorAll('section[data-screen-label="03 Inquiry Form"]')).filter(function(e){return !e.closest('.dl-pre')})[0];if(!h||!h.querySelector('textarea'))return false;
 var L=h.firstElementChild.firstElementChild.firstElementChild,P='M78 193C112 118 196 170 246 112S306 60 325 55',m=document.createElement('div'),b=document.createElement('div'),last='';
 m.className='dlfm';m.setAttribute('aria-hidden','true');m.innerHTML='<svg viewBox="0 0 390 260" preserveAspectRatio="xMidYMid slice"><path class="a" d="'+P+'"/><path class="b" d="'+P+'"/></svg><i></i><p><span></span><b></b></p>';
 b.className='dlfb';b.setAttribute('role','status');b.innerHTML='<p><span></span><b></b></p><u><s></s></u>';
 var sv=m.querySelector('svg'),w=m.querySelector('.b'),li=m.querySelector('i'),len=0,dots=[];
 function put(){if(!m.isConnected&&L.isConnected)L.appendChild(m);var t=h.querySelector('input');if(t){var R=t.closest('label').parentNode.parentNode;if(b.parentNode!==R)R.insertBefore(b,R.firstChild)}}
 function mark(){if(len||!m.offsetWidth)return;len=w.getTotalLength();w.style.strokeDasharray=len;w.style.strokeDashoffset=len;for(var i=1;i<5;i++){var q=w.getPointAtLength(len*i/4),e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('cx',q.x);e.setAttribute('cy',q.y);e.setAttribute('r',4);e.setAttribute('class','p');sv.appendChild(e);dots.push(e)}}
 function up(force){put();mark();
  var sent=!h.querySelector('textarea')&&/접수되었습니다/.test(h.textContent),i=h.querySelectorAll('input'),t=h.querySelector('textarea'),bt=[].slice.call(h.querySelectorAll('button')),ag=bt.filter(function(e){return /개인정보/.test(e.textContent)})[0],go=bt.filter(function(e){return /상담 신청하기/.test(e.textContent)})[0];
  var n=sent?4:[i[0]&&i[0].value.trim(),i[1]&&i[1].value.trim(),t&&t.value.trim(),ag&&/✓/.test(ag.textContent)].filter(Boolean).length;
  if(go)go.classList.toggle('dlgo',n===4);
  var k=n+'|'+sent+'|'+m.offsetWidth;if(k===last&&!force)return;last=k;
  var tx=sent?'디자인랩스에 잘 도착했어요':n===4?'보낼 준비가 됐어요':n?'필수 항목을 채우는 중이에요':'한 칸씩 편하게 적어주세요',c1=sent?'도착':'필수 '+n+' / 4';
  [m,b].forEach(function(e){e.querySelector('span').textContent=tx;e.querySelector('b').textContent=c1});b.querySelector('s').style.width=n*25+'%';m.classList.toggle('ok',sent);
  if(len){w.style.strokeDashoffset=len*(1-n/4);dots.forEach(function(e,j){e.classList.toggle('on',j<n)});var q=w.getPointAtLength(len*n/4),z=Math.max(m.clientWidth/390,m.clientHeight/260);li.style.transform='translate('+((m.clientWidth-390*z)/2+q.x*z)+'px,'+((m.clientHeight-260*z)/2+q.y*z)+'px)'}}
 h.addEventListener('focusin',function(e){if(e.target.tagName==='TEXTAREA')e.target.classList.add('dlop')});
 h.addEventListener('input',function(){up()});h.addEventListener('click',function(){setTimeout(up,60);setTimeout(up,400)});addEventListener('resize',function(){up(true)});
 new MutationObserver(function(){up()}).observe(h.firstElementChild,{childList:true,subtree:true});up();return true}

/* ---------- 칼럼: 출발 전에 별 지도를 보는 우주인(목록만), 배경은 다른 페이지와 같은 밤하늘색 ---------- */
var MP=S?'map_s.webp':'map.webp',LIST=!/bmode=/.test(location.search);
function columnCss(){css('html{overflow-x:visible!important}body{overflow-x:clip!important;overflow-y:visible!important}html,body,.section_wrap,.section_wrap .doz_row,#dl-post-hero{background-color:#05070d!important}'+(LIST?'#dl-board{min-height:clamp(458px,calc(158px + 34.4vw),686px)}@media(max-width:760px){#dl-board{min-height:calc(max(296px,82vw - 2px) + 216px)}}@media(max-width:399px){#dl-board{min-height:537px}}':''))}
function column(){
 var b=document.querySelector('#dl-board'),r=b&&b.shadowRoot;if(!r||!r.querySelector('.dl-hdr'))return false;
 var H='section[data-screen-label="Board Hero"]',t=document.createElement('style');
 /* 예전 노란 카톡 버튼은 새 문의 버튼과 겹쳐서 숨겨요 */
 t.textContent='.dl-float{display:none!important}@media(max-width:760px){.dl-hdr{height:47px!important;justify-content:flex-start!important}.dl-hdr .dl-cta-pill.m{margin-left:auto!important;margin-right:33px!important}'+
 '.bd-burger{position:relative;width:46px;height:46px;border:1px solid #444!important;border-radius:50%;background:rgba(5,7,13,.5)!important;align-items:center;justify-content:center;gap:4.5px!important;padding:0!important}.bd-burger span{width:12.5px!important;height:1.5px!important;border-radius:2px}.bd-burger span:nth-child(3){display:none!important}}.dl-body,.dl-body>div,.dl-hdr{background:#05070d!important}'+H+'{background-color:#05070d!important}'+(LIST?H+'{background-image:none!important}'+H+'>div[aria-hidden]{display:none}'+
 H+'::before{content:"";position:absolute;top:84px;right:max(0px,calc((100vw - 1500px)/2));width:min(82vw,1240px);aspect-ratio:7/3;background:url('+U(MP)+') center/cover no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent,#000 50%,#000 88%,transparent),linear-gradient(#000 82%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,#000 50%,#000 88%,transparent),linear-gradient(#000 82%,transparent);mask-composite:intersect}'+
 /* 폰: 우주인 얼굴과 지도는 위에 밝게, 글씨는 그 아래 어두운 곳에. 메뉴와 글씨 크기는 다른 페이지와 똑같이 */
 '@media(max-width:760px){'+H+'{padding:max(296px,calc(82vw - 2px)) 20px 44px!important}'+H+'>div>div:first-child{margin-bottom:16px!important}'+H+' h1{font-family:Pretendard,sans-serif!important;font-size:30px!important;font-weight:600!important;line-height:1.28!important;letter-spacing:-.02em!important;color:#fff8ee!important}'+H+' p{margin-top:16px!important;font-size:14px!important;line-height:1.65!important;color:#c9ccd3!important}'+
 H+'::before{top:47px;left:0;right:0;width:100%;height:auto;aspect-ratio:740/858;background:linear-gradient(rgba(5,7,13,.12) 0 44%,rgba(5,7,13,.8) 60%,rgba(5,7,13,.86)),url('+U(MP)+') 50% 0/100% auto no-repeat;-webkit-mask-image:linear-gradient(#000 74%,transparent);mask-image:linear-gradient(#000 74%,transparent)}}':'');
 r.appendChild(t);new MutationObserver(function(){if(!t.isConnected)r.appendChild(t)}).observe(r,{childList:true});return true}

/* ---------- 칼럼 카드(폰): 맨 위 글은 넓게, 나머지는 사진 톤을 맞추고 제목은 아래 어두운 자리에. 새 글은 원래 사진 그대로 나와요 ---------- */
function cardCss(){css('@media(max-width:760px){#dl-colgrid{margin:8px -11px 40px!important}#dl-colgrid a.dlc-cc{background:#07090f!important;border-color:#232838!important}#dl-colgrid a.dlc-cc .dlc-vis{aspect-ratio:3/4!important;background:#07090f!important}'+
 '#dl-colgrid .dlc-img{height:auto!important;bottom:auto!important;aspect-ratio:1;object-position:50% 0}#dl-colgrid .dlc-hasimg::after{background:linear-gradient(rgba(7,9,15,0) 34%,rgba(7,9,15,.82) 58%,#07090f 74%)!important}'+
 '#dl-colgrid a.dlc-cc:is(:first-child,:last-child:nth-child(even)){grid-column:1/-1}#dl-colgrid a.dlc-cc:is(:first-child,:last-child:nth-child(even)) .dlc-vis{aspect-ratio:1.18!important}#dl-colgrid a.dlc-cc:is(:first-child,:last-child:nth-child(even)) .dlc-img{aspect-ratio:1.36;object-position:50% 12%}#dl-colgrid a.dlc-cc:is(:first-child,:last-child:nth-child(even)) .dlc-hasimg::after{background:linear-gradient(rgba(7,9,15,0) 58%,rgba(7,9,15,.86) 78%,#07090f 88%)!important}#dl-colgrid a.dlc-cc:is(:first-child,:last-child:nth-child(even)) .dlc-vt2{left:16px!important;right:16px!important;bottom:16px!important}}')}
/* PC: 맨 위 글은 두 칸을 쓰고, 마지막 줄이 비면 끝 카드가 넓어져서 빈칸이 안 생겨요 */
function cardPc(){var F='#dl-colgrid a.dlc-cc:first-child',Y='#dl-colgrid a.dlc-cc:last-child:nth-child(3n)',Z='#dl-colgrid a.dlc-cc:last-child:nth-child(3n+1):not(:first-child)';
 css('@media(min-width:1024px){#dl-colgrid a.dlc-cc{background:#07090f!important;border-color:#232838}#dl-colgrid a.dlc-cc .dlc-vis{background:#07090f!important;aspect-ratio:6/7!important}#dl-colgrid .dlc-img{height:auto!important;bottom:auto!important;aspect-ratio:1;object-position:50% 0}#dl-colgrid .dlc-hasimg::after{background:linear-gradient(rgba(7,9,15,0) 42%,rgba(7,9,15,.8) 70%,#07090f 84%)!important}#dl-colgrid a.dlc-cc:hover .dlc-img{transform:scale(1.04)}'+
 F+','+Z+'{grid-column:span 2}'+Y+'{grid-column:1/-1}'+F+' .dlc-vis,'+Z+' .dlc-vis{aspect-ratio:auto!important;flex:1}'+Y+' .dlc-vis{aspect-ratio:auto!important;height:440px}'+
 F+' .dlc-img{height:112%!important;aspect-ratio:auto;object-position:50% 0}'+F+' .dlc-hasimg::after{background:linear-gradient(rgba(7,9,15,0) 52%,rgba(7,9,15,.85) 78%,#07090f 90%)!important}'+
 Z+' .dlc-img,'+Y+' .dlc-img{height:100%!important;aspect-ratio:auto;object-position:50% 45%}}')}
function cards(){var g=document.querySelector('#dl-colgrid'),m=g&&g.querySelectorAll('.dlc-img');if(!m||!m.length)return false;
 [].forEach.call(m,function(i){var k=(i.getAttribute('src')||'').match(/\/col_(company|dental|choose|pick7|med|plat|period|aivid|981|978|975|970)\.webp/);if(k)i.src=B+(S?'cc_'+({dental:'dental2',970:'970b'}[k[1]]||k[1]):'cp_'+(k[1]==='company'?'company3':k[1]))+'.webp'});return true}

/* ---------- 모든 페이지 아래 칼럼 카드 줄: 칼럼 페이지와 같은 사진으로 ---------- */
function relCss(){css('#dl-relcol a.k{background:#07090f!important;border-color:#232838}#dl-relcol.home a.k img{height:auto!important;bottom:auto!important;aspect-ratio:1;object-position:50% 0}#dl-relcol.home a.k::after{background:linear-gradient(rgba(7,9,15,.88),rgba(7,9,15,.72) 13%,rgba(7,9,15,0) 26% 40%,rgba(7,9,15,.8) 64%,#07090f 80%)!important}'+
 '#dl-relcol:not(.home) a.k img{object-position:50% 32%}#dl-relcol:not(.home) a.k::after{background:linear-gradient(rgba(7,9,15,.05),rgba(7,9,15,.5) 45%,rgba(7,9,15,.93))!important}')}
function rel(){var m=document.querySelectorAll('#dl-relcol a.k img');if(!m.length)return false;
 [].forEach.call(m,function(i){var k=(i.getAttribute('src')||'').match(/\/col_(company|dental|choose|pick7|med|plat|period|aivid|981|978|975|970|934)\.webp/);if(k)i.src=B+({company:'ck_company',970:'cc_970b',dental:S?'cc_dental2':'cp_dental'}[k[1]]||(S?'cc_':'cp_')+k[1])+'.webp'});return true}

/* ---------- 칼럼 글 첫 화면: 카드와 같은 사진을 위(폰)·오른쪽(PC)에. 목록에 없는 새 글은 원래대로 ---------- */
var PI={176047915:'dental',176047925:'company3',176003161:'choose',176003134:'pick7',175926981:'981',175926978:'978',175926975:'975',175926970:'970',175926934:'934',175945731:'med',175945719:'plat',175945713:'period',175945706:'aivid'}[(location.search.match(/idx=(\d+)/)||[])[1]];
function postCss(){document.documentElement.classList.add('dlph');css('#dl-post-hero .dlpi{position:absolute;pointer-events:none;overflow:hidden}#dl-post-hero .dlpi img{display:block;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;animation:dlpiI .8s ease-out both}@keyframes dlpiI{from{opacity:0}}'+
 '@media(max-width:760px){.dlph #dl-post-hero{padding-top:258px!important}#dl-post-hero .dlpi{left:0;right:0;top:47px;height:92vw;-webkit-mask-image:linear-gradient(#000 42%,rgba(0,0,0,.2) 68%,transparent 96%);mask-image:linear-gradient(#000 42%,rgba(0,0,0,.2) 68%,transparent 96%)}#dl-post-hero .dlc-back{margin-bottom:22px!important;text-shadow:0 1px 8px #000}#dl-post-hero .dlc-bg{display:none}}'+
 '@media(min-width:761px){#dl-post-hero .dlpi{right:0;top:0;bottom:0;width:min(56%,860px);-webkit-mask-image:linear-gradient(90deg,transparent,rgba(0,0,0,.35) 34%,#000 66%),linear-gradient(#000 72%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,rgba(0,0,0,.35) 34%,#000 66%),linear-gradient(#000 72%,transparent);mask-composite:intersect}#dl-post-hero .dlpi img{filter:brightness(.9)}#dl-post-hero .dlc-bg{display:none}}')}
function post(){var h=document.querySelector('#dl-post-hero');if(!h||!h.querySelector('h1'))return false;var d=document.createElement('div');d.className='dlpi';var n='cp_'+PI+'.webp',e=window.__dlH; /* 머리말에서 미리 불러둔 사진이 있으면 그걸 그대로 써요(두 번 받지 않게) */
 d.innerHTML='<img src="'+(e&&e.n===n?e.u:B+n)+'" alt="" fetchpriority="high">';h.insertBefore(d,h.firstChild);return true}
/* 글 아래 "전체 보기" 링크: 무엇의 전체인지 구글도 알 수 있게 "칼럼 전체 보기"로 */
function more(){var a=document.querySelector('.dlc-hd a[href="/column"]');if(!a)return false;if(a.textContent.trim()!=='전체 보기')return true;
 /* 폰은 자리가 좁아 눈에는 "전체 보기"만 보이고, 화면 읽어주는 기능과 구글에는 "칼럼 전체 보기"로 읽혀요 */
 css('.dlc-hd a[href="/column"]{white-space:nowrap}@media(max-width:767px){.dl-mw{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}');
 var i=document.createElement('span');i.className='dl-mw';i.textContent='칼럼 ';a.insertBefore(i,a.firstChild);return true}
/* 요약 첫머리에 "한눈에 보는 답"이 본문과 붙어 나오는 것 고치기 */
function sum(){var p=document.querySelector('#dl-post-hero .dlc-sum');if(!p)return false;p.textContent=p.textContent.replace(/^\s*한눈에 보는 답\s*[:：]?\s*/,'');return true}

/* ---------- 메인: 6단계 뒤 발사대, "잘 맞을까요" 도킹, "제대로 시작하세요" 첫걸음, 회색 카드 색 맞추기 ---------- */
function mainCss(){
 var P='#dlm #dlm-process',F='#dlm #dlm-fit .fbox',T='#dlm #dlm-start .rbt',u=function(n){return 'url('+B+n+'.webp)'};
 css('#dlm .why .card,#dlm .qk{background:#0d1119!important;border-color:#232838!important}#dlm .qk:hover{background:#131926!important;border-color:rgba(255,138,0,.5)!important}'+
 P+'{isolation:isolate}'+P+'::before{content:"";position:absolute;z-index:-1;inset:0;background:58% 30%/cover no-repeat;opacity:.62;-webkit-mask-image:linear-gradient(transparent,#000 16%,#000 55%,transparent 97%);mask-image:linear-gradient(transparent,#000 16%,#000 55%,transparent 97%);pointer-events:none}'+
 P+'[data-bg]::before{background-image:'+u('pad')+'}'+
 F+'{isolation:isolate;background:#080b13!important}'+F+' .orb{display:none!important}'+
 F+'::before{content:"";position:absolute;z-index:-1;left:0;right:0;top:0;aspect-ratio:7/3;background:center/cover no-repeat;filter:brightness(.82);-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent);pointer-events:none}'+
 '#dlm #dlm-fit[data-bg] .fbox::before{background-image:'+u(S?'dock_s':'dock')+'}'+
 F+' .fb{background:rgba(14,18,28,.86)!important;border-color:#262c3d!important}'+F+' .fb:hover{border-color:rgba(255,138,0,.55)!important}'+
 T+'>*{display:none!important}'+T+'{width:116%!important;max-width:none!important;margin:-20px 0 -20px -14%!important;aspect-ratio:1080/869!important;background:center/cover no-repeat;-webkit-mask-image:radial-gradient(closest-side,#000 42%,rgba(0,0,0,.72) 62%,rgba(0,0,0,.25) 82%,transparent);mask-image:radial-gradient(closest-side,#000 42%,rgba(0,0,0,.72) 62%,rgba(0,0,0,.25) 82%,transparent)}'+
 '#dlm #dlm-start[data-bg] .rbt{background-image:'+u('start')+'}'+
 '@media(max-width:899px){'+T+'{width:min(100%,440px)!important;margin:-10px auto!important}}'+
 '@media(max-width:760px){'+P+'::before{inset:0 0 auto;height:260px;background-position:66% 30%;opacity:.5}'+F+'{padding-top:178px!important}'+F+'::before{aspect-ratio:760/404}'+F+' .fb{padding-right:42px!important}'+F+' .fb b{font-size:13px!important;letter-spacing:-.05em!important}'+F+' .fb .fc{top:0!important;bottom:0!important;right:12px!important;margin:auto 0!important}}');
}
/* 메인 움직임: 발사대 조명이 숨 쉬고, 두 우주선이 다가와 붙고, 문밖 빛으로 천천히 들어가요 */
function mainMove(){
 var P='#dlm #dlm-process',F='#dlm #dlm-fit',T='#dlm #dlm-start .rbt',J=S?'54.2%':'75.4%',Y=S?'52%':'39.5%',R=S?'45.8%':'24.6%',E='cubic-bezier(.3,.05,.15,1)',D=function(n){return 'url('+B+n+'.webp)'};
 css(P+'::before{animation:dlmP 9s ease-in-out infinite alternate}@keyframes dlmP{from{opacity:.42;transform:scale(1)}to{opacity:.74;transform:scale(1.045)}}'+
 P+'{overflow:hidden}'+
 F+' .fbox::after{content:"";position:absolute;z-index:-1;left:0;right:0;top:0;aspect-ratio:'+(S?'760/404':'7/3')+';background:center/cover no-repeat;filter:brightness(.82);-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent);pointer-events:none}'+
 F+'[data-bg] .fbox::after{background-image:'+D(S?'dock_s':'dock')+'}'+
 F+' .fbox{background:linear-gradient(#04060a,#05070c 34%,#080b13 62%)!important}'+F+' .fbox::before{z-index:-2;clip-path:inset(0 '+R+' 0 0);transform:translateX(-3.6%);transition:transform 3.4s '+E+'}'+
 F+' .fbox::after{z-index:-2;clip-path:inset(0 0 0 '+J+');transform:translateX(5%);transition:transform 3.4s '+E+'}'+
 F+'[data-on] .fbox::before{transform:translateX(.35%)}'+F+'[data-on] .fbox::after{transform:translateX(-.45%)}'+
 F+' .fbox .orb{display:block!important;z-index:-1;left:0;right:0;top:0;width:auto;aspect-ratio:'+(S?'760/404':'7/3')+'}'+F+' .fbox .orb>*{display:none}'+
 F+' .fbox .orb::before{content:"";position:absolute;left:'+J+';top:'+Y+';width:26%;aspect-ratio:1;margin:-13% 0 0 -13%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,196,120,.95),rgba(255,138,0,.38) 28%,rgba(255,138,0,0));mix-blend-mode:screen;opacity:.12;transform:scale(.4)}'+
 F+'[data-on] .fbox .orb::before{animation:dlmD 2.4s ease-out 2.7s both,dlmG 4s ease-in-out 5.1s infinite alternate}@keyframes dlmD{0%{opacity:.12;transform:scale(.4)}22%{opacity:1;transform:scale(1.25)}100%{opacity:.4;transform:scale(.7)}}@keyframes dlmG{from{opacity:.4;transform:scale(.7)}to{opacity:.62;transform:scale(.82)}}'+
 '#dlm #dlm-start[data-bg] .rbt{background-image:none!important;overflow:hidden}'+
 T+'::before{content:"";position:absolute;inset:0;background:center/cover no-repeat;transform-origin:50% 46%;animation:dlmS 14s ease-in-out infinite alternate}#dlm #dlm-start[data-bg] .rbt::before{background-image:'+D('start')+'}@keyframes dlmS{from{transform:scale(1)}to{transform:scale(1.16)}}'+
 T+'::after{content:"";position:absolute;left:30%;top:8%;width:62%;height:62%;background:radial-gradient(closest-side,rgba(255,206,140,.6),rgba(255,160,60,.18) 50%,rgba(255,160,60,0));mix-blend-mode:screen;animation:dlmL 5s ease-in-out infinite alternate}@keyframes dlmL{from{opacity:.1}to{opacity:.75}}'+
 '@media(prefers-reduced-motion:reduce){'+P+'::before,'+T+'::before,'+T+'::after,'+F+'[data-on] .fbox .orb::before{animation:none}'+F+' .fbox::before,'+F+' .fbox::after{transition:none;transform:none}}');
}
/* 메인 폰: "제대로 시작하세요" 구간을 한 화면 안으로. 사진 위에 제목을 얹고 바로가기는 납작하게 */
function mainShort(){
 var Z='#dlm #dlm-start',M='linear-gradient(transparent,#000 16%,#000 50%,rgba(0,0,0,.35) 76%,transparent)';
 css('@media(max-width:760px){'+Z+'{padding-top:20px!important;padding-bottom:40px!important}'+Z+' .stt-g{display:block!important}'+
 Z+' .rbt{width:calc(100% + 44px)!important;max-width:none!important;margin:0 -22px!important;aspect-ratio:375/268!important;-webkit-mask-image:'+M+';mask-image:'+M+'}'+
 Z+' .stt-tx{position:relative;z-index:1;margin-top:-72px}'+Z+' .stt-tx .h2{margin-top:12px!important}'+Z+' .stt-tx p{margin-top:12px!important;font-size:14.5px!important;line-height:1.65!important}'+
 Z+' .qg{margin-top:20px!important;gap:8px!important}'+Z+' .qk{flex-direction:row!important;align-items:center!important;gap:10px;padding:10px 12px!important;border-radius:14px!important}'+
 Z+' .qk .qi{flex:none;width:32px!important;height:32px!important;border-radius:9px!important;font-size:14px!important}'+Z+' .qk .qr{flex:1;min-width:0;margin:0!important;gap:4px!important}'+Z+' .qk .qr b{font-size:14px!important;white-space:nowrap;letter-spacing:-.04em}'+Z+' .qk p{display:none!important}'+
 Z+' .cta{margin-top:12px!important}}');
}
/* 메인 "카카오톡 상담" 버튼: 문의하기 대신 카카오톡 채팅으로 바로 */
function mainKakao(){var a=[].slice.call(document.querySelectorAll('#dlm-start a.qk')).filter(function(e){return /카카오톡/.test(e.textContent)});if(!a.length)return false;
 a.forEach(function(e){e.href='https://pf.kakao.com/_hLxhWX/chat';e.target='_blank';e.rel='noopener'});return true}
/* 메인 "계속 쓰이는 홈페이지": 영화 포스터 같은 카드 네 장, 폰은 옆으로 넘기기 */
function whyCss(){
 var W='html #dlm .why',K=W+' .cards .cw .card';
 css(W+'{padding-top:clamp(56px,8vw,120px)!important;padding-bottom:clamp(48px,7vw,104px)!important}'+W+' .why-g{gap:clamp(22px,3vw,48px)!important}'+W+' .why-ex p{text-wrap:balance;word-break:keep-all}'+
 K+'{display:block!important;height:auto!important;aspect-ratio:3/4.15;padding:0!important;border:1px solid #232838!important;border-radius:22px!important;overflow:hidden!important;background:#07090f!important}'+K+':hover{border-color:rgba(255,138,0,.7)!important}'+
 K+' .im{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;background:none!important}'+K+' .im img{display:none!important}'+
 K+' .im>div{background:center top/cover no-repeat;animation:dlmW 16s ease-in-out infinite alternate;filter:brightness(1);transition:filter .7s!important}@keyframes dlmW{from{transform:scale(1)}to{transform:scale(1.09)}}'+
 W+' .cw:nth-child(even) .card .im>div{animation-direction:alternate-reverse}'+K+':hover .im>div{filter:brightness(1.08)}'+
 K+' .im>span{opacity:1!important;background:linear-gradient(rgba(5,7,12,0) 30%,rgba(5,7,12,.62) 46%,rgba(5,7,12,.93) 58%,rgba(5,7,12,.98) 80%)!important}@media(min-width:1200px){'+K+' .im>span{background:linear-gradient(rgba(5,7,12,0) 42%,rgba(5,7,12,.6) 58%,rgba(5,7,12,.94) 70%,rgba(5,7,12,.98) 88%)!important}}'+
 [1,2,3,4].map(function(i){return W+'[data-bg] .cw:nth-child('+i+') .card .im>div{background-image:url('+B+'why_'+i+'.webp)}'}).join('')+
 K+' .bd{position:absolute!important;left:0;right:0;bottom:0;padding:clamp(20px,1.7vw,30px)!important}'+K+' h3{margin-top:8px!important}'+K+' p{margin-top:10px!important;padding:0!important;line-height:1.62!important}'+
 '@media(min-width:1024px){'+W+' .cards{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:18px!important}'+K+' h3{font-size:clamp(17px,1.4vw,23px)!important}'+K+' p{font-size:15px!important}}'+
 '@media(max-width:767px){'+W+' .cards{display:grid!important;grid-template-columns:repeat(4,76%)!important;gap:12px!important;overflow-x:auto!important;overflow-y:hidden!important;margin:0 -22px!important;padding:2px 22px 6px!important;scroll-padding:0 22px!important;scrollbar-width:none}'+W+' .cards::-webkit-scrollbar{display:none}'+
 K+' .bd{padding:18px!important}'+K+' h3{font-size:min(18px,4.4vw)!important;letter-spacing:-.035em!important;white-space:nowrap;gap:8px!important;margin:0!important}'+K+' p{font-size:13.5px!important;margin-top:8px!important}}'+
 '@media(prefers-reduced-motion:reduce){'+K+' .im>div{animation:none}}');
}
function whyBg(){var w=document.querySelector('#dlm .why');if(!w)return false;
 /* 카드 네 장의 POINT 줄과 제목, 설명이 같은 높이에서 시작하게 */
 var ww=0;function row(){var c=[].slice.call(w.querySelectorAll('.cards .card .bd'));['h3',''].forEach(function(q){var e=c.map(function(b){return q?b.querySelector(q):b}).filter(Boolean);e.forEach(function(x){x.style.minHeight=''});var h=Math.max.apply(0,e.map(function(x){return x.offsetHeight}));if(h>0)e.forEach(function(x){x.style.setProperty('min-height',h+'px','important')})})}
 row();[900,2700,5000].forEach(function(t){setTimeout(row,t)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(row);addEventListener('resize',function(){if(innerWidth!==ww){ww=innerWidth;row()}});
 var o=new IntersectionObserver(function(z){z.forEach(function(q){if(q.isIntersecting){w.setAttribute('data-bg','');o.disconnect()}})},{rootMargin:'300px 0px'});o.observe(w);return true}
function mainOn(){var f=document.querySelector('#dlm-fit .fbox');if(!f)return false;
 new IntersectionObserver(function(z){z.forEach(function(q){var e=document.getElementById('dlm-fit');if(q.isIntersecting&&q.intersectionRatio>=.3)e.setAttribute('data-on','');else if(!q.isIntersecting)e.removeAttribute('data-on')})},{threshold:[0,.3]}).observe(f);return true}

/* 사진은 그 구간 가까이 내려왔을 때만 받아서 첫 화면 속도를 지켜요 */
function mainBg(){
 var e=['dlm-process','dlm-fit','dlm-start'].map(function(i){return document.getElementById(i)});if(!e[0]||!e[1]||!e[2])return false;
 var o=new IntersectionObserver(function(z){z.forEach(function(q){if(q.isIntersecting){q.target.setAttribute('data-bg','');o.unobserve(q.target)}})},{rootMargin:'900px 0px'});
 e.forEach(function(x){o.observe(x)});return true}

/* ---------- 서브페이지 끝: 칼럼은 납작하게, 마지막은 메인처럼 지구 ---------- */
var SUB=/^\/(about|services|portfolio|process|pricing|web-design|ai-visual|ux-design|branding|maintenance|seo|hospital|company|landing)\/?$/.test(path);
function endCss(){
 var C='html #dl-relcol',N='.dlend';earthCss();
 css(C+'{padding-top:clamp(40px,4vw,60px)!important;padding-bottom:clamp(24px,2.4vw,36px)!important;background:none!important;border-top:1px solid #151a28}'+C+' .bgw{display:none!important}'+
 C+' .top{align-items:center!important;margin-bottom:20px!important;gap:12px!important}'+C+' .eb{margin-bottom:8px!important}'+C+' h2{font-size:clamp(19px,1.9vw,28px)!important;line-height:1.35!important}'+
 C+' .ar{width:42px!important;height:42px!important}'+C+' .all{height:42px!important;font-size:14px!important;padding:0 18px!important}'+C+' .g{gap:16px!important}'+
 C+' a.k{flex-basis:clamp(240px,22vw,320px)!important;aspect-ratio:16/10!important;border-radius:16px!important}'+C+' a.k .n{display:none}'+C+' a.k .t{left:18px;right:18px;bottom:16px;font-size:15.5px!important;line-height:1.4!important}'+C+' a.k .t:after{display:none!important}'+
 N+'{position:relative;overflow:hidden;color:#fff;text-align:center;padding-top:clamp(60px,6.6vw,110px)}'+N+' .dlsp-e{width:100%;left:0;margin:0 0 -4vw;aspect-ratio:2560/1097}'+
 N+'-t{position:absolute;z-index:2;left:20px;right:20px;top:clamp(26px,2.6vw,46px)}'+N+'-t small{display:block;font:600 12.5px Kanit,Pretendard,sans-serif;letter-spacing:.28em;color:#ff8a00}'+
 N+'-t h2{margin:12px 0 0;font:700 clamp(25px,2.9vw,46px)/1.3 Pretendard,sans-serif;letter-spacing:-.03em;color:#fff}'+N+'-t h2 b{font-weight:700;color:#ff8a00}@media(min-width:761px){'+N+'-t h2 br{display:none}'+N+'-t h2 b,'+C+' h2 em{margin-left:.28em}'+C+' h2 br{display:none}}'+
 N+'-t a{display:inline-flex;align-items:center;gap:10px;height:50px;margin-top:20px;padding:0 28px;border-radius:99px;background:#ff8a00;color:#111!important;font:700 16px Pretendard,sans-serif;text-decoration:none;transition:transform .3s,box-shadow .3s}'+N+'-t a:hover{transform:translateY(-3px);box-shadow:0 12px 34px rgba(255,138,0,.4)}'+
 '@media(max-width:760px){'+C+' .ctl .ar{display:none!important}'+C+' .all{height:34px!important;font-size:13px!important;padding:0 14px!important}'+C+' .eb{display:none!important}'+C+' .top{flex-wrap:nowrap!important}'+C+' h2{font-size:17px!important}'+C+' a.k{flex-basis:62%!important}'+C+' a.k .t{font-size:14px!important;left:14px;right:14px;bottom:13px}'+
 N+'{padding-top:0}'+N+'-t{position:relative;top:0;left:0;right:0;padding-top:34px}'+N+' .dlsp-e{width:210vw;margin:-26px 0 -34px -51.2vw}}');
}
function endPage(){
 var r=document.getElementById('dl-relcol'),f=r&&r.nextElementSibling;if(!f||f.tagName!=='FOOTER')return false;if(document.querySelector('.dlend'))return true;
 var d=document.createElement('section');d.className='dlend';d.innerHTML='<div class="dlend-t"><small>LET\'S BUILD TOGETHER</small><h2>다음 홈페이지<br><b>디자인랩스와 시작하세요</b></h2><a href="/contact">프로젝트 문의하기 →</a></div>';
 d.appendChild(mk());f.parentNode.insertBefore(d,f);return true}

/* ---------- 서비스: 여섯 구역이 한 몸인 우주정거장 / 포트폴리오: 저마다 다른 빛의 별을 보는 우주인 ---------- */
var HERO=/^\/services\/?$/.test(path)?'svc_hero':/^\/portfolio\/?$/.test(path)?'work_hero':'',HS=HERO+(S?'_s':'')+'.webp';
var HL=HERO==='svc_hero'?'01 Service Hero':'01 Portfolio Hero';
function heroCss(){
 var H='section[data-screen-label="'+HL+'"]',G='linear-gradient(90deg,transparent 26%,#000 46%,#000 90%,transparent)',V='linear-gradient(#000 76%,transparent)';
 css(H+'>div[aria-hidden],'+H+'>div:not(.dlhr):not([style*="max-width"]){visibility:hidden}'+
 '.dlhr{position:absolute;top:66px;right:max(0px,calc((100% - 1560px)/2));width:min(84vw,1280px);aspect-ratio:7/3;pointer-events:none;-webkit-mask-image:'+V+';mask-image:'+V+'}'+
 '.dlhr>div{position:absolute;inset:0;-webkit-mask-image:'+G+';mask-image:'+G+'}'+
 '.dlhr img{display:block;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;transform-origin:72% 50%;animation:dlhrI .5s ease-out both,dlhrZ 16s cubic-bezier(.2,.6,.3,1) both}@keyframes dlhrI{from{opacity:0}}@keyframes dlhrZ{from{transform:scale(1.07)}}'+
 '.dlhr i{position:absolute;width:150px;height:150px;margin:-75px;border-radius:50%;background:radial-gradient(closest-side,var(--k),transparent);mix-blend-mode:screen;opacity:0;animation:dlhrS 6s ease-in-out infinite}@keyframes dlhrS{0%,100%{opacity:.08;transform:scale(.6)}50%{opacity:.75;transform:scale(1)}}'+
 '@media(max-width:760px){.dlhr img{animation-name:none,dlhrZ}.dlhr{top:0;left:0;right:0;width:100%;height:100%;aspect-ratio:auto}.dlhr>div{-webkit-mask-image:none;mask-image:none}.dlhr img{object-position:60% 0;filter:brightness(.42)}.dlhr i{display:none}}'+
 '@media(prefers-reduced-motion:reduce){.dlhr img,.dlhr i{animation:none}}');
}
function hero(){
 var h=[].slice.call(document.querySelectorAll('section[data-screen-label="'+HL+'"]')).filter(function(e){return !e.closest('.dl-pre')})[0];if(!h)return false;
 var d=document.createElement('div'),st=HERO==='work_hero'?[[35.6,28.6,'#fff3d8'],[45.4,15,'#ffffff'],[51.8,33.3,'#7fb4ff'],[62,40,'#ff9db4']]:[];d.className='dlhr';
 d.innerHTML='<div><img src="'+U(HS)+'" alt="" fetchpriority="high">'+st.map(function(a,i){return '<i style="left:'+a[0]+'%;top:'+a[1]+'%;--k:'+a[2]+'66;animation-delay:'+i*1.5+'s"></i>'}).join('')+'</div>';
 h.insertBefore(d,h.firstChild);return true}

/* 포트폴리오·문의하기 폰: 글씨 뒤는 어둡게 두고, 글씨가 없는 위쪽과 오른쪽만 밝게 */
function litCss(){css('@media(max-width:760px){section[data-screen-label="01 Portfolio Hero"] .dlhr{left:17vw}section[data-screen-label="01 Portfolio Hero"] .dlhr>div{-webkit-mask-image:linear-gradient(90deg,transparent,#000 30%);mask-image:linear-gradient(90deg,transparent,#000 30%)}section[data-screen-label="01 Portfolio Hero"] .dlhr img{filter:brightness(.98)}'+
 'section[data-screen-label="01 Portfolio Hero"] .dlhr::after{content:"";position:absolute;inset:0 0 0 -17vw;background:linear-gradient(rgba(5,7,13,0) 48%,rgba(5,7,13,.7) 66%,rgba(5,7,13,.82)),linear-gradient(90deg,rgba(5,7,13,.8) 40%,rgba(5,7,13,.42) 60%,rgba(5,7,13,0) 74%)}'+
 '.dlct img{filter:brightness(1)!important;-webkit-mask-image:none!important;mask-image:none!important}.dlct::after{content:"";position:absolute;inset:0;background:radial-gradient(190px 46px at 60% 133px,rgba(5,7,13,.62) 45%,rgba(5,7,13,0) 100%),radial-gradient(270px 200px at 84% 36px,rgba(5,7,13,0) 38%,rgba(5,7,13,.42) 70%,rgba(5,7,13,.72) 100%)}}')}

/* 서비스 폰: 우주정거장은 위에 밝게, 글씨는 그 아래 어두운 곳에 */
function svcCss(){var H='section[data-screen-label="01 Service Hero"]';
 css('@media(max-width:760px){'+H+'{padding:calc(47px + 49vw) 20px 16px!important}'+H+'+div{margin:-40px 0 0!important}'+H+' h2{margin-top:16px!important}'+H+' h2+div{margin-top:18px!important}'+
 H+' .dlhr{top:calc(47px - 6vw);left:10vw;right:auto;width:80vw;height:auto;aspect-ratio:800/869}'+H+' .dlhr>div{-webkit-mask-image:linear-gradient(90deg,transparent,#000 16%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 16%,#000 88%,transparent)}'+H+' .dlhr{-webkit-mask-image:linear-gradient(#000 56%,rgba(0,0,0,.22) 74%,transparent 96%);mask-image:linear-gradient(#000 56%,rgba(0,0,0,.22) 74%,transparent 96%)}'+H+' .dlhr img{filter:brightness(.92)}}')}

/* ---------- 서비스 "업종별 홈페이지 제작": 카드 3장에 각 상세페이지 대표 사진을 은은하게 ---------- */
function typeCss(){var A='.dlind-in a[href]',P={hospital:'88% 40%',company:'96% 55%',landing:'88% 60%'};
 css(A+'{position:relative;overflow:hidden;isolation:isolate;min-height:176px;align-items:flex-end!important;background:#07090e!important;transition:border-color .3s}'+
 A+'::before{content:"";position:absolute;inset:0;z-index:-2;background-repeat:no-repeat;background-size:cover;filter:brightness(.92);transition:transform .7s cubic-bezier(.2,.7,.2,1),filter .4s}'+
 A+'::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(5,7,12,.86),rgba(5,7,12,.5) 42%,transparent 72%),linear-gradient(transparent 40%,rgba(5,7,12,.72))}'+
 A+' strong,'+A+' small{text-shadow:0 1px 10px rgba(5,7,12,.95)}'+
 Object.keys(P).map(function(n){return '.dlind-in.ty a[href="/'+n+'"]::before{background-image:url('+B+'ty_'+n+'.webp);background-position:'+P[n]+'}'}).join('')+
 '@media(hover:hover){'+A+':hover{border-color:rgba(255,138,0,.55)!important}'+A+':hover::before{transform:scale(1.05);filter:brightness(1.12)}}@media(max-width:760px){'+A+'{min-height:132px}}@media(prefers-reduced-motion:reduce){'+A+'::before{transition:none;transform:none!important}}')}
/* 사진은 카드가 가까워질 때 불러요(첫 화면 속도에 영향 없게) */
function typePic(){var d=document.querySelector('.dlind-in');if(!d)return false;if(!window.IntersectionObserver){d.classList.add('ty');return true}
 var o=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting})){d.classList.add('ty');o.disconnect()}},{rootMargin:'900px 0px'});o.observe(d);return true}

/* ---------- 소개 "네 가지 약속": 사진 네 장을 같은 크기로, 우주 사진으로 ---------- */
function vowCss(){
 var L='section[data-screen-label="03 Principles"]>div>div:last-child',R=L+'>div',I=R+'>div:first-child',X=R+'>div:last-child';
 css(I+'{aspect-ratio:16/9!important;border-radius:16px!important}'+I+'>span{opacity:1!important;text-shadow:0 0 3px rgba(5,7,12,.9),0 1px 12px rgba(5,7,12,.95),0 0 26px rgba(5,7,12,.8)}'+[1,2,3,4].map(function(i){return R+':nth-child('+i+')>div:first-child>img{content:url('+B+'vow_'+i+(S?'_s':'')+'.webp)}'}).join('')+
 '@media(min-width:900px){'+L+'{gap:clamp(40px,4.4vw,72px)!important}'+R+'{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:clamp(32px,5vw,88px)!important}'+X+' p{max-width:460px!important}}');
}

/* ---------- 소개 "오래 일하는 화면": 낡아 꺼진 홈페이지가 스크롤하면 환하게 살아남 (로봇 그림 대신) ---------- */
function tellCss(){
 var L='section[data-screen-label="02 Story"]>div',W='.dlst';
 css(L+'>div:first-child>div:nth-child(3){display:none!important}'+
 W+'{position:relative;overflow:hidden;aspect-ratio:4/3;border-radius:18px;background:#0b101c;box-shadow:0 0 0 1px rgba(255,154,46,.28),0 24px 70px rgba(255,138,0,.12)}'+
 W+' img{position:absolute;inset:0;display:block;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover}'+
 W+' img+img{clip-path:inset(0 calc(100% - var(--p,0)*100%) 0 0)}'+
 W+' i{position:absolute;top:0;bottom:0;left:calc(var(--p,0)*100%);width:90px;margin-left:-45px;background:linear-gradient(90deg,transparent,rgba(255,170,80,.42) 47%,#fff6e6 49.4%,#fff6e6 50.6%,rgba(255,170,80,.42) 53%,transparent);opacity:var(--o,0);transition:opacity .4s;mix-blend-mode:screen}'+
 W+' b{position:absolute;bottom:14px;padding:7px 13px;border-radius:99px;font:600 13.5px/1.3 Pretendard,sans-serif;letter-spacing:-.01em;transition:opacity .4s;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}'+
 W+' .a{right:14px;color:#d5dae3;background:rgba(10,14,22,.62)}'+W+' .z{left:14px;color:#1a0f00;background:#ff9a2e;opacity:0}'+W+'.on .a{opacity:0}'+W+'.on .z{opacity:1}'+
 '@media(min-width:900px){'+L+'{grid-template-columns:minmax(0,5fr) minmax(0,6fr)!important;grid-template-rows:1fr 1fr;gap:clamp(24px,2.4vw,36px) clamp(40px,5vw,88px)!important}'+L+'>div:first-child{grid-column:1;grid-row:1;align-self:end}'+L+'>'+W+'{grid-column:2;grid-row:1/span 2;align-self:center}'+L+'>div:last-child{grid-column:1;grid-row:2;padding-top:0!important;font-size:clamp(17px,1.35vw,21px)!important;gap:14px!important}'+L+'>div:last-child p:last-child{font-size:clamp(19px,1.55vw,24px)!important;margin-top:8px!important}}');
}
function tell(){
 var g=[].slice.call(document.querySelectorAll('section[data-screen-label="02 Story"]>div')).filter(function(e){return !e.closest('.dl-pre')})[0];if(!g||g.children.length!==2)return false;
 var z=S?'_s':'',w=document.createElement('div'),k=0;w.className='dlst';
 w.innerHTML='<img src="'+B+'story_off'+z+'.webp" alt="관리가 멈춰 낡아 버린 홈페이지"><img src="'+B+'story_on'+z+'.webp" alt="오픈한 뒤에도 환하게 일하는 홈페이지"><i></i><b class="a">멈춰 버린 홈페이지</b><b class="z">오래 일하는 홈페이지</b>';
 g.insertBefore(w,g.lastElementChild);
 /* 그림이 이야기를 대신하니 글은 짧게 */
 var P=w.nextElementSibling.querySelectorAll('p');if(P.length===3&&/낡아갑니다/.test(P[0].textContent)){P[0].textContent='많은 홈페이지가 오픈하는 날 가장 빛나고, 조금씩 낡아갑니다.';P[1].innerHTML='디자인랩스는 그 반대를 만듭니다. <strong style="color:#fff;font-weight:700;display:inline-block">1년 뒤에 더 잘 쓰이는 홈페이지.</strong>';P[2].textContent='처음 상담한 담당자가 끝까지 함께합니다.'}
 function go(){k=0;var r=w.getBoundingClientRect(),h=innerHeight,p=calm?1:c((h*.72-r.top)/(h*.5));w.style.setProperty('--p',p.toFixed(4));w.style.setProperty('--o',p>.005&&p<.995?1:0);w.classList.toggle('on',p>.6)}
 function on(){if(!k){k=1;requestAnimationFrame(go)}}addEventListener('scroll',on,{passive:true});addEventListener('resize',on);go();return true}

/* ---------- 소개 "한 사람이 끝까지": 같은 우주인 한 명이 네 단계를 하는 사진, 빛이 이어서 지나가면 차례로 켜짐 ---------- */
function oneCss(){
 var G='.dlone',C=G+'>.dloc',F=C+'>.dlof',E='cubic-bezier(.2,.7,.2,1)';
 css(G+'{position:relative;border-top:0!important}'+C+'{border:0!important;background:none!important}'+C+'>span:first-of-type{display:none!important}'+
 C+'>div:not(.dlof){transition:none}'+C+'>.dlon0{display:none!important}'+
 F+'{position:relative;overflow:hidden;border-radius:16px;aspect-ratio:4/3;background:#0b101c;box-shadow:0 0 0 1px #2a2d36;transition:box-shadow .7s '+E+'}'+
 F+' img{display:block;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;transform:scale(1.08);filter:brightness(.42) saturate(.45);transition:filter 1s ease,transform 1.8s '+E+'}'+
 F+'::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 58%,rgba(5,7,12,.62));pointer-events:none}'+
 F+' b{position:absolute;left:14px;bottom:10px;z-index:1;font:700 34px/1 Kanit,Pretendard,sans-serif;color:rgba(255,255,255,.5);transition:color .7s,text-shadow .7s}'+
 C+'.on>.dlof{box-shadow:0 0 0 1px rgba(255,154,46,.6),0 18px 50px rgba(255,138,0,.16)}'+C+'.on>.dlof img{filter:none;transform:none}'+C+'.on>.dlof b{color:#ff9a2e;text-shadow:0 1px 14px rgba(5,7,12,.7),0 0 22px rgba(255,138,0,.5)}'+
 G+'::before,'+G+'::after{content:"";position:absolute;pointer-events:none}'+
 C+'::before{content:"";position:absolute;width:11px;height:11px;box-sizing:border-box;border-radius:50%;background:#070a12;border:1.5px solid #6d5a42;z-index:2;transition:background .5s,border-color .5s,box-shadow .5s}'+C+'.on::before{background:#ff9a2e;border-color:#ffd9a8;box-shadow:0 0 14px 3px rgba(255,138,0,.6)}'+
 '@media(min-width:900px){'+G+'{gap:clamp(16px,1.7vw,28px)!important;padding-top:44px}'+C+'{padding:0!important}'+C+'>.dlof{margin-bottom:24px}'+
 G+'::before{left:0;right:0;top:17px;height:1px;background:repeating-linear-gradient(90deg,rgba(255,226,190,.4) 0 2px,transparent 2px 9px)}'+
 G+'::after{left:0;top:-3px;height:41px;z-index:3;width:calc(100%*var(--p,0));background:radial-gradient(circle at calc(100% - 20px) 50%,#fff 0 2.5px,rgba(255,190,110,.95) 4.5px,rgba(255,138,0,.35) 10px,transparent 20px),linear-gradient(90deg,rgba(255,138,0,.15),#ff9a2e) 0 50%/calc(100% - 20px) 2px no-repeat;opacity:var(--o,0);transition:opacity .5s}'+C+'::before{left:0;top:-33px}}'+
 '@media(max-width:899px){'+G+'{display:block!important;padding-left:28px}'+C+'{display:block!important;padding:0 0 40px!important}'+C+':last-of-type{padding-bottom:0!important}'+C+'>.dlof{aspect-ratio:16/10;margin-bottom:18px}'+C+'>div:not(.dlof):not(.dlon0){padding-top:0!important}'+C+'>h3{margin-top:8px!important;font-size:22px!important}'+C+'>p{margin-top:8px!important}'+
 G+'::before{left:5px;top:6px;bottom:0;width:1px;background:repeating-linear-gradient(rgba(255,226,190,.4) 0 2px,transparent 2px 9px)}'+
 G+'::after{left:-14px;top:0;width:39px;z-index:3;height:calc(100%*var(--p,0));background:radial-gradient(circle at 50% calc(100% - 20px),#fff 0 2.5px,rgba(255,190,110,.95) 4.5px,rgba(255,138,0,.35) 10px,transparent 20px),linear-gradient(rgba(255,138,0,.15),#ff9a2e) 50% 0/2px calc(100% - 20px) no-repeat;opacity:var(--o,0);transition:opacity .5s}'+C+'::before{left:-28px;top:6px}}'+
 '@media(prefers-reduced-motion:reduce){'+F+' img{transition:none}}');
}
function one(){
 var s=[].slice.call(document.querySelectorAll('section[data-screen-label="04 One Team"]')).filter(function(e){return !e.closest('.dl-pre')})[0],g=s&&s.querySelector(':scope>div>div:last-child');if(!g||g.children.length!==4)return false;
 var li=[].slice.call(g.children),m=0,k=0;g.classList.add('dlone');
 li.forEach(function(e,i){var f=document.createElement('div'),n=e.querySelector(':scope>div');e.classList.add('dloc');if(n)n.classList.add('dlon0');f.className='dlof';f.innerHTML='<img src="'+B+'one_'+(i+1)+'.webp" alt="" loading="lazy" style="object-position:'+[62,58,64,72][i]+'% 50%"><b>0'+(i+1)+'</b>';e.insertBefore(f,e.firstChild)});
 function go(){k=0;var r=g.getBoundingClientRect(),h=innerHeight,w=innerWidth>=900,p=calm?1:c(w?(h*.86-r.top)/(h*.5):(h*.62-r.top)/r.height);if(p<=m)return;m=p;g.style.setProperty('--p',p.toFixed(4));g.style.setProperty('--o',p>.02?1:0);
  li.forEach(function(e,i){if(p>=(w?i/4+.02:(e.offsetTop+20)/Math.max(1,g.offsetHeight)))e.classList.add('on')})}
 function on(){if(!k){k=1;requestAnimationFrame(go)}}addEventListener('scroll',on,{passive:true});addEventListener('resize',on);go();return true}

/* ---------- 서비스 상세 9곳: 첫 화면 문구에 맞는 우주 사진 ---------- */
var DT=(path.match(/^\/(web-design|ai-visual|ux-design|branding|maintenance|seo|hospital|company|landing)\/?$/)||[])[1],DI=DT?'d_'+DT+(S?'_s':'')+'.webp':'';
function detailCss(){
 var H='.k-hero',W=/company|hospital/.test(DT),G='linear-gradient(90deg,transparent '+(W?'40%,#000 70%':DT==='landing'?'32%,#000 58%':'24%,#000 50%')+',#000 90%,transparent)',V='linear-gradient(transparent,#000 9%,#000 72%,transparent)';
 css(H+'{position:relative}'+H+' .bgt{visibility:hidden}'+H+'>.k-in{position:relative;z-index:1}'+
 '.dldt{position:absolute;z-index:0;top:62px;right:'+(W?'max(-5vw,calc((100% - 1704px)/2))':'max(0px,calc((100% - 1560px)/2))')+';width:min(84vw,1280px);aspect-ratio:7/3;pointer-events:none;-webkit-mask-image:'+V+';mask-image:'+V+'}'+
 '.dldt>div{position:absolute;inset:0;-webkit-mask-image:'+G+';mask-image:'+G+'}'+
 '.dldt img{display:block;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;transform-origin:72% 50%;animation:dldtI .5s ease-out both,dldtZ 16s cubic-bezier(.2,.6,.3,1) both}@keyframes dldtI{from{opacity:0}}@keyframes dldtZ{from{transform:scale(1.07)}}'+
 /* 폰: 사진은 위에 밝게, 글은 그 아래에. 같은 여백이 상단 코드(dl-first-css)에도 있어요 */
 '@media(max-width:760px){'+H+'{padding-top:calc(64px + 70vw)!important}.dldt img{animation-name:none,dldtZ;object-position:'+{'web-design':'50% 40%','ai-visual':'50% 40%','ux-design':'50% 62%',branding:'50% 56%',maintenance:'50% 34%',seo:'50% 52%',hospital:'50% 42%',company:'50% 48%',landing:'50% 58%'}[DT]+'}.dldt{top:58px;left:0;right:0;width:100%;height:82vw;aspect-ratio:auto;-webkit-mask-image:linear-gradient(#000 66%,transparent);mask-image:linear-gradient(#000 66%,transparent)}.dldt>div{-webkit-mask-image:none;mask-image:none}'+
 H+' .k-h1 b{display:block}'+H+' .k-ans>b{display:block}.dlan{display:block;margin-top:12px;padding:0;border:0;background:none;font:600 14.5px/1.6 Pretendard,sans-serif;color:#ffb566;cursor:pointer}.dlan::after{content:"";display:inline-block;width:7px;height:7px;margin:0 0 3px 8px;border:solid #ffb566;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}.dlar{display:none}.dlao .dlar{display:inline}.dlao .dlan{display:none}}@media(min-width:761px){.dlan{display:none}}'+
 '@media(prefers-reduced-motion:reduce){.dldt img{animation:none}}');
}
function detail(){
 var h=[].slice.call(document.querySelectorAll('.k-hero')).filter(function(e){return !e.closest('.dl-pre')})[0];if(!h)return false;
 var d=document.createElement('div');d.className='dldt';d.innerHTML='<div><img src="'+U(DI)+'" alt="" fetchpriority="high"></div>';h.insertBefore(d,h.firstChild);
 /* 폰: 줄이 바뀌면 혼자 남는 가운뎃점 지우기, '한눈에 보는 답'은 첫 문장만 먼저 */
 if(S){[].slice.call(h.querySelectorAll('.k-h1')).forEach(function(e){[].slice.call(e.childNodes).forEach(function(n){if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/\s*·\s*$/,'')})});
  var p=h.querySelector('.k-ans p'),t=p&&p.children.length===0&&p.textContent,k=t?t.indexOf('다. ')+2:0;if(k>10){var r=document.createElement('span'),b=document.createElement('button');r.className='dlar';r.textContent=t.slice(k);b.type='button';b.className='dlan';b.textContent='자세히 보기';b.onclick=function(){p.parentNode.classList.add('dlao')};p.textContent=t.slice(0,k);p.appendChild(r);p.parentNode.appendChild(b)}}
 return true}

/* ---------- 서비스 상세 중간: 빈칸 메우기, 단계 항로, 칸마다 켜지는 빛, 간격 줄이기 ---------- */
function midCss(){
 var D='#dlsub ',K=D+'.k-card,'+D+'.k-chk li',T=D+'ol.k-steps.k-steps',P=D+'.k-proof figure:last-child:nth-child(odd)',C=D+'.k-cases .k-case:only-child',N='#0b101c',E='#212b42';
 css(D+'.k-sec{padding-top:clamp(40px,4.7vw,74px)!important;padding-bottom:clamp(40px,4.7vw,74px)!important}'+D+'.k-grid,'+D+'.k-chk,'+D+'.k-proof,'+D+'.k-cases,'+D+'.k-plans{margin-top:clamp(24px,2.8vw,40px)!important}'+
 K+','+D+'.k-steps li,'+D+'.k-ind a,'+D+'.k-plan:not(.rec),'+D+'.k-proof figure,'+D+'.k-case{background:'+N+'!important;border-color:'+E+'}'+D+'.k-ind a.on{border-color:rgba(255,138,0,.6)}'+
 /* 칸 위를 지나가는 빛 */
 K+'{position:relative;overflow:hidden;background:radial-gradient(90% 120% at 0 0,rgba(255,138,0,.1),transparent 58%),'+N+'!important}'+
 D+'.k-card::after,'+D+'.k-chk li::after{content:"";position:absolute;left:0;top:0;width:46%;height:1.5px;background:linear-gradient(90deg,transparent,#ffb566,transparent);opacity:0;pointer-events:none}'+
 D+'.dlk::after{animation:dlkS 1.5s cubic-bezier(.4,.1,.3,1) calc(var(--i,0)*.14s + .35s) both}@keyframes dlkS{0%{transform:translateX(-100%);opacity:0}20%{opacity:1}80%{opacity:1}100%{transform:translateX(220%);opacity:0}}'+
 D+'.k-card em,'+D+'.k-chk li b{animation:none}'+D+'.dlk em,'+D+'.k-chk li.dlk>b{animation:dlkN 1.2s ease-out calc(var(--i,0)*.14s + .35s) both}@keyframes dlkN{0%{color:#7d5422;text-shadow:none}45%{color:#ffdcae;text-shadow:0 0 18px #ff8a00}100%{color:#ff8a00;text-shadow:0 0 10px rgba(255,138,0,.35)}}'+
 K+'{transition:border-color .3s,transform .3s,opacity .9s}'+D+'.k-chk li:hover{border-color:rgba(255,138,0,.5)}'+
 /* 단계 항로 */
 T+'{position:relative}'+T+'::before,'+T+'::after{content:"";position:absolute;pointer-events:none}'+T+' li{transition:border-color .6s,background .6s,box-shadow .6s,opacity .9s,transform 1s}'+T+' li b{color:#8a6233;transition:color .6s,text-shadow .6s}'+
 T+' li{position:relative}'+T+' li::before{content:"";position:absolute;width:11px;height:11px;box-sizing:border-box;border-radius:50%;background:#070a12;border:1.5px solid #6d5a42;transition:background .5s,border-color .5s,box-shadow .5s;z-index:1}'+
 T+' li.lit{border-color:rgba(255,154,46,.55);background:linear-gradient(rgba(255,138,0,.1),transparent 70%),'+N+'!important;box-shadow:0 14px 40px rgba(255,138,0,.07)}'+T+' li.lit b{color:#ff9a2e;text-shadow:0 0 22px rgba(255,138,0,.5)}'+T+' li.lit::before{background:#ff9a2e;border-color:#ffd9a8;box-shadow:0 0 14px 3px rgba(255,138,0,.6)}'+
 '@media(min-width:1100px){'+T+'{padding-top:44px!important;margin-top:clamp(16px,2vw,28px)!important}'+T+'::before{left:22px;right:0;top:17px;height:1px;background:repeating-linear-gradient(90deg,rgba(255,226,190,.4) 0 2px,transparent 2px 9px)}'+
 T+'::after{left:22px;top:-3px;height:41px;width:calc((100% - 22px)*var(--p,0));background:radial-gradient(circle at calc(100% - 20px) 50%,#fff 0 2.5px,rgba(255,190,110,.95) 4.5px,rgba(255,138,0,.35) 10px,transparent 20px),linear-gradient(90deg,rgba(255,138,0,.15),#ff9a2e) 0 50%/calc(100% - 20px) 2px no-repeat;opacity:var(--o,0);transition:width .5s cubic-bezier(.2,.6,.3,1),opacity .5s}'+T+' li::before{left:18px;top:-33px}}'+
 '@media(max-width:1099px){'+T+'{grid-template-columns:minmax(0,1fr)!important;gap:10px!important;padding-left:30px!important}'+T+' li{display:grid;grid-template-columns:46px minmax(0,1fr);align-items:center;padding:15px 16px!important}'+T+' li b{grid-row:span 2;font-size:24px!important}'+T+' li strong{margin-top:0!important}'+T+' li small{margin-top:3px!important}'+
 T+'::before{left:9px;top:26px;bottom:26px;width:1px;background:repeating-linear-gradient(rgba(255,226,190,.4) 0 2px,transparent 2px 9px)}'+T+'::after{left:-10px;top:26px;width:39px;height:calc((100% - 52px)*var(--p,0));background:radial-gradient(circle at 50% calc(100% - 20px),#fff 0 2.5px,rgba(255,190,110,.95) 4.5px,rgba(255,138,0,.35) 10px,transparent 20px),linear-gradient(rgba(255,138,0,.15),#ff9a2e) 50% 0/2px calc(100% - 20px) no-repeat;opacity:var(--o,0);transition:height .4s cubic-bezier(.2,.6,.3,1),opacity .5s}'+T+' li::before{left:-27px;top:calc(50% - 5px)}}'+
 '@media(max-width:767px){'+D+'.k-chk{gap:8px!important}'+D+'.k-chk li{padding:13px 16px!important}'+D+'.k-chk small{margin-top:2px!important}}'+
 /* 하나 남는 카드는 가로로 길게 */
 '@media(min-width:768px){'+P+','+C+'{grid-column:1/-1;display:grid!important;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:center}'+P+' figcaption{padding:28px clamp(28px,4vw,64px)!important}'+P+' h3{font-size:clamp(20px,1.9vw,28px)!important;margin-top:16px!important}'+P+' p{margin-top:10px!important}'+C+' .tx{padding:28px clamp(28px,4vw,64px)!important}'+C+' h3{font-size:clamp(20px,1.9vw,28px)!important}}'+
 (DT==='ai-visual'?D+'.k-proof img[src*="svc_ai_img"]{content:url('+B+'ai_img.webp)}':'')+
 '@media(prefers-reduced-motion:reduce){'+D+'.dlk::after,'+D+'.dlk em,'+D+'.k-chk li.dlk>b{animation:none}}');
}
function mid(){
 var q=function(x){return [].slice.call(document.querySelectorAll('#dlsub '+x)).filter(function(e){return !e.closest('.dl-pre')})},st=q('ol.k-steps')[0],ks=q('.k-card').concat(q('.k-chk li'));if(!st||!ks.length)return false;
 ks.forEach(function(e){var a=[].slice.call(e.parentNode.children),t=e.offsetTop;e.style.setProperty('--i',a.filter(function(z){return z.offsetTop===t}).indexOf(e))});
 var o=new IntersectionObserver(function(z){z.forEach(function(v){if(v.isIntersecting){v.target.classList.add('dlk');o.unobserve(v.target)}})},{rootMargin:'0px 0px -12% 0px'});ks.forEach(function(e){o.observe(e)});
 var li=[].slice.call(st.children),m=0,k=0;
 function go(){k=0;var r=st.getBoundingClientRect(),h=innerHeight,w=innerWidth>=1100,p=calm?1:c(w?(h*.84-r.top)/(h*.42):(h*.7-r.top)/r.height);if(p<=m)return;m=p;st.style.setProperty('--p',p.toFixed(4));st.style.setProperty('--o',p>(w?.02:44/Math.max(200,r.height))?1:0);
  li.forEach(function(e,i){if(p>=(w?i/li.length+.02:Math.min(.97,i/Math.max(1,li.length-1)*.98+.01)))e.classList.add('lit')})}
 function on(){if(!k){k=1;requestAnimationFrame(go)}}addEventListener('scroll',on,{passive:true});addEventListener('resize',on);go();return true}

/* ---------- 서비스 상세 중간 2: 글 상자 대신 사진과 움직임 (RICH에 적은 페이지만) ---------- */
/* 페이지마다: 점검판 사진, "이렇게 일합니다" 사진 네 장. six는 글이 긴 카드 여섯 장짜리 */
var RICH={'web-design':{k:'m_chk',w:'craft path phone model'},'ai-visual':{k:'m_chk2',w:'ai stripe light hole'},'ux-design':{k:'m_chk',w:'map path phone dock'},branding:{k:'m_chk3',w:'model suits team give'},maintenance:{k:'m_chk3',w:'fix key self talk'},seo:{k:'m_chk2',w:'map eye talk check'},hospital:{six:1,w:'suits check self talk'},company:{six:1,w:'map craft self one'},landing:{six:1,w:'path land light dock'}}[DT];
function richCss(){
 var D='#dlsub ',M='url('+B+'m_'+DT+'_',G=D+'.k-grid.k-grid',K=G+'>.k-card',T=D+'ol.k-steps.k-steps',L=D+'ol.k-chk.k-chk',W=D+'.k-why.k-why',P=D+'.k-pk.k-pk',i,a='';
 for(i=1;i<7;i++)a+=K+':nth-child('+i+')::before{background-image:'+M+'c'+i+'.webp)}';
 for(i=1;i<7;i++)a+=T+' li:nth-child('+i+')::after{background-image:url('+B+'proc_'+i+'_c.webp)}'+T+'.s4 li:nth-child('+i+')::after{background-image:url('+B+'proc_'+Math.min(6,i+1)+'_c.webp)}';
 css(a+'@keyframes dlrOn{0%{filter:brightness(.12) saturate(.4);transform:scale(1.22)}16%{filter:brightness(1.5)}24%{filter:brightness(.25)}36%{filter:brightness(1.35)}44%{filter:brightness(.6)}100%{filter:brightness(1);transform:scale(1)}}'+
 /* 네 가지 형태 */
 K+'{isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;min-height:clamp(440px,35vw,540px);padding:24px 24px 26px!important;background:#070a12!important;border-radius:20px}'+
 K+'::before{content:"";position:absolute;z-index:-2;left:0;right:0;top:0;aspect-ratio:3/4;background:center/cover;filter:brightness(.12) saturate(.4);transition:transform 1.4s cubic-bezier(.2,.7,.2,1);transform-origin:50% 40%}'+K+'::after{left:0;top:auto;bottom:0;width:100%!important;height:74%!important;z-index:-1;opacity:1!important;animation:none!important;background:linear-gradient(transparent,rgba(7,10,18,.86) 38%,#070a12 70%)!important}'+
 K+'.dlk::before{animation:dlrOn 1.5s ease-out calc(var(--i,0)*.28s + .2s) both}'+K+':hover{border-color:rgba(255,138,0,.75)!important;box-shadow:0 24px 70px rgba(255,138,0,.16)}'+K+':hover::before{animation:none;filter:brightness(1.15);transform:scale(1.09)}'+K+' h3{font-size:22px!important;margin-top:6px!important}'+K+' ul{border-top-color:rgba(255,255,255,.14)!important}'+
 (RICH.six?K+'{min-height:clamp(390px,30vw,440px)}'+K+'::before{aspect-ratio:3/2;transform-origin:50% 50%}'+K+'::after{height:68%!important;background:linear-gradient(transparent,rgba(7,10,18,.9) 34%,#070a12 56%)!important}'+K+' p{color:#c9ccd3!important}':'')+
 '@media(min-width:768px){'+G+':has(>:nth-child(3):last-child)>.k-card{min-height:580px}'+G+':has(>:nth-child(3):last-child)>.k-card::before{aspect-ratio:1/.98;background-position:50% 26%}'+G+':has(>:nth-child(3):last-child)>.k-card::after{height:60%!important}}@media(min-width:1100px){'+T+':not(.s4) li::after{box-shadow:inset 0 -120px 60px -40px rgba(7,10,18,.95)!important}'+T+':not(.s4) li{aspect-ratio:3/4.6}}'+
 /* 요금: 비용안내와 같은 사진 */
 D+'.k-plan[data-pl]{overflow:hidden;isolation:isolate;padding-top:158px!important}'+D+'.k-plan[data-pl]::before{content:"";position:absolute;z-index:-1;left:0;right:0;top:0;aspect-ratio:1000/482;background:center/cover;-webkit-mask-image:linear-gradient(#000 40%,transparent 97%);mask-image:linear-gradient(#000 40%,transparent 97%);filter:brightness(.85);transition:transform 1.6s cubic-bezier(.2,.7,.2,1),filter .8s}'+D+'.k-plan[data-pl]:hover::before{transform:scale(1.08);filter:brightness(1.15)}'+[1,2,3].map(function(n){return D+'.k-plan[data-pl="'+n+'"]::before{background-image:url('+B+'plan_'+n+'.webp)}'}).join('')+
 /* 9가지: 출발 전 점검판 */
 L+'{position:relative;isolation:isolate;overflow:hidden;gap:0!important;padding:clamp(190px,20vw,300px) clamp(14px,1.6vw,26px) clamp(14px,1.6vw,24px)!important;border:1px solid #232d45;border-radius:22px;background:#070a12}'+
 L+'::before{content:"";position:absolute;z-index:-2;left:0;right:0;top:-5%;height:112%;background:url('+B+RICH.k+(S?'_s':'')+'.webp) 50% 0/cover;filter:brightness(1.2);transform:translateY(calc(var(--s,0)*4%)) scale(1.03)}'+L+'::after{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(transparent 26%,rgba(7,10,18,.74) 50%,rgba(7,10,18,.94))}'+
 L+' li{overflow:visible;border:0!important;border-top:1px solid rgba(160,185,235,.16)!important;border-radius:0!important;background:none!important;padding:19px 18px 19px 20px!important;opacity:1!important}'+L+' li::before{content:"";flex:none;width:11px;height:11px;margin-top:7px;border-radius:50%;background:#2a2118;border:1px solid #6d5a42;box-sizing:border-box;transition:all .35s}'+
 L+' li>b{display:none}'+L+' li::after{left:auto!important;right:14px;top:19px!important;width:auto!important;height:auto!important;background:none!important;content:"✓"!important;font:800 15px Pretendard,sans-serif;color:#ff9a2e;opacity:0;animation:none!important;transform:scale(2.4);transition:opacity .3s,transform .45s cubic-bezier(.2,1.6,.4,1)}'+L+' li strong,'+L+' li small{transition:opacity .5s;opacity:.5}'+
 L+' li.ok::before{background:#ffb35c;border-color:#ffe2ba;box-shadow:0 0 16px 4px rgba(255,138,0,.65)}'+L+' li.ok::after{opacity:1;transform:none}'+L+' li.ok strong,'+L+' li.ok small{opacity:1}'+
 /* 단계: 로켓이 만들어져요 */
 T+' li{isolation:isolate;overflow:visible;display:flex!important;flex-direction:column;justify-content:flex-end;padding:20px!important;background:none!important}'+T+' li::after{content:"";position:absolute;z-index:-1;inset:0;border-radius:15px;background:50% 0/cover;filter:brightness(.3) saturate(.25);transition:filter 1s}'+
 T+' li.lit::after{filter:none;animation:dlrOn2 1.1s ease-out}@keyframes dlrOn2{0%{filter:brightness(.3) saturate(.25)}25%{filter:brightness(1.7)}40%{filter:brightness(.7)}100%{filter:none}}'+T+' li small{color:#d3d7e0!important}'+
 '@media(min-width:1100px){'+T+' li{aspect-ratio:3/4.15;text-shadow:0 1px 12px #000}'+T+' li b{line-height:1}'+T+' li::after{-webkit-mask-image:none;box-shadow:inset 0 -190px 90px -40px rgba(7,10,18,.95)}}'+
 '@media(max-width:1099px){'+T+' li{display:grid!important;min-height:128px;align-content:center;padding-right:38%!important;overflow:hidden}'+T+' li::after{left:auto;width:48%;background-position:50% 42%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%);mask-image:linear-gradient(90deg,transparent,#000 45%)}'+T+' li::before{z-index:2}'+T+' li{overflow:visible}}'+
 /* 이렇게 일합니다 */
 W+'>div:first-child{display:flex;flex-direction:column}'+D+'.dlrw{position:relative;flex:1;min-height:270px;margin-top:28px;border-radius:18px;overflow:hidden;border:1px solid #232d45;background:#070a12}'+D+'.dlrw img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.14);transition:opacity .9s,transform 5s cubic-bezier(.2,.6,.3,1)}'+D+'.dlrw img.on{opacity:1;transform:none}'+
 W+' li{position:relative;padding:24px 0!important;cursor:default;transition:padding .5s cubic-bezier(.2,.7,.2,1),background .5s!important}'+W+' li::after{content:"";position:absolute;left:0;bottom:-1px;height:2px;width:0;background:linear-gradient(90deg,#ff7a00,#ffc27a);box-shadow:0 0 12px rgba(255,138,0,.7)}'+W+' li>*{transition:opacity .5s;opacity:.68}'+W+' li.on>*{opacity:1}'+W+' li.on{padding-left:22px!important;background:linear-gradient(90deg,rgba(255,138,0,.13),transparent 60%)}'+W+' li.on::after{animation:dlrW 4s linear both}@keyframes dlrW{from{width:0}to{width:100%}}'+W+' li.on b{text-shadow:0 0 16px rgba(255,138,0,.8)}'+
 /* 패키지: 발사 */
 '@property --dla{syntax:"<angle>";initial-value:0deg;inherits:false}'+P+'{position:relative;isolation:isolate;overflow:hidden;display:block!important;background:#070a12!important;border-color:transparent!important;padding:clamp(30px,3.6vw,56px)!important}'+P+'::before{content:"";position:absolute;z-index:-1;inset:-6% 0;background:linear-gradient(90deg,rgba(7,10,18,.9) 22%,rgba(7,10,18,.35) 52%,transparent 66%),url('+B+'m_pk.webp) 100% 50%/cover;transform:translateY(calc(var(--s,0)*3%)) scale(1.03)}'+
 P+'::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:2px;background:conic-gradient(from var(--dla),rgba(255,138,0,.25) 0 62%,#ff8a00 80%,#fff0d8 88%,#ff8a00 92%,rgba(255,138,0,.25) 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);pointer-events:none;animation:dlrA 5s linear infinite}@keyframes dlrA{to{--dla:360deg}}'+
 P+'>div:first-child{max-width:540px}'+P+' ul{max-width:600px;margin-top:26px!important;padding-top:22px!important;border-top:1px solid rgba(255,255,255,.14)!important}'+D+'.dlrf{position:absolute;z-index:-1;left:70%;top:62%;width:34%;aspect-ratio:1;margin:-17% 0 0 -17%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,190,100,.6),rgba(255,120,0,.22) 45%,transparent);mix-blend-mode:screen;animation:dlrF 1.7s ease-in-out infinite;pointer-events:none}@keyframes dlrF{0%,100%{opacity:.35;transform:scale(.94)}30%{opacity:.8}50%{opacity:.5;transform:scale(1.06)}75%{opacity:.95}}'+
 '@media(max-width:767px){'+G+'{display:flex!important;gap:12px!important;overflow-x:auto;scroll-snap-type:x mandatory;margin-left:-20px;margin-right:-20px;padding:0 20px 6px;scrollbar-width:none}'+G+'::-webkit-scrollbar{display:none}'+K+'{flex:0 0 76%;scroll-snap-align:center;min-height:430px;opacity:1!important;transform:none!important}'+
 L+'{padding-top:150px!important}'+L+'::before{height:auto;aspect-ratio:900/536;top:0}'+L+'::after{background:linear-gradient(transparent 60px,#070a12 215px)}'+L+' li{padding:12px 34px 12px 8px!important}'+L+' li::after{top:13px!important;right:8px}'+
 D+'.dlrw{flex:none;aspect-ratio:16/10;min-height:0;margin-top:20px}'+W+'{gap:14px!important}'+W+' li{padding:16px 0!important;grid-template-columns:34px minmax(0,1fr)!important}'+W+' li.on{padding-left:12px!important}'+
 P+'{padding:min(56vw,230px) 20px 26px!important}'+P+'::before{inset:0 0 auto;aspect-ratio:860/636;background:linear-gradient(transparent 45%,#070a12 97%),url('+B+'m_pk_s.webp) 50% 0/cover;transform:none}'+D+'.dlrf{left:52%;top:150px;width:60%;margin:-30% 0 0 -30%}}'+
 (RICH.six?'@media(max-width:767px){'+K+'{min-height:318px}}':'')+
 '@media(prefers-reduced-motion:reduce){'+K+'::before,'+T+' li::after{animation:none!important;filter:none!important}'+P+'::after,'+D+'.dlrf{animation:none}}');
}
function rich(){
 var q=function(x){return [].slice.call(document.querySelectorAll('#dlsub '+x)).filter(function(e){return !e.closest('.dl-pre')})[0]},l=q('ol.k-chk'),w=q('.k-why'),p=q('.k-pk');if(!w||!w.querySelector('ol>li'))return false;
 [].slice.call(document.querySelectorAll('#dlsub .k-plan')).forEach(function(e){var t=e.querySelector('h3').textContent;e.setAttribute('data-pl',/베이직/.test(t)?1:/스탠다드/.test(t)?2:3)});
 var see=function(e,f,m){var o=new IntersectionObserver(function(z){z.forEach(function(v){f(v.isIntersecting,o)})},{rootMargin:m||'0px 0px -30% 0px'});o.observe(e)};
 if(l)see(l,function(v,o){if(!v)return;o.disconnect();[].slice.call(l.children).forEach(function(e,i){setTimeout(function(){e.classList.add('ok')},calm?0:500+i*260)})});
 if(p){var fl=document.createElement('div');fl.className='dlrf';p.appendChild(fl)}
 var li=[].slice.call(w.querySelectorAll('ol>li')),b=document.createElement('div'),n=-1,t=0,vis=false;b.className='dlrw';b.innerHTML=li.map(function(e,i){return '<img src="'+B+'w_'+RICH.w.split(' ')[i%4]+'.webp" alt="" loading="lazy">'}).join('');w.firstElementChild.appendChild(b);
 function set(i){if(i===n)return;n=i;li.forEach(function(e,k){e.classList.toggle('on',k===i);b.children[k].classList.toggle('on',k===i)})}
 function run2(){clearInterval(t);if(vis&&!calm)t=setInterval(function(){set((n+1)%li.length)},4000)}
 set(0);li.forEach(function(e,i){e.addEventListener('mouseenter',function(){set(i);clearInterval(t)});e.addEventListener('mouseleave',run2);e.addEventListener('click',function(){set(i);run2()})});see(w,function(v){vis=v;run2()},'0px');
 var k=0;function mv(){k=0;[l,p].forEach(function(e){if(!e)return;var r=e.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)e.style.setProperty('--s',(((r.top+r.height/2)/innerHeight-.5)*-1).toFixed(3))})}
 if(!calm){addEventListener('scroll',function(){if(!k){k=1;requestAnimationFrame(mv)}},{passive:true});mv()}
 return true}

/* ---------- 제작 사례 이름 바로잡기: 랩스닭칼국수는 자체 제작 샘플이라고 밝혀요 ---------- */
function sample(){
 var O='원디자인 한강뷰',N='랩스닭칼국수',k=0;
 function fix(){k=0;
  /* 피부과는 실제 고객 사이트가 아니라 우리가 기획한 시안이라, 사례 글과 같게 '디자인 시안'으로 표시해요 */
  [].slice.call(document.querySelectorAll('a[href*="media199299811.imweb.me"]')).forEach(function(l){
   [].slice.call(l.querySelectorAll('span')).forEach(function(e){if(!e.children.length&&e.textContent.trim()==='프리미엄')e.textContent='디자인 시안'});
   [].slice.call(l.querySelectorAll('img')).forEach(function(e){if(e.alt.indexOf('제작 사례')>-1)e.alt=e.alt.replace('제작 사례','디자인 시안')})});
  [].slice.call(document.querySelectorAll('a[href*="boongsoo.imweb.me"]')).forEach(function(l){
   [].slice.call(l.querySelectorAll('h3,small,span')).forEach(function(e){if(e.children.length)return;var t=e.textContent.trim();if(t===O)e.textContent=N;else if(t==='가맹 창업 안내 사이트')e.textContent='자체 제작 샘플';else if(t==='원페이지 랜딩 · 아임웹 제작')e.textContent='프랜차이즈 창업 랜딩 · 자체 제작 샘플'});
   [].slice.call(l.querySelectorAll('img')).forEach(function(e){if(e.alt.indexOf(O)>-1)e.alt=e.alt.replace(O,N).replace('제작 사례','자체 제작 샘플')})});
  [].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).forEach(function(e){if(e.textContent.indexOf(O)>-1)e.textContent=e.textContent.split(O+' 홈페이지').join(N+' 홈페이지 (자체 제작 샘플)').split(O).join(N)})}
 fix();new MutationObserver(function(){if(!k)k=setTimeout(fix,150)}).observe(document.body,{childList:true,subtree:true})}

/* ---------- SEO 페이지: 사람이 보는 화면 → AI가 읽는 속 → 검색·AI 답변 ---------- */
function readCss(){
 var R='#dlsub .dlrd ';
 css(R+'.t{display:flex;flex-wrap:wrap;gap:10px;margin-top:clamp(20px,2.2vw,30px)}'+
 R+'.t button{font:600 15px/1 Pretendard,sans-serif;color:#c3c7cf;background:#0b101c;border:1px solid #212b42;border-radius:99px;padding:13px 20px;cursor:pointer;transition:color .3s,border-color .3s,background .3s;position:relative;overflow:hidden}'+R+'.t button.on{color:#ffb566;border-color:rgba(255,138,0,.7);background:rgba(255,138,0,.09)}'+
 R+'.t button::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:100%;background:#ff8a00;transform:scaleX(0);transform-origin:0 50%}'+R+'.t.auto button.on::after{animation:dlrdT 6.5s linear both}@keyframes dlrdT{to{transform:none}}'+
 R+'.g{display:grid;grid-template-columns:minmax(0,1fr) 54px minmax(0,1fr) 54px minmax(0,1fr);margin-top:26px;align-items:stretch}'+
 R+'.c{display:flex;flex-direction:column;min-width:0}'+R+'.n{display:flex;align-items:center;height:26px;gap:9px;font:700 18px/1.3 Pretendard,sans-serif;color:#fff8ee;margin-bottom:14px}'+R+'.n i{font:700 13px/1 Kanit,sans-serif;color:#ff8a00;font-style:normal}'+
 R+'.p{position:relative;flex:1;min-height:392px;border:1px solid #212b42;border-radius:18px;background:#080c16;overflow:hidden;transition:border-color .5s,box-shadow .5s}'+R+'.p.hit{border-color:rgba(255,154,46,.65);box-shadow:0 0 44px rgba(255,138,0,.13)}'+
 /* 이어 주는 빛 */
 R+'.w{position:relative;margin-top:38px}'+R+'.w::before{content:"";position:absolute;left:6px;right:6px;top:50%;height:1px;background:repeating-linear-gradient(90deg,rgba(255,226,190,.4) 0 2px,transparent 2px 8px)}'+R+'.w::after{content:"";position:absolute;top:50%;left:0;width:10px;height:10px;margin:-5px 0 0;border-radius:50%;background:#ffd9a8;box-shadow:0 0 16px 5px rgba(255,138,0,.8);opacity:0}'+R+'.w.go::after{animation:dlrdW .62s cubic-bezier(.5,0,.3,1) both}@keyframes dlrdW{0%{left:0;opacity:0}15%{opacity:1}85%{opacity:1}100%{left:calc(100% - 10px);opacity:0}}'+
 /* 1 화면 */
 R+'.b{height:34px;display:flex;align-items:center;gap:6px;padding:0 14px;background:#121829;border-bottom:1px solid #212b42;font:500 12.5px/1 Pretendard,sans-serif;color:#aab1c0}'+R+'.b u{width:8px;height:8px;border-radius:50%;background:#39435c}'+R+'.b u+span{margin-left:8px}'+
 R+'.v{position:absolute;inset:34px 0 0;padding:26px 24px;background:linear-gradient(90deg,rgba(5,7,13,.86),rgba(5,7,13,.34)),url('+B+'d_web-design_s.webp) 60% 30%/cover;display:flex;flex-direction:column;align-items:flex-start;gap:13px}'+
 R+'.v .l{font:700 13px/1 Kanit,Pretendard,sans-serif;letter-spacing:.02em;color:#fff}'+R+'.v .h{font:800 clamp(22px,1.9vw,28px)/1.34 Pretendard,sans-serif;letter-spacing:-.02em;color:#fff}'+R+'.v .o{font:600 15px/1.5 Pretendard,sans-serif;color:#e9e4da}'+R+'.v .q{margin-top:auto;font:700 15px/1 Pretendard,sans-serif;color:#120a02;background:#ff8a00;border-radius:99px;padding:13px 20px}'+
 R+'[data-f]{transition:background .4s,box-shadow .4s,color .4s,opacity .4s}'+R+'.v [data-f]{border-radius:8px}'+R+'.v [data-f].on{background:rgba(255,138,0,.2);outline:1.5px solid #ffb566;outline-offset:7px;box-shadow:0 0 0 7px rgba(255,138,0,.2),0 0 34px 8px rgba(255,138,0,.3)}'+
 /* 2 코드 */
 R+'.k{padding:22px 0;font:500 13.5px/1.95 ui-monospace,SFMono-Regular,Menlo,Consolas,Pretendard,monospace;color:#7f8aa3;counter-reset:n}'+R+'.k div{padding:0 18px 0 46px;position:relative;white-space:pre-wrap;word-break:break-all;counter-increment:n;border-left:2px solid transparent}'+R+'.k div::before{content:counter(n);position:absolute;left:0;width:32px;text-align:right;color:#3d4760}'+R+'.k em{font-style:normal;color:#8fb4e8}'+R+'.k s{text-decoration:none;color:#c9b08d}'+
 R+'.k div.on{background:linear-gradient(90deg,rgba(255,138,0,.24),rgba(255,138,0,.03));border-left-color:#ff8a00}'+R+'.k div.on em{color:#cfe2ff}'+R+'.k div.on s{color:#ffc987}'+
 R+'.scan{position:absolute;left:0;right:0;top:0;height:70px;background:linear-gradient(transparent,rgba(255,138,0,.16));border-bottom:1.5px solid #ffb566;opacity:0;pointer-events:none}'+R+'.hit .scan{animation:dlrdC .95s cubic-bezier(.4,.1,.4,1) both}@keyframes dlrdC{0%{transform:translateY(-70px);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateY(392px);opacity:0}}'+
 /* 3 답변 */
 R+'.a{padding:22px;display:flex;flex-direction:column;gap:16px;height:100%;box-sizing:border-box}'+R+'.a .q{align-self:flex-end;max-width:88%;background:#1b2338;color:#fff8ee;font:600 15px/1.5 Pretendard,sans-serif;border-radius:16px 16px 4px 16px;padding:12px 16px}'+R+'.a .r{font:500 16px/1.75 Pretendard,sans-serif;color:#e9e4da;min-height:112px}'+R+'.a .r b{color:#ffb566;font-weight:700}'+R+'.a .r.ing::after{content:"";display:inline-block;width:8px;height:17px;margin-left:3px;background:#ff8a00;vertical-align:-3px}'+
 R+'.a .s{display:inline-flex;align-self:flex-start;align-items:center;gap:8px;font:600 14px/1 Pretendard,sans-serif;color:#c3c7cf;border:1px solid #2a3550;border-radius:99px;padding:9px 14px;opacity:0;transition:opacity .5s}'+R+'.a .s.on{opacity:1}'+R+'.a .s::before{content:"";width:7px;height:7px;border-radius:50%;background:#ff8a00}'+
 R+'.a .x{margin-top:auto;font:500 14px/1.6 Pretendard,sans-serif;color:#9aa3b5;border-top:1px solid #212b42;padding-top:13px}'+R+'.tag{margin-left:auto;font:600 12.5px/1 Pretendard,sans-serif;color:#ffb566;border:1px solid rgba(255,138,0,.5);border-radius:6px;padding:5px 8px}'+
 R+'.m{margin:22px 0 0;font:500 16px/1.75 Pretendard,sans-serif;color:#c3c7cf;max-width:760px}'+
 '@media(max-width:900px){'+R+'.g{grid-template-columns:minmax(0,1fr)}'+R+'.w{height:46px;margin:0}'+R+'.w::before{left:50%;right:auto;top:5px;bottom:5px;width:1px;height:auto;background:repeating-linear-gradient(rgba(255,226,190,.4) 0 2px,transparent 2px 8px)}'+R+'.w::after{left:50%;margin:0 0 0 -5px;top:0}'+R+'.w.go::after{animation-name:dlrdV}@keyframes dlrdV{0%{top:0;opacity:0}15%{opacity:1}85%{opacity:1}100%{top:calc(100% - 10px);opacity:0}}'+
 R+'.k-st span{display:block}'+R+'.p{min-height:0;flex:none}'+R+'.c:nth-child(1) .p{height:262px}'+R+'.k{font-size:12.5px;line-height:1.8;padding:14px 0}'+R+'.k div{padding-left:38px}'+R+'.k div::before{width:26px}'+R+'.t{gap:8px}'+R+'.t button{padding:12px 15px;font-size:14px}'+R+'.a{height:auto;padding:18px;gap:13px}'+R+'.a .r{font-size:15px;min-height:106px}'+R+'.m{font-size:14px}'+R+'.v{padding:20px;gap:10px}}'+
 '@media(prefers-reduced-motion:reduce){'+R+'.w.go::after,'+R+'.hit .scan,'+R+'.t.auto button.on::after{animation:none}}');
}
function read(){
 var c=[].slice.call(document.querySelectorAll('#dlsub ol.k-chk')).filter(function(e){return !e.closest('.dl-pre')})[0],sec=c&&c.closest('section');if(!sec)return false;
 var user=innerWidth<=900,QA=[['업체 소개','송도에 아임웹으로 홈페이지 만들어 주는 곳 있어?','<b>디자인랩스</b>는 <b>인천 송도의 아임웹 홈페이지 제작 업체</b>입니다. 기업 · 병원 홈페이지와 랜딩페이지를 맞춤 디자인으로 제작합니다.'],
  ['제작 비용','랜딩페이지 제작은 얼마부터야?','디자인랩스의 랜딩페이지 제작은 <b>50만 원부터</b>이며, 부가세는 별도입니다.'],
  ['상담 시간','상담은 언제 받을 수 있어?','디자인랩스의 상담 시간은 <b>평일 오전 10시부터 오후 7시까지</b>이며, 위치는 인천 연수구입니다.']];
 function l(f,k,v,e){return '<div'+(f===''?'':' data-f="'+f+'"')+'>  <em>"'+k+'"</em>: '+(v==='{'?'{':'<s>"'+v+'"</s>')+(e||'')+'</div>'}
 var d=document.createElement('section');d.className='k-sec k-pad';d.setAttribute('data-dlrd','');
 d.innerHTML='<div class="k-in dlrd"><div class="k-lab">HOW AI READS</div><h2 class="k-st">같은 정보를, 사람은 화면으로 <span>AI는 글과 코드로 읽습니다</span></h2>'+
 '<p class="m">보기 좋은 화면만으로는 부족합니다. 업체 정보와 비용, 상담 시간을 AI가 읽을 수 있는 코드로도 함께 넣어 드립니다. 아래 버튼을 눌러 같은 정보가 어떻게 전달되는지 확인해 보세요.</p>'+
 '<div class="t">'+QA.map(function(q,i){return '<button type="button" data-i="'+i+'">'+q[0]+'</button>'}).join('')+'</div>'+
 '<div class="g" aria-hidden="true"><div class="c"><div class="n"><i>01</i>사람이 보는 화면</div><div class="p"><div class="b"><u></u><u></u><u></u><span>디자인랩스.com</span></div><div class="v"><div class="l">DESIGN LABS</div><div class="h" data-f="0">인천 송도의<br>아임웹 홈페이지 제작 업체</div><div class="o" data-f="1">랜딩페이지 50만 원부터</div><div class="o" data-f="2">인천 연수구 · 평일 10:00 – 19:00</div><div class="q">무료 상담 신청</div></div></div></div><div class="w"></div>'+
 '<div class="c"><div class="n"><i>02</i>AI가 읽는 속</div><div class="p"><div class="k"><div>{</div>'+l(0,'@type','ProfessionalService',',')+l(0,'name','디자인랩스',',')+l(0,'description','인천 송도의 아임웹 홈페이지 제작 업체 …',',')+l(1,'priceRange','₩500,000~',',')+l(2,'addressLocality','연수구',',')+l(2,'opens','10:00',',')+l(2,'closes','19:00')+'<div>}</div></div><div class="scan"></div></div></div><div class="w"></div>'+
 '<div class="c"><div class="n"><i>03</i>검색 · AI 답변<span class="tag">예시 화면</span></div><div class="p"><div class="a"><div class="q"></div><div class="r"></div><div class="s">출처 · 디자인랩스.com</div><div class="x">이해를 돕기 위한 예시입니다. 실제 답변은 서비스와 시점에 따라 달라집니다.</div></div></div></div></div></div>';
 sec.parentNode.insertBefore(d,sec);
 var q=function(x){return [].slice.call(d.querySelectorAll(x))},P=q('.p'),W=q('.w'),F=q('[data-f]'),Bt=q('.t button'),T=q('.t')[0],qq=q('.a .q')[0],rr=q('.a .r')[0],ss=q('.a .s')[0],tm=[],auto=0,vis=false,cur=-1;
 function at(f,ms){tm.push(setTimeout(f,calm?0:ms))}
 function type(h){var n=0,box=document.createElement('div');box.innerHTML=h;var L=box.textContent.length;if(calm){rr.innerHTML=h;ss.classList.add('on');return}rr.classList.add('ing');
  (function step(){n+=2;var left=n;rr.innerHTML='';[].slice.call(box.childNodes).forEach(function(c){if(left<=0)return;var t=c.textContent.slice(0,left);left-=c.textContent.length;var e=c.nodeType===1?document.createElement('b'):document.createTextNode(t);if(c.nodeType===1)e.textContent=t;rr.appendChild(e)});if(n<L)tm.push(setTimeout(step,42));else{rr.classList.remove('ing');ss.classList.add('on')}})()}
 var see=false,wait3=null,ph=innerWidth<=900;function ans(h){if(see||!ph)type(h);else wait3=h}
 new IntersectionObserver(function(z){see=z[z.length-1].isIntersecting;if(see&&wait3){var h=wait3;wait3=null;type(h)}},{threshold:.35}).observe(P[2]);
 function lit(root,i){F.forEach(function(e){if(root.contains(e))e.classList.toggle('on',+e.getAttribute('data-f')===i)})}
 function show(i){cur=i;wait3=null;tm.forEach(clearTimeout);tm=[];clearTimeout(auto);Bt.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});P.forEach(function(p){p.classList.remove('hit')});W.forEach(function(w){w.classList.remove('go')});F.forEach(function(e){e.classList.remove('on')});rr.innerHTML='';rr.classList.remove('ing');ss.classList.remove('on');qq.textContent=QA[i][1];void d.offsetWidth;
  lit(P[0],i);P[0].classList.add('hit');at(function(){W[0].classList.add('go')},450);at(function(){P[0].classList.remove('hit');P[1].classList.add('hit');lit(P[1],i)},1000);at(function(){W[1].classList.add('go')},1750);at(function(){P[1].classList.remove('hit');P[2].classList.add('hit');ans(QA[i][2])},2300);
  T.classList.toggle('auto',!user&&!calm);if(!user&&!calm)auto=setTimeout(function(){if(vis)show((cur+1)%3)},6500)}
 Bt.forEach(function(b,i){b.addEventListener('click',function(){user=true;show(i)})});qq.textContent=QA[0][1];
 new IntersectionObserver(function(z){vis=z[z.length-1].isIntersecting;if(vis&&(cur<0||!user))show(cur<0?0:cur);else if(!vis)clearTimeout(auto)},{threshold:innerWidth<=900?.12:.35}).observe(q('.g')[0]);
 return true}

/* ---------- 제작 기간: 모든 상품 1~3주로 통일, 자료 받은 날 기준 · 피드백에 따라 달라짐 ---------- */
function period(){
 var W='자료를 모두 받은 날부터 약 1~3주',FB='피드백과 수정 범위에 따라 달라질 수 있습니다.',ST={'3~5일':'1~3일','1~2주':'3~7일','1~2일':'1일'};
 function tx(t){if(!/[1-5]\s?~\s?[2-7]\s?[주일]|자료 준비 상황/.test(t))return t;
  var m=t.match(/^(\s*(?:\d \/ 6 · )?)(3~5일|1~2주|1~2일)(\s*)$/);if(m)return m[1]+ST[m[2]]+m[3];
  return t.replace(/베이직\(랜딩 · 원페이지\)은 약 1~2주, 스탠다드\(메인 \+ 서브페이지\)는 약 1~2주, 프리미엄은 약 2~4주가 걸립니다\.|베이직과 스탠다드는 약 1~2주, 프리미엄은 약 2~4주가 걸립니다\./g,'상품과 관계없이 '+W+'가 걸립니다.')
  .replace(/랜딩페이지\(베이직\)와 메인\+서브페이지\(스탠다드\)는 약 1~2주, 브랜드·모션·AI 영상까지 담는 프리미엄은 약 2~4주가 걸립니다\./g,'상품과 관계없이 '+W+'가 걸립니다. '+FB).replace(/스탠다드는 약 1~2주, 프리미엄은 약 2~4주입니다\./g,W+'입니다. '+FB)
  .replace(/스탠다드는 약 1~2주, 프리미엄은 약 2~4주가 걸립니다\.|베이직 기준 약 1~2주가 걸립니다\./g,W+'가 걸립니다.')
  .replace(/(준비되어 있으면 더 빨리 진행할 수 있습니다\.)(?! 피드백)/g,'$1 '+FB)
  .replace('베이직 기준 약 1~2주면',W+'면').replace('제작 범위에 따라 최소 1~3주 소요되며, 단계마다',W+', 피드백에 따라 달라질 수 있습니다. 단계마다')
  .replace(/사진 등 자료 준비 상황에 따라/g,'사진 등 자료 준비와 피드백에 따라').replace(/^(\s*)자료 준비 상황에 따라 달라질 수 있습니다(\s*)$/,'$1자료를 모두 받은 날 기준이며, 피드백과 수정 범위에 따라 달라질 수 있습니다$2').replace(/자료 준비 상황에 따라 달라질 수 있습니다\./g,FB)
  .replace(/기획( ?)\(3~5일\)/g,'기획$1(1~3일)').replace(/(디자인|제작)( ?)\(1~2주\)/g,'$1$2(3~7일)').replace(/오픈( ?)\(1~2일\)/g,'오픈$1(1일)')
  .replace(/약 (1~2|2~4)주/g,'약 1~3주').replace('1~2주 빠른 제작','1~3주 빠른 제작')}
 function node(n){if(n.nodeType===3){var t=n.nodeValue,u=tx(t);if(u!==t)n.nodeValue=u}else if(n.nodeType===1&&!/^(SCRIPT|STYLE)$/.test(n.tagName)){var w=document.createTreeWalker(n,4),x;while(x=w.nextNode())if(!/^(SCRIPT|STYLE)$/.test(x.parentNode.nodeName))node(x)}}
 /* 제작 과정의 기간 표: 0~3주 눈금 */
 function bars(){[].slice.call(document.querySelectorAll('section[data-screen-label="03 Duration"]')).forEach(function(s){
  [].slice.call(s.querySelectorAll('span')).forEach(function(e){if(!e.children.length&&e.textContent.trim()==='4주'&&e.style.display!=='none')e.style.display='none'});
  })}
 function note(){
  var h='제작 기간은 자료를 모두 받은 날부터 계산하며, 피드백과 수정 범위에 따라 달라질 수 있습니다.',g=[].slice.call(document.querySelectorAll('#dlsub .k-plans'));
  var a=document.querySelectorAll('section[data-screen-label="02 Plans"] article');if(a.length)g.push(a[a.length-1].parentNode);
  g.forEach(function(e){if(e.nextElementSibling&&e.nextElementSibling.classList.contains('dlpn'))return;var p=document.createElement('p');p.className='dlpn';p.textContent=h;e.parentNode.insertBefore(p,e.nextSibling)})}
 var Q='section[data-screen-label="03 Duration"] div:is([style*="height:36px"],[style*="height: 36px"])',Z=':not([style*="width:0%"]):not([style*="width: 0%"])';css(Q+'{background-image:none!important}'+Q+'>span:nth-child(1)'+Z+'{width:100%!important}'+Q+'>span:nth-child(2)'+Z+'{width:33.33%!important}'+Q+'>span:nth-child(3){left:33.33%!important}');
 css('#dlsub .dlpn{margin:20px 0 0!important;font:500 15px/1.65 Pretendard,sans-serif!important;color:#c3c7cf!important;text-align:center;word-break:keep-all;text-wrap:balance}@media(max-width:760px){#dlsub .dlpn{font-size:14px!important;margin-top:16px!important}}');
 var R=/^\/column/.test(path)?'body':'#dlm,#dlsub';
 function all(){[].slice.call(document.querySelectorAll(R)).forEach(node);bars();note();[].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).forEach(function(e){var t=e.textContent,u=tx(t);if(u!==t)e.textContent=u})}
 all();addEventListener('load',all);setTimeout(all,1500);if(R==='body')return;
 [].slice.call(document.querySelectorAll('#dlm,#dlsub')).forEach(function(r){new MutationObserver(function(z){z.forEach(function(q){if(q.type==='characterData')node(q.target);else [].slice.call(q.addedNodes).forEach(node)})}).observe(r,{childList:true,characterData:true,subtree:true})});
 [].slice.call(document.querySelectorAll('section[data-screen-label="03 Duration"]')).forEach(function(s){new MutationObserver(bars).observe(s,{attributes:true,attributeFilter:['style'],childList:true,subtree:true})});
}

/* ---------- 회사소개서 내려받기: 제작 기간을 고친 새 파일로 ---------- */
function brochure(){function f(){[].slice.call(document.querySelectorAll('a[href*="designlabs_company_profile.pdf"]')).forEach(function(e){var u=B+'designlabs_company_profile.pdf';if(e.href!==u)e.href=u})}
 f();addEventListener('load',f);setTimeout(f,1500);document.addEventListener('click',f,true)}

/* ---------- 오른쪽 아래 문의 버튼 (PC): 작은 블랙홀. 폰은 아래쪽 줄이 따로 있어서 그대로 둬요 ---------- */
function fabCss(){
 var Q='a[aria-label="견적문의"]',K='a[aria-label="카카오톡 상담"]',P=['.fab ','.k-fc ','[data-screen-label="Floating CTA"] '];
 function s(x,t){return P.map(function(p){return x.map(function(a){return p+a+(t||'')}).join(',')}).join(',')}
 /* 고리는 그림 파일 없이 테두리 선으로만 그려요. 그림이나 가리개로 넣으면 구글이 이 작은 버튼을 '페이지에서 가장 큰 그림'으로 착각해 속도 점수가 떨어져요 */
 function box(t){return P.map(function(p){return p.trim()+t}).join(',')}
 css('@media(min-width:768px){'
 +P.map(function(p){return p.trim()}).join(',')+'{gap:20px!important}.fab .fab-tip{display:none!important}'
 +s([Q,K])+'{--c:#ff8a00;--l:#ffd9a3;position:relative!important;overflow:visible!important;width:68px!important;height:68px!important;border-radius:50%!important;color:var(--l)!important;background:radial-gradient(circle,#04060b 0 62%,rgba(4,6,11,.75) 72%)!important;box-shadow:0 0 34px -4px var(--c),0 0 80px -16px var(--c)!important;transition:transform .3s,box-shadow .3s!important}'
 +s([K])+'{--c:#fee500;--l:#fffbd0}'
 +s([Q,K],'::before')+'{content:"";position:absolute;inset:-1px;border-radius:50%;background:conic-gradient(#fff,var(--l) 8%,var(--c) 24%,rgba(0,0,0,.55) 52%,var(--c) 80%,#fff);-webkit-mask:radial-gradient(closest-side,transparent 90%,#000 93%,#000 98%,transparent);mask:radial-gradient(closest-side,transparent 90%,#000 93%,#000 98%,transparent);animation:dlfab 5s linear infinite}'
 +s([Q,K],'::after')+'{content:"견적문의";position:absolute;right:calc(100% + 14px);top:50%;opacity:0;pointer-events:none;transform:translate(8px,-50%);transition:opacity .25s,transform .25s;padding:8px 12px;border-radius:99px;background:rgba(5,7,13,.78);color:#fff;font:600 15px/1 Pretendard,sans-serif;letter-spacing:-.01em;white-space:nowrap}'
 +s([K],'::after')+'{content:"카톡 상담"}'
 +s([Q,K],' svg')+'{position:absolute!important;left:-20px!important;top:0!important;width:108px!important;height:68px!important;max-width:none!important;box-sizing:border-box!important;padding:20.5px 40.5px!important}'
 +box('::before')+','+box('::after')+'{content:"";position:absolute;right:-20px;bottom:23px;width:108px;height:22px;box-sizing:border-box;z-index:1;pointer-events:none;border-radius:50%;border:3px solid transparent;border-bottom-color:#fff3a0;transform:rotate(-13deg);-webkit-mask:linear-gradient(90deg,transparent 7%,#000 27%,rgba(0,0,0,.35) 44% 56%,#000 73%,transparent 93%);mask:linear-gradient(90deg,transparent 7%,#000 27%,rgba(0,0,0,.35) 44% 56%,#000 73%,transparent 93%)}'
 +box('::before')+'{bottom:111px;border-bottom-color:#ffbf70}'
 +s([Q,K],':hover')+'{transform:scale(1.07)!important;box-shadow:0 0 44px 0 var(--c),0 0 96px -10px var(--c)!important}'
 +s([Q,K],':focus-visible')+'{outline:2px solid #fff!important;outline-offset:5px}'
 +s([Q,K],':hover::after')+','+s([Q,K],':focus-visible::after')+'{opacity:1;transform:translate(0,-50%)}'
 +'@keyframes dlfab{to{transform:rotate(1turn)}}}@media(prefers-reduced-motion:reduce){'+s([Q,K],'::before')+'{animation:none}}');
}

/* ---------- 칼럼: 카톡 버튼 하나만 있던 페이지라 같은 버튼을 넣어요 (PC는 동그라미, 폰은 아래쪽 줄) ---------- */
function fabCol(){
 if(document.querySelector('a[aria-label="카카오톡 상담"]'))return;
 css('.dlfabw{display:none}@media(min-width:768px){.dlfabw{position:fixed;right:clamp(16px,2vw,32px);bottom:clamp(20px,4vh,40px);z-index:48;display:flex;flex-direction:column;align-items:flex-end}.dlfabw a{display:block;text-decoration:none}}');
 var d=document.createElement('div');d.className='dlfabw';d.setAttribute('data-screen-label','Floating CTA');
 d.innerHTML='<a href="/contact" aria-label="견적문의"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg></a><a href="http://pf.kakao.com/_hLxhWX/chat" target="_blank" rel="noopener" aria-label="카카오톡 상담"><svg viewBox="0 0 24 22" fill="currentColor"><path d="M12 1C5.9 1 1 4.9 1 9.7c0 3.1 2 5.8 5.1 7.3l-1.1 4c-.1.4.3.7.6.5l4.7-3.1c.6.1 1.1.1 1.7.1 6.1 0 11-3.9 11-8.7S18.1 1 12 1z"/></svg></a>';
 document.body.appendChild(d);
 /* 폰: 다른 페이지와 같은 아래쪽 문의 줄 */
 css('.dlmb{display:none}@media(max-width:767px){body{padding-bottom:calc(53px + env(safe-area-inset-bottom))!important}.dlmb{display:block;position:fixed;left:0;right:0;bottom:0;z-index:55;background:rgba(8,10,16,.96);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:1px solid #1d2029;padding-bottom:env(safe-area-inset-bottom);word-break:keep-all}.dlmb div{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));height:52px}.dlmb a{display:flex;align-items:center;justify-content:center;gap:6px;color:#fff!important;font:600 13px/1 Pretendard,sans-serif!important;white-space:nowrap;text-decoration:none!important}.dlmb a:first-child{border-right:1px solid #1d2029}.dlmb a:last-child{background:#ff8a00;color:#111!important;font-weight:800!important}}');
 var m=document.createElement('div');m.className='dlmb';
 m.innerHTML='<div><a href="tel:01030934930"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ff8a00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>전화</a><a href="http://pf.kakao.com/_hLxhWX/chat" target="_blank" rel="noopener"><svg width="17" height="17" viewBox="0 0 24 22" fill="#fee500"><path d="M12 1C5.9 1 1 4.9 1 9.7c0 3.1 2 5.8 5.1 7.3l-1.1 4c-.1.4.3.7.6.5l4.7-3.1c.6.1 1.1.1 1.7.1 6.1 0 11-3.9 11-8.7S18.1 1 12 1z"/></svg>카카오 상담</a><a href="/contact"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>견적문의</a></div>';
 document.body.appendChild(m);
}

/* ---------- 기업 홈페이지 제작 사례: 맨 위에 퍼스트 화재특종 손해사정 크게 ---------- */
function firstCase(){
 var g=document.querySelector('#dlsub .k-cases');if(!g||g.closest('.dl-pre'))return false;if(g.querySelector('.dl1st'))return true;
 css('#dlsub .k-case.dl1st{grid-column:1/-1}@media(min-width:861px){#dlsub .k-case.dl1st{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr)}}#dlsub .dl1st .im{aspect-ratio:1600/1013}#dlsub .dl1st .tx{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:14px;padding:clamp(22px,3vw,44px)}#dlsub .dl1st h3{font-size:clamp(20px,2vw,28px);line-height:1.35;word-break:keep-all}#dlsub .dl1st p{margin:0;font-size:16px;line-height:1.7;color:#c3c7cf;word-break:keep-all}#dlsub .dl1st b{color:#ff8a00;font-size:16px;font-weight:700}');
 var a=document.createElement('a');a.className='k-case dl1st';a.href='/case-firstclaim';
 a.innerHTML='<div class="im"><img src="https://cdn.jsdelivr.net/gh/soilgood777-commits/designlabs-media@c2675d2bfde4/case_fc_wd.webp" alt="퍼스트 화재특종 손해사정 기업 홈페이지 제작 사례 화면" loading="lazy" width="1600" height="1013"></div><div class="tx"><span class="tg">프리미엄</span><h3>퍼스트 화재특종 손해사정</h3><p>실제 화재 현장 사진과 수행 실적을 앞에 두고, 어느 화면에서든 카톡과 전화 상담으로 바로 이어지게 만들었습니다.</p><b>제작 사례 자세히 보기 →</b></div>';
 g.insertBefore(a,g.firstChild);return true;
}

/* ---------- 칼럼 폰 메뉴: 예전 메뉴 대신 다른 페이지와 같은 화면 꽉 찬 메뉴를 열어요 ---------- */
function colMenu(){
 var b=document.querySelector('#dl-board'),r=b&&b.shadowRoot;if(!r||!r.querySelector('.bd-burger'))return false;
 css('.dlcm{position:fixed;inset:0;z-index:2147482000;background:#121212;color:#fff;overflow-y:auto;overscroll-behavior:contain;opacity:0;visibility:hidden;transition:opacity .35s,visibility .35s;font-family:Pretendard,"Noto Sans KR",sans-serif;text-align:left;word-break:keep-all}.dlcm.op{opacity:1;visibility:visible}html.dlcmo{overflow:hidden!important}'
 +'.dlcm a{color:#fff!important;text-decoration:none!important}.dlcm .h{display:flex;justify-content:space-between;align-items:center;padding:28px 20px 36px}.dlcm .lg{display:flex;align-items:center;gap:10px;font:700 17px/1.2 Kanit,Pretendard,sans-serif;letter-spacing:.12em}.dlcm .lg i{width:10px;height:10px;border-radius:50%;background:#ff8a00;box-shadow:0 0 10px #ff8a00}'
 +'.dlcm .x{display:flex;align-items:center;gap:14px;height:46px;padding:0 20px;border-radius:99px;border:1px solid #3a3a3a;background:transparent;color:#fff;font:600 12px/1 Kanit,Pretendard,sans-serif;letter-spacing:.24em;cursor:pointer}.dlcm .x span{font-size:14px;letter-spacing:0}'
 +'.dlcm nav{margin:0 20px 40px;border-top:1px solid #2a2a2a}.dlcm .r{position:relative;border-bottom:1px solid #2a2a2a}.dlcm .r>a{display:grid;grid-template-columns:52px minmax(0,1fr) 24px;align-items:center;padding:22px 0}.dlcm .r b{font:400 13px/1.4 Kanit,Pretendard,sans-serif;letter-spacing:.08em;color:#8a8a8a}.dlcm .r strong{display:block;font-size:28px!important;line-height:1.2;font-weight:700;letter-spacing:-.03em}.dlcm .r small{display:block;margin-top:6px;font-size:14px!important;line-height:1.2;color:#8a8a8a}.dlcm .on strong{color:#ff8a00}'
 +'.dlcm .g{position:absolute;right:-4px;top:50%;width:40px;height:40px;margin-top:-20px;padding:0;border-radius:50%;border:1px solid #3a3a3a;background:rgba(255,255,255,.02);cursor:pointer}.dlcm .g::before,.dlcm .g::after{content:"";position:absolute;left:50%;top:50%;width:14px;height:1.6px;margin:-.8px 0 0 -7px;background:#ff8a00;transition:transform .25s}.dlcm .g::after{transform:rotate(90deg)}.dlcm .g[aria-expanded=true]::after{transform:none}'
 +'.dlcm .s{overflow:hidden;max-height:0;visibility:hidden;transition:max-height .35s,visibility .35s}.dlcm .s.op{max-height:640px;visibility:visible}.dlcm .s a{display:block;padding:12px 44px 12px 52px;border-bottom:1px solid #1c1c1c;color:#e2e2e2!important;font-size:15.5px!important;font-weight:600;line-height:1.35}.dlcm .s small{display:block;margin-top:6px;font-size:12px!important;font-weight:400;color:#8a8a8a}.dlcm em{font-style:normal;font-size:10px;font-weight:800;letter-spacing:.06em;color:#ff8a00;border:1px solid rgba(255,138,0,.6);border-radius:99px;padding:2px 7px;margin-left:6px}');
 var M=[['/about','디자인랩스 소개','디자인랩스가 일하는 방식'],['/services','서비스','웹 디자인 · AI 비주얼 · UI/UX · 브랜드'],['/portfolio','포트폴리오','디자인랩스 작업 사례'],['/process','제작 과정','상담부터 오픈까지 6단계'],['/pricing','비용안내','홈페이지 제작 비용 안내'],['/contact','문의하기','홈페이지 제작 상담'],['/column','칼럼','홈페이지 제작 가이드']],
 V=[['/web-design','웹디자인','홈페이지 디자인 · 반응형 리뉴얼'],['/ai-visual','AI 비주얼','AI 광고영상 · 메인 영상'],['/ux-design','UI · UX 설계','메뉴 구조 · 상담 동선'],['/branding','브랜드 아이덴티티','로고 · 컬러 · 서체 기준'],['/maintenance','구축 · 운영','아임웹 구축 · 유지보수'],['/seo','SEO · AEO · GEO<em>PREMIUM</em>','검색 · AI 답변 최적화']];
 var m=document.createElement('div');m.className='dlcm';m.setAttribute('role','dialog');m.setAttribute('aria-label','메뉴');
 m.innerHTML='<div class="h"><a class="lg" href="/"><i></i>DESIGN LABS</a><button type="button" class="x">CLOSE <span>✕</span></button></div><nav>'+M.map(function(a,i){return '<div class="r'+(i===6?' on':'')+'"><a href="'+a[0]+'"><b>0'+(i+1)+'</b><span><strong>'+a[1]+'</strong><small>'+a[2]+'</small></span>'+(i===1?'':'<span>↗</span>')+'</a>'+(i===1?'<button type="button" class="g" aria-label="서비스 하위 메뉴" aria-expanded="false"></button>':'')+'</div>'+(i===1?'<div class="s">'+V.map(function(v){return '<a href="'+v[0]+'">'+v[1]+'<small>'+v[2]+'</small></a>'}).join('')+'</div>':'')}).join('')+'</nav>';
 document.body.appendChild(m);
 function set(o){m.classList.toggle('op',o);document.documentElement.classList.toggle('dlcmo',o);if(o)m.scrollTop=0}
 m.querySelector('.x').onclick=function(){set(false)};
 var g=m.querySelector('.g'),s=m.querySelector('.s');g.onclick=function(){var o=!s.classList.contains('op');s.classList.toggle('op',o);g.setAttribute('aria-expanded',o)};
 addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});addEventListener('pageshow',function(e){if(e.persisted)set(false)});
 r.addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('.bd-burger')){e.preventDefault();e.stopImmediatePropagation();set(true)}},true);
 return true;
}

/* ---------- 폰 메뉴: 글자와 간격을 조금 줄여서 일곱 줄이 한 화면에 다 보이게 (모든 페이지 같게) ---------- */
function menuCss(){
 var L='[data-screen-label="Mobile Menu"]';
 css('@media(max-width:1100px){#dlm .mm b,#dlsub .k-mm nav>a strong,'+L+' span[style*="font-size:28px"],'+L+' span[style*="font-size: 28px"]{font-size:22px!important}.dlcm nav .r strong{font-size:22px!important}'
 +'#dlm .mm-top,#dlsub .k-mm-h,'+L+'>div:first-child:not(.dlfxb),'+L+'>.dlfxb+div,.dlcm .h{padding:18px 20px!important}'
 +'#dlm .mm nav>a,#dlsub .k-mm nav>a,'+L+' a[style*="52px"],.dlcm .r>a{padding-top:14px!important;padding-bottom:14px!important}}');
}

/* ---------- 폰 메뉴 효과: 열면 별빛이 쏟아지고, 블랙홀이 나타나고, 메뉴가 한 줄씩 날아와요 ---------- */
function menuFx(){
 var A='#dlm .mm,#dlsub .k-mm,[data-screen-label="Mobile Menu"],.dlcm',E='cubic-bezier(.16,.8,.24,1)',R='.dlfx nav>a,.dlfx nav>.r,.dlfx a[style*="52px"]';
 css('.dlfx{background:#04060c!important}.dlfx .dl-msubl a,.dlfx .s a{border-color:rgba(255,255,255,.1)!important;text-shadow:0 1px 12px rgba(0,0,0,.9)}.dlfx>*{position:relative;z-index:1}.dlfx>.dlfxb{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}'
 +'.dlfxb i{position:absolute;inset:0;background:url('+B+'menu_bh.webp) 50% 44%/cover;transform-origin:52% 45%;animation:dlfxz 1.5s '+E+' both,dlfxd 14s 1.5s ease-in-out infinite alternate}'
 +'.dlfxb u{position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,6,12,.8),rgba(4,6,12,.5) 60%,rgba(4,6,12,.18)),linear-gradient(rgba(4,6,12,.35),transparent 20% 70%,rgba(4,6,12,.55))}.dlfxb canvas{position:absolute;inset:0;width:100%;height:100%}'
 +'@keyframes dlfxz{from{transform:translate(26%,13%) scale(4.6);opacity:0}28%,45%{opacity:1}to{transform:translate(26%,13%) scale(1.5);opacity:.62}}@keyframes dlfxd{from{transform:translate(26%,13%) scale(1.5);opacity:.62}to{transform:translate(23%,11%) scale(1.62);opacity:.62}}'
 +'@keyframes dlfxi{from{opacity:0;transform:translate3d(70px,26px,0) scale(.8);filter:blur(7px)}to{opacity:1;transform:none;filter:none}}'
 +'@keyframes dlfxl{from{transform:scaleX(0);opacity:1}60%{opacity:1}to{transform:scaleX(1);opacity:0}}'
 +R+'{animation:dlfxi .62s '+E+' both;animation-delay:calc(.22s + var(--i,0)*.065s);border-color:rgba(255,255,255,.13)!important;text-shadow:0 1px 14px rgba(0,0,0,.75)}'
 +'.dlfx .dlfxr::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:linear-gradient(90deg,transparent,#ff8a00 60%,#fff);transform-origin:0 50%;animation:dlfxl .8s ease-out both;animation-delay:calc(.42s + var(--i,0)*.065s);pointer-events:none}.dlfx .dlfxr{position:relative}'
 +'.dlfx .dlfxr:active{background:linear-gradient(90deg,rgba(255,138,0,.28),transparent)}.dlfx small,.dlfx .dl-msubl a small,.dlfx nav .s a small,.dlfx a[style*="52px"] span[style*="14px"]{color:#b9bec9!important}');
 function warp(c){
  var W=innerWidth,H=innerHeight,K=Math.min(2,devicePixelRatio||1),g=c.getContext('2d'),S=[],t0=performance.now(),l=t0,cx=W*.79,cy=H*.6;c.width=W*K;c.height=H*K;g.scale(K,K);
  for(var i=0;i<150;i++)S.push({a:Math.random()*6.283,r:Math.random(),z:.3+Math.random()*.7,o:Math.random()<.28});
  (function f(n){if(!c.isConnected)return;requestAnimationFrame(f);if(document.hidden)return;var e=(n-t0)/1000,d=Math.min(.05,(n-l)/1000);l=n;var v=e<1.1?Math.pow(1-e/1.1,2)*2.6:0;g.clearRect(0,0,W,H);g.lineCap='round';
   S.forEach(function(s){s.r+=(v+.012)*s.z*d;if(s.r>1.15){s.r=v>.2?.03+Math.random()*.2:Math.random();s.a=Math.random()*6.283}
    var D=H*1.05,x=Math.cos(s.a),y=Math.sin(s.a),p=s.r*D,q=Math.max(0,p-v*s.z*150),al=Math.min(1,s.r*3)*(v>.05?.95:.35+.4*Math.abs(Math.sin(e*s.z*1.4+s.a*3)));
    g.globalAlpha=al;g.strokeStyle=s.o?'#ffab52':'#e9f0ff';g.lineWidth=s.z*(v>.05?1.9:1.5);g.beginPath();g.moveTo(cx+x*q,cy+y*q);g.lineTo(cx+x*(p+.6),cy+y*(p+.6));g.stroke()})})(t0)}
 function open(m){return getComputedStyle(m).pointerEvents!=='none'&&getComputedStyle(m).visibility!=='hidden'&&m.getClientRects().length>0}
 function look(){[].slice.call(document.querySelectorAll(A)).forEach(function(m){var o=m.classList.contains('dlcm')?m.classList.contains('op'):open(m),b=m.querySelector(':scope>.dlfxb');
  if(o&&!b){b=document.createElement('div');b.className='dlfxb';b.innerHTML='<i></i><canvas></canvas><u></u>';m.insertBefore(b,m.firstChild);
   var r=[].slice.call(m.querySelectorAll('nav>a,nav>.r,a[style*="52px"]'));r.forEach(function(x,i){x.classList.add('dlfxr');x.style.setProperty('--i',i)});m.classList.add('dlfx');warp(b.querySelector('canvas'))}
  else if(!o&&!b)m.classList.remove('dlfx');else if(!o&&b&&!b.__x){b.__x=1;setTimeout(function(){if(b.parentNode&&!(m.classList.contains('dlcm')?m.classList.contains('op'):open(m))){b.parentNode.removeChild(b);m.classList.remove('dlfx')}else b.__x=0},380)}})}
 if(calm||innerWidth>1100)return;
 /* 누른 뒤 1초 동안 메뉴가 열리거나 닫히는지 지켜봐요 */
 var end=0,on=0;function go(){end=performance.now()+1000;if(on)return;on=1;(function f(){look();if(performance.now()<end)requestAnimationFrame(f);else on=0})()}
 addEventListener('click',go,true);addEventListener('keydown',go,true);
}

/* ---------- 제작 사례 글: 폰은 제목 바로 아래, PC는 오른쪽에 완성된 화면(PC와 폰)을 먼저 보여줘요.
   사진 자리는 상단 코드(Header Code)의 dl-first-css가 처음부터 비워둬서 글이 밀리지 않아요 ---------- */
var CASE={firstclaim:'fc',tanbeauty:'tan',designlabs:'dl',guribk:'gur',derm:'derm',hyunjae:'hyun',adklaw:'adk'}[(path.match(/^\/case-(\w+)\/?$/)||[])[1]];
function caseCss(){var k=B+'wk_'+CASE,W='(100vw - 40px)*.7125';
 css('.dlcs{display:none}@media(max-width:760px),(min-width:1100px){.dlcs{display:block;overflow:hidden;isolation:isolate;border-radius:18px;border:1px solid rgba(255,255,255,.1);background:#0b0e16;perspective:1100px}'
 +'.dlcs::before{content:"";position:absolute;inset:-10%;z-index:-1;background:url('+k+'_bg.webp) center/100% 100%;filter:blur(30px) saturate(1.5) brightness(.8)}.dlcs::after{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(75% 75% at 50% 42%,transparent,rgba(4,6,12,.6))}'
 +'.dlcs img{display:block;width:100%!important;height:auto!important;max-width:none!important}.dlcs .p{position:absolute;left:4.5%;top:7.5%;width:84%;border-radius:8px;overflow:hidden;background:#14161d;box-shadow:0 22px 50px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.16);transform-origin:50% 100%;animation:dlcsp 1s cubic-bezier(.2,.75,.2,1) both}'
 +'.dlcs .p::before{content:"";display:block;height:14px;background:radial-gradient(circle at 11px 50%,#ff5f57 0 2.6px,transparent 3.2px),radial-gradient(circle at 21px 50%,#febc2e 0 2.6px,transparent 3.2px),radial-gradient(circle at 31px 50%,#28c840 0 2.6px,transparent 3.2px),#1a1c24}'
 +'.dlcs .m{position:absolute;right:4%;bottom:5.5%;width:25%;border-radius:13px;overflow:hidden;border:2.5px solid #0a0b0f;background:#0a0b0f;box-shadow:0 0 0 1px rgba(255,255,255,.3),0 18px 40px rgba(0,0,0,.65);animation:dlcsm 1.1s .38s cubic-bezier(.2,.75,.2,1) both}'
 +'@keyframes dlcsp{from{opacity:.35;transform:translateY(12%) rotateX(20deg) scale(.95)}}@keyframes dlcsm{from{opacity:0;transform:translateY(38%)}}'
 /* 아래에 같은 PC·폰 사진이 또 나오는 글은 한 번만 보여요 */
 +(/^(fc|hyun|adk)$/.test(CASE)?'#dlsub .fc-hero+section .fc-shot:first-child,#dlsub .fc-hero+section .fc-shot:first-child+.fc-cap{display:none!important}':'')
 +'}@media(max-width:760px){#dlsub .fc-hero .fc-h1::after{content:"";display:block;height:calc('+W+' + 24px)}.dlcs{position:relative;height:calc('+W+');margin:calc((100vw - 40px)*-.7125 - 2px) 0 2px}}'
 /* PC: 글은 왼쪽, 완성 화면은 비어 있던 오른쪽 */
 +'@media(min-width:1100px){#dlsub .fc-hero .fc-col{position:relative;max-width:1240px;padding-right:56%;box-sizing:border-box}#dlsub .fc-hero .fc-meta{grid-template-columns:1fr 1fr}#dlsub .fc-hero .fc-meta div:nth-child(3){padding-left:0;border-left:0}#dlsub .fc-hero .fc-meta div:nth-child(n+3){border-top:1px solid #2a2d36}'
 +'.dlcs{position:absolute;right:0;top:56px;width:53%;aspect-ratio:16/12;border-radius:24px}.dlcs .p{left:5%;top:9%;width:80%;border-radius:11px}.dlcs .p::before{height:22px;background-position:4px 0}.dlcs .m{right:5%;bottom:6.5%;width:24%;border-radius:22px;border-width:4px}}'
 +'@media(prefers-reduced-motion:reduce){.dlcs .p,.dlcs .m{animation:none}}')}
function caseTop(){
 var h=document.querySelector('#dlsub .fc-hero .fc-h1');if(!h||h.closest('.dl-pre'))return false;if(!S&&innerWidth<1100||document.querySelector('.dlcs'))return true;
 var n=h.textContent.replace(/\s+/g,' ').trim(),d=document.createElement('div'),u=B+'wk_'+CASE;d.className='dlcs';
 d.innerHTML='<div class="p"><img src="'+U('wk_'+CASE+'_pc.webp')+'" fetchpriority="high" width="1280" height="735" alt="'+n+' PC 화면"></div><div class="m"><img src="'+u+'_mo.webp" width="390" height="844" alt="'+n+' 폰 화면"></div>';
 h.parentNode.insertBefore(d,h.nextSibling);return true;
}

/* ---------- PC '서비스' 메뉴: 뒤에 블랙홀, 항목에 마우스를 올리면 그 서비스 사진으로 바뀌어요 ---------- */
function ddCss(){
 var K=['web-design','ai-visual','ux-design','branding','maintenance','seo'],D='linear-gradient(90deg,rgba(6,8,14,.86),rgba(6,8,14,.62) 55%,rgba(6,8,14,.5)),linear-gradient(rgba(6,8,14,.1),rgba(6,8,14,.45))',A='content:"";position:absolute;inset:0;z-index:-1;border-radius:17px;pointer-events:none;';
 css('@media(min-width:1025px){.dl-dd{background:rgba(6,8,14,.97)!important;border-color:rgba(255,255,255,.14)!important}.dl-dd small{color:#b9bec9!important}.dl-dd strong,.dl-dd small,.dl-dd .all{text-shadow:0 1px 10px rgba(0,0,0,.85)}.dl-dd a.all{border-top-color:rgba(255,255,255,.12)!important}'
 +'.dl-dd::after{'+A+'z-index:-2;opacity:0;background:'+D+',url('+B+'menu_bh.webp) 50% 41%/118% auto}.dl-dd.op::after{animation:dlddb .9s cubic-bezier(.16,.8,.24,1) both}'
 +'.dl-dd a.it{transition:background .25s,box-shadow .25s}.dl-dd a.it::after{'+A+'opacity:0;transition:opacity .4s}.dl-dd a.it:hover::after,.dl-dd a.it:focus-visible::after{opacity:1}.dl-dd a.it:hover,.dl-dd a.it:focus-visible{background:linear-gradient(90deg,rgba(255,138,0,.24),rgba(255,138,0,.04))!important;box-shadow:inset 2px 0 0 #ff8a00}'
 +K.map(function(k){return '.dl-dd.op a[href="/'+k+'"]::after{background:'+D+',url('+B+'dd_'+k+(k==='maintenance'?2:'')+'.webp) center/cover #06080e}'}).join('')
 +'@keyframes dlddb{from{opacity:0;background-size:auto,auto,210% auto}to{opacity:1;background-size:auto,auto,118% auto}}@keyframes dlddi{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none}}'
 +K.map(function(k,i){return '.dl-dd.op a.it:nth-child('+(i+1)+')>*{animation:dlddi .34s '+(40+i*35)+'ms ease-out both}'}).join('')
 +'}@media(prefers-reduced-motion:reduce){.dl-dd.op::after{animation:none;opacity:1}.dl-dd.op a.it>*{animation:none!important}}');
}

function run(){fabCss();ddCss();if(!(/^\/column/.test(path)&&LIST)){relCss();wait(rel)}if(/^\/column/.test(path)&&!LIST){wait(sum);wait(more);if(PI){pre('cp_'+PI+'.webp');postCss();wait(post)}}if(CASE){caseCss();wait(caseTop)}menuCss();menuFx();if(/\/company\/?$/.test(path))wait(firstCase);if(/^\/column/.test(path)){fabCol();wait(colMenu)}if(DT){pre(DI);detailCss();if(RICH){midCss();richCss()}if(DT==='seo')readCss()}if(SUB)endCss();if(HERO){pre(HS);heroCss();if(HERO==='svc_hero'){svcCss();typeCss();wait(typePic)}else litCss()}if(path==='/'||/^\/index/.test(path)){mainCss();mainMove();mainShort();whyCss()}else if(/\/column\/?$/.test(path)){if(LIST)pre(MP);columnCss();if(LIST&&(S||innerWidth>=1024)){S?cardCss():cardPc();wait(cards)}}else if(/\/contact\/?$/.test(path)){pre(SG);contactCss();litCss();formCss()}else if(/\/pricing\/?$/.test(path)){price();talk()}else if(/\/about\/?$/.test(path)){pre(HA);tellCss();vowCss();oneCss()}else if(/\/process\/?$/.test(path)){pre(HP);css('@media(max-width:760px){section[data-screen-label="02 Steps"]>div>div:last-child>div>article{padding-top:calc(100% + 54px)!important}section[data-screen-label="01 Process Hero"]{padding:120px 20px 48px!important}section[data-screen-label="01 Process Hero"] .dlh1{min-height:48px}section[data-screen-label="01 Process Hero"] .dlh1 b{flex-basis:100%;font-size:14px!important;line-height:23.1px!important}}')}go()}
function go(){brochure();if(!/^\/column/.test(path)||/idx=(175945713|176047915)/.test(location.search))period();if(path==='/'||/^\/(index|portfolio|landing|hospital)/.test(path))sample();if(DT){wait(detail);if(RICH){wait(mid);wait(rich)}if(DT==='seo')wait(read)}if(SUB)wait(endPage);if(HERO)wait(hero);if(/\/column\/?$/.test(location.pathname))wait(column);else if(/\/about\/?$/.test(location.pathname)){wait(about);wait(tell);wait(one)}else if(/\/process\/?$/.test(location.pathname))wait(proc);else if(/\/pricing\/?$/.test(location.pathname))wait(priceLit);else if(/\/contact\/?$/.test(location.pathname)){wait(contact);wait(form)}else if(location.pathname==='/'||/^\/index/.test(location.pathname)){wait(earth);wait(mainBg);wait(mainOn);wait(mainKakao);wait(whyBg)}}
run();
})();
