import * as T from 'three'
import {floor,clear} from './courtyard.js'
const V=(...v)=>new T.Vector3(...v),tau=Math.PI*2
const {cos,sin,hypot}=Math,{smoothstep,clamp}=T.MathUtils

// A periodic height tile. The broad flecks survive mipmapping while the grains
// and tiny fibres only show up at the scale of the animals' paws.
function loam(R){
 const n=256,tile=new Float32Array(n*n)
 for(const [cells,gain] of [[8,23],[16,22],[32,20],[64,20],[128,22]]){
  const grid=Float32Array.from({length:cells*cells},()=>R(-gain,gain))
  for(let y=0;y<n;y++){
   const v=y*cells/n,j=Math.floor(v),a=j*cells,b=(j+1)%cells*cells,t=smoothstep(v-j,0,1)
   for(let x=0;x<n;x++){
    const u=x*cells/n,i=Math.floor(u),k=(i+1)%cells,s=smoothstep(u-i,0,1)
    tile[y*n+x]+=(grid[a+i]*(1-s)+grid[a+k]*s)*(1-t)+(grid[b+i]*(1-s)+grid[b+k]*s)*t
   }
  }
 }
 const canvas=document.createElement('canvas');canvas.width=canvas.height=n
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(n,n)
 for(let i=0;i<tile.length;i++){
  const v=tile[i]+R(-27,27)
  image.data.set([194+v,204+v*.8,176+v*.66,255],i*4)
 }
 ctx.putImageData(image,0,0)
 for(let i=0;i<1400;i++){
  const x=R(0,n),y=R(0,n),r=.35+R()**3*2.2
  ctx.fillStyle=i%2?'#f9ecc570':'#58442a5e'
  ctx.beginPath();ctx.ellipse(x,y,r*.51,r,R(0,tau),0,tau);ctx.fill()
 }
 const map=new T.CanvasTexture(canvas)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4
 return map
}
export function meadow({scene,put,green,ball,isMobile=false}){
 let seed=94361
 const R=(lo=0,hi=1)=>lo+(hi-lo)*((seed=seed*16807%2147483647)/2147483647)
 const pick=list=>list[Math.floor(R()*list.length)]
 const soil=loam(R)
 const uWinter={value:0}
 const material=isMobile
  ? new T.MeshLambertMaterial({map:soil,bumpMap:soil,bumpScale:.014,vertexColors:true})
  : new T.MeshStandardMaterial({roughness:1,map:soil,bumpMap:soil,bumpScale:.014,vertexColors:true})
 material.customProgramCacheKey=()=>isMobile?'meadow-season-lambert':'meadow-season'
 material.onBeforeCompile=s=>{
  s.uniforms.uWinter=uWinter
  s.vertexShader='varying vec3 mWorldPos,mWorldN;\n'+s.vertexShader.replace('#include <project_vertex>',`mWorldPos=(modelMatrix*vec4(transformed,1.)).xyz;
   mWorldN=normalize(mat3(modelMatrix)*objectNormal);
   #include <project_vertex>`)
  s.fragmentShader='varying vec3 mWorldPos,mWorldN;uniform float uWinter;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   if(uWinter>.01){
    float drift=.5+.5*sin(mWorldPos.x*2.1+mWorldPos.z*1.7)*cos(mWorldPos.z*2.7-mWorldPos.x*1.3);
    float snowMask=uWinter*smoothstep(.58,.86,mWorldN.y)*smoothstep(.18,.78,drift+.22*smoothstep(1.2,4.2,length(mWorldPos.xz)));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.91,.93),snowMask*.76);
   }`)
 }
 const lane=z=>3.13-.67*(z-2.07)**2
 const path=(x,z)=>hypot(x-lane(z),Math.max(0,1.44-z,z-2.91))
 const rim=a=>.035*sin(a*5+.75)+.026*cos(a*9)+.017*cos(15*a+3)+.009*sin(31*a)+.006*cos(47*a)
 const top=(a,f)=>{
  const q=f+rim(a)*smoothstep(f,.74,1),x=4.82*q*cos(a),z=4.02*q*sin(a)
  const edge=smoothstep(f,.82,1)
  const patch=sin(x*3.84+z*2.6)*cos(z*3.52-x*1.7)+.32*sin(x*10.3-z*8.2)+.19*cos(x*17+z*14)
  const bank=.118+.048*sin(a*10)+.034*sin(a*23)+.027*cos(a*41)
  const exposed=1-smoothstep(path(x,z)+.038*patch,.16,.47)
  const dry=clamp(exposed+.82*smoothstep(-patch,.32,1.11),0,1)
  let y=floor(x,z)-.004
  if(!clear(x,z))y+=(.014*patch+.018*(1-dry))*(1-edge)+edge*(bank-y)
  return {x,y,z,patch,dry}
 }
 const rings=36,segments=128,positions=[],uv=[],shades=[],idx=[]
 // The lip blends into a varied undercut. Match all surface rows including the seam.
 const bank=[[1.012,-.04],[1.014,-.094],[1.007,-.162],[.982,-.246],[.93,-.31],[.74,-.36],[0,-.41]]
 const last=rings+bank.length
 for(let i=0;i<=last;i++)for(let j=0;j<segments;j++){
  const a=j/segments*tau,f=Math.min(1,i/rings)
  let {x,y,z,patch,dry}=top(a,f)
  const hue=clamp(.32+.18*sin(2.8*x-.3*z)+.19*patch+.26*f+R(-.13,.13),0,1)
  const tone=new T.Color(0x47663e).lerp(new T.Color(0xb3be71),hue)
  tone.lerp(new T.Color(0xc39e72),dry*.91)
  tone.multiplyScalar((.61+.39*smoothstep(hypot(x+.28,z),.35,2))*(.81+.18*sin(x*1.3+z)*cos(z*3)+.16*hue))
  if(i>rings){
   const [r,depth]=bank[i-rings-1]
   const ripple=.012*sin(a*37+i)*sin(a*9)
   x*=r*(1+ripple);z*=r*(1+ripple)
   y=y*r+depth*(1+.22*cos(9*a)+.11*sin(a*25))+.009*sin(j*3)*r
   tone.lerp(new T.Color(0x7d593f),smoothstep(-depth,.02,.145+.049*patch))
   tone.multiplyScalar(R(.7,1.12)*(.88-.51*smoothstep(-depth,.1,.31)))
  }
  positions.push(x,y,z);uv.push(x*.69+y*.83,z*.69-y*.61);shades.push(tone.r,tone.g,tone.b)
  if(i<last){
   const n=i*segments+j,m=i*segments+(j+1)%segments
   idx.push(n,m,n+segments,m,m+segments,n+segments)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
 const lawn=new T.Mesh(g,material);lawn.receiveShadow=true;scene.add(lawn)

 // Irregular stone shoulders, sunlit top and damp base. Three shapes share one material.
 const rock=isMobile
  ? new T.MeshLambertMaterial({vertexColors:true,map:soil,bumpMap:soil,bumpScale:.003})
  : new T.MeshStandardMaterial({vertexColors:true,roughness:1,map:soil,bumpMap:soil,bumpScale:.003})
 rock.userData.noShadow=true
 rock.customProgramCacheKey=()=>isMobile?'meadow-rock-lambert':'meadow-rock'
 rock.onBeforeCompile=s=>{
  s.uniforms.uWinter=uWinter
  s.vertexShader='varying vec3 rWorldN;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n rWorldN=normalize(mat3(instanceMatrix)*objectNormal);')
  s.fragmentShader='varying vec3 rWorldN;uniform float uWinter;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   if(uWinter>.01)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.89,.92,.94),uWinter*smoothstep(.52,.85,rWorldN.y)*.68);`)
 }
 function eroded(layer){
  const geometry=new T.IcosahedronGeometry(1,1)
  const p=geometry.attributes.position,n=geometry.attributes.normal,uv=geometry.attributes.uv,colors=[]
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=1+.078*sin(6*x+layer+3*z)+.073*sin(5*z+4*y+layer)
   const h=layer===2?Math.tanh(y*2.4)*.74:y
   p.setXYZ(i,x*r+.17*z,h*r,z*r)
   n.setXYZ(i,x,y*(layer===2?3:1),z)
   uv.setXY(i,.25*x+.18*y,.27*z-.18*y)
   const value=.38+.65*smoothstep(h,-.52,.63)+.06*sin(3*z+layer)
   colors.push(value,value,value)
  }
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  return geometry
 }
 const stones=[eroded(0),eroded(1)],slab=eroded(2)
 const grey=[0x8d8874,0xaa9a80,0x92816a,0xb1a990],moss=[0x637c44,0x85934f,0x52683b]
 for(let i=0;i<7;i++){
  const z=1.52+i*.239,x=lane(z)+R(-.06,.06),y=floor(x,z)
  put(slab,rock,V(x,y+.012,z),R(.177,.282),R(.053,.089),R(.121,.17),R(-.58,.39),.085,R(-.17,.03),pick(grey))
  for(let k=0;k<4;k++){
   const X=x+(k%2?-1:1)*R(.17,.31),Z=z+R(-.11,.11),s=R(.018,.074)
   put(stones[k%2],rock,V(X,floor(X,Z)+.006,Z),s,s*.57,s*.78,R(0,tau),.1,.1,pick(grey))
  }
 }
 for(let i=0;i<145;i++){
  const a=R(0,tau),f=i<76?R(.935,1):Math.sqrt(R(.22,.93))
  const s=.043+R()**2*(f>.91?.228:.174)
  for(let j=0;j<4;j++){
   const {x,y,z}=top(a+R(-.045,.045),f-R(0,.05))
   if(clear(x,z)||path(x,z)<.36)continue
   const r=j?s*R(.22,.63):s
   put(stones[j%2],rock,V(x,y-r*.135,z),r*1.11,r*R(.51,.9),r*.8,R(0,tau),R(-.34,.34),R(-.23,.23),pick(R()<.59?moss:grey))
  }
 }
 const grass=green.clone()
 grass.side=T.DoubleSide;grass.map=null;grass.flatShading=false;grass.vertexColors=true
 grass.userData.noShadow=true
 grass.onBeforeCompile=green.onBeforeCompile;grass.customProgramCacheKey=green.customProgramCacheKey
 function frond(round){
  const blade=new T.BufferGeometry(),v=[],rgb=[],index=[]
  const segs=3
  for(let i=0;i<=segs;i++){
   const t=i/segs,w=round?.47*sin(t*Math.PI)**.72+.014:.46*(1-t)+.01
   const h=.18*sin(t*Math.PI)-t*t*.24,shade=.48+.61*t
   v.push(-w,h,t,w,h+t*.06,t)
   rgb.push(shade,shade,shade,shade*.92,shade*.92,shade*.92)
   const j=2*i
   if(i<segs)index.push(j,j+2,j+1,j+1,j+2,j+3)
  }
  blade.setAttribute('position',new T.Float32BufferAttribute(v,3));blade.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  blade.setIndex(index);blade.computeVertexNormals()
  return blade
 }
 const blade=frond(false),sprig=frond(true)
 const greens=[0x557d44,0x84a052,0xa6b764,0xa5b550,0x668645,0x77904b]
 const grassTufts=isMobile?1100:1800
 const rimTufts=isMobile?360:580
 const widthGain=isMobile?1.24:1.08
 for(let i=0;i<grassTufts;i++){
  const a=R(0,tau),f=i<rimTufts?R(.893,1):Math.sqrt(R(.04,.99))
  const {x,y,z,dry,patch}=top(a,f)
  if(clear(x,z)||path(x,z)<.246||R()<dry*.79)continue
  const lush=patch>.3&&i%4===0
  const h=R(.045,.15)*(lush?1.59:1),heading=R(0,tau)
  const perTuft=isMobile?4:5
  for(let j=0;j<perTuft;j++){
   const d=heading+j*2.4,H=h*R(.61,1.47)
   put(lush?sprig:blade,grass,V(x+.022*sin(d),y-.026,z+.022*cos(d)),(lush?.45*H:R(.009,.022))*widthGain,H,H,d,-R(.54,1.73),R(-.69,.69),pick(greens))
  }
 }
 const stem=new T.CylinderGeometry(.68,1,1,4),scatter=new T.MeshLambertMaterial()
 scatter.userData.noShadow=true
 const petal=new T.SphereGeometry(1,5,3)
 for(let i=0;i<110;i++){
  const a=R(0,tau),f=i<57?R(.86,.978):Math.sqrt(R(.1,.91)),tone=pick([0xfff4d3,0xfffbdf,0xffde91,0xeaa67a,0xfffbdf])
  const n=Math.floor(R(2,8))
  for(let j=0;j<n;j++){
   const {x,y,z}=top(a+R(-.05,.05),f+R(-.036,.02))
   if(clear(x,z)||path(x,z)<.255)continue
   const h=R(.055,.184),r=R(.012,.032)
   put(stem,scatter,V(x,y+h*.5-.008,z),.004,h+.018,.004,0,0,0,0x627133)
   for(let k=0;k<5;k++){
    const v=k*tau/5+i
    put(petal,scatter,V(x+sin(v)*r,y+h,z+cos(v)*r),r*.68,r*.32,r,v,-.28,0,tone)
   }
   put(ball,scatter,V(x,y+h+.005,z),r*.63,r*.56,r*.63,0,0,0,0xe2a13c)
   put(sprig,grass,V(x,y+h*.31,z),.043,.088,.078,a+j*2,-.76,0,pick(greens))
  }
 }
 // Rambling groundcover trails down over selected outcrops.
 for(let i=0;i<30;i++){
  const angle=R(0,tau)
  for(let j=0;j<5;j++){
   const a=angle+R(-.066,.066),{x,y,z}=top(a,1)
   if(clear(x,z))continue
   const h=R(.11,.39),count=Math.ceil(h/.039),s=R(.048,.107)
   let previous=V(x-.06*cos(a),y-.041,z-.06*sin(a))
   for(let k=0;k<count;k++){
    const t=k/count,q=.018*sin(Math.PI*t*2)+.074*smoothstep(t,0,.43)
    const foot=V(x+q*cos(a),y-.017-t*h,z+q*sin(a))
    const direction=foot.clone().sub(previous),length=direction.length()
    const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),direction.normalize()),'YXZ')
    put(stem,scatter,previous.clone().lerp(foot,.5),.007,length+.004,.007,e.y,e.x,e.z,0x667542)
    previous=foot
    const r=s*(1-t*.47)*(1+.18*sin(24*a+3*k))
    put(sprig,grass,foot,r*.91,r,r,Math.PI*.5-a+(k%2?1.1:-1.1),R(.14,.6),R(-.39,.39),pick(greens))
   }
  }
 }
 material.userData.setSeason=s=>{
  uWinter.value=s===3?1:0
  material.color.set([0xffffff,0xd4f0de,0xe9c793,0xcfd8da][s])
  grass.color.set([0xffffff,0x8cc790,0xdca962,0xb4c2c0][s])
  scatter.color.set([0xffffff,0xfff3d8,0xe8b07a,0x9ea8a6][s])
  rock.color.set([0xffffff,0xf4f9f0,0xf0dec4,0xdce4e8][s])
 }
 material.userData.blooms=scatter
 return material
}

