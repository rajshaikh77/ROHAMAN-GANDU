import {build} from './scene.js'
import {DirectorTimeline} from './DirectorTimeline.js'
import {Finisher} from './finish.js'
import format from '../format.json'

async function init() {
  const clock=await (await fetch('./timings.json')).json()
  const canvas=document.querySelector('canvas'), slider=document.querySelector('#time')
  const label=document.querySelector('output')
  canvas.width=format.width;canvas.height=format.height
  const {show,renderer,gpu}=Finisher(canvas)
  const {scene,keys,pose}=build(clock,format)
  const film=new DirectorTimeline(clock,format,keys,pose)
  const audio=clock.fixture?null:new Audio('./mix.wav')
  let playing=false,start=0,now=0,request
  function draw(t) {
    const s=film.setTime(t)
    const caption=clock.words[s.index]
    const snap=caption && (caption.end-caption.start<.1 || caption.snap)
    show(scene,s.camera,s.word,snap?1:s.age,s.prev)
    now=s.t
    slider.value=now
    label.value=(clock.fixture?'Test · ':'')+now.toFixed(3)+' s'
    const gl=renderer.getContext()
    if(gl.isContextLost() || gl.getError()!==gl.NO_ERROR) throw Error('WebGL frame failure')
    return {index:s.index,beat:s.beat,eye:s.camera.position.toArray(),q:s.camera.quaternion.toArray(),focus:s.camera.userData.focus}
  }
  function stop() { playing=false;audio?.pause();cancelAnimationFrame(request) }
  function tick() {
    draw(audio?audio.currentTime:(performance.now()-start)/1000)
    if(now>=clock.duration || audio?.ended) stop()
    else request=requestAnimationFrame(tick)
  }
  slider.max=clock.duration
  slider.oninput=()=>{stop();draw(+slider.value)}
  document.querySelector('#play').onclick=async()=>{
    if(playing) return stop()
    if(now>=clock.duration-.001) now=0
    if(audio){audio.currentTime=now;await audio.play()}
    start=performance.now()-now*1000
    playing=true;tick()
  }
  await document.fonts.ready
  draw(0)
  window.studio={draw,format,gpu,clock,beats:film.beats,events:film.events,keys:film.rail}
}
init().catch(e=>{console.error(e);window.failure=String(e)})
