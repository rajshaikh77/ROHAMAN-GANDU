import {T,clamp,smooth} from './art'
import {createShot} from './shots'
const width=1080,height=1920
// HDR scene, depth-aware lens blur, highlight bloom, then a single ACES transform.
function photography(){
 const web=new T.WebGLRenderer({alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true})
 web.setSize(width,height,false)
 web.toneMapping=T.ACESFilmicToneMapping;web.toneMappingExposure=1.04
 web.shadowMap.enabled=true;web.shadowMap.type=T.PCFShadowMap
 const rt=new T.WebGLRenderTarget(width,height,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(width,height)})
 const uniforms={im:{value:rt.texture},depth:{value:rt.depthTexture},focus:{value:4},strength:{value:.4}}
 const mat=new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,
 vertexShader:`varying vec2 coord;
 void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 coord;
 uniform sampler2D im,depth;uniform float focus,strength;
 float z(vec2 v){return 6.6/(110.-texture2D(depth,v).x*109.94);}
 float luma(vec3 q){return dot(q,vec3(.2126,.7152,.0722));}
 void main(){
 vec2 px=vec2(1./1080.,1./1920.);
 vec3 orig=texture2D(im,coord).rgb;
 float d=z(coord);float coc=clamp((abs(1.-focus/d)-.106)*strength*38.,0.,12.);
 vec3 c=orig;float wt=1.;
 vec2 r=vec2(1.,0.);mat2 rot=mat2(-.73737,.67549,-.67549,-.73737);
 if(coc>.35){
  for(int i=1;i<=24;i++){
   r=rot*r;vec2 q=coord+px*r*coc*sqrt(float(i)/24.);
   float w=smoothstep(-.12,.08,z(q)/d-1.);
   c+=texture2D(im,q).rgb*w;wt+=w;
  }
 }
 c/=wt;
 vec3 glow=vec3(0.);
 for(int i=0;i<18;i++){
  r=rot*r;
  vec3 lit=texture2D(im,coord+r*px*(1.+float(i)*1.43)).rgb;
  glow+=lit*smoothstep(1.04,2.8,luma(lit));
 }
 c+=.35*glow/18.;
 vec2 dist=coord-.50;
 c*=1.028-.45*dot(dist,dist);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 gl_FragColor.rgb=mix(vec3(luma(gl_FragColor.rgb)),gl_FragColor.rgb,1.09);
 gl_FragColor.rgb+=(grain-.5)*.017;
 }`})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),mat))
 function draw(shot,time){
  const info=shot.frame(time);uniforms.focus.value=info.focus;uniforms.strength.value=info.strength
  web.setRenderTarget(rt);web.render(shot.p,shot.cam);web.setRenderTarget(null);web.render(scene,camera)
  return web.domElement
 }
 return {draw,web}
}
export class DirectorTimeline{
 constructor(data,canvas){
  this.data=data;this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});this.shots=new Map()
  this.lens=photography()
  const gl=this.lens.web.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
  this.gpu=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)
 }
 renderShot(b,t,alpha){
  if(!this.shots.has(b.id))this.shots.set(b.id,createShot(b.id,this.data))
  let el=this.lens.draw(this.shots.get(b.id),Math.min(b.end-b.start,Math.max(0,t-b.start)))
  this.ctx.globalAlpha=alpha;this.ctx.drawImage(el,0,0);this.ctx.globalAlpha=1
 }
 caption(t){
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
 setTime(t){
  const beats=this.data.beats;t=Math.max(0,Math.min(this.data.duration,t))
  let b=beats.findLast(k=>k.start<=t+1e-9),dt=t-b.start
  let a=b.id>1&&![5,10,13,20].includes(b.id)?smooth(dt,0,.1667):1
  if(a<1)this.renderShot(beats[b.id-2],b.start,1)
  this.renderShot(b,t,a)
  let word=this.caption(t),gl=this.lens.web.getContext(),err=gl.getError()
  if(err||gl.isContextLost())throw Error('WebGL error '+err)
  return {beat:b.id,word}
 }
}
