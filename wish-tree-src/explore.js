import {glide} from './glide.js'
import * as T from 'three'
const V=(...p)=>new T.Vector3(...p),clamp=T.MathUtils.clamp,$=id=>document.getElementById(id)
export function explore({reduced,cam,camera,pointer,canvas,render,visit,fly,full,hit,find,yardLife,timber,buds,stop,busy}){
 const {occupants}=yardLife,ray=new T.Raycaster(),badge=$('resident')
 const at=e=>new T.Vector2(e.clientX,e.clientY)
 const mid=()=>{const [a,b]=pointer.values();return a.clone().lerp(b,.5)}
 const gap=()=>{const [a,b]=pointer.values();return Math.max(1,a.distanceTo(b))}
 function aim(p){
  ray.setFromCamera({x:2*p.x/innerWidth-1,y:1-2*p.y/innerHeight},camera)
  return ray.ray
 }
 const sp=new T.Sphere(),pt=V()
 const poolCenter=V(0,.34,1.89)
 function creature(p,generous=false){
  const r=aim(p)
  if(r.direction.y>0&&r.origin.y>1.8)return
  const pool=yardLife.pool
  // Cheap bounding-sphere pre-filter avoids brute-force triangle raycasting on every tap/hover.
  const hits=[]
  for(const o of occupants){
   if(!o.root)continue
   const isPool=o.kind==='锦鲤'
   sp.center.copy(isPool?poolCenter:o.point)
   sp.radius=isPool?1.45:o.h*(generous?.56:.46)
   if(r.intersectSphere(sp,pt)){
    hits.push({o,dist:r.origin.distanceTo(pt),isPool})
   }
  }
  if(!hits.length)return
  hits.sort((a,b)=>a.dist-b.dist)
  const timberDist=ray.intersectObject(timber)[0]?.distance??Infinity
  const targets=[]
  for(const h of hits){
   if(h.dist>=timberDist)break
   if(h.isPool&&pool)targets.push(pool)
   if(h.o.root)targets.push(h.o.root)
  }
  if(targets.length){
   const first=ray.intersectObjects(targets,true)[0]
   if(first&&first.distance<timberDist){
    let obj=first.object
    while(obj.parent&&!obj.parent.isScene)obj=obj.parent
    return occupants.find(o=>o.root===obj||pool&&obj===pool&&o.root===occupants[1].root)
   }
  }
  if(!generous)return
  for(const h of hits){
   if(h.dist<timberDist)return h.o
  }
 }
 function anchor(p){
  const r=aim(p)
  const targets=[timber]
  for(const o of occupants)if(o.root)targets.push(o.root)
  if(yardLife.pool)targets.push(yardLife.pool)
  const t=ray.intersectObjects(targets,true)[0]
  let d=t?.distance??Infinity
  const ground=r.intersectPlane(new T.Plane(V(0,1,0),-.26),V())
  if(ground&&Math.hypot(ground.x,ground.z*1.18)<4.8)d=Math.min(d,ground.distanceTo(r.origin))
  const sphere=new T.Sphere(V(),.41),point=V()
  for(const b of buds){
   sphere.center.copy(b)
   if(r.intersectSphere(sphere,point))d=Math.min(d,r.origin.distanceTo(point))
  }
  return r.at(Number.isFinite(d)?d:cam.d,V())
 }
 const motion=glide({cam,camera,render,reduced,full})
 let wheel, hover=0
 function cancel(){motion.cancel();wheel=null}
 function tick(t){
  motion.tick(t)
  if(!wheel)return
  const dt=clamp(t-wheel.last,0,60);wheel.last=Math.max(t,wheel.last)
  const amount=Math.abs(wheel.left)<.00075?wheel.left:wheel.left*(1-Math.exp(-dt/44))
  wheel.left-=amount
  scale(Math.exp(amount),wheel.p,wheel.dest)
  if(!wheel.left)wheel=null
 }
 let index=-1
 function quiet(value){
  document.body.classList.toggle('quiet',value)
  $('quiet').setAttribute('aria-pressed',value)
  $('quiet').title=value?'显示界面':'隐藏界面'
  $('quiet').setAttribute('aria-label',$('quiet').title)
 }
 $('quiet').onclick=()=>quiet(!document.body.classList.contains('quiet'))
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))quiet(false)})
 function focus(i){
  if(busy())return
  yardLife.ensureReady?.()
  stop();index=(i+occupants.length)%occupants.length
  const {point:p,h,yaw,name,kind}=occupants[index]
  yardLife.greet(index)
  const koi=kind==='锦鲤',bug=kind==='树上知了',seat=kind==='夜宵专座'
  document.body.dataset.mode='friend'
  for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed','false')
  $('steps').hidden=true
  badge.hidden=false;$('tip').hidden=true
  $('who').textContent=name+' · '+kind
  const d=koi?Math.max(3.82,4.65/camera.aspect):bug?Math.max(1.68,1.85/camera.aspect):seat?Math.max(1.78,1.95/camera.aspect):name==='乔乔'?Math.max(2.35,2.45/camera.aspect):Math.max(2.05,h*3.4,h*(name==='苏弟'?2.74:2.62)/camera.aspect)
  fly({x:p.x,z:p.z,height:p.y,yaw,pitch:koi?.92:bug?.12:seat?.34:name==='苏弟'?.17:.204,d})
 }
 $('prev').onclick=()=>focus(index-1);$('next').onclick=()=>focus(index+1)
 $('friends').onclick=()=>focus(0)
 $('backyard').onclick=()=>visit('yard')
 function limit(){
  const r=Math.hypot(cam.x,cam.z),scale=Math.min(1,5.45/(r||1))
  cam.x*=scale;cam.z*=scale
  cam.height=clamp(cam.height,.29,8.35)
  cam.pitch=clamp(cam.pitch,Math.max(-.23,Math.asin(clamp((.51-cam.height)/cam.d,-1,1))),1.17)
  render()
 }
 function pan(dx,dy){
  const s=cam.d*2*Math.tan(camera.fov*Math.PI/360)/innerHeight
  const delta=V(-dx*s,dy*s,0).applyQuaternion(camera.quaternion)
  cam.x+=delta.x;cam.height+=delta.y;cam.z+=delta.z
  limit()
 }
 function scale(k,p=new T.Vector2(innerWidth/2,innerHeight/2),focusPoint){
  if(busy())return
  if(!focusPoint)stop()
  const current=V(cam.x,cam.height,cam.z),d0=cam.d
  const dest=focusPoint||(k>1?anchor(p):V(0,3.14,0))
  const next=clamp(d0/k,.88,full()*1.18)
  const strength=k>1?1-next/d0:Math.min(1,(next-d0)/Math.max(.1,full()-d0))
  current.lerp(dest,strength)
  cam.x=current.x;cam.z=current.z;cam.height=current.y;cam.d=next
  if(k<1&&d0<full()){
   const phase=d=>T.MathUtils.smoothstep(d/full(),.7,1)
   cam.pitch=T.MathUtils.lerp(cam.pitch,.195,(phase(next)-phase(d0))/Math.max(1e-7,1-phase(d0)))
  }
  limit()
 }
 function rise(pixels){
  // Change target and eye height together. Preserve the viewing angle at both limits.
  const speed=clamp(cam.d*.83,2.55,8.6)/innerHeight
  const low=Math.max(.31,.51-cam.d*Math.sin(cam.pitch))
  cam.height=clamp(cam.height+pixels*speed,low,8.26)
  render()
 }
 let tilt=false
 function tiltMode(on){
  tilt=on;$('tilt').setAttribute('aria-pressed',on)
  $('tilt').title=on?'恢复上下浏览':'切换到俯仰'
  $('tip').hidden=false;$('tip').textContent=on?'俯仰已开启 · 再点一次恢复上下浏览':'全景上下俯仰 · 放大后上下浏览'
 }
 $('tilt').onclick=()=>tiltMode(!tilt)
 for(const b of document.querySelectorAll('[data-view],#reset,#friends,#backyard'))b.addEventListener('click',()=>{if(tilt)tiltMode(false)})
 let origin,tap=false,move=false,previous,aiming=false,started=false
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.onpointerdown=e=>{
  if(busy())return
  stop();canvas.setPointerCapture(e.pointerId);origin=at(e);pointer.set(e.pointerId,origin)
  move=e.button===2||e.shiftKey;aiming=tilt||e.altKey||e.button===1;started=false;canvas.style.cursor="grabbing"
  tap=pointer.size===1&&!move&&e.button===0
  $('tip').hidden=true
 }
 canvas.onpointermove=e=>{
  if(!pointer.has(e.pointerId)){
   if(e.pointerType==='mouse'&&!wheel&&!motion.active&&performance.now()-hover>45){
    hover=performance.now();canvas.style.cursor=hit(e)||creature(at(e))?'pointer':'grab'
   }
   return
  }
  const old=pointer.get(e.pointerId),p=at(e)
  const tapSlop=e.pointerType==='touch'?12:5
  if(p.distanceTo(origin)>tapSlop)tap=false
  if(pointer.size===2){
   const before=gap(),c=mid();pointer.set(e.pointerId,p);let delta=mid().sub(c)
   if(Math.abs(gap()-before)>.15)scale(gap()/before,c)
   pan(delta.x,delta.y)
  }else if(pointer.size===1){
   pointer.set(e.pointerId,p)
   const dx=p.x-old.x,dy=p.y-old.y
   if(move)pan(dx,dy)
   else if(aiming){cam.yaw-=dx*.0045;cam.pitch+=dy*.0036;limit()}
   else{
    if(!started){
     if(origin.distanceTo(p)<(e.pointerType==='touch'?8:2)){pointer.set(e.pointerId,old);return}
     started=true;tap=false;previous=null
    }
    motion.drag(dx,dy,e.timeStamp,e.pointerType)
   }
  }
 }
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{
  if(!pointer.delete(e.pointerId))return
  tap=false;cancel();canvas.style.cursor='grab'
 }
 window.addEventListener('blur',()=>{pointer.clear();tap=false;cancel();canvas.style.cursor='grab'})
 canvas.onpointerup=e=>{
  if(!pointer.has(e.pointerId))return
  pointer.delete(e.pointerId)
  if(pointer.size===1){origin=pointer.values().next().value;started=false}
  if(!pointer.size){motion.release(e.timeStamp);canvas.style.cursor='grab'}
  if(!tap||busy()||pointer.size)return
  tap=false
  const p=at(e),o=creature(p,true),w=hit(e)
  if(o&&(!w||o.point.distanceTo(camera.position)<w.v.distanceTo(camera.position)))return focus(occupants.indexOf(o))
  if(w)return find(w)
  if(previous&&previous.p.distanceTo(p)<22&&performance.now()-previous.t<375){
   const v=anchor(p);previous=null
   fly({x:clamp(v.x,-5.5,5.5),z:clamp(v.z,-5.3,5.3),height:clamp(v.y,.33,8.35),pitch:cam.pitch,yaw:cam.yaw,d:clamp(cam.d*.48,1.53,5.6)})
  }else previous={p,t:performance.now()}
 }
 canvas.onwheel=e=>{
  e.preventDefault()
  if(busy()||pointer.size)return
  const amount=clamp(-e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)*.0016,-.69,.69)
  const p=at(e)
  if(!amount)return
  if(reduced)return scale(Math.exp(amount),p)
  if(!wheel||wheel.left*amount<0||wheel.p.distanceTo(p)>42){
   stop()
   wheel={p,left:0,last:performance.now(),dest:amount>0?anchor(p):V(0,3.14,0)}
  }
  wheel.left=clamp(wheel.left+amount,-2,2);render()
 }
 canvas.onkeydown=e=>{
  if(busy())return
  if(e.key==='Home')return visit('all',2,true)
  if(e.key==='+'||e.key==='=')return scale(1.25)
  if(e.key==='-')return scale(.8)
  if(!e.key.startsWith('Arrow'))return
  stop();e.preventDefault()
  const dx=Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'),dy=Number(e.key==='ArrowUp')-Number(e.key==='ArrowDown')
  if(e.shiftKey)return pan(dx*52,dy*52)
  cam.yaw+=dx*.13
  if(e.altKey||tilt){cam.pitch+=dy*.08;limit()}else rise(dy*92)
 }
 $('plus').onclick=()=>scale(1.24);$('minus').onclick=()=>scale(1/1.24);$('reset').onclick=()=>visit('all',2,true)
 return {tick,cancel,get active(){return !!wheel||motion.active}}
}
