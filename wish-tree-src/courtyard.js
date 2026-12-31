import {groundContact} from './contact.js'
import {groom} from './coat.js'
import * as T from 'three'
import {residents} from './residents.js'
import {heroes} from './heroes.js'
import {pond} from './pond.js'
import {cicada,stool} from './extras.js'
const V=(...p)=>new T.Vector3(...p)
export const floor=(x,z)=>-.09+.42*Math.sqrt(Math.max(0,1-(x/4.82)**2-(z/4.02)**2))
const site=[
 ['苏弟','老黄牛',-1.75,2.55,1.36,.52,.205],
 ['鲤鱼炫','锦鲤',0,1.89,1.1,0],
 ['乔乔','猛虎',2.45,.08,.84,-.34,.18],
 ['凯文','扎啤',3.53,1.26,.83,-.26,-.12],
 ['小唯','小兔',-3.32,1.47,.92,.26,-.56],
 ['邦邦','熊猫',-3.16,-.50,.96,.34,.57],
 ['花生米','花生',1.04,.69,.82,-.24,-.12],
 ['了了','白猫',-1.04,.70,.78,.36,.23],
 ['Danking','闪电蛋',1.77,2.65,1.25,-.36,-.03],
 ['知了','树上知了',-.45,.42,.56,0,-.22],
 ['红塑料凳','夜宵专座',2.86,2.02,.56,-.36,.26]
]
const px=0,pz=1.89,rx=1.31,rz=.79
export const clear=(x,z)=>Math.hypot((x-px)/rx,(z-pz)/rz)<1.19||site.some(([,kind,a,b,h])=>kind!=='树上知了'&&Math.hypot(x-a,z-b)<.57*h+.075)
export function courtyard({scene,put,leaf,grass,timber,moss,R,trunk}){
 const creatures=[...heroes(),...residents(),cicada(),stool()]
 const water=pond({scene,put,leaf,moss,R,px,pz,rx,rz})
 timber.updateMatrixWorld(true)
 const ray=new T.Raycaster()
 
 const occupants=site.map(([name,kind,x,z,h,facing,yaw=facing])=>{
  if(name==='鲤鱼炫')return {name,kind,root:water.fish,point:V(px,.335,pz),yaw,h}
  const {root,tick}=creatures.find(c=>c.name===name)
  if(kind==='树上知了'){
   const aim=trunk?trunk.getPointAt(.185):V(-.24,1.28,-.06)
   const probe=V(aim.x-.38,aim.y+.06,aim.z+1.85)
   ray.set(probe,aim.clone().sub(probe).normalize())
   const hit=ray.intersectObject(timber,false)[0]
   const spot=hit?hit.point.clone():V(-.42,1.28,.54)
   // Use smooth radial outward normal from trunk axis so bark grooves never twist the cicada sideways.
   const out=spot.clone().sub(aim).setY(.14).normalize()
   const up=trunk?trunk.getTangentAt(.185).normalize():V(.10,1,-.06).normalize()
   const side=V().crossVectors(up,out).normalize()
   const alignedUp=V().crossVectors(out,side).normalize()
   const basis=new T.Matrix4().makeBasis(side,alignedUp,out)
   root.scale.setScalar(h)
   root.quaternion.setFromRotationMatrix(basis)
   root.position.copy(spot).addScaledVector(out,.095).addScaledVector(alignedUp,-h*.44)
   root.traverse(m=>{if(m.isMesh&&!m.material.transparent){m.castShadow=true;m.receiveShadow=true}})
   scene.add(root)
   const viewYaw=Math.atan2(out.x,out.z)
   return {name,kind,root,tick,point:spot.clone().addScaledVector(out,.11),yaw:viewYaw,h}
  }
  const base=floor(x,z)
  root.scale.setScalar(h);root.position.set(x,base-.026,z);root.rotation.y=facing
  if(name==='苏弟'){
   const normal=V(x*.42/(4.82**2),base+.09,z*.42/(4.02**2)).normalize()
   root.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(V(0,1,0),normal))
   root.position.y=base-.012
  }
  root.traverse(m=>{if(m.isMesh&&!m.material.transparent){m.castShadow=true;m.receiveShadow=true}})
  groom(root,name)
  scene.add(root)
  return {name,kind,root,tick,point:V(x,base+h*.50,z),yaw,h}
 })
 groundContact(grass,occupants,timber,water.stones,floor)
 let greeted=-1,greetAt=0
 function greet(i){greeted=i;greetAt=performance.now()}
 function tick(time,phase){
  water.tick(time,phase)
  for(let i=0;i<occupants.length;i++){
   const u=T.MathUtils.clamp((time-greetAt-340)/1700,0,1)
   occupants[i].tick?.(time*.001,i===greeted?Math.sin(u*Math.PI)**2:0)
  }
 }
 tick(0,1)
 return {occupants,tick,pool:water.pool,greet,setPondSeason:water.setSeason,pondBlossom:water.blossom}
}
