import {T,PI,sin,cos,seed,mix,smooth,clamp,put,group,box,ball,plane,cyl,rod,art,txt,line,oval,fleck,sign,repeat,wood,walnut,oak,gold,black,red,cream,paper,teal,glow,shadow} from './art'
import {StickmanRig} from './StickmanRig'
import {interior,land,house,street,bank} from './sets'
import {brick,crate,rule,scale,letter,marks,stampArt} from './props'
import {train,wagon} from './transport'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const ease=t=>1-(1-clamp(t))**3
export function jump(t){return sin(PI*clamp(t))}
export const pop=t=>clamp(t*2)+.2*sin(PI*clamp(t))
export function setLight(p,isOut){
 p.background=new T.Color('#483436')
 p.fog=isOut?new T.Fog('#ffce9a',17,53):new T.Fog('#353258',6,21)
 let key=put(p,new T.DirectionalLight('#fff2d1',isOut?2.76:2.13),-5.7,8,5.5)
 key.castShadow=true
 let w=isOut?13:8
 Object.assign(key.shadow.camera,{left:-w,right:w,top:w,bottom:-w,near:.1,far:32});key.shadow.camera.updateProjectionMatrix()
 key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.00019;key.shadow.normalBias=.009;key.shadow.radius=2.1;key.shadow.intensity=.76
 p.add(new T.HemisphereLight('#b2dcff','#e4c3ed',1.53))
 put(p,new T.DirectionalLight('#87baff',1.23),4.4,3,-3)
 if(!isOut)put(p,new T.PointLight('#ffbf6c',21,8),-3,3,-2)
}
export function dust(p,isOut){
 let r=seed(),g=group(p),a=[]
 for(let i=0;i<125;i++){let s=r()*.013+.004;a.push([r()*12-6,r()*6,r()*6-4,s,s,s])}
 let m=repeat(g,new T.OctahedronGeometry(),glow('#ffe294',1.4),a);m.castShadow=false
 return t=>{g.position.set(sin(t*.55)*.46,t*.082,0)}
}
export function wall(p,n,w,z){
 let a=[],r=seed()
 for(let j=0;j<n;j++)for(let i=-w;i<=w;i++)a.push([i*.76+(j%2)*.38,.161+j*.33,z,.742,.316,.47,.02*(r()-.5),r()>.49?'#fff2da':'#f2b794'])
 return repeat(p,new RoundedBoxGeometry(1,1,1,2,.049),red,a)
}
export function action(p,x,z,banker=true,s=1){return new StickmanRig(p,banker,x,z,s)}
