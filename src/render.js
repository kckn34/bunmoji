const images={},none='Yok|None',plain='Sade|Plain';
const petChoices={
 face:['Masum|Innocent','Mutlu|Happy','Sinirli|Angry','Şaşkın|Shocked','Ağlamaklı|Teary','Utanmış|Shy','Şapşal|Goofy','Uykucu|Sleepy','Yorgun|Tired','Kahkaha|LOL','Kafası karışık|Confused','Ağlayan|Crying','Dil dışarı|Tongue','Âşık|In love','Dişlek|Bucky','Yaramaz|Cheeky'],
 fur:['Krem|Cream','Karamel|Caramel','Badem|Almond','Tarçın|Cinnamon','Gümüş|Silver','Pembe|Pink','Lila|Lilac','Nane|Mint'],
 fruit:[none,'Çilek|Strawberry','Karpuz|Watermelon','Portakal|Orange','Şeftali|Peach','Ananas|Pineapple','Kivi|Kiwi','Elma|Apple','Yaban mersini|Blueberry','Armut|Pear','Muz|Banana','Ahududu|Raspberry','Üzüm|Grape','Mango','Limon|Lemon','Erik|Plum'],
 shirt:[none,'Kalp|Heart','Bulut|Cloud','Papatya|Daisy','Kiraz|Cherry','Çizgili|Stripes','Puantiye|Dots','Siyah|Black','Arı|Bee','Külah|Cone','Bardak|Cup','Hediye|Gift','Tulum|Overalls','Yıldız|Star','Havuç|Carrot','Denizci|Sailor'],
 kit:[none,'Lacivert|Navy','Sarı kızıl|Gold & red','Siyah beyaz|Black & white','Bordo|Maroon','Yeşil beyaz|Green','Kırmızı|Red','Mavi|Blue','Turuncu|Orange','Mor|Purple','Gökyüzü|Sky','Kızıl siyah|Red & black','Mavi siyah|Blue & black','Kırmızı mavi|Red & blue','Beyaz|White','Mint|Mint'],
 hat:[none,'Filiz|Sprout','Kurdele|Bow','Papatya|Daisy','Bere|Beanie','Yılbaşı|Santa','Taç|Crown','Parti|Party','Bandaj|Bandage','Melek|Angel','Arı|Bee','Şapka|Cap','Çiçekler|Flowers','Kalpler|Hearts','Şef|Chef','Fiyonk|Ribbon'],
 glasses:[none,'Leopar|Tortoise','Güneş|Shades','Kalp|Hearts','Yuvarlak|Round','Altın|Gold','Pembe|Pink','Kırmızı|Red','Siyah|Black']
};
const choices={...petChoices,bg:['Beyaz|White','Şeffaf|Clear','Çayır|Meadow','Gün batımı|Sunset','Bahar|Spring','Gece|Night','Renk|Color','Fotoğraf|Photo']};
const furs=['','#cf945d','#e7c3a5','#aa653d','#b6bed0','#ffabc3','#cab5fb','#abe6cd'];
const fruits=['','#ff304c','#a1c94c','#ff940a','#ff9c70','#ffc029','#ad9036','#e62023','#7288db','#dfec57','#ffdb3e','#e41e62','#914088','#ffc333','#ffeb38','#822356'];
const kits=[[],['#152d61','#ffdb2c'],['#a40f30','#ffb21b'],['#161621','#fff'],['#761137','#6fcaf6'],['#048558','#fff'],['#ef2342','#fff'],['#2157d4','#fff'],['#ff681c','#192446'],['#7045bd','#fff'],['#76cfff','#fff'],['#bd1831','#211a21'],['#2355d8','#11192b'],['#b61f43','#1f3693'],['#fff','#cda65c'],['#36dbad','#1f364b']];
function path(c,d,fill,stroke,w=1){
 const p=new Path2D(d);
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.lineJoin=c.lineCap='round';c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
 return p
}
function at(c,x,y,s,fn,r=0){
 c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);fn();c.restore()
}
function heart(c,x,y,r,col,edge,w=0){
 at(c,x,y,r/100,()=>path(c,'M0 91C-208 -39 -53 -134 0 -64C53 -134 208 -39 0 91Z',col,edge,w*100/r))
}
function glow(c,x,y,r,color,h=1){
 at(c,x,y,r,()=>{c.scale(1,h);const g=c.createRadialGradient(0,0,.1,0,0,1);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');ellipse(c,0,0,1,1,g)})
}
const shade=(c,y,a,b,h)=>gradient(c,[0,y,0,y+h],[[0,a],[1,b]]);
// Use the same head for every expression. Only replace the eyes for closed
// lids, sideways pupils and squinting. The neutral face needs no drawing.
let lidBase;
function basePhoto(face){
 if(![1,2,6,7,8,9,15].includes(face))return images.bun;
 if(lidBase)return lidBase;
 lidBase=surface(1000);
 const c=lidBase.getContext('2d');
 c.drawImage(images.bun,0,0,1000,1000);
 for(const [x,color] of [[305,'#ddd1c7'],[684,'#b9aea2']]){
  at(c,x,315,1,()=>{
   c.scale(1,1.27);
   const g=c.createRadialGradient(0,0,59,0,0,98);
   g.addColorStop(0,color);g.addColorStop(1,color+'00');
   ellipse(c,0,0,98,98,g)
  })
 }
 return lidBase
}
const cache=new Map();
function coat(p,small){
 const base=basePhoto(p.face),id=p.fruit,key=(id?'f'+id:'c'+p.fur)+small+(base===lidBase?'lids':'');
 if(!id&&!p.fur)return base;
 if(cache.has(key))return cache.get(key);
 const n=small?200:1152,el=surface(n),c=el.getContext('2d');
 c.scale(n/1000,n/1000);
 const tone=id?fruits[id]:furs[p.fur];
 c.fillStyle=tone;c.fillRect(0,0,1000,1000);
 if(id===4||id===13)glow(c,215,300,695,'#ff344cef');
 if(id===4)path(c,'M520 0Q447 88 505 279',null,'#c13d4244',19);
 if(id===2){
  for(let i=-2;i<=2;i++){
   const x=500+i*194;
   path(c,`M${500+i*38} 50 Q${x+i*104} 323 ${x} 1070`,null,'#367638',57);
   path(c,`M${515+i*38} 53 Q${x+i*104+15} 323 ${x+15} 1070`,null,'#254e3066',23)
  }
 }
 if(id===5)for(let x=-1000;x<2000;x+=159)path(c,`M${x} 0l840 1000 M${x} 0l-840 1000`,null,'#9a552869',12);
 if([1,3,5,6,10,11,14].includes(id)){
  let seed=71;const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  const step=id===1?114:id===11?111:id===5?160:38;
  for(let j=0;j<1000;j+=step)for(let i=-step;i<1000;i+=step){
   const x=i+rnd()*step*.48+((j/step)%2)*step/2,y=j+step*rnd()*.65;
   if(Math.hypot(x-492,y-481)<95||Math.hypot(Math.abs(x-495)-190,y-315)<81)continue;
   if(id===11){ellipse(c,x,y,63,60,'#b3064460');glow(c,x-12,y-17,52,'#ff8dabce')}
   else if(id===1||id===5){ellipse(c,x,y,11,19,'#801f344d',.2);ellipse(c,x,y+3,7,13,'#ffdd88',.2)}
   else ellipse(c,x,y,4,5,'#5c331b4d')
  }
 }
 if(id)glow(c,329,199,325,'#ffffff59',.85);
 // Fade patterns into the coat color across the face, without pale rings.
 for(const [x,y,rx,ry] of [[492,483,94,96],[305,315,88,101],[684,315,88,101]]){
  at(c,x,y,1,()=>{
   c.scale(rx,ry);
   const g=c.createRadialGradient(0,0,.5,0,0,1);
   g.addColorStop(0,tone);g.addColorStop(1,tone+'00');ellipse(c,0,0,1,1,g)
  })
 }
 c.globalCompositeOperation='multiply';c.drawImage(base,0,0,1000,1000);
 if(id||p.fur===3){
  const rose=id===1||id===7||id===11?'#ffada0':'#efa69b';
  path(c,'M442 435Q488 447 540 435L491 465Z',shade(c,435,rose,'#8c4650',33));
  path(c,'M491 459L491 526M480 527H503',null,'#81454ab8',11)
 }
 c.globalCompositeOperation='destination-in';c.drawImage(base,0,0,1000,1000);
 if(cache.size>=7)cache.delete(cache.keys().next().value);
 cache.set(key,el);return el
}
function leaf(c,x,y,r,s=1){
 at(c,x,y,s,()=>{
 path(c,'M0 0Q9 -119 177 -53Q89 35 0 0',shade(c,-80,'#a2cc49','#36712f',90));
 path(c,'M2 0Q62 -45 159 -51',null,'#c9f27d98',5)
 },r)
}
function crown(c,id){
 if(!id)return;
 at(c,500,108,1,()=>{
 if(id===6){
  ellipse(c,0,0,191,82,'#927332');ellipse(c,0,0,180,73,'#a3c82c');
  for(let j=0;j<26;j++){let a=j*Math.PI/13;ellipse(c,103*Math.sin(a),40*Math.cos(a),6,9,'#33221a',-a)}
  ellipse(c,0,0,71,31,'#fffbcb')
 }else if(id===8){
  path(c,'M-99 -44L-28 -34L-8 -95L28 -42L105 -57L73 -11L108 27L9 14L-37 45L-54 4L-124 2Z','#3c426d')
 }else if([1,5,11].includes(id)){
  for(let i=0;i<7;i++)leaf(c,0,0,i*.90,.85);
  if(id===5)for(let i=-2;i<=2;i++)leaf(c,0,0,-1.17+i*.35,1.6)
 }else{
  path(c,'M0 11Q-11 -64 31 -101',null,id===10?'#81683c':'#6c3921',32);
  if(id!==10)leaf(c,11,-58,.57,1.32)
 }
 })
}
function drop(c,x,y,s){
 at(c,x,y,s,()=>{
 path(c,'M0 -30 Q-46 35 0 35Q45 35 0 -30',shade(c,-20,'#ffffff84','#83c8f7',58),'#678491',3);
 ellipse(c,-8,10,5,9,'white')
 })
}
function label(c,str,x,y,size,col,edge='#fff',w=10){
 c.font=`1000 ${size}px Nunito, sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=edge;c.lineWidth=w;c.strokeText(str,x,y);c.fillStyle=col;c.fillText(str,x,y)
}
function expression(c,p){
 const i=p.face;
 if(!i)return;
 const ink='#482f31',pink='#f28b99';
 if(i===2)glow(c,495,298,390,'#f6231bb0',.75);
 for(const side of [-1,1]){
  const x=side<0?305:684,y=315;
  if([1,5,7,8,13].includes(i))glow(c,x+side*21,409,125,i===5?'#ff4f5baa':'#ec626952',.5);
  if([5,7,13].includes(i))for(let k=-1;k<=1;k++)ellipse(c,x+side*20+k*23,409,5,20,'#c646508e',.51);
  at(c,x,y,1,()=>{
   c.scale(side,1);
   if(i===1){
    path(c,'M-46 22Q-51 -49 -8 -47Q42 -46 43 17Q-2 8 -46 22',shade(c,-45,'#372021','#180f12',60));
    ellipse(c,-16,-21,9,7,'#fff9')
   }
   if(i===7||i===9)path(c,i===7?'M-58 0Q-7 36 53 13':'M-59 11Q-17 -41 51 14',null,ink,16);
   if(i===6){
    glow(c,0,-4,97,'#402b28c9',.99);
    ellipse(c,0,-4,66,59,'#efdfd3');
    ellipse(c,-30,14,28,34,'#23181b')
   }
   if(i===2||i===15){
    path(c,'M-40 2L32 -29Q50 41 6 47Q-38 50 -40 2','#2e1920');
    path(c,'M-73 11Q18 -27 91 -52',null,ink,17)
   }
   if(i===8){
    glow(c,3,18,97,'#7a2c2b8c',.73);
    path(c,'M-51 -1Q0 72 56 21L16 0Z','#341e20');
    path(c,'M-63 -8Q0 -2 62 22',null,'#6d5149',12)
   }
   if(i===4||i===11)path(c,'M-58 -95Q-34 -62 55 -52',null,'#5a4039aa',13);
   if(i===10&&side<0)path(c,'M-56 -105Q-44 -67 61 -66',null,ink,13);
   if(i===13)heart(c,0,0,27,pink);
  });
  if(i===4)drop(c,x+side*35,y+84,.78);
  if(i===9)at(c,x+side*65,y+45,1,()=>drop(c,0,0,1.28),-side*.65);
  if(i===11)drop(c,x+side*71,y+(side<0?92:145),1.08)
 }
 if(i===5||i===11)drop(c,766,220,1.05);
 if(i===2)at(c,709,147,.89,()=>path(c,'M-55 -17Q-18 -16 -19 -52M18 -54Q13 -19 55 -18M-53 17Q-19 13 -17 55M18 55Q14 20 53 18',null,'#ad2029',13),.24);
 if([3,7,10].includes(i))at(c,804,175,1,()=>label(c,({3:'!!',7:'zZ',10:'?'})[i],0,0,103,i===7?'#567690':i===3?'#a02434':'#382f32'),i===7?-.32:.23);
 at(c,492,512,1,()=>{
  const open=shade(c,0,'#56222c','#e39092',90);
  if(i===1)path(c,'M-84 -9Q-44 40 0 -7Q37 39 81 -10',null,'#743f3c',11);
  if(i===3||i===10)at(c,0,0,i===3?1:.55,()=>path(c,'M-41 70Q-1 -65 41 70Q0 83 -41 70',open));
  if(i===9)path(c,'M-92 -5Q0 18 92 -5Q2 209 -92 -5',open);
  if(i===11)path(c,'M-63 56Q-6 -47 63 56Q-3 36 -63 56',open);
  if(i===13){ellipse(c,0,41,41,46,open);drop(c,18,112,.88)}
  if(i===6||i===12){
   path(c,'M-79 -2Q0 9 79 -2',null,ink,12);
   at(c,0,0,i===6?.77:1,()=>{path(c,'M-54 2C-54 175 54 175 54 2Z',shade(c,0,'#c8546a','#ffb4be',102),'#a4525f',6);path(c,'M0 7v39',null,'#b3485b',5)},i===6?-.42:0)
  }
  if(i===14)for(const x of [-21,21]){c.fillStyle='#fff7e7';c.strokeStyle='#976f65';c.lineWidth=5;c.beginPath();c.roundRect(x-21,2,42,61,8);c.fill();c.stroke()}
  if(i===15)path(c,'M-115 8Q-3 117 125 0',null,ink,16)
 })
}
function bow(c,x,y,s,r=0,col='#ed4264'){
 at(c,x,y,s,()=>{
 for(let t of [-1,1]){
  c.save();c.scale(t,1);
  path(c,'M0 0 Q151 -154 123 -11Q154 108 0 6',shade(c,-70,'#ffb2b7',col,90),'#961832',5);
  path(c,'M0 0Q50 -37 91 -19',null,'#93233e7a',9);c.restore()
 }
 ellipse(c,0,0,35,41,col);ellipse(c,-10,-20,13,7,'#fffa')
 },r)
}
function daisy(c,x,y,s){
 at(c,x,y,s,()=>{
 for(let j=0;j<8;j++)at(c,0,0,1,()=>ellipse(c,0,53,24,43,'#fffdf2'),j*Math.PI/4);
 ellipse(c,0,0,39,39,shade(c,-35,'#ffdf52','#ff9236',70))
 })
}
function hat(c,id){
 const red='#e23548';
 at(c,500,137,1,()=>{
 switch(id){
 case 1:path(c,'M0 0Q24 -116 -23 -155',null,'#4b8125',17);leaf(c,8,-75,-.2);leaf(c,8,-75,3.86);break;
 case 2:bow(c,201,26,1.3,.41);break;
 case 3:daisy(c,-246,16,1.08);break;
 case 4:case 5:{
  const color=id===4?'#8f72e1':red;
  path(c,'M-279 21Q-260 -163 9 -176Q211 -222 327 31L183 8Z',shade(c,-180,id===4?'#baa7fb':'#cd1640',color,114),color,5);
  ellipse(c,id===4?0:321,id===4?-183:35,65,64,'#fffdfa');
  path(c,'M-275 21Q0 -35 275 21',null,id===4?'#6545b7':'#ecdfe1',101);
  path(c,'M-275 17Q0 -39 275 17',null,id===4?'#ae9bf1':'#fffdf6',89);break
 }
 case 6:path(c,'M-121 -3L-177 -160L-65 -96L0 -194L65 -96L177 -160L121 -3Z',shade(c,-200,'#fff18e','#ffae18',190),'#b56e15',8);heart(c,0,-66,39,red);break;
 case 7:path(c,'M-136 0L-29 -220L131 0Q0 30 -136 0','#ffa8bf','#bd426c',7);ellipse(c,-28,-220,36,36,'#ffda49');for(let i=-1;i<=1;i++)ellipse(c,i*56,-67+(i%2)*32,19,19,'#fff');break;
 case 8:path(c,'M-339 97Q0 -76 320 71',null,'#e2d6c7',99);path(c,'M-339 98Q0 -76 320 71',null,'#fffaf1',87);path(c,'M174 -23V47M139 12H209',null,red,20);break;
 case 9:ellipse(c,0,-166,213,52,'#fff3');c.lineWidth=21;c.strokeStyle='#ffcb35';c.stroke();break;
 case 10:for(let x of [-1,1]){path(c,`M${x*76} -6q0 -126 ${x*107} -144`,null,'#37272c',20);ellipse(c,x*183,-150,39,39,'#ffce38')}break;
 case 11:path(c,'M-306 21Q-241 -332 206 -112Q297 -62 314 47Z',shade(c,-152,'#88b6fe','#2746b0',200));path(c,'M-311 21Q-75 -59 312 47Q147 179 -311 21','#192f7e');break;
 case 12:for(let i=-2;i<=2;i++)daisy(c,i*135,i*i*20-57,.88);break;
 case 13:for(let i=-1;i<=1;i++)heart(c,i*170,i*i*57-133,i?60:83,red);break;
 case 14:for(let i=-1;i<=1;i++)ellipse(c,i*132,i*i*48-153,117,106,'#fffcf6');path(c,'M-180 -140H180V0H-180Z',shade(c,-120,'#fffcf6','#e4d9d5',120));break;
 case 15:bow(c,0,-83,1.49,0,'#ba183b')
 }
 })
}
function giftRibbon(c){
 const satin=gradient(c,[118,0,851,0],[[0,'#85120e'],[.16,'#ef3932'],[.34,'#8f0f0c'],[.55,'#aa1813'],[.79,'#f02c23'],[1,'#740e0b']]);
 path(c,'M132 664Q487 728 840 658L852 764Q493 845 111 761Z',satin);
 at(c,488,737,1,()=>{
  for(const side of [-1,1]){
   c.save();c.scale(side,1);
   path(c,'M-10 17Q111 116 123 276L165 198 240 229Q191 87 35 -6Z',shade(c,9,'#690806','#e52f29',175));
   path(c,'M16 26C136 31 254 39 256 -11Q242 -154 193 -132Q113 -120 6 -26Z',shade(c,-133,'#ec3429','#8e0c09',152));
   path(c,'M19 15Q136 -27 243 -48Q254 17 19 21','#630804');
   path(c,'M45 -16Q168 -142 194 -121L231 -51Q151 -79 45 -16',gradient(c,[37,0,231,-119],[[0,'#801010'],[.51,'#cc1b12'],[.74,'#ff6357'],[1,'#a70e0d']]));
   c.restore()
  }
  c.fillStyle=shade(c,-42,'#f24437','#750a06',86);c.beginPath();c.roundRect(-49,-41,98,84,26);c.fill()
 })
}
function shirt(c,p){
 const i=p.shirt,k=p.kit;
 if(!i&&!k)return;
 const [a,b]=k?kits[k]:[[''],['#fc8da0'],['#75aeec'],['#9c89df'],['#fff0bb'],['#fff','#294680'],['#e27892'],['#26242d'],['#ffc736','#34272c'],['#edac53'],['#df203e'],['#dd1935'],['#5485bd'],['#524994'],['#429f89'],['#f0f7ff','#35539b']][i];
 if(i===11){giftRibbon(c);return}
 c.save();
 c.clip(path(c,'M157 1020Q53 877 133 635L300 608Q492 667 680 608L824 635Q933 865 831 1020Z',a));
 c.fillStyle=b||'#fff';
 if(k&&k!==14)for(let j=-4;j<=4;j++)c.fillRect(450+210*j,590,96,430);
 if([5,8,15].includes(i))for(let j=0;j<5;j++)c.fillRect(0,686+94*j,1000,i===8?44:28);
 if(i===6)for(let x=160;x<900;x+=83)for(let y=760;y<1000;y+=81)ellipse(c,x,y,15,15,'#fff');
 if(i===9)for(let x=-200;x<1000;x+=88)path(c,`M${x} 710l300 300m0 -300l-300 300`,null,'#b9762d',11);
 if(i===10||i===9)path(c,'M124 783H876',null,i===10?'#fff':'#ffcf8d',35);
 if(i!==9&&i!==10)path(c,'M300 610 Q494 837 680 610',null,b||'#fff9e8',32);
 if(i===1)heart(c,500,904,72,'#fff9ef');
 if(i===2){for(let j=-1;j<=1;j++)ellipse(c,500+57*j,872+j*j*29,48,50,'white')}
 if(i===3)daisy(c,500,897,.82);
 if(i===4){path(c,'M454 925L500 828L553 912',null,'#397d44',11);for(let x of [454,550])ellipse(c,x,920,45,42,'#cc2440')}
 if(i===12)for(let x of [317,683]){path(c,`M${x} 710v207`,null,'#294780',65);ellipse(c,x,890,18,18,'#ffda56')}
 if(i===13)path(c,'M500 822l24 50 55 6 -41 38 12 56 -50 -26 -50 26 12 -56 -41 -38 55 -6Z','#ffdf50');
 if(i===14){path(c,'M463 847Q496 813 537 847L500 982Z','#ff9637');leaf(c,500,846,-1,.28)}
 c.fillStyle=gradient(c,[115,0,863,0],[[0,'#30172677'],[.27,'#fff0'],[.55,'#fff2'],[.75,'#fff0'],[1,'#30172677']]);c.fillRect(0,600,1000,420);
 c.fillStyle=shade(c,610,'#45151655','#45151600',82);c.fillRect(0,600,1000,110);c.restore()
}
function rabbit(c,p,small=false){
 c.drawImage(coat(p,small),0,0,1000,1004);
 shirt(c,p);expression(c,p);
 if(p.glasses)at(c,495,316,1.78,()=>glasses(c,p.glasses));
 crown(c,p.fruit);hat(c,p.hat)
}
function backdrop(c,s){
 if(s.bg===1)return;
 if(s.bg>=2&&s.bg<=5){
  const n=images.scenes.width/2,i=s.bg-2;
  c.drawImage(images.scenes,n*(i%2)+2,n*Math.floor(i/2)+2,n-4,n-4,0,0,1000,1000)
 }else if(s.bg===7)c.drawImage(images[s.photo],0,0,1000,1000);
 else {c.fillStyle=s.bg===6?s.color:'#fff';c.fillRect(0,0,1000,1000)}
}
// Keep the soft meme look independent of the selected file dimensions.
function softRabbit(c,p){
 const layer=surface(178,218),ctx=layer.getContext('2d',{willReadFrequently:true});
 at(ctx,4,43,.17,()=>rabbit(ctx,p,true));
 const pixels=ctx.getImageData(0,0,178,218),a=pixels.data;
 let seed=31;
 for(let j=0;j<a.length;j+=4){
  if(!a[j+3])continue;
  const noise=((seed=seed*16807%2147483647)/2147483647-.5)*8;
  for(let k=0;k<3;k++)a[j+k]=a[j+k]*.99+noise+(k===2?3:0)
 }
 ctx.putImageData(pixels,0,0);
 const blur=surface(119,146);
 blur.getContext('2d').drawImage(layer,0,0,119,146);
 c.drawImage(blur,-4/.17,-43/.17,178/.17,221/.17)
}
function draw(el,s,cut=false){
 const c=el.getContext('2d');c.clearRect(0,0,el.width,el.height);
 at(c,0,0,el.width/1000,()=>{
  if(!cut)backdrop(c,s);
  const duo=s.mode===1;
  for(let j=0;j<=s.mode;j++){
   const p=s.pet[j];
   const tall=[4,5,6,7,9,10,11,13,14,15].includes(p.hat)||p.fruit===5;
   const zoom=duo?.589:tall?.833:s.text&&!s.position?.848:p.fruit||p.hat?.941:1;
   at(c,(duo?j?730:270:500)-500*zoom,1000-zoom*1000,zoom,()=>s.soft?softRabbit(c,p):rabbit(c,p,el.width<400))
  }
  if(s.text){
   const str=s.text.trim();let size=100;
   c.font='1000 100px Nunito, sans-serif';size=Math.min(100,93000/Math.max(1,c.measureText(str).width));
   label(c,str,500,s.position?924:79,size,s.ink,s.ink===inks[1]?'#fff':'#30232c',size*.14)
  }
 })
}
function tileArt(el,kind,id,s){
 const c=el.getContext('2d'),p=blank();p[kind]=id;
 at(c,0,0,el.width/1000,()=>{
  if(kind==='bg')backdrop(c,{...s,bg:id});
  else if(kind==='glasses')at(c,500,214,2.1,()=>glasses(c,id));
  else if(kind==='hat')at(c,500,597,1.25,()=>{c.translate(-500,-154);hat(c,id)});
  else if(kind==='kit'||kind==='shirt')at(c,-103,-840,1.21,()=>{c.scale(1,1.32);shirt(c,p)});
  else at(c,75,69,.85,()=>s.soft?softRabbit(c,p):rabbit(c,p,true))
 })
}
