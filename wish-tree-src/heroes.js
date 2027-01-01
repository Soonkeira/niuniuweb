import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const {sin,cos,PI,pow}=Math, tau=PI*2, sides=[-1,1]
const vec=(...v)=>new T.Vector3(...v)
const C=hex=>new T.Color(hex)
const fur=new T.MeshStandardMaterial({vertexColors:true,roughness:.83})
const fleece=fur.clone()
fleece.userData.coat=true
const enamel=new T.MeshStandardMaterial({vertexColors:true,roughness:.27,metalness:.14,side:T.DoubleSide})
const lens=enamel.clone()
lens.customProgramCacheKey=()=>'hero-lens'
lens.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 r=reflect(-normalize(vViewPosition),normal);
    float band = smoothstep(.01,.46,r.y)*(1.-smoothstep(.46,1.,r.y));
    float glint=pow(max(0.,dot(r,normalize(vec3(-.76,.56,.37)))),48.);
    float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=vec3(.029,.105,.157)*(band+fres)+vec3(.94,.87,.66)*glint*.7;
    #include <opaque_fragment>
  `)
}
function sculpt(){
 const root=new T.Group(),batches=new Map()
 function hinge(parent,x,y,z){
  const o=new T.Group();parent.add(o);o.position.set(x,y,z);return o
 }
 const stage=hinge(root,0,0,0)
 function add(part,g,color,m=fur){
  if(!batches.has(part))batches.set(part,new Map())
  const group=batches.get(part)
  if(!group.has(m))group.set(m,[])
  g.deleteAttribute('uv')
  const pos=g.attributes.position,colors=[]
  g.computeBoundingBox()
  const lo=g.boundingBox.min.y,h=g.boundingBox.max.y-lo||1
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   const tint=C(typeof color==='function'?color(x,y,z,i):color)
   tint.multiplyScalar(.68+.32*(y-lo)/h)
   colors.push(tint.r,tint.g,tint.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  group.get(m).push(g)
 }
 function oval(o,c,p,s,m=fur,roll=0,yaw=0){
  const w=Math.max(...s),n=w>10?16:w>3?10:8
  add(o,new T.SphereGeometry(1,n,Math.max(4,n/2+1)).scale(...s).rotateZ(roll).rotateY(yaw).translate(...p),c,m)
 }
 function curve(o,c,r,pts,m=fur){
  const path=new T.CatmullRomCurve3(pts.map(p=>vec(...p)))
  const n=Math.max(5,pts.length*2),k=typeof r==='number'&&r<1?5:7
  const g=new T.TubeGeometry(path,n,1,k,false),p=g.attributes.position
  for(let i=0;i<=n;i++){
   const ctr=path.getPointAt(i/n),radius=typeof r==='function'?r(i/n):r
   for(let j=0;j<=k;j++){
    const a=i*(k+1)+j
    const q=vec().fromBufferAttribute(p,a).sub(ctr).multiplyScalar(radius).add(ctr)
    p.setXYZ(a,q.x,q.y,q.z)
   }
  }
  g.computeVertexNormals();add(o,g,c,m)
 }
 function patch(o,c,n,k,fn,m){
  const v=[],idx=[]
  for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){
   v.push(...fn(i/n,j/k))
   const a=j*(n+1)+i
   if(i<n&&j<k)idx.push(a,a+1,a+n+1,a+n+1,a+1,a+n+2)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals()
  add(o,g,c,m)
 }
 // Each cross-section sets height, breadth, depth, fore/aft displacement, lateral displacement.
 function form(o,c,rows,m=fur,n=18){
  const curves=[1,3].map(slot=>new T.CatmullRomCurve3(rows.map(r=>vec(r[slot]||0,r[0],r[slot+1]||0)),false,'catmullrom',.32))
  patch(o,c,n,Math.max(rows.length-1,Math.round((rows.length-1)*1.4)),(u,v)=>{
   const r=curves[0].getPoint(v),p=curves[1].getPoint(v)
   return [p.z+sin(tau*u)*r.x,r.y,p.x+cos(tau*u)*r.z]
  },m)
 }
 function finish(name,tick){
  for(const [o,bins] of batches)for(const [mat,geos] of bins){
   const mesh=new T.Mesh(mergeGeometries(geos),mat)
   o.add(mesh)
  }
  const box=new T.Box3().setFromObject(root,true),d=box.max.y-box.min.y
  stage.scale.setScalar(1/d)
  stage.position.y=-box.min.y/d
  root.name=name
  return {root,name,tick}
 }
 return {hinge,stage,form,curve,oval,patch,finish}
}

function ox(){
 const {stage,hinge,form,curve,oval,patch,finish}=sculpt()
 const dark=0x45271b,pale=0xf0c58f,hide=0xbe7941,bronze=0xc29148
 const skin=new T.MeshStandardMaterial({vertexColors:true,roughness:.46})
 const ribs=hinge(stage,0,0,0),head=hinge(stage,0,87,50),jaw=hinge(head,0,-13,1)
 const ears=[],eyes=[],tail=hinge(stage,0,81,-64)
 const sat=x=>Math.max(0,Math.min(1,x))
 const blend=(a,b,t)=>C(a).lerp(C(b),sat(t))
 const bell=(x,w)=>Math.exp(-x*x/(w*w))
 // Sacrum, barrel, withers and the rising crest form one continuous hide.
 const sections=[
  [-68,.1,72,.2],[-66,9,69,10],[-61,16,67,17],[-53,20,66,21],[-44,21,66,22],
  [-34,20,64,22],[-23,21,62,23],[-10,22,62,23.5],[3,21,63,24],[14,19,65,26],
  [22,18,67,26],[29,16,69,22],[36,13,73,18],[44,11,80,13],[50,9,82,10],[55,.1,83,.1]]
 const spline=i=>new T.CatmullRomCurve3(sections.map(r=>vec(r[0],r[i],r[i+1])),false,'catmullrom',.4)
 const profile=spline(1),spine=spline(2)
 const coat=(x,y,z)=>{
  const gold=blend(0x98532e,0xd8934e,.9-.76*bell(z-33,17)-.26*bell(z+45,15))
  gold.lerp(C(0x754126),.58*bell(x,5)*sat((y-73)/10))
  return gold.lerp(C(0xf3c48a),sat((51-y)/13)*.8)
 }
 patch(ribs,coat,28,28,(u,v)=>{
  const a=profile.getPoint(v),b=spine.getPoint(v),ca=cos(tau*u),sa=sin(tau*u)
  const y=b.y-b.z*ca
  const fold=.62*sin(.96*(a.x-.29*y))*bell(a.x-36,9)*bell(y-72,14)
  return [sa*(a.y+fold+.8*ca),y,a.x]
 },fleece)
 // Loose dewlap, thinning to a curved edge below the throat.
 form(ribs,(x,y,z)=>blend(0x97522b,0xe0a061,.5+.36*sin(y*.78-z*.49)),[
  [42,.1,.1,31],[44,2.4,5,31],[48,3.3,8.1,32],[52,5,9,34],
  [56,4.6,10,37],[60,5.4,10,39],[66,6,10,42],[73,6,8,45],[80,2,2,45]
 ],fleece)
 for(const s of sides){
  for(const rear of [true,false]){
   const z=rear?-48+s*4:18-s*3
   const pivotY=rear?68:70
   const legPivot=hinge(stage,s*(rear?12:10),pivotY,z)
   // Natural mid-stride stance: left-fore and right-hind reach forward, opposite pair pushes off.
   const stride=rear?(s<0?-.17:.19):(s>0?-.23:.16)
   legPivot.rotation.x=stride
   const leg=hinge(legPivot,0,-pivotY,0)
   const limb=rear?[
    [5.4,2.9,3,0],[8,3.7,4,-1],[12,3.2,3.5,-2],[21,3,3.5,-3],[26,4.1,5,-4],
    [30,4.5,5.1,-4],[37,5.2,7,0],[44,6.4,10,3],[50,7.6,13,2],[59,9.1,15,0],
    [67,8.2,15,-1],[76,6.4,11,-1],[83,.1,.1,-1]
   ]:[
    [5.8,3.2,3,0],[9,3.8,4,-1],[14,3.1,3.6,-.5],[21,3.3,3.8,0],[25,4.2,4.4,.5],
    [29,4.1,4.1,.2],[35,4.6,5.4,-.7],[42,6,8,-2],[47,6.9,10,-3],[56,9.3,13,-1],
    [64,9.6,13,0],[72,8.4,11,-1],[83,5.7,7,-2],[89,.1,.1,-3]
   ]
   form(leg,(x,y,w)=>blend(0xe8b779,coat(x+s*11,y,w+z),sat((y-12)/34)*.78+.22),limb,fleece,22)
   for(const h of sides){
    const toe=hinge(leg,h*1.99,0,0)
    toe.rotation.y=h*.055
    form(toe,(x,y,w)=>blend(0x382e29,0x87654d,y/7),[
      [0,.1,.1,1],[.12,2.05,5.45,1.42],[1.1,2.14,5.62,1.4],[3.9,1.99,4.4,.63],
      [5.4,1.62,3.21,0],[6,.1,.1,0]
    ],fur,16)
   }
  }
 }
 curve(tail,(x,y,z)=>blend(dark,hide,(y+58)/50),t=>2.2-1.35*t,[[0,0,0],[0,-7,-5],[-1,-23,-7],[-1,-40,-6],[0,-54,-5]],fleece)
 form(tail,0x573320,[[-67,.1,.1,-2,3],[-63,1.6,1.8,-4,1],[-58,2.5,2.3,-5],[-53,2.3,2.2,-5],[-48,.3,.3,-5]],fleece,14)
 // Forehead, orbital arches, cheek and bridge.
 const cheek=(x,y,z)=>{
  const tone=blend(0x854426,0xd58b4c,.5+.4*bell(x,5)-.46*bell(y+2,5))
  tone.lerp(C(pale),sat((-y-16)/9))
  return tone.lerp(C(0xeab570),.56*bell(Math.abs(x)-10,3.5)*bell(y+4,4.7))
 }
 const face=[
  [-28,.2,.2,16],[-26,7,6.3,15.5],[-22,8,7.5,14],[-17,7.6,9,10],[-12,9.2,11.6,6],
  [-8,11.9,12.8,3],[-3,11.9,12.4,1.6],[2,11.4,11,1],[6,10.9,9,0],[9,9,7,-1],
  [11,5,5,-1],[12,.1,.1,0]
 ]
 const skull=new T.CatmullRomCurve3(face.map(([y,x,d])=>vec(x,y,d)),false,'catmullrom',.32)
 const depth=new T.CatmullRomCurve3(face.map(([y,,,z])=>vec(0,y,z)),false,'catmullrom',.32)
 patch(head,cheek,36,24,(u,v)=>{
  const p=skull.getPoint(v),sa=sin(tau*u),ca=cos(tau*u)
  const brow=(1.95*bell(p.y+.75,2.8)+.48*bell(p.y+4,2))*bell(ca-.54,.28)
  return [(p.x+brow)*sa,p.y,(p.z+brow)*ca+depth.getPoint(v).z]
 },fleece)
 form(jaw,0xe6ba83,[[-19,.1,.1,14],[-18,5.1,4.8,14],[-15.1,7,6.5,14],[-12,7,8,11],[-8,7.1,9,9],[0,7.7,9,4],[4,.1,.1,0]],fleece)
 form(head,(x,y,z)=>blend(0x352725,0x87625a,(y+29)*.095),[
  [-29,.1,.1,18],[-28.4,5.9,4.3,18],[-27,8.5,5.1,18.6],[-24.5,8.9,5.3,18.8],
  [-22,7.1,4.2,19],[-20.7,4.5,3,19],[-20,.1,.1,19]
 ],skin)
 curve(head,0x4a3025,.34,[[-6.6,-27.1,15],[-5.2,-28.5,20],[0,-28.7,22],[5.2,-28.5,20],[6.6,-27.1,15]])
 for(const s of sides){
  const nostril=hinge(head,s*5.8,-24.4,22.62)
  nostril.rotation.y=s*.55
  oval(nostril,0x241b1a,[0,0,0],[2,1.1,.51],fur,s*.36)
  curve(nostril,0x926e5f,.27,[[-s*1.8,-.31,.1],[0,1,.12],[s*1.5,1.27,0],[s*2,.37,-.1]],skin)
  const socket=hinge(head,s*9.89,-2.7,8.4)
  socket.rotation.y=s*.98
  socket.rotation.z=s*.17
  const eye=hinge(socket,0,0,1.28);eyes.push(eye)
  oval(eye,0x482817,[0,0,0],[2.07,1.38,.78],enamel)
  oval(eye,0x1a1311,[0,.15,.31],[1.73,.86,.55],enamel)
  oval(eye,0xffedd2,[-.53,.46,.8],[.24,.21,.1],enamel)
  curve(eye,0x3c241b,t=>.11+.28*sin(PI*t),[[-s*2.55,-.4,-.15],[-s,1.02,.55],[s*.7,1.23,.55],[s*2.28,.23,-.22]])
  curve(eye,0x643723,.19,[[-s*2.5,-.37,-.13],[0,-1.24,.1],[s*2.16,.15,-.13]])
  curve(socket,0xb6763b,t=>.07+.42*sin(PI*t),[[-s*3,1.2,.1],[0,2.3,.92],[s*3.1,1.82,-.12]],fleece)
  const ear=hinge(head,s*9,1.5,-3.5);ears.push(ear)
  patch(ear,(x,y,z)=>blend(0x633323,0xe2a061,sat((Math.abs(y)-1.7)*.8)+sat(-z)),24,20,(u,v)=>{
   const f=sin(PI*pow(v,1.14))**.69,a=tau*u*s
   return [s*(.05+16*v),f*4.2*cos(a)-v*4.8,f*(1.8*sin(a)+2*cos(a)**2)-v*3]
  },fleece)
  curve(head,(x,y,z)=>blend(0xe5cb99,0x49382c,sat((Math.abs(x)-16)/10+.045*sin(x*4))),t=>3.65*pow(1-t,.69)+.035,
    [[s*8,7,-1],[s*14,7.5,-2],[s*20,9,-2.7],[s*24.7,13,-2.6],[s*26,19,-1.8],[s*24.9,22.7,.4]])
 }
 const cord=[]
 for(let j=0;j<=40;j++){const a=tau*j/40;cord.push([15.05*sin(a),72-18.9*cos(a),36+6.7*cos(a)])}
 curve(stage,0x912e1d,.97,cord)
 const chime=hinge(stage,0,53,43)
 curve(chime,bronze,.47,[[-2,-3,.5],[-2,-.2,.3],[0,.55,0],[2,0,.3],[2,-3,.5]],enamel)
 form(chime,bronze,[[-9,.1,.1],[-8.7,4.2,4.2],[-8,4.4,4.4],[-6.7,3.4,3.4],[-3.5,2.7,2.7],[-2.2,.1,.1]],enamel)
 oval(chime,0x674122,[0,-9,0],[1,1.3,1],enamel)
 return finish('苏弟',(t,greet=0)=>{
  const breath=sin(t*1.71),chew=sin(4.6*t)*(.59+.4*cos(.69*t))
  ribs.scale.x=1+.009*breath
  ribs.scale.y=1+.0026*breath
  head.rotation.set(-.10+.027*breath+.21*greet,.32+.085*sin(.89*t)-.14*greet,-.06+.034*sin(.77*t))
  jaw.position.y=-13-.53*(1+chew)
  jaw.position.x=.69*cos(4.6*t)
  ears.forEach((o,i)=>{o.rotation.z=sides[i]*(-.04+.04*sin(t*1.5+i)+.37*pow(Math.max(0,cos(t*2.4+2*i)),14))})
  for(const o of eyes)o.scale.y=1-.945*pow(Math.max(0,cos(t*1.34+1)),132)
  tail.rotation.set(.14,0,.18+.095*sin(t*1.3)+.42*sin(t*4.1)*pow(.5+.5*sin(t*.88),6))
  chime.rotation.z=.048*breath+.13*greet
 })
}

function racer(){
 const {stage,hinge,form,curve,oval,patch,finish}=sculpt()
 const navy=0x131e32,blue=0x26425f,brass=0xd89a38,honey=0xffda82,white=0xfff4d6
 const shell=hinge(stage,0,11,0)
 const goggles=hinge(shell,0,42,0)
 const scarf=hinge(shell,-29,17,-7)
 const luminous=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const ids=[]
 const radius=y=>34*Math.sqrt(Math.max(0,1-((y-44)/44)**2))*(1-(y-44)*.0054)
 function polar(a,y,lift=0){
  let r=radius(y)+lift
  return [r*sin(a),y,r*.91*cos(a)]
 }
 patch(shell,(x,y,z)=>{
  const d=Math.atan2(x,z)
  const edge=16+4*cos(d*4)
  if(Math.abs(y-edge)<1.2&&z<0)return brass
  const ink=C(navy).lerp(C(blue),y/130+.1*sin(3*d))
  if(y<edge)ink.multiplyScalar(.45)
  return ink
 },32,20,(u,v)=>polar(tau*u,88*(.5-.5*cos(v*PI))),enamel)
 for(const sign of sides){
  // Dynamic 3/4 racer power-stance: left boot stepped forward, right boot planted back.
  const boot=hinge(stage,sign*14.5,0,sign>0?6.5:-5.5)
  boot.rotation.y=sign>0?.34:-.38
  boot.rotation.x=sign>0?-.05:.04
  form(boot,(x,y)=>y<3?0x161a28:y<5?0xffce68:y<7?white:navy,[
   [0,0,0,5],[.3,11,16,6],[2,12,17,6],[4,12.3,17.6,6],[6,12,17,6],[8,11,16,5],[11,10,14,4],[15,9,10],[21,8,9],[23,0,0]
  ],enamel,20)
  for(const y of [9,11.6])curve(boot,white,.72,[[-6,y,16.5-(y-9)],[0,y,19.9-(y-9)*1.42],[6,y,16.5-(y-9)]])
  // Brass wheel-shaped ear covers with three recessed screws and a jade status ring.
  const disc=(x,y,z,r,d,c,m=enamel)=>oval(shell,c,[x*sign,y,z],[d,r,r],m)
  disc(32,43,0,12.8,5,navy)
  disc(34.6,43,0,11.8,4.6,brass)
  disc(36.4,43,0,9.2,3.4,navy)
  disc(37.5,43,0,6.7,2.9,0x59bcbd)
  disc(38.2,43,0,5.8,2.75,blue)
  disc(39,43,0,2.8,2,honey)
  for(let i=0;i<3;i++)disc(37.1,43+cos(i*tau/3)*10.6,sin(i*tau/3)*10.6,.87,.75,navy)
  // Swept protective cheek panels flare out from the shell.
  for(let j=0;j<3;j++)curve(shell,j===1?brass:blue,t=>.23+.94*sin(PI*t),
   [[.73,26],[.93,26.6],[1.17,28]].map(([a,y])=>polar(sign*a,y-j*3,.52)),enamel)
  // Asymmetrical scrolling cloud ornament on the lacquered helmet.
  for(let j=0;j<2;j++){
   const pts=[]
   for(let k=0;k<=14;k++){
    const u=k/14,r=1-.8*u,t=u*PI*2.25
    pts.push(polar(sign*(.73+j*1.2+.24*cos(t)*r),66+5*sin(t)*r,.66))
   }
   curve(shell,brass,t=>.26+.57*(1-t),pts,enamel)
   curve(shell,brass,t=>.11+.93*sin(PI*t),[[.78,64],[.93,62],[1.21,65],[1.53,71]].map(([a,y])=>polar(sign*(a+j*1.2),y,.67)),enamel)
  }
  for(const j of [0,1])curve(shell,j?0xad7831:brass,t=>.22+.73*sin(PI*t),
    [[.33,77],[.43,82],[.64,86],[1.43,87.3],[2.65,85],[2.96,69]].map(([a,y])=>polar(sign*(a+j*.18),y,.6)),enamel)
 }
 // Front crest and ivory flash, raised along the curve of the shell.
 const bolt=[[.24,83],[-.18,73],[.1,73],[-.17,62]]
 for(let j=0;j<2;j++)curve(shell,j?honey:brass,t=>.12+sin(PI*t)*[2.35,1.51][j],bolt.map(([a,y])=>polar(a,y,.7+j*.83)),enamel)
 const lensPoint=(u,v,pad=0)=>{
  const edge=pow(Math.abs(u),3.7)
  const y=42+v*(13.2-4.4*edge)+2.6*edge+2.62*Math.exp(-u*u*28)*(1-v)/2
  const [x,,z]=polar(u*1.24,y,2.55+pad)
  return [x,y-42,z+2.37*(1-u*u)]
 }
 patch(goggles,(x,y,z)=>C(0x072037).lerp(C(0x245384),T.MathUtils.smoothstep(y,-8,13)),24,8,(u,v)=>lensPoint(2*u-1,2*v-1),lens)
 for(const s of sides){
  curve(goggles,brass,1.1,Array.from({length:13},(_,i)=>lensPoint(i/6-1,s)),enamel)
  curve(goggles,brass,1.1,[-1,0,1].map(v=>lensPoint(s,v)),enamel)
  const eye=hinge(goggles,0,0,0);ids.push(eye)
  const slash=(u,v)=>lensPoint(s*(.137+.43*u),-.185+.31*u+v*(.041+.115*sin(PI*u)),1)
  patch(eye,0x8ffff2,10,2,(u,v)=>slash(u,2*v-1),luminous)
  curve(eye,white,.36,[slash(.11,0),slash(.59,0),slash(.94,0)],luminous)
  curve(goggles,0x98ceeb,.4,[[.49,.74],[.62,.78],[.82,.78]].map(([u,v])=>lensPoint(u*s,v,.33)),enamel)
 }
 curve(shell,white,t=>.29+.66*sin(PI*t),[[-.19,22],[-.03,21.2],[.11,21.9],[.24,24]].map(([a,y])=>polar(a,y,.63)),enamel)
 // Red scarf follows the belly and trails from the left knot.
 for(let j=0;j<3;j++)curve(shell,[0x92261a,0xde3920,0xb72717][j],2.68,Array.from({length:27},(_,i)=>polar(tau*i/26,13.2+j*2.24+1.94*sin(tau*i/26),2)),fur)
 oval(scarf,0xc93921,[0,0,0],[5.4,6,6])
 for(const k of [0,1]){
  const stripe=(t,v)=>[-t*(24+k*4)+3*t*t*(1-Math.abs(v)),t*(9-k*13)+v*(3.3+1.9*t)+sin(t*5)*3,-t*(14+k*5)+sin(t*5)*3+v*1.4]
  patch(scarf,k?0xb23220:0xda4729,18,4,(u,v)=>stripe(u,v*2-1),enamel)
  curve(scarf,honey,.47,[0,.2,.4,.6,.8,1].map(u=>stripe(u,.72)),enamel)
 }
 return finish('Danking',(t,greet=0)=>{
  shell.position.y=11+.47*sin(2.2*t)+greet*2.5
  shell.rotation.set(.05,-.16+.109*sin(t*.91)+.31*greet,.07+.018*sin(t*1.9)-.087*greet)
  goggles.rotation.set(-.08-.135*greet+.023*sin(t*1.6),.18,0)
  scarf.rotation.x=.22*sin(t*2.74)+.14*sin(t*4)
  scarf.rotation.y=.32+.16*sin(t*2.17)
  scarf.rotation.z=.15+.06*sin(t*3.1)
  luminous.color.setScalar(.94+.08*sin(t*3.3)+greet*.55)
  for(const eye of ids){
   eye.position.x=1.44*sin(t*1.3)
   eye.scale.y=1-.85*pow(.5+.5*cos(t*2.15+.38),95)+.31*greet
  }
 })
}

export function heroes(){return [ox(),racer()]}


