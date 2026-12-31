/* Everything on the canvas: the moving pitch, the shot and the save.
   Units: the pitch is 360 wide and 1000 long, own goal at y = 0. */
const Scene=(()=>{
const cv=document.getElementById('cv'),c=cv.getContext('2d'),TAU=Math.PI*2;
const SKIN=['#F2C9A0','#C98A5B','#8A5735','#E0AC7C','#5E3A24'],HAIR=['#1C130E','#3A2417','#0E0B0A','#7A4A21','#1C130E'],US={shirt:'#fff',shade:'#DDE6E1',shorts:'#0D1B14',num:'#0D1B14'},ZONE=[120,310,500,690,880];
let W=0,H=0,k=1,t=0,last=0,cam=500,token=0,idle=true,nextIdle=0,cheer=0,conf=[],them={shirt:'#1F5EFF',shade:'#1748CC',shorts:'#fff',num:'#fff'},led='',P=[],ball={x:180,y:500,z:0},own=null,tw=null,g=null;
const lerp=(a,b,u)=>a+(b-a)*u,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},seg=(x,y,X,Y,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()},disc=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const fit=()=>{const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);k=Math.max(W<520?W/360:0,H/235)};
const seer=new ResizeObserver(fit);seer.observe(cv);

const reset=()=>{P=[];const add=(team,l)=>l.forEach(([hx,hy],i)=>P.push({team,hx,hy,x:hx,y:hy,gk:!i,i,n:[1,4,5,8,9,7][i],ph:i*1.7,run:0,fx:null}));
 add('us',[[180,26],[90,250],[270,250],[180,420],[105,590],[258,620]]);add('them',[[180,972],[90,770],[270,770],[196,590],[110,420],[262,396]]);ball={x:180,y:500,z:0};own=null;tw=null;cam=500;g=null;give('us',2,true)};
const near=(team,x,y,not)=>P.filter(p=>p.team==team&&!p.gk&&p!=not).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
function give(team,z,now){const y=ZONE[z],p=near(team,180,y);for(const q of P)q.fx=null;p.fx=180;p.fy=y;if(now){p.x=180;p.y=y}own=p;ball.x=p.x;ball.y=p.y}
const guard=f=>{const n=token;return new Promise(r=>f(v=>n==token&&r(v)))};
/* move the ball to a team mate */
const pass=(team,z)=>guard(done=>{const x=70+Math.random()*220,y=ZONE[z]+(z&&z<4?Math.random()*40-20:0),p=near(team,x,y,own);if(own)own.fx=null;own=null;p.fx=x;p.fy=y;const d=Math.hypot(x-ball.x,y-ball.y);
 tw={x0:ball.x,y0:ball.y,x1:x,y1:y,t:0,d:.45+d/620,h:d>230?46:8,end(){own=p;done()}}});
/* the other side gets a foot in */
const steal=team=>guard(done=>{const dir=team=='us'?-1:1,x=cl(ball.x+Math.random()*60-30,40,320),y=ball.y+dir*34,p=near(team,x,y);if(own)own.fx=null;own=null;p.fx=x;p.fy=y;tw={x0:ball.x,y0:ball.y,x1:x,y1:y,t:0,d:.5,h:4,end(){own=p;done()}}});

/* one footballer, about 52 units tall, feet at the origin */
function man(x,y,s,o){c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';
 if(!o.air){c.fillStyle='#0003';c.beginPath();c.ellipse(2,1,13,4,0,0,TAU);c.fill()}
 if(o.rot){c.translate(0,-26);c.rotate(o.rot);c.translate(0,26)}
 const sw=Math.sin(o.ph)*o.run,kit=o.kit,sk=SKIN[o.i%5];
 for(const q of[-1,1]){const u=sw*q*5,l=Math.max(0,sw*q)*5;seg(q*4,-14,q*4.4+u*.2,-8-l,5,sk);seg(q*4.4+u*.2,-8-l,q*4.6+u*.3,-3-l,4.6,kit.shirt);seg(q*4.6+u*.3,-1.5-l,q*6.6+u*.3,-1.5-l,4,'#0D1B14')}
 c.fillStyle=kit.shorts;rr(-8.5,-20,17,9,3);
 for(const q of[-1,1]){const up=o.arms;let ax=q*13.5,ay=-22+sw*q*-4;if(up=='wide'){ax=q*20;ay=-31}if(up=='high'){ax=q*13;ay=-50}seg(q*8,-32,lerp(q*8,ax,.55),lerp(-32,ay,.55),5.6,kit.shirt);seg(lerp(q*8,ax,.55),lerp(-32,ay,.55),ax,ay,4.4,sk);if(o.gk)disc(ax,ay,4.4,'#fff')}
 c.fillStyle=kit.shirt;rr(-9.5,-36,19,18,5);c.fillStyle=kit.shade;rr(2,-36,7.5,18,[0,5,5,0]);
 if(o.back){c.fillStyle=kit.num;c.font='800 11px "Barlow Condensed",Arial';c.textAlign='center';c.fillText(o.n,0,-23)}
 disc(-8,-43,2,sk);disc(8,-43,2,sk);disc(0,-44,8.4,sk);c.fillStyle=HAIR[o.i%5];
 if(o.back){c.beginPath();c.arc(0,-45,8.7,Math.PI*.9,Math.PI*2.1);c.quadraticCurveTo(0,-34,-8.2,-42);c.fill()}
 else{c.beginPath();c.arc(0,-45.5,8.7,Math.PI,TAU);c.quadraticCurveTo(3,-50,-8.7,-45.5);c.fill();disc(-3,-43,1.3,'#0D1B14');disc(3,-43,1.3,'#0D1B14');seg(-2,-39,2,-39,1.2,'#0D1B14')}
 c.restore()}
function football(x,y,r){c.fillStyle='#0003';c.beginPath();c.ellipse(x,y+r*.9,r,r*.35,0,0,TAU);c.fill();disc(x,y,r,'#fff');c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();const a=t*5;disc(x,y,r*.34,'#0D1B14');for(let i=0;i<5;i++)disc(x+Math.cos(a+i*TAU/5)*r*.95,y+Math.sin(a+i*TAU/5)*r*.95,r*.28,'#0D1B14');c.restore();c.strokeStyle='#0D1B14';c.lineWidth=Math.max(1,r*.14);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
function crowd(y0,y1){c.fillStyle='#122A1D';c.fillRect(0,y0,W,y1-y0);const col=['#fff',them.shirt,'#FFE04A','#fff','#7FA08D',them.shirt];let n=0;for(let y=y1-3,r=0;y>y0-8;y-=12,r++)for(let x=(r%2)*7-4;x<W+8;x+=14){n++;const b=Math.max(0,Math.sin(t*(cheer>0?13:2.2)+n*1.9))*(cheer>0?7:1.4);disc(x,y-b-7,4,SKIN[n*7%5]);c.fillStyle=col[(n*5+r)%6];rr(x-5,y-b-3,10,9,3)}}
function board(y,h){c.fillStyle='#0D1B14';c.fillRect(0,y,W,h);c.font=`700 ${h*.68}px Barlow,Arial`;c.textAlign='left';c.fillStyle='#FFE04A';const w=c.measureText(led).width+60;if(led)for(let x=-(t*44)%w;x<W;x+=w)c.fillText(led,x,y+h*.75)}
function net(x,y,w,h){c.fillStyle='#ffffff1c';c.fillRect(x,y,w,h);c.strokeStyle='#ffffff70';c.lineWidth=1;c.beginPath();const s=Math.max(5,w/22);for(let i=x+s;i<x+w;i+=s){c.moveTo(i,y);c.lineTo(i,y+h)}for(let j=y+s;j<y+h;j+=s){c.moveTo(x,j);c.lineTo(x+w,j)}c.stroke();c.strokeStyle='#fff';c.lineWidth=Math.max(3,w/54);c.lineJoin='round';c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y);c.lineTo(x+w,y);c.lineTo(x+w,y+h);c.stroke()}

function pitch(dt){
 if(idle&&t>nextIdle&&!tw){nextIdle=t+1.9;pass('us',1+Math.floor(Math.random()*3))}
 if(tw){tw.t+=dt;const u=Math.min(1,tw.t/tw.d),e=1-(1-u)**2;ball.x=lerp(tw.x0,tw.x1,e);ball.y=lerp(tw.y0,tw.y1,e);ball.z=Math.sin(Math.PI*u)*tw.h;if(u==1){const f=tw.end;tw=null;ball.z=0;f()}}
 const dir=o=>o.team=='us'?1:-1;
 for(const p of P){let tx=p.hx+(ball.x-180)*.18+Math.sin(t*.9+p.i*2+(p.team=='us'?0:1))*9,ty=p.gk?p.hy:cl(500+(p.hy-500)*(idle?.5:.8)+(ball.y-500)*(idle?.7:.55)+Math.cos(t*.7+p.i)*9,50,950);if(p.fx!=null){tx=p.fx+Math.sin(t*2)*6;ty=p.fy+Math.cos(t*1.5)*5}
  const vx=(tx-p.x)*Math.min(1,dt*3.4),vy=(ty-p.y)*Math.min(1,dt*3.4);p.x+=vx;p.y+=vy;const sp=Math.hypot(vx,vy)/Math.max(dt,.001);p.run=lerp(p.run,cl(sp/38,.22,1),.2);p.ph+=dt*(5+p.run*13)}
 if(own&&!tw){ball.x=own.x+9;ball.y=own.y+dir(own)*7;ball.z=Math.abs(Math.sin(t*7))*2.5}
 cam=lerp(cam,cl(ball.y,82,918),Math.min(1,dt*3.2));
 const ox=W/2-180*k,X=x=>ox+x*k,Y=y=>H*.6-(y-cam)*k;
 c.fillStyle='#178742';c.fillRect(0,0,W,H);
 for(let i=0;i<20;i++){c.fillStyle=i%2?'#1C9A4B':'#22A653';c.fillRect(X(0),Y((i+1)*50),360*k,50*k+1)}
 c.strokeStyle='#ffffffd9';c.lineWidth=2.4*k;c.strokeRect(X(4),Y(996),352*k,992*k);c.beginPath();c.moveTo(X(4),Y(500));c.lineTo(X(356),Y(500));c.stroke();c.beginPath();c.arc(X(180),Y(500),52*k,0,TAU);c.stroke();disc(X(180),Y(500),3.4*k,'#fff');
 for(const[y,s]of[[996,-1],[4,1]]){c.strokeRect(X(78),Math.min(Y(y),Y(y+s*130)),204*k,130*k);c.strokeRect(X(130),Math.min(Y(y),Y(y+s*48)),100*k,48*k);disc(X(180),Y(y+s*92),2.6*k,'#fff')}
 if(Y(1018)>-60){crowd(-10,Y(1024)-16*k);board(Y(1024)-16*k,18*k);net(X(138),Y(996)-36*k,84*k,36*k)}
 const all=[...P].sort((a,b)=>b.y-a.y);let drawn=false;const db=()=>{drawn=true;c.fillStyle='#0003';c.beginPath();c.ellipse(X(ball.x),Y(ball.y)+4*k,5*k,2*k,0,0,TAU);c.fill();football(X(ball.x),Y(ball.y)-ball.z*k,(5.4+ball.z*.05)*k)};
 for(const p of all){if(!drawn&&ball.y>p.y)db();const y=Y(p.y);if(y>-20&&y<H+70*k)man(X(p.x),y,k*.92,{kit:p.gk?(p.team=='us'?{shirt:'#FF9BD0',shade:'#E77DB6',shorts:'#0D1B14',num:'#0D1B14'}:{shirt:'#C6F24E',shade:'#A6D22F',shorts:'#0D1B14',num:'#0D1B14'}):p.team=='us'?US:them,back:p.team=='us',i:p.i+(p.team=='us'?0:2),n:p.n,ph:p.ph,run:p.run,gk:p.gk,arms:cheer>0&&p.team==g_cheer?'high':0})}
 if(!drawn)db();
 if(own&&!idle&&!tw){const y=Y(own.y)-60*k;c.fillStyle='#FFE04A';c.beginPath();c.moveTo(X(own.x)-6*k,y);c.lineTo(X(own.x)+6*k,y);c.lineTo(X(own.x),y+7*k);c.fill()}}
let g_cheer='us';

/* front-on view of a goal, used for shots and saves */
const SPOT=[-.62,0,.62],shape=()=>{const h=H*.46,w=Math.min(W*.86,h*2.5),top=H*.25;return{w,h,top,g:top+h,x:u=>W/2+u*w/2}};
function goal(dt){const s=shape(),y0=H-20;crowd(-10,s.g-s.h*.22);c.fillStyle='#0D1B1473';c.fillRect(0,0,W,s.g);board(s.g-s.h*.22,Math.max(17,H*.075));c.fillStyle='#22A653';c.fillRect(0,s.g,W,H);c.fillStyle='#1C9A4B';c.fillRect(0,s.g+(H-s.g)*.42,W,H);c.fillStyle='#fff';c.fillRect(0,s.g-1,W,3);net(W/2-s.w/2,s.top,s.w,s.h);
 const e=t-g.t0,mk=s.h*.84/52;let kx=g.kx,rot=0,lift=0,bx=W/2,by=y0,br=H*.052,arms='wide';
 if(g.kind=='shoot'){
  if(g.s=='aim'){g.x=Math.sin(e*g.w)*1.12;g.kx=kx=Math.sin(e*g.w2+g.ph)*.52}
  else{const u=cl(e/.5,0,1),q=1-(1-u)**2,dest=g.r=='save'?g.x*.96:cl(g.x>g.k0?g.k0+.3:g.k0-.3,-.8,.8);kx=lerp(g.k0,dest,q);const dv=dest-g.k0;rot=cl(dv*5,-1.25,1.25)*q;lift=Math.sin(Math.PI*u*.6)*s.h*.16;bx=lerp(W/2,s.x(g.x*(g.r=='wide'?1.12:1)),q);by=lerp(y0,s.top+s.h*.4,q)-Math.sin(Math.PI*u)*H*.06;br=lerp(br,H*.034,q);
   if(u==1&&g.r=='save'){bx=s.x(kx)+(rot>0?1:rot<0?-1:0)*s.h*.3}
   if(u==1&&!g.f){g.f=1;if(g.r=='goal')party('us');setTimeout(g.end,850)}}}
 else{const U=g.fly?cl((t-g.fly)/g.dur,0,1):0;if(g.s=='ready'&&e>.9){g.s='look';g.t0=t}
  if(g.s=='look'){const i=Math.floor((t-g.t0)/.36);if(i>=g.fakes.length){g.s='fly';g.fly=t}else g.cue=g.fakes[i]}
  if(g.s=='fly')g.cue=g.spot;
  if(g.dive!=null){const u=cl((t-g.dt)/.34,0,1),q=1-(1-u)**2;kx=SPOT[g.dive]*q;rot=SPOT[g.dive]*1.9*q;lift=Math.sin(Math.PI*u*.6)*s.h*(g.dive==1?.05:.16)}
  if(U){const q=U**1.15;bx=lerp(W/2,s.x(SPOT[g.spot]),q);by=lerp(y0,s.top+s.h*.42,q)-Math.sin(Math.PI*U)*H*.05;br=lerp(br,H*.034,q);if(U==1&&!g.f){g.f=1;g.r=g.dive==g.spot?'save':'in';if(g.r=='in')party('them');setTimeout(g.end,850)}}}
 const back=g.kind=='shoot'?US:them;
 man(s.x(kx),s.g+4-lift,mk,{kit:g.kind=='shoot'?{shirt:'#C6F24E',shade:'#A6D22F',shorts:'#0D1B14',num:'#0D1B14'}:{shirt:'#FF9BD0',shade:'#E77DB6',shorts:'#0D1B14',num:'#0D1B14'},i:g.kind=='shoot'?2:0,n:1,ph:t*6,run:.35,gk:1,arms,rot,air:lift>2});
 const kick=g.fly||g.s=='fly'?1:0;man(W/2-H*.17,H+H*.06,mk*1.12,{kit:back,back:1,i:g.kind=='shoot'?4:3,n:9,ph:kick?1.4:t*5,run:kick?1.5:.25});
 if(g.kind=='shoot'&&g.s=='aim'||g.kind=='save'&&g.cue!=null&&!g.f){const x=g.kind=='shoot'?s.x(g.x):s.x(SPOT[g.cue]),y=s.top+s.h*.4,r=s.h*.17,hot=g.kind=='shoot'||g.s=='fly';c.lineWidth=7;c.strokeStyle='#0D1B14';c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.lineWidth=4;c.strokeStyle=hot?'#FFE04A':'#fff';c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();if(hot)disc(x,y,r*.22,'#FFE04A')}
 football(bx,by,br)}
const party=who=>{g_cheer=who;cheer=2.4;if(who=='us')for(let i=0;i<70;i++)conf.push({x:Math.random()*W,y:-Math.random()*H*.6,v:90+Math.random()*130,s:Math.random()*6,c:['#fff','#FFE04A','#52D987','#FF9BD0'][i%4]})};
/* tap when the ring is clear of the keeper: 'goal', 'save' or 'wide' */
const shoot=easy=>guard(done=>{g={kind:'shoot',s:'aim',t0:t,w:easy?2:2.7,w2:1.7+Math.random()*.7,ph:Math.random()*6,kx:0,x:0,end:()=>done(g.r)}});
const strike=()=>{if(g?.s!='aim'||t-g.t0<.25)return false;g.k0=g.kx;g.r=Math.abs(g.x)>.94?'wide':Math.abs(g.x-g.kx)<.3?'save':'goal';g.s='shot';g.t0=t;return true};
/* two looks to throw you off, then the real one */
const save=()=>guard(done=>{const spot=Math.floor(Math.random()*3);let a=Math.floor(Math.random()*3),b=(a+1+Math.floor(Math.random()*2))%3;g={kind:'save',s:'ready',t0:t,spot,fakes:[a,b],dur:.95,kx:0,dive:null,end:()=>done(g.r)}});
const dive=i=>{if(g?.kind!='save'||g.dive!=null||g.s=='ready'||g.f)return false;g.dive=i;g.dt=t;return true};
const back=(team,z)=>{g=null;give(team,z,true);cam=ZONE[z]};

function frame(n){requestAnimationFrame(frame);const dt=Math.min(.05,(n-last)/1e3||0);last=n;if(!W||cv.offsetParent===null||document.hidden)return;t+=dt;cheer-=dt;c.clearRect(0,0,W,H);g?goal(dt):pitch(dt);
 conf=conf.filter(p=>p.y<H+10);for(const p of conf){p.y+=p.v*dt;c.fillStyle=p.c;c.save();c.translate(p.x+Math.sin(t*3+p.s)*9,p.y);c.rotate(t*4+p.s);c.fillRect(-4,-2.5,8,5);c.restore()}}
reset();fit();requestAnimationFrame(frame);
return{pass,steal,shoot,strike,save,dive,back,mode:()=>g?.kind,where:e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;return x<.38?0:x>.62?2:1},
 setup(kit,text,play){token++;them=kit;led=text;idle=!play;conf=[];cheer=0;reset();nextIdle=t+.6},stop(){token++}}
})();
