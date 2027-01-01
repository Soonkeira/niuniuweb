import * as T from 'three'

// Lengths are in the rig's local units. Each animal occupies about 100 units.
const coats={
 '苏弟':{length:1.12,lift:.49,grain:.016,shine:.20,cheek:.06},
 '乔乔':{length:1.32,lift:.55,grain:.019,shine:.24,cheek:.34},
 '了了':{length:1.88,lift:.61,grain:.014,shine:.29,cheek:.52},
 '邦邦':{length:1.62,lift:.71,grain:.018,shine:.23,cheek:.16},
 '小唯':{length:1.58,lift:.78,grain:.021,shine:.27,cheek:.16}
}
let seed=88672
const next=()=>((seed=seed*16807%2147483647)/2147483647)

// Paint overlapping tapered locks with fine guard hairs, then mipmap them.
let weaveTex=null
function getWeave(){
 if(weaveTex)return weaveTex
 const S=256
 const tile=document.createElement('canvas');tile.width=tile.height=S
 const c=tile.getContext('2d')
 c.fillStyle='#858585';c.fillRect(0,0,S,S)
 for(let i=0;i<1000;i++){
  const x=next()*S,y=next()*S,len=7+next()*19,slope=(next()-.5)*3
  const shade=next()>.5?'#fff1cc48':'#1c161f46'
  for(let j=0;j<3;j++){
   const d=j?(next()-.5)*4:0,r=j?.25+next()*.4:1.8
   c.fillStyle=j===0?shade:next()<.5?'#ffffff80':'#17111170'
   for(const px of x<8?[x,x+S]:x>S-8?[x,x-S]:[x]){
    for(const py of y+len>S?[y,y-S]:[y]){
     c.beginPath()
     c.moveTo(px+d,py)
     c.quadraticCurveTo(px+d-r,py+len*.4,px+slope+d*.48,py+len)
     c.quadraticCurveTo(px+d+r,py+len*.4,px+d,py)
     c.fill()
    }
   }
  }
 }
 const t=new T.CanvasTexture(tile)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
 weaveTex=t
 return t
}
function brush(shader,coat){
 shader.uniforms.weave={value:getWeave()}
 shader.uniforms.furGrain={value:coat.grain}
 shader.uniforms.furShine={value:coat.shine}
 shader.vertexShader='varying vec3 nap,axis;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n nap=position; axis=normal;')
 shader.fragmentShader='varying vec3 nap,axis;uniform sampler2D weave; uniform float furGrain,furShine;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 w=pow(abs(axis),vec3(3.));w/=max(.001,dot(w,vec3(1.)));
  vec3 f=nap*furGrain;
  f.x+=.13*axis.x+.017*sin(f.y*10.+f.z*7.);
  f.z+=.064*axis.z+.022*cos(8.*f.y-4.*f.x);
  f.y+=.032*sin(f.x*14.+f.z*6.);
  float strand=dot(w,vec3(texture2D(weave,f.zy).r,texture2D(weave,f.xz).r,texture2D(weave,f.xy).r));
  diffuseColor.rgb*=1.+(strand-.51)*.98;
 `).replace('#include <opaque_fragment>',`
  float velvet=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
  outgoingLight+=velvet*furShine*(diffuseColor.rgb+vec3(.11,.084,.068))*(.66+.72*strand);
  #include <opaque_fragment>
 `)
}
const fibers=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true})
fibers.customProgramCacheKey=()=>'coat-fibers'
fibers.onBeforeCompile=s=>{
 s.vertexShader='attribute float fiberAlpha;varying float vFiberAlpha;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vFiberAlpha=fiberAlpha;')
 s.fragmentShader='varying float vFiberAlpha;\n'+s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\n gl_FragColor.a=vFiberAlpha;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal*=faceDirection;')
}
function buildFuzzMesh(m,coat,name){
 const mat=m.material
 const geo=m.geometry
 const {position:p,normal:n,color:c,uv}=geo.attributes
 const ix=geo.index,tex=mat.map?.image
 if(!ix)return null
 const a=new T.Vector3(),b=a.clone(),d=a.clone(),pos=a.clone(),N=a.clone(),side=a.clone(),point=a.clone(),dir=a.clone(),color=new T.Color(),pigment=new T.Color()
 const vertices=[],normals=[],colors=[],alpha=[]
 const emit=(tip,width,k)=>{
  const v=point.copy(pos).addScaledVector(dir,tip).addScaledVector(side,width)
  alpha.push(.92-tip*.62);vertices.push(v.x,v.y,v.z);normals.push(N.x,N.y,N.z)
  colors.push(color.r*k,color.g*k,color.b*k)
 }
 for(let i=0;i<ix.count;i+=3){
  const u=ix.getX(i),v=ix.getX(i+1),w=ix.getX(i+2)
  a.fromBufferAttribute(p,u);b.fromBufferAttribute(p,v).sub(a);d.fromBufferAttribute(p,w).sub(a)
  const count=Math.floor(side.crossVectors(b,d).length()*.09+next())
  for(let t=0;t<count;t++){
   let j=next(),k=next()
   if(j+k>1){j=1-j;k=1-k}
   pos.copy(a).addScaledVector(b,j).addScaledVector(d,k)
   const {x,y,z}=pos
   // Preserve eye rims and keep fur from interrupting the mouth and nose.
   if((tex||name==='苏弟')&&z>17&&Math.abs(x)<20&&y<(tex?19:7))continue
   const lerp=(attr,dim)=>attr.array[u*attr.itemSize+dim]*(1-j-k)+attr.array[v*attr.itemSize+dim]*j+attr.array[w*attr.itemSize+dim]*k
   N.set(lerp(n,0),lerp(n,1),lerp(n,2)).normalize()
   color.setRGB(lerp(c,0),lerp(c,1),lerp(c,2))
   if(tex?.data&&uv){
    const q=4*(Math.min(tex.width-1,Math.floor(lerp(uv,0)*tex.width))+Math.min(tex.height-1,Math.floor(lerp(uv,1)*tex.height))*tex.width)
    color.multiply(pigment.setRGB(tex.data[q]/255,tex.data[q+1]/255,tex.data[q+2]/255,T.SRGBColorSpace))
   }
   // Locks grow along the surface. A little lift and curl leave a downy silhouette.
   const cheek=tex?coat.cheek*Math.abs(N.x):0
   const swirl=.24*Math.sin(x*.34+y*.2+z*.41)
   const length=coat.length*(.64+next()*.6)*(1+cheek)
   dir.set(N.x*.48+swirl+next()*.19,-1,-.42-.51*N.y+swirl)
   dir.addScaledVector(N,-dir.dot(N)).normalize()
   side.crossVectors(dir,N).normalize().multiplyScalar(.14+.17*next())
   dir.addScaledVector(N,coat.lift*(.78+next()*.44)).multiplyScalar(length)
   pos.addScaledVector(N,-.09)
   const gain=.94+next()*.14
   emit(0,-1,.87*gain);emit(0,1,.92*gain);emit(1,0,1.15*gain)
   emit(0,.34,.92*gain);emit(0,1.7,.9*gain);emit(.86,1.65,1.09*gain)
  }
 }
 if(!vertices.length)return null
 const fuzz=new T.BufferGeometry()
 for(const [attr,values] of Object.entries({position:vertices,normal:normals,color:colors}))fuzz.setAttribute(attr,new T.Float32BufferAttribute(values,3))
 fuzz.setAttribute('fiberAlpha',new T.Float32BufferAttribute(alpha,1))
 const layer=new T.Mesh(fuzz,fibers);layer.receiveShadow=true;layer.userData.fuzz=true;layer.raycast=()=>{}
 m.add(layer)
 return layer
}
export function groom(root,name,isMobile=false){
 const coat=coats[name]
 if(!coat)return null
 const pieces=[]
 root.traverse(m=>{if(m.isMesh&&m.material.userData.coat)pieces.push(m)})
 for(const m of pieces){
  const mat=m.material=m.material.clone()
  mat.onBeforeCompile=s=>brush(s,coat)
  mat.customProgramCacheKey=()=>'velvet-8'
 }
 if(isMobile)return null
 let built=false
 const layers=[]
 return function ensureFuzz(){
  if(!built){
   built=true
   for(const m of pieces){
    const layer=buildFuzzMesh(m,coat,name)
    if(layer)layers.push(layer)
   }
  }
  return layers
 }
}
