
const $=s=>document.querySelector(s),say=t=>$('#say').textContent=t,R=(x,y,w,h,f,c='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" class="${c}"/>`;
const K='#292524',O='#F97316';
const E=(a,b,c,e)=>(x,y)=>((x-a)/c)**2+((y-b)/e)**2<=1,any=(...f)=>(x,y)=>f.some(q=>q(x,y));
function pix(f,c,hl,sh,line=K,cls=''){let o='';for(let y=-1;y<47;y++){let run='',x0=0;for(let x=-8;x<=49;x++){let v='';if(x<49&&f(x,y))v=line&&!(f(x-1,y)&&f(x+1,y)&&f(x,y-1)&&f(x,y+1))?line:!f(x+2,y+2)?sh:!f(x-2,y-2)?hl:c;if(v!==run){if(run)o+=R(x0,y,x-x0,1,run,cls);run=v;x0=x}}}return o}
const fill=(f,c,cls)=>pix(f,c,c,c,'',cls),O2='#FB923C',OH='#FDBA74',OS='#D9600F',CR='#FFF1DC';
const ear=(cx,d)=>(x,y)=>y>=1&&y<=13&&Math.abs(x-cx-(13-y)*d*.25)<=(y-1)*.55+.6;
const heart=(a,b)=>A([[a-3,b,2,1,'#E11D48'],[a+1,b,2,1,'#E11D48'],[a-4,b+1,8,2,'#E11D48'],[a-3,b+3,6,1,'#BE123C'],[a-2,b+4,4,1,'#BE123C'],[a-1,b+5,2,1,'#BE123C'],[a-3,b+1,1,1,'#FDA4AF']]);
const A=a=>a.map(r=>R(...r)).join('');
const eye=x=>fill(E(x,19,2.6,3.2),K,'eye')+R(x-1,17,2,2,'#fff','eye')+R(x+1,20,1,1,'#fff','eye');
const smileEye=x=>A([[x-3,19,1,2,K],[x-2,18,1,1,K],[x-1,17,3,1,K],[x+2,18,1,1,K],[x+3,19,1,2,K]]);
const CAT=`<svg id="cat" viewBox="-8 -1 56 48" role="img" aria-label="Kucing kurir gemuk"><g id="tail">${pix(any(E(3,35,7,6),E(-1,29,4.5,7),E(0,23,3.5,4)),O2,OH,OS)}${fill(E(0,22,2.2,2),CR)}</g>${pix(E(20,33,16,11.5),O2,OH,OS)}${fill(E(20,35,10,8),CR)}<g class="arm">${pix(E(7,32,4.2,6),O2,OH,OS)}</g><g class="arm">${pix(E(33,32,4.2,6),O2,OH,OS)}</g><g id="head">${pix(any(E(20,18,18,13),ear(8,-1),ear(32,1)),O2,OH,OS)}${fill(E(8,8,1.6,3),'#FDA4AF')}${fill(E(32,8,1.6,3),'#FDA4AF')}${fill(E(20,24,9,5.5),CR)}${A([[19,12,2,4,OS],[15,13,2,3,OS],[23,13,2,3,OS],[3,19,4,1,OS],[33,19,4,1,OS]])}${pix(any(E(20,7,10,5),E(20,10,12,1.6)),'#DC2626','#F87171','#991B1B')}${heart(20,4)}<g class="f f-open"><g class="look">${eye(12)}${eye(28)}</g></g><g class="f f-happy" display="none">${smileEye(12)}${smileEye(28)}</g><g class="f f-closed" display="none">${A([[9,20,7,1,K],[25,20,7,1,K]])}</g><g class="f f-love" display="none">${heart(12,16)}${heart(28,16)}</g><g class="f f-wow" display="none">${fill(E(12,19,3.6,4),K)}${fill(E(28,19,3.6,4),K)}${A([[10,17,2,2,'#fff'],[26,17,2,2,'#fff']])}</g><g class="f f-wink" display="none"><g>${eye(12)}</g>${smileEye(28)}</g>${A([[19,22,3,2,'#E11D48'],[20,24,1,2,K],[17,26,3,1,K],[21,26,3,1,K]])}${fill(E(7,24,3,1.8),'#FB7185')}${fill(E(33,24,3,1.8),'#FB7185')}${A([[-2,22,6,1,K],[-1,26,5,1,K],[36,22,6,1,K],[36,26,5,1,K]])}</g><g><g class="pw">${pix(E(12,43,6,3.5),CR,'#fff','#F2D3AE')}</g><g class="pw">${pix(E(28,43,6,3.5),CR,'#fff','#F2D3AE')}</g></g><g class="m-o" display="none">${fill(E(20,27,3.2,3.4),K)}${fill(E(20,28.5,1.8,1.6),'#FB7185')}</g><g class="lick" display="none">${pix(E(26,29,4.5,5),CR,'#fff','#F2D3AE')}${fill(E(22.5,28,1.6,2),'#FB7185')}</g><g class="zzz" display="none">${A([[37,6,4,1,'#fff'],[39,7,1,1,'#fff'],[38,8,1,1,'#fff'],[37,9,4,1,'#fff'],[42,0,5,1,'#fff'],[45,1,1,1,'#fff'],[44,2,1,1,'#fff'],[43,3,1,1,'#fff'],[42,4,5,1,'#fff']])}</g><g id="mail">${A([[12,30,17,12,K],[13,31,15,10,'#fff'],[14,32,2,1,'#cbd5e1'],[25,32,2,1,'#cbd5e1'],[16,33,2,1,'#cbd5e1'],[23,33,2,1,'#cbd5e1']])}${heart(20,33)}</g></svg>`;
let d={from:window.ME||'',to:window.TO||'',msg:'',game:'catch',secret:'',pin:''},timer;
const CLOUD=`<svg id="puff" viewBox="-8 -1 56 14" aria-hidden="true" shape-rendering="crispEdges">${pix(any(E(2,6,8,4),E(12,5,9,5),E(23,6,11,5.5),E(34,5,9,4.5),E(40,7,7,3.5)),'#fff','#fff','#cfe8fb','#7fb3d9')}</svg><b class="dust"></b><b class="dust"></b><b class="dust"></b>`;
function cat(c){$('#stage').innerHTML=CAT+CLOUD;const e=$('#cat');if(c)e.setAttribute('class',c);if(c=='in'){e.classList.add('walk');e.onanimationend=()=>{e.setAttribute('class','')}}
e.onclick=poke}
function ui(h){clearInterval(timer);$('#ui').innerHTML=h}
const btn=(t,f,c='')=>`<button class="${c}" onclick="${f}">${t}</button>`;
function home(){gen++;document.body.classList.remove('preview','walking','secret');duo(0);theme(0);cat();say('Hai! Aku Oyen. Mau kirim surat?');ui(btn('Tulis Surat',"location.href='/create'")+btn('Surat Saya',"location.href='/surat'",'alt'))}
function edit(){gen++;document.body.classList.remove('preview','walking');document.body.classList.remove('secret');duo(0);cat();say('Buat siapa suratnya?');ui(`<div class="box"><label>Nama pengirim<input id="f" maxlength="60"></label><label>Nama penerima<input id="t" maxlength="60"></label><label>Pesan (satu baris = satu pemberhentian)<textarea id="m" rows="6" maxlength="8000"></textarea><small id="wc">Maksimal 1000 kata</small></label><label>Salam penutup<select id="sp"><option>Dengan sayang</option><option>Salam hangat</option><option>Salam rindu</option><option>Dari temanmu</option><option>Peluk jauh</option><option value="">Tulis sendiri...</option></select><input id="sal" maxlength="40" placeholder="Tulis salammu" hidden></label><label>Kejutan<select id="g"><option value="catch">Tangkap paket</option><option value="seal">Ketuk segel</option><option value="none">Tanpa</option></select></label><label>Surat rahasia (opsional)<textarea id="sc" rows="3" maxlength="300"></textarea></label><label>PIN pembuka (opsional, 4-8 angka)<input id="pin" inputmode="numeric" maxlength="8"></label></div>`+btn('Pratinjau','preview()','alt')+btn('Kirim Surat','send()'));
$('#f').value=d.from;$('#t').value=d.to;$('#m').value=d.msg;$('#g').value=d.game;$('#sc').value=d.secret||'';$('#pin').value=d.pin||'';$('#f').value=window.ME||d.from;$('#f').readOnly=true;
const sp=$('#sp'),sal=$('#sal'),salam=d.closing||'Dengan sayang';sp.value=[...sp.options].some(o=>o.value==salam)?salam:'';sal.value=salam;sal.hidden=!!sp.value;sp.onchange=()=>{sal.hidden=!!sp.value;sal.value=sp.value;if(!sp.value)sal.focus()};
$('#t').oninput=e=>say('Oke, buat '+e.target.value+'!');$('#m').oninput=e=>say('Hmm... '+e.target.value.length+' huruf. Seru!')}
let gen=0,draft;const later=(f,ms)=>{const g=gen;setTimeout(()=>g==gen&&f(),ms)};
const form=()=>({from:$('#f').value.trim()||'Aku',to:$('#t').value.trim()||'Kamu',msg:$('#m').value.trim()||'Halo!',game:$('#g').value,closing:$('#sal').value.trim()||'Dengan sayang',secret:$('#sc').value.trim(),pin:$('#pin').value.trim()});
function preview(){if(tooLong())return;d=form();draft={...d};document.body.classList.add('preview');arrive()}
function back(){d=draft;edit()}
function send(){if(tooLong())return;d=form();draft={...d};
const e=$('#cat');e.setAttribute('class','out walk');say('Wusss! Aku antar ke '+d.to+'!');ui('');scrollTo(0,0);publish()}

let ac,loop,asked;
function music(on){const b=$('#music');b.textContent='Suara: '+(on?'nyala':'mati');b.setAttribute('aria-pressed',on);clearInterval(loop);if(ac){ac.close();ac=null}if(!on)return;
ac=new(window.AudioContext||window.webkitAudioContext)();let k=0;const hz=n=>440*2**((n-69)/12),CH=[[48,64,67,72],[43,62,67,71],[45,64,69,72],[41,65,69,72]],MEL=[76,0,79,0,81,79,76,0,74,0,76,74,72,0,0,0];
const out=ac.createGain(),echo=ac.createDelay(),fb=ac.createGain();echo.delayTime.value=.36;fb.gain.value=.28;out.connect(ac.destination);out.connect(echo);echo.connect(fb).connect(echo);echo.connect(ac.destination);
const tone=(f,v,l,type)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(g).connect(out);o.start(t);o.stop(t+l)};
const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),a=buf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=buf;n.loop=true;f.frequency.value=500;g.gain.value=.025;n.connect(f).connect(g).connect(ac.destination);n.start();
const PROG=[CH,[[45,64,69,72],[41,65,69,72],[48,64,67,72],[43,62,67,74]]],TUNE=[MEL,[72,0,74,76,0,79,0,76,81,0,79,0,76,74,0,0],[84,0,0,83,79,0,76,0,77,0,81,0,79,0,0,0]];let sec=0,tune=0;
const bird=()=>{const t=ac.currentTime,base=2200+Math.random()*900;for(let i=0;i<3;i++){const o=ac.createOscillator(),g=ac.createGain(),u=t+i*.11;o.frequency.setValueAtTime(base,u);o.frequency.exponentialRampToValueAtTime(base*1.35,u+.07);g.gain.setValueAtTime(0,u);g.gain.linearRampToValueAtTime(.012,u+.02);g.gain.linearRampToValueAtTime(0,u+.09);o.connect(g).connect(ac.destination);o.start(u);o.stop(u+.1)}};
loop=setInterval(()=>{if(k%64==0){sec=(k/64)%2|0;tune=Math.random()*TUNE.length|0}const c=PROG[sec][(k>>3)%4];
if(k%8==0){tone(hz(c[0]),.08,2.4,'sine');c.slice(1).forEach(n=>tone(hz(n-12),.016,2.2,'sine'))}if(k%8==4)tone(hz(c[0]+7),.045,1,'sine');
const arp=[[0,1,2,1],[0,2,1,2],[2,1,0,1]][(k>>5)%3];if(k%16!=15)tone(hz(c[1+arp[k%4]]),.026+Math.random()*.012,.6,'triangle');
const m=TUNE[tune][k%16];if(m&&(k>>4)%4!=0)tone(hz(m),(k>>5)%2?.028:.052,.9,(k>>5)%2?'triangle':'triangle');
if(k%4==2)tone(hz(96),.006,.08,'triangle');if(Math.random()<.025)bird();k++},290)}
$('#music').onclick=()=>{asked=1;music(!ac)};
addEventListener('pointerdown',e=>{if(!asked&&e.target.id!='music'){asked=1;music(true)}});
function swipe(el,dir,fn){let a;el.onpointerdown=e=>{a=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(!a)return;const x=e.clientX-a[0],y=Math.min(0,e.clientY-a[1]);el.style.translate=dir=='up'?'0 '+y/2+'px':x/2+'px 0';el.style.rotate=(dir=='up'?x/30:x/25)+'deg'};el.onpointercancel=()=>{a=null;el.style.translate=el.style.rotate=''};el.onpointerup=e=>{if(!a)return;el.style.translate=el.style.rotate='';const v=dir=='up'?a[1]-e.clientY:a[0]-e.clientX;a=null;if(v>60)fn()};el.onclick=e=>{if(!e.detail)fn()}}
let opened;
function openEnv(){if(opened)return;opened=1;$('#env').classList.add('open');for(let i=0;i<9;i++){const h=document.createElement('u');h.className='fly';h.style.cssText=`left:${10+i*9}%;--x:${(i-4)*22}px;--y:${-120-i*47%130}px;animation-delay:${i*.09}s`;$('#env').append(h)}say('Yeay, dibuka!');face('love',1200);dance();later(read,2900)}
function arrive(){document.body.classList.toggle('secret',!!d.secret);taps=0;duo(1);theme(0);opened=0;cat('in');say('Sebentar, ada kurir lewat...');ui('');scrollTo(0,0);later(()=>{$('#cat').setAttribute('class','hand');say('Tok! Tok! Ini suratmu, '+d.to+'. Silakan buka!');
ui('<button id="env" class="alt" aria-label="Buka surat"><b>Untuk '+'</b><i></i><em><svg viewBox="-5 -1 10 8" shape-rendering="crispEdges">'+heart(0,0)+'</svg></em><span>▲ Swipe ke atas ▲</span></button>'+btn('Buka tanpa swipe','openEnv()','alt'));$('#env b').textContent='Untuk '+d.to;swipe($('#env'),'up',openEnv)},2100)}
const TH=[['#9DD3F2','#6BBF59','#3F8F3A','#B9814F'],['#BEE9E8','#A3D65C','#6B9E2E','#C99A62'],['#FBCFE8','#F9A8D4','#DB6FA8','#9D6B7B'],['#FDBA74','#D9A441','#A87522','#8A5A3B'],['#312E81','#2F6B55','#1E4A3A','#4A3B52']];
function theme(i){TI=i%TH.length;const t=TH[i%TH.length],st=document.documentElement.style;['--sky','--g','--gd','--d'].forEach((v,j)=>st.setProperty(v,t[j]));document.body.classList.toggle('night',i%TH.length==4)}
let parts,at;
function read(){const m=d.msg;parts=(m.includes('\n')?m.split('\n'):m.match(/[^.!?]+[.!?]*/g)||[m]).map(x=>x.trim()).filter(Boolean);at=0;walk()}
const duo=v=>document.body.classList.toggle('duo',!!v);
function walk(){duo(0);theme(at);cat('walk');$('#mail').remove();say(at?'Ayo lanjut jalan!':'Ikut aku, '+d.to+'!');ui('');scrollTo(0,0);document.body.classList.add('walking');later(stop,2200)}
function dance(){$('#cat').setAttribute('class','dance');for(let i=0;i<10;i++){const c=document.createElement('i');c.className='note';c.style.cssText=`left:${10+Math.random()*80}%;animation-delay:${i*.2}s;background:${['#F43F5E','#FACC15','#fff','#8B5CF6'][i%4]}`;document.body.append(c);setTimeout(()=>c.remove(),5000)}}
function stop(){duo(1);document.body.classList.remove('walking');dance();const last=at==parts.length-1;say('Pemberhentian '+(at+1)+' dari '+parts.length);
ui('<div class="box" id="paper" style="text-align:center;font-size:28px"><p id="x" aria-live="polite"></p>'+(last?'<p id="by"></p>':'')+'</div>'+(last?btn('Buka Kejutan','theme(0);game()'):btn('Jalan Lagi','at++;walk()'))+btn('Baca Semua','readAll()','alt'));
let k=0,q=Math.min(1,150/parts[at].length);if(parts[at].length>600)$('#paper').style.fontSize='21px';for(const w of parts[at].split(/\s+/)){const e=document.createElement('span');e.className='word';for(const c of w){const l=document.createElement('span');l.className='ch';l.textContent=c;l.style.animationDelay=(k++*.05*q)+'s,'+(k*.08*q)+'s';e.append(l)}$('#x').append(e)}
if(last)$('#by').textContent=(d.closing||'Dengan sayang')+', '+d.from;else{say('Swipe suratnya ke kiri untuk lanjut ('+(at+1)+'/'+parts.length+')');swipe($('#paper'),'left',()=>{at++;walk()})}}
function readAll(){let w=$('#full');if(!w){w=document.createElement('dialog');w.id='full';w.innerHTML='<h2>Isi surat</h2><p></p><p></p><button type="button">Tutup</button>';w.lastChild.onclick=()=>w.close();document.body.append(w)}const p=w.querySelectorAll('p');p[0].textContent=d.msg;p[1].textContent=(d.closing||'Dengan sayang')+', '+d.from;w.showModal()}
let n;function game(){n=0;if(d.game=='none')return done();const s=d.game=='seal';say(s?'Ketuk segelnya 7 kali!':'Ketuk 3 paket yang jatuh!');
ui((s?'<button id="s" onclick="hit(this,7)" style="width:120px;height:120px;border-radius:50%;background:#C2410C;color:#fff">SEGEL 0/7</button>':'<div style="position:relative;height:290px">'+[10,40,70].map((x,i)=>`<button class="fall" aria-label="Paket" style="left:${x}%;animation-delay:-${i*.9}s" onclick="hit(this,3)"></button>`).join('')+'</div>')+'<div>'+btn('Lewati','done()','alt')+'</div>')}
function hit(b,max){n++;if(max==3)b.remove();else{b.textContent='SEGEL '+n+'/7';b.animate([{transform:'rotate(-8deg)'},{transform:'rotate(8deg)'},{transform:'none'}],150)}if(n>=max)done()}
function done(){duo(0);cat('dance');say('Hore! TERKIRIM oleh OyenLetter!');for(let i=0;i<60;i++){const c=document.createElement('i');c.className='conf';c.style.cssText=`left:${Math.random()*100}%;animation-delay:${Math.random()}s;background:${[O,'#FACC15','#10B981','#fff'][i%4]}`;document.body.append(c);setTimeout(()=>c.remove(),4200)}
ui('<div class="box share"><b>Pamerin suratmu!</b><span>Jadikan story Instagram atau status WhatsApp</span>'+btn('Bagikan ke IG / WA','story()')+'</div>'+btn('Kirim Balasan','reply()')+(window.SLUG?'<div class="box"><label>Surat ini bermasalah?<input id="why" maxlength="200" placeholder="Tulis alasannya"></label>'+btn('Laporkan','report()','alt')+'</div>':'')+btn('Putar Ulang','arrive()','alt'))}
let art,anim,tick=0;
async function draw(){await document.fonts.load('60px Silkscreen');await document.fonts.load('50px VT323');
const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(CAT.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="560" height="480" ').replace('class="f f-open"','display="none"').replace('class="f f-happy" display="none"','class="on"').replace(/<g id="mail">.*<\/g><\/svg>/,'</svg>'));await im.decode();art=im;paintStory();
clearInterval(anim);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)anim=setInterval(()=>{if(!$('#dlg').open)return clearInterval(anim);tick++;paintStory()},120)}
function paintStory(){if(!art)return;const c=$('#cv').getContext('2d'),t=tick,f=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x|0,y|0,w|0,h|0)};
const txt=(s,x,y,size,col,line,font='VT323')=>{c.font=size+'px '+font;c.textAlign='center';if(line){c.lineWidth=14;c.lineJoin='miter';c.strokeStyle=line;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};
const hrt=(x,y,u,col='#FF4B4B')=>['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((r,j)=>[...r].forEach((v,i)=>{if(+v){f(x+i*u-u,y+j*u,u*3,u,'#2A2A33');f(x+i*u,y+j*u-u,u,u*3,'#2A2A33')}})||0)||['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((r,j)=>[...r].forEach((v,i)=>{if(+v)f(x+i*u,y+j*u,u,u,i==1&&j==1?'#FFC2C2':col)}));
['#6EC6F5','#86D0F6','#A2DCF8','#BFE7FA','#D9F1FC','#FFF1D6','#FFE0C2','#FFD0B5'].forEach((col,i)=>f(0,i*220,1080,230,col));
f(880,90,100,140,'#FFE45C');f(860,110,140,100,'#FFE45C');
for(const[x,y,v]of[[60,110,5],[620,330,3],[120,650,4],[760,760,6]]){const a=(x+t*v)%1300-220;f(a,y,200,44,'#fff');f(a+36,y-32,100,32,'#fff');f(a+20,y+44,170,12,'#d8effc')}
for(let x=0;x<1080;x+=12){const h=(a,p,o)=>a*(1-Math.abs(((x+o)%p)/p*2-1));let y=1640-h(330,620,90);f(x,y,12,1920-y,'#8A9CC8');if(y<1410)f(x,y,12,(1410-y)*.6+12,'#fff');y=1720-h(180,430,260);f(x,y,12,1920-y,'#5F9A7A')}
for(const x of[20,150,890,1000]){const w=Math.round(Math.sin(t/5+x))*6;f(x+28,1650,24,120,'#6B4226');f(x-20+w,1600,120,70,'#3FA34D');f(x+w,1540,80,70,'#4DB35A');f(x+20+w,1500,40,44,'#6BBF59')}
f(0,1750,1080,30,'#6BBF59');f(0,1780,1080,24,'#3F8F3A');f(0,1804,1080,116,'#B9814F');for(let x=20;x<1080;x+=90){f(x,1738-(t+x)%2*4,18,18,['#fff','#F43F5E','#FACC15'][x%3]);f(x+40,1850,14,14,'#8a5a3b')}
txt('Surat untuk',540,190,84,'#fff','#2A2A33','Silkscreen');let z=110;c.font=z+'px Silkscreen';while(c.measureText(d.to).width>920&&z>30)c.font=(z-=4)+'px Silkscreen';txt(d.to,540,310,z,'#FACC15','#2A2A33','Silkscreen');
const bob=Math.round(Math.sin(t/3))*10;c.drawImage(art,260,350+bob);
for(const[x,y,w]of[[300,775,200],[420,750,240],[590,780,200]]){f(x,y+bob,w,56,'#fff');f(x+30,y-22+bob,w-60,24,'#fff');f(x+20,y+56+bob,w-40,12,'#cfe8fb')}
[['#2A2A33',0],['#7A4A24',12],['#C98A4B',24],['#F3D9A8',36],['#FFFFFF',48],['#FFF8E8',60]].forEach(([col,k])=>{f(70+k+12,880+k,940-2*k-24,760-2*k,col);f(70+k,880+k+12,940-2*k,760-2*k-24,col)});
for(let x=150,n=0;x<910;x+=40,n++)f(x,965,n%2?16:40,18,n%2?'#FFF8E8':n%4?'#2563EB':'#E11D48');
let size=112,lines;for(;;size-=2){c.font=size+'px VT323';lines=[];let l='';for(const ch of $('#st').value){if(ch=='\n'){lines.push(l);l='';continue}if(c.measureText(l+ch).width>740){const k=l.lastIndexOf(' ');lines.push(k>0?l.slice(0,k):l);l=k>0?l.slice(k+1):''}l+=ch}lines.push(l);if(lines.length*size*1.1<=430||size<=22)break}
const fit=Math.floor(430/(size*1.1));if(lines.length>fit){lines=lines.slice(0,fit);lines[fit-1]+=' …'}
const top=1270-lines.length*size*.55;lines.slice(0,19).forEach((l,n)=>txt(l,540,top+n*size*1.1+size*.6,size,'#292524'));
const by=(d.closing||'Dengan sayang')+', '+d.from;let bs=60;c.font=bs+'px VT323';while(c.measureText(by).width>740&&bs>30)c.font=(bs-=2)+'px VT323';txt(by,540,1565,bs,'#C2410C');hrt(110,900,9);hrt(910,900,9);hrt(505,1590,10);
for(let n=0;n<10;n++){const y=900-(t*9+n*97)%700,x=(n%2?820:150)+Math.sin((t+n*3)/4)*40+n%3*30;hrt(x,y,5+n%3*2,['#FF4B4B','#FF7AA2','#FF4B4B'][n%3])}
f(700,400,330,110,'#2A2A33');f(710,410,310,90,'#fff');f(690,480,30,30,'#2A2A33');txt(t%16<8?'Meong! 💌':'Buat kamu!',865,472,52,'#C2410C');
for(let n=0;n<14;n++){const x=40+n*211%1000,y=60+n*137%760;if((t+n)%6<4){f(x,y+8,24,8,'#fff');f(x+8,y,8,24,'#fff')}}
for(let n=0;n<6;n++){const x=90+n*180,y=1812+n%2*34;f(x,y+14,28,22,'#7A4A24');for(const k of[-8,10,28])f(x+k,y-(k==10?6:0),12,12,'#7A4A24')}
txt('Dikirim oleh OyenLetter',540,1900,46,'#fff','#2A2A33')}
const png=()=>new Promise(r=>$('#cv').toBlob(r,'image/png'));
function story(){$('#st').value=d.msg;$('#info').textContent='';$('#dlg').showModal();draw()}
$('#st').oninput=paintStory;
async function save(){const data=await png(),filename='oyenletter-story.png';try{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click()}catch(e){$('#info').textContent='Gambar belum tersimpan. Coba lagi.'}}
$('#dl').onclick=save;
$('#sh').onclick=async()=>{const file=new File([await png()],'oyenletter-story.png',{type:'image/png'});try{if(!navigator.canShare?.({files:[file]}))throw 0;await navigator.share({files:[file]})}catch(e){if(e.name!='AbortError')$('#info').textContent='Bagikan langsung tidak didukung di sini. Pakai Unduh gambar, lalu unggah ke story.'}};
function reply(){location.href='/create?to='+encodeURIComponent(d.from)}
function report(){const r=$('#why').value.trim();if(!r)return;fetch('/api/cards/'+window.SLUG+'/report',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({reason:r,pin:window.PIN||''})}).then(x=>{$('#why').value='';say(x.ok?'Laporan terkirim ke admin.':'Laporan gagal dikirim.')})}

const cv=$('#bg'),g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PAL=['8fd3f4 d8f3ff 8a9cc8 5f9a7a 6bbf59 3f8f3a b9814f 3fa34d','7cc8ee fff1c9 93a8c0 69a86b a3d65c 6b9e2e c99a62 57a83f','c9a7f0 ffd6e8 a98bc0 8a6f9e f4a6cf c76b9f 9d6b7b e879a9','f97362 ffd58a 9a6f8f 7a5a6a d9a441 a87522 8a5a3b c2562f','141238 3b3a7a 3d4270 253f55 2f6b55 1e4a3a 4a3b52 1f5c4a'].map(t=>t.split(' ').map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16))));
let TI=0,col=PAL[0].map(c=>[...c]),X=0,T=0,BW,BH;
function size(){const z=innerWidth<600?3:4;BW=cv.width=Math.ceil(innerWidth/z);BH=cv.height=Math.ceil(innerHeight/z);const u=$('#sun').style,kx=innerWidth/BW,ky=innerHeight/BH;u.left=(BW-36)*kx+'px';u.top=6*ky+'px';u.right='auto';u.width=20*kx+'px';u.height=23*ky+'px'}addEventListener('resize',()=>{size();paint()});
const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)},C_=i=>`rgb(${col[i].map(v=>v|0)})`,mod=(a,m)=>(a%m+m)%m;
function ridge(base,amp,per,off,c,snow){for(let x=0;x<BW;x+=2){const u=mod(x+off,per)/per,v=mod(x+off,per*.43)/(per*.43),h=amp*(1-Math.abs(u*2-1))+amp*.25*(1-Math.abs(v*2-1)),y=(base-h)&~1;px(x,y,2,BH-y,c);const q=mod(x+off,per)/per;px(x,y,2,BH-y,q<.5?'#ffffff17':'#0000001f');px(x,y,2,2,'#ffffff55');if((x>>1)%2)px(x,y+5,2,2,'#0002');if(snow&&h>amp*.82)px(x,y,2,(h-amp*.82)*.7+2+(x%6?0:2),'#fff')}}
function paint(){col.forEach((c,i)=>c.forEach((v,j)=>c[j]+=(PAL[TI][i][j]-v)*.07));const gy=BH-22,night=TI==4;
for(let i=0;i<12;i++){const k=i/11;px(0,i*BH/12,BW,BH/12+1,`rgb(${col[0].map((v,j)=>v+(col[1][j]-v)*k|0)})`)}
if(night)for(let i=0;i<60;i++)if((i*7+T>>3)%5)px(i*97%BW,i*53%(BH*.6),1,1,'#fff');
const sx=BW-34;px(sx+3,8,10,16,night?'#eef':'#ffe45c');px(sx,11,16,10,night?'#eef':'#ffe45c');if(night)px(sx+7,8,9,10,C_(0));else for(let i=0;i<4;i++)if((T>>3)%2)px(sx+[7,7,-6,20][i],[1,28,15,15][i],2,3,'#ffe45c');
for(let i=0;i<6;i++){const x=mod(i*83+T*(.15+i%3*.1)-X*.1,BW+60)-40,y=12+i*29%(BH*.35),c=night?'#6b6aa8':'#fff';px(x,y,30,6,c);px(x+6,y-4,14,4,c);px(x+18,y-2,8,2,c);px(x+3,y+6,26,2,'#0000001c')}
if(!night)for(let i=0;i<4;i++){const x=mod(T*.6+i*14-X*.2,BW+80)-40,y=30+i%2*6+Math.sin(T/8+i)*3,f=(T+i*3>>2)%2?-1:1;px(x,y,2,1,'#334');px(x-2,y+f,2,1,'#334');px(x+2,y+f,2,1,'#334')}
if(!night)for(let r=3;r>0;r--){g.fillStyle='#fff3a822';g.fillRect(sx+8-r*9,16-r*7,r*18,r*14);g.fillRect(sx+8-r*6,16-r*10,r*12,r*20)}ridge(gy-18,BH*.34,130,X*.2,C_(2),1);ridge(gy-4,BH*.16,90,X*.45+40,C_(3));
const fx=mod(BW*.82-X*.7,BW+160)-80,tall=BH*.4,step=tall/3;
for(let n=0;n<3;n++){const y=gy-tall+n*step,l=fx-30-n*14,w=74+n*28;px(l+3,y,w-6,step,'#9a7358');px(l,y+4,w,gy-y-4,'#9a7358');px(l,y+4,6,step,'#b99274');px(l+w-14,y+4,14,step,'#6b4c3d');
for(let j=0;j<9;j++){const rx=l+5+(j*23+n*11)%(w-18),ry=y+8+(j*7)%Math.max(4,step-10);px(rx,ry,8,2,'#6b4c3d');px(rx,ry+2,5,1,'#c4a183')}
px(l+2,y-3,w-4,6,C_(4));px(l+5,y-4,w-10,2,'#ffffff55');for(let j=2;j<w-4;j+=7)px(l+j,y+3,3,2+j%5,C_(5));px(l+6,y-9,12,7,C_(7));px(l+9,y-12,7,4,C_(7));px(l+w-20,y-7,11,5,C_(7))}
for(let n=0;n<3;n++){const y=gy-tall+n*step,w=10+n*5,x=fx+7-w/2;px(x,y,w,step,'#4fb4ea');px(x,y,2,step,'#a8e4ff');px(x+w-2,y,2,step,'#2b8cc9');for(let i=0;i<9+n*3;i++)px(x+2+i*5%(w-4),y+mod(i*7+T*3,step),1,4,'#fff');for(let i=0;i<9;i++)px(x-4+mod(i*5+T,w+8),y+step-3+Math.sin(T/2+i)*2,3,3,'#ffffffdd')}
px(fx-30,gy,76,8,'#2f9bd6');px(fx-24,gy+8,62,3,'#2b8cc9');for(let i=0;i<18;i++){const a=T/3+i*2;px(fx+6+Math.sin(a*.7+i)*18,gy-mod(T+i*5,14),2,2,'#ffffffaa');px(fx-28+mod(i*13+T,68),gy+2+i%3*2,4,1,'#d8f4ff')}
if(TI==3)px(0,0,BW,gy,'#ff8a3d1a');
for(let i=-1;i<BW/46+2;i++){const x=i*46-mod(X,46),h=14+mod(i+Math.floor(X/46),3)*6,w=Math.round(Math.sin(T/9+i));if(Math.abs(x-fx-4)<72)continue;px(x+6,gy-h,4,h,'#6b4226');[[0,16],[7,12],[14,6]].forEach(([d,r],n)=>{px(x+8-r/2+w*n-2,gy-h-d,r+4,8,C_(7));px(x+8+w*n,gy-h-d+4,r/2+2,4,'#0002')});px(x+2,gy,14,2,'#0003')}
px(0,gy+2,BW,6,C_(4));px(0,gy+8,BW,3,C_(5));px(0,gy+11,BW,BH,C_(6));
for(let i=0;i<BW/7+2;i++){const x=i*7-mod(X*1.4,7),n=i+Math.floor(X*1.4/7),w=(T+n*4>>3)%2;px(x+w,gy,1,3,C_(4));px(x+3,gy+14+n%3*3,2,2,'#0003');if(n%5==0){px(x+w,gy-2,3,3,['#fff','#f43f5e','#facc15'][mod(n,3)]);px(x+w+1,gy+1,1,3,C_(5))}}
for(let i=0;i<4;i++){const x=mod(i*137+T*.4-X,BW+120)-80;px(x,gy+2,56,7,'#0000001c');px(x+10,gy-1,32,13,'#00000014')}
for(let i=0;i<7;i++){const x=mod(i*61+Math.sin(T/11+i)*14-X*.5,BW),y=gy-12-i*7%26+Math.sin(T/6+i*2)*5;if(night){if((T+i*5>>3)%3)px(x,y,2,2,'#fde047')}else{const f=(T+i>>1)%2?2:1,c=['#fff','#f97316','#f43f5e'][i%3];px(x-f,y,f,2,c);px(x+1,y,f,2,c);px(x,y,1,3,'#292524')}}}
size();paint();setInterval(()=>{if(still){paint();return}T++;if(document.body.classList.contains('walking'))X+=2.5;paint()},60);
let busy,blinkT,pokes=0,lastPoke=0;
const face=(f,ms)=>{const c=$('#cat');if(!c)return;c.setAttribute('data-face',f);clearTimeout(blinkT);blinkT=setTimeout(()=>c.removeAttribute('data-face'),ms)};
function act(name,f,ms){const c=$('#cat');if(!c)return;const old=c.getAttribute('class')||'',keep=['dance','hand'].includes(old)?old:'';clearTimeout(busy);c.setAttribute('class',name);if(f)face(f,ms);busy=setTimeout(()=>c.setAttribute('class',keep),ms)}
function hearts(){for(let i=0;i<6;i++){const h=document.createElement('i');h.className='note';h.style.cssText=`left:${30+Math.random()*40}%;bottom:45%;animation-delay:${i*.12}s;background:#F43F5E;clip-path:polygon(0 20%,25% 0,50% 20%,75% 0,100% 20%,100% 50%,50% 100%,0 50%)`;document.body.append(h);setTimeout(()=>h.remove(),3500)}}
function poke(){const now=Date.now();pokes=now-lastPoke<900?pokes+1:1;lastPoke=now;
if(pokes>=4){pokes=0;say('Hihi, geli! Udah ah!');return act('a-wiggle','closed',1300)}
const r=[['a-hop','love','Meong! Sayang kamu!'],['a-wiggle','wow','Eh! Kaget aku!'],['a-wave','wink','Halo! Suratnya aman.']][pokes-1];act(r[0],r[1],1500);say(r[2]);if(pokes==1)hearts()}
const IDLE=[['a-look','',2400],['a-wave','happy',1800],['a-lick','closed',2200],['a-yawn','yawn',2200],['a-stretch','closed',1800],['a-sleep','closed',3800],['a-hop','happy',1500],['','wink',600],['','wow',800]];
let last;setInterval(()=>{const c=$('#cat');if(!c||c.getAttribute('class')||document.body.classList.contains('walking'))return;let a;do{a=IDLE[Math.random()*IDLE.length|0]}while(a==last);last=a;act(a[0],a[1],a[2])},3600);
setInterval(()=>{const c=$('#cat');if(c&&!c.getAttribute('data-face'))face('closed',140)},2700);
addEventListener('pointermove',e=>{const st=document.documentElement.style;st.setProperty('--lx',(e.clientX/innerWidth*3-1.5).toFixed(1)+'px');st.setProperty('--ly',(e.clientY/innerHeight*2-1).toFixed(1)+'px')});
let taps=0,tapT;$('#sun').onclick=()=>{clearTimeout(tapT);tapT=setTimeout(()=>taps=0,2000);if(++taps<3)return;taps=0;$('#sm').textContent=d.secret;$('#secret').showModal();hearts()};
const POS=`<svg viewBox="0 0 32 40" shape-rendering="crispEdges" aria-hidden="true">${A([[14,24,5,16,'#7c4a24'],[14,24,2,16,'#a0673a'],[6,3,20,2,K],[3,5,26,2,K],[2,7,28,19,K],[6,5,20,2,'#F87171'],[4,7,24,17,'#DC2626'],[4,7,24,3,'#F87171'],[4,21,24,3,'#991B1B'],[8,11,16,3,K],[9,16,14,4,'#FFF8E8'],[15,17,2,2,'#E11D48']])}<g class="flag">${A([[28,4,2,12,K],[24,4,4,6,'#FACC15']])}</g></svg>`;
function kotakSurat(){$('#stage').innerHTML=`<div class="pos"><i class="masuk"></i>${POS}<img src="/cat.svg" alt="Oyen"></div>`}
async function publish(){const g=gen,jalan=new Promise(r=>setTimeout(r,1800));try{const r=await fetch('/api/cards',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d)});if(!r.ok){const x=await r.json().catch(()=>({}));throw x.error||0}const{slug}=await r.json();await jalan;if(g!=gen)return;
const url=location.origin+'/k/'+slug,text='🐱💌 *MEONG! Ada paket surat!*\n\nHalo *'+d.to+'*, ada surat spesial dari *'+d.from+'* nih 🤭\nOyen udah capek-capek nganterin, jangan dianggurin yaa 🐾\n\n👇 Ketuk buat buka:\n'+url;
say('Hore, suratnya siap diantar!');kotakSurat();hearts();ui('<div class="box tiket"><b>Tautan surat untuk <span id="untuk"></span></b><p id="url"></p></div>'+btn('Salin Tautan','copy()')+btn('Kirim via WhatsApp','wa()','alt')+btn('Buat Surat Lain','edit()','alt'));
$('#url').textContent=url;$('#untuk').textContent=d.to;window.copy=()=>navigator.clipboard.writeText(url).then(()=>say('Tautan disalin, meong!'));window.wa=()=>open('https://wa.me/?text='+encodeURIComponent(text))}
catch(e){if(g!=gen)return;say(typeof e=='string'?e:'Yah, suratnya nyangkut. Coba lagi ya.');ui(btn('Coba Lagi','publish()')+btn('Kembali','edit()','alt'))}}
function gate(){cat();say(window.LOCKED?'Surat ini dikunci. Masukkan PIN ya.':'Meong! Ada surat buat kamu.');ui('<div class="notif" aria-hidden="true"><svg viewBox="0 0 16 11" shape-rendering="crispEdges"><path fill="#292524" d="M0 0h16v11H0z"/><path fill="#fff" d="M1 1h14v9H1z"/><path fill="#292524" d="M1 1h2v1h2v1h2v1h2V3h2V2h2V1h2v1h-2v1h-2v1H9v1H7V4H5V3H3V2H1z"/><path fill="#E11D48" d="M6 4h2v1h1V4h2v2h-1v1H9v1H8V7H7V6H6z"/></svg><i>1</i></div>'+(window.LOCKED?'<div class="box"><label>PIN<input id="code" inputmode="numeric" maxlength="8"></label></div>':'')+btn('Buka Surat','unlock()'))}
async function unlock(){const pin=$('#code')?.value||'';const r=await fetch('/api/cards/'+window.SLUG+'/open',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({pin})}).catch(()=>null),x=await r?.json().catch(()=>null);if(!r?.ok)return say(x?.error||'Gagal membuka. Coba lagi.');window.PIN=pin;d=x;arrive()}

/* ===== Suara kucing dan efek ===== */
let fx,quiet=false;
const rnd=(a,b)=>a+Math.random()*(b-a);
/* Konteks suara baru dibuat setelah sentuhan pertama, supaya suara tidak menumpuk */
function ready(){return quiet||document.hidden||!fx||fx.state=='closed'?null:fx}
function wake(){if(quiet)return;try{fx=fx||new(window.AudioContext||window.webkitAudioContext)();if(fx.state=='suspended')fx.resume()}catch(e){}}
function blip(f0,f1,dur,vol,type='triangle',delay=0){const c=ready();if(!c)return;const t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.02)}
function rustle(dur,vol,f,delay=0){const c=ready();if(!c)return;const t=c.currentTime+delay,buf=c.createBuffer(1,c.sampleRate*dur|0,c.sampleRate),a=buf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const n=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();n.buffer=buf;q.type='bandpass';q.frequency.value=f;g.gain.value=vol;n.connect(q).connect(g).connect(c.destination);n.start(t)}
/* Suara anak kucing: gelombang lembut (sedikit harmonik), filter halus, awal dan akhir pelan */
function voice({pitch,dur,vol=.2,shape=[.92,1.18,.86],open=[900,1900,1100],trill=0,delay=0}){const c=ready();if(!c)return;const t=c.currentTime+delay,o=c.createOscillator(),low=c.createBiquadFilter(),mouth=c.createBiquadFilter(),dry=c.createGain(),wet=c.createGain(),out=c.createGain(),lfo=c.createOscillator(),depth=c.createGain();
o.setPeriodicWave(c.createPeriodicWave(new Float32Array(6),new Float32Array([0,1,.38,.17,.07,.03])));
const path=(p,v,m)=>{p.setValueAtTime(v[0]*m,t);p.linearRampToValueAtTime(v[1]*m,t+dur*.4);p.exponentialRampToValueAtTime(v[2]*m,t+dur)};
path(o.frequency,shape,pitch);lfo.frequency.value=trill||5.5;depth.gain.value=pitch*(trill?.05:.012);lfo.connect(depth).connect(o.frequency);
low.type='lowpass';low.Q.value=.5;path(low.frequency,open,1.25);mouth.type='bandpass';mouth.Q.value=2.2;path(mouth.frequency,open,1);dry.gain.value=.65;wet.gain.value=.75;
o.connect(low);low.connect(dry).connect(out);low.connect(mouth).connect(wet).connect(out);
out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(vol,t+Math.min(.09,dur*.3));out.gain.setTargetAtTime(vol*.7,t+dur*.4,dur*.15);out.gain.setTargetAtTime(0,t+dur*.7,dur*.09);out.connect(c.destination);o.start(t);lfo.start(t);o.stop(t+dur+.1);lfo.stop(t+dur+.1)}
function purr(dur=2){const c=ready();if(!c)return;const t=c.currentTime,o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),lfo=c.createOscillator(),d=c.createGain();o.type='sawtooth';o.frequency.value=52;f.type='lowpass';f.frequency.value=300;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.3);g.gain.linearRampToValueAtTime(0,t+dur);lfo.frequency.value=23;d.gain.value=.09;lfo.connect(d).connect(g.gain);o.connect(f).connect(g).connect(c.destination);o.start(t);lfo.start(t);o.stop(t+dur);lfo.stop(t+dur)}
const CATS=[
()=>voice({pitch:rnd(590,650),dur:rnd(.5,.62)}),
()=>voice({pitch:rnd(740,800),dur:rnd(.24,.3),vol:.17,shape:[.92,1.15,1.02]}),
()=>voice({pitch:rnd(540,590),dur:rnd(.7,.85),shape:[.9,1.2,.8],open:[800,1700,900]}),
()=>voice({pitch:rnd(560,620),dur:.34,vol:.16,shape:[.86,1.05,1.3],trill:19,open:[700,1100,1500]}),
()=>{voice({pitch:rnd(700,740),dur:.22,vol:.16});voice({pitch:rnd(620,660),dur:.42,delay:.27})}];
let lastCat=-1;
function meong(i){if(i==null){do{i=Math.random()*CATS.length|0}while(i==lastCat)}lastCat=i;CATS[i]()}
const yay=()=>[523,659,784,1047,988,1319].forEach((f,i)=>blip(f,f*1.01,i==5?.6:.18,.09,'triangle',i*.11));
const wrap=(fn,sound)=>function(...a){sound(...a);return fn.apply(this,a)};
poke=wrap(poke,()=>{const n=Date.now()-lastPoke<900?pokes+1:1;if(n>=4){purr(1.6);meong(3)}else meong(n==1?null:n==2?1:4)});
act=wrap(act,(name,f,ms)=>{const idle=!ms||Date.now()-lastPoke>100;if(!idle)return;
if(name=='a-sleep')purr(3.2);else if(name=='a-yawn')voice({pitch:430,dur:1.1,vol:.11,shape:[.95,1.2,.7],open:[600,1300,600]});else if(name=='a-lick'){for(let i=0;i<4;i++)rustle(.06,.12,2600,i*.38)}else if(name=='a-hop'){for(let i=0;i<3;i++)blip(300,620,.14,.07,'sine',i*.5)}else if(name=='a-wave'&&Math.random()<.7)meong(1);else if(name=='a-look'&&Math.random()<.35)meong(3)});
walk=wrap(walk,()=>{meong(3);for(let i=0;i<8;i++){blip(i%2?170:200,90,.09,.09,'sine',.1+i*.25);rustle(.05,.08,1200,.1+i*.25)}});
stop=wrap(stop,()=>{meong();blip(880,1320,.25,.06,'sine',.1)});
send=wrap(send,()=>{meong(4);rustle(.7,.2,900,.2);blip(400,1400,.6,.06,'sine',.3)});
openEnv=wrap(openEnv,()=>{if(opened)return;rustle(.3,.3,1800);rustle(.25,.22,3200,.18);for(let i=0;i<6;i++)blip(700+i*140,900+i*150,.12,.07,'sine',.35+i*.08);meong(0)});
hit=wrap(hit,(b,max)=>{blip(380+n*90,760+n*120,.12,.11,'triangle')});
done=wrap(done,()=>{yay();setTimeout(()=>meong(4),750);setTimeout(()=>purr(2),1700)});
if(window.LOCKED){const u=unlock;unlock=async()=>{await u();if(!window.PIN){blip(300,150,.25,.1,'triangle');meong(2)}}}
$('#music').addEventListener('click',()=>{setTimeout(()=>{quiet=!ac;if(!quiet){wake();meong(1)}},0)});
addEventListener('pointerdown',e=>{if(e.target.id!='music')wake()},{capture:true});
if(window.SLUG)gate();else if(window.START=='edit')edit();else home();

// musik berhenti saat tab atau aplikasi di latar belakang
let wasOn=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){wasOn=!!ac;if(ac)music(false)}else if(wasOn){wasOn=false;music(true)}});

// batas pesan 1000 kata
const words=()=>($('#m').value.trim().match(/\S+/g)||[]).length;
function tooLong(){const over=words()>1000;if(over){say('Pesannya kepanjangan, maksimal 1000 kata ya.');scrollTo(0,0)}return over}
for(const ev of ['input','focusin'])document.addEventListener(ev,e=>{if(e.target.id=='m'){const n=words(),w=$('#wc');w.textContent=n+' / 1000 kata';w.style.color=n>1000?'#BE123C':''}});
