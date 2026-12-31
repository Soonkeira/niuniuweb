import {sin,cos,abs,sides,ink,white,gloss,fleece,rig} from './rig.js'

export function feline(tiger){
 const {body,joint,sculpt,coatShape,sweep,done}=rig(tiger?'乔乔':'了了')
 const ochre=tiger?0xd68a40:0xfaf7f1,cream=tiger?0xffebcc:0xfffdf9,dark=0x30231e
 const id=(x,y,z)=>[x,y,z]
 // Narrow broken bars wrap around the ribs and split into shorter forks.
 function hide(x,y,z){
  if(!tiger)return cream
  const u=abs(x),v=y+.32*z+.092*u+1.5*sin(z*.19+x*.18)+.58*sin(.33*x-y*.34)
  if(y<24&&z>10&&u<12+.14*y)return cream
  const stripe=Math.sin(v*.76+.32*sin(.63*z))
  if(stripe>.64+.22*sin(z*.14+v*.13)||stripe<-.92-.115*cos(.19*y+z*.32))return dark
  return z>12+.22*u?0xedb56a:ochre
 }
 const ears=[]
 let raisedPaw=null,tail
 if(tiger){
  // Regal lounging sphinx pose: low relaxed flanks, one front paw reached forward, the other tucked across.
  coatShape(body,hide,0,22,-16,22,19,32,0,.12,0,(x,y,z)=>[x*(1-.12*y),y,z*(1-.06*y)],52)
  coatShape(body,hide,0,28,12,21,21,23,0,-.08,0,(x,y,z)=>[x*(1-.10*y),y,z*(1-.06*y)],48)
  coatShape(body,hide,0,43,21,14,14,14,0,.28,0,id,32)
  coatShape(body,cream,0,20,21,12,13,13,0,.16,0,(x,y,z)=>[x*(1-.08*y),y,z],32)
  tail=joint(0,11,-42,body)
  const path=[[0,11,-42],[-18,7,-46],[-36,6,-32],[-43,8,-9],[-45,14,9],[-41,22,14]]
  sweep(tail,(x,y,z)=>x<-40||sin((z-x)*.73)>.2?dark:ochre,t=>4.4-1.5*t**5,path,14,fleece)
  sculpt(tail,dark,...path.at(-1),2.9)
  // Folded hind haunches resting comfortably along the ground.
  for(const s of sides){
   coatShape(body,hide,s*19,16,-20,13.5,15,21,-s*.18,.12,0,id,42)
   coatShape(body,hide,s*22,9,-4,7.5,8.5,14,s*.12,-.18,0,id,32)
   sculpt(body,0xf6d297,s*22,4.5,6,6.8,4.2,9.5,0,0,s*.18)
  }
  // Left front leg stretched proudly forward; right front leg curved casually inward.
  coatShape(body,hide,13.5,26,15,10.5,14,13,-.12,.16,0,id,32)
  sweep(body,hide,t=>8.8-2.4*t,[[14,25,16],[14.5,13,29],[13,6.4,45.5]],16,fleece)
  sculpt(body,0xf6d297,12.5,5,46.8,7.6,4.9,10.2,0,.05,.08)
  for(let i=0;i<4;i++)sculpt(body,0xf9dbac,12.5+(i-1.5)*3.4,3.5,53-.6*(i-1.5)**2,2.7,3.4,4.4,0,0,.07*(i-1.5))

  coatShape(body,hide,-13.5,26,14,10.5,14,13,.12,.16,0,id,32)
  sweep(body,hide,t=>8.8-2.4*t,[[-14,25,15],[-13.5,13,25],[-4.2,6.4,38.2]],16,fleece)
  sculpt(body,0xf6d297,-2.2,5,39.2,7.4,4.9,9.8,0,.05,-.52)
  for(let i=0;i<4;i++)sculpt(body,0xf9dbac,-2.2+(i-1.5)*3.1*cos(.52),3.5,43.2+(i-1.5)*3.1*sin(.52),2.6,3.3,4.2,0,0,-.52+.07*(i-1.5))
 }else{
  // Poised 3/4 seated cat with raised curled right paw (beckoning/grooming) and high S-curved tail.
  coatShape(body,ochre,0,35,-7,16,32,17,0,.44,0,(x,y,z)=>[x*(1-.14*y),y,z*(1-.07*y)],52)
  coatShape(body,ochre,0,50,5.5,14,20,14.5,0,.24,0,(x,y,z)=>[x*(1-.11*y),y,z*(1-.08*y)],48)
  coatShape(body,ochre,0,59,9.5,9.8,9.5,9.5,0,.12,0,id,32)
  coatShape(body,cream,0,44,10.2,9.6,14.5,7.2,0,.14,0,(x,y,z)=>[x*(1-.08*y),y,z*(1-.10*y)],36)
  tail=joint(0,8,-20,body)
  const path=[[0,8,-20],[14,12,-24],[22,23,-21],[21,37,-15],[15,49,-11],[18,58,-8]]
  sweep(tail,ochre,t=>3.5-1.15*t**2,path,14,fleece)
  sculpt(tail,cream,...path.at(-1),2.35)
  for(const s of sides){
   const w=9.4,L=4.5,a=s*w
   coatShape(body,ochre,a,18,-10,w*.94,16,17,-.13*s,.28,0,id,46)
   coatShape(body,ochre,s*12,13,-1,L*1.2,10.5,11.5,.09*s,-.58,0,id,46)
   sculpt(body,cream,s*11.5,4,5.5,L,4.1,8)
   coatShape(body,ochre,s*10.2,43,7.5,6.2,10.8,7.2,-s*.14,.18,0,id,32)
  }
  // Left foreleg planted gracefully on the ground.
  const L=4.5,b=5.8,z=21.2
  coatShape(body,ochre,b,28.5,0,L,24.5,1,0,0,0,(u,v,h)=>{
   const girth=(1.22+.42*v+.12*sin(5*v))/Math.sqrt(1-.84*v*v)
   const reach=7+(z-7)*(.5-.5*v)**1.45
   const tuck=3.6*(.5+.5*v)
   return [u*girth+tuck/L,v,reach+L*1.06*h*girth]
  },48)
  sculpt(body,cream,b,4.8,z,L*1.1,4.8,1.46*L,0,.1,.08)
  for(let i=0;i<4;i++)sculpt(body,cream,b+(i-1.5)*L*.48,3.4,z+L*(.86-.105*(i-1.5)**2),.39*L,3.4,.66*L,0,0,.07*(i-1.5))
  // Right foreleg lifted in a playful curled cat-wave near her cheek and bell.
  raisedPaw=joint(-9.5,43,8,body)
  sweep(raisedPaw,ochre,t=>5.4-1.4*t,[[-9.5,43,8],[-13.5,38,17],[-11.5,49,22.5],[-9.8,55,21.5]],14,fleece)
  sculpt(raisedPaw,cream,-9.6,56.5,21.5,4.8,4.6,4.2,.18,-.22,.25)
  sculpt(raisedPaw,0xe6a5a2,-9.6,56.2,24.7,2.4,2.1,1.1)
  for(let i=0;i<3;i++)sculpt(raisedPaw,0xe8a9a6,-9.6+(i-1)*2.1,58.6-Math.abs(i-1)*.5,24.5,.95,1.05,.7)
  // Crimson silk collar and petite brass bell for Liaoliao.
  const collar=[]
  for(let i=0;i<=28;i++){
   const ang=2*Math.PI*i/28
   collar.push([10.4*sin(ang),56.4-2.4*cos(ang),9.4+9.8*cos(ang)])
  }
  sweep(body,0xb43025,.92,collar,10)
  sculpt(body,0xdca13b,0,52.2,19.1,3.1,3.1,3.1,0,0,0,id,18,gloss)
  sculpt(body,0x6e471a,0,50.5,21.1,1.3,.55,.8)
  sculpt(body,0x553612,0,50.2,21.5,.6,.6,.55)
 }
 const Y=tiger?56:67,Z=tiger?26:13,W=tiger?21.5:15.4,H=tiger?18:13.4,D=tiger?20:14.2
 const head=joint(0,Y-9,Z-5,body)
 function markings(x,y,z){
  const u=abs(x)/W,v=(y-Y)/H,w=(z-Z)/D
  const line=v+.03*sin(14*u+v*5)+.016*cos(27*u+v*9)+(x<0?.027:-.01)
  if(w<.24)return hide(x,y,z)
  if(v<-.47+.35*u||u>.68&&v<.14){
   if(u>.58&&v>-.47&&sin(23*(line-.47*u))>.58+.28*cos(u*14))return dark
   return cream
  }
  if(u>.51&&abs(line-.42*u+.28)<.047)return dark
  if(((u-.422)/.26)**2+((v-.21-.36*(u-.422)+.027*sin(20*u))/.111)**2<1)return cream
  if(u<.58&&v>.23+.31*u){
   if(u<.029+.018*cos(v*23)&&v>.42||sin(30*(line+.35*u-.91*u*u))>.43+.58*u)return dark
  }
  if(u>.56&&sin(25*(line-.72*u))>.5+.3*sin(11*u))return dark
  if(v<.01&&u>.27&&u<.62)return cream
  return v>.1?ochre:0xe69f52
 }
 coatShape(head,tiger?markings:ochre,0,Y,Z,W,H,D,0,0,0,(x,y,z)=>[x*(1-.08*y-.12*y*y+(tiger?0:.08*Math.exp(-8*(y+.24)**2))),y,z*(1-.07*y-.08*x*x)],72)
 const eyes=joint(0,Y+.04*H,Z,head)
 for(const s of sides){
  const ear=joint(s*.69*W,Y+.56*H,Z,head)
  ears.push(ear)
  const ey=Y+(tiger?.66:.76)*H,ex=s*W*(tiger?.783:.715)
  const earShape=(x,y,z)=>[x*(1-(tiger?.16:.72)*y),y,z*(1-.38*y)]
  sculpt(ear,tiger?dark:ochre,ex,ey,Z,W*.347,H*(tiger?.41:.74),D*.24,-s*.29,0,s*.33,earShape,28)
  sculpt(ear,tiger?0x895644:0xe6b1a8,ex+s*1.1,ey,Z+D*.095,W*.26,H*(tiger?.29:.62),D*.18,-s*.29,0,s*.33,earShape,26)
  if(tiger)sculpt(ear,cream,ex,ey+1,Z-4.2,3.3,3,1.2)
  for(let i=0;i<5;i++){
   const x=ex+s*(i-2)*.88
   sweep(ear,cream,t=>.36*(1-t),[[x,ey-3,Z+4],[x+s*.4,ey-1,Z+4.5],[x+s*1.5,ey+.1+i%3,Z+4]])
  }
  if(tiger){
   coatShape(head,markings,s*14.3,Y-5.5,Z+5,6.4,10.2,7,-s*.16,-.14,0,(x,y,z)=>[x*(1+.39*y),y,z],50)
   for(let i=0;i<5;i++)sweep(head,cream,t=>2.18*(1-t),[[s*(19-i*.83),Y-4-i,Z+9],[s*(21-i*.8),Y-7-i*1.34,Z+9],[s*(22.5-i*.92),Y-8-i*1.85,Z+8]],9,fleece)
  }
  const x=s*(tiger?.398:.382)*W,y=Y+(tiger?.048:.035)*H,z=Z+D*(tiger?.89:.86),r=tiger?2.56:2.38
  const almond=(x,y,z)=>[x,y*(1-(tiger?.46:.34)*x*x),z]
  const rim=tiger?ink:0x3c2c28
  sculpt(eyes,rim,x,y,z,r*(tiger?1.16:1.12),r*(tiger?.86:.88),r*.56,(tiger?.14:.08)*s,0,s*(tiger?.36:.31),almond,26)
  sculpt(eyes,tiger?0xd59634:0x5d9d8b,x+.12*s,y-.06,z+.36,r*(tiger?.98:.96),r*(tiger?.75:.80),r*.56,(tiger?.14:.08)*s,0,s*(tiger?.36:.31),almond,28,gloss)
  sculpt(eyes,0x161113,x+s*(tiger?.42:.2),y-.04,z+(tiger?1.08:.98),tiger?1.24:1.12,tiger?1.66:1.58,tiger?.68:.62,0,0,s*(tiger?.36:.27),id,18,gloss)
  sculpt(eyes,0xffffff,x+s*(tiger?.36:.14)-.5,y+.54,z+(tiger?1.64:1.50),.44)
  sculpt(eyes,0xfff3d8,x+s*(tiger?.28:.12)+.45,y-.5,z+(tiger?1.56:1.44),.2)
  sweep(eyes,rim,t=>(tiger?.18:.13)+(tiger?.16:.13)*sin(Math.PI*t),[[x-s*r*1.12,y-.5,z+.7],[x-s*r*.42,y+1.52,z+1.05],[x+s*r*.35,y+1.75,z+.62],[x+s*r*1.16,y+.65,z-.7]])
 }
 const nose=Z+D*1.24,ny=Y-H*.31
 sculpt(head,tiger?0xe49c55:ochre,0,Y-.15*H,Z+D*.947,W*.221,H*.39,D*.258,0,-.4,0,(x,y,z)=>[x*(1-.24*y),y,z],28)
 sculpt(head,cream,0,ny-H*.36,nose-D*.21,W*.31,H*.2,D*.24)
 for(const s of sides){
  const x=W*.21*s,y=ny-H*.16,z=nose-D*.156
  sculpt(head,cream,x,y,z,W*.294,H*.224,D*.24,.17*s,0,0,id,26)
  for(let i=0;i<8;i++){
   const X=x+s*(i%4)*W*.049,B=y+(i<4?.75:-.71),A=z+D*(.232-.009*(i%4)**2)
   sculpt(head,tiger?0x56321f:0xb99889,X,B,A,.29)
   if(i%2===1)sweep(head,white,t=>.114-.091*t,[[X,B,A],[X+s*6,B+.7,A+1],[X+s*14,B+1-.28*i,A+1],[X+s*W*1.13,B+2-i,A-3]],5)
  }
 }
 const leather=(x,y,z)=>[x*(.93+.5*y),y,z]
 sculpt(head,ink,0,ny,nose,W*.181,H*.12,D*.114,0,0,0,leather,24)
 sculpt(head,tiger?0xa65e52:0xe59a98,0,ny+.52,nose+.51,W*.16,H*.102,D*.108,0,0,0,leather,24)
 sweep(head,ink,.24,[[0,ny-.8,nose+.6],[0,ny-2,nose+.2],[0,ny-4,nose-.3]])
 return done((t,g=0)=>{
  head.rotation.y=(tiger?-.24:.26)+.12*sin(t*.58)+g*(tiger?.22:-.2)
  head.rotation.x=(tiger?.04:-.08)+.034*sin(1.5*t)-g*.16
  head.rotation.z=.027*sin(.93*t)+(tiger?-.05:.14)
  eyes.scale.y=1-.97*Math.pow(Math.max(0,cos(t*1.32+(tiger?1:2.7))),305)
  ears.forEach((o,i)=>o.rotation.z=.32*(i?1:-1)*Math.pow(Math.max(0,cos(t*(i?1.5:1.13)+i*3)),45))
  if(raisedPaw){
   raisedPaw.rotation.z=.12*sin(t*2.4)+g*.28*sin(t*8)
   raisedPaw.rotation.x=-.08*sin(t*1.8)-g*.18
  }
  tail.rotation.y=(tiger?.11:.09)*sin(t*1.1)
  tail.rotation.z=tiger?0:.08*cos(t*1.3)
  body.scale.y=1+.005*sin(1.98*t)
 })
}
