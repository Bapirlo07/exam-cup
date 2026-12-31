/* Exam Cup: match rules, questions, screens and saved progress. */
{
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),fmt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const line=(d,w=2.5)=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const I={x:line('M5 5l14 14M19 5L5 19',3),tick:line('M5 12.5l5 5L19 7',3.5),on:line('M4 9.5v5h4l5 4v-13l-5 4zM16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11'),off:line('M4 9.5v5h4l5 4v-13l-5 4zM17 9.5l5 5M22 9.5l-5 5')};
const KIT=[{shirt:'#1F5EFF',shade:'#1748CC',shorts:'#fff',num:'#fff'},{shirt:'#D81E32',shade:'#A91626',shorts:'#fff',num:'#fff'},{shirt:'#FF8A1E',shade:'#DB6F0B',shorts:'#0D1B14',num:'#0D1B14'}],CUP=['Networks Cup','Software Cup','Algorithms Cup'];
/* team name, scoreboard code, badge pattern */
const TEAM={n1:['Layer Rovers','LAY','hoops'],n2:['Stateless Athletic','WEB','half'],n3:['Handshake Town','TCP','sash'],n4:['Router Wanderers','RTR','stripes'],n5:['Packet County','PKT','chev'],o1:['Kernel City','KER','half'],o2:['Deadlock Albion','LOK','stripes'],s1:['Cipher Stanley','SEC','sash'],e1:['Essay Academicals','ESS','hoops'],
 d1:['Actor Athletic','ACT','sash'],d2:['Diamond Rovers','CLS','half'],d3:['Lifeline Town','SEQ','stripes'],d4:['Transition City','STA','chev'],d5:['SOLID Wanderers','SOL','hoops'],d6:['Pattern Albion','PAT','stripes'],d7:['Clean Sheet County','CLN','half'],d8:['Monolith United','ARC','sash'],d9:['LocalBank Borough','BNK','hoops'],
 a1:['Big-O Borough','BGO','half'],a2:['Stack End','STK','hoops'],a3:['Binary Forest','TRE','stripes'],a4:['Heap Harriers','HEP','chev'],a5:['Merge Villa Road','SRT','sash'],a6:['Dijkstra Dynamo','DIJ','stripes'],a7:['Prefix Park','KMP','hoops']};
let uid=0;function crest(id){const[,code,p]=id=='me'?['','YOU','half']:TEAM[id],m=id=='me'?null:KIT[TP[id].mod],a=m?m.shirt:'#fff',b=m?m.shade:'#0D1B14',u='c'+uid++;
 const s={hoops:[8,24,40].map(y=>`<path d="M0 ${y}h48v8H0z"/>`).join(''),stripes:[6,20,34].map(x=>`<path d="M${x} 0h8v58h-8z"/>`).join(''),half:'<path d="M24 0h24v58H24z"/>',sash:'<path d="M-4 44L36-6h16L4 60z"/>',chev:'<path d="M0 6l24 16L48 6v11L24 33 0 17zM0 34l24 16 24-16v11L24 61 0 45z"/>'}[p];
 return`<svg viewBox="0 0 48 56" aria-hidden="true"><clipPath id="${u}"><path d="M3 3h42v27c0 13-11 20-21 24C14 50 3 43 3 30z"/></clipPath><g clip-path="url(#${u})"><path d="M0 0h48v58H0z" fill="${a}"/><g fill="${b}">${s}</g><path d="M0 16h48v17H0z" fill="#0D1B14"/></g><path d="M3 3h42v27c0 13-11 20-21 24C14 50 3 43 3 30z" fill="none" stroke="#0D1B14" stroke-width="3"/><text x="24" y="29.5" text-anchor="middle" fill="#fff" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="15">${code}</text></svg>`}

/* ── saved progress ── */
const KEY='bug-catcher-1',TP=Object.fromEntries(TOPICS.map(t=>[t.id,t])),of=t=>BANK.filter(b=>b.t==t),blank=()=>({q:{},xp:0,days:{},best:{},snd:0,m:{}});let S=blank();
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const played=r=>r?r.w+r.d+r.l:0;
const merge=(a,b)=>{const o={...blank(),...a,q:{...a.q},days:{...a.days},best:{...a.best},m:{...a.m},xp:Math.max(a.xp||0,b.xp||0)};
 for(const i in b.q||{})if(!o.q[i]||o.q[i][1]<b.q[i][1])o.q[i]=b.q[i];for(const i in b.m||{})if(played(b.m[i])>played(o.m[i]))o.m[i]=b.m[i];
 for(const k of['days','best'])for(const i in b[k]||{})o[k][i]=Math.max(o[k][i]||0,b[k][i]);return o};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const box=b=>S.q[b.id]?.[0]??-1,prog=t=>{const l=of(t);return l.filter(b=>box(b)>0).length/l.length},won=t=>(S.m[t]?.w||0)>0;
const mark=(id,ok)=>{const r=S.q[id]||[0,0,0,0];S.q[id]=[ok?Math.min(4,r[0]+1):0,Math.floor(Date.now()/1e3),r[2]+(ok?1:0),r[3]+(ok?0:1)]};
const dk=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const streak=()=>{const d=new Date();let n=0;if(!S.days[dk(d)])d.setDate(d.getDate()-1);while(S.days[dk(d)]){n++;d.setDate(d.getDate()-1)}return n};
const left=m=>{const a=new Date(MODS[m].when),b=new Date();return a<b?-1:Math.round((new Date(a.getFullYear(),a.getMonth(),a.getDate())-new Date(b.getFullYear(),b.getMonth(),b.getDate()))/864e5)};
const open=()=>{const o=[0,1,2].filter(m=>left(m)>=0);return o.length?o:[0,1,2]};

/* ── sound, off until switched on ── */
let ac;const snd=f=>{if(!S.snd)return;try{ac??=new AudioContext();ac.resume();f(ac,ac.currentTime)}catch{}};
const tone=(...n)=>snd((a,t)=>n.forEach((h,i)=>{const o=a.createOscillator(),g=a.createGain(),s=t+i*.09;o.type='triangle';o.frequency.value=h;g.gain.setValueAtTime(.15,s);g.gain.exponentialRampToValueAtTime(.001,s+.17);o.connect(g).connect(a.destination);o.start(s);o.stop(s+.18)}));
const roar=(d=1.6,v=.16)=>snd((a,t)=>{const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=700;f.Q.value=.6;g.gain.setValueAtTime(.01,t);g.gain.linearRampToValueAtTime(v,t+.2);g.gain.linearRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(a.destination);s.start()});
const whistle=()=>tone(2100,2300,2100),buzz=()=>{try{navigator.vibrate?.(60)}catch{}};

/* ── small helpers ── */
let run=0,G=null,Q=null;
const once=f=>{const n=run;return new Promise(r=>f(v=>{if(n==run)r(v)}))},wait=ms=>once(r=>setTimeout(r,ms));
const say=s=>$('com').innerHTML=s?`<span>${esc(s)}</span>`:'',shout=s=>{$('big').innerHTML=`<b>${s}</b>`;setTimeout(()=>$('big').innerHTML='',1100)};
const top0=()=>scrollTo(0,0),panel=h=>{$('stage').classList.toggle('tall',/data-(shoot|dive)/.test(h));$('fb').innerHTML='';$('panel').innerHTML=`<div class="wrap">${h}</div>`};
const tapped=()=>once(r=>{Q={pick:r}});
function stop(){run++;clearInterval(timer);Q=null;Scene.stop();$('fb').innerHTML='';say('');$('big').innerHTML=''}
function view(v){$('home').hidden=v!='home';$('game').hidden=v=='home';$('stage').hidden=v=='drill'||v=='result';$('stage').className=v;$('hud').hidden=v!='match';top0()}

/* ── home ── */
const nextUp=()=>{const m=open()[0];return TOPICS.filter(t=>t.mod==m).sort((a,b)=>won(a.id)-won(b.id)||prog(a.id)-prog(b.id))[0].id};
function home(){stop();G=null;const n=nextUp();document.body.className='';Scene.setup(KIT[TP[n].mod],'');view('home');
 const w=TOPICS.filter(t=>won(t.id)).length,e=BANK.filter(b=>box(b)==0).length,s=streak();
 $('sum').innerHTML=Object.keys(S.m).length?`<b>${w} of 25</b> teams beaten. ${s>1?`<b>${s} days</b> in a row.`:'Beat them all before your exams.'}`:'Right answers keep the ball. You take the shots and make the saves.';
 $('nx').textContent=TP[n].name;$('tr').hidden=!e;$('tn').textContent=e+' to redo';$('snd').innerHTML=S.snd?I.on:I.off;$('snd').setAttribute('aria-pressed',!!S.snd);
 $('cups').innerHTML=[0,1,2].sort((a,b)=>(left(a)<0)-(left(b)<0)||a-b).map(m=>{const x=MODS[m],d=left(m),l=TOPICS.filter(t=>t.mod==m),b=S.best['mock'+m];return`<section class="cup m${m}"><header><div class="wrap"><div><h2>${CUP[m]}</h2><p>${x.code}, ${x.label}</p><p>${l.filter(t=>won(t.id)).length} of ${l.length} beaten</p></div><div class="days">${d<0?'Exam done':`<b>${d||'Go'}</b>${d?d==1?'day left':'days left':'today'}`}</div></div></header><div class="wrap">
 ${l.map(t=>{const r=S.m[t.id],k=Math.round(prog(t.id)*100);return`<button class="fix" data-team="${t.id}">${crest(t.id)}<div><h3>${TEAM[t.id][0]}</h3><p>${esc(t.name)}</p><div class="kn" role="img" aria-label="${k}% known"><i style="width:${k}%"></i></div></div><div class="r">${r?`<b>${r.last[0]}–${r.last[1]}</b>${r.last[0]>r.last[1]?'Won':r.last[0]<r.last[1]?'Lost':'Drew'}`:'To play'}</div></button>`}).join('')}
 <button class="b dark" data-mock="${m}"><span>Mock paper<small>14 questions, no football</small></span><span>${b==null?'Start':`Best ${b}/14`}</span></button></div></section>`}).join('')}
function brief(id){const t=TP[id],d=$('sheet'),r=S.m[id];d.className='m'+t.mod;d.innerHTML=`<div class="vs">${crest(id)}<div><h2 id="dt">${TEAM[id][0]}</h2><p>${esc(t.name)}. ${r?`Won ${r.w}, drew ${r.d}, lost ${r.l}.`:'First meeting.'}</p></div><button data-close aria-label="Close">${I.x}</button></div><div class="talk"><h3>Team talk</h3><ul class="notes">${t.notes.map(n=>`<li>${fmt(n)}</li>`).join('')}</ul><button class="b go" data-kick="${id}">Kick off</button></div>`;d.showModal()}

/* ── questions ── */
const score=b=>(box(b)<0?3:box(b)*10)+Math.random()*7;
const item=b=>{const o=b.k=='G'?{...b.f(),k:'M'}:{...b};o.id=b.id;o.t=b.t;o.p=b.p;delete o.f;delete o.g;if(o.k=='M')o.s=shuf(o.o);if(o.k=='A')o.s=shuf([...o.r,...o.x]);if(o.k=='P'){o.l=shuf(o.s.map(x=>x[0]));o.rt=shuf(o.s.map(x=>x[1]))}if(o.k=='O'){do o.m=shuf(o.s);while(o.m.join()==o.s.join())}return o};
const answer=q=>q.k=='M'?q.o[0]:q.k=='A'?q.r.join(', '):q.k=='T'?(q.a?'True':'False'):q.k=='O'?q.s.join(' → '):q.s.map(x=>x.join(': ')).join(', ');
function draw(kinds){const pool=G.id?of(G.id):BANK.filter(b=>open().includes(TP[b.t].mod)),free=pool.filter(b=>!G.used.includes(b.id)),want=free.filter(b=>kinds.includes(b.k)),l=want.length?want:free.length?free:pool,b=l.map(b=>[score(b),b]).sort((a,b)=>a[0]-b[0])[0][1];G.used.push(b.id);return item(b)}
let timer=0;
/* ask one question: resolves true or false once the player has seen why */
const ask=(q,{tag='',limit=0,quiet=false,again=false}={})=>once(done=>{
 const[h,...x]=q.q.split('\n'),how={A:'Tap all that apply',O:'Tap in order',P:'Tap a left one, then its match',T:'True or false'}[q.k]||'';
 panel(`<p class="tag"><span>${esc(tag)}</span><span>${how}</span></p>${limit?'<div class="clock"><i style="width:100%"></i></div>':''}<h2 class="q" tabindex="-1">${fmt(h)}</h2>${x.length?`<pre>${esc(x.join('\n'))}</pre>`:''}${q.k=='P'?`<div class="opts pairs">${q.l.map((a,i)=>`<button class="b opt" data-l="${i}">${fmt(a)}</button><button class="b opt" data-r="${i}">${fmt(q.rt[i])}</button>`).join('')}</div>`:`<div class="opts ${q.k=='T'?'two':''}">${(q.k=='T'?['True','False']:q.k=='O'?q.m:q.s).map((s,i)=>`<button class="b opt" data-o="${i}">${q.k=='T'?'':`<span class="n">${q.k=='M'?i+1:''}</span>`}<span>${fmt(s)}</span></button>`).join('')}</div>`}${'AO'.includes(q.k)?'<button class="b check" data-check disabled>Check</button>':''}`);
 Q={q,sel:[],slip:0,L:null,over:false,quiet,again,done};top0();$('panel').querySelector('.q').focus({preventScroll:true});
 if(limit){let ms=limit*1e3,n=performance.now();clearInterval(timer);timer=setInterval(()=>{const p=performance.now();if(!document.hidden)ms-=p-n;n=p;const i=$('panel').querySelector('.clock i');if(i)i.style.width=Math.max(0,ms/limit/10)+'%';if(ms<=0)judge(false,null,true)},100)}});
const ob=i=>$('panel').querySelector(`[data-o="${i}"]`);
function judge(ok,i,late){const{q,again,quiet,done}=Q;if(Q.over)return;Q.over=true;clearInterval(timer);if(!again)mark(q.id,ok);save();
 if(quiet){Q=null;return done(ok)}
 const o=$('panel').querySelector('.opts');o.dataset.done=1;$('panel').querySelector('.check')?.remove();
 if(q.k=='M')q.s.forEach((s,n)=>ob(n).classList.toggle('y',s==q.o[0]));if(q.k=='T')ob(q.a?0:1).classList.add('y');
 if(q.k=='A')q.s.forEach((s,n)=>{const r=q.r.includes(s);ob(n).classList.toggle('y',r);if(!r&&Q.sel.includes(n))ob(n).classList.add('z')});
 if(q.k=='O')o.innerHTML=q.s.map((s,n)=>`<button class="b opt y"><span class="n">${n+1}</span><span>${fmt(s)}</span></button>`).join('');
 if(q.k=='P')for(const x of o.children)x.classList.add('y');if(!ok&&i!=null)ob(i).classList.add('z');
 if(ok){tone(520,700);if(G)G.why=q.w;Q=null;return setTimeout(()=>done(true),q.k=='O'?900:600)}
 tone(210,150);buzz();$('fb').innerHTML=`<div class="fb" role="status"><div class="wrap"><h3>${late?'Too slow':'Not quite'}</h3><p>${q.k=='P'?'At least one pair was mixed up. ':q.k=='O'?'The right order is shown above. ':''}${fmt(q.w)} <span style="white-space:nowrap">Notes p. ${q.p}.</span></p><button class="b dark" data-on>Carry on</button></div></div>`;
 Q={pick(){$('fb').innerHTML='';Q=null;done(false)}};$('fb').querySelector('button').focus({preventScroll:true});
 const y=[...o.querySelectorAll('.y')].at(-1),over=y?y.getBoundingClientRect().bottom+12-$('fb').firstChild.getBoundingClientRect().top:0;if(over>0)scrollBy({top:over,behavior:'smooth'})}
function press(b){const d=b.dataset;if('on'in d)return Q?.pick?.();if('c'in d)return Q?.pick?.(d.c);if(!Q?.q||Q.over)return;const q=Q.q,o=$('panel').querySelector('.opts');
 if('o'in d){const i=+d.o;if(q.k=='M')return judge(q.s[i]==q.o[0],i);if(q.k=='T')return judge((i==0)==!!q.a,i);const p=Q.sel.indexOf(i);if(q.k=='A')p<0?Q.sel.push(i):Q.sel.splice(p,1);else p<0?Q.sel.push(i):Q.sel.splice(p);
  for(const x of o.children){const n=Q.sel.indexOf(+x.dataset.o);x.classList.toggle('on',n>=0);x.setAttribute('aria-pressed',n>=0);x.firstChild.innerHTML=n<0?'':q.k=='O'?n+1:I.tick}$('panel').querySelector('.check').disabled=q.k=='O'?Q.sel.length<q.m.length:!Q.sel.length}
 if('check'in d){const s=Q.sel.map(i=>(q.k=='A'?q.s:q.m)[i]);judge(q.k=='A'?s.length==q.r.length&&s.every(x=>q.r.includes(x)):s.every((x,n)=>x==q.s[n]))}
 if('l'in d){for(const x of o.querySelectorAll('[data-l]'))x.classList.toggle('on',x==b);Q.L=+d.l}
 if('r'in d&&Q.L!=null){const a=o.querySelector(`[data-l="${Q.L}"]`),ok=q.s.some(x=>x[0]==q.l[Q.L]&&x[1]==q.rt[+d.r]);a.classList.remove('on');for(const x of[a,b]){x.classList.add(ok?'y':'z');if(ok)x.disabled=true;else setTimeout(()=>x.classList.remove('z'),420)}Q.L=null;if(ok){Q.sel.push(1);if(Q.sel.length==q.l.length)judge(!Q.slip)}else{Q.slip++;tone(180)}}}

/* ── the match ── */
function hud(){const them=G.id?TEAM[G.id][1]:'CPU';$('score').innerHTML=`<span>YOU</span><span class="n">${G.you}–${G.them}</span><span class="o">${them}</span><span class="c">${G.mode=='pens'?`${Math.min(G.round,5)}/5`:Math.min(90,G.min)+'′'}</span>`}
function begin(mod,text){const n=run;document.body.className='m'+mod;Scene.setup(KIT[mod],text,true);view('match');$('mute').innerHTML=S.snd?I.on:I.off;hud()}
const strip=()=>G.why?`<p class="why">${fmt(G.why)}</p>`:'';
async function answerQ(kinds,o){const q=draw(kinds),ok=await ask(q,o);G.done++;if(ok){G.right++;G.run++;G.long=Math.max(G.long,G.run)}else{G.run=0;G.why='';G.miss.push(q)}if(G.mode=='match')G.min+=7;hud();return ok}
async function shot(corner){say('');await wait(200);const hot=G.run>=3;panel(`<p class="hint">${hot?'Three in a row: you are in form, so the ring moves slower.':'Shoot when the ring is clear of the keeper.'} You can tap the goal too.</p><button class="b go aim" data-shoot>Shoot</button>`);top0();
 const r=await Scene.shoot(hot);if(r=='goal'){G.you++;hud();shout('Goal!');roar();buzz();await wait(1300);G.ball='them';G.zone=2;Scene.back('them',2);say('They kick off');return}
 say(r=='wide'?'Wide of the post':'The keeper gets there');await wait(900);
 if(r=='save'&&!corner&&G.mode=='match'){Scene.back('us',4);say('Corner! Answer it for another shot');if(await answerQ('OPA',{tag:'Corner'}))return shot(true);say('Headed clear');await wait(700)}
 G.ball='them';G.zone=3;Scene.back('them',3);say('Goal kick')}
async function stopShot(){say('');panel(`<p class="hint">Two dummy looks, then the real one turns yellow. Dive that way before the ball gets there.</p><div class="three"><button class="b go" data-dive="0">Left</button><button class="b go" data-dive="1">Middle</button><button class="b go" data-dive="2">Right</button></div>`);top0();
 const r=await Scene.save();if(r=='in'){G.them++;hud();shout('They score');tone(200,150,110);await wait(1300);G.ball='us';G.zone=2;Scene.back('us',2);say('Your kick-off')}
 else{shout('Saved!');roar(1,.12);await wait(1100);G.ball='us';G.zone=1;Scene.back('us',1);say('You start again from the back')}}
async function play(){
 for(;;){
  if(G.min>=45&&!G.half){G.half=true;await breakTime()}
  if(G.min>=90)return fullTime();
  if(G.ball=='us'){
   if(G.zone<4){const far=G.zone==3;panel(`${strip()}<div class="play"><button class="b" data-c="pass">Short pass<small>${far?'True or false. Gets you into the box.':'True or false. One step up the pitch.'}</small></button><button class="b" data-c="ball">Through ball<small>${far?'A harder question, but it puts you clean through on goal.':'A harder question. Two steps up the pitch.'}</small></button></div>`);top0();
    const c=await tapped(),ok=await answerQ(c=='pass'?'T':'MGA',{tag:c=='pass'?'Short pass':'Through ball'});
    if(ok){const z=Math.min(4,G.zone+(c=='pass'?1:2));say(c=='pass'?'Kept it moving':'Splits the defence');await Scene.pass('us',z);G.zone=z;if(far&&c=='ball')await shot();else await wait(200)}
    else{say('Cut out!');await Scene.steal('them');G.ball='them';await wait(300)}}
   else{const ok=await answerQ('MGA',{tag:'In the box: get this right to shoot'});if(ok)await shot();else{say('Blocked!');await Scene.steal('them');G.ball='them';G.zone=3;await wait(300)}}}
  else{const ok=await answerQ('T',{tag:G.zone<3?'Defend! Win it back':'Press them high',limit:15});
   if(ok){say('Won it back');await Scene.steal('us');G.ball='us';await wait(200)}
   else{G.zone=Math.max(0,G.zone-2);say(G.zone?'They get past you':'They are through!');await Scene.pass('them',G.zone);if(!G.zone)await stopShot();else await wait(200)}}}}
async function breakTime(){whistle();say('');const t=TP[G.id],l=G.miss.slice(-3);panel(`<div class="half"><h2 class="cond" style="font-size:38px">Half-time, ${G.you}–${G.them}</h2><p class="hint" style="margin-top:4px">${l.length?'Fix these before you go back out.':'Nothing missed so far. Keep these in mind.'}</p><ul class="notes">${l.length?l.map(q=>`<li>${fmt(q.q.split('\n')[0])} <b>${fmt(answer(q))}</b></li>`).join(''):t.notes.slice(0,3).map(n=>`<li>${fmt(n)}</li>`).join('')}</ul><button class="b go" data-c="1">Second half</button></div>`);top0();await tapped()}
const fresh=(mode,id)=>({mode,id,used:[],min:0,you:0,them:0,zone:2,ball:'us',half:false,miss:[],right:0,done:0,run:0,long:0,why:'',round:1});
function match(id){stop();G=fresh('match',id);begin(TP[id].mod,TP[id].notes.map(n=>n.replace(/`/g,'')).join('   •   '));whistle();say('Kick-off');play()}
function fullTime(){whistle();const id=G.id,r=S.m[id]||{w:0,d:0,l:0},v=G.you>G.them?'w':G.you<G.them?'l':'d',first=v=='w'&&!r.w;S.m[id]={...r,[v]:r[v]+1,last:[G.you,G.them]};S.days[dk()]=(S.days[dk()]||0)+1;store();
 result({mod:TP[id].mod,line:`${crest('me')}<b>${G.you}–${G.them}</b>${crest(id)}`,h:v=='w'?'You win':v=='l'?'You lose':'A draw',s:`${G.right} of ${G.done} questions right. You know ${Math.round(prog(id)*100)}% of ${TP[id].name}.${first?' First win against them.':''}`,miss:G.miss,again:v=='w'?['Next match',()=>brief(nextUp())]:['Rematch',()=>match(id)],up:v!='l'});if(v=='w')roar(2)}

/* ── penalties: one question, one shot, one save, five rounds ── */
async function pens(){stop();G=fresh('pens',null);begin(open()[0],'Penalties');whistle();
 for(;;){hud();Scene.back('us',4);say(`Penalty ${G.round}`);
  if(await answerQ('MGT',{tag:'Get it right to take your penalty'})){say('');panel('<p class="hint">Shoot when the ring is clear of the keeper.</p><button class="b go aim" data-shoot>Shoot</button>');top0();const r=await Scene.shoot(G.run>=3);if(r=='goal'){G.you++;hud();shout('Goal!');roar()}else shout(r=='wide'?'Wide!':'Saved!');await wait(1200)}else{shout('Skied it');await wait(1100)}
  const n=G.them;say('');panel('<p class="hint">Now save theirs. The yellow ring is the real one.</p><div class="three"><button class="b go" data-dive="0">Left</button><button class="b go" data-dive="1">Middle</button><button class="b go" data-dive="2">Right</button></div>');top0();
  if(await Scene.save()=='in'){G.them++;shout('They score')}else{shout('Saved!');roar(1,.12)}hud();await wait(1200);
  if(G.round>=5&&(G.you!=G.them||G.round>=8))break;G.round++}
 whistle();S.days[dk()]=(S.days[dk()]||0)+1;if(G.you>G.them)S.best.pens=(S.best.pens||0)+1;store();result({mod:open()[0],line:`${crest('me')}<b>${G.you}–${G.them}</b>`,h:G.you>G.them?'You win on penalties':G.you<G.them?'Out on penalties':'Nothing between you',s:`${G.right} of ${G.done} questions right. Shoot-outs won: ${S.best.pens||0}.`,miss:G.miss,again:['Again',pens],up:G.you>=G.them})}

/* ── plain questions: training and mock papers ── */
async function drill(mode,mod){stop();G=null;const mock=mode=='mock',pool=mock?BANK.filter(b=>TP[b.t].mod==mod&&'MAG'.includes(b.k)):BANK.filter(b=>box(b)==0),n={},l=[];
 for(const[,b]of pool.map(b=>[score(b),b]).sort((a,b)=>a[0]-b[0]))if(l.length<(mock?14:8)&&(n[b.t]=(n[b.t]||0)+1)<=(mock?2:9))l.push([item(b),false]);
 if(!l.length)return home();const total=l.length,miss=[],pips=[];let right=0;view('drill');quitDrill=()=>end();
 const end=()=>{const done=right+miss.length;if(!done)return home();const full=done==total;if(mock&&full)S.best['mock'+mod]=Math.max(S.best['mock'+mod]||0,right);S.days[dk()]=(S.days[dk()]||0)+1;store();const mm=mock?mod:TP[(miss[0]||l[0][0]).t].mod;
  result({mod:mm,line:`<b>${right}/${done}</b>`,h:mock?'Mock paper':'Training done',s:!mock?'Anything you missed stays in training.':!full?'You left early, so this does not count as a score.':mod==0?`On the real Question 1 that is a ${right>11?'PASS+':right>7?'PASS':right>2?'MARGINAL':'FAIL'}. A PASS needs 8.`:`That is ${Math.round(right/done*100)}%.`,miss,again:mock?['Another paper',()=>drill('mock',mod)]:BANK.some(b=>box(b)==0)?['Train again',()=>drill('train')]:['Next match',()=>brief(nextUp())],up:right*2>=done})};
 for(let i=0;i<l.length;i++){const[q,again]=l[i],t=TP[q.t];document.body.className='m'+t.mod;const w=ask(q,{tag:t.name+(again?', another go':''),quiet:mock,again});$('panel').insertAdjacentHTML('afterbegin',`<div class="bar" style="margin:-14px 0 14px"><div class="wrap"><button class="ib" data-quit aria-label="Leave">${I.x}</button><div class="pips" role="img" aria-label="${pips.length} of ${total} done">${Array.from({length:total},(_,n)=>`<i class="${pips[n]||''}"></i>`).join('')}</div></div></div>`);
  const ok=await w;if(mock){pips.push('a');ok?right++:miss.push(q)}else if(!again){ok?right++:miss.push(q);pips.push(ok?'a':'b2');if(!ok)l.push([item(BANK.find(b=>b.id==q.id)),true])}}
 end()}
let quitDrill=home;

/* ── results ── */
let next=home;function result({mod,line,h,s,miss,again,up}){run++;clearInterval(timer);Q=null;$('fb').innerHTML='';document.body.className='m'+mod;view('result');next=again[1];
 $('panel').innerHTML=`<div style="margin-top:-14px"><div class="res"><div class="wrap"><div class="line">${line}</div><h1 tabindex="-1">${h}</h1><p>${esc(s)}</p></div></div><div class="rev"><div class="wrap">${miss.length?`<h2>Go over these</h2><ul>${miss.map(q=>`<li>${fmt(q.q.split('\n')[0])}<b>${fmt(answer(q))}</b><small>${fmt(q.w)} ${MODS[TP[q.t].mod].code} notes p. ${q.p}.</small></li>`).join('')}</ul>`:'<h2>Nothing missed</h2>'}</div></div><div class="dock"><div class="wrap"><button class="b" data-home>Home</button><button class="b go" data-next>${again[0]}</button></div></div></div>`;G=null;top0();$('panel').querySelector('h1').focus({preventScroll:true});up?tone(520,660,780):tone(300,240)}

/* ── events ── */
const store=()=>{save();window.ExamCup?.onsave?.()};
const fire=()=>{if(Scene.strike())tone(160)},leap=i=>{Scene.dive(i)};
$('panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('home'in d)return home();if('next'in d)return next();if('quit'in d)return quitDrill();if('shoot'in d)return fire();if('dive'in d)return leap(+d.dive);press(b)});
$('fb').addEventListener('click',e=>{const b=e.target.closest('button');if(b)press(b)});
$('cv').addEventListener('pointerdown',e=>{const m=Scene.mode();if(m=='shoot')fire();if(m=='save')leap(Scene.where(e))});
$('cups').addEventListener('click',e=>{const b=e.target.closest('button');if(b?.dataset.team)brief(b.dataset.team);if(b?.dataset.mock)drill('mock',+b.dataset.mock)});
$('sheet').addEventListener('click',e=>{const b=e.target.closest('button');if(e.target==$('sheet')||b?.hasAttribute('data-close'))$('sheet').close();if(b?.dataset.kick){$('sheet').close();match(b.dataset.kick)}});
$('go').onclick=()=>brief(nextUp());$('pen').onclick=pens;$('tr').onclick=()=>drill('train');$('leave').onclick=home;
for(const i of['snd','mute'])$(i).onclick=()=>{S.snd=S.snd?0:1;save();for(const j of['snd','mute'])$(j).innerHTML=S.snd?I.on:I.off;$(i).setAttribute('aria-pressed',!!S.snd);tone(520,780)};
addEventListener('keydown',e=>{if($('sheet').open||$('game').hidden)return;const m=Scene.mode();if(m=='shoot'&&(e.key==' '||e.key=='Enter')){e.preventDefault();return fire()}if(m=='save'){const i=['ArrowLeft','ArrowUp','ArrowRight'].indexOf(e.key);if(i>=0){e.preventDefault();return leap(i)}}const n=+e.key;if(n>0)$('panel').querySelectorAll('.opts:not(.pairs) [data-o],[data-c]')[n-1]?.click()});
$('leave').innerHTML=I.x;
/* hooks for wherever the page is hosted: load saved progress, pick a match back up */
window.ExamCup={get:()=>({S,G:G?.mode=='match'?G:null}),load(d,quiet){if(d?.S)S=merge(S,d.S);save();if(d?.G){G=d.G;Q=null;begin(TP[G.id].mod,TP[G.id].notes.join('   •   '));Scene.back(G.ball,Math.min(4,G.zone));play()}else if(!$('home').hidden){const y=scrollY;home();scrollTo(0,quiet?y:0)}},onsave:null,note:s=>$('sync').textContent=s};
home();
}
