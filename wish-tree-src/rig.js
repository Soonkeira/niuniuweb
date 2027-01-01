import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const tau=2*Math.PI, {sin,cos,abs,pow}=Math, sides=[-1,1]
const V=(...p)=>new T.Vector3(...p), C=c=>new T.Color(c)
const ink=0x2d2122, white=0xfff8e8, pink=0xed9787, honey=0xf4ae39, fur=0x2b2732
const plush=new T.MeshStandardMaterial({vertexColors:true,roughness:.86})
const gloss=new T.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.11})
// The fibre pattern travels with each articulated mesh.
plush.customProgramCacheKey=()=>'rig-plush'
plush.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 vFibre;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vFibre=position;')
 s.fragmentShader='varying vec3 vFibre;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 f=vFibre*vec3(2.1,.86,2.15);
 float resolution=1.-smoothstep(.4,2.,length(fwidth(f)));
 vec3 p=fract(floor(f)*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yxz+33.33);
 diffuseColor.rgb*=1.+.12*resolution*(fract((p.x+p.y)*p.z)-.5);`)
}
const fleece=plush.clone()
fleece.userData.coat=true
function rig(name){
 const root=new T.Group(),batches=new Map(),pivots=new Map()
 root.name=name
 function joint(x=0,y=0,z=0,parent){
  const o=new T.Group(),p=V(x,y,z)
  pivots.set(o,p);o.position.copy(p)
  if(parent)o.position.sub(pivots.get(parent))
  ;(parent||root).add(o)
  return o
 }
 const body=joint()
 function add(target,g,color,material=plush){
  const pos=g.attributes.position
  g.computeBoundingBox()
  const bottom=g.boundingBox.min.y,span=Math.max(1,g.boundingBox.max.y-bottom)
  const rgb=new T.BufferAttribute(new Float32Array(pos.count*3),3)
  for(let i=0;i<pos.count;i++){
   const y=pos.getY(i),t=(y-bottom)/span
   const k=C(typeof color==='function'?color(pos.getX(i),y,pos.getZ(i)):color)
   const shade=.66+.34*t
   rgb.setXYZ(i,k.r*shade,k.g*(shade-.046*(1-t)),k.b*(shade-.089*(1-t)))
  }
  g.setAttribute('color',rgb);if(!material.map)g.deleteAttribute('uv')
  const p=pivots.get(target)
  g.translate(-p.x,-p.y,-p.z)
  if(!batches.has(target))batches.set(target,new Map())
  const maps=batches.get(target)
  if(!maps.has(material))maps.set(material,[])
  maps.get(material).push(g)
 }
 function sculpt(target,color,x,y,z,a,b=a,d=a,roll=0,pitch=0,yaw=0,shape=null,n=0,mat=plush){
  n=n||(a>=16?20:a>=6?14:a>=2?10:6)
  if(n>=44&&typeof color==='function'){
   // Paint markings on the parametric skin independently of the wireframe.
   const width=n>=70?256:192,height=width/2,pixels=new Uint8Array(width*height*4)
   for(let j=0;j<height;j++){
    const polar=Math.PI*(1-(j+.5)/height),rad=sin(polar),ny=cos(polar)
    for(let i=0;i<width;i++){
     const phi=tau*(i+.5)/width
     const [u,v,w]=shape(-cos(phi)*rad,ny,sin(phi)*rad)
     const rgb=color(x+a*u,y+b*v,z+d*w)
     const k=(j*width+i)*4
     pixels[k]=rgb>>16;pixels[k+1]=(rgb>>8)&255;pixels[k+2]=rgb&255;pixels[k+3]=255
    }
   }
   const texture=new T.DataTexture(pixels,width,height)
   texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter
   texture.magFilter=T.LinearFilter;texture.colorSpace=T.SRGBColorSpace
   texture.wrapS=T.RepeatWrapping;texture.anisotropy=4;texture.needsUpdate=true
   mat=mat.clone();mat.map=texture
   color=0xffffff;n=28
  }else if(n>32){
   n=Math.min(28,Math.round(n*.65))
  }
  const g=new T.SphereGeometry(1,n,n/2+1)
  if(shape){
   const p=g.attributes.position
   for(let i=0;i<p.count;i++)p.setXYZ(i,...shape(p.getX(i),p.getY(i),p.getZ(i)))
   g.computeVertexNormals()
  }
  g.scale(a,b,d).rotateZ(roll).rotateX(pitch).rotateY(yaw).translate(x,y,z)
  add(target,g,color,mat)
 }
 function coatShape(target,color,x,y,z,a,b,d,roll,pitch,yaw,shape,n){
  sculpt(target,color,x,y,z,a,b,d,roll,pitch,yaw,shape,n,fleece)
 }
 function sweep(target,color,r,points,count=8,material=plush){
  const curve=new T.CatmullRomCurve3(points.map(p=>V(...p))),n=Math.max(7,points.length*3)
  const g=new T.TubeGeometry(curve,n,1,count,false),p=g.attributes.position
  for(let i=0;i<=n;i++){
   const a=i/n,mid=curve.getPointAt(a),w=typeof r==='function'?r(a):r
   for(let j=0;j<=count;j++){
    const k=i*(count+1)+j,v=V().fromBufferAttribute(p,k).sub(mid).multiplyScalar(w).add(mid)
    p.setXYZ(k,v.x,v.y,v.z)
   }
  }
  g.computeVertexNormals();add(target,g,color,material)
 }
 function lathe(target,color,pairs,depth=1,n=48,mat=plush){
  const curve=new T.SplineCurve(pairs.map(p=>new T.Vector2(...p)))
  const g=new T.LatheGeometry(curve.getPoints(pairs.length*3),n)
  add(target,g.scale(1,1,depth),color,mat)
 }
 function hoop(target,color,y,r,w,depth=1){
  const g=new T.TorusGeometry(r,w,6,42)
  add(target,g.rotateX(Math.PI/2).scale(1,1,depth).translate(0,y,0),color)
 }
 function eyes(head,x,y,z,r,shade=0x905130){
  const lids=joint(0,y,z,head)
  for(const s of sides){
   const a=x*s
   sculpt(lids,(u,v)=>v<y-r*.42?shade:0x21181b,a,y,z,r,r*1.21,r*.66,-s*.05,0,s*.22,null,18,gloss)
   sculpt(lids,white,a-r*.24,y+r*.47,z+r*.57,r*.29)
   sculpt(lids,0xf7c986,a+r*.32,y-r*.44,z+r*.59,r*.113)
  }
  return (t,phase)=>{lids.scale.y=1-.93*pow(Math.max(0,cos(t*1.77+phase)),148)}
 }
 function done(tick){
  for(const [target,maps] of batches)for(const [mat,parts] of maps)target.add(new T.Mesh(mergeGeometries(parts),mat))
  const box=new T.Box3().setFromObject(root,true),scale=1/(box.max.y-box.min.y)
  const model=new T.Group()
  model.scale.setScalar(scale);model.position.y=-box.min.y*scale
  model.add(...root.children.slice());root.add(model)
  return {name,root,tick}
 }
 return {body,joint,sculpt,coatShape,sweep,lathe,hoop,eyes,done}
}
const pear=(x,y,z)=>[x*(1-y*.23),y,z*(1-y*.22)]
const cheek=(x,y,z)=>[x*(1-.12*y-.05*Math.cos(4*y)*Math.max(0,y)),y,z*(1-.07*y)+.069*Math.exp(-x*x*12-(y+.27)**2*11)*Math.max(z,0)]

export {tau,sin,cos,abs,pow,sides,V,C,ink,white,pink,honey,fur,plush,gloss,fleece,rig,pear,cheek}
