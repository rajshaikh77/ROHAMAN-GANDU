import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export {T}
export const PI=Math.PI, TAU=2*PI, V=(...a)=>new T.Vector3(...a), mix=(a,b,u)=>a+(b-a)*u
export const sat=t=>Math.max(0,Math.min(1,t)), smooth=t=>sat(t)**2*(3-2*sat(t)), ramp=(a,b,t)=>smooth((t-a)/(b-a)), pop=t=>t<=0?0:1-Math.exp(-9*t)*Math.cos(t*12)
export function rand(seed=216){return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296}
export function at(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
export const group=(p,...pos)=>at(p,new T.Group(),...pos)
export function canvas(w,h,f){
 let a=document.createElement('canvas');a.width=w;a.height=h;f?.(a.getContext('2d'),w,h);return a
}
export function tex(a){
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
export function text(c,s,x,y,size,col='#281933',font='Georgia',mw=2000){
 c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font='900 '+size+'px '+font;c.fillText(s,x,y,mw)
}
export function paint(type){
 const rng=rand(329)
 return tex(canvas(512,512,(c,w,h)=>{
   c.fillStyle='#f4eee6';c.fillRect(0,0,w,h)
   for(let i=0;i<4500;i++){
     const x=rng()*w,y=rng()*h, ww=rng()*(type==='oak'?370:65)+1,hh=rng()*(i<300?35:4)+.3
     c.fillStyle=rng()<.7?'rgba(49,23,53,'+(rng()*.055)+')':'rgba(255,252,225,.18)'
     for(let j=-1;j<1;j++)c.fillRect(x+j*w,y,ww,hh)
   }
   if(type==='oak'){
     for(let i=0;i<185;i++){
       let x=rng()*w,y=rng()*h,r=rng()*10
       c.strokeStyle='rgba(67,21,30,.12)';c.lineWidth=rng()*2+.3;c.beginPath()
       c.moveTo(x-225,y);c.bezierCurveTo(x-20,y,x,y+r,x+100,y+1);c.stroke()
     }
     for(let i=0;i<3;i++){let x=rng()*w,y=rng()*h;for(let k=0;k<4;k++){c.beginPath();c.ellipse(x,y,6+k*10,1+k*3,0,0,TAU);c.stroke()}}
   }
   for(let i=0;i<23000;i++){
     c.fillStyle=i%2?'#ffffff51':'#3f234025';c.fillRect(rng()*512,rng()*512,rng()*2+.5,rng()+.6)
   }
 }))
}
const mats=new Map(),geom=new Map(),edgemap=new Map(),coats={oak:paint('oak'),wash:paint('wash')}
export function mat(color,style='wash'){
 if(color?.isMaterial)return color
 const k=style+color
 if(!mats.has(k)){
   const m=style==='ink'?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:style==='brass'?.35:.82,metalness:style==='brass'?.32:0,map:coats[style]||null})
   mats.set(k,m)
 }
 return mats.get(k)
}
export function glow(col,n=2){return new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(n)})}
export function mesh(p,g,m,x,y,z){
 const o=at(p,new T.Mesh(g,mat(m)),x,y,z)
 o.castShadow=true;o.receiveShadow=true;return o
}
export function edges(o,strength=.5){
 let g=o.geometry
 if(!edgemap.has(g.uuid))edgemap.set(g.uuid,new T.EdgesGeometry(g,36))
 const k='outline'+strength
 if(!mats.has(k))mats.set(k,new T.LineBasicMaterial({color:0x25172b,transparent:true,opacity:strength,depthWrite:false}))
 const l=at(o,new T.LineSegments(edgemap.get(g.uuid),mats.get(k)));l.scale.setScalar(1.0025)
 return o
}
export function box(p,x,y,z,w,h,d,col,b=0,edge=false){
 const key=[w,h,d,b].join()
 if(!geom.has(key))geom.set(key,b?new RoundedBoxGeometry(w,h,d,1,Math.min(b,w*.48,d*.48,h*.48)):new T.BoxGeometry(w,h,d))
 let o=mesh(p,geom.get(key),col,x,y,z);if(edge)edges(o);return o
}
export function cyl(p,x,y,z,r,h,col,rt=r,n=28){
 const k='c'+[r,h,rt,n].join()
 if(!geom.has(k))geom.set(k,new T.CylinderGeometry(rt,r,h,n))
 return mesh(p,geom.get(k),col,x,y,z)
}
export function ball(p,x,y,z,rx,ry,rz,col,n=20){
 if(!geom.has(n))geom.set(n,new T.SphereGeometry(1,n,Math.ceil(n*.65)))
 let o=mesh(p,geom.get(n),col,x,y,z);o.scale.set(rx,ry,rz);return o
}
export function line3(p,a,b,r,color){
 let dir=V(...b).sub(V(...a)),mid=V(...a).add(V(...b)).multiplyScalar(.5)
 let o=cyl(p,...mid.toArray(),r,dir.length(),color,r,8);o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o
}
export function face(p,x,y,z,w,h,draw,res=768,basic=false){
 let a=draw.isTexture?draw:tex(canvas(res,Math.round(res*h/w),draw))
 const m=basic?new T.MeshBasicMaterial({map:a,alphaTest:.35}):new T.MeshStandardMaterial({map:a,alphaTest:.35,roughness:.88})
 const o=mesh(p,new T.PlaneGeometry(w,h),m,x,y,z);o.castShadow=false;o.receiveShadow=!basic;return o
}
export function badge(p,x,y,z,w,h,s,bg='#162d4e',fg='#ffdf8e',font='Georgia',frame=true){
 return face(p,x,y,z,w,h,(c,W,H)=>{
   if(bg){c.fillStyle=bg;c.fillRect(0,0,W,H)}
   if(frame){c.strokeStyle=fg;c.lineWidth=Math.max(3,H*.018);c.strokeRect(10,9,W-20,H-18)}
   text(c,s,W/2,H*.535,H*.62,fg,font,W*.89)
 },768,true)
}
export function batch(p,geo,m,transforms,cast=true){
 let o=at(p,new T.InstancedMesh(geo,mat(m),transforms.length))
 transforms.forEach(([x,y,z,w=1,h=1,d=1,ry=0,c],i)=>{
   let matrix=new T.Matrix4().makeRotationY(ry).scale(V(w,h,d)).setPosition(x,y,z)
   o.setMatrixAt(i,matrix);if(c)o.setColorAt(i,new T.Color(c))
 })
 o.receiveShadow=true;o.castShadow=cast;return o
}
export function patch(p,x,y,z,w,h){
 const k='shadow'
 if(!mats.has(k)){
  const a=tex(canvas(128,128,c=>{let g=c.createRadialGradient(64,64,1,64,64,64);g.addColorStop(0,'#200c2aaf');g.addColorStop(.55,'#260c3055');g.addColorStop(1,'#260c3000');c.fillStyle=g;c.fillRect(0,0,128,128)}))
  mats.set(k,new T.MeshBasicMaterial({map:a,depthWrite:false,transparent:true}))
 }
 const o=at(p,new T.Mesh(new T.PlaneGeometry(w,h),mats.get(k)),x,y,z);o.rotation.x=-PI/2;return o
}
export function set(outside=false,size=8){
 const s=new T.Scene()
 s.background=new T.Color(outside?0x86c6ec:0x3c385c)
 s.fog=outside?new T.Fog(0xfdd4b8,10,47):new T.FogExp2(0x57497a,.03)
 s.add(new T.HemisphereLight(outside?0xfff8ed:0xbad9ff,0xefabaf,outside?1.58:1.41))
 const sun=at(s,new T.DirectionalLight(outside?0xffdec1:0xffddb6,2.4),-6,10,7)
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-size,right:size,bottom:-size,top:size,near:.3,far:42})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00024;sun.shadow.normalBias=.012;sun.shadow.radius=1.65
 at(s,new T.DirectionalLight(0x73baff,1.25),4,3,-5)
 return s
}
// Aim at a world point with a requested horizontal span there. Pitch is positive looking down.
export function shot(cam,x,y,z,w,yaw=0,pitch=0,roll=0,aperture=.5,focus=0,fov=42){
 cam.fov=fov;cam.updateProjectionMatrix()
 const d=w/(2*cam.aspect*Math.tan(fov*PI/360))
 cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(d).add(V(x,y,z))
 cam.lookAt(x,y,z);cam.rotateZ(roll);cam.updateMatrixWorld()
 cam.userData={focus:d+focus,aperture}
}
export function sparkle(p,n=140){
 const geo=new T.BufferGeometry(),r=rand(676),vs=[]
 for(let i=0;i<n;i++)vs.push(r()*11-5.5,r()*6-.65,r()*6-4)
 geo.setAttribute('position',new T.Float32BufferAttribute(vs,3))
 const o=at(p,new T.Points(geo,new T.PointsMaterial({color:0xffdfad,size:.012,transparent:true,opacity:.46,depthWrite:false})))
 return t=>o.position.set(Math.sin(t*.43)*.27,(t*.058)%1.3,0)
}

