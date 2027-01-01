import * as T from 'three'
import {tau,sin,cos,abs,pow,sides,V,C,ink,white,pink,honey,fur,plush,gloss,fleece,rig,pear,cheek} from './rig.js'
import {panda,bunny} from './burrow.js'
import {feline} from './cats.js'
function peanut(){
 const {body,joint,sculpt,sweep,lathe,hoop,eyes,done}=rig('花生米')
 const hat=joint(0,70,0),purse=joint(-14,32,19),arm=joint(-18,44,0)
 const sand=0xe9ac55, blue=0x4489a8,straw=0xffce66
 const contour=[[0,9],[9,10],[17,13],[21,19],[23,27],[22,34],[19,40],[17,45],[18,50],[20,56],[20,65],[17,71],[9,75],[0,76]]
 lathe(body,(x,y,z)=>z>7&&y>50?0xf7c677:sand,contour,.89)
 for(let i=0;i<15;i++){
  const a=i*tau/15
  const pts=contour.slice(1,cos(a)>.35?9:-1).map(([r,y],j)=>[r*sin(a+.035*sin(j*4)),y,r*.89*cos(a+.035*sin(j*4))])
  sweep(body,0xfad28c,.56,pts,5)
 }
 for(const [r,y] of contour.slice(2,9))hoop(body,0xf7c87a,y,r,.49,.89)
 for(const s of sides){
  // Jaunty mid-step stance: left foot stepped forward, right planted back.
  const fz=s<0?6.5:-4.5,fy=s<0?7.2:6,fp=s<0?-.22:.1
  sculpt(body,0x804320,s*10,fy,fz,8.2,6,11,0,fp,s*.16)
  sculpt(body,0xdeb56d,s*10,fy-2,fz,8.4,2.6,11.3,0,fp,s*.16)
  sculpt(body,pink,s*12,55,14,3.2,1.7,1.1,0,0,s*.56)
  sculpt(s<0?arm:body,sand,s*23,s<0?52:39,s<0?4:1,5.7,11.2,6.3,s<0?1.08:.48,s<0?-.28:0,0,pear)
 }
 const blink=eyes(body,8,60,16.5,2.35)
 sweep(body,ink,.66,[[-5,55,17.1],[0,53,17.1],[5,55,17.1]])
 lathe(hat,0xe6a334,[[0,70],[21,69],[30,68],[32,69],[29,71],[21,74],[19,76],[18,83],[15,88],[10,91],[0,92]])
 for(const [y,r] of [[69,32],[71,29],[72,26.3],[73,23.6],[74,21],[80,18.57],[82,18.2],[84,17.67],[86,16.6],[88,15],[90,12],[91,9],[92,5]])hoop(hat,straw,y,r,.55)
 lathe(hat,0xb43a26,[[19.5,75.5],[19.8,76],[19.1,79],[18.3,79.4]])
 for(let i=0;i<5;i++)sculpt(hat,white,13+3*cos(i*tau/5),78+3*sin(i*tau/5),15.7,2.3)
 sculpt(hat,honey,13,78,17.6,2.5)
 sweep(body,blue,1.4,[[17,50,1],[14,47,12],[0,38,19],[-15,28,20]])
 sculpt(purse,blue,-17,29,17,11,10,6,-.24)
 for(let i=0;i<5;i++)sculpt(purse,honey,-17+4*cos(i*tau/5),29+4*sin(i*tau/5),22.4,2.4,2.4,1.8)
 sculpt(purse,0xda6721,-17,29,23.6,2.4)
 return done((t,g=0)=>{
  blink(t,1.4)
  body.rotation.set(.05,-.18+.04*sin(t*1.4),.08+.03*sin(t*2.2))
  hat.rotation.z=-.14+.055*sin(2*t)-g*.17
  hat.rotation.x=-.09*g+.032*cos(1.4*t)
  arm.rotation.z=.22+.18*cos(3*t)+g*(.42+.24*cos(10*t))
  purse.rotation.z=.14+.24*sin(t*2.7)+g*.32
 })
}
function tankard(){
 const {body,joint,sculpt,sweep,lathe,hoop,eyes,done}=rig('凯文')
 const foam=joint(0,70,0),bubbles=[]
 const pale=0xfaf3d9,glass=0x93c4bd
 sweep(body,glass,5.2,[[24,65,0],[44,62,0],[48,50,0],[44,29,0],[24,22,0]],14)
 sweep(body,0xe4fff7,1.13,[[27,67,4],[46,62,4],[49,48,4],[44,29,4],[28,25,4]])
 lathe(body,glass,[[0,0],[25,0],[29,2],[29,7],[26,11],[0,11]],1,40,gloss)
 lathe(body,(_,y)=>C(0xbb4f0a).lerp(C(0xffbf31),.5+.49*cos((y-41)*.068)),[[0,7],[24,7],[27,13],[27,65],[27.5,73],[0,74]],1,40,gloss)
 hoop(body,0xe6fff9,5,29,.84)
 hoop(body,pale,72,28,2)
 for(let i=0;i<16;i++){
  const a=i*tau/16
  sculpt(body,0xffcd64,25.7*sin(a),20,25.7*cos(a),2.2,11,2.2,0,0,0,null,12,gloss)
 }
 for(const s of sides){
  sweep(body,0xffebc0,t=>1.2*sin(t*3)+.05,[[s*22,14,16],[s*22,42,16.5],[s*22,69,17]])
  sculpt(body,pink,s*15,39,22.8,3.7,2,1.6)
 }
 const blink=eyes(body,10.7,45,25.5,2.93)
 sweep(body,ink,.78,[[-5,40,26.8],[0,37.5,27.2],[5,40,26.8]])
 sculpt(foam,pale,0,74,0,32,11,30,0,0,0,(x,y,z)=>{
  const k=1+.083*sin(11*x+z)*cos(9*z)*sin(5*y+4*z)
  return [k*x,k*y,k*z]
 },42)
 for(const [x,y,z,r] of [[-16,79,7,13],[1,85,2,14],[17,81,-6,12],[14,78,13,12],[-3,78,18,11],[-15,70,21,8],[22,72,15,10]])sculpt(foam,pale,x,y,z,r)
 sculpt(foam,pale,-16,62,22,5,11,5,0,0,0,pear)
 sculpt(foam,pale,-9,64,26,3,5,3)
 for(let j=0;j<3;j++){
  const group=joint(0,44,0);bubbles.push(group)
  for(let i=0;i<6;i++){
   const a=(i+.65)*tau/6+j*.08
   sculpt(group,0xffe998,27.2*sin(a),44+5*sin(81*i+62*j),27.2*cos(a),.78+.48*cos(3*i+j))
  }
 }
 return done((t,g=0)=>{
  blink(t,3.3)
  // Jolly cheers-clink lean toward the red plastic stool and courtyard.
  body.rotation.set(.04,.22,.16+.035*sin(t*2.1)+g*.14*sin(t*7))
  foam.scale.y=1+.055*sin(3*t)+.24*g
  foam.rotation.z=-.08+.04*cos(t*2.44)-.11*g
  bubbles.forEach((b,i)=>{
   const a=(t*.47+i/3)%1;b.position.y=15+a*53
   b.scale.y=sin(a*Math.PI)
  })
 })
}
export function residentsPartA(){
 return [feline(true),tankard(),bunny()]
}
export function residentsPartB(){
 return [panda(),peanut(),feline(false)]
}
export function residents(){
 return [...residentsPartA(),...residentsPartB()]
}
