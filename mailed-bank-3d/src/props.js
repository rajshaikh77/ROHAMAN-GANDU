import {T,PI,sin,cos,put,group,mat,box,plane,ball,cyl,edge,art,txt,line,oval,grad,fleck,sign,seed,wood,walnut,oak,gold,black,red,cream,paper,teal,glow} from './art'
export const stampArt=art(436,490,(c,w,h)=>{
 c.fillStyle='#fffada';c.fillRect(0,0,w,h)
 c.globalCompositeOperation='destination-out'
 for(let i=4;i<500;i+=23){for(let k of [0,w])oval(c,k,i,8,8,'black');for(let k of [0,h])oval(c,i,k,8,8,'black')}
 c.globalCompositeOperation='source-over'
 let blue='#173b70',white='#fff4c6';c.fillStyle=blue;c.fillRect(22,22,w-44,h-44)
 c.strokeStyle=white;c.lineWidth=4;c.strokeRect(32,32,w-64,h-64)
 txt(c,'U.S. POSTAGE',218,73,51,white,337)
 for(let i=0;i<60;i++){let a=i*.105;line(c,'M218 235 L'+(218+cos(a)*141)+' '+(235+sin(a)*122),null,white,2)}
 oval(c,218,235,103,126,white,blue,6)
 line(c,'M155 328 L181 280 L180 258 Q119 205 184 155 Q217 116 268 173 L257 202 L283 228 L265 234 Q273 274 246 269 L234 288 L280 332 Q203 367 155 328',blue,null)
 line(c,'M173 217 Q167 164 229 173 M204 301 L221 321',null,white,5)
 for(let x of [77,359]){oval(c,x,384,38,45,white);txt(c,'2',x,386,73,blue)}
 txt(c,'CENTS',218,412,43,white);fleck(c,w,h,6000)
})
const label=art(512,272,(c,w,h)=>{
 c.fillStyle='#ffe4ac';c.fillRect(0,0,w,h);c.strokeStyle='#7e3a26';c.lineWidth=5;c.strokeRect(9,9,w-18,h-18)
 txt(c,'PARCEL  POST',198,54,42,'#ab3725',330)
 txt(c,'VERNAL',253,146,80,'#342532',450)
 txt(c,'–   U T A H   –',251,224,39,'#423637')
 c.drawImage(stampArt.image,392,21,88,99);fleck(c,w,h,3000)
})
export function brick(p,x,y,z,wrap=false){
 let m=group(p,x,y,z)
 box(m,0,0,0,1.58,.65,.77,wrap?paper:red,.052,.012)
 if(wrap){
 for(let x of [-.45,.45])box(m,x,0,0,.022,.663,.79,walnut)
 box(m,0,0,0,1.59,.024,.783,walnut)
 }else{
 for(let x of [-.48,0,.48])cyl(m,x,.326,0,.14,.005,'#682828',.14,18)
 }
 return m
}
export function crate(p,x,y,z,s=1,open=false){
 let m=group(p,x,y,z);m.scale.setScalar(s)
 for(let j=0;j<4;j++)box(m,0,.136+j*.252,0,1.76,.244,1.05,j%2?oak:wood,.014,.006)
 for(let side of [-1,1]){
  for(let k of [-1,1])box(m,.791*side,.53,k*.533,.17,1.04,.086,oak,.012,.01)
  for(let v of [.12,.91])ball(m,side*.79,v,.58,.025,.025,.015,black)
  box(m,0,.52,side*.558,1.66,.105,.05,wood,.01,.006).rotation.z=.49
 }
 box(m,0,.034,0,1.85,.084,1.19,walnut,.014,.01)
 if(open){
  for(let j=0;j<4;j++)m.children[j].scale.z=.074
  for(let j=0;j<4;j++){let q=m.children[j];q.position.z=.50;box(m,0,q.position.y,-.50,1.76,.24,.07,wood,.008,.006)}
  for(let k of [-1,1])box(m,k*.85,.52,0,.075,1,1,oak,.012,.007)
 }else box(m,0,1.05,0,1.85,.12,1.16,oak,.02,.009)
 plane(m,.014,.55,.593,.84,.445,label)
 return m
}
export function letter(p,x,y,z){
 let m=group(p,x,y,z)
 box(m,0,0,0,1.12,.714,.037,cream,.014,.012)
 plane(m,0,0,.021,1.1,.696,art(512,320,(c,w,h)=>{
 c.fillStyle='#fce3a7';c.fillRect(0,0,w,h)
 line(c,'M0 320 L255 99 L512 320 M0 0 L246 199 Q255 206 268 199 L512 0','#ffefc4','#a66947',6)
 oval(c,256,201,39,37,'#b8201b','#862626',5);txt(c,'V',256,207,42,'#ffc686')
 c.drawImage(stampArt.image,395,12,103,118);fleck(c,w,h,6700)
 }))
 return m
}
export function scale(p,x,y,z){
 let m=group(p,x,y,z)
 box(m,0,.09,0,1.63,.18,.99,teal,.05,.018)
 cyl(m,0,.56,0,.56,.88,teal,.31,32,.014)
 cyl(m,0,1.2,0,.105,.53,gold)
 let tray=group(m,0,1.42,0)
 box(tray,0,-.05,0,1.82,.1,1.12,walnut,.024,.011)
 box(tray,0,-.01,0,1.87,.048,1.17,gold,.018,.008)
 for(let [r,d,c] of [[.68,.35,teal],[.63,.41,gold],[.58,.44,black]])cyl(m,0,.76,.445,r,d,c,r,64,.009).rotation.x=PI/2
 plane(m,0,.76,.675,1.14,1.14,art(512,512,(c,w,h)=>{
 oval(c,256,256,255,255,'#fff0ca')
 for(let i=0;i<=50;i++){
  let a=-2.38+4.76*i/50;c.save();c.translate(256,256);c.rotate(a)
  c.fillStyle=i>45?'#b8141c':'#35212a';c.fillRect(-3,-240,6,i%5===0?32:17)
  if(i%10===0)txt(c,i,0,-174,47,c.fillStyle)
  c.restore()
 }
 txt(c,'L B',256,345,36,'#7e3c29');txt(c,'POSTAL',256,405,31,'#8b5541')
 }))
 let needle=group(m,0,.76,.692)
 box(needle,0,.185,0,.028,.60,.015,'#c72017',.005,.003)
 ball(needle,0,0,0,.056,.056,.018,gold)
 return {needle,tray,m}
}
export function rule(p,x,y,z,kind){
 let m=group(p,x,y,z)
 box(m,0,0,0,2.05,1.43,.056,cream,.018,.009)
 plane(m,0,0,.031,2.04,1.42,art(1024,712,(c,w,h)=>{
 c.fillStyle='#ffeac0';c.fillRect(0,0,w,h);let a='#422332',b='#b93123'
 c.lineWidth=8;c.strokeStyle=a;c.strokeRect(24,24,w-48,h-48);c.lineWidth=2;c.strokeRect(37,37,w-74,h-74)
 txt(c,kind===0?'WAGON  FREIGHT':kind===1?'U.S.  PARCEL  POST':'POSTAL  BULLETIN',512,116,74,a,860)
 c.fillStyle=a;c.fillRect(76,180,872,8);c.fillRect(76,199,872,3)
 txt(c,kind===0?'4×':kind===1?'50 LB':'200 LB',512,351,238,b,770)
 txt(c,kind===0?'COST  OF  BRICKS':kind===1?'PER PACKAGE':'DAILY REVIEW',512,546,90,a,840)
 txt(c,'✦     •     1 9 1 6     •     ✦',512,636,38,b,700)
 fleck(c,w,h,34000)
 }))
 return m
}
export function lamp(p,x,y,z){
 let a=group(p,x,y,z)
 cyl(a,0,2.07,0,.018,4,black)
 ball(a,0,-.14,0,.139,.2,.139,glow('#ffde8a',5))
 cyl(a,0,0,0,.46,.3,teal,.1,48,.012);cyl(a,0,-.15,0,.476,.049,gold)
 put(a,new T.PointLight('#ffb45b',9,6),0,-.37,0)
}
export function marks(p,x,y,z,color='#fff0b6'){
 let m=group(p,x,y,z)
 for(let i=-1;i<=1;i++)box(m,i*.17,.13-.05*Math.abs(i),0,.057,i?.24:.32,.025,glow(color,1.5),.011,.012).rotation.z=-i*.6
 return m
}
