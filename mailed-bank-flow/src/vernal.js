import {T,PI,sin,cos,seed,mix,smooth,clamp,put,group,box,ball,plane,cyl,rod,art,txt,line,oval,fleck,sign,repeat,wood,walnut,oak,gold,black,red,cream,paper,teal,glow,shadow} from './art'
import {interior,land,house,street,bank} from './sets'
import {brick,crate,rule,scale,letter,marks,stampArt} from './props'
import {train,wagon} from './transport'
import {jump,action,pop,wall} from './stage'

// The inked date is also the first thing we see in Utah.
const date=art(600,600,(c,w,h)=>{
 oval(c,300,300,289,289,'#f9e2ab','#6a2320',17)
 oval(c,300,300,260,260,null,'#732d23',7)
 txt(c,'VERNAL',300,173,81,'#782c29',390)
 txt(c,'1916',300,300,166,'#3b1e20',471)
 txt(c,'U T A H',300,438,68,'#782c29')
 fleck(c,w,h,5800)
})
export function opening(p,{events:e,beats}){
 interior(p)
 let a=action(p,0,-.09),m=brick(p,0,1.51,.67)
 const stamp=plane(m,.398,.02,.401,.46,.517,stampArt)
 plane(m,-.257,0,.40,.777,.48,art(656,380,(c,w,h)=>{
   c.fillStyle='#ffe2ad';c.fillRect(0,0,w,h);c.strokeStyle='#693c30';c.lineWidth=6;c.strokeRect(13,13,w-26,h-26)
   txt(c,'TO  THE',w/2,78,51,'#71312d');txt(c,'BANK',w/2,195,153,'#3f2023');txt(c,'VERNAL,  UTAH',w/2,307,52,'#782c24')
   fleck(c,w,h,5400)
 }))
 let ink=plane(m,.363,.018,.411,.296,.296,date)
 let glint=marks(m,.56,.36,.425)
 const dust=Array.from({length:23},(_,i)=>ball(p,0,0,0,1,1,1,i%2?'#ffa665':'#efc282'))
 const keys=[
 [0,-.22,1.93,1.05,1.5,-.35,.32,-.095,.63],
 [e.brick,-.16,1.46,1.06,1.71,-.19,.18,-.024,.58],
 [.41,-.09,1.52,.92,1.84,-.14,.13,.028,.47],
 [.92,0,2.09,.44,2.83,.15,.10,.024,.29],
 [1.22,.01,2.12,.41,2.88,.21,.115,.019,.38,.48],
 [1.69,-.24,1.52,1.08,1.18,.29,.12,.055,.67],
 [1.91,-.22,1.48,1.08,1.12,.2,.09,.03,.6],
 [2.21,.17,1.51,1.05,1.68,-.19,.115,-.034,.47],
 [e.cancel,.32,1.49,1.079,1.59,-.235,.14,-.045,.55],
 [2.72,.36,1.54,1.08,1.35,-.135,.06,-.04,.52],
 [3.01,.363,1.528,1.081,.46,0,0,0,.51],
 [beats[1].start,.363,1.528,1.081,.195,0,0,0,.4]]
 return {keys,act(t){
   const fall=clamp(t/e.brick),bounce=jump((t-e.brick)/.17),surprise=jump((t-e.cancel)/.25)
   let h=1.51+.615*(1-fall**2)+.039*bounce+.086*jump((t-.61)/.86)
   m.position.y=h;m.rotation.z=.092*(1-fall)+.025*bounce
   const q=smooth(t,1.95,e.cancel)
   stamp.position.set(.398+.65*(1-q),.02+.53*(1-q),.401+.79*(1-q))
   stamp.visible=t>1.94
   stamp.rotation.z=-.084-.58*(1-q)
   stamp.scale.set(.46,.517,1).multiplyScalar(q+.082*surprise)
   ink.visible=t>=e.cancel;glint.scale.setScalar(jump((t-e.cancel+.016)/.43))
   a.pose(t+.36,t<.37?'shock':t<1.29?'dead':'sly',{pop:.22*bounce+.1*surprise,
    gaze:t<1.21?-.6:.98,tilt:-.146+.27*q,hop:-.054*bounce,lean:.062*sin(t*5),
    arms:[[-.795,h,1.17,-.35],[.795,h,1.17,.35]]})
   dust.forEach((o,i)=>{const f=clamp((t-e.brick)/(.24+.031*(i%8)))
    o.position.set((i%2?1:-1)*(.52+.42*f+.09*cos(i*65)),1.19+.27*jump(f),1.14+.35*f*sin(i*42))
    o.scale.setScalar((.016+.022*(i%3))*jump(f))})
 }}
}

export function road(p,{events:e,beats}){
 land(p)
 house(p,-10.70,-4.88,1.12)
 const x=-9.61
 const post=action(p,-11.33,-.2,false),note=letter(p,-10.82,1.61,.2)
 note.scale.setScalar(.68)
 box(p,x,1.14,-.086,.13,2.28,.1,wood)
 sign(p,x,2.04,0,1.86,.51,'VERNAL','#284f56')
 sign(p,x,1.576,0,1.75,.36,'UTAH  •  1916','#672721')
 plane(p,x,1.01,.018,.714,.714,date)
 const rail=group(p,-.97,0,1.35),loco=train(rail)
 box(rail,1.36,.32,.02,.19,.61,1.78,red,.018,.01)
 const clerk=action(p,1.05,1.93,false,.69)
 const yard=group(p,4.46,0,1.43)
 let a=action(yard,0,0),m=brick(yard,0,1.6,.69)
 let pile=wall(yard,13,5,-2.45);pile.frustumCulled=false
 const plaque=group(yard,0,4.7,-2.01)
 sign(plaque,0,0,0,3.72,.68,'15,000 BRICKS','#5b2922')
 const desk=group(yard,0,0,0)
 box(desk,0,.57,1.06,3.61,1.14,1.28,walnut,.048,.016)
 box(desk,0,1.15,1.06,3.79,.092,1.4,oak,.022,.014)
 const quote=rule(yard,.27,1.74,.89,0)
 const coins=Array.from({length:12},(_,i)=>cyl(yard,-.86,1.24+i*.071,1.41,.256,.068,gold,.256,36,.006))
 const carrier=action(p,7.42,1.36,false),env=letter(p,0,0,0)
 const keys=[
 [beats[1].start,x,1.01,.018,.4704,0,0,0,.38],
 [3.76,x,1.49,.03,2.43,-.11,.025,.039,.36],
 [4.23,-10.56,2.38,-.88,5.78,-.208,.172,.012,.18],
 [4.61,-10.62,2.42,-1.02,5.71,-.143,.19,0,.27,-.77],
 [5.22,-11.23,2.12,-.10,2.85,.143,.08,-.047,.38],
 [5.78,-11.19,2.23,-.13,2.31,.219,.06,-.02,.46],
 [6.17,-10.71,2.12,-.02,3.71,.28,.093,.04,.35],
 [6.53,-8.98,2.03,.094,5.04,.21,.15,.03,.22],
 [7.34,-2.32,1.75,.63,4.91,.23,.16,-.049,.33],
 [7.82,-1.73,1.72,.7,4.38,.42,.092,-.015,.24],
 [8.32,-.63,1.16,1.02,3.77,.52,.155,.045,.36],
 [8.8,.32,.66,1.41,2.04,.324,.29,.018,.42],
 [9.12,.91,1.47,1.87,2.16,.004,.11,-.047,.31],
 [9.61,4.39,1.62,2.48,2.07,-.285,.22,-.072,.55],
 [10.03,4.46,1.97,1.94,2.71,-.23,.098,-.019,.41],
 [10.43,4.48,2.175,1.66,3.88,-.051,.071,.02,.31],
 [11.13,4.39,2.49,.99,5.84,.159,.17,.015,.19],
 [11.83,4.42,2.53,.71,5.73,.248,.215,0,.19],
 [12.42,4.48,2.06,1.99,3.27,.201,.099,.056,.36],
 [12.83,4.55,1.89,2.17,2.98,.06,.117,.021,.45],
 [13.51,4.72,1.75,2.33,2.14,-.221,.11,-.089,.38],
 [14.06,4.71,1.76,2.33,2.05,-.103,.05,-.06,.43],
 [14.53,4.39,1.84,2.37,3.17,.002,.126,-.108,.34],
 [14.88,4.23,2.03,2.14,3.53,.155,.145,-.121,.32],
 [15.54,4.15,2.016,1.94,3.43,.194,.082,-.038,.42,-.375],
 [16.04,4.41,2.129,1.62,3.275,.113,.064,0,.57,.18],
 [16.46,5.43,2.15,2.94,1.95,-.156,.048,.07,.53],
 [16.94,6.78,2.18,2.62,1.82,-.26,.11,.11,.61,-.168],
 [17.56,7.31,2.00,1.8,3.28,-.117,.075,.014,.45,.41],
 [18.15,7.23,2.06,1.71,2.83,.09,.046,-.018,.31],
 [18.51,6.99,1.67,2.073,1.04,.069,.02,-.019,.42],
 [beats[6].start,6.99,1.625,2.073,.298,0,0,0,.42]]
 return {keys,act(t){
   let n=smooth(t,5.23,5.92)
   note.rotation.z=.24+.11*sin(t*4)
   post.pose(t+.2,t<5.67?'tired':'grit',{lean:.045+.05*n,tilt:.086*sin(t*4),gaze:n,pop:.18*jump((t-5.66)*3),arms:[[-.64-.34*n,1.16+.64*n,.11],[.72,1.58,.47]]})
   loco(clamp((t-6.94)/2.32),t)
   let j=jump((t-8.48)*2.8)
   clerk.pose(t,t>8.29?'shock':'dead',{pop:.31*j,hop:.10*j,tilt:-.19,lean:.07,arms:[[-.79,1.47,.17],null]})
   const q=smooth(t,12.41,13.26),v=smooth(t,e.price-.11,e.price+.13)
   pile.count=11*Math.floor(13*smooth(t,10.12,11.26))
   plaque.scale.setScalar(pop((t-10.69)*3.1))
   const h=1.624+.069*sin(t*5)-.19*q
   m.position.set(-.89*q,h-.204*q,.7+.29*q)
   m.rotation.z=.059*sin(t*4)*(1-q)
   m.scale.setScalar(1-smooth(t,12.87,13.29));m.visible=t<13.29
   desk.position.y=-1.28*(1-q)
   quote.position.y=1.738-1.64*(1-q)
   quote.scale.setScalar(.705*q);quote.rotation.z=-.17+.12*q+.14*jump((t-e.price+.05)*3)
   coins.forEach((o,i)=>{const f=(t-e.coins[Math.floor(i/3)])/.21+1
    o.visible=f>0;o.position.y=1.233+i*.071+.79*(1-clamp(f))**2+.03*jump((f-1)*1.8);o.rotation.z=.72*(1-clamp(f))})
   const y=1.67+.11*sin(t*3)
   a.pose(t+.27,t<10.31?'sly':t<12.53?'happy':t<e.price?'dead':t<16.04?'shock':'sly',
    {lean:.085*sin(t*4)+.112*v,pop:.39*jump((t-e.price+.02)*2.62),hop:.156*jump((t-10.46)*2),
     tilt:.14-.22*q+.17*v,gaze:t<14.7?-1:1,arms:[[-.79-.742*q*(1-smooth(t,13.065,13.31))+.34*smooth(t,13.065,13.31),h+.23*q,1.155,-.19],[.79+.204*q,h+.19*q,1.165,.19]]})
   const f=smooth(t,15.89,17.59)
   const end=smooth(t,17.86,18.49)
   env.position.set(3.98+3.01*f,2.17-.452*f+.17*sin(PI*f),3.26-1.21*f)
   env.scale.setScalar(smooth(t,15.88,16.365));env.visible=t>15.88;env.rotation.z=.22*(1-end)+.09*sin(8*t)*(1-f)
   carrier.root.position.x=7.42+2.9*(1-smooth(t,13.91,16.612))
   carrier.pose(t+.06,'happy',{tilt:-.098,arms:[[-.903,1.58,.73],[.7+.18*sin(12*t),2.32,.16,.18]]})
 }}
}
