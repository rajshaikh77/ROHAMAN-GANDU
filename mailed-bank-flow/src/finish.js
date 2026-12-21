import {T} from './art.js'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'
// Resolve four coverage samples into HDR. Use depth for ink and bokeh, then
// soften only the brightest linear highlights. One display transform at the end.
const fragmentShader=`
uniform mat4 toPrevious;
uniform sampler2D img, depths;
uniform vec2 stepUV;
uniform float focus, aperture, clipNear, clipFar;
varying vec2 uv0;
float zAt(vec2 v){
  float d=texture2D(depths,v).x;
  return clipNear*clipFar/(clipFar-d*(clipFar-clipNear));
}
float noise(vec2 v){return fract(52.982*fract(dot(v,vec2(.06711,.005837))));}
vec3 bloom(vec2 v){
 vec3 lit=textureLod(img,v,3.0).rgb;
 return max(vec3(0.),lit-vec3(1.04));
}
void main(){
 vec2 uv=uv0;
 float z=zAt(uv);
 vec3 col=texture2D(img,uv).rgb;
 vec2 dx=vec2(stepUV.x*1.65,0.);
 vec2 dy=vec2(0.,stepUV.y*1.65);
 float behind=max(max(zAt(uv+dx),zAt(uv-dx)),max(zAt(uv+dy),zAt(uv-dy)));
 float nearZ=min(min(zAt(uv+dx),zAt(uv-dx)),min(zAt(uv+dy),zAt(uv-dy)));
 float edge=smoothstep(.011,.051,(behind-nearZ)/z);
 float diff=max(0.,abs(1.-focus/z)-.078);
 float rad=min(12.5,diff*aperture*20.);
 if(rad>.74){
   vec3 color=col;
   float tot=1.;
   for(int i=0;i<16;i++){
     float a=float(i)*2.39996;
     vec2 d=vec2(cos(a),sin(a))*stepUV*rad*sqrt((float(i)+.5)/16.);
     float weight=1.-.9*smoothstep(.023,.15,1.-zAt(uv+d)/z);
     color+=weight*textureLod(img,uv+d,max(0.,log2(rad)-1.63)).rgb;
     tot+=weight;
   }
   col=mix(col,color/tot,smoothstep(.74,1.65,rad));
 }
 col=mix(col,vec3(.028,.012,.031),edge*.27*(1.-smoothstep(.75,5.5,rad)));
 vec3 shine=bloom(uv);
 for(int j=0;j<8;j++){
   float a=float(j)*.785398;
   vec2 v=vec2(cos(a),sin(a))*stepUV;
   shine+=bloom(uv+v*9.)*.77+bloom(uv+v*19.)*.43;
 }
 col+=shine*.034;
 // Reproject current depth into the last shutter interval, with a short,
 // symmetric filter on fast sweeps. Captions are composited afterwards.
 vec4 prev=toPrevious*vec4(uv*2.-1.,texture2D(depths,uv).x*2.-1.,1.);
 vec2 vel=.5*(prev.xy/prev.w+1.)-uv;
 float travel=length(vel/stepUV);
 if(travel>1.25){
    vel*=min(1.,38./travel);
    vec3 sum=vec3(0.);
    for(int k=0;k<9;k++)sum+=textureLod(img,uv+vel*(float(k)-4.)/8.,0.).rgb;
    col=mix(col,sum/9.,.67*smoothstep(1.25,7.,travel));
 }
 vec2 q=(uv-.5)*vec2(1.,1.14);
 col*=vec3(1.015,.997,1.02)*(1.-.39*dot(q,q));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb=(gl_FragColor.rgb-.48)*1.047+.476+vec3(.014,.004,.012)+(noise(gl_FragCoord.xy)-.5)*.022;
}`
export function Finisher(canvasOut){
 const {width:w,height:h}=canvasOut
 const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance',alpha:false,preserveDrawingBuffer:true})
 renderer.setSize(w,h,false)
 renderer.localClippingEnabled=true
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.02
 const depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType)
 const target=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthTexture,samples:4,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const uniforms={toPrevious:{value:new T.Matrix4()},img:{value:target.texture},depths:{value:target.depthTexture},stepUV:{value:new T.Vector2(1/w,1/h)},clipNear:{value:.08},clipFar:{value:120},focus:{value:5},aperture:{value:0}}
 const quad=new FullScreenQuad(new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,vertexShader:`
 varying vec2 uv0;
 void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader}))
 const ctx=canvasOut.getContext('2d',{alpha:false,willReadFrequently:true})
 function show(scene,camera,word,age,prev){
   uniforms.toPrevious.value.multiplyMatrices(prev.projectionMatrix,prev.matrixWorldInverse).multiply(camera.matrixWorld).multiply(camera.projectionMatrixInverse)
   scene.fog.near=camera.userData.focus+(scene.userData.outside?5:1.8);scene.fog.far=scene.fog.near+(scene.userData.outside?42:20)
   renderer.setRenderTarget(target)
   renderer.render(scene,camera)
   renderer.setRenderTarget(null)
   uniforms.focus.value=camera.userData.focus;uniforms.aperture.value=camera.userData.aperture
   quad.render(renderer)
   ctx.drawImage(renderer.domElement,0,0)
   if(word){
      const size=Math.round(h*.0405), maxWidth=w*.68
      const u=Math.max(0,Math.min(1,age/.095))
      const pop=u<.48?.82+.23*u/.48:1+.05*(1-u)/.52
      ctx.save();ctx.translate(w*.5,h*.705);ctx.scale(pop,pop)
      ctx.font='900 '+size+'px "Arial Black",Arial,sans-serif'
      ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='alphabetic'
      ctx.strokeStyle='#000';ctx.fillStyle='#fff';ctx.lineWidth=size*.164
      ctx.shadowColor='#090916cf';ctx.shadowOffsetX=size*.05;ctx.shadowOffsetY=size*.057;ctx.shadowBlur=3
      ctx.strokeText(word,0,size*.34,maxWidth);ctx.shadowColor='transparent'
      ctx.fillText(word,0,size*.34,maxWidth);ctx.restore()
   }
 }
 const gl=renderer.getContext(),debug=gl.getExtension('WEBGL_debug_renderer_info')
 gl.disable(gl.DITHER)
 return {show,renderer,gpu:debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):'WebGL2'}
}


