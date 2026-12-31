// Distances use CSS pixels. Integrate the tail in elapsed time, independent of refresh rate.
import {MathUtils} from 'three'
const {clamp,smoothstep}=MathUtils
export function glide({cam,camera,render,reduced,full}){
 let overview=false,pitch=0
 let active=false, held=false,last=0,sample=0,vx=0,vy=0,dx=0,dy=0,h=0,a=0
 const units=()=>2*Math.tan(camera.fov*Math.PI/360)*cam.d/innerHeight
 const bottom=()=>Math.max(.31,.51-cam.d*Math.sin(cam.pitch))
 function cancel(){
  active=held=false;dx=dy=vx=vy=0
 }
 function begin(t){
  cancel();sample=t;last=performance.now();active=held=true;h=cam.height;a=cam.yaw;pitch=cam.pitch
  overview=cam.d>=full()*.84
 }
 function shift(x,y){
  if(overview){
   // Orbit around the same point, even if a preset has previously been changed.
   const low=Math.max(-.12,Math.asin(clamp((.51-h)/cam.d,-1,1)))
   pitch=clamp(pitch+y*1.64/innerHeight,low,.91)
   a-=x*clamp(2.48/Math.min(innerWidth,innerHeight),.0022,.005)
   return
  }
  const scale=units()/Math.max(.64,Math.cos(cam.pitch))
  const step=-y*Math.min(scale*1.035,10.4/innerHeight)
  const room=step>0?8.26-h:h-bottom()
  const ease=.44+.56*smoothstep(room,0,Math.abs(scale*innerHeight)*.082)
  h=clamp(h+step*ease,bottom(),8.26)
  a-=x*clamp(1.78/Math.min(innerWidth,innerHeight),.0018,.0041)*(.56+.44*smoothstep(cam.d,1,9))
 }
 function drag(x,y,t,pointerType){
  if(!held)begin(t)
  // Close-up mouse only: dragging down raises the camera toward the crown.
  if(!overview && pointerType==='mouse') y=-y
  const dt=clamp(t-sample,1,85)
  // Filter direction, never lock an axis. Pure vertical gestures have no orbit.
  const f=Math.exp(-dt/32)
  dx=dx*f+x;dy=dy*f+y
  const len=Math.hypot(dx,dy)||1
  x*=smoothstep(Math.abs(dx)/len,.065,.44)
  y*=smoothstep(Math.abs(dy)/len,.065,.44)
  const k=1-Math.exp(-dt/32)
  vx=(x*vx<0?0:vx)*(1-k)+k*x/dt
  vy=(y*vy<0?0:vy)*(1-k)+k*y/dt
  sample=t;shift(x,y)
  if(reduced){cam.height=h;cam.yaw=a;cam.pitch=pitch}
  render()
 }
 function release(t){
  if(!held)return
  held=false
  if(reduced){cancel();return}
  // Only a flick gets momentum. Releasing after a pause must not restart it.
  const k=(1-smoothstep(t-sample,13,63))*smoothstep(Math.hypot(vx,vy),.16,.74)
  const spin=overview?(1-smoothstep(t-sample,22,132))*smoothstep(Math.abs(vx),.025,.25):k
  vx=clamp(vx*spin,-1.5,1.5);vy=clamp(vy*k,-1.65,1.65)
  render()
 }
 function tick(t){
  if(!active)return
  const dt=clamp(t-last,0,46);last=Math.max(t,last)
  if(!held){
   const f=Math.exp(-dt/62)
   const tau=overview?320:62,friction=Math.exp(-dt/tau)
   shift(vx*tau*(1-friction),vy*62*(1-f));vx*=friction;vy*=f
  }
  const k=reduced?1:1-Math.exp(-dt/12)
  cam.height+=(h-cam.height)*k
  cam.pitch+=(pitch-cam.pitch)*(overview?1-Math.exp(-dt/27):k)
  cam.yaw+=(a-cam.yaw)*(overview?1-Math.exp(-dt/74):k)
  if(!held&&Math.abs(vx)+Math.abs(vy)<.002&&Math.abs(h-cam.height)<.00015&&Math.abs(a-cam.yaw)<.00005&&Math.abs(pitch-cam.pitch)<.00005){
   cam.height=h;cam.yaw=a;cam.pitch=pitch;cancel()
  }
 }
 return {begin,drag,release,tick,cancel,get active(){return active}}
}
