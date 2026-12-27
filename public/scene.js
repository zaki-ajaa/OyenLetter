// Latar pemandangan untuk halaman panel (disalin dari oren.js)
window.orenScene=cv=>{
const g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PAL=['8fd3f4 d8f3ff 8a9cc8 5f9a7a 6bbf59 3f8f3a b9814f 3fa34d','7cc8ee fff1c9 93a8c0 69a86b a3d65c 6b9e2e c99a62 57a83f','c9a7f0 ffd6e8 a98bc0 8a6f9e f4a6cf c76b9f 9d6b7b e879a9','f97362 ffd58a 9a6f8f 7a5a6a d9a441 a87522 8a5a3b c2562f','141238 3b3a7a 3d4270 253f55 2f6b55 1e4a3a 4a3b52 1f5c4a'].map(t=>t.split(' ').map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16))));
let TI=0,col=PAL[0].map(c=>[...c]),X=0,T=0,BW,BH;
function size(){const z=innerWidth<600?3:4;BW=cv.width=Math.ceil(innerWidth/z);BH=cv.height=Math.ceil(innerHeight/z)}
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
const fit=()=>{size();paint()};addEventListener('resize',fit);fit();
const t=setInterval(()=>{if(!still){T++;paint()}},60);
return()=>{clearInterval(t);removeEventListener('resize',fit)}};
