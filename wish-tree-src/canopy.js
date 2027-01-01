import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const V=(...p)=>new T.Vector3(...p),C=c=>new T.Color(c),A=2*Math.PI,clamp=T.MathUtils.clamp
const radial=(a,r,y=0)=>V(r*Math.sin(a),y,r*Math.cos(a))

function wood(gr,im){
 const W=512,H=256
 const g=gr.cloneNode();g.width=W;g.height=H
 const ctx=g.getContext('2d')
 let seed=758
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 for(let i=0;i<2;i++)ctx.putImageData(im,i*256,0)
 // Grain follows the length of each limb. Fissures taper, split and turn around knots.
 const eyes=[[80,63,19,6],[282,180,13,5],[440,106,29,9],[160,220,21,6]]
 const ribbons=[]
 for(let i=0;i<180;i++){
  const base=rand()*H, x0=rand()*W, span=14+rand()**2*176
  const width=i<28?1.6+rand()*3:.35+rand()*.9
  const mark=new Path2D(),points=[]
  let minY=Infinity,maxY=-Infinity
  for(let j=0;j<=20;j++){
   const t=j/20,x=x0+t*span,u=x%W
   let y=base+3.5*Math.sin(u*A/128+base*.084)+1.5*Math.cos(u*A/64+base*.26)+.9*Math.sin(u*A/32+base)+rand()*.8
   for(const [cx,cy,l,w] of eyes){
    const d=y-cy
    if(Math.abs(d)<w*3&&Math.abs(u-cx)<l*2.5)y+=Math.sign(d)*w*1.5*Math.exp(-1*((u-cx)/l)**2*.63-Math.abs(d)/w*.84)
   }
   const r=width*(.27+.73*rand())*Math.sin(t*Math.PI)
   if(y-r<minY)minY=y-r
   if(y+r>maxY)maxY=y+r
   mark.lineTo(x,y-r)
   points.push([x,y+r])
  }
  for(let j=points.length-1;j>=0;j--)mark.lineTo(...points[j])
  mark.closePath()
  ribbons.push([mark,rand()>.75?'#ffe8b47c':i<28?'#27110a9e':'#1d0f0884',x0+span>W,minY<0,maxY>H])
 }
 for(const [p,color,wrapX,wrapTop,wrapBot] of ribbons){
  const xs=wrapX?[0,-W]:[0]
  const ys=wrapTop?[0,H]:wrapBot?[0,-H]:[0]
  for(const y of ys)for(const x of xs){
   ctx.save();ctx.translate(x,y)
   ctx.save();ctx.translate(0,1);ctx.fillStyle='#fff6ca8a';ctx.fill(p);ctx.restore()
   ctx.fillStyle=color;ctx.fill(p)
   ctx.restore()
  }
 }
 for(const [x,y,l,w] of eyes){
  for(let i=5;i>=1;i--){
   ctx.fillStyle=i===1?'#3a1a13bd':i%2?'#76483088':'#ffdf9b75'
   ctx.beginPath();ctx.ellipse(x+i*.7,y,l*i/5,w*i/5,-.05,0,A);ctx.fill()
  }
 }
 const tex=new T.CanvasTexture(g)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
 return tex
}

// The silhouette, branching veins and pigment share physical blade coordinates.
// Leave RGB outside the silhouette intact so downsampled edges stay green.
function bladeTexture(gr,im){
 const sheet=gr.cloneNode(),W=128,H=256
 sheet.width=W;sheet.height=H
 const ctx=sheet.getContext('2d')
 const rib=t=>64+2*Math.sin(t*A)*Math.sin(t*Math.PI)
 const breadth=t=>51*Math.sin(Math.PI*t)**.73*(1.34-.7*t)
 const pixel=t=>H*.945*(1-t)
 const color=ctx.createLinearGradient(0,H,0,0)
 color.addColorStop(0,'#788e80');color.addColorStop(.42,'#accdcc');color.addColorStop(.85,'#dfeca9');color.addColorStop(1,'#ffeab1')
 ctx.fillStyle=color;ctx.fillRect(0,0,W,H)
 const grain=ctx.getImageData(0,0,W,H)
 for(let j=0;j<H;j++){
  const t=1-j/pixel(0),center=rib(t)
  for(let i=0;i<W;i++){
   const x=(i-center)*2,k=(j*W+i)*4
   const d=(im.data[(k*2)%im.data.length]-216)*.48+7*Math.sin(.084*x+j*.054)+6*Math.cos(.22*j-.079*Math.abs(x))
   const val=d+(x<0?-17:7)-34*Math.exp(-Math.abs(x)*.081)
   for(let b=0;b<3;b++)grain.data[k+b]+=val
  }
 }
 ctx.putImageData(grain,0,0)
 // Veins emerge alternately from the rib and split as they approach the teeth.
 for(const sign of [-1,1])for(let j=0;j<9;j++){
  const root=.016+j*.096+sign*.012
  const end=root+.187*(1-root**2)
  const point=q=>{
   const t=root+(end-root)*(.61*q+.39*q*q)
   return [rib(t)+sign*breadth(end)*q,pixel(t)]
  }
  for(let k=1;k<5;k++){
   const q=.17*k,[x,y]=point(q),len=9*(1-root)*(1.4-q)
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+sign*len*.44,y-6.5,x+sign*len*.54,y-1.94*len)
   ctx.lineWidth=1;ctx.strokeStyle='#fffabe82';ctx.stroke()
  }
  for(const offset of [1.5,0]){
   ctx.beginPath()
   for(let k=0;k<=8;k++){const [x,y]=point(k/8);ctx.lineTo(x,y+offset)}
   ctx.strokeStyle=offset?'#43592e54':'#fffbbddc'
   ctx.lineWidth=(offset?2.2:1.6)*(1-root*.68);ctx.stroke()
  }
 }
 ctx.beginPath()
 for(const side of [1,-1])for(let j=0;j<=32;j++){
  const t=(side>0?j:32-j)/32
  ctx.lineTo(rib(t)+side*(1.7-1.5*t),pixel(t))
 }
 ctx.lineTo(62,H);ctx.lineTo(66,H);ctx.fillStyle='#fff3a6';ctx.fill()
 const data=ctx.getImageData(0,0,W,H).data
 for(let j=0;j<H;j++){
  const t=1-j/pixel(0)
  for(const side of [1,-1]){
   const tooth=(t*26+.19*Math.sin(t*39+side)+side*.31)%1
   const rim=t<0?1.8:breadth(t)*(1+.028*side*Math.sin(11*t)+.018*Math.sin(t*32+side)-.032*tooth)
   for(let i=side===1?64:63;i>=0&&i<W;i+=side){
    const k=(j*W+i)*4,gap=rim-Math.abs(i-rib(t))
    data[k+3]=255*clamp(gap+.5,0,1)
    if(gap<2.5&&gap>-1){data[k]+=36;data[k+1]+=23;data[k+2]-=19}
   }
  }
 }
 const tex=new T.DataTexture(data,W,H)
 tex.flipY=true;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter
 tex.magFilter=T.LinearFilter;tex.anisotropy=4;tex.needsUpdate=true
 return tex
}

export function grow({gr,im,bark,leafMat,branches,buds,tops,surfaces,put,ball,moss,mat,scene,tmp}){
 let seed=47824
 const R=(lo=0,hi=1)=>lo+(hi-lo)*((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(R()*a.length)]
 bark.map=wood(gr,im);bark.bumpMap=bark.map;bark.bumpScale=.026
 const barkMoss={value:new T.Color(0x4f6835)},barkWinter={value:0}
 bark.customProgramCacheKey=()=>'bark-fissure-moss'
 bark.onBeforeCompile=s=>{
  s.uniforms.barkMoss=barkMoss;s.uniforms.barkWinter=barkWinter
  s.vertexShader='varying vec3 barkPos,barkN;\n'+s.vertexShader.replace('#include <project_vertex>',`barkPos=(modelMatrix*vec4(transformed,1.)).xyz;
   barkN=normalize(mat3(modelMatrix)*objectNormal);
   #include <project_vertex>`)
  s.fragmentShader='varying vec3 barkPos,barkN;uniform vec3 barkMoss;uniform float barkWinter;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float ridge=sin(barkPos.x*46.+sin(barkPos.y*7.)*2.4+barkPos.z*42.)*cos(barkPos.y*13.+barkPos.x*11.);
   float fine=sin(barkPos.x*98.-barkPos.z*84.+barkPos.y*16.)*.5+.5;
   diffuseColor.rgb*=1.+.11*ridge+.05*(fine-.5);
   float rootZone=(1.-smoothstep(.55,1.42,barkPos.y))*smoothstep(.26,.72,barkN.y);
   float patchN=.5+.5*sin(barkPos.x*6.2+barkPos.z*5.4)*cos(barkPos.y*8.5-barkPos.x*4.1);
   float mossMask=rootZone*smoothstep(.34,.78,patchN);
   diffuseColor.rgb=mix(diffuseColor.rgb,barkMoss,mossMask*.74);
   if(barkWinter>.01){
    float snowBark=barkWinter*smoothstep(.56,.88,barkN.y)*smoothstep(.15,.72,patchN+.25);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.89,.92,.94),snowBark*.62);
   }`)
 }
 const setBarkSeason=s=>{
  barkWinter.value=s===3?1:0
  barkMoss.value.set([0x4f6835,0x3f5e32,0x8b773c,0x93a29e][s])
 }
 leafMat.map=bladeTexture(gr,im)
 leafMat.alphaTest=.42
 leafMat.emissive.set(0x101906);leafMat.emissiveIntensity=.25
 function branch(points,r,end=.014){
  const path=new T.CatmullRomCurve3(points)
  const n=r>.55?44:r>.24?15:r>.1?10:r>.05?5:3,sides=r>.55?24:r>.24?12:r>.1?8:r>.05?5:4
  const g=new T.TubeGeometry(path,n,1,sides,false),{position:pos,uv}=g.attributes,colors=[]
  const phase=R(0,A),stretch=clamp(path.getLength()/(2+r*7),.17,1.3)
  for(let j=0;j<=n;j++){
   const t=j/n,p=path.getPointAt(t),w=end+(r-end)*(1-t)**1.24
   for(let k=0;k<=sides;k++){
    const v=k*A/sides,u=v+t*.87+.094*Math.sin(t*12+2*v+phase),i=j*(sides+1)+k
    const fold=.52*Math.cos(5*u+Math.sin(3*t))+.29*Math.cos(9*u-t*7)+.17*Math.sin(16*u+12*t)
    const pt=V().fromBufferAttribute(pos,i).sub(p).multiplyScalar(w*(1+.19*fold)).add(p)
    pos.setXYZ(i,pt.x,pt.y,pt.z)
    uv.setXY(i,t*stretch+phase*.19,k/sides+.045*Math.sin(t*6+v+phase)+.08*t)
    const col=C(0x2b201c).lerp(C(0xb68a63),clamp(.425+.406*fold+.09*Math.cos(2*v+phase+t*8),0,1))
    colors.push(col.r,col.g,col.b)
   }
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
  const normal=g.attributes.normal
  for(let j=0;j<=n;j++){
   const i=j*(sides+1),q=V().fromBufferAttribute(normal,i).add(V().fromBufferAttribute(normal,i+sides)).normalize()
   normal.setXYZ(i,q.x,q.y,q.z);normal.setXYZ(i+sides,q.x,q.y,q.z)
  }
  branches.push(g)
  return path
 }
 const trunk=branch([[-.66,.1,0],[-.28,.85,0],[-.15,1.61,-.18],[-.64,2.33,-.04],[-.63,3,.06],[.14,3.81,-.24],[.3,4.83,-.15],[-.08,5.65,.05],[.14,6.45,0],[-.23,7.04,.08]].map(p=>V(...p)),.71,.078)
 for(let i=0;i<12;i++){
  const a=A*i/12+R(-.19,.19),t=R(.15,.32),r=R(1.12,2.08)
  const pts=[trunk.getPointAt(t)]
  for(let j=1;j<=6;j++){
   const k=j/6,base=trunk.getPointAt(.015+(t-.015)*(1-k)**1.65)
   pts.push(base.add(radial(a+.23*Math.sin(6*k+i),r*(.37*k+.63*k**3),R(-.05,.06))))
  }
  branch(pts,R(.205,.347),.017)
 }
 const tuft=new T.SphereGeometry(1,12,8)
 for(let j=0;j<82;j++){
  const a=R(0,A),d=R(.62,1.85),v=radial(a,d,.39-.086*d);v.x-=.5
  const s=R(.041,.15)
  put(tuft,moss,v,s,s*.47,s*.84,a,.12,0,pick([0x617148,0x728051,0x8c965e]))
 }
 branch([[-1.25,.15,.25],[-.75,.72,.27],[-.46,1.36,.29],[-.72,1.97,.16],[-1.22,2.43,.24],[-1.97,2.73,.38],[-2.7,2.91,.39]].map(p=>V(...p)),.37,.056)
 branch([[.36,.07,.28],[.04,.46,.32],[.09,1.14,.33],[-.25,1.86,.36],[-.51,2.49,.25],[-.3,3.16,.23],[.04,3.79,.16]].map(p=>V(...p)),.28,.043)
 // Attachment fraction, azimuth, reach, rise, terminal arch.
 const limbs=[
  [.195,-1.39,4.57,1.24,.35],[.27,1.12,4.44,.98,.17],[.32,-2.56,3.68,1.5,.43],
  [.34,2.46,3.51,1.42,.28],[.36,-.45,3.72,1.39,.21],[.4,3.18,3.58,1.82,.45],
  [.46,-1.62,3.78,1.62,.26],[.51,.42,3.08,1.12,.12],[.55,1.54,4.02,1.19,.27],
  [.59,-2.4,2.9,1.24,.35],[.61,2.43,2.92,1.75,.1],[.68,-.65,2.23,1.04,.35],
  [.71,1.06,2.44,1.26,.15],[.76,-1.75,1.96,1.25,.3],[.81,3.0,1.81,1.14,.47],
  [.85,.53,1.73,1.07,.14],[.92,1.98,1.39,.846,.11]]
 for(let [t,a,r,h,arch] of limbs){
  let start=trunk.getPointAt(t),pts=[start]
  const bend=R(-.21,.21)
  for(let i=1;i<=6;i++){
   const k=i/6
   pts.push(start.clone().add(radial(a+bend*Math.sin(k*5),r*k,h*k+arch*Math.sin(k*5)+R(-.09,.09))))
  }
  let main=branch(pts,.365-.235*t,.028)
  for(let i=0;i<8;i++){
   let q=main.getPointAt(.25+i*.104+R(-.018,.018)),az=a+(i%2?1:-1)*R(.59,1.47),l=R(.48,1.16),rise=R(.32,1.04)
   const roll=R(-.34,.34)
   let fork=branch([q,q.clone().add(radial(az+roll,l*.48,rise*.69)),q.clone().add(radial(az,l,rise))],.084)
   for(let k=0;k<4;k++){
    let p=fork.getPointAt(.29+.235*k)
    let v=p.clone().add(radial(az+k*2.4,R(.19,.58),R(.04,.39)))
    branch([p,p.clone().lerp(v,.53).add(V(0,.095,0)),v],.036,.009)
    buds.push(v)
   }
  }
 }
 const timber=new T.Mesh(mergeGeometries(branches),bark)
 timber.castShadow=timber.receiveShadow=true;scene.add(timber)
 const leaf=new T.BufferGeometry(),verts=[],shades=[],uv=[],idx=[]
 const rows=4
 for(let j=0;j<=rows;j++){
  const k=j/rows,arc=Math.sin(Math.PI*k),w=.212*arc**.72*(1.17-.43*k)+.002
  for(let i=0;i<3;i++){
   const n=i-1
   const edge=w*n*(1+.06*n+.036*Math.cos(19*k+2*n))
   verts.push(edge+.035*arc,.141*arc-k*k*.41-(.051*n*n+.023*Math.abs(n))*arc+n*k*.078*arc+.012*arc*Math.sin(18*k+n)*n*n,k)
   const shade=(.71+.43*k)*(1-.09*n+.065*n*n)
   shades.push(shade,shade,shade);uv.push(.5+n*(.069+1.97*w),k)
  }
  if(j<rows)for(let i=j*3;i<j*3+2;i++)idx.push(i,i+3,i+1,i+3,i+4,i+1)
 }
 leaf.setAttribute('position',new T.Float32BufferAttribute(verts,3));leaf.setAttribute('color',new T.Float32BufferAttribute(shades,3));leaf.setAttribute('uv',new T.Float32BufferAttribute(uv,2));leaf.setIndex(idx);leaf.computeVertexNormals()
 const leaves=[],snow=mat(0xfffaf2)
 for(let p of buds){
  const az=R(0,A),lum=clamp(.77+(p.y-4)*.068+p.z*.04+R(-.13,.19),.46,1.18)
  const count=Math.floor(R(8,16)),base=R(.17,.78),scale=R(.83,1.14),slope=R(-.29,.48)
  for(let j=0;j<count;j++){
   const a=az+j*2.399+R(-.25,.25),sz=scale*R(.275,.652),pitch=slope+R(-.62,.42)
   const q=p.clone().add(radial(a,R(.008,.035),R(-.012,.019)))
   put(leaf,leafMat,q,sz*R(.68,1.29),sz,sz,a,pitch,R(-.62,.62))
   leaves.push({lum:lum*R(.78,1.18),mix:clamp(base+R(-.31,.32),0,1)})
   const tip=V(0,-sz*.41,sz).applyEuler(tmp.rotation).add(q)
   surfaces.push(tip,q.clone().lerp(tip,.58).add(V(0,.129,0)))
   if(j%2===0)tops.push(tip)
  }
  if(R()<.47)put(ball,snow,p.clone().add(V(0,.126,0)),.266,.069,.186,az)
 }
 return {timber,leaf,leaves,snow,trunk,setBarkSeason}
}

