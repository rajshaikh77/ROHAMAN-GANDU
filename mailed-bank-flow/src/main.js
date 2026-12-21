import {DirectorTimeline} from './DirectorTimeline'
const canvas=document.querySelector('canvas'),audio=document.querySelector('audio')
async function init(){
 let d=await (await fetch('/timings.json')).json()
 const dir=new DirectorTimeline(d,canvas)
 dir.setTime(0)
 window.director=dir
 window.setTime=t=>dir.setTime(t)
 if(new URLSearchParams(location.search).has('render')){audio.hidden=true;return}
 canvas.onclick=()=>audio.paused?audio.play():audio.pause()
 let last=-1
 dir.lens.renderer.setAnimationLoop(()=>{
  let i=Math.floor(audio.currentTime*30)
  if(i!==last){last=i;dir.setTime(i/30)}
 })
}
init().catch(e=>{console.error(e);window.failure=String(e)})
