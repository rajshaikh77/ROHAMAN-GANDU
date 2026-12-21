import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export {T}
export const PI=Math.PI, sin=Math.sin, cos=Math.cos, mix=(a,b,t)=>a+(b-a)*t, clamp=x=>Math.min(1,Math.max(0,x))
export function smooth(t,a=0,b=1){let v=clamp((t-a)/(b-a));return v*v*(3-2*v)}
export function seed(s=1916){return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
export function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
export function group(p,...xyz){return put(p,new T.Group(),...xyz)}
export function art(w,h,draw){
 let c=document.createElement('canvas');c.width=w;c.height=h
 let g=c.getContext('2d');g.lineCap='round';g.lineJoin='round';draw(g,w,h)
 let m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m
}
export function line(c,d,fill,stroke='#241921',lw=6){
 let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke(p)}
}
export function oval(c,x,y,rx,ry,fill,stroke=null,lw=5){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,PI*2);if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
}
export function txt(g,s,x,y,px,color,maxw=2000,font='Georgia'){
 g.textAlign='center';g.textBaseline='middle';g.font='900 '+px+'px '+font;g.fillStyle=color;g.fillText(s,x,y,maxw)
}
export function grad(g,cols,x=0,y=500){
 let v=g.createLinearGradient(0,0,x,y);cols.forEach((c,i)=>v.addColorStop(i/(cols.length-1),c));return v
}
export function fleck(c,w,h,n,r=seed()){
 for(let i=0;i<n;i++){c.fillStyle=r()<.53?'#35182719':'#fffbc644';let x=r()*w,y=r()*h;c.fillRect(x,y,r()*5+.6,r()*3+.5)}
}
const geo=new Map(), mats=new Map()
function cached(k,f){if(!geo.has(k))geo.set(k,f());return geo.get(k)}
export function mat(c){
 if(c.isMaterial)return c
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial(c.isTexture?{map:c,roughness:.82,alphaTest:.45,side:T.DoubleSide}:{color:c,roughness:.78}))
 return mats.get(c)
}
export function glow(c,v=2){return new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(v)})}
export function obj(p,g,c,x,y,z){
 let o=put(p,new T.Mesh(g,mat(c)),x,y,z);o.castShadow=o.receiveShadow=true;return o
}
const ink=new T.MeshBasicMaterial({color:0x38232a,side:T.BackSide})
export function edge(m,k=.012){
 let rim=new T.Mesh(m.geometry,ink)
 let g=m.geometry;if(!g.boundingBox)g.computeBoundingBox()
 let a=g.boundingBox.getSize(new T.Vector3()).multiply(m.scale)
 rim.scale.set(1+k*2/a.x,1+k*2/a.y,1+k*2/a.z);m.add(rim);return m
}
export function box(p,x,y,z,w,h,d,c,b=0,k=0){
 let g=b?cached([w,h,d,b].join(),()=>new RoundedBoxGeometry(w,h,d,2,b)):cached('b',()=>new T.BoxGeometry())
 let m=obj(p,g,c,x,y,z);if(!b)m.scale.set(w,h,d)
 return k?edge(m,k):m
}
export function plane(p,x,y,z,w,h,c){
 let m=obj(p,cached('p',()=>new T.PlaneGeometry()),c,x,y,z);m.scale.set(w,h,1);m.castShadow=false;return m
}
export function cyl(p,x,y,z,r,h,c,r2=r,n=32,k=0){
 let g=cached('cy'+[r2/r,n].join(),()=>new T.CylinderGeometry(r2/r,1,1,n))
 let m=obj(p,g,c,x,y,z);m.scale.set(r,h,r);return k?edge(m,k):m
}
export function ball(p,x,y,z,rx,ry,rz,c){
 let m=obj(p,cached('s',()=>new T.SphereGeometry(1,24,16)),c,x,y,z);m.scale.set(rx,ry,rz);return m
}
export function rod(p,start,end,r,c){
 let a=new T.Vector3(...start),b=new T.Vector3(...end),v=b.clone().sub(a)
 let m=cyl(p,...a.lerp(b,.5).toArray(),r,v.length(),c,r,12)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m
}
export function surface(base,wood=false){
 return art(512,512,(c,w,h)=>{
 let r=seed(315);c.fillStyle=base;c.fillRect(0,0,w,h)
 for(let i=0;i<(wood?390:1300);i++){
  let x=r()*550-30,y=r()*520,a=r()*2
  c.fillStyle=c.strokeStyle=r()<.48?'#40133520':'#ffdc891e';c.lineWidth=a
  if(wood){c.beginPath();c.moveTo(x-230,y);c.bezierCurveTo(x-50,y-9,x+60,y+13,x+240,y-3);c.stroke()}
  else{c.save();c.translate(x,y);c.rotate(r()*.6-.3);c.fillRect(0,0,r()*72,r()*9);c.restore()}
 }
 fleck(c,w,h,13000,r)
 if(wood)for(let i=0;i<3;i++){let x=r()*450,y=r()*480;for(let j=1;j<6;j++)oval(c,x,y,j*15,j*2,null,'#451a2526',1.9)}
 })
}
export const wood=surface('#99512f',true),oak=surface('#cd8547',true),walnut=surface('#63312a',true),gold=new T.MeshStandardMaterial({color:'#ffbc47',roughness:.32,metalness:.35}),teal=surface('#216063'),paper=surface('#e6b676'),red=surface('#c74024'),black='#291e29',cream='#ffe2a2'
export function sign(p,x,y,z,w,h,text,bg='#183840',fg='#ffe2a2',font='Georgia'){
 const tex=art(1024,Math.round(1024*h/w),(c,W,H)=>{
 c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle=fg;c.lineWidth=5;c.strokeRect(12,12,W-24,H-24);c.lineWidth=2;c.strokeRect(21,21,W-42,H-42)
 txt(c,text,W*.5,H*.52,H*.6,fg,W*.88,font);fleck(c,W,H,4700)
 })
 box(p,x,y,z-.06,w+.055,h+.055,.11,walnut,.021,.012)
 return plane(p,x,y,z,w,h,tex)
}
export function repeat(p,geo,material,poses){
 let o=new T.InstancedMesh(geo,mat(material),poses.length),m=new T.Object3D()
 poses.forEach(([x,y,z,a,b,c,rot=0,col],i)=>{m.position.set(x,y,z);m.rotation.y=rot;m.scale.set(a,b,c);m.updateMatrix();o.setMatrixAt(i,m.matrix);if(col)o.setColorAt(i,new T.Color(col))})
 p.add(o);o.receiveShadow=o.castShadow=true;return o
}
export const shadowTexture=art(128,128,(c,w,h)=>{let r=c.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#241329bb');r.addColorStop(.5,'#34183577');r.addColorStop(1,'#35172900');c.fillStyle=r;c.fillRect(0,0,w,h)})
export function shadow(p,x,y,z,w,d){
 let m=plane(p,x,y,z,w,d,new T.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false}));m.rotation.x=-PI*.5;return m
}
