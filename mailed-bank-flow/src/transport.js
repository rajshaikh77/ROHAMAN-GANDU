import {T,PI,sin,cos,put,group,box,plane,ball,cyl,rod,art,txt,line,oval,grad,fleck,sign,seed,repeat,wood,walnut,oak,gold,black,red,cream,paper,teal,glow,shadow} from './art'
import {crate} from './props'
function wheel(p,x,y,z,r){
 let a=group(p,x,y,z)
 for(let [k,c] of [[1,black],[.89,wood]]){
  let m=put(a,new T.Mesh(new T.TorusGeometry(k*r,.064,9,36),new T.MeshStandardMaterial({color:k===1?black:'#c3753d'})));m.castShadow=true
 }
 for(let j=0;j<6;j++)box(a,0,0,0,r*1.8,.05,.052,oak).rotation.z=j*PI/6
 cyl(a,0,0,0,.093,.245,gold).rotation.x=PI/2;return a
}
export function train(p){
 const rail=group(p,0,0,-.8);rail.rotation.y=-.49
 for(let i=-13;i<4;i++)box(rail,i*.48,.045,0,.235,.09,1.8,walnut,.02,.008)
 for(let s of [-.62,.62])box(rail,-2.37,.14,s,8.04,.126,.088,'#556072',.014,.01)
 const m=group(rail,0,0,0),w=[]
 box(m,0,.91,0,3.81,.28,1.3,'#a7231a',.024,.019)
 cyl(m,.46,1.57,0,.605,2.62,black,.605,40,.013).rotation.z=PI/2
 for(let k of [-.57,.28,1.2,1.7])cyl(m,k,1.57,0,.635,.093,gold).rotation.z=PI/2
 box(m,-1.24,1.76,0,1.21,1.52,1.39,teal,.035,.022)
 box(m,-1.26,2.6,0,1.53,.23,1.67,walnut,.053,.024)
 box(m,-1.2,2,.71,.71,.7,.05,glow('#ffbf64'))
 cyl(m,1.12,2.27,0,.23,.64,black,.27)
 cyl(m,1.12,2.66,0,.26,.41,black,.4,32,.015)
 cyl(m,1.12,2.89,0,.424,.094,gold)
 ball(m,1.82,1.82,0,.15,.187,.187,glow('#ffc455',5))
 for(let i=0;i<3;i++)for(let k of [-1,1])w.push(wheel(m,i*1.15-1.14,.595,k*.64,.377))
 let steam=Array.from({length:12},()=>ball(m,0,0,0,1,1,1,'#dad0bd'))
 return (u,t)=>{
 let f=1-(1-Math.min(1,u*1.37))**2
 m.position.x=-2.67+1.82*f
 w.forEach(o=>o.rotation.z=-4.8*f)
 steam.forEach((o,i)=>{let q=(t*.54+i/12)%1;o.position.set(1.12-q*q*4+.096*sin(i*66),3.05+q*2,.13*cos(i*13));o.scale.setScalar((.11+.71*q)*Math.min(1,6*(1-q)))})
 }
}
const horseArt=art(860,560,c=>{
 let d=(s,f,w=10)=>line(c,s,f,'#2c1e23',w)
 d('M175 295 Q53 201 22 380 L9 490 Q42 482 103 364 L173 355','#432527')
 d('M130 342 C135 206 285 239 374 262 Q470 276 525 146 Q582 47 644 81 L664 38 L681 91 L710 49 L714 116 L810 207 Q805 283 743 260 L662 206 Q641 385 533 411 C442 445 147 473 130 342','#aa5130')
 d('M425 259 Q518 212 502 144 L530 150 Q541 53 643 75 Q590 112 560 176 Q517 282 425 259','#48252c')
 d('M618 127 L576 368 M688 134 L627 217 M752 185 L711 236',null,16)
 d('M636 196 Q313 423 163 316 L84 310',null,7)
 oval(c,685,156,17,21,'white','#2c1e23',7);oval(c,691,159,7,13,'#271b22');oval(c,780,221,7,6,'#281920')
})
export function wagon(p){
 let m=group(p),w=[]
 for(let s of [-1,1])for(let j of [-1,1])w.push(wheel(m,-.87+s*.84,.525,j*.57,.473))
 box(m,-.83,.98,0,2.83,.25,1.34,walnut,.016,.013)
 const load=group(m,-.97,1.1,0)
 for(let j=0;j<3;j++)for(let k=0;k<2;k++)crate(load,-.59+k*1.18,j*.71,0,.64)
 box(m,-.84,1.157,.68,2.75,.47,.11,oak,.023,.01)
 sign(m,-.84,1.17,.766,2.02,.38,'U.S. MAIL','#812625')
 let h=group(m,1.7,0,0)
 let horse=plane(h,0,1.33,0,2.76,1.80,horseArt);horse.castShadow=true
 let legs=[]
 for(let k of [-1,1])for(let i of [-1,1]){
 let a=group(h,-.283+k*.51,1.09,i*.137-.16);legs.push(a)
 cyl(a,0,-.466,0,.065,.94,i>0?'#9b472b':'#5a2e27',.111)
 box(a,.029,-.983,0,.198,.17,.147,black,.034)
 }
 rod(m,[0,1,.41],[2.17,1.28,.41],.055,walnut)
 const straps=group(m,0,0,0)
 rod(straps,[.7,1.86,.4],[2.46,1.67,.25],.018,walnut)
 return {m,move(t){
 load.rotation.z=.022*sin(10*t)
 load.position.y=1.1+.052*Math.abs(sin(t*10))
 straps.rotation.z=.025*sin(t*10)
 let a=t*10;horse.position.y=1.33+Math.abs(sin(a))*.056
 legs.forEach((q,i)=>{let angle=a+([0,PI,PI,0][i]);q.rotation.z=.47*cos(angle);q.position.y=1.08+.126*Math.max(0,-sin(angle))})
 w.forEach(o=>o.rotation.z=-t*4.03)
 }}
}
