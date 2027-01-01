import * as T from 'three'
const V=(...a)=>new T.Vector3(...a),tau=Math.PI*2
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x)
function texture(n,paint){
 const c=document.createElement('canvas');c.width=c.height=n
 paint(c.getContext('2d'),n)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
export function ritual({scene,camera,personal,mine,cam,angle,radius,radial,done,renderer}){
 const end=mine.end,s=mine.s
 const origin=mine.v.clone()
 const base=new T.Quaternion().setFromEuler(new T.Euler(0,mine.yaw,mine.tilt,'YXZ'))
 const a=angle(origin),direction=radial(a,1),axis=radial(a+Math.PI/2,1)
 const status=document.querySelector('#ceremony'),word=status.querySelector('span')
 const duration=4480
 let built=false
 let plaque,carving,face,tie,tube,glow,ring,burst,dummy
 let run=null

 function settle(){
  if(!plaque)return
  plaque.position.copy(origin);plaque.quaternion.copy(base);plaque.scale.setScalar(s)
 }
 function hideFX(){
  if(!built)return
  burst.visible=glow.visible=ring.visible=false;status.hidden=true;face.material.depthTest=true
 }
 function ensureBuilt(){
  if(built)return
  built=true
  plaque=new T.Group();carving=new T.Group()
  personal.add(plaque);plaque.add(carving)
  // A separate thin engraved board carries the user's own paper portrait.
  mine.rope.visible=false
  face=mine.mesh;carving.add(face);face.position.set(0,-.038,.053);face.scale.set(.86,.85,1);face.rotation.set(0,0,0)
  const outline=new T.Shape()
  outline.moveTo(-.435,-.41);outline.quadraticCurveTo(-.435,-.50,-.345,-.50);outline.lineTo(.345,-.50)
  outline.quadraticCurveTo(.435,-.50,.435,-.41);outline.lineTo(.435,.287)
  outline.quadraticCurveTo(.435,.344,.39,.362);outline.lineTo(.079,.499)
  outline.quadraticCurveTo(0,.53,-.079,.499);outline.lineTo(-.39,.362);outline.quadraticCurveTo(-.435,.344,-.435,.287);outline.closePath()
  const hole=new T.Path();hole.absarc(0,.403,.038,0,tau,true);outline.holes.push(hole)
  const wood=texture(256,c=>{
   c.fillStyle='#c38851';c.fillRect(0,0,256,256)
   for(let j=0;j<200;j++){
    c.strokeStyle=j%4?'#5031192a':'#f6dc9899';c.lineWidth=.4+j%4*.35;c.beginPath()
    for(let k=0;k<=256;k+=6)c.lineTo(j*1.3+2.6*Math.sin(k*.074+j*.08)+Math.sin(k*.14+j*.1),k)
    c.stroke()
   }
  })
  wood.wrapS=wood.wrapT=T.RepeatWrapping
  const board=new T.Mesh(new T.ExtrudeGeometry(outline,{depth:.053,bevelSize:.013,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.0265),new T.MeshStandardMaterial({map:wood,roughness:.74,emissive:0x341d0b}))
  carving.add(board)
  const brass=new T.Mesh(new T.TorusGeometry(.042,.007,6,18),new T.MeshBasicMaterial({color:0xeabf78}));brass.position.set(0,.403,.045);carving.add(brass)
  settle()
  tie=new T.Group();personal.add(tie)
  const start=V(0,.404,.051).multiplyScalar(s).applyQuaternion(base).add(origin)
  const crimson=new T.MeshLambertMaterial({color:0xb53926,emissive:0x430907})
  const cordPath=[start,start.clone().lerp(end,.65).addScaledVector(direction,.023)]
  for(let i=0;i<=16;i++){
   const f=i/16
   cordPath.push(end.clone().addScaledVector(direction,.039*Math.cos(f*tau*1.94)).addScaledVector(axis,.04*(f-.5)).add(V(0,.048*Math.sin(f*tau*1.94),0)))
  }
  const knot=end.clone().addScaledVector(direction,.055)
  cordPath.push(knot)
  for(const side of [-1,1]){
   for(let j=1;j<=8;j++){
    const t=j/8
    cordPath.push(knot.clone().addScaledVector(axis,side*.071*Math.sin(t*Math.PI)).add(V(0,.023*Math.sin(t*tau)+.019*Math.sin(t*Math.PI),0)))
   }
  }
  cordPath.push(knot.clone().addScaledVector(axis,.028).add(V(0,-.063,0)),knot.clone().addScaledVector(axis,.056).add(V(0,-.12,0)))
  tube=new T.TubeGeometry(new T.CatmullRomCurve3(cordPath),96,.007,5,false)
  tie.add(new T.Mesh(tube,crimson))
  const haloMap=texture(128,c=>{
   const g=c.createRadialGradient(64,64,0,64,64,64)
   g.addColorStop(0,'#ffda7200');g.addColorStop(.36,'#ffda7244');g.addColorStop(.54,'#ffd785c9');g.addColorStop(.8,'#ffcc5c35');g.addColorStop(1,'#ffbc5500')
   c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  glow=new T.Sprite(new T.SpriteMaterial({map:haloMap,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
  glow.position.copy(origin).addScaledVector(direction,.018);personal.add(glow)
  ring=new T.Mesh(new T.TorusGeometry(.699,.007,6,64),new T.MeshBasicMaterial({color:0xffde80,transparent:true,depthWrite:false}))
  ring.position.z=.02;carving.add(ring)
  const petal=new T.SphereGeometry(1,6,4)
  burst=new T.InstancedMesh(petal,new T.MeshBasicMaterial({side:T.DoubleSide}),34)
  dummy=new T.Object3D()
  for(let i=0;i<burst.count;i++)burst.setColorAt(i,new T.Color([0xfff5df,0xffd1be,0xeeb491,0xffe4cb,0xffbfad][i%5]))
  burst.frustumCulled=false;personal.add(burst)
  hideFX()
 }
 function begin(reduced){
  ensureBuilt()
  const target={x:origin.x,z:origin.z,yaw:cam.yaw+Math.atan2(Math.sin(a-cam.yaw),Math.cos(a-cam.yaw)),height:origin.y+.047,pitch:.036,d:Math.max(s*4.6,s*3.82/camera.aspect)}
  run={at:performance.now(),from:{...cam},target}
  personal.visible=true;tie.visible=false;status.hidden=false;word.textContent='心愿升起'
  document.body.classList.add('tying');renderer.shadowMap.needsUpdate=true
  if(reduced)finish()
 }
 function finish(){
  if(!run)return
  Object.assign(cam,run.target);run=null;settle();tie.visible=true;tube.setDrawRange(0,Infinity)
  hideFX();document.body.classList.remove('tying');renderer.shadowMap.needsUpdate=true
  done()
 }
 function before(time){
  if(!run)return
  const t=time-run.at
  if(t>=duration){finish();return}
  const u=ease(clamp((t-540)/1840))
  for(const k of Object.keys(run.from))cam[k]=T.MathUtils.lerp(run.from[k],run.target[k],u)
  cam.yaw+=Math.sin(u*Math.PI)*.175;cam.pitch+=Math.sin(u*Math.PI)*.045
 }
 function after(time){
  if(!run)return
  const t=time-run.at,lift=ease(clamp(t/900)),travel=ease(clamp((t-920)/1520))
  // Keep the moving charm in the tracking camera's frustum until the final approach.
  
  const anchor=camera.worldToLocal(origin.clone())
  const approach=ease(clamp((t-1850)/590))
  const depth=T.MathUtils.lerp(.87,Math.max(.55,-anchor.z),approach)
  const pos=V(depth*.048*Math.sin(travel*tau),depth*(-.045+.139*lift-.086*travel),-depth)
  plaque.position.copy(camera.localToWorld(pos.lerp(anchor,approach)))
  plaque.scale.setScalar(T.MathUtils.lerp(.178*depth*Math.min(1,camera.aspect*1.65)*(.75+.25*lift),s,approach))
  plaque.quaternion.copy(camera.quaternion).slerp(base,travel)
  plaque.rotateY((1-travel)*.36*Math.sin(t*.0036));plaque.rotateZ((1-travel)*.11*Math.sin(t*.006))
  const tieT=clamp((t-2380)/840)
  tie.visible=tieT>0;tube.setDrawRange(0,30*Math.floor(96*ease(tieT)))
  word.textContent=t<780?'心愿升起':t<2380?'飞向枝头':t<3210?'系上红绳':'愿有所归'
  const bloom=clamp((t-3000)/1450),gold=clamp((t-3350)/1120)
  burst.visible=bloom>0
  if(burst.visible){
   for(let i=0;i<burst.count;i++){
    const f=clamp(bloom*1.28-i%6*.046),ang=i*2.399
    const reach=.056+(.3+i%11*.041)*(1-(1-f)**2)
    dummy.position.copy(origin).addScaledVector(axis,Math.cos(ang)*reach+.085*f*f).addScaledVector(direction,Math.sin(ang*4)*reach*.54+.098)
    dummy.position.y+=Math.sin(ang)*reach*.72+.34*f-.57*f*f
    dummy.rotation.set(ang+f*7,f*4,ang*.83-f*4)
    dummy.scale.set(.014,.034,.005).multiplyScalar(Math.sin(Math.PI*f)**.6)
    dummy.updateMatrix();burst.setMatrixAt(i,dummy.matrix)
   }
   burst.instanceMatrix.needsUpdate=true
  }
  ring.visible=glow.visible=gold>0
  ring.material.opacity=.86*Math.sin(gold*Math.PI);ring.scale.setScalar(.82+.37*gold)
  glow.material.opacity= .43*Math.sin(gold*Math.PI);glow.scale.setScalar(s*(1.92+gold*.78))
 }
 return {ensureBuilt,begin,finish,before,after,get busy(){return !!run}}
}
