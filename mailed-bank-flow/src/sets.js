import {T,PI,sin,cos,put,group,box,plane,ball,cyl,rod,art,txt,line,oval,grad,fleck,sign,seed,repeat,wood,walnut,oak,gold,black,red,cream,paper,teal,glow,shadow,surface} from './art'
import {lamp,crate} from './props'
const mahogany=surface('#66301d',true),pine=surface('#edab63',true)
const cabinet=art(1024,768,(c,w,h)=>{
 let r=seed();c.fillStyle='#50282a';c.fillRect(0,0,w,h)
 for(let i=0;i<5;i++)for(let j=0;j<7;j++){
 c.save();c.translate(205*i,110*j)
 c.fillStyle=grad(c,['#532825','#261a24'],0,98);c.fillRect(4,3,198,103)
 c.fillStyle='#b36a40';c.fillRect(0,99,202,8);c.fillRect(0,0,7,110)
 if(r()<.49){
 c.fillStyle=r()<.5?'#a05936':'#874632';c.fillRect(10,8,188,87)
 c.fillStyle='#dc9445';c.fillRect(58,28,95,37)
 c.fillStyle='#fff0b1';c.fillRect(63,33,84,25);txt(c,101+i+j*5,105,46,22,'#542d24')
 }else for(let k=0;k<r()*6;k++){
 c.fillStyle=k%2?'#f5c989':'#cc9966';c.fillRect(15+r()*12,87-k*12,142+r()*22,9)
 }
 c.restore()
 }fleck(c,w,h,26000)
})
const glass=art(256,512,(c,w,h)=>{
 c.fillStyle=grad(c,['#40a3d4','#ffe4a0','#dd7854']);c.fillRect(0,0,w,h)
 line(c,'M0 224 L256 46 L256 136 L0 314 M0 336 L256 158 L256 180 L0 358','#ffffff55',null)
})
export function interior(p,desk=true,grille=false,office=false,clear=false){
 box(p,0,2.7,-4.6,19,10,.2,teal)
 for(let j=-2;j<=2;j++){
 let x=j*4
 if(j===1||j===-1){
 box(p,x,3.1,-4.36,3.52,5,.23,mahogany,.04)
 let pane=plane(p,x,3.1,-4.22,3.17,4.75,new T.MeshBasicMaterial({map:glass,color:new T.Color(1.45,1.34,1.15)}))
 for(let k of [-1,0,1])box(p,x,3.1+k*1.16,-4.14,3.24,.075,.12,walnut)
 box(p,x,3.1,-4.15,.096,4.8,.15,wood)
 }else{
 for(let y of [1.35,4.15]){
 box(p,x,y,-4.18,3.88,2.85,.65,walnut,.04)
 plane(p,x,y,-3.842,3.82,2.77,cabinet)
 box(p,x,y+1.39,-3.77,4,.12,.3,oak,.022,.01)
 }}
 box(p,x-2,3,-3.75,.225,7,.5,wood,.015,.012)
 }
 if(office){
  box(p,0,2.1,-3.48,5.36,8,.19,teal,.032)
  for(let i=-3;i<=3;i++){
   box(p,i*.86,2.17,-3.37,.061,8,.077,walnut)
   box(p,i*.86,2.17,-3.328,.011,8,.013,gold)
  }
  for(let y of [1.43,4.04,4.24])box(p,0,y,-3.299,5.44,.092,.14,mahogany)
  cyl(p,-1.217,3.049,-3.178,.69,.16,walnut,.69,52,.013).rotation.x=PI/2
  cyl(p,-1.217,3.049,-3.081,.62,.051,gold,.62,52).rotation.x=PI/2
  plane(p,-1.217,3.049,-3.049,1.166,1.166,art(512,512,c=>{
   oval(c,256,256,254,254,'#f8deb9')
   for(let i=1;i<=12;i++)txt(c,i,256+195*sin(i*PI/6),256-195*cos(i*PI/6),48,'#2a1721')
   line(c,'M136 152 L256 256 L363 212',null,'#31222a',15);oval(c,256,256,18,18,'#a22225')
  }))
  for(let j of [-1,1])for(let y=1;y<5.7;y+=.29)box(p,3.9*j,y,-3.854,2.47,.066,.124,oak)
 }
 for(let s of [-1,1]){box(p,s*7,3,0,.2,9,14,teal);lamp(p,s*2.04,4.33,-1.6)}
 for(let i=-5;i<10;i++)box(p,0,-.072,i+.5,15,.14,.986,i%2?walnut:wood)
 if(!desk)return
 box(p,0,.5,1.79,12,1,3.82,walnut,.036)
 for(let i=0;i<9;i++)box(p,0,1.085,.055+.446*i,11,.17,.444,i%2?wood:mahogany,.014)
 box(p,0,1.146,.02,11,.042,.076,gold)
 box(p,0,1.178,1.08,3.7,.015,1.62,'#173d3c',.006)
 for(let x of [-1.8,1.8])box(p,x,1.19,1.08,.011,.005,1.57,gold)
 for(let k of [-1,1]){
 if(!clear)for(let i=0;i<4;i++)box(p,k*1.96,1.23+i*.1,.81,.87,.09,.67,paper,.012).rotation.y=.21*i
 if(grille)for(let i=0;i<6;i++)cyl(p,k*(1.01+i*.26),2.62,.02,.027,2.88,gold)
 }
 if(grille){box(p,0,3.92,.02,11,.2,.18,walnut);sign(p,0,3.84,.24,2.62,.52,'U.S. POST OFFICE','#173e49')}
}
const sky=art(2048,1024,(c,w,h)=>{
 c.fillStyle=grad(c,['#215e98','#28a0ef','#ffc67e','#ff6d48'],0,960);c.fillRect(0,0,w,h);let r=seed()
 for(let j=0;j<30;j++){
 let x=r()*w,y=260+r()*406
 for(let k=0;k<6;k++)oval(c,x+r()*105,y-r()*18,29+r()*88,5+r()*24,'#fff8dc70')
 }
})
const sandstone=surface('#bc5938'),soil=surface('#d8884d'),rock=new T.DodecahedronGeometry(1,0)
export function land(p){
 let r=seed(234)
 p.background=new T.Color('#86cbec')
 let bg=plane(p,0,8,-42,120,62,new T.MeshBasicMaterial({map:sky,fog:false}))
 let tex=soil.clone();tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(11,11);tex.needsUpdate=true
 let ground=plane(p,0,0,0,105,98,tex);ground.rotation.x=-PI/2
 for(let j=0;j<24;j++){
 let x=j*3.5-41,y=3+r()*10,z=-17.7-r()*7
 let a=group(p,x,0,z)
 for(let k=0;k<5;k++)cyl(a,0,(k+.5)*y/5,0,4.8-.61*k,y/5+.01,k%2?sandstone:'#ce6646',4.1-.59*k,8)
 }
 for(let j=0;j<3;j++)for(let s of [-1,1]){
 let x=s*(4+j*3),z=-4-j*2.5
 cyl(p,x,2.67,z,.096,5.34,walnut,.072,10)
 box(p,x,4.81,z,1.65,.122,.15,wood)
 for(let k of [-1,1]){
 cyl(p,x+k*.62,4.98,z,.085,.24,'#224c55')
 if(j<2)for(let i=0;i<6;i++){
 let point=v=>[x+k*.62+s*v*3,5-.45*sin(v*PI),z-v*2.5]
 rod(p,point(i/6),point((i+1)/6),.012,black)
 }
 }
 }
 let arr=[]
 for(let i=0;i<820;i++){
 let x=r()*34-17,z=r()*18-11,k=(r()**2*.19+.02)*(Math.abs(x)>3.4?1:.41)
 arr.push([x,.014,z,k,k*.46,k*.74,r()*6,r()<.4?'#a34c30':'#efb468'])
 }
 repeat(p,rock,'white',arr)
 for(let j=0;j<32;j++){
 let x=(r()<.5?-1:1)*(2.5+r()*10),z=r()*10-10,s=r()+.41
 for(let i=-1;i<=1;i++)ball(p,x+i*.15,.24*s,z,.17*s,.39*s,.19*s,i===0?'#446344':'#70934a').rotation.z=-i*.65
 }
}
const planks=art(512,512,(c,w,h)=>{
 let r=seed()
 for(let i=0;i<20;i++){c.fillStyle=i%2?'#bb7d4d':'#a7643b';c.fillRect(0,i*26,w,26);c.fillStyle='#442727';c.fillRect(0,i*26,w,2)}
 fleck(c,w,h,17000,r)
})
export function house(p,x,z,s=1,label='POST OFFICE'){
 let h=group(p,x,0,z);h.scale.setScalar(s)
 box(h,0,2.21,0,5.36,4.42,3,planks,.026,.026)
 for(let k of [-1,1]){
 box(h,k*1.62,1.52,1.55,1.34,1.93,.2,walnut,.032,.012)
 plane(h,k*1.62,1.53,1.66,1.12,1.68,glass)
 box(h,k*1.62,1.52,1.69,.065,1.72,.07,wood)
 box(h,k*1.62,1.5,1.69,1.2,.063,.07,wood)
 box(h,k*2.38,1.42,2.35,.16,2.84,.16,walnut,.02,.01)
 }
 box(h,0,1.32,1.56,1.36,2.64,.21,walnut,.02,.014)
 box(h,0,1.88,1.68,1.1,1.12,.025,teal)
 ball(h,.46,1.12,1.75,.08,.08,.08,gold)
 box(h,0,2.85,2.12,5.61,.15,1.57,teal,.033,.016).rotation.x=.15
 box(h,0,.1,2.15,5.49,.2,1.65,wood,.017,.011)
 sign(h,0,3.62,1.65,4.79,.91,label,'#682522')
 for(let y of [4.33,4.53])box(h,0,y,1.45,5.8,.18,.6,walnut,.025,.016)
 return h
}
export function street(p,post=true){
 land(p);for(let k of [-1,1]){let h=house(p,7.94*k,-4.2,1.14,k<0?'GROCERY':'HOTEL');h.rotation.y=-k*.39}
 if(post)house(p,0,-4.88,1.12)
}
const stone=surface('#e6bb83'),tiled=art(1024,512,(c,w,h)=>{
 let r=seed()
 c.fillStyle='#642e2c';c.fillRect(0,0,w,h)
 for(let j=0;j<14;j++)for(let i=-1;i<10;i++){
 let x=i*104+52*(j%2),y=j*37;c.fillStyle=['#a43721','#c94d2a','#b23c23','#a33525'][Math.floor(r()*4)]
 c.fillRect(x,y,101,34);c.fillStyle='#f19662';c.fillRect(x,y,100,2)
 }fleck(c,w,h,37000)
})
export function bank(p){
 let m=group(p,0,0,-2.3),stages=[]
 box(m,0,.18,0,6.92,.36,1.44,stone,.04,.017)
 for(let j=0;j<12;j++){
 let a=group(m,0,.37+j*.424,0);stages.push(a)
 box(a,0,.207,-.32,6.42,.427,.91,tiled,0,.003)
 }
 for(let j of [-1,0,1]){
 let col=group(m,j*2,0,0)
 box(col,0,1.78,.193,1.44,2.93,.14,walnut,.02,.017)
 box(col,0,1.83,.28,1.22,2.67,.04,'#143545')
 for(let s of [-1,1]){
 box(col,s*.29,2.05,.317,.523,1.27,.025,glass)
 box(col,s*.29,2.946,.317,.523,.29,.025,glass)
 box(col,s*.29,.94,.317,.483,.664,.056,j?teal:wood)
 }
 if(j===0)for(let k of [-1,1])ball(col,.136*k,1.31,.37,.063,.14,.069,gold)
 for(let y of [3.32,3.47])box(col,0,y,.291,1.68,.142,.46,stone,.018,.01)
 }
 for(let x of [-3,-1,1,3]){
 box(m,x,2.05,.298,.33,3.72,.36,stone,.02,.012)
 for(let y of [.42,3.73])box(m,x,y,.31,.51,.32,.55,cream,.03,.013)
 }
 for(let [j,y] of [3.93,4.92,5.25,5.52].entries())box(m,0,y,.14,6.83+j*.058,.192,.88,stone,.021,.01)
 for(let i=-9;i<=9;i++)box(m,i*.345,5.11,.45,.144,.21,.25,cream,.02,.008)
 sign(m,0,4.42,.49,5.94,.782,'BANK OF VERNAL','#23333b','#ffdf90')
 return {m,stages}
}
