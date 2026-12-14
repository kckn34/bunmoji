function surface(w,h=w){
 const c=document.createElement('canvas'); c.width=w;c.height=h;return c;
}
function ellipse(c,x,y,rx,ry,color,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*Math.PI);c.fillStyle=color;c.fill();
}
function gradient(c,coords,stops){
 const g=c.createLinearGradient(...coords);for(const [n,col] of stops)g.addColorStop(n,col);return g;
}
// Round acetate front with high hinges. The transparent openings leave the eyes visible.
function acetateGlasses(c,black){
 const lens=new Path2D('M26 -14C25 -63 73 -77 116 -74 C169 -71 196 -49 191 6 C187 54 156 77 112 74 C64 71 30 33 26 -14Z');
 const frame=new Path2D('M-1 -61Q17 -61 30 -57Q37 -56 44 -62C76 -90 132 -91 179 -70Q196 -64 218 -61Q224 -60 222 -44Q204 -41 203 -17C200 49 173 84 113 83C57 82 19 37 13 -12Q12 -41 -1 -41Z');
 frame.addPath(lens);
 for(const sign of [-1,1]){
  c.save();c.scale(sign,1);
  c.fillStyle=gradient(c,[80,-85,135,72],[[0,'#fff4'],[.5,'#fff0'],[1,'#fff2']]);c.fill(lens);
  c.shadowColor='#230f1460';c.shadowBlur=4;c.shadowOffsetY=4;
  c.fillStyle=gradient(c,[0,-85,0,84],black
   ? [[0,'#232327'],[.39,'#09090a'],[.65,'#111113'],[1,'#1a1a1d']]
   : [[0,'#241516'],[.39,'#331911'],[.65,'#1e1010'],[1,'#402116']]);
  c.fill(frame,'evenodd');c.shadowColor='transparent';
  if(!black){
   c.save();c.clip(frame,'evenodd');
   // Stagger the caramel flecks on the left and right halves.
   const flecks=[[6,-49],[31,-42],[21,-14],[60,-68],[78,-80],[121,-79],[162,-73],[197,-59],[200,-29],[196,10],[180,41],[162,68],[115,80],[71,68],[43,42],[25,18]];
   flecks.forEach(([x,y],i)=>{
    c.save();c.translate(x+(sign<0?7:0),y);c.rotate(i*1.7+sign);
    c.fillStyle=gradient(c,[-10,0,9,1],[[0,'#773608'],[.56,i%3?'#db8731':'#a05b1e'],[1,'#6a3012']]);
    c.fill(new Path2D('M-9 -7L-1 -10L4 -5L9 -8L7 8L-3 11L-6 3Z'));c.restore();
   });
   c.restore();
  }
  c.strokeStyle=black?'#040405':'#1a0d0bba';c.lineWidth=1.8;c.stroke(frame);
  c.strokeStyle=black?'#ffffff59':'#fff3da99';c.lineCap='round';c.lineWidth=2.2;
  c.stroke(new Path2D('M47 -61 Q84 -91 139 -79 M158 65 Q144 75 119 76 M4 -58Q13 -58 19 -56'));
  for(const x of [199,211])ellipse(c,x,-52,2.8,2.8,black?'#bfc0c5':'#ffdfaa');
  c.strokeStyle='#fffcf39e';c.lineWidth=5;c.stroke(new Path2D('M53 -45Q67 -58 87 -60'));
  c.restore();
 }
}
function glasses(c,id){
 if(id===1||id===8){acetateGlasses(c,id===8);return}
 if(id===3){
  path(c,'M-50 -4Q0 -42 50 -4',null,'#c01853',12);
  for(const x of [-104,104])heart(c,x,0,88,'#ef487e66','#dc245f',13);
  return
 }
 const gold=id===5,rx=83,ry=78;
 const rim=[ ,,'#191620',, '#261d29','#e4ae4b','#f7459a','#b70024'][id];
 c.save();c.strokeStyle=rim;c.lineWidth=gold?6:11;
 c.lineCap='round';c.shadowColor='#260f183f';c.shadowBlur=3;c.shadowOffsetY=4;
 c.stroke(new Path2D('M-30 -4Q0 -28 30 -4 M-210 -23l30 4 M210 -23l-30 4'));
 for(const s of [-1,1]){
  const x=s*107;c.beginPath();c.ellipse(x,0,rx,ry,-s*.08,0,2*Math.PI);
  c.fillStyle=id===2?'#211c32f5':gradient(c,[x-60,-65,x+30,60],[[0,'#ffffff73'],[.38,'#fff1'],[.7,'#d3eaff11'],[1,'#fff3']]);
  c.fill();c.stroke();c.save();c.clip();c.lineWidth=7;c.strokeStyle='#fff8';c.shadowColor='transparent';
  c.beginPath();c.moveTo(x-64,-24);c.quadraticCurveTo(x-53,-43,x-30,-47);c.stroke();c.restore();
 }
 c.restore();
}
