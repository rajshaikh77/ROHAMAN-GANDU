import {T,PI,sin,cos,seed,mix,smooth,clamp,put,group,box,ball,plane,cyl,rod,art,txt,line,oval,fleck,sign,repeat,wood,walnut,oak,gold,black,red,cream,paper,teal,glow,shadow} from './art'
import {interior,land,house,street,bank} from './sets'
import {brick,crate,rule,scale,letter,marks,stampArt} from './props'
import {train,wagon} from './transport'
import {jump,action,pop,wall} from './stage'

export function office(p,{events:e,beats,words}){
 interior(p,true,false,false,true)
 // A single counter spans the grille, demonstration table, balance and dispatch desk.
 box(p,0,7.95,-4.482,18,5,.16,teal)
 for(let y of [5.65,5.93,7.54,8.03])box(p,0,y,-4.26,18,.133,.38,walnut)
 for(let x=-6;x<7;x+=2)box(p,x,7.01,-4.29,.159,3.25,.333,wood)
 const clerk=action(p,-3.98,-.14,false)
 const note=letter(p,-4.35,1.72,.66)
 for(let k of [-1,1])for(let i=0;i<4;i++)cyl(p,-3.98+k*(1.05+i*.208),2.62,.04,.024,2.87,gold)
 box(p,-3.98,3.97,.04,3.91,.2,.18,walnut)
 sign(p,-3.98,3.87,.24,2.71,.56,'U.S. POST OFFICE','#173e49')
 const bell=group(p,-3.19,1.19,.9)
 cyl(bell,0,.04,0,.307,.086,walnut);ball(bell,0,.136,0,.26,.19,.26,gold)
 const button=cyl(bell,0,.36,0,.06,.071,gold)
 const banker=action(p,-.67,-.14)
 const card=rule(p,-.67,1.74,.741,1)
 const underline=box(card,0,-.452,.044,1,.027,.012,'#c2261a')
 const glint=marks(p,-.045,2.72,.20)
 const sc=scale(p,1.23,1.193,1.15)
 sc.m.scale.setScalar(.87)
 const limit=group(p,1.25,2.838,1.11)
 sign(limit,0,0,0,1.35,.54,'50 LB','#862622')
 const rays=marks(p,1.85,2.11,1.7)
 const officer=action(p,2.62,-.075,false)
 const wrap=group(p,-.667,1.523,1.15)
 const raw=brick(wrap,0,0,0),parcel=brick(wrap,0,0,0,true)
 const covers=[-1,1].map(k=>{
  const g=group(wrap,k*.795,-.327,0)
  box(g,k*.706,.01,0,1.42,.019,.82,paper,.006,.005);return g
 })
 // The packing crate is a single continuous object, including its label, lid and contents.
 const bin=crate(p,-2.45,1.19,1.29,1.1,true)
 const packages=Array.from({length:10},()=>brick(bin,0,0,0,true))
 const lid=box(bin,0,1.055,0,1.85,.12,1.16,oak,.02,.009)
 const stacks=[]
 for(let j=0;j<7;j++)for(let k of [-1,1])for(let l=0;l<2;l++){
    const obj=crate(p,2.57+k*1.97,0,3.3+l*1.27,.864)
    stacks.push({obj,j,k,l,hit:e.stacks[j]+(k>0?.063:0)-.038*(1-l)})
 }
 const sparkle=marks(p,3.16,3.21,.27)
 const keys=[
 [beats[6].start,-4.35,1.625,.681,.298,0,0,0,.43],
 [19.04,-4.12,2.02,.34,2.41,.11,.09,.028,.33],
 [e.bell,-3.86,2.12,.27,3.13,.13,.093,.01,.3],
 [19.94,-3.93,2.72,.12,3.98,-.092,.01,-.024,.28],
 [20.36,-3.98,2.81,.12,3.93,-.154,.016,-.021,.26],
 [20.98,-4.22,1.94,.69,1.99,-.17,.123,-.06,.53],
 [21.49,-4.04,1.88,.688,1.45,.166,.17,.045,.51],
 [21.81,-3.67,1.89,.76,2.03,.253,.158,.046,.38],
 [22.36,-.91,2.17,.27,3.05,.248,.084,-.043,.34],
 [22.96,-.67,1.983,.29,2.89,.07,.083,.012,.42],
 [23.5,-.73,1.924,.32,2.763,-.192,.043,.041,.52,-.391],
 [24.12,-.67,1.84,.762,1.99,-.097,.107,-.021,.38],
 [24.41,-.59,1.79,.79,2.11,.053,.104,-.04,.32],
 [24.94,1.19,2.07,1.43,3.08,.235,.178,-.063,.41],
 [25.49,1.65,2.23,1.14,3.47,.176,.082,-.021,.37,-.173],
 [25.99,1.24,2.222,1.34,2.42,.018,.047,.036,.37],
 [26.38,1.2,1.768,1.758,1.647,-.22,.019,.064,.53],
 [26.68,1.05,1.825,1.746,1.67,-.26,.087,.063,.47],
 [27.14,-.49,2.04,.49,2.63,-.184,.131,-.02,.33],
 [27.59,-.71,2.62,.005,1.825,.109,.025,-.042,.49],
 [28.08,-.662,2.618,.025,1.68,.235,.025,-.025,.53],
 [28.45,-.662,1.947,.577,2.59,.193,.087,.012,.34],
 [e.word,-.68,1.60,.77,1.915,.052,.075,.037,.38],
 [29.17,-.63,1.51,.78,1.538,-.017,.042,.009,.53],
 [29.35,-.624,1.505,.78,1.529,-.052,.045,0,.53],
 [29.93,-.73,1.90,.81,2.96,-.36,.29,-.043,.27],
 [30.46,-.64,1.632,1.135,2.86,-.177,.453,.014,.38],
 [31.11,-.65,1.603,1.15,2.42,.312,.28,.046,.39],
 [31.45,-.72,1.701,1.16,2.58,.39,.43,.039,.38],
 [31.94,-2.29,2.07,1.38,3.44,.203,.927,-.045,.29],
 [32.44,-2.44,2.12,1.31,3.15,.052,1.13,-.034,.26],
 [33.17,-2.48,2.092,1.25,2.93,-.31,1.02,.049,.32],
 [33.68,-2.41,1.94,1.37,3.36,-.272,.544,.066,.31],
 [34.01,-1.79,2.09,1.73,3.74,-.14,.19,-.034,.27],
 [34.38,.61,2.477,1.638,3.76,.249,.167,-.047,.29],
 [e.crate,1.29,2.309,1.44,3.13,.236,.112,.022,.32],
 [35.19,1.228,1.744,1.763,1.605,.058,.033,.055,.51],
 [e.ding,1.241,1.706,1.757,1.598,-.07,.02,.014,.51],
 [35.83,1.28,1.803,1.76,1.75,-.083,.039,-.02,.46],
 [36.26,1.91,2.24,.921,3.52,-.13,.096,-.064,.52,.62],
 [36.76,2.55,2.41,.107,2.01,-.23,.012,.018,.41],
 [37.19,2.59,2.46,.029,1.96,-.13,.032,.037,.41],
 [37.78,2.64,2.25,.155,2.67,.193,.06,.024,.36],
 [38.28,2.61,2.356,.028,2.32,.279,.035,0,.39],
 [38.77,2.62,2.356,.11,2.19,.245,.023,-.028,.37],
 [39.17,2.61,2.21,.60,3.48,.07,.113,-.061,.29],
 [39.81,2.56,2.43,1.64,6.75,.008,.24,-.012,.18],
 [40.55,2.57,2.55,2.16,7.91,-.028,.235,.026,.15],
 [41.01,2.61,2.72,2.66,7.53,-.031,.157,.034,.19],
 [41.32,3.047,2.558,3.69,5.39,-.026,.133,.015,.25],
 [41.61,4.501,2.408,5.047,1.317,.048,.028,-.015,.39],
 [41.785,4.5521,2.4001,5.08235,.195,0,0,0,.43],
 [beats[14].start,4.5521,2.4001,5.08235,.186,0,0,0,.43]]
 return {keys,act(t){
   const push=jump((t-e.bell+.126)/.25)
   button.position.y=.36-.044*push
   const clear=smooth(t,29.15,30.6)
   bell.position.x=-3.19-1.49*clear
   note.position.x=-4.35-.772*clear
   note.rotation.z=.21*smooth(t,18.82,19.52)-.33*smooth(t,20.39,21.62)
   clerk.pose(t+.35,t<20.63?'happy':'sly',{tilt:.14*sin(3*t),gaze:1,arms:[[-.896-.44*clear,1.573,.855],[.791-1.49*clear,1.683-.135*push,1.073,.17]]})
   const raised=smooth(t,22.163,22.94),lift=smooth(t,28.08,28.67),down=smooth(t,29.37,29.93)
   let h=1.72+.084*lift-.57*(1-raised)+.89*down-.37*smooth(t,26.83,27.39)*(1-smooth(t,28.08,28.55))
   card.position.y=h;card.rotation.z=.14*(1-raised)-.033*sin(t*3)*(1-lift)-.66*down
   card.position.x=-.67-2.6*down
   card.scale.setScalar((.72+.049*lift)*raised*(1-down))
   const line=smooth(t,e.word-.225,e.word+.155)
   underline.visible=line>0;underline.scale.x=1.31*line;underline.position.x=-.655+.655*line
   glint.scale.setScalar(jump((t-28.14)/.64))
   const q=smooth(t,30.17,31.22)
   const arms=t<29.63?[[-.748-1.41*down,h,.929,-.23],[.741-1.011*lift+.83*line,h-.392*lift-.39*down,.993,.29]]:
     [[-.96+.29*q,1.53+.48*jump((t-30)/1.09),1.284],[.96-.29*q,1.53+.46*jump((t-30.3)/1.04),1.284]]
   banker.pose(t+.03,t<22.74?'happy':t<28.15?'dead':'sly',{tilt:.11*sin(4*t),lean:-.066*sin(3*t),gaze:t<24?-.42:t<27?1:-.85+.89*line,pop:.205*jump((t-28.12)/.42),arms})
   const loaded=smooth(t,e.crate,35.253),impact=jump((t-e.crate)/.219)
   sc.tray.position.y=1.42-.127*loaded-.076*impact
   sc.needle.rotation.z=2.38-4.76*(loaded+.061*sin((t-35.198)*26)*jump((t-35.17)/.62)+.016*sin(t*5)*(1-loaded))
   limit.scale.setScalar(1-smooth(t,26.41,27.08))
   rays.scale.setScalar(jump((t-e.ding+.09)/.38)+jump((t-25.68)/.55))
   const shock=smooth(t,38.77,39.09),nod=jump((t-36.47)/.45)
   const reach=smooth(t,24.56,25.37)*(1-smooth(t,26.03,26.81))
   officer.pose(t+.37,t<35.54?'dead':t<37.41?'happy':t<38.93?'sly':t<40.22?'shock':'grit',
    {lean:.042*sin(4*t)+.106*reach,tilt:.19*nod-.09*reach,hop:-.082*nod,pop:.374*jump((t-38.92)/.41),gaze:t<37?-1:sin(t*8),
     arms:[[-.52-.263*reach,1.33+1.38*reach+1.01*shock,.4+.84*reach],[.54,1.26+1.06*shock,.25]]})
   const handoff=smooth(t,31.39,32.06)
   wrap.visible=t>=29.51&&t<32.06
   wrap.position.set(-.667-2.467*handoff,1.523+.843*handoff+.66*jump(handoff)-1.36*(1-smooth(t,29.44,29.907)),1.15-.097*handoff)
   wrap.scale.set(1-.715*handoff,1-.50*handoff,1-.59*handoff)
   wrap.rotation.y=-.147+.26*q+1.46*handoff
   raw.visible=q<.83;parcel.visible=!raw.visible
   covers.forEach((o,i)=>{o.rotation.z=(i?1:-1)*PI*.606*smooth(t,30.13+.19*i,30.93+.16*i);o.visible=raw.visible})
   const carry=smooth(t,33.791,e.crate)
   const size=1.1-.308*carry
   bin.visible=t>=30.3
   bin.scale.setScalar(size)
   bin.position.set(-2.45+3.68*carry,1.19+carry*(.003+.87*sc.tray.position.y)+.64*jump(carry),1.29-.14*carry+.75*jump(carry))
   bin.rotation.z=-.08*jump(carry)
   packages.forEach((o,i)=>{let f=(t-e.pack[i])/.307+1
     o.visible=i===0?f>=1:f>=0
     o.position.set((i%5-2)*.305,.841+1.96*(1-clamp(f))**2+.057*jump((f-1)*2.4),i<5?-.216:.216)
     o.rotation.set(0,PI/2,(1-clamp(f))*.469)
     o.scale.set(.26,.48,.372)
   })
   lid.visible=t>33.471
   lid.position.y=1.059+1.757*(1-smooth(t,33.47,33.77))
   stacks.forEach(({obj,j,k,l,hit})=>{
     const dt=t-hit
     obj.visible=dt>-.28
     obj.position.y=j*.9624+1.52*(1-clamp(1+dt/.28)**2)+.057*jump(dt/.122)
     obj.rotation.z=k*.109*(1-clamp(1+dt/.28))
   })
   sparkle.scale.setScalar(jump((t-38.94)/.78))
 }}
}
