import {Reflector} from 'three/addons/objects/Reflector.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const V=(...p)=>new T.Vector3(...p), tau=2*Math.PI, clamp=T.MathUtils.clamp

// A tileable, filtered normal field. The surface samples it at independent scales and speeds.
function currentMap(){
 const n=256, data=new Uint8Array(n*n*4)
 let seed=2219
 const r=()=>((seed=seed*16807%2147483647)/2147483647)
 const field=new Float32Array(n*n)
 for(let scale=8;scale<=128;scale*=2){
  const grid=Float32Array.from({length:scale*scale},r),w=Math.pow(8/scale,1.13)
  const sample=(x,y)=>grid[(x%scale)+(y%scale)*scale]
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=i*scale/n,y=j*scale/n,a=x|0,b=y|0
   const s=T.MathUtils.smoothstep(x-a,0,1),t=T.MathUtils.smoothstep(y-b,0,1)
   field[i+n*j]+=w*((1-t)*((1-s)*sample(a,b)+s*sample(a+1,b))+t*((1-s)*sample(a,b+1)+s*sample(a+1,b+1)))
  }
 }
 const f=(x,y)=>field[(x&255)+(y&255)*n]
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const k=(i+n*j)*4
  data[k]=clamp(128+(f(i+1,j)-f(i-1,j))*1220,0,255)
  data[k+1]=clamp(128+(f(i,j+1)-f(i,j-1))*1220,0,255)
  data[k+2]=clamp(field[i+n*j]*140,0,255);data[k+3]=255
 }
 const tex=new T.DataTexture(data,n,n)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
}

function surface(geo,px,pz){
 const uniforms={
  ripple:{value:currentMap()},time:{value:0},night:{value:0},warm:{value:0},
  center:{value:new T.Vector2(px,pz)},wake:{value:new T.Vector4()}
 }
 const edge=innerWidth<760?320:512
 const pool=new Reflector(geo,{textureWidth:edge,textureHeight:edge,multisample:0,clipBias:.001})
 pool.getRenderTarget().texture.type=T.UnsignedByteType
 pool.position.y=.34
 pool.rotation.x=-Math.PI/2
 Object.assign(uniforms,pool.material.uniforms,{mirrorMix:{value:0}})
 pool.material.dispose()
 pool.material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
  vertexShader:`
   uniform mat4 textureMatrix;
   varying vec4 reflectionPos;
   varying vec3 p;
   varying vec2 uvPool;
   void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    reflectionPos=textureMatrix*vec4(position,1.);
    uvPool=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   uniform float mirrorMix;
   uniform sampler2D tDiffuse;
   varying vec4 reflectionPos;
   varying vec3 p;
   varying vec2 uvPool;
   uniform vec2 center;
   uniform vec4 wake;
   uniform sampler2D ripple;
   uniform float time, night, warm;
   void main(){
    vec2 x=p.xz-center;
    float t=time;
    vec3 eye=normalize(cameraPosition-p);
    vec3 wind=texture2D(ripple,x*vec2(.53,1.15)+vec2(.035*t,-.017*t)).rgb;
    vec3 eddy=texture2D(ripple,vec2(x.x-x.y*.41,x.y+x.x*.41)*vec2(.73,1.53)-vec2(.032*t,.043*t)).rgb;
    vec2 drift=(wind.rg+eddy.gr-1.)*vec2(.081,.116);
    vec2 q=p.xz-wake.xy;
    vec2 local=vec2(dot(q,wake.zw),dot(q,vec2(-wake.w,wake.z)));
    float trail=length(vec2(local.x*.58,local.y));
    float tail=exp(-trail*6.2)*smoothstep(-.2,.15,local.x);
    float rings=sin(trail*87.-t*6.6+1.3*eddy.b);
    drift+=local*(rings*tail*.34);
    float r=length(uvPool+drift*.31);
    vec3 n=normalize(vec3(drift.x,1.,drift.y));
    vec3 skyRay=reflect(-eye,n);
    vec3 sky=mix(vec3(.51,.78,.85),vec3(1.,.83,.60),warm);
    float cloud=texture2D(ripple,skyRay.xz*.54+x*.13+drift*.24).b;
    float crown=texture2D(ripple,skyRay.xz*1.7+x*.23+drift*.39).b;
    float bough=smoothstep(.46,.61,cloud*.7+crown*.30-.25*skyRay.z);
    vec3 reflection=mix(sky,vec3(.039,.118,.076),bough);
    if(mirrorMix>.001){
     vec2 tex=reflectionPos.xy/reflectionPos.w+drift*.19;
     vec4 actual=texture2D(tDiffuse,clamp(tex,.001,.999));
     reflection=mix(reflection,actual.rgb*vec3(.88,.96,.95),actual.a*mirrorMix);
    }
    float deep=1.-smoothstep(.38,.97,r);
    float dapple=texture2D(ripple,x*.42+drift*.13).b;
    vec3 bed=mix(vec3(.225,.48,.304),vec3(.014,.158,.16),deep);
    bed*=.64+dapple*.75;
    float caustic=1.-smoothstep(.016,.099,abs(.98-wind.b-eddy.b*.76));
    bed+=caustic*caustic*(.012+.061*(1.-deep))*vec3(.72,1.,.7);
    vec2 shade=(local-vec2(.02,-.06))*vec2(3.3,8.6);
    bed*=1.-.56*exp(-dot(shade,shade));
    float fresnel=.14+.093*mirrorMix+.67*pow(1.-max(0.,dot(eye,n)),3.);
    vec3 col=mix(bed,reflection,fresnel);
    col*=1.-.56*smoothstep(.81,1.,r);
    col*=mix(vec3(1.),vec3(.20,.33,.51),night);
    col*=mix(vec3(1.),vec3(1.22,.94,.78),warm);
    float sparkle=pow(max(.0,dot(normalize(vec3(-.36,.76,-.68)),skyRay)),151.);
    float glint=smoothstep(.064,.098,drift.y)*(.21+.34*wind.b);
    float ripples=smoothstep(.76,.999,rings)*tail*.37;
    col+=mix(vec3(1.,.95,.71),vec3(.48,.78,1.),night)*(sparkle*.6+glint+ripples);
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 const reflect=pool.onBeforeRender,center=V(px,.34,pz)
 let last=-Infinity
 pool.onBeforeRender=function(renderer,scene,camera){
  const d=center.distanceTo(camera.position)
  uniforms.mirrorMix.value=1-T.MathUtils.smoothstep(d,11,15)
  if(d>=15)return
  const now=performance.now()
  if(now-last<75&&uniforms.time.value!==0)return
  last=now
  reflect.call(pool,renderer,scene,camera)
 }
 return pool
}

// One deforming surface for the fish, its forked tail, fins, whiskers and eyes.
function koi(){
 const list=[]
 function append(g,color){
  if(g.index)g=g.toNonIndexed()
  g.deleteAttribute('uv')
  if(!g.attributes.skinCoord)g.setAttribute('skinCoord',new T.BufferAttribute(new Float32Array(2*g.attributes.position.count).fill(-1),2))
  if(color){
   const c=new T.Color(color),cols=new Float32Array(g.attributes.position.count*3)
   for(let i=0;i<cols.length;i+=3)c.toArray(cols,i)
   g.setAttribute('color',new T.BufferAttribute(cols,3))
  }
  list.push(g)
 }
 function patch(nx,ny,vertex,skin=false){
  const coordsUV=[]
  const coords=[],colors=[],indices=[]
  for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){
   const [x,y,z,c]=vertex(i/nx,j/ny)
   if(skin)coordsUV.push(i/nx,j/ny)
   coords.push(x,y,z);colors.push(c.r,c.g,c.b)
   if(i<nx&&j<ny){
    const a=i*(ny+1)+j,b=a+ny+1
    indices.push(a,a+1,b,a+1,b+1,b)
   }
  }
  const g=new T.BufferGeometry()
  if(skin)g.setAttribute('skinCoord',new T.Float32BufferAttribute(coordsUV,2))
  g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals()
  append(g)
 }
 const cream=new T.Color(0xfff9e4),red=new T.Color(0xe6340c),gold=new T.Color(0xffb337)
 patch(80,40,(u,v)=>{
  const a=v*tau,cs=Math.cos(a),sn=Math.sin(a)
  const girth=.102*Math.pow(Math.max(0,Math.sin(Math.PI*u)),.56)*(1.53-1.13*u)+.019*u**10+.016*(1-u)**23
  const x=u*.552-.274,z=sn*girth,y=cs*girth*.89
  const s=u+.029*Math.sin(a*5+u*25)+.022*Math.cos(a*3-u*11)
  const mask=Math.min(Math.abs(s-.148)-.087+.031*(1-cs),Math.abs(s-.412+sn*.078)-.095,Math.abs(s-.698+cs*.073)-.077)
  const col=cream.clone().lerp(red,1-T.MathUtils.smoothstep(mask,-.004,.009))
  const gill=Math.abs(u-.239+.052*cs*cs)
  col.multiplyScalar((.89+.11*cs)*(1-.36*Math.exp(-gill*gill*4600)*sn*sn))
  return [x,y,z,col]
 },true)
 const mouth=new T.TorusGeometry(.016,.004,6,20).rotateY(Math.PI*.5).scale(1,.65,1).translate(-.274,0,0)
 append(mouth,0xe9a483)
 append(new T.SphereGeometry(.014,12,8).scale(.35,.62,1).translate(-.273,0,0),0x713e35)
 for(const side of [-1,1]){
  const spot=(x,y,z,r,col)=>append(new T.SphereGeometry(r,12,8).translate(x,y,z*side),col)
  spot(-.191,.032,.075,.014,0xa47a46)
  spot(-.194,.034,.079,.011,0x2a2120)
  spot(-.198,.039,.085,.0037,0xfffded)
  const points=[[-.26,.016,.021],[-.284,.015,.047],[-.266,.026,.085]].map(([x,y,z])=>V(x,y,z*side))
  append(new T.TubeGeometry(new T.CatmullRomCurve3(points),9,.0024,5),0xdca459)
  // Two lobes on the same vertical plane, with a slight twist along the rays.
  patch(12,24,(u,v)=>{
   const reach=.114+.092*v-.022*v**7
   const x=.245+u*reach
   const y=.009*u+side*(.023*v+u*(.088*v-.018*v**6))
   const z=(y-.01)*(.18+.29*u)+.006*u*Math.sin(4*v)
   const col=cream.clone().lerp(red,(1-u)**2*.84).lerp(gold,.14)
   return [x,y,z,col.multiplyScalar(.83+.17*Math.cos(v*tau*8))]
  })
  for(const x0 of [-.089,.085]){
   patch(12,16,(u,v)=>{
    const l=x0<0?1:.63
    const arc=u*(.81+.2*Math.sin(v*Math.PI))
    const x=x0+l*(arc*(.093+.018*v)+.032*v)
    const z=side*((x0<0?.066:.041)+l*.119*arc*(1-.76*v*v))
    const c=cream.clone().lerp(gold,.4).lerp(red,.49*(1-u))
    return [x,.002+.019*u+.005*Math.cos(v*5),z,c.multiplyScalar(.92+.13*Math.cos(v*tau*6))]
   })
  }
 }
 patch(36,6,(u,v)=>{
  const x=-.052+u*.244+v*.03
  return [x,.07-.049*u+v*.044*Math.sin(Math.PI*Math.pow(u,.58)),.009*v*Math.sin(4*u),cream.clone().lerp(red,.66*(1-v))]
 })
 const mesh=mergeGeometries(list)
 const fish=new T.Mesh(mesh,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:36,specular:0x626e62}))
 const p=mesh.attributes.position,n=mesh.attributes.normal
 const original=p.array.slice(),normal=n.array.slice()
 p.setUsage(T.DynamicDrawUsage);n.setUsage(T.DynamicDrawUsage)
 mesh.boundingSphere=new T.Sphere(V(),.57)
 // Repeated coordinates share one bending angle within each frame.
 const bands=Array.from({length:136},()=>({x:0,z:0,s:0,c:1}))
 function swim(t){
  const beat=t*5.27+.73*Math.sin(t*1.96),drive=.69+.29*Math.cos(t*1.96)
  for(let i=0;i<bands.length;i++){
   const b=bands[i],previous=bands[i-1],x=(i-52)*.006
   const a=drive*(.105*Math.sin(beat-6*x)+Math.pow(Math.max(x,0)*2.12,1.33)*1.04*Math.sin(beat-8.8*x))
   b.s=Math.sin(a);b.c=Math.cos(a)
   b.x=previous?previous.x+.006*b.c:x
   b.z=previous?previous.z+.006*b.s:0
  }
  const center=bands[52]
  for(let k=0;k<original.length;k+=3){
   const x=original[k],y=original[k+1],z=original[k+2],i=Math.floor(x/.006)+52
   const b=bands[i],dx=x-(i-52)*.006
   p.array[k]=b.x-center.x+dx*b.c-z*b.s
   p.array[k+2]=b.z-center.z+dx*b.s+z*b.c
   p.array[k+1]=y+Math.max(0,Math.abs(z)-.096)*.16*Math.sin(beat*.65+z*3)
   n.array[k]=normal[k]*b.c-normal[k+2]*b.s
   n.array[k+2]=normal[k]*b.s+normal[k+2]*b.c
  }
  p.needsUpdate=true;n.needsUpdate=true
 }
 return {fish,swim}
}

export function pond({scene,put,leaf,moss,R,px,pz,rx,rz}){
 const edge=(a,r,y)=>{
  const w=(1+.045*Math.sin(3*a+.67)+.027*Math.cos(5*a+.4))*r
  return V(px+rx*w*Math.cos(a),y,pz+rz*w*Math.sin(a))
 }
 const geo=new T.CircleGeometry(1,96)
 for(let i=0;i<geo.attributes.position.count;i++){
  const p=edge((i-1)*tau/96,i?1:0,.34)
  geo.attributes.position.setXYZ(i,p.x,-p.z,0)
 }
 const pool=surface(geo,px,pz)
 const u=pool.material.uniforms
 const {fish,swim}=koi()
 // Keep the highlights on the koi in phase with the surface normal map.
 fish.material.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{current:u.ripple,pondTime:u.time})
  shader.vertexShader='attribute vec2 skinCoord;varying vec2 scaleUv;varying vec3 koiPos;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nscaleUv=skinCoord;koiPos=(modelMatrix*vec4(position,1.)).xyz;')
  shader.fragmentShader='varying vec2 scaleUv;varying vec3 koiPos;uniform float pondTime;uniform sampler2D current;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 rippleUv=(koiPos.xz-vec2(0.,1.89))*vec2(.53,1.15)+vec2(.035,-.017)*pondTime;
   vec3 flow=texture2D(current,rippleUv).rgb;
   // Staggered scallops fade to average colour as the fish recedes.
   vec2 cells=scaleUv*vec2(26.,32.);
   float strength=smoothstep(.216,.28,scaleUv.x)*(1.-smoothstep(.82,.98,scaleUv.x));
   strength*=1.-smoothstep(.18,.62,max(fwidth(cells.x),fwidth(cells.y)));
   float arc=fract(cells.x+.5*mod(floor(cells.y),2.)+1.22*pow(abs(fract(cells.y)-.5),2.));
   float edge=smoothstep(.73,.93,arc);
   outgoingLight=outgoingLight*(1.-strength*.31*edge)+vec3(.101,.096,.076)*strength*(1.-smoothstep(.0,.16,arc));
   float veil=.09+.33*(1.-smoothstep(.333,.438,koiPos.y));
   outgoingLight=mix(outgoingLight,vec3(.044,.265,.234),veil);
   outgoingLight+=vec3(.22,.27,.25)*smoothstep(.8,1.,flow.g)*flow.b;
   #include <opaque_fragment>
  `)
 }
 scene.add(pool,fish)

 const stones=[],pebble=new T.SphereGeometry(1,10,7)
 const stone=new T.SphereGeometry(1,18,12),basalt=stone.attributes.position
 for(let i=0;i<basalt.count;i++){
  const x=basalt.getX(i),y=basalt.getY(i),z=basalt.getZ(i)
  const a=1+.064*Math.sin(6*x-4*z+1.2*y)+.045*Math.sin(5*z+y*4)
  basalt.setXYZ(i,x*a+.21*y,.86*y-.145*y**3+.084*Math.sin(x*4-z*3),z*a+.16*x*y)
 }
 stone.computeVertexNormals()
 const rock=new T.MeshStandardMaterial({roughness:.94})
 const pondWinter={value:0}
 rock.onBeforeCompile=s=>{
  s.uniforms.uWinter=pondWinter
  s.vertexShader='varying vec3 riverPos,riverN;\n'+s.vertexShader.replace('#include <project_vertex>',`
    riverPos=(instanceMatrix*vec4(transformed,1.)).xyz;
    riverN=normalize(mat3(instanceMatrix)*objectNormal);
    #include <project_vertex>`)
  s.fragmentShader=`
   varying vec3 riverPos,riverN;
   uniform float uWinter;
   float grit(vec2 p){
    vec3 k=fract(p.xyx*vec3(.1031,.103,.0973));k+=dot(k,k.yzx+33.33);
    return fract((k.x+k.y)*k.z);
   }
   float strata(vec2 p){
    vec2 g=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(grit(g),grit(g+vec2(1,0)),f.x),mix(grit(g+vec2(0,1)),grit(g+1.),f.x),f.y);
   }
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 loc=riverPos.xz+riverPos.y*vec2(.63,-.75);
    float clump=strata(loc*22.);
    float grain=strata(loc*157.);
    float wet=1.-smoothstep(.325,.374,riverPos.y+.009*clump);
    float mossCover=smoothstep(.55,.86,clump*.65+grain*.18+strata(loc*7.)*.52-.17);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.124,.167,.044),vec3(.45,.50,.48),uWinter),mossCover);
    diffuseColor.rgb*=(.66+.29*clump+.38*grain)*mix(vec3(1.),vec3(.43,.54,.52),wet);
    diffuseColor.rgb+=vec3(.08,.082,.064)*smoothstep(.86,.97,grain);
    if(uWinter>.01)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.92,.94),uWinter*smoothstep(.56,.88,riverN.y)*(1.-wet)*.66);
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor-=.58*wet;')
 }
 const smooth=new T.MeshLambertMaterial({color:0xffffff})
 const rockColors=[0x817d6d,0x9e9781,0xadb099,0x898071,0x73776f,0xac9d85]
 const grasses=[0x74934a,0x556d40,0x8aa562,0x98a84d]
 for(let i=0;i<51;i++){
  const a=(i+R(-.17,.17))*tau/51,j=R(.083,.129),h=R(.069,.145)
  const p=edge(a,.996+.022*Math.sin(a*11),.303+.012*Math.sin(a*9))
  const bulk=1+.17*Math.cos(a*7)+.12*Math.sin(a*9)
  const w=j*bulk,d=j*R(1.11,1.58)
  const size=.87+.26*Math.sin(a*3+.3)+.19*Math.sin(a*8-.4)
  p.y+=.019*Math.sin(5*a)-.006
  put(stone,rock,p,w,h*bulk*size,d,-a,R(-.34,.34),R(-.21,.21),rockColors[i%6])
  stones.push({x:p.x,z:p.z,w,d,angle:a})
  for(let k=0;k<4;k++){
   const d=R(.017,.054),v=edge(a+R(-.047,.047),R(.865,.981),.318+.012*Math.cos(a*8))
   put(pebble,smooth,v,d,d*.72,d*1.39,-a,0,0,[0x507568,0x7a9480,0xb0b698][k%3])
  }
  if(i%6===1){
   for(let j=0;j<8;j++){
    const d=R(.021,.067)
    put(pebble,smooth,edge(a+R(-.095,.095),1.046,.341),d*1.37,d*.57,d,-a,0,.23,grasses[j%4])
   }
  }
  if([0,22,26,29,34,39,45,49].includes(i)){
   const base=edge(a,1.03,.308)
   for(let j=0;j<13;j++){
    put(leaf,moss,base,.054,.19,R(.147,.382),a+j*2.4,-R(.69,1.43),R(-.46,.46),grasses[j%4])
   }
  }
 }
 // Radial ribs follow a shallow cup, with a narrow cleft at the stalk.
 const pad=new T.RingGeometry(.001,1,96,7,.095,tau-.19).rotateX(-Math.PI/2)
 const pp=pad.attributes.position,vein=[]
 for(let i=0;i<pp.count;i++){
  const x=pp.getX(i),z=pp.getZ(i),a=Math.atan2(z,x),r=Math.hypot(x,z)
  const f=1+.04*Math.sin(5*a)+.026*Math.sin(11*a+r)
  pp.setXYZ(i,x*f+.046*r,.012+.065*r**3*(1+Math.sin(4*a+.4))+.017*r*Math.sin(11*a),z*f)
  const lum=.67+.36*r+.07*Math.sin(a*6)+.05*Math.cos(r*12)
  vein.push(lum,lum,.76*lum)
 }
 pad.setAttribute('color',new T.Float32BufferAttribute(vein,3));pad.computeVertexNormals()
 const lily=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 lily.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 lotus;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n lotus=position.xz;')
  s.fragmentShader='varying vec2 lotus;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float a=atan(lotus.y,lotus.x),r=length(lotus);
   float lines=pow(.5+.5*cos(a*15.+.47*sin(a*6.+r*3.)),22.);
   diffuseColor.rgb+=vec3(.091,.097,.021)*(lines+.86*smoothstep(.91,.99,r));
  `)
 }
 const petal=new T.SphereGeometry(1,12,9),attr=petal.attributes.position,rose=[]
 for(let i=0;i<attr.count;i++){
  const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i)
  attr.setXYZ(i,x*(1-.47*y),y,z*.14+y*y*.5-x*x*.34)
  rose.push(1,1-.43*y*y,1-.27*y*y)
 }
 petal.setAttribute('color',new T.Float32BufferAttribute(rose,3));petal.computeVertexNormals()
 const blossom=new T.MeshLambertMaterial({vertexColors:true})
 for(const [a,r,d,bloom] of [[.37,.74,.114,0],[.65,.73,.126,1],[.84,.79,.081,0],[2.2,.765,.095,0],[2.39,.751,.142,1],[2.56,.73,.108,0],[3.2,.77,.117,0],[3.53,.727,.104,1],[4.94,.81,.081,0],[5.13,.8,.101,0],[5.27,.79,.116,0],[5.49,.76,.136,1]]){
  const p=edge(a,r,.349+R(0,.005))
  put(pad,lily,p,d*1.17,d,d,R(0,tau),0,0,[0x457c51,0x638f52,0x35755e][Math.floor(a*6)%3])
  if(!bloom)continue
  for(let ring=0;ring<2;ring++)for(let j=0;j<8;j++){
   const b=j*tau/8+.36*ring
   const v=p.clone().add(V(Math.sin(b)*d*(.32-.11*ring),d*(.257+.143*ring),Math.cos(b)*d*(.32-.11*ring)))
   put(petal,blossom,v,.21*d,d*(.43-ring*.08),.18*d,b,1.06-ring*.46+.08*Math.sin(41*b),0,ring?0xffefdd:0xef9ca4)
  }
  for(let j=0;j<11;j++){
   const t=tau*j/11
   put(pebble,smooth,p.clone().add(V(Math.cos(t)*d*.17,d*.565,Math.sin(t)*d*.17)),d*.037,d*.106,d*.037,t,0,0,0xffcf61)
  }
  put(pebble,smooth,p.clone().add(V(0,d*.49,0)),d*.157,d*.158,d*.157,0,0,0,0xf6bb43)
 }
 function tick(ms,phase=1){
  const t=ms*.001,a=t*.509+.74+.114*Math.sin(t*.98)
  const yaw=Math.atan2(rz*.416*Math.cos(a),rx*.529*Math.sin(a))
  fish.position.set(px+rx*.529*Math.cos(a),.354+.016*Math.sin(t*2.2),pz+rz*.416*Math.sin(a))
  fish.rotation.set(.07*Math.cos(t*2.2),yaw,.08*Math.sin(t*1.6))
  swim(t)
  u.wake.value.set(fish.position.x,fish.position.z,Math.cos(yaw),-Math.sin(yaw))
  u.night.value=phase===3?1:0
  u.warm.value=phase===2?1:phase===0?.32:0
  u.time.value=t%4096
 }
 function setSeason(s){
  pondWinter.value=s===3?1:0
  lily.color.set([0xffffff,0xd4f2d8,0xd6b570,0x7d918e][s])
  smooth.color.set([0xffffff,0xf4faf0,0xe6d2b0,0xc6d3d6][s])
 }
 tick(0)
 return {pool,fish,tick,stones,setSeason,blossom}
}
