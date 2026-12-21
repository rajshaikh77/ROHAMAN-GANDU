import {T,smooth,clamp,PI,sin,cos} from './art'
import {curve} from './Rail'
import {Finisher} from './finish'
import {setLight,dust} from './stage'
import {opening,road} from './vernal'
import {office} from './parcels'
import {journey,bulletin,finale} from './delivery'

// A continuous rail per location. Each handoff is covered by a shared prop in both worlds.
// The framing channels are [time, aim.x/y/z, width, orbit, elevation, roll, iris, rack, lens].
function makeLocation(factory,data,start) {
 const p=new T.Scene()
 const out=[road,journey,finale].includes(factory)
 p.userData.outside=out
 setLight(p,out)
 const motes=dust(p,out)
 const {keys,act}=factory(p,data)
 const rail=curve(keys.map(([t,x,y,z,w,a=0,b=.07,r=0,m=.4,f=0,l=42])=>[t,x,y,z,w,a,b,r,m,f,l]))
 const lens=()=>new T.PerspectiveCamera(42,9/16,.08,120)
 const cam=lens(),prev=lens()
 function photograph(t,c){
  const [x,y,z,w,a,b,r,m,f,l]=rail(t)
  const d=w/(2*c.aspect*Math.tan(l*PI/360))
  c.position.set(x+d*sin(a)*cos(b),y+d*sin(b),z+d*cos(a)*cos(b))
  c.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(c.position,new T.Vector3(x,y,z),c.up))
  c.rotateZ(r);c.fov=l;c.updateProjectionMatrix();c.updateMatrixWorld()
  c.userData.focus=d+f;c.userData.aperture=m
  if(d+f<.08)throw Error('Near clip')
 }
 return {p,cam,prev,keys,frame(t){
    photograph(t,cam);photograph(Math.max(start,t-.32/30),prev)
    motes(t-start);act(t,cam)
 }}
}
export class DirectorTimeline{
 constructor(data,canvas){
  this.data=data;this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
  this.lens=Finisher(canvas);this.gpu=this.lens.gpu
  this.places=[opening,road,office,journey,bulletin,finale]
  this.starts=[1,2,7,15,17,19].map(k=>data.beats[k-1].start)
  this.sets=new Map()
  this.samples=new Map()
 }
 // Compare raw RGBA before JPEG encoding, and all active world-space transforms.
 audit(t,reverse){
   const state=this.setTime(t)
   const loc=this.place(state.location)
   const mats=[]
   loc.p.traverseVisible(o=>mats.push(o.id,...o.matrixWorld.elements,o.count??0,o.material?.map?.id??0))
   const pose=JSON.stringify([state,mats])
   const pixels=this.ctx.getImageData(0,0,1080,1920).data
   if(!reverse){this.samples.set(t,{pose,pixels});return}
   const ref=this.samples.get(t)
   let changes=0,max=0
   for(let i=0;i<pixels.length;i++){
     const delta=Math.abs(ref.pixels[i]-pixels[i])
     changes+=Number(delta>0);max=Math.max(max,delta)
   }
   this.samples.delete(t)
   return {t,samePose:ref.pose===pose,channelsChanged:changes,maxDelta:max}

 }
 place(i){
   if(!this.sets.has(i))this.sets.set(i,makeLocation(this.places[i],this.data,this.starts[i]))
   return this.sets.get(i)
 }
 caption(t){
  const {width,height}=this.canvas
  let words=this.data.captions,idx=words.findLastIndex(w=>w.start<=t+1/60)
  if(idx<0)return null
  let w=words[idx],life=(words[idx+1]?.start||w.end+.27)-w.start
  if(t>w.end+.207)return null
  let age=Math.max(0,t+1/60-w.start),s=life<.105?1:age<.046?.85+age/.046*.2:1+.05*(1-smooth(age,.046,.1))
  let c=this.ctx;c.save();c.translate(width*.5,height*.705);c.scale(s,s)
  c.font='900 74px "Arial Black",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle'
  c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#0c080b';c.fillStyle='#fff'
  c.shadowColor='#120e15';c.shadowOffsetX=4;c.shadowOffsetY=5
  c.strokeText(w.text,0,0,718);c.shadowColor='transparent';c.fillText(w.text,0,0,718)
  let size=Math.min(c.measureText(w.text).width,718)*s;c.restore()
  return {idx,text:w.text,width:size}
 }

 setTime(t) {
  t=Math.max(0,Math.min(t,this.data.duration))
  const beat=this.data.beats.findLast(b=>b.start<=t+1e-9)
  const index=this.starts.findLastIndex(s=>s<=t+1e-9)
  const loc=this.place(index)
  loc.frame(t)
  this.lens.show(loc.p,loc.cam,null,0,loc.prev)
  const word=this.caption(t),gl=this.lens.renderer.getContext()
  if(gl.getError() || gl.isContextLost())throw Error('WebGL failed')
  return {beat:beat.id,word,location:index,eye:loc.cam.position.toArray(),quaternion:loc.cam.quaternion.toArray(),focus:loc.cam.userData.focus}
 }
}
