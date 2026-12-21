import {T,PI,sin,cos,seed,mix,smooth,clamp,put,group,box,ball,plane,cyl,rod,art,txt,line,oval,fleck,sign,repeat,wood,walnut,oak,gold,black,red,cream,paper,teal,glow,shadow} from './art'
import {interior,land,house,street,bank} from './sets'
import {brick,crate,rule,scale,letter,marks,stampArt} from './props'
import {train,wagon} from './transport'
import {jump,action,pop,wall} from './stage'

export function journey(p,{beats}){
 land(p)
 const key=p.children.find(o=>o.isDirectionalLight)
 key.color.set('#ffce88');key.position.set(-7,5,6)
 p.fog.color.set('#ffae64')
 const w=wagon(p),driver=action(w.m,.496,.126,false,.596)
 driver.root.position.y=.855
 const dustCloud=Array.from({length:28},()=>ball(w.m,0,0,0,1,1,1,'#bd7650'))
 for(let z of [-.56,.56])box(p,1,.001,z,35,.001,.072,'#93552f')
 house(p,4.1,-6.5,.9,'POST OFFICE');house(p,11.5,-5.5,.9,'POST OFFICE')
 const mail=[letter(p,0,0,0),letter(p,0,0,0)]
 const worker=action(p,8.03,.45,false)
 const start=beats[14].start
 const keys=[
 [start,-4.171,2.162,.37952,.139,0,0,0,.3],
 [41.883,-4.055,2.186,.38,.175,0,0,0,.34],
 [42.19,-4,2.16,.35,2.61,.11,.058,.062,.34],
 [42.52,-3.32,.817,.598,2.83,.205,.098,.043,.39],
 [43.08,-1.52,1.72,.127,5.89,.253,.181,.014,.24],
 [43.72,.06,1.61,0,6.93,.122,.12,0,.21],
 [44.36,1.97,1.76,.085,6.3,-.178,.111,-.037,.21],
 [44.85,3.31,1.77,.23,4.98,-.264,.075,-.029,.32],
 [45.24,4.86,2.04,1.1,2.58,-.175,.147,.042,.41],
 [45.64,6.58,2.374,1.57,2.63,.03,.086,.063,.33],
 [46.15,8.018,2.05,.951,3.66,.147,.045,-.038,.23],
 [46.57,8.22,2.012,.894,3.32,.19,.088,-.068,.3],
 [47.08,8.25,2.27,1.013,3.25,.073,.116,-.021,.29],
 [47.47,7.72,2.159,1.244,2.91,-.113,.044,.061,.3],
 [47.94,6.673,1.827,2.285,1.75,-.161,.072,.066,.43],
 [beats[16].start,6.42,1.625,2.381,.303,0,0,0,.52]]
 return {keys,act(t){
   const dt=t-start
   w.m.position.x=-3.8+dt*1.991
   w.m.position.z=-2.52*smooth(t,44.09,45.68)-1.19*smooth(t,45.68,47.58)
   w.move(dt)
   dustCloud.forEach((o,i)=>{const f=(i*.72+dt*1.22)%1
    o.position.set(-1.83-f*(.84+(i%6)*.14),.062+.39*f*f+.079*sin(i*21),.55+.062*sin(i*42))
    o.scale.setScalar((.04+.012*(i%7))*jump(f))})
   driver.pose(t+.34,'grit',{lean:-.128,hop:.077*Math.abs(sin(dt*10)),pop:.079*Math.abs(sin(dt*10)),arms:[[.55,1.56,.58],[.75,1.28,.44]]})
   const f=smooth(t,44.49,47.47),g=smooth(t,46.07,48.17)
   mail[0].visible=t>44.54
   mail[0].position.set(2.97+10.15*f,1.909+.87*jump(f),-1.21+3.02*smooth(t,44.46,45.68))
   mail[0].rotation.z=.47-.82*f
   mail[1].position.set(12.35-5.93*g,1.72+1.046*jump(g),1.23+1.13*g)
   mail[1].rotation.z=-.44+.79*g-.35*smooth(t,47.45,48.2)
   const duck=jump((t-45.73)/.78)+jump((t-46.78)/.78)
   worker.pose(t+.14,duck>.31?'grit':'rage',{bob:-.13*duck,lean:.132*sin(t*7),hop:-.22*duck,gaze:1-2*g,
     pop:.19*duck,arms:[[-.71,2-.41*duck,.21],[.71,2-.41*duck,.21]]})
 }}
}

export function bulletin(p,{events:e,beats}){
 interior(p,true,false,true,true)
 const a=action(p,-1.51,-.06,false)
 const paperCard=rule(p,-1.45,1.758,.74,2)
 const env=letter(p,-1.45,1.72,1.24)
 const flag=group(p,-.643,1.42,.85)
 cyl(flag,0,.525,0,.023,1.53,walnut)
 const cloth=box(flag,.265,1.018,0,.539,.34,.042,'#ef3526',.018,.01)
 const labels=group(p,.209,0,.35)
 const points=[.15,1.57,2.99]
 for(const [j,x] of points.entries()){
   const c=crate(labels,x,1.19,.49,.737)
   sign(c,0,.545,.671,1.39,.483,['SAME SENDER','SAME PERSON','1 DAY'][j],j===2?'#8f2721':'#ffe5b0',j===2?'#fff4cc':'#492635')
 }
 const cal=group(p,3.17,2.75,.74)
 sign(cal,0,.15,0,1.073,.315,'1916','#a4201c')
 const leaf=group(cal,0,-.029,0)
 sign(leaf,0,-.411,0,1.055,.808,'1 DAY','#fff1c2','#782222')
 const finalBrick=brick(p,3.27,1.53,2.33)
 // Clerk walks with the label checks. The arm is pinned to the front edge.
 const keys=[
 [beats[16].start,-1.45,1.625,1.261,.303,0,0,0,.52],
 [48.51,-1.45,1.799,1.04,2.21,.134,.153,.052,.31],
 [49.11,-1.42,2.028,.285,3.032,.24,.076,.029,.35],
 [49.71,-1.32,2.18,.47,3.22,.043,.124,-.018,.33],
 [50.24,-1.14,2.12,.514,3.49,-.146,.085,-.038,.32],
 [50.64,-1.025,2.129,.519,3.345,-.246,.034,-.072,.37],
 [51.07,-1.049,2.085,.632,3.164,-.135,.102,-.04,.34],
 [51.74,-1.473,1.735,.77,1.922,.067,.102,.034,.42],
 [52.22,-1.44,1.74,.77,1.81,.142,.088,.033,.46],
 [52.57,-.73,1.769,.997,2.48,.227,.134,.012,.32],
 [53.09,.321,1.67,1.345,2.19,.139,.165,-.03,.4],
 [53.48,.497,1.671,1.343,2.088,.062,.137,-.015,.45],
 [54.03,1.652,1.715,1.322,2.501,-.092,.182,.035,.34],
 [54.31,1.944,1.792,1.29,2.419,-.14,.169,.024,.35],
 [e.count[2],3.109,2.15,.966,2.36,-.15,.098,-.033,.32],
 [55.11,3.167,2.067,.817,2.22,.068,.093,-.027,.38],
 [55.42,3.252,1.577,2.466,1.73,.073,.117,.041,.41],
 [beats[18].start,3.27,1.53,2.715,.328,0,0,0,.39]]
 return {keys,act(t){
    let q=smooth(t,e.flag-.23,e.flag+.074),f=smooth(t,48.33,48.79)
    env.position.set(-1.45-1.342*f,1.72-.489*f,1.24+.40*f)
    env.rotation.x=-1.54*f
    env.rotation.z=.12*jump(f)
    const down=smooth(t,52.18,52.69)
    paperCard.rotation.z=.066-.111*smooth(t,48.68,51.75)
    paperCard.scale.setScalar(.763*smooth(t,48.48,48.97))
    paperCard.position.x=-1.45-1.12*down
    flag.position.y=1.42+.423*q;flag.rotation.z=-.42+.42*q
    flag.position.x=-.641-1.435*down
    cloth.rotation.y=.46*sin(t*16)*jump((t-50.31)/.88)+.097*sin(t*5)
    const walk=smooth(t,52.15,54.96)
    const x=.359+1.42*smooth(t,53.38,54.024)+1.42*smooth(t,54.29,54.746)
    const point=smooth(t,52.42,52.89)
    a.root.position.x=mix(-1.51,x-.62,smooth(t,52.28,52.955))
    const tap=e.count.reduce((s,u)=>s+jump((t-u+.122)/.246),0)
    const arm=[mix(.844,x-a.root.position.x,point),mix(1.49+.397*q,2.134-.094*tap,point),.72+.649*point,.253]
    a.pose(t+.14,t<50.43?'tired':t<52.58?'grit':'tired',{tilt:.084-.069*tap,walk:jump(walk),gaze:point,arms:[point>.48?null:[-.66,1.68,.84],arm]})
    leaf.rotation.x=-1.34*(1-smooth(t,54.37,54.72))-.15*jump((t-54.72)/.23)
    finalBrick.position.y=1.53-1.29*(1-smooth(t,55.03,55.41))
 }}
}

export function finale(p,{beats,events:e,duration}){
 street(p,false)
 const building=bank(p),a=action(p,-1.36,-.056),clerk=action(p,1.44,.14,false)
 const m=brick(p,-.91,1.53,.66)
 const seal=group(p,.667,1.48,.82)
 box(seal,0,0,0,1.04,.233,.61,walnut,.031,.017)
 box(seal,0,-.16,0,.98,.11,.55,black,.012)
 cyl(seal,0,.253,0,.129,.397,oak,.16)
 ball(seal,0,.49,0,.273,.2,.273,red)
 const slab=plane(p,0,1.355,1.27,4.47,1.46,art(1332,435,(c,w,h)=>{
    c.strokeStyle='#ffead0';c.lineWidth=52;c.strokeRect(37,37,w-74,h-74)
    c.fillStyle='#ffeecf';c.fillRect(50,50,w-100,h-100)
    c.strokeStyle='#c9170d';c.lineWidth=25;c.strokeRect(36,36,w-72,h-72)
    txt(c,'DELIVERED',666,232,243,'#c9170d',1190,'Impact');fleck(c,w,h,24000)
 }))
 const sparks=Array.from({length:34},(_,i)=>box(p,0,0,0,.053,.14,.043,[gold,red,teal,cream][i%4]))
 const keys=[
 [beats[18].start,-.91,1.53,1.045,.328,0,0,0,.39],
 [56.04,-1.046,1.875,.56,3.04,.24,.192,-.031,.31],
 [56.56,-.615,2.58,-.46,4.66,.21,.23,-.057,.28],
 [57.08,-.053,3.212,-1.425,6.95,-.025,.16,.037,.21],
 [57.62,0,2.542,-.83,7.494,-.159,.087,.033,.17],
 [58.069,.101,2.48,-.81,7.242,-.127,.061,.017,.18],
 [58.64,1.05,1.93,.36,3.53,.076,.096,-.04,.29],
 [59.08,1.092,2.021,.412,3.052,.227,.067,-.073,.34],
 [59.521,.92,2.224,.673,2.82,.155,.08,-.04,.56,-.255],
 [59.787,.824,2.138,.79,3.539,.028,.084,.047,.35],
 [60.036,.178,1.696,.59,5.66,-.11,.122,.056,.23],
 [60.269,0,2.15,-.524,7.177,-.095,.104,-.022,.16],
 [60.77,-.002,2.146,-.652,7.028,-.043,.081,.012,.15],
 [duration,0,2.105,-.553,6.881,.002,.071,0,.15]]
 return {keys,act(t){
   const q=smooth(t,56.13,57.11),k=t-e.slam,smash=smooth(k,-.232,0),lift=smooth(t,58.12,59.637)
   const h=1.144+1.03*lift-1.374*smash+.211*jump(k*4)
   seal.position.set(.766+.104*lift-.414*smash,h,.82)
   seal.rotation.z=.23-.44*lift+.21*smash
   seal.scale.setScalar(smooth(t,57.36,57.99))
   a.pose(t+.21,q>.1?'happy':'sly',{tilt:-.09,look:.035,hop:.1*jump((t-57.11)/.414),pop:.32*jump(k*3.36),
      arms:[[-.349,1.571-.36*q,1.131],[1.211-.661*q,1.558+.584*q,1.134]]})
   const arrive=smooth(t,56.41,57.71)
   clerk.root.position.x=1.44+3.62*(1-arrive)
   clerk.pose(t+.29,smash>.92?'dead':lift>.81?'grit':'tired',{walk:jump(arrive),lean:.063-.186*lift+.284*smash,tilt:.106-.146*lift,
    pop:.34*jump(k*3.49),gaze:-1,arms:[[seal.position.x-1.44-.4*sin(seal.rotation.z),h+.311,.857,-.183],[.42,1.15+.25*lift,.3]]})
   building.stages.forEach((s,j)=>s.visible=t>=55.82+.101*j)
   building.m.position.y=-5.54*(1-smooth(t,55.75,56.993))
   m.visible=t<57.127
   m.position.set(-.91+.91*q,1.53+2.264*q+.43*jump(q),.66-2.49*q)
   m.rotation.y=-q*.136;m.scale.setScalar(1-.79*q)
   slab.visible=k>=0;slab.rotation.z=.069+.063*jump(k*4)
   slab.scale.set(4.31,1.186,1).multiplyScalar(1+.13*jump(k*5))
   sparks.forEach((s,i)=>{s.visible=k>=0&&k<1.14
     const r=i*9.17
     s.position.set(cos(r)*(2.01+k*2.061),1.23+sin(r)*(.72+k*4.62)+k*(1-2*k),1.30-k*.43)
     s.rotation.z=r+k*5;s.scale.y=.14*(1-smooth(k,.56,1.13))})
 }}
}
