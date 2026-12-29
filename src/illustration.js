export function illustrator(canvas){
const wall=document.createElement('canvas')
wall.width=1280;wall.height=500
const gold='#e5bb65',ivory='#fff6da',wood='#743f2d',ink='#34222a',green='#125747',skin='#ce875f',pi=Math.PI, sin=Math.sin
let c=canvas.getContext('2d')
const R=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)}
function O(x,y,w,h,k){c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,h,0,0,2*pi);c.fill()}
function P(k,...a){c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fillStyle=k;c.fill()}
function L(k,w,...a){c.beginPath();c.lineCap='round';c.lineJoin='round';for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.strokeStyle=k;c.lineWidth=w;c.stroke()}
function G(x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));return g}
function glow(x,y,r,k='#ffe898aa'){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,k);g.addColorStop(1,'#ffe69600');O(x,y,r,r,g)}
function at(x,y,s,fn,a=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(a);fn();c.restore()}
function txt(t,x,y,size,k=ivory,f='Georgia',bold=''){c.font=bold+' '+size+'px '+f;c.fillStyle=k;c.fillText(t,x,y)}
function cross(x,y,s){at(x,y,s,()=>{for(let [w,k] of [[12,wood],[7,gold],[3,ivory]]){L(k,0+w,0,-38,0,47);L(k,w,-25,-12,25,-12)}})}
function arch(x,y,w,h,k){R(x-w,y,2*w,h,k);O(x,y,w,w,k)}
function bg(){
 R(0,0,1280,500,G(0,0,0,500,'#7d4033','#edba78','#885439'))
 for(let x of [32,325,640,955,1248]){
 let w=x===640?197:125
 for(let i=0;i<5;i++)arch(x,143,w-i*7,330,['#593337','#c98747','#ffd68b','#925937','#263e44'][i])
 for(let i=-2;i<=2;i++){
 let X=x+i*(w-35)/2.6
 arch(X,134+Math.abs(i)*18,14,232,i%2?'#e2aa5d':'#76a29a')
 for(let j=0;j<5;j++){let y=170+j*39;P(j%2?'#ffd696':'#a25439',X,y-19,X+14,y,X,y+19,X-14,y)}
 }
 for(let a=0;a<12;a++)at(x,116,1,()=>{P('#ffde8a',0,-8,8,-32,0,-56,-8,-32)},a*pi/6)
 O(x,116,18,18,gold);O(x,116,12,12,ivory);glow(x,147,178)
 }
 for(let x of [170,470,810,1110]){
 R(x-33,0,66,463,G(x-33,0,x+33,0,'#95572f','#ffe1a6','#f2c68b','#905332'))
 for(let y of [62,71,83,350,367,382])R(x-44,y,88,8,G(x-44,0,x+44,0,wood,gold,ivory,wood))
 }
 arch(640,175,123,230,'#9b5834');arch(640,175,117,230,'#f9cc86');arch(640,175,108,230,'#ffebbe');glow(640,174,330)
 cross(640,58,.98)
 R(0,392,1280,108,G(0,392,0,490,'#c79465','#f2d0a1'));for(let x=-600;x<2000;x+=140)L('#a0694a',2,640+(x-640)*.55,392,x,500)
 for(let x of [253,1027]){R(x-42,315,84,83,wood);R(x-51,310,102,9,gold)
 for(let i=-8;i<=8;i++){let a=x+sin(i*7)*60,b=226+sin(i*3)*44;L(green,6,x,310,a,b);O(a,b,11,12,i%3?ivory:'#c97e46');O(a,b,4,4,gold)}}
 P('#ffecaf20',0,0,250,0,970,480,595,480)
}
let time=0,n=1,p=0,u=0,b=0
function candle(x,y,h){R(x-10,y-h,20,h,G(x-10,0,x+10,0,'#d6964d',ivory,'#edc37b'));R(x-16,y-7,32,9,gold);L(ink,2,x,y-h,x,y-h-8);let f=sin(time*6+x);glow(x,y-h-13,60+f*6);O(x+f*2,y-h-17,6,13+f*3,'#ffb137');O(x,y-h-14,4,9,ivory)}
function cup(x,y,s=1){at(x,y,s,()=>{let g=G(-30,0,30,0,'#955021','#f7bf44','#fff4a8','#c77d29','#ffe391');R(-5,-70,10,63,g);O(0,-30,11,7,g);P(g,-27,0,-5,-17,5,-17,27,0);O(0,0,28,4,g);O(0,-70,30,32,g);R(-30,-80,60,12,g);O(0,-80,30,4,'#81401b');L('#ffdf7e',3,-29,-79,29,-79);cross(0,-60,.25)})}
function bread(x,y,r=24){O(x,y,r,r,'#d8ab62');O(x,y,r-1,r-1,'#fffcf2');L('#ead9b3',2,x,y-r*.52,x,y+r*.52);L('#ead9b3',2,x-r*.35,y-r*.16,x+r*.35,y-r*.16)}
function face(x,y,s,d=0,hair=ink,tone=skin,shut=false){at(x,y,s,()=>{
 O(0,-7,44,53,hair);O(-40,4,7,13,tone);O(40,4,7,13,tone)
 O(0,3,39,49,tone);O(-5,1,33,44,'#ffce983f')
 O(-14,-39,30,14,hair);O(23,-36,18,14,hair)
 for(let a of [-15,15]){L(hair,3,a-6,-8+d,a,-10+d,a+5,-9+d);if(shut||sin(time*2.8)>.985)L(ink,2,a-4,2+d,a,3+d,a+4,2+d);else O(a,1+d,3,4,ink)}
 L('#a05840',2,1,6+d,-2,13+d,3,13+d);O(0,24+d*.75,8,shut?1.3:2+1.7*sin(time*12), '#813c31')
 },0)}
function arm(side,x,y,k=green,tone=skin){let a=side*60+640,v=257
 let ex=a+side*36,ey=330-Math.max(0,255-y)*.48
 L(k,54,a,v,ex,ey);L(k,43,ex,ey,x+(ex-x)*.23,y+(ey-y)*.23)
 L(ivory,29,x+(ex-x)*.28,y+(ey-y)*.28,x,y);O(x,y,14,19,tone);O(x-side*10,y+4,6,9,tone)
}
function torso(d,reader=false,back=false){
 let k=reader?'#883e37':green
 P(k,532,505,550,270,565,234+d*.4,614,214+d*.42,666,214+d*.42,715,234+d*.4,730,270,748,505)
 P('#ffffff15',550,475,574,267,597,451);P('#0002',678,470,700,259,716,470)
 R(623,230+d*.42,34,248,gold);R(629,230+d*.42,22,248,'#a37234')
 for(let j=0;j<5;j++)cross(640,267+d*.42+j*46,.32)
 if(!reader)L(gold,8,571,238+d*.4,640,275+d*.4,709,238+d*.4)
 O(640,219+d*.47,36,19,ivory);R(621,179+d*.6,38,44,skin)
 if(back){O(640,172+d,44,56,ink);return}
 face(640,172+d,1,Math.min(15,d*.55),ink,skin,d>30||[7,17,53,58].includes(n))
}
function pews(low=0){for(let side of [-1,1])for(let i=0;i<4;i++){
 let x=640+side*(335+i*97),y=339+(i%2)*32+low+sin(time*2+i)*2
 if(n===49)x-=side*21*b*(i%2?-1:1)
 at(x,y,1+i*.08,()=>{O(0,93,62,68,['#385369','#823831','#af7047','#224840'][i]);O(0,0,38,44,[ink,'#673523','#bc9b86','#2c2022'][i]);if(i%2)O(0,26,34,31,'#522c26');if(n===49)L(skin,15,0,65,(i%2?1:-1)*side*(26+22*b),49)})
 }}
function table(){R(328,358,624,140,wood);R(340,372,600,110,G(340,0,940,0,'#dec498','#fffae7','#e6cfaa'));R(319,353,642,16,ivory);R(340,384,600,4,gold);R(560,389,160,90,green);for(let x of [568,708])R(x,389,4,90,gold);cross(640,432,.76);candle(378,354,91);candle(902,354,91)}
function book(x,y,s,turn=0){at(x,y,s,()=>{for(let a of [-1,1]){P('#862d28',0,7,a*87,-14,a*87,-84,0,-67);P(ivory,0,1,a*80,-19,a*80,-78,0,-62)
 for(let i=0;i<6;i++)L('#9d7158',2,10*a,-50+i*8,70*a,-63+i*8)}
 if(turn)P('#ffedc4',0,0,turn*78,-22,turn*78,-81,0,-62);R(-3,-60,6,74,'#bf4435')})}
function crowd(sit){pews(sit);for(let x of [0,975]){R(x,435,305,50,wood);R(x,432,305,7,'#bd8253')}}
function incense(x,y){let f=sin(time*3);at(x,y,1,()=>{L(gold,2,0,0,-19,111,19,111,0,0);O(0,112,22,18,gold);R(-24,107,48,6,wood);for(let j=0;j<13;j++){let z=(time*.4+j/13)%1;O(23*sin(z*7),100-200*z,8+24*z,9+25*z,'rgba(255,255,245,'+(.33*(1-z))+')')}},f*.68)}
function path(t,arr){let z=t*(arr.length-1),i=Math.min(Math.floor(z),arr.length-2);return arr[i].map((a,j)=>a+(arr[i+1][j]-a)*(z-i))}
function walk(x,y,s,back=false,server=false){at(x,y,s,()=>{
 let q=sin(time*5);for(let a of [-1,1])O(a*24,187+a*q*8,14,10,ink)
 P(ivory,-50,179,-31,46,31,46,50,179);P(server?'#983632':green,-65,149,-51,32,0,13,51,32,65,149);R(-7,25,14,123,gold)
 if(back)O(0,0,34,41,ink);else{face(0,0,.72);for(let a of [-1,1])L(ivory,17,a*44,73,a*10,64);O(0,61,13,16,skin)}
 if(server){L(wood,5,0,-103,0,169);cross(0,-96,.87)}
})}
function scene(){
 let kneel=[36,38].includes(n)?Math.max(0,(p-.72)/.28):0
 let d=([3,64].includes(n)?139*b:[7,8,17,18,53,58].includes(n)?(n===18?67:27)*b:0)+sin(time*2)*2+100*kneel
 let zoom=[23,24,25,27,33,34,35,36,37,38,43,44,50,51,52,54,55,57].includes(n)?1.42:1
 if([36,38,43].includes(n))zoom=1.07
 let scale=zoom+.035*p
 c.save();c.translate(640,238);c.scale(scale,scale);c.translate(-640,-(zoom>1.2?277:238))
 c.drawImage(wall,0,0)
 for(let j=0;j<32;j++)O(60+((j*121+time*8)%1170),460-(j*73+time*8)%450,1.7,1.7,'#ffffe290')
 if([1,2,65].includes(n)){
 let a=n===1?p*.52:n===2?.52+p*.48:1-p
 R(444,0,392,400,'#d4a05e');arch(640,188,173,210,'#623b31');arch(640,188,145,210,'#ffedb6')
 glow(640,222,265);P('#9da189',495,330,550,245,640,319,720,261,785,300,785,393,495,393)
 P('#9b3d31',550,392,730,392,855,490,425,490)
 let y=230-30*a+sin(time*5)*4
 walk(696,y,.82+.42*a,n===65);walk(553,y+15,1+.52*a,n===65,true)
 crowd(0);c.restore();return}
 let lect=[10,11,12,13,14,15,16,19,60].includes(n),reader=[11,12,13,19,60].includes(n)
 if(n===17||n===58||n===49){
 table();for(let j=0;j<3;j++)for(let i=0;i<7;i++){
 let a=175+157*i+34*(j%2),y=202+j*128+3*sin(time+i)
 at(a,y,.85+j*.14,()=>{O(0,87,69,70,['#844539','#43657a','#2d5849','#a66639'][(i+j)%4]);face(0,15*b,1,9*b,[ink,'#834735','#ab9380'][(i+j)%3],i%2?skin:'#ae6946',true)
 if(n===49){let w=i%2?1:-1;L('#e5b891',17,0,81,w*(32+47*b),63)}else {L('#e5b891',15,-25,103,-4,65,3,65,25,103)}})
 }c.restore();return}
 let altar=(n>=20&&n<=59)||[3,4,64].includes(n)
 let lift=[36,38].includes(n)?Math.min(1,p*3.5,(1-p)*3.5)*Math.min(1,Math.max(0,(.72-p)*5)):n===43?u:n===44?1-u:0
 let x=88+42*b,y=269-54*b,rx,ry,closed=[5,7,8,15,18,20,21,22,33,34,35,36,37,38,39,44,48,50,51,52,53,54,55,56,57,62,64,3].includes(n)
 if(closed){x=14;y=267+sin(time*2)*4}
 if(n===7){x=12;y=257+9*sin(time*6)}
 if(n===5||n===62){[rx,ry]=path(p,[[626,268],[638,147],[638,270],[706,242],[573,242],[628,266]]);if(n===62){rx=595+(rx-640)*1.25;ry-=25}}
 if(n===15){[rx,ry]=path(p,[[600,289],[640,143],[640,196],[640,252],[595,274]])}
 if([4,26].includes(n)){x=130;y=209;rx=493;ry=193}
 if([23,25,33,34,35,36,37,38,43,44,50,51,52,54,55,57].includes(n)){x=41;y=311-41*b}
 if(n===33){x=53;y=242+50*u}
 if(n===27||n===24||n===57){x=54;y=270}
 if(n===36||n===38){x=n===36?24:26;y=304-211*lift+(n===38?54*lift:0)}
 if(n===43||n===44){x=111;y=323-160*lift}
 if(n===20){x=42+103*u;y=335}
 if(n===21){x=43;y=311-22*u}
 if(n===50||n===52)x=16+30*u
 if(n===51){rx=580+117*u;ry=250-22*b}
 if(n===55){x=23;y=303-108*Math.max(0,sin(2*pi*p))}
 if(n===56){rx=607-101*u;ry=279-41*u}
 if(n===3||n===64){x=115;y=342}
 if(n===11||n===13||n===10||n===60){x=82;y=284+sin(time)*7}
 torso(d,reader)
 if(![3,64].includes(n)){arm(-1,rx??640-x,ry??y,reader?'#883e37':green);arm(1,640+x,y,reader?'#883e37':green)}
 if(lect){R(545,308,190,180,wood);R(562,343,156,136,'#a45d37');cross(640,401,.92);R(518,302,244,23,'#643425');R(518,302,244,6,gold)
 book(640,308,1.18,n===15?0:Math.cos(p*pi));if(n===15||n===14)for(let a of [452,828])candle(a,472,216)
 if(n===15)arm(-1,rx,ry)
 }else if(altar){
 table()
 if(n===3||n===64){arm(-1,525,342);arm(1,755,342)}
 if(n>=20&&n<58){
 let size=n===20?u:1;R(640-size*161,347,size*322,10,'white')
 book(836,354,.59*size)
 if(n>20&&n!==23&&n!==43&&n!==44&&n!==54&&n!==56){O(577,349,49,7,gold);if(n<34||[37,38,39,40,41,42,45,46,47,48].includes(n))O(577,341,32,5,ivory)}
 if(n>=24&&![25,37,38,43,44,55,57].includes(n))cup(709,345,.85)
 }
 }
 if(n===4||n===26)incense(rx,ry)
 if(n===21||n===22){
 let X=320+210*u,Y=350-45*u
 at(X,Y,.86,()=>{O(-51,92,67,109,'#8c4a39');O(-51,-12,38,48,ink);L(skin,19,-20,98,44,3);if(n===21){O(45,0,54,9,gold);O(45,-7,37,7,ivory)}else{O(45,0,54,29,'#bf7430');O(45,-12,55,13,wood);R(37,-59+48*u,29,16,'#93b39b')}})}
 if(n===23||n===54){O(640,y,66,8,gold);if(n===23)O(640,y-7,37,5,ivory);else bread(622,y-37,27)}
 if(n===24||n===27||n===57){
 let X=n===24?709:640,Y=n===24?277:318
 if(n===27){O(640,325,84,23,'#c2a072');O(640,318,80,14,'#e3faff');L(skin,22,586,270,636,304);L(skin,22,694,270,650,304)}
 if(n===57)cup(640,346,.7)
 let water=n!==24||p>.51,jet=water?'#b6edff':'#9e2532'
 let f=n===24?Math.abs(sin(2*pi*p)):b;arm(1,X+48*f,Y-42,green)
 if(f>.45)L(jet,4,X,Y-63,X+2,Y+1)
 at(X,Y-64,1,()=>{P('#cee6e7',-10,0,10,0,10,29,23,43,19,68,-19,68,-23,43,-10,29);O(0,48,18,17,jet);O(18,55,13,18,skin)},-1.3*f)}
 if(n===25||n===37||n===38)cup(640,y+33,.88)
 if(n===34||n===35||n===36){if(lift>.3)glow(640,y-13,131*lift);bread(640,y-12,32);for(let a of [-1,1])O(640+a*22,y+5,6,10,skin)}
 if(n===43||n===44){cup(751,y+24,.86);O(529,y+1,58,8,gold);O(529,y-6,32,5,ivory)}
 if(n===50||n===52){for(let a of [-1,1]){c.save();let X=640+a*28*u;c.beginPath();c.rect(a<0?X-40:X,y-45,40,81);c.clip();bread(X,y-11,34);c.restore()}}
 if(n===33){for(let a of [-1,1])L(skin,17,640+a*53,y,640+a*21,y+2)}
 if(n===51){O(rx,p<.7?ry:ry+(p-.7)*93,5,5,ivory);bread(669,y-4,24)}
 if(n===55){if(p<.28)bread(640,y-3,15);let t=Math.max(0,sin(2*pi*(p-.5)));if(p>.5)arm(1,715-66*t,315-98*t);at(710-66*t,350-98*t,.78,()=>cup(0,0),-.42*t)}
 if(n===56){cup(678,337,.49);at(426+36*u,241,1,()=>{O(0,167,85,145,'#8a4436');O(15,2,40,55,skin);O(-7,-3,51,64,ink);O(36,2,11,21,ink);L(skin,18,26,127,90,42,118,41)});if(p<.87)bread(rx-12,ry-14,16)}
 if(zoom===1)crowd((n>=11&&n<=13||n===16||n>=20&&n<=27||n===57)?65:n>=33&&n<=38?95:0)
 c.restore()
}

function draw(i,t){
 n=i;p=t;u=t*t*(3-2*t);b=sin(p*pi);time=n*8+p*8
 c.save();scene();c.restore()
}
let main=c;c=wall.getContext('2d');bg();c=main
return draw
}
