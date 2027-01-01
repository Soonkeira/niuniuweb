import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const A=2*Math.PI
export function growth({scene,buds,trunk,radial,R,reduced}){
 let flowers=null,dot=null,flies=null,pos=null,swarm=null,thread=null,lamps=null,candles=[]
 function makeRng(seed0){
  let s=seed0
  return (lo=0,hi=1)=>lo+(hi-lo)*((s=(s*16807)%2147483647)/2147483647)
 }
 function ensureDot(){
  if(dot)return dot
  const glow=document.createElement('canvas');glow.width=glow.height=64
  const c=glow.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32)
  for(const [t,col] of [[0,'#fffbe0'],[.16,'#ffd479e6'],[.42,'#ff9c3878'],[1,'#ff7a2000']])g.addColorStop(t,col)
  c.fillStyle=g;c.fillRect(0,0,64,64)
  dot=new T.CanvasTexture(glow)
  return dot
 }
 function ensureFlowers(){
  if(flowers)return
  const rng=makeRng(1203522287)
  const petals=[]
  for(let i=0;i<5;i++){
   const p=new T.CircleGeometry(.048,7).scale(.71,1,1).translate(0,.046,0).rotateX(.31).rotateZ(i*A/5)
   petals.push(p)
  }
  petals.push(new T.CircleGeometry(.022,7).translate(0,0,.014))
  const flowerShape=mergeGeometries(petals)
  flowers=new T.InstancedMesh(flowerShape,new T.MeshLambertMaterial({side:T.DoubleSide,emissive:0x39241d}),1300)
  const o=new T.Object3D()
  for(let i=0;i<1300;i++){
   const v=buds[(Math.floor(i/4)*173)%buds.length]
   o.position.copy(v).add(radial(rng(0,A),rng(.09,.33),rng(.19,.396)))
   o.rotation.set(rng(-1.45,.4),Math.atan2(v.x,v.z)+rng(-1.55,1.55),rng(0,A))
   o.scale.setScalar(rng(.55,1.22));o.updateMatrix()
   flowers.setMatrixAt(i,o.matrix);flowers.setColorAt(i,new T.Color([0xfff9e9,0xf5d3b7,0xffeade,0xe5c9b1][i%4]))
  }
  flowers.computeBoundingSphere()
  scene.add(flowers)
 }
 function ensureSwarm(){
  if(swarm)return
  const rng=makeRng(903522287)
  flies=new T.BufferGeometry();pos=new Float32Array(110*3)
  for(let i=0;i<pos.length;i+=3)radial(rng(0,A),rng(.86,3.83),rng(.2,2.25)).toArray(pos,i)
  flies.setAttribute('position',new T.BufferAttribute(pos.slice(),3))
  swarm=new T.Points(flies,new T.PointsMaterial({size:.112,map:ensureDot(),transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  scene.add(swarm)
 }
 function ensureThread(){
  if(thread)return
  const silk=[]
  for(let j=0;j<7;j++){
   const pts=[]
   for(let k=1;k<=27;k++){
    const t=k/40,p=trunk.getPointAt(t),r=.078+(.71-.078)*(1-t)**1.24
    pts.push(p.add(radial(j*A/7+t*4+.08*Math.sin(21*t+j),r*1.024)))
   }
   const geom=new T.TubeGeometry(new T.CatmullRomCurve3(pts),56,.008,4,false)
   const uv=geom.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)+j*.29)
   silk.push(geom)
  }
  thread=new T.Mesh(mergeGeometries(silk),new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{uTime:{value:0}},
   vertexShader:'varying float v; void main(){v=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform float uTime; varying float v; void main(){float p=fract(v-uTime*.16);gl_FragColor=vec4(1.,.82,.43,.12+.82*pow(p,6.));}'
  }))
  scene.add(thread)
 }
 function ensureLamps(){
  if(lamps)return
  lamps=new T.Group()
  const petalG=[],pad=new T.MeshLambertMaterial({color:0x5a775b,side:T.DoubleSide})
  const petal=new T.SphereGeometry(1,9,4)
  for(let i=0;i<12;i++){
   const a=i*A/12
   petalG.push(petal.clone().scale(.049,.118,.026).rotateX(i%2?.55:1).translate(0,.095,.074).rotateY(a))
  }
  const lotus=mergeGeometries(petalG),porcelain=new T.MeshLambertMaterial({color:0xffdfc0,emissive:0xea8f3a,emissiveIntensity:.68})
  const base=new T.CylinderGeometry(.22,.132,.066,18),halo=new T.SpriteMaterial({map:ensureDot(),blending:T.AdditiveBlending,transparent:true,depthWrite:false})
  candles=[]
  for(let i=0;i<9;i++){
   const a=[-.19,-1.17,-1.77,.19,1.28,1.96,2.59,3.2,3.95][i]
   const group=new T.Group()
   const l=new T.Mesh(lotus,porcelain),b=new T.Mesh(base,pad),h=new T.Sprite(halo.clone())
   h.position.y=.18;h.scale.setScalar(.54);group.add(l,b,h)
   group.position.copy(radial(a,4.28,.154));group.position.z*=.812
   group.scale.setScalar(.76+i%3*.1);lamps.add(group);candles.push(h)
  }
  scene.add(lamps)
 }

 let amount=0,night=false,start=0,previous=0
 function set(n,isNight){
  previous=amount;amount=n;night=isNight;start=performance.now()
  if(n>=100)ensureFlowers()
  if(n>=500)ensureSwarm()
  if(n>=1000)ensureThread()
  if(n>=2000)ensureLamps()
  if(swarm){swarm.visible=n>=500;swarm.material.opacity=night?.93:.59}
  if(thread)thread.visible=n>=1000
  if(lamps)lamps.visible=n>=2000
  if(flowers){flowers.count=n>=5000?1300:n>=100?152:0;flowers.visible=!!flowers.count}
  tick(start+950)
 }
 function tick(t){
  const phase=Math.max(0,(t-start)/1000)
  if(swarm&&swarm.visible){
   const buf=flies.attributes.position
   for(let i=0;i<pos.length;i+=3){
    const a=i+t*.00063
    buf.setXYZ(i/3,pos[i]+.21*Math.cos(a),pos[i+1]+.16*Math.sin(a*1.71),pos[i+2]+.16*Math.sin(a))
   }
   buf.needsUpdate=true
  }
  if(thread&&thread.visible)thread.material.uniforms.uTime.value=t*.001
  if(lamps&&lamps.visible)for(let i=0;i<candles.length;i++){
   const appear=previous>=2000||reduced?1:T.MathUtils.smoothstep(phase-i*.112,0,.53)
   candles[i].material.opacity=appear*(night?.94:.69)*(.91+.09*Math.sin(i+t*.002))
  }
  if(flowers&&!reduced&&amount>previous&&amount>=100){
   const base=previous>=100?152:0,target=amount>=5000?1300:152
   flowers.count=Math.floor(base+(target-base)*T.MathUtils.smoothstep(phase,0,1.35))
  }
 }
 return {set,tick,active:t=>!reduced&&(amount>=500||amount>=100&&t-start<1400)}
}
