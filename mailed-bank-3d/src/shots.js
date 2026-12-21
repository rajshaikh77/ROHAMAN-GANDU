import {T,PI,sin,cos,seed,mix,smooth,clamp,put,group,box,ball,plane,cyl,rod,art,txt,line,oval,fleck,sign,repeat,wood,walnut,oak,gold,black,red,cream,paper,teal,glow,shadow} from './art'
import {StickmanRig} from './StickmanRig'
import {interior,land,house,street,bank} from './sets'
import {brick,crate,rule,scale,letter,marks,stampArt} from './props'
import {train,wagon} from './transport'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const ease=t=>1-(1-clamp(t))**3
function jump(t){return sin(PI*clamp(t))}
const pop=t=>clamp(t*2)+.2*sin(PI*clamp(t))
function setLight(p,isOut){
 p.background=new T.Color('#483436')
 p.fog=isOut?new T.Fog('#ffce9a',17,53):new T.Fog('#353258',6,21)
 let key=put(p,new T.DirectionalLight('#fff2d1',isOut?2.76:2.13),-5.7,8,5.5)
 key.castShadow=true
 let w=isOut?10:5
 Object.assign(key.shadow.camera,{left:-w,right:w,top:w,bottom:-w,near:.1,far:32});key.shadow.camera.updateProjectionMatrix()
 key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.00019;key.shadow.normalBias=.009;key.shadow.radius=2.1;key.shadow.intensity=.76
 p.add(new T.HemisphereLight('#b2dcff','#e4c3ed',1.53))
 put(p,new T.DirectionalLight('#87baff',1.23),4.4,3,-3)
 if(!isOut)put(p,new T.PointLight('#ffbf6c',21,8),-3,3,-2)
}
function dust(p,isOut){
 let r=seed(),g=group(p),a=[]
 for(let i=0;i<125;i++){let s=r()*.013+.004;a.push([r()*12-6,r()*6,r()*6-4,s,s,s])}
 let m=repeat(g,new T.OctahedronGeometry(),glow('#ffe294',1.4),a);m.castShadow=false
 return t=>{g.position.set(sin(t*.55)*.46,t*.082,0)}
}
function wall(p,n,w,z){
 let a=[],r=seed()
 for(let j=0;j<n;j++)for(let i=-w;i<=w;i++)a.push([i*.76+(j%2)*.38,.161+j*.33,z,.742,.316,.47,.02*(r()-.5),r()>.49?'#fff2da':'#f2b794'])
 return repeat(p,new RoundedBoxGeometry(1,1,1,2,.049),red,a)
}
function action(p,x,z,banker=true,s=1){return new StickmanRig(p,banker,x,z,s)}
export function createShot(id,track){
 const p=new T.Scene(),cam=new T.PerspectiveCamera(40,9/16,.06,110)
 const out=[2,3,4,6,15,16,19,20].includes(id)
 setLight(p,out);let motes=dust(p,out)
 let focus,strength,step
 // Aim by the world-space width of the hero plane and a physical camera orbit.
 function view(x,y,z,width,yaw=0,pitch=.07,roll=0,dof=.37,fov=40){
   let d=width/(2*(9/16)*Math.tan(fov*PI/360))
   cam.fov=fov;cam.updateProjectionMatrix()
   cam.position.set(x+d*sin(yaw)*cos(pitch),y+d*sin(pitch),z+d*cos(yaw)*cos(pitch))
   cam.lookAt(x,y,z);cam.rotateZ(roll);focus=d;strength=dof
 }
 const b=track.beats[id-1],cue=i=>track.words[i].start-b.start
 switch(id){
 case 1:{
   interior(p)
   let a=action(p,0,-.058),m=brick(p,0,1.64,.554),post=plane(m,.383,.02,.397,.457,.51,stampArt)
   post.rotation.z=-.13
   plane(m,-.262,0,.397,.758,.414,art(656,348,(c,w,h)=>{
    c.fillStyle='#ffe2ad';c.fillRect(0,0,w,h);c.strokeStyle='#693c30';c.lineWidth=5;c.strokeRect(13,13,w-26,h-26)
    txt(c,'TO  THE',w/2,69,42,'#71312d');txt(c,'BANK',w/2,177,143,'#3f2023');txt(c,'VERNAL,  UTAH',w/2,278,48,'#782c24')
    fleck(c,w,h,5700)
   })).rotation.z=.025
   let glint=marks(m,.55,.42,.45)
   let ring=art(512,230,(c,w,h)=>{
    oval(c,117,115,101,101,null,'#431819',6);oval(c,117,115,81,81,null,'#431819',3)
    txt(c,'1916',117,117,42,'#401e1a')
    for(let i=0;i<5;i++)line(c,'M163 '+(48+i*31)+'q70 -32 162 0 t180 0',null,'#49171d',5)
   })
   let cancel=plane(m,.376,.023,.405,.787,.354,ring)
   step=(t,u,v)=>{
    let q=smooth(t,cue(7)-.19,cue(10)),h=1.56+.13*v+.037*sin(t*3)-jump((t-cue(10)+.07)*4)*.07
    m.position.y=h;m.rotation.z=.076-.12*v
    post.scale.set(.457,.51,1).multiplyScalar(pop((t-cue(9)+.17)*3.8))
    cancel.visible=t>=cue(10);glint.scale.setScalar(jump((t-cue(10)+.12)*1.66))
    a.pose(t+.32,q>.36?'sly':'dead',{tilt:-.09+.19*q,arms:[[-.78,h-.058,.999,-.69],[.78,h+.041,.999,.69]]})
    view(.053*q,2.02-.09*q,.41,2.88-.4*v-.12*q,.19-.23*v,.098+.061*v,-.052+.052*v,.68,42)
   };break
 }
 case 2:{
   street(p);let a=action(p,-.5,-.2,false),mail=letter(p,0,0,0)
   sign(p,1.03,1.49,0,1.41,.41,'VERNAL','#284f56');box(p,1.03,.72,-.086,.104,1.47,.1,wood)
   sign(p,1.03,1.128,0,1.27,.277,'UTAH • 1916','#672721')
   step=(t,u,v)=>{
    a.pose(t,'dead',{tilt:sin(t*2)*.09,arms:[null,[.69,1.77,.23]]})
    mail.position.set(.10,1.91,.27);mail.rotation.z=.22+.05*sin(3*t);mail.scale.setScalar(.61)
    view(.15,2.77-.71*v,-1.08,6.39-1.76*v,-.14+.24*v,.217-.20*v,.014,.22,43)
   };break
 }
 case 3:{
   land(p);let loco=train(p),a=action(p,1.18,.32,false,.68)
   let end=group(p,1.33,0,-.15);box(end,0,.35,0,.18,.69,1.46,red,.015,.012)
   step=(t,u,v)=>{
    loco(u,t);a.root.position.x=1.73;a.root.position.z=1.26
    a.pose(t,'shock',{lean:.12,pop:jump((u-.56)*3)*.17,arms:[[-.64,2.01,.17],null]})
    view(-.013+.751*v,1.687,.13,5.91-1.26*v,.38+.04*v,.138,.044*v,.22,45)
   };break
 }
 case 4:{
   land(p);let a=action(p,.05,.17),m=brick(p,0,1.62,.86)
   let piles=[wall(p,13,10,-1.91),wall(p,8,3,.72),wall(p,11,3,.72)]
   piles[1].position.x=-4.77;piles[2].position.x=4.51
   let plaque=group(p,0,4.68,-1.47)
   sign(plaque,0,0,0,3.64,.7,'15,000 BRICKS','#5b2922')
   step=(t,u,v)=>{
    let h=1.62+.08*sin(t*4);m.position.y=h;m.rotation.z=.06*sin(t*4)
    a.pose(t+.27,u<.34?'sly':'happy',{arms:[[-.79,h,1.287,-.68],[.79,h,1.287,.68]],hop:.16*jump((u-.35)*3)})
    let q=smooth(u,.087,.8)
    for(let k=0;k<3;k++)piles[k].count=(k===0?21:7)*Math.floor((k===0?13:k===1?8:11)*smooth(u,.16,.67))
    plaque.visible=u>.504;plaque.scale.setScalar(pop((u-.504)*7));plaque.position.y=3.9+.748*smooth(u,.504,.68)
    view(.04,1.92+.16*q,.51,2.58+3.41*q,.27-.44*q,.16-.072*q,0,.52-.33*q,41)
   };break
 }
 case 5:{
   interior(p,true,false,true);let a=action(p,-.43,-.15),m=rule(p,.27,1.73,.82,0)
   m.scale.setScalar(.66)
   let coins=Array.from({length:12},(_,i)=>cyl(p,-.89,1.24+i*.071,1.31,.257,.068,gold,.257,36,.006))
   step=(t,u,v)=>{
    let q=smooth(t,cue(47)-.12,cue(47)+.13)
    a.pose(t+.3,q>.6?'shock':'dead',{lean:.12*q,tilt:.092-.15*q,pop:jump((t-cue(47)+.01)*1.96)*.38,arms:[[-.52,1.62,.38],[.97,1.69,.8,.43]]})
    m.rotation.z=-.13+.019*sin(5*t)+.1*jump((t-cue(47))*3)
    coins.forEach((o,i)=>{let f=(t-cue(47)-Math.floor(i/3)*.1)*5+1;o.visible=f>0;o.position.y=1.237+i*.071+.55*(1-clamp(f))**2;o.rotation.z=(1-clamp(f))*.83})
    view(-.026,1.923,.36,3.69-.59*v,-.09,.095,-.028-.095*q,.58)
   };break
 }
 case 6:{
   street(p);let a=action(p,0,.56,false),m=letter(p,0,0,0)
   step=(t,u,v)=>{
    let q=smooth(u,.22,.65);m.position.set(-.08-.51*q,2.38-.96*q+.055*sin(t*4),2.42-1.45*q);m.rotation.z=.13+.22*q
    a.pose(t+.3,'happy',{tilt:-.12,arms:[[-.6,1.36,.39],[.74+.17*sin(13*t),2.37,.11,.26]]})
    view(0,2.18-.36*q,.58,2.52+.68*v,-.233+.41*v,.07,.03,.86)
    focus-=1.76*(1-q)
   };break
 }
 case 7:{
   interior(p,true,true);let a=action(p,0,-.11,false)
   let mail=letter(p,-.5,1.6,.43)
   let bell=group(p,.74,1.2,.81);cyl(bell,0,.04,0,.307,.086,walnut);ball(bell,0,.136,0,.26,.19,.26,gold);cyl(bell,0,.36,0,.06,.071,gold)
   step=(t,u,v)=>{
    let h=1.696+.084*sin(4*t);mail.position.y=h;mail.rotation.z=.11*sin(t*5)
    a.pose(t+.16,u>.49?'sly':'happy',{tilt:.08*sin(t*3),arms:[[-.66,h,.47],[.73,1.88-.282*jump(u/.27),.79,.33]]})
    view(-.18+.24*v,2.19-.13*v,.12,4.63-.92*v,-.18+.23*v,.028,0,.47)
   };break
 }
 case 8:case 10:{
   interior(p,true,false,true);let a=action(p,0,-.23),m=rule(p,0,1.62,.633,1)
   let underline=box(m,.165,-.452,.041,1.37,.024,.012,'#c2261a'),spark=marks(p,.668,2.66,.13)
   step=(t,u,v)=>{
    let hi=id===8,q=hi?smooth(u,.1,.6):smooth(t,cue(92)-.12,cue(92)+.132)
    let h=hi?1.6+.095*q:1.74+.138*q
    m.position.y=h;m.rotation.z=hi?.12-.18*q:-.09+.097*q;m.scale.setScalar(hi?.69:.786)
    underline.visible=!hi&&q>.2;underline.scale.x=1.18*smooth(t,cue(92),cue(93)+.126);underline.position.x=-.433+underline.scale.x/2
    spark.scale.setScalar(hi?0:jump((t-cue(92)+.1)*1.74))
    a.pose(t+.52,hi?(q>.5?'dead':'happy'):(q>.24?'sly':'dead'),{tilt:.11-.19*q,hop:hi?0:.296*q,arms:[[-.716,h,.957,-.3],hi?[.716,h,.96]:[.84-.259*q,1.66-.192*q,1.036,.65]]})
    if(hi)view(.012,1.924-.02*v,.3,3.12-.59*v,.213-.35*v,.06,.028,.68)
    else view(.014*q,1.933-.131*q,.633,3.21-.943*q,-.192+.204*q,.096-.086*q,.075*(1-q),.83,42-11*q)
   };break
 }
 case 9:case 13:{
   interior(p);let a=action(p,-.854,-.12,false),sc=scale(p,.494,1.19,.84)
   sc.m.scale.setScalar(.851)
   let m=crate(sc.tray,0,.024,0,.76)
   let signG=group(p,.537,2.86,.84);sign(signG,0,0,0,1.35,.53,'50 LB','#882418')
   let rays=marks(p,1.16,2.088,1.39)
   step=(t,u,v)=>{
    let loaded=id===13
    m.visible=loaded;signG.visible=!loaded
    let t0=loaded?.05:.27,q=smooth(u,t0-.05,t0+.22)
    sc.needle.rotation.z=2.38-4.76*(loaded?q+.048*sin((u-.26)*52)*jump((u-.26)*4):.013*sin(t*5))
    sc.tray.position.y=1.42-(loaded?.13*q:0)
    if(loaded)m.position.y=.024+.164*(1-smooth(u,0,t0))
    rays.scale.setScalar(jump((u-t0-.175)*3.7))
    a.pose(t+.64,loaded&&u>.34?'happy':'dead',{tilt:loaded?.162*jump((u-.34)*2.5):-.075,arms:[null,loaded?[.55,1.72,.75]:[.785,2.71,1.047,-.175]]})
    if(!loaded)view(-.03,2.04,.832,4.39-.68*v,-.165+.206*v,.108,.018,.42)
    else view(-.063-.096*v,1.976+.088*v,1.14,3.875+.23*v,-.091+.145*v,.076+.022*v,0,.59)
   };break
 }
 case 11:{
   interior(p);let a=action(p,0,-.16),m=brick(p,0,1.61,1.1),pack=brick(p,0,1.61,1.1,true)
   let flaps=[-1,1].map(k=>{let g=group(p,k*.796,1.27,1.1);box(g,k*.77,.01,0,1.56,.019,.819,paper,.006,.005);return g})
   step=(t,u,v)=>{
    m.rotation.y=-.18+.35*v;pack.rotation.y=m.rotation.y
    let q=smooth(u,.25,.67)
    m.visible=q<.78;pack.visible=!m.visible
    flaps.forEach((o,j)=>{o.rotation.z=(j?1:-1)*(PI*.64*q);o.visible=m.visible})
    a.pose(t+.3,'sly',{tilt:-.09,arms:[[-1+.34*q,1.55+.45*jump(u),1.13],[1-.34*q,1.55+.45*jump(u),1.13]]})
    view(0,1.901,.87,3.01-.29*v,-.38+.69*v,.254+.095*v,.028,.64)
   };break
 }
 case 12:{
   interior(p);let m=crate(p,0,1.18,1.36,1.39,true)
   let items=Array.from({length:10},()=>brick(m,0,0,0,true))
   step=(t,u,v)=>{
    items.forEach((o,i)=>{let f=(u-.12-i*.065)*7.9+1;o.visible=f>=0
     o.position.set((i%5-2)*.308,.864+(1-clamp(f))**2*1.79+.057*jump((f-1)*1.8),i<5?-.213:.213)
     o.rotation.set(-.06*(1-clamp(f)),PI/2,(1-clamp(f))*.54)
     o.scale.set(.259,.517,.375)
    })
    view(0,2.081,1.34,3.79-.28*v,.15-.32*v,1.06-.69*smooth(u,.5,1),.035,.39,44)
   };break
 }
 case 14:{
   interior(p,false);let a=action(p,0,.038,false)
   let stack=group(p)
   for(let k of [-1,1])for(let j=0;j<7;j++)for(let l=0;l<3;l++)crate(stack,k*(1.46+j%2*.044),j*.883,l*1.48-1.33,.79)
   for(let i=0;i<6;i++)crate(stack,0,i*.839,-1.66,.75)
   let levels=stack.children.map(o=>o.position.y)
   let c=crate(p,0,0,.78,.86),burst=marks(p,.67,2.96,.3)
   put(p,new T.PointLight('#ffd9aa',4,5),0,3.75,1.69)
   step=(t,u,v)=>{
    let q=smooth(u,.25,.842)
    stack.children.forEach((o,i)=>{
     let f=(u-.288-levels[i]*.09-i%3*.013)*10
     o.visible=f>=0
     o.position.y=levels[i]+(1-clamp(f))**2*1.15+.063*jump((f-1)*2)
     o.rotation.z=.098*(1-clamp(f))*sin(63*i)
    })
    a.pose(t+.3,u<.31?'sly':u<.72?'shock':'grit',{pop:.41*jump((u-.32)*3.8),tilt:.09*sin(t*5),arms:[[-.62,1.19+q*.88,.45],[.62,1.19+q*.88,.45]]})
    burst.scale.setScalar(jump((u-.32)*3.35))
    view(0,1.89+.26*q,.52,2.26+3.6*q,-.09+.093*q,.043+.08*q,.05*q,.47-.27*q,44)
   };break
 }
 case 15:{
   land(p)
   const key=p.children.find(o=>o.isDirectionalLight)
   key.color.set('#ffbd72');key.position.set(-7,4,6)
   p.fog.color.set('#ff9556')
   p.children.find(o=>o.isMesh&&o.material.fog===false).material.color.set('#ffc291')
   let w=wagon(p);let a=action(w.m,.496,.126,false,.596);a.root.position.y=.854
   const dustCloud=Array.from({length:23},()=>ball(w.m,0,0,0,1,1,1,'#c17750'))
   for(let z of [-.56,.56])box(p,0,.0001,z,24,.001,.072,'#93552f')
   step=(t,u,v)=>{
    let x=6.94*(u-.5)
    w.m.position.x=x;w.move(t)
    dustCloud.forEach((o,i)=>{let f=(i*.72+t*1.22)%1
      o.position.set(-1.83-f*(.84+(i%6)*.14),.062+.39*f*f+.079*sin(i*21),.55+.062*sin(i*42))
      o.scale.setScalar((.04+.012*(i%7))*jump(f))
    })
    a.pose(t+.34,'grit',{lean:-.128,hop:.052*Math.abs(sin(t*10)),arms:[[.55,1.56,.58],[.75,1.28,.44]]})
    view(x+.39-.096*v,1.58,0,6.84+.66*v,.29-.57*v,.133,.035*sin(t*2),.28,44)
   };break
 }
 case 16:{
   land(p);let a=action(p,0,.01,false),mail=[letter(p,0,0,0),letter(p,0,0,0)]
   for(let k of [-1,1])house(p,3.55*k,-6,.96,'POST OFFICE')
   step=(t,u,v)=>{
    mail.forEach((m,i)=>{let f=(u-(i?.625:.364))*1.51+.5
    m.position.set((i?-1:1)*(f-.5)*6.13,2.2+.58*jump(f),.64+i*.35);m.rotation.z=(i?-1:1)*(.424-f*.73)})
    let q=jump((u-.139)*2.82)+jump((u-.505)*2.87)
    a.pose(t+.14,q>.36?'grit':'rage',{bob:-.27*q,lean:.17*sin(t*7),hop:-.255*q,arms:[[-.71,2-.41*q,.21],[.71,2-.41*q,.21]]})
    view(0,1.94,0,3.62-.69*v,.154-.324*v,.028,-.054*sin(t*3),.39)
   };break
 }
 case 17:{
   interior(p);let a=action(p,-.386,-.06,false),m=rule(p,-.14,1.734,.68,2)
   m.scale.setScalar(.746)
   let flag=group(p,.68,1.42,.53)
   cyl(flag,0,.525,0,.022,1.53,walnut)
   box(flag,.26,1.018,0,.497,.33,.04,'#ed2c21',.012,.008)
   step=(t,u,v)=>{
    let q=smooth(t,cue(157)-.24,cue(157)+.12)
    a.pose(t+.14,'tired',{tilt:.084,arms:[[-.5,1.68,.8],[1.064,1.43+.46*q,.608,.29]]})
    flag.position.y=1.431+.46*q;flag.rotation.z=-.53+.52*q
    m.rotation.z=.068-.103*v
    view(.031,1.847+.037*v,.46,3.95-.62*v,.17-.28*v,.116,.026,.444)
   };break
 }
 case 18:{
   interior(p);let a=action(p,.13,-.032,false)
   let g=group(p,0,1.19,.95)
   for(let j=0;j<3;j++)crate(g,j*1.346-1.35,0,0,.723)
   let cal=group(p,-.929,2.568,.344)
   sign(cal,0,.22,0,.831,.268,'1916','#a4201c')
   sign(cal,0,-.252,0,.832,.677,'1 DAY','#fff1c2','#6f2925')
   step=(t,u,v)=>{
    let pos=-1+2*v
    a.pose(t+.2,'tired',{tilt:-pos*.17,arms:[null,[pos*1.08+.45,2.17-.19*Math.abs(sin(t*3)),.827,.46]]})
    view(.048-pos*.366,1.898,.847,4.74-.89*v,.19-.36*v,.167,0,.54)
   };break
 }
 case 19:case 20:{
   street(p,false);let house=bank(p),a=action(p,-1.36,-.056),clerk=action(p,1.44,.14,false),m=brick(p,0,1.45,.54)
   let seal=group(p,.67,1.48,.82)
   box(seal,0,0,0,1.04,.233,.61,walnut,.031,.017)
   box(seal,0,-.16,0,.98,.11,.55,black,.012)
   cyl(seal,0,.253,0,.129,.397,oak,.16)
   ball(seal,0,.49,0,.273,.2,.273,red)
   let slab=plane(p,0,1.23,1.27,4.47,1.46,art(1332,435,(c,w,h)=>{
    c.strokeStyle='#ffead0';c.lineWidth=52;c.strokeRect(37,37,w-74,h-74)
    c.fillStyle='#ffeecf';c.fillRect(50,50,w-100,h-100)
    c.strokeStyle='#c9170d';c.lineWidth=25;c.strokeRect(36,36,w-72,h-72)
    txt(c,'DELIVERED',666,232,243,'#c9170d',1190,'Impact');fleck(c,w,h,24000)
   }));slab.rotation.z=.062
   let sparks=Array.from({length:28},(_,i)=>box(p,0,0,0,.05,.14,.043,[gold,red,teal,cream][i%4]))
   step=(t,u,v)=>{
    let end=id===20,q=end?1:smooth(u,0,.93),k=t+b.start-track.slam,smash=smooth(k,-.17,0)
    let h=end?1.414+.29*smooth(u,.08,.47)-.82*smash+.163*jump(k*4):1.46
    seal.visible=end;seal.position.y=h;seal.rotation.z=.19*(1-smash)
    a.pose(t+.21,'happy',{tilt:-.09,arms:end?[[ -.52,1.26,.21],[.59,2.01,.31]]:[[-.65,1.63,.36],[.85,1.55,.31]]})
    clerk.pose(t+.29,smash>.91?'dead':'tired',{walk:end?0:1-smooth(u,.72,.89),lean:.094+.171*smash,tilt:.06,arms:[[-.76,h+.31,.893,-.26],[.42,1.15,.3]]})
    house.stages.forEach((s,j)=>s.visible=end||u>.042*j)
    house.m.position.y=-5.54*(1-smooth(q,.0,.77))
    clerk.root.visible=end||u>.25;clerk.root.position.x=1.44+(end?0:3.62*(1-smooth(u,.25,.79)))
    m.visible=!end&&u<.752;m.position.set(-.414+.414*q,1.46+2.38*q,.54-2.46*q);m.rotation.y=-q*.36;m.scale.setScalar(1-.67*smooth(u,.4,.75))
    slab.visible=end&&k>=0
    slab.scale.set(4.31,1.186,1).multiplyScalar(1+.12*jump(k*5))
    sparks.forEach((s,i)=>{s.visible=end&&k>=0;let r=i*9.17
     s.position.set(cos(r)*(2.01+k*2.061),1.23+sin(r)*(.72+k*4.62)+k*(1-2*k),1.241-k*.43);s.rotation.z=r+k*5})
    if(end)view(.18-.18*smooth(u,.1,.62),2.21+.074*v+.051*jump(k*8),-.76,7.02+1.17*smooth(u,.12,.615),-.135+.154*v,.076-.03*v,.014*jump(k*7),.20,42)
    else view(-.82+.82*q,1.94+.37*q,.42-1.18*q,3.36+4.66*q,.293-.29*q,.13-.081*q,0,.37,42)
   };break
 }
 }
 return {p,cam,frame(t){let u=clamp(t/(b.end-b.start));motes(t);step(t,u,smooth(u));cam.updateMatrixWorld();return {focus,strength}}}
}
