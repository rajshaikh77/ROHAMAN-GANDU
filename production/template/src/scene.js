// Synthetic drop test. Replace this file and timings.json together for each film.
import {T,box,ball,set,glow,V,sparkle} from './art.js'
import {StickmanRig} from './StickmanRig.js'
import {cue,travel,gesture,ease,clamp} from './DirectorTimeline.js'

export function build(clock,format) {
  const scene=set(), dust=sparkle(scene), actor=new StickmanRig(scene).place(.93,0,-.16)
  box(scene,0,-.16,0,24,.32,18,0x8e4850)
  box(scene,0,3,-3,24,7,.4,0x20606f)
  for(let i=-6;i<=6;i++) {
    box(scene,i*1.5,2,-2.69,.14,5,.2,0x312d53,.02,true)
    box(scene,i*1.5+.75,3.1,-2.78,.95,1.9,.09,glow(0xffb156,1.75),.04)
  }
  box(scene,-1,.97,.4,3,.18,1.25,0x873540,.055,true)
  box(scene,-1,.85,.4,2.85,.08,1.19,0xe49c34,.02,true)
  for(const x of [-2.18,.18]) box(scene,x,.42,.4,.23,.84,.8,0x592743,.04,true)
  const orb=ball(scene,0,0,0,.22,.22,.22,0xff4c21,40)
  const band=new T.Mesh(new T.TorusGeometry(.987,.052,10,48),new T.MeshStandardMaterial({color:0xffdb59}))
  orb.add(band)
  band.rotation.x=Math.PI/2
  const hit=cue(clock,clock.events.hit),again=cue(clock,clock.events.second),grab=cue(clock,clock.events.catch)
  const wide=format.width>=format.height
  const keys=[
    [0,[-1.73,3.98,2.12],[-1.46,3.56,.69],.066],
    [hit-travel(.54),[-1.38,3.52,2.5],[-1.29,2.98,.69],0],
    [hit,[-1.05,1.72,2.58],[-1.04,1.26,.69],-.035],
    [hit+.39,[-.76,1.76,4.34],[-.79,2.07,.6],0],
    [again,[.15,2.13,5.6],[-.44,1.46,.45],.025],
    [2.53,[.82,2.46,wide?4.8:6.45],[.32,1.66,.31],0],
    [3.16,[1.18,2.38,wide?3.35:4.05],[.86,2.23,-.16],-.04],
    [grab-travel(.78),[1.25,2.38,3.68],[.91,2.22,-.16],-.02],
    [grab,[.44,1.77,2.65],[.08,1.21,.67],0],
    ['end',[-.57,1.98,wide?4.46:5.5],[.56,1.75,.23],0]
  ].map(([at,eye,aim,roll])=>({at,eye,aim,roll,aperture:.44}))
  function pose({t,camera}) {
    dust(t)
    let height=0,impact=0
    const contacts=[hit,again,again+.48,again+.74,again+.86]
    if(t<hit) height=2.4*(1-(t/hit)**2)
    for(const [i,start] of contacts.entries()) {
      const dt=t-start, span=contacts[i+1]-start
      if(dt>=0 && dt<span) height=4.9*dt*(span-dt)
      if(dt>=0) impact+=Math.exp(-dt*26)*.14/(i+1)
    }
    const approach=ease((t-grab+gesture(.47))/gesture(.47))
    const lift=ease((t-grab)/gesture(.78)),lit=t-grab
    const x=-1.46+.53*Math.min(again,t)+.68*(1-(1-clamp((t-again)/2.42))**2)+.15*lift
    orb.position.set(x,1.28+height-.22*impact+.56*lift,.69-.31*lift)
    orb.scale.set(.22*(1+impact*.5),.22*(1-impact),.22)
    orb.rotation.z=-(x+1.46)/.22
    const hand=V(.56,1.05,-.12).lerp(orb.position.clone().add(V(.197,-.073,0)),approach)
    actor.draw(camera,t,{left:hand,look:-.062,gazeY:Math.max(-.048,Math.min(.06,(orb.position.y-2)*.05)),
      mood:t<again?'hmm':t<grab?'shock':'grin',lean:-.09*approach+.08*lift,
      dip:-.18*(approach-lift),tilt:.085*Math.sin(t*4),accent:lit>=0?Math.exp(-lit*4):0})
  }
  return {scene,keys,pose}
}
