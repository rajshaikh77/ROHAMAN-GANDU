import {T,canvas,tex,at,group,patch,V,PI,TAU} from './art.js'
const ink='#291d30',plum='#442838', gold='#ffcc59'
export class StickmanRig{
 constructor(p,visitor=true){
   this.visitor=visitor
   this.root=group(p)
   const a=canvas(1152,1440)
   this.ctx=a.getContext('2d',{willReadFrequently:true})
   this.map=tex(a);this.map.generateMipmaps=false;this.map.minFilter=T.LinearFilter;this.map.anisotropy=1
   const m=new T.MeshStandardMaterial({map:this.map,roughness:.94,alphaTest:.5,side:T.DoubleSide})
   const g=new T.PlaneGeometry(3.2,4).translate(0,1.88,0)
   this.actor=at(this.root,new T.Mesh(g,m));this.actor.castShadow=this.actor.receiveShadow=true
   this.shadow=patch(this.root,0,.008,0,1.15,.67)
 }
 place(x,y,z,s=1){this.root.position.set(x,y,z);this.root.scale.setScalar(s);return this}
 pin(cam,target){
   // Intersect the sightline to the grip with the actor's drawing plane.
   this.actor.updateWorldMatrix(true,false)
   const v=this.actor.worldToLocal(target.clone()),eye=this.actor.worldToLocal(cam.position.clone())
   const end=eye.lerp(v,eye.z/(eye.z-v.z))
   return [end.x,end.y]
 }
 draw(cam,t,o={}){
  const c=this.ctx, post=this.visitor
  this.actor.rotation.y=Math.atan2(cam.position.x-this.root.position.x,cam.position.z-this.root.position.z)
  this.actor.updateMatrixWorld()
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1152,1440)
  c.setTransform(360,0,0,-360,576,1396.8);c.lineJoin='round';c.lineCap='round'
  const path=(d,fill,stroke=ink,w=.036)=>{
    let p=new Path2D(d)
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
  }
  const oval=(x,y,rx,ry,color,edge=null,w=.035,rot=0)=>{
    c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU)
    if(color){c.fillStyle=color;c.fill()}
    if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
  }
  function grad(x,y,X,Y,...colors){
    let m=c.createLinearGradient(x,y,X,Y)
    colors.forEach((v,i)=>m.addColorStop(i/(colors.length-1),v));return m
  }
  const pen=(d,w,col=ink)=>path(d,null,col,w)
  const breath=Math.sin(t*3.7)*.013, lean=o.lean||0, dip=(o.dip||0)+breath, walk=o.walk||0
  const L=o.left?.isVector3?this.pin(cam,o.left):o.left,R=o.right?.isVector3?this.pin(cam,o.right):o.right
  const mood=o.mood||'hmm',look=o.look??(post?.054:-.05)
  for(const sign of [-1,1]){
   const lx=sign*.159,fx=sign*(.232+walk*.205),fy=.046+Math.max(0,-walk*sign)*.108
   pen('M'+lx+' '+(1.02+dip)+' Q'+(fx+sign*.042+walk*.21)+' .53 '+fx+' '+fy+' l'+(sign*.132)+' 0',.076)
  }
  c.save();c.translate(0,.91+dip);c.rotate(-lean);c.translate(0,-.91)
  const coat=post?['#58ede0','#108f95','#164769']:['#ffb061','#d54c29','#772736']
  path('M-.41 .82 Q-.26 1.35 -.314 1.62 Q-.29 1.97 0 1.96 Q.32 1.96 .32 1.55 L.418 .83 Q.04 .75 -.41 .82Z',grad(-.34,1.5,.36,1.28,...coat),ink,.045)
  pen('M-.39 .91 Q0 .85 .395 .91',.043,gold)
  path('M-.29 1.77 Q-.22 1.44 .34 1.22 L.324 1.47 Q.08 1.51 -.1 1.9Z','#fff0c8',ink,.02)
  pen('M-.33 1.16 Q0 1.11 .34 1.17',.09,'#6f3530')
  oval(-.199,1.7,.083,.084,gold,ink,.019)
  oval(-.199,1.71,.04,.042,'#ff6746')
  oval(0,1.14,.061,.064,gold,ink,.015)
  c.restore()
  for(const sign of [-1,1]){
    const grip=(sign===-1?L:R)||[sign*(.445+.02*Math.sin(t*4)),1.035+dip]
    const sx=.28*sign+lean*.77,sy=1.64+dip-.27*lean*sign
    const [x,y]=grip,ex=(x+sx)*.5+sign*(o.bow??.21),ey=(y+sy)*.5-(sign===1&&o.elbow!=null?o.elbow:(y>1.3?.21:.014))
    pen('M'+sx+' '+sy+' Q'+ex+' '+ey+' '+x+' '+y,.078)
    oval(sx,sy,.047,.047,ink)
    oval(x,y,.078,.078,ink)
    if(o.point===sign)pen('M'+x+' '+y+' l'+sign*.034+' .162',.049)
  }
  c.save()
  c.translate(Math.sin(lean)*1.47,2.385+dip-lean*lean*.65)
  c.rotate((o.tilt||0)-lean+.019*Math.sin(t*2.4))
  const face='M-.566 -.05 C-.607 .33 -.308 .548 -.017 .54 C.308 .572 .606 .338 .573 -.036 Q.554 -.534 .015 -.553 Q-.514 -.553 -.566 -.05Z'
  path(face,grad(-.2,.4,.2,-.48,'#fff6da','#fff1e1','#e19b80'),ink,.06)
  path('M-.526 -.12 Q-.358 -.577 .099 -.49 Q.498 -.445 .556 -.097 Q.532 -.52 .01 -.54 Q-.465 -.55 -.526 -.12','#ae596e99',null)
  path('M-.533 -.05 Q-.4 -.359 -.066 -.38 Q.398 -.412 .544 -.078 Q.482 -.48 .02 -.491 Q-.456 -.495 -.533 -.05','#ffd9bf',null)
  path('M-.523 -.015 C-.66 .301 -.467 .50 -.094 .551 Q.486 .632 .56 -.004 L.49 .105 L.44 .246 Q.034 .119 -.298 .289 Q-.309 .083 -.472 .108Z',grad(-.46,.34,.45,.1,'#955233','#562f2d','#321e33'),ink,.028)
  c.save();c.translate(0,o.hat||0);c.rotate(post?-.042:.068)
  for(let k=-3;k<=3;k++){
   let y=.33+.145*Math.cos(k*.46)
   oval(k*.143,y,.14,.14,post?'#4e2832':'#ece3d8',ink,.024)
   oval(k*.143-.042,y+.056,.047,.017,post?'#965444':'#fffaf1')
  }
  pen('M-.56 .291 Q-.05 .44 .56 .291',.106,ink)
  pen('M-.56 .291 Q-.05 .44 .56 .291',.071,post?gold:'#64caca')
  for(let j=0;j<4;j++)oval(-.34-j*.075,.38+j*.079,.048,.111,j%2?'#f0a329':gold,ink,.015,.65)
  oval(-.366,.363,.08,.081,'#e74830',ink,.021)
  c.restore()
  c.translate(look,(o.gazeY||0))
  const shock=['shock','panic'].includes(mood), tired=mood==='tired', grin=mood==='grin', stern=mood==='stern'
  let blink=(t+.135*(post?1:0))%3.21<.085 && t>.18 && !shock
  for(let sign of [-1,1]){
    const x=sign*.178,y=.005
    oval(x*1.63,-.139,.074,.024,'#f8957a88')
    if(blink||mood==='happy') pen('M'+(x-.067)+' -.007 q.068 '+(blink?'0':'.108')+' .134 0',.032)
    else if(shock){
       oval(x,y,.123,.137,'#fffbec',ink,.036);oval(x+look*.53,y,.044,.06,ink)
    }else if(tired||grin||stern){
       oval(x,y-.035,.047,.052,ink)
       pen('M'+(x-.084)+' .008 l.166 '+(stern?sign*.055:sign*-.01),.038)
       if(tired)pen('M'+(x-.067)+' -.104 q.064 -.047 .13 0',.016,'#9a5456')
    }else{
      oval(x+look*.3,y,.052,.073,ink);oval(x+look*.3-.013,y+.035,.011,.012,'#fff7dc')
    }
    let angle=stern?.077:shock?-.043:sign<0&&mood==='hmm'?.08:grin?.042:-.01
    pen('M'+(x-sign*.079)+' '+(shock?.157:tired?.05:.102)+' q'+(sign*.073)+' '+(angle+.026)+' '+sign*.151+' '+angle,.031)
  }
  if(!post){
    path('M0 -.134 C-.057 -.038 -.166 -.216 -.225 -.117 Q-.228 -.274 0 -.176 Q.184 -.273 .224 -.102 Q.162 -.191 .081 -.033 0 -.134Z','#62312b',ink,.021)
    c.translate(0,-.072)
  }
  if(shock)oval(0,-.243,.072,.087,ink)
  else if(grin||mood==='happy'){
    path('M-.139 -.169 Q-.023 -.207 .144 -.146 Q.028 -.347 -.139 -.169','#fff8e2',ink,.026)
  }else if(tired||stern)pen('M-.092 -.216 Q.03 -.166 .097 -.22',.024)
  else pen('M-.066 -.194 Q.02 -.208 .09 -.164',.024)
  c.restore()
  if(o.sweat){
    const x=.594+lean*1.47,y=2.53+dip-.16*(t*1.45%1)
    path('M'+x+' '+y+' q-.17 -.215 -.02 -.222 q.137 .005 .02 .222','#75dcff',ink,.018)
  }
  if(o.accent){
    c.save();c.translate(lean*1.46,2.46+dip);c.globalAlpha=o.accent
    for(let j of [-1,1])for(let i=0;i<3;i++){
      let dy=.18+i*.19
      pen('M'+(.662*j)+' '+dy+' l'+(.154*j)+' '+(.138*i-.058),.059,plum)
      pen('M'+(.662*j)+' '+dy+' l'+(.154*j)+' '+(.138*i-.058),.029,gold)
    }c.restore()
  }
  this.map.needsUpdate=true
 }
}


