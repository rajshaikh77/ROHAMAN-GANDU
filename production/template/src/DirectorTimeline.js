import {PerspectiveCamera, Vector3, Matrix4} from 'three'

export const clamp = u => Math.max(0, Math.min(1, u))
export const ease = u => clamp(u)**2 * (3-2*clamp(u))
// Supply the ORIGINAL slower interval once. Already directed intervals go straight into the rail.
export const travel = (baseline, speed=1.30) => baseline / speed
export const gesture = (baseline, speed=1.12) => baseline / speed
export function cue(clock, ref) {
  if (Number.isFinite(ref)) return ref
  if (ref==='end') return clock.duration
  const t=clock.words[ref.word]?.[ref.edge||'start'] + (ref.offset??0)
  if(!Number.isFinite(t)) throw Error('Missing word anchor '+JSON.stringify(ref))
  return t
}

// Monotone Hermite channels. Interior tangents share velocity across unequal time spans.
// A reversal eases to zero. A through key keeps moving even at a beat boundary.
export function curve(keys) {
  if(keys.length<2 || keys.some(([t,...v],i)=> ![t,...v].every(Number.isFinite)
    || v.length!==keys[0].length-1 || (i && t<=keys[i-1][0]))) throw Error('Invalid rail')
  const widths=keys.slice(1).map(([t],i)=>t-keys[i][0])
  const tangents=keys.map((row,i)=>row.slice(1).map((x,j)=>{
    if(i===0 || i===keys.length-1) return 0
    const h=widths[i-1], k=widths[i], a=(x-keys[i-1][j+1])/h, b=(keys[i+1][j+1]-x)/k
    return a*b<=0 ? 0 : 3*(h+k)/((2*k+h)/a+(2*h+k)/b)
  }))
  return t=>{
    let i=0
    while(i<keys.length-2 && t>keys[i+1][0]) i++
    const h=widths[i],u=clamp((t-keys[i][0])/h),v=1-u
    return keys[i].slice(1).map((x,j)=>x*v*v*(1+2*u)+keys[i+1][j+1]*u*u*(1+2*v)
        + h*u*v*(v*tangents[i][j]-u*tangents[i+1][j]))
  }
}

export class DirectorTimeline {
  constructor(clock,format,keys,pose) {
    this.clock=clock
    this.pose=pose
    this.fps=format.fps
    this.rail=curve(keys.map(({at,eye,aim,focus=aim,fov=42,roll=0,aperture=.35})=>
      [cue(clock,at),...eye,...aim,...focus,fov,roll,aperture]))
    const lens=()=>new PerspectiveCamera(42,format.width/format.height,.08,120)
    this.camera=lens()
    this.previous=lens()
    this.events=Object.fromEntries(Object.entries(clock.events||{}).map(([name,ref])=>[name,cue(clock,ref)]))
    this.beats=clock.beats.map(ref=>cue(clock,ref))
    if(this.beats[0]!==0 || this.beats.some((x,i)=>x>=clock.duration || (i && x<=this.beats[i-1]))) throw Error('Beat order')
  }
  sample(cam,t) {
    const a=this.rail(t), aim=new Vector3().fromArray(a,3), focus=new Vector3().fromArray(a,6)
    cam.position.fromArray(a)
    const forward=aim.clone().sub(cam.position).normalize()
    if(Math.abs(forward.y)>.99998 || !forward.lengthSq()) throw Error('Ambiguous camera direction')
    cam.quaternion.setFromRotationMatrix(new Matrix4().lookAt(cam.position,aim,cam.up))
    cam.rotateZ(a[10])
    cam.fov=a[9]
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
    cam.userData.focus=focus.sub(cam.position).dot(forward)
    cam.userData.aperture=a[11]
    if(cam.userData.focus<=cam.near) throw Error('Focus behind camera')
  }
  setTime(time) {
    if(!Number.isFinite(time)) throw Error('Invalid time')
    const t=Math.max(0,Math.min(this.clock.duration,time))
    this.sample(this.camera,t)
    this.sample(this.previous,Math.max(0,t-.32/this.fps))
    const beat=this.beats.findLastIndex(x=>x<=t)
    const index=this.clock.words.findLastIndex(w=>w.start<=t && t<w.end)
    const word=this.clock.words[index]
    const state={t,beat,camera:this.camera,prev:this.previous,events:this.events,
      index,word:word?.text||'',age:word?t-word.start:0}
    this.pose(state)
    return state
  }
}
