import {sin,cos,abs,pow,sides,white,gloss,fleece,rig,pear} from './rig.js'

// The orbit is inset into the head. Iris and lids follow its tangent.
function gaze({sculpt,joint},head,x,y,z,r,angle){
 const eyes=joint(0,y,z,head)
 for(const s of sides){
  const a=angle*s
  function layer(color,u,v,w,width,h,d,mat){
   sculpt(eyes,color,x*s+u*cos(a)+w*sin(a),y+v,z-u*sin(a)+w*cos(a),width,h,d,s*.12,0,a,null,20,mat)
  }
  if(angle>.7)layer(0xcbb29a,0,0,-.65,r*1.55,r*1.28,r*.58)
  layer(0x201a19,0,0,0,r*1.28,r*1.1,r*.6)
  layer(0x774926,0,0,r*.24,r,r*.94,r*.58,gloss)
  layer(0x100f12,0,.08*r,.54*r,.84*r,.8*r,r*.37,gloss)
  layer(0xfff9eb,-r*.28,r*.39,r*.85,r*.17,r*.13,r*.09)
 }
 return (t,phase)=>eyes.scale.y=1-.94*pow(Math.max(0,cos(t*1.64+phase)),154)
}

// Chengdu laid-back lounging panda leaning back casually on one arm while munching bamboo.
function panda(){
 const kit=rig('邦邦'),{body,joint,sculpt,coatShape,sweep,done}=kit
 const lounge=joint(0,22,0,body)
 lounge.rotation.set(-.32,0,-.09)
 const head=joint(0,61,8,lounge),arm=joint(-22,51,5,lounge),ears=[]
 const black=0x252326,coal=0x322f30,ivory=0xf1e8d6
 coatShape(lounge,(x,y,z)=>{
  const band=42+.12*z-.005*x*x+.7*sin(.8*x)*cos(y)
  return y>band?black:y<13?0xc1aa8a:ivory
 },0,35,-4,34,36,29,0,.12,0,(x,y,z)=>[x*(1-.18*y),Math.max(-.94,y),z*(1-.16*y)-.11*y],54)
 // Left hind leg stretched lazily forward; right hind leg bent comfortably.
 for(const s of sides){
  const stretched=s>0
  coatShape(lounge,black,s*(stretched?24:22),stretched?17:19,stretched?16:8,16,16,stretched?24:20,-s*.18,stretched?-.28:-.52,s*.18,pear)
  const fx=s*(stretched?29:24),fy=stretched?12:14,fz=stretched?41:29
  const foot=joint(fx,fy,fz,lounge)
  coatShape(foot,coal,fx,fy,fz,10.3,14.5,10.6,0,0,0,(x,y,z)=>[x*(1+.12*y),y,z*(1-.2*y)])
  sculpt(foot,0x514340,fx,fy-1,fz+9.2,6.6,5.7,2,0,0,0,(x,y,z)=>[x*(1+.25*y),y-.2*x*x,z])
  for(let j=-2;j<=2;j++){
   const x=fx+j*3.35,y=fy+8-j*j*.66
   sculpt(foot,black,x,y,fz+5.4,2.6,4.7,3,-j*.09)
   sculpt(foot,0x665855,x,y,fz+8,1.52,2,.79)
   sweep(foot,0x99836d,t=>.8*(1-t)+.04,[[x,y+2,fz+6],[x,y+3.1,fz+8],[x,y+2.85,fz+9]])
  }
  foot.rotation.set(stretched?.04:-.34,s*.24,-s*(stretched?.24:.44))
  const ear=joint(s*17,85,11,head);ears.push(ear)
  coatShape(ear,black,s*20,89,11,8.1,9.2,6,-.44*s)
  sculpt(ear,0x19181b,s*20,89,14.3,5.3,6.2,2.9,-.43*s)
 }
 const face=(x,y,z)=>{
  const h=y-71,u=abs(x)-13+.41*h
  const patch=(u/(6.4-.088*h))**2+(h/9.7)**2+.048*sin(1.7*x)*cos(y*1.5)
  return z>17&&patch<1?patch<.83?black:0x403835:y<65?0xeadcc4:white
 }
 coatShape(head,face,0,73,14,28.2,22.5,22,0,0,0,(x,y,z)=>{
  const nose=Math.exp(-x*x*9-(y+.38)**2*6)
  return [x*(1-.14*y-.04*cos(y*5)),y,z+Math.max(0,z)*.39*nose]
 },76)
 const blink=gaze(kit,head,10.2,73.2,34.7,1.95,.47)
 sculpt(head,0x211e1c,0,66.5,42.4,5.18,2.84,2.54,0,0,0,(x,y,z)=>[x*(1+.32*y),y+.13*x*x,z],24)
 for(const s of sides){
  sculpt(head,0x0e0d0e,s*2.6,66.25,44.44,1.39,.87,.57,s*.41,0,s*.35)
  sweep(head,0x392a22,.33,[[0,64.5,42],[0,61.5,39.2],[s*2,61.3,38.65],[s*5.5,60.3,35.5]])
 }
 // Left arm holds bamboo lazily across the chest; right arm props behind the hip on the grass.
 sweep(arm,black,t=>10.8-3.4*t,[[-21,51,3],[-31,41,14],[-29,39,28],[-18,45,36]],16,fleece)
 sweep(lounge,black,t=>11-2.5*t,[[21,50,1],[33,34,-4],[36,18,-10],[32,10,-12]],16,fleece)
 for(const [pivot,x,y,z] of [[arm,-16,46,37],[lounge,32,9,-12]]){
  coatShape(pivot,black,x,y,z,9.4,8.5,8.6,.28)
  for(let j=-2;j<=2;j++){
   const a=x+2.8*j,b=y-3.6+.9*j,c=z+4.9-.55*j*j
   sculpt(pivot,coal,a,b,c,2.6,3.9,3.1,.2)
   sweep(pivot,0x907a63,t=>.65*(1-t)+.06,[[a,b-1,c+1],[a+.7,b-2.5,c+2.6],[a+1,b-3.7,c+2.5]])
  }
 }
 sweep(arm,0x70833e,1.93,[[-34,21,40],[-16,44,39],[1,65,39]],12)
 for(let i=0;i<4;i++)sculpt(arm,i===3?0xead891:0xb3b66e,-33.5+11.5*i,22+14*i,40-i*.33,2.2,.72,2.2,-.68)
 sweep(arm,0x74863b,t=>.8-.71*t,[[-26,31,40],[-37,34,42],[-48,45,41]])
 for(const [x,y,a] of [[-42,44,.26],[-48,38,1.46],[-43,33,1.95],[-50,48,.71]]){
  sculpt(arm,0x6a8d42,x,y,42,2.4,10,.81,a,.13,0,(x,y,z)=>[x*(1-y*y),y,z-y*y*2])
 }
 return done((t,g=0)=>{
  const bite=pow(.5+.5*sin(1.41*t),2),chew=bite*cos(t*9.3)
  blink(t,2.2)
  head.rotation.set(.26+.045*bite+.021*chew-.14*g,-.12+.047*sin(.92*t)+.17*g,.11+.044*sin(1.2*t)-g*.12)
  arm.rotation.z=-.12*(1-bite)+.02*chew-.17*g
  arm.rotation.x=.058*(1-bite)+.013*chew
  ears[0].rotation.z=.14*pow(Math.max(0,sin(t*3)),14)
  ears[1].rotation.x=-g*.28
 })
}

// Alert upright periscope bunny standing on hind legs with tucked front paws and one half-flopped ear.
function bunny(){
 const kit=rig('小唯'),{body,joint,sculpt,coatShape,sweep,done}=kit
 const head=joint(0,62,8,body),ears=[],nose=joint(0,63,34,head)
 const paws=[joint(-8.5,48,11,body),joint(8.5,48,11,body)]
 const cream=0xf8edda,sable=0xc39e80
 // Upright pear-shaped torso leaning gently forward in alert periscope stance.
 coatShape(body,(_,y,z)=>z>8&&y<56?white:y>50&&z<-6?0xe5d2ba:cream,0,37,-2,19.5,29,19,0,.15,0,(x,y,z)=>[x*(1-.26*y),y,z*(1-.20*y)],44)
 // Fluffy round cotton tail resting low behind the rump.
 coatShape(body,white,0,15,-22,8.5,8.5,8.5,-.18,-.3)
 for(const s of sides){
  // Planted hind haunches and long flat hind feet supporting the upright body.
  coatShape(body,cream,s*12.5,18,-4,11.5,15.5,15,-s*.14,.25)
  coatShape(body,white,s*11.5,5,8,6.2,5,16.5,-s*.08,0,s*.16)
  // Cute tucked front paws held up near the chest.
  const fore=paws[s<0?0:1],x=s*8.5
  coatShape(fore,cream,x,45,14,4.8,9.5,5.2,-s*.24,.68,0)
  coatShape(fore,white,s*6.8,40,21.5,4.2,3.8,5.6,0,.35,-s*.22)
  for(let j=-1;j<=1;j++)sculpt(fore,cream,s*6.8+1.8*j,39.5,25.2-j*j*.5,1.6,2.1,2.5)
  const ear=joint(6.5*s,79,10,head);ears.push(ear)
  coatShape(ear,(x,y,z)=>{
   const a=x-6.5*s,b=(y-97)/20
   if(z>10&&a*a/22+b*b*1.3<1)return a*a/20+b*b*1.3>.8?0xedbbab:0xd29282
   return y>111?sable:cream
  },6.5*s,97,10,7,21,3.8,0,0,0,(x,y,z)=>[x*(1+.16*y),y,z-.64*Math.max(0,z)**4+.2*x*y*s],52)
 }
 coatShape(head,(x,y,z)=>z>15&&((abs(x)-11)**2/19+(y-73)**2/15)<1?white:y<64?white:cream,0,69,14,15.6,15.2,18.2,0,0,0,
 (x,y,z)=>[x*(1-.34*z-.11*y+.06*Math.exp(-10*(y+.34)**2)),y*(1-.16*z)-.22*z,z+.11*Math.max(0,z)*Math.exp(-x*x*7-(y+.12)**2*6)],52)
 const blink=gaze(kit,head,10.5,71.5,22.2,2.52,.85)
 for(const s of sides){
  sculpt(nose,white,3*s,61.6,31,4.1,3.15,3.55)
  sweep(nose,0x70453c,.21,[[0,64,34.8],[0,61.3,33.5],[s*1.8,60,33.2]])
  for(let j=-2;j<=2;j++)sweep(nose,0xb39983,t=>.15-.13*t,[[5*s,62+j*.57,32.5],[14*s,62+j*1.5,33.5-.54*j*j],[(23-j*j)*s,61+j*3,29.5+j]],4)
 }
 sculpt(nose,0xb9695a,0,64,34,2.38,1.45,1.48,0,0,0,(x,y,z)=>[x*(1+.5*y),y,z])
 return done((t,g=0)=>{
  const sniff=sin(17*t)*(.58+.42*cos(2*t)),hop=sin(t*2.4)*.025+g*.08
  blink(t,1.5)
  body.rotation.x=hop
  head.rotation.set(.06+.03*cos(3*t)+.016*sniff-.15*g,.18+.13*sin(t*1.38)+.26*g,.13+.05*sin(t*2)+.1*g)
  nose.position.y=1+.54*sniff
  paws[0].rotation.x=-.12+.14*sin(t*4.2)-g*.35*sin(t*10)
  paws[1].rotation.x=-.12-.14*sin(t*4.2)-g*.35*cos(t*10)
  // Left ear perked tall, right ear playfully half-flopped to the side.
  ears[0].rotation.set(-.08+.08*cos(1.7*t)+.24*g,-.22,.16+.14*pow(Math.max(0,sin(t*2)),7))
  ears[1].rotation.set(.26+.11*sin(t*1.33)-.26*g,.34,-.56-.18*pow(Math.max(0,sin(t*3.2)),12))
 })
}
export {panda,bunny}
