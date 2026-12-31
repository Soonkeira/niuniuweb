import * as T from 'three'
import {tau,sin,cos,pow,sides,V,C,ink,gloss,plush,rig} from './rig.js'

// Luminous amber-jade veined cicada wing membrane so it stands out sharply on dark bark.
function wingMaterial(){
 const w=256,h=128,c=document.createElement('canvas')
 c.width=w;c.height=h
 const x=c.getContext('2d')
 x.clearRect(0,0,w,h)
 const grad=x.createLinearGradient(0,h*.5,w,h*.5)
 grad.addColorStop(0,'rgba(224,186,74,0.92)')
 grad.addColorStop(.28,'rgba(176,222,148,0.68)')
 grad.addColorStop(.75,'rgba(232,245,204,0.52)')
 grad.addColorStop(1,'rgba(248,242,212,0.34)')
 x.beginPath()
 x.moveTo(8,h*.56)
 x.bezierCurveTo(w*.18,h*.12,w*.68,h*.06,w*.96,h*.36)
 x.bezierCurveTo(w*.99,h*.58,w*.76,h*.90,w*.34,h*.86)
 x.bezierCurveTo(w*.16,h*.84,w*.06,h*.72,8,h*.56)
 x.closePath()
 x.fillStyle=grad;x.fill()
 // Crisp golden-amber leading costal margin and rich venation cells.
 x.strokeStyle='rgba(238,194,68,0.96)';x.lineWidth=5.2;x.lineCap='round'
 x.beginPath();x.moveTo(8,h*.54);x.bezierCurveTo(w*.22,h*.14,w*.66,h*.10,w*.94,h*.36);x.stroke()
 x.strokeStyle='rgba(68,94,42,0.84)';x.lineWidth=2.3
 const veins=[
  [[14,h*.56],[w*.42,h*.38],[w*.74,h*.33],[w*.92,h*.42]],
  [[18,h*.60],[w*.46,h*.52],[w*.76,h*.52],[w*.90,h*.58]],
  [[24,h*.66],[w*.48,h*.68],[w*.72,h*.70],[w*.84,h*.72]],
  [[w*.38,h*.41],[w*.56,h*.24],[w*.80,h*.25]],
  [[w*.52,h*.53],[w*.64,h*.66],[w*.76,h*.76]]
 ]
 for(const pts of veins){
  x.beginPath();x.moveTo(...pts[0])
  for(let i=1;i<pts.length;i++)x.lineTo(...pts[i])
  x.stroke()
 }
 x.strokeStyle='rgba(76,104,48,0.72)';x.lineWidth=1.7
 for(const [ax,ay,bx,by] of [[.54,.36,.58,.52],[.68,.34,.70,.52],[.64,.52,.60,.69],[.78,.42,.74,.68]]){
  x.beginPath();x.moveTo(w*ax,h*ay);x.lineTo(w*bx,h*by);x.stroke()
 }
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return new T.MeshStandardMaterial({map:tex,transparent:true,opacity:.95,roughness:.18,metalness:.14,emissive:0x2b3d18,emissiveIntensity:.28,side:T.DoubleSide,depthWrite:false})
}

// Vibrant jade-and-gold summer cicada clinging prominently to the sunlit trunk with half-spread singing wings.
export function cicada(){
 const {body,joint,sculpt,sweep,done}=rig('知了')
 const jade=0x489a56,jadeBright=0x6cc26e,gold=0xf2cb5c,amber=0xc8581d,olive=0x2e6438
 // Thorax, bright golden collar and sunlit emerald shell.
 sculpt(body,(x,y,z)=>y>56&&y<66&&z>1?gold:z>3?jadeBright:jade,0,50,2,14.5,19.5,11,0,0,0,(x,y,z)=>[x*(1-.08*y),y,z*(1+.12*y)],28,gloss)
 sculpt(body,gold,0,67.5,4.2,14.4,6.4,8.6,0,-.12,0,null,20,gloss)
 // Broad head and bright amber-gold side compound eyes with crisp specular dots.
 sculpt(body,jade,0,75.5,3.8,15.5,6.8,8,0,.1,0,null,22,gloss)
 for(const s of sides){
  sculpt(body,amber,s*14.4,76.5,5.2,4.6,5.2,4.8,0,0,s*.28,null,18,gloss)
  sculpt(body,0xfff2cc,s*15.9,78.2,8.4,1.2,1.5,.75,0,0,s*.25,null,10,gloss)
  sweep(body,0x493518,t=>.55*(1-t)+.15,[[s*6,80,8.8],[s*13,85,12],[s*20,89,11.5]],5)
 }
 // Three glowing amber ocelli on the forehead.
 for(const [ox,oy] of [[-2.7,78],[0,80],[2.7,78]])sculpt(body,0xffc94d,ox,oy,11.2,1.15,1.15,.75,0,0,0,null,8,gloss)
 // Segmented emerald-gold tapered abdomen.
 sculpt(body,(x,y,z)=>sin(y*.68)>.38?gold:z>2?jadeBright:olive,0,25,1.5,13,21.5,10,0,.06,0,(x,y,z)=>[x*(.62+.42*y),y,z*(.58+.44*y)],26,gloss)
 // Six jointed dark-olive legs clutching firmly onto the bark.
 for(const s of sides){
  for(const [ly,midX,footX,footY] of [[62,15,21,-6],[48,18,24,-8],[33,16,22,-7]]){
   sweep(body,0x334722,t=>1.65-.6*t,[[s*8.5,ly,1],[s*midX,ly+footY*.35,4.5],[s*footX,ly+footY,-7]],6)
  }
 }
 // Half-spread singing wings angled outward so the luminous veined silhouette pops from afar.
 const wingMat=wingMaterial()
 const wings=[]
 for(const s of sides){
  const pivot=joint(s*10,59,10,body)
  const g=new T.PlaneGeometry(66,28,6,3)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const px=p.getX(i)+33,py=p.getY(i),u=px/66
   const camber=3.8*sin(Math.PI*u)*(1-.3*(py/14)**2)
   p.setXYZ(i,px,py,camber)
  }
  g.computeVertexNormals()
  const mesh=new T.Mesh(g,wingMat)
  mesh.rotation.order='YXZ'
  mesh.rotation.set(s*.36,-s*.54,-Math.PI/2+s*.44)
  pivot.add(mesh)
  wings.push({pivot,s})
 }
 return done((t,g=0)=>{
  const buzz=g>0?sin(t*58)*(.14+.24*g):sin(t*22)*pow(Math.max(0,sin(t*1.15)),14)*.09
  body.scale.z=1+.022*sin(t*3.2)+.035*g*sin(t*28)
  for(const {pivot,s} of wings){
   pivot.rotation.y=s*(.03*sin(t*2.1)+buzz)
   pivot.rotation.z=s*(.02*sin(t*1.7)+buzz*.6)
  }
 })
}

// Classic Chinese stackable red polypropylene street stool with oval center finger hole.
export function stool(){
 const {body,sculpt,sweep,done}=rig('红塑料凳')
 const red=0xcf2b22,redHi=0xdc372c,redDeep=0x9d1c16,footDark=0x461917
 const plastic=new T.MeshStandardMaterial({vertexColors:true,roughness:.36,metalness:.04})
 const holeMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.02})
 const topShape=(x,y,z)=>{
  const ax=Math.abs(x),az=Math.abs(z)
  const sq=Math.pow(ax**4+az**4+1e-4,.25)
  const k=sq>1e-3?Math.min(1.18,1/Math.max(.85,sq)):1
  return [x*k,y*(y>0?.55:1.15),z*k]
 }
 sculpt(body,(x,y,z)=>y>53.5?redHi:y<49.5?redDeep:red,0,52.5,0,22,4.4,22,0,0,0,topShape,32,plastic)
 const skirt=[]
 for(let i=0;i<=32;i++){
  const a=tau*i/32,cx=cos(a),sz=sin(a)
  const s=1/Math.pow(Math.abs(cx)**4+Math.abs(sz)**4,.25)
  skirt.push([cx*s*21.8,48.8,sz*s*21.8])
 }
 sweep(body,redDeep,1.65,skirt,8,plastic)
 sculpt(body,0x2a0f0e,0,54.85,0,5.2,.85,2.55,0,0,0,null,16,holeMat)
 const lip=[]
 for(let i=0;i<=24;i++){
  const a=tau*i/24
  lip.push([5.45*cos(a),54.9,2.75*sin(a)])
 }
 sweep(body,redHi,.68,lip,6,plastic)
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
 for(const [sx,sz] of corners){
  sweep(body,(x,y)=>y<4?footDark:y>42?redDeep:red,t=>3.35-1.1*t,[[sx*16.2,49,sz*16.2],[sx*19.2,26,sz*19.2],[sx*22.6,1.2,sz*22.6]],8,plastic)
  sweep(body,redDeep,t=>1.55-.45*t,[[sx*13.8,48.2,sz*13.8],[sx*17.2,26,sz*17.2],[sx*20.5,3,sz*20.5]],6,plastic)
  sculpt(body,footDark,sx*22.6,1.1,sz*22.6,2.45,1.2,2.45,0,0,0,null,10,plastic)
 }
 for(let i=0;i<4;i++){
  const [ax,az]=corners[i],[bx,bz]=corners[(i+1)%4]
  sweep(body,redDeep,1.35,[[ax*20.2,17.5,az*20.2],[(ax+bx)*10.1,18.2,(az+bz)*10.1],[bx*20.2,17.5,bz*20.2]],6,plastic)
 }
 return done((t,g=0)=>{
  const rock=g>0?sin(t*13.5)*g*.095:.004*sin(t*1.4)
  body.rotation.z=rock
  body.rotation.x=g>0?cos(t*9.5)*g*.04:0
 })
}
