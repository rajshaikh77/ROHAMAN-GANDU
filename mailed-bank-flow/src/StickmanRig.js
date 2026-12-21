import {T,PI,sin,cos,put,group,plane,art,oval,line,grad,txt,ball,shadow,clamp} from './art'
const ink='#221922',cache=new Map()
function texture(key,fn){if(!cache.has(key))cache.set(key,art(512,512,fn));return cache.get(key)}
const normals=art(128,128,(c,w,h)=>{let d=c.createImageData(w,h);for(let i=0;i<w*h;i++)d.data.set([128+(i%w-64)*.85,128+(i/w-64)*-.85,242,255],4*i);c.putImageData(d,0,0)})
normals.colorSpace=T.NoColorSpace
function card(p,y,z,w,tex){
 let m=plane(p,0,y,z,w,w,new T.MeshStandardMaterial({map:tex,normalMap:normals,alphaTest:.49,side:T.DoubleSide,roughness:1}))
 m.castShadow=true;return m
}
function face(b,e,g=0){
 return texture(b+e+g,c=>{
 let d=(s,f,w=11,col=ink)=>line(c,s,f,col,w)
 oval(c,256,256,222,200,e==='rage'?'#b469e2':grad(c,['#fffcec','#fffffa','#ecced3'],245,480),ink,14)
 d('M39 238 Q46 44 261 53 Q443 44 473 212 L448 243 L431 155 Q337 217 234 156 Q187 220 97 183 L68 257 Z',b?'#56291d':'#292033',10)
 d('M81 159 Q119 100 215 93 M94 170 Q166 117 194 130',null,9,b?'#a96534':'#585577')
 if(e==='shock'||e==='grit'){
 for(let x of [171,331]){
 oval(c,x,259,59,63,'white',ink,12);oval(c,x+6+g*9,265,11,16,ink)
 d('M'+(x-49)+' 185 q40 -38 90 -23',null,11)
 }
 }else if(e==='happy'||e==='blink'){
 for(let x of [170,337])d('M'+(x-42)+' 270 q38 '+(e==='happy'?-65:8)+' 84 0',null,14)
 }else{
 for(let j of [-1,1]){
 let x=256+j*80
 c.save();c.translate(x,258);c.rotate(j*(e==='rage'?-.43:e==='sly'?-.25:e==='tired'?.18:.06))
 oval(c,g*7,5,19,24,ink);d('M-46 -12 L44 -12',null,15)
 d('M-39 -56 Q0 '+(e==='sly'&&j===1?'-100':'-68')+' 36 -51',null,10)
 if(e==='tired'){d('M-30 40 q24 13 51 -1 M-19 58 l27 -1',null,6,'#9b717a')}
 c.restore()
 }
 }
 if(e==='shock')oval(c,257,371,23,28,ink)
 else if(e==='grit'||e==='rage'){
 d('M176 350 Q250 336 326 349 L326 389 Q254 398 178 390Z','#fff',9)
 d('M180 369 L325 369 M213 346v46 M251 343v48 M288 346v45',null,5)
 }else if(e==='happy'){d('M204 341 Q256 358 309 332 Q298 397 263 398 Q220 400 204 341',ink);oval(c,262,381,22,9,'#f36262')}
 else d(e==='sly'?'M212 360 Q268 388 316 334':'M220 367 Q254 360 290 367',null,12)
 if(b&&e!=='grit'&&e!=='rage'&&e!=='shock'){
 d('M255 330 C200 315 207 359 138 313 C165 363 224 360 255 339 C291 361 353 357 371 311 C313 355 312 313 255 330','#53271d',7)
 }
 if(e==='tired'||e==='grit'){
 d('M432 242 C385 311 402 339 432 339 C476 336 456 290 432 242','#42deff',8)
 oval(c,424,309,6,13,'white')
 }
 })
}
function uniform(b){
 return texture('suit'+b,c=>{
 let d=(s,f,w=11,col=ink)=>line(c,s,f,col,w)
 d('M107 427 L115 195 Q120 64 217 52 L293 52 Q389 66 397 194 L409 427 Q256 470 107 427Z',grad(c,b?['#ffa61b','#ffcf47','#a54b16']:['#397ece','#2f6fc4','#162e66'],460,300),17)
 d('M159 69 L256 249 L345 69','#fff8e8',10)
 if(b){
 d('M252 127 Q151 41 177 173 L253 148 Q353 210 333 92 Q311 80 252 127','#c52739')
 oval(c,256,135,26,23,'#ea3137',ink,7)
 d('M138 292 Q230 412 256 283',null,10,'#fff39c')
 d('M119 299L185 306L181 331L116 321Z','#cd6418',7)
 }else{
 d('M224 89 L277 89 L270 125 L289 196 L256 245 L226 193 L241 124Z','#142950')
 d('M298 243h78v66l-39 17-39-17Z','#1c4882',7)
 d('M111 128 L143 97 L405 374 L397 426Z','#994424',10)
 d('M158 146 L386 393',null,6,'#ed9956')
 }
 d('M256 247L256 444',null,7)
 for(let y of [259,327,396])oval(c,274,y,12,12,'#ffe483',ink,5)
 })
}
function cap(b){
 return texture('cap'+b,c=>{
 let d=(s,f,w=10,col=ink)=>line(c,s,f,col,w)
 if(b){
 d('M89 289 C64 74 145 45 260 45 C395 45 441 98 425 288Z',grad(c,['#63556b','#342d41','#201b29'],350,170),13)
 d('M87 234 Q255 265 426 230 L426 293 L86 296Z','#9c2433')
 d('M25 248 Q211 312 483 247 Q488 353 255 346 Q48 352 25 248Z','#342837',13)
 d('M115 200 Q124 93 217 88 M135 187 Q148 126 177 124',null,10,'#968297')
 d('M79 291 Q191 333 346 320',null,7,'#77667a')
 }else{
 d('M88 275 Q-45 123 145 88 Q346 43 456 127 Q489 160 430 273Z',grad(c,['#5199ed','#153e87','#0d2049'],368,170),14)
 d('M84 225 Q260 186 432 222 L430 298 L90 298Z','#112448')
 d('M87 266 Q254 232 434 269',null,14,'#ffba35')
 d('M84 300 Q256 253 438 298 Q369 394 84 300Z','#211d2d',12)
 d('M195 185 L256 165 L317 185 L310 240 Q248 303 202 238Z','#ffbc37')
 d('M219 197 L291 197 L291 233 L219 233 Z M219 197 L253 223 L291 197','#fffbe7',5)
 d('M75 175 Q93 131 182 124',null,11,'#74c7f8')
 }
 })
}
const limbMat=new T.MeshBasicMaterial({color:'#211821'})
function stroke(p,r,count){
 let g=group(p),v=new T.Vector3(0,1,0)
 const links=Array.from({length:count},()=>{let m=put(g,new T.Mesh(new T.CylinderGeometry(r,r,1,10),limbMat));m.castShadow=true;return m})
 let tip=ball(p,0,0,0,r*1.67,r*1.67,r*1.67,limbMat)
 return (a,b,c)=>{
  let curve=new T.QuadraticBezierCurve3(...[a,b,c].map(x=>new T.Vector3(...x)))
  for(let j=0;j<count;j++){let s=curve.getPoint(j/count),e=curve.getPoint((j+1)/count),m=links[j],delta=e.clone().sub(s)
   m.position.copy(s.lerp(e,.5));m.scale.y=delta.length()+.013;m.quaternion.setFromUnitVectors(v,delta.normalize())}
  tip.position.set(...c)
 }
}
export class StickmanRig{
 constructor(p,b,x=0,z=0,s=1){
  this.root=group(p,x,0,z);this.root.scale.setScalar(s);this.b=b
  this.pivot=group(this.root,0,1.01,0)
  this.body=card(this.pivot,.46,0,1.24,uniform(b))
  this.head=group(this.pivot,0,1.46,.045)
  this.face=card(this.head,0,0,1.32,face(b,'dead'))
  this.hat=card(this.head,.60,.028,1.34,cap(b))
  this.legs=[];this.arms=[];this.feet=[]
  for(let k of [-1,1]){
   this.legs.push(stroke(this.root,.036,7));this.arms.push(stroke(this.root,.036,9))
   this.feet.push(ball(this.root,0,0,0,.127,.054,.052,limbMat))
  }
  shadow(this.root,0,.009,0,1.35,.66)
 }
 pose(t,e='dead',opts={}){
  let {lean=0,tilt=0,bob=0,walk=0,hop=0,pop=0,arms=[],look=0}=opts
  const sway=.024*sin(t*4.8),stretch=.009*cos(t*4.8)+bob
  let h=1.01+hop+(walk?.09*Math.abs(sin(t*8)):0)
  this.pivot.position.y=h;this.pivot.rotation.z=lean+sway
  this.pivot.scale.set(1-stretch*.45,1+stretch,1)
  this.head.rotation.z=tilt+.033*cos(5*t);this.head.position.x=look
  this.hat.position.y=.6+pop;this.hat.rotation.z=(this.b?-.092:.05)+pop*.45
  this.face.material.map=face(this.b,(t+Number(this.b)*.8)%3.03<.084?'blink':e,Math.round((opts.gaze||0)*2))
  for(let j=0;j<2;j++){
   let k=j*2-1,f=sin(8*t)*walk*k
   let x=k*.18+f*.42,fy=.068+Math.max(0,-k*walk*cos(8*t))*.23+Math.max(hop,0)
   this.legs[j]([k*.17,h+.1,-.032],[k*.245+f*.27+.3*Math.abs(f),h*.46+fy,-.04],[x,fy,-.045])
   this.feet[j].position.set(x+k*.083,fy,-.04)
   let a=this.pivot.rotation.z
   let sx=k*.31*cos(a)-.72*sin(a),sy=h+.72*cos(a)+k*.31*sin(a)
   let [hx,hy,hz=.12,bend=k*.35]=arms[j]||[sx+k*.12-f*.42,sy-.72+sway,.1,k*.14]
   this.arms[j]([sx,sy,.01],[(sx+hx)*.5+bend,(sy+hy)*.5-.16,hz*.72],[hx,hy,hz])
  }
 }
}
