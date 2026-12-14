const images={},none='Yok|None',plain='Sade|Plain';
const petChoices={
 face:['Masum|Innocent','Mutlu|Happy','Sinirli|Angry','Şaşkın|Shocked','Duygusal|Teary','Utanmış|Shy','Şapşal|Goofy','Uykucu|Sleepy','Yorgun|Tired','Kahkaha|LOL','Kafası karışık|Confused','Üzgün|Sad','Dil dışarı|Tongue','Aşık|In love','Dişlek|Bucky','Göz kırp|Wink'],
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
const cache=new Map();
function coat(p,small){
 const id=p.fruit,key=(id?'f'+id:'c'+p.fur)+small;
 if(!id&&!p.fur)return images.bun;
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
   if(Math.hypot(x-495,y-550)<96||Math.hypot(Math.abs(x-495)-176,y-405)<79)continue;
   if(id===11){ellipse(c,x,y,63,60,'#b3064460');glow(c,x-12,y-17,52,'#ff8dabce')}
   else if(id===1||id===5){ellipse(c,x,y,11,19,'#801f344d',.2);ellipse(c,x,y+3,7,13,'#ffdd88',.2)}
   else ellipse(c,x,y,4,5,'#5c331b4d')
  }
 }
 if(id)glow(c,329,199,325,'#ffffff59',.85);
 c.globalCompositeOperation='multiply';c.drawImage(images.bun,0,0,1000,1000);
 c.globalCompositeOperation='destination-in';c.drawImage(images.bun,0,0,1000,1000);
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
 const i=p.face,ink='#442a2b',pink='#ff94ab',dark='#552a35';
 if(i===2)glow(c,500,356,357,'#f01e1ad6',.85);
 for(const s of [-1,1]){
  const x=495+176*s,y=405;
  glow(c,x+50*s,500,i===5?152:119,i===5?'#ff5467d9':'#ff778855',.56);
  if([5,7,13].includes(i))for(let k=-1;k<=1;k++)ellipse(c,x+52*s+k*26,498,6,19,'#d53e5687',.4);
  at(c,x,y,1,()=>{
   if([1,7,9].includes(i)||i===15&&s===1){
    path(c,`M-54 9Q0 ${i===7?41:-60} 54 7`,null,ink,16);return
   }
   if(i===6){ellipse(c,0,0,70,65,'#faf2df');c.translate(-s*31,3)}
   if(i===8)glow(c,0,23,115,'#81293999',.75);
   if(i===2||i===8){c.scale(s,1);c.clip(new Path2D(`M-102 ${i===2?23:-15} L112 ${i===2?-71:-15}V110H-102Z`))}
   const h=i===3?79:i===6?34:58,r=i===3?48:i===6?26:39;
   glow(c,0,2,r*1.65,'#3e2119e8',1.47);
   ellipse(c,0,0,r,h,shade(c,-h,'#563329','#1e1419',h*1.6));
   ellipse(c,0,-6,r*.83,h*.84,'#180f15');
   ellipse(c,2,h*.7,r*.62,h*.17,'#87513799');
   if(i===13)heart(c,0,3,31,pink);
   else {ellipse(c,-r*.37,-h*.52,r*.24,h*.18,'#fffef9ec',.47);ellipse(c,12,-8,4,5,'#fff8')}
  },s*.06);
  if([2,10,11].includes(i))at(c,x,y,1,()=>{
   c.scale(s,1);path(c,i===2?'M-74 9L101 -69':i===11?'M-67 -104Q-27 -58 52 -66':'M-47 -72L80 -111',null,ink,17)
  });
  if([4,9,11].includes(i))drop(c,x+s*40,y+92,i===9?1.34:1)
 }
 if(i===5)drop(c,790,299,1.3);
 if([2,3,7,10].includes(i))at(c,806,211,1,()=>label(c,({2:'✧',3:'!!',7:'zZ',10:'?'})[i],0,0,103,i===7?'#567690':'#a02434'),.23);
 at(c,495,520,1,()=>{
  if([3,9,11,13].includes(i)){
   const r=i===9?78:i===11?39:24;
   path(c,`M-${r} 48Q0 29 ${r} 48Q0 ${i===9?229:155} -${r} 48`,dark);
   ellipse(c,0,i===9?111:81,r*.48,16,pink)
  }
  if([6,12].includes(i)){
   path(c,'M-49 49C-49 185 49 185 49 49Z',shade(c,51,'#c8546a','#ffb4be',78),'#a4525f',5);
   path(c,'M0 58v34',null,'#b3485b',4)
  }
  if(i===14)for(let x of [-20,20]){c.fillStyle='white';c.strokeStyle='#ad887e';c.lineWidth=3;c.beginPath();c.roundRect(x-20,47,40,52,8);c.fill();c.stroke()}
  path(c,'M0 7L0 37',null,ink,8);
  path(c,i===2?'M-50 70Q0 8 50 70':i===1||i===15?'M-99 25Q-8 132 99 25':'M-54 47Q-21 67 0 34Q21 67 54 47',null,ink,9);
  path(c,'M-44 -17Q-6 -26 44 -17Q23 -10 5 12Q0 19 -6 12Q-27 -10 -44 -17',shade(c,-21,'#f6aba5','#81363f',36),'#773d4299',3)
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
 at(c,500,154,1,()=>{
 switch(id){
 case 1:path(c,'M0 0Q24 -116 -23 -155',null,'#4b8125',17);leaf(c,8,-75,-.2);leaf(c,8,-75,3.86);break;
 case 2:bow(c,201,26,1.3,.41);break;
 case 3:daisy(c,-236,36,1.19);break;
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
function shirt(c,p){
 const i=p.shirt,k=p.kit;
 if(!i&&!k)return;
 const [a,b]=k?kits[k]:[[''],['#fc8da0'],['#75aeec'],['#9c89df'],['#fff0bb'],['#fff','#294680'],['#e27892'],['#26242d'],['#ffc736','#34272c'],['#edac53'],['#df203e'],['#dd1935'],['#5485bd'],['#524994'],['#429f89'],['#f0f7ff','#35539b']][i];
 if(i===11){path(c,'M170 788Q500 880 818 788',null,a,68);bow(c,500,833,1.48);return}
 c.save();
 c.clip(path(c,'M105 1018Q102 852 240 732L332 715Q495 750 664 715L756 732Q887 847 875 1018Z',a));
 c.fillStyle=b||'#fff';
 if(k&&k!==14)for(let j=-4;j<=4;j++)c.fillRect(450+210*j,700,96,320);
 if([5,8,15].includes(i))for(let j=0;j<4;j++)c.fillRect(0,742+94*j,1000,i===8?44:28);
 if(i===6)for(let x=160;x<900;x+=83)for(let y=760;y<1000;y+=81)ellipse(c,x,y,15,15,'#fff');
 if(i===9)for(let x=-200;x<1000;x+=88)path(c,`M${x} 710l300 300m0 -300l-300 300`,null,'#b9762d',11);
 if(i===10||i===9)path(c,'M124 783H876',null,i===10?'#fff':'#ffcf8d',35);
 if(i!==9&&i!==10)path(c,'M318 718 Q498 875 680 718',null,b||'#fff9e8',32);
 if(i===1)heart(c,500,904,72,'#fff9ef');
 if(i===2){for(let j=-1;j<=1;j++)ellipse(c,500+57*j,872+j*j*29,48,50,'white')}
 if(i===3)daisy(c,500,897,.82);
 if(i===4){path(c,'M454 925L500 828L553 912',null,'#397d44',11);for(let x of [454,550])ellipse(c,x,920,45,42,'#cc2440')}
 if(i===12)for(let x of [317,683]){path(c,`M${x} 710v207`,null,'#294780',65);ellipse(c,x,890,18,18,'#ffda56')}
 if(i===13)path(c,'M500 822l24 50 55 6 -41 38 12 56 -50 -26 -50 26 12 -56 -41 -38 55 -6Z','#ffdf50');
 if(i===14){path(c,'M463 847Q496 813 537 847L500 982Z','#ff9637');leaf(c,500,846,-1,.28)}
 c.fillStyle=gradient(c,[115,0,863,0],[[0,'#30172677'],[.27,'#fff0'],[.55,'#fff2'],[.75,'#fff0'],[1,'#30172677']]);c.fillRect(0,680,1000,340);
 c.fillStyle=shade(c,716,'#45151655','#45151600',82);c.fillRect(0,712,1000,110);c.restore()
}
function rabbit(c,p,small=false){
 c.drawImage(coat(p,small),0,0,1000,1004);
 shirt(c,p);expression(c,p);
 if(p.glasses)at(c,495,406,1.65,()=>glasses(c,p.glasses));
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
function draw(el,s,cut=false){
 const c=el.getContext('2d');c.clearRect(0,0,el.width,el.height);
 at(c,0,0,el.width/1000,()=>{
  if(!cut)backdrop(c,s);
  const duo=s.mode===1;
  for(let j=0;j<=s.mode;j++){
   const p=s.pet[j];
   const tall=[4,5,6,7,9,10,11,13,14,15].includes(p.hat)||p.fruit===5;
   const zoom=duo?.556:tall?.833:s.text&&!s.position?.848:p.fruit||p.hat?.941:.968;
   at(c,(duo?j?727:273:500)-500*zoom,1000-zoom*1000,zoom,()=>rabbit(c,p,el.width<400))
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
  else if(kind==='kit'||kind==='shirt')at(c,-103,-959,1.21,()=>{c.scale(1,1.42);shirt(c,p)});
  else at(c,75,69,.85,()=>rabbit(c,p,true))
 })
}
