/* Three.js License:
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var rf=0,fh=1,of=2;var $o=1,af=2,Ni=3,Yi=0,On=1,be=2,Ji=0,Is=1,_s=2,dh=3,ph=4,cf=5,fs=100,lf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,Wa=204,Xa=205,xf=206,_f=207,vf=208,yf=209,Mf=210,bf=211,Sf=212,wf=213,Tf=214,_c=0,vc=1,yc=2,Ps=3,Mc=4,bc=5,Sc=6,wc=7,Jo=0,Af=1,Ef=2,Ki=0,Cf=1,Rf=2,If=3,Pf=4,Df=5,Lf=6,Uf=7;var mh=300,zs=301,ks=302,Tc=303,Ac=304,Ko=306,mn=1e3,us=1001,qa=1002,Vn=1003,Nf=1004;var jo=1005;var Mn=1006,Ec=1007;var Xn=1008;var Mi=1009,gh=1010,xh=1011,Br=1012,Cc=1013,vs=1014,bi=1015,Or=1016,Rc=1017,Ic=1018,zr=1020,_h=35902,vh=35899,yh=1021,Mh=1022,qn=1023,br=1026,kr=1027,Pc=1028,Dc=1029,bh=1030,Lc=1031;var Uc=1033,Qo=33776,ta=33777,ea=33778,na=33779,Nc=35840,Fc=35841,Bc=35842,Oc=35843,zc=36196,kc=37492,Vc=37496,Gc=37808,Hc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,Zc=37814,$c=37815,Jc=37816,Kc=37817,jc=37818,Qc=37819,tl=37820,el=37821,nl=36492,il=36494,sl=36495,rl=36283,ol=36284,al=36285,cl=36286;var _o=2300,Ya=2301,Ha=2302,th=2400,eh=2401,nh=2402;var Ff=3200,Bf=3201;var ia=0,Of=1,ji="",He="srgb",Ds="srgb-linear",vo="linear",ze="srgb";var Cs=7680;var ih=519,zf=512,kf=513,Vf=514,Sh=515,Gf=516,Hf=517,Wf=518,Xf=519,Za=35044,ll=35048;var wh="300 es",yi=2e3,yo=2001;var Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,po=Math.PI/180,Sr=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Th(i,t){return(i%t+t)%t}function Sp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function wp(i,t,e){return i!==t?(e-i)/(t-i):0}function mo(i,t,e){return(1-e)*i+e*t}function Tp(i,t,e,n){return mo(i,t,1-Math.exp(-e*n))}function Ap(i,t=1){return t-Math.abs(Th(i,t*2)-t)}function Ep(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ip(i,t){return i+Math.random()*(t-i)}function Pp(i){return i*(.5-Math.random())}function Dp(i){i!==void 0&&(Tu=i);let t=Tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lp(i){return i*po}function Up(i){return i*Sr}function Np(i){return(i&i-1)===0&&i!==0}function Fp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Op(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),d=r((t-n)/2),m=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*d,c*m,a*l);break;case"YZY":i.set(c*m,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*m,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Be={DEG2RAD:po,RAD2DEG:Sr,generateUUID:Ii,clamp:ye,euclideanModulo:Th,mapLinear:Sp,inverseLerp:wp,lerp:mo,damp:Tp,pingpong:Ap,smoothstep:Ep,smootherstep:Cp,randInt:Rp,randFloat:Ip,randFloatSpread:Pp,seededRandom:Dp,degToRad:Lp,radToDeg:Up,isPowerOfTwo:Np,ceilPowerOfTwo:Fp,floorPowerOfTwo:Bp,setQuaternionFromProperEuler:Op,normalize:Oe,denormalize:vi},Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],m=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=m,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==m||l!==p||u!==g){let h=1-a,f=c*m+l*p+u*g+d*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,f*y);h=Math.sin(h*T)/b,a=Math.sin(a*T)/b}let _=a*y;if(c=c*h+m*_,l=l*h+p*_,u=u*h+g*_,d=d*h+x*_,h===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=b,l*=b,u*=b,d*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],m=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*d+c*p-l*m,t[e+1]=c*g+u*m+l*d-a*p,t[e+2]=l*g+u*p+a*m-c*d,t[e+3]=u*g-a*d-c*m-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),m=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=m*u*d+l*p*g,this._y=l*p*d-m*u*g,this._z=l*u*g+m*p*d,this._w=l*u*d-m*p*g;break;case"YXZ":this._x=m*u*d+l*p*g,this._y=l*p*d-m*u*g,this._z=l*u*g-m*p*d,this._w=l*u*d+m*p*g;break;case"ZXY":this._x=m*u*d-l*p*g,this._y=l*p*d+m*u*g,this._z=l*u*g+m*p*d,this._w=l*u*d-m*p*g;break;case"ZYX":this._x=m*u*d-l*p*g,this._y=l*p*d+m*u*g,this._z=l*u*g-m*p*d,this._w=l*u*d+m*p*g;break;case"YZX":this._x=m*u*d+l*p*g,this._y=l*p*d+m*u*g,this._z=l*u*g-m*p*d,this._w=l*u*d-m*p*g;break;case"XZY":this._x=m*u*d-l*p*g,this._y=l*p*d-m*u*g,this._z=l*u*g+m*p*d,this._w=l*u*d+m*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],m=n+a+d;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,m=Math.sin(e*u)/l;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new k,Au=new bn,fe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],m=n[2],p=n[5],g=n[8],x=s[0],h=s[3],f=s[6],y=s[1],v=s[4],_=s[7],b=s[2],T=s[5],E=s[8];return r[0]=o*x+a*y+c*b,r[3]=o*h+a*v+c*T,r[6]=o*f+a*_+c*E,r[1]=l*x+u*y+d*b,r[4]=l*h+u*v+d*T,r[7]=l*f+u*_+d*E,r[2]=m*x+p*y+g*b,r[5]=m*h+p*v+g*T,r[8]=m*f+p*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,m=a*c-u*r,p=l*r-o*c,g=e*d+n*m+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=m*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new fe;function Ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qf(){let i=Mo("canvas");return i.style.display="block",i}var Eu={};function wr(i){i in Eu||(Eu[i]=!0,console.warn(i))}function Yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cu=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zp(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:t,whitePoint:n,transfer:vo,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var Ce=zp();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,$a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=Mo("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,Tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rl(s[o].image)):r.push(Rl(s[o]))}else r=Rl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vp=0,Il=new k,Un=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=us,s=us,r=Mn,o=Xn,a=qn,c=Mi,l=i.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Ii(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mn:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mn:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=mh;Un.DEFAULT_ANISOTROPY=1;var Ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],m=c[1],p=c[5],g=c[9],x=c[2],h=c[6],f=c[10];if(Math.abs(u-m)<.01&&Math.abs(d-x)<.01&&Math.abs(g-h)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+x)<.1&&Math.abs(g+h)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(p+1)/2,b=(f+1)/2,T=(u+m)/4,E=(d+x)/4,A=(g+h)/4;return v>_&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=E/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=A/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((h-g)*(h-g)+(d-x)*(d-x)+(m-u)*(m-u));return Math.abs(y)<.001&&(y=1),this.x=(h-g)/y,this.y=(d-x)/y,this.z=(m-u)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Un(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bo=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),xa.subVectors(this.max,no),rr.subVectors(t.a,no),or.subVectors(t.b,no),ar.subVectors(t.c,no),rs.subVectors(or,rr),os.subVectors(ar,or),ws.subVectors(rr,ar);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-ws.z,ws.y,rs.z,0,-rs.x,os.z,0,-os.x,ws.z,0,-ws.x,-rs.y,rs.x,0,-os.y,os.x,0,-ws.y,ws.x,0];return!Pl(e,rr,or,ar,xa)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,rr,or,ar,xa))?!1:(_a.crossVectors(rs,os),e=[_a.x,_a.y,_a.z],Pl(e,rr,or,ar,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new k,new k,new k,new k,new k,new k,new k,new k],gi=new k,ga=new Gn,rr=new k,or=new k,ar=new k,rs=new k,os=new k,ws=new k,no=new k,xa=new k,_a=new k,Ts=new k;function Pl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=t.dot(Ts),l=e.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Gp=new Gn,io=new k,Dl=new k,Hn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(Dl)),this.expandByPoint(io.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vi=new k,Ll=new k,va=new k,as=new k,Ul=new k,ya=new k,Nl=new k,Ar=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ll.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),as.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=as.dot(this.direction),c=-as.dot(va),l=as.lengthSq(),u=Math.abs(1-o*o),d,m,p,g;if(u>0)if(d=o*c-a,m=o*a-c,g=r*u,d>=0)if(m>=-g)if(m<=g){let x=1/u;d*=x,m*=x,p=d*(d+o*m+2*a)+m*(o*d+m+2*c)+l}else m=r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+l;else m=-r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+l;else m<=-g?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+m*(m+2*c)+l):m<=g?(d=0,m=Math.min(Math.max(-r,-c),r),p=m*(m+2*c)+l):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+m*(m+2*c)+l);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ll).addScaledVector(va,m),p}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-m.z)*d,c=(t.max.z-m.z)*d):(a=(t.max.z-m.z)*d,c=(t.min.z-m.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){Ul.subVectors(e,t),ya.subVectors(n,t),Nl.crossVectors(Ul,ya);let o=this.direction.dot(Nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,t);let c=a*this.direction.dot(ya.crossVectors(as,ya));if(c<0)return null;let l=a*this.direction.dot(Ul.cross(as));if(l<0||c+l>o)return null;let u=-a*as.dot(Nl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,m,p,g,x,h){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,m,p,g,x,h)}set(t,e,n,s,r,o,a,c,l,u,d,m,p,g,x,h){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=m,f[3]=p,f[7]=g,f[11]=x,f[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let m=o*u,p=o*d,g=a*u,x=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=m-x*l,e[9]=-a*c,e[2]=x-m*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let m=c*u,p=c*d,g=l*u,x=l*d;e[0]=m+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=x+m*a,e[10]=o*c}else if(t.order==="ZXY"){let m=c*u,p=c*d,g=l*u,x=l*d;e[0]=m-x*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=x-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let m=o*u,p=o*d,g=a*u,x=a*d;e[0]=c*u,e[4]=g*l-p,e[8]=m*l+x,e[1]=c*d,e[5]=x*l+m,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-m*d,e[8]=g*d+p,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*d+g,e[10]=m-x*d}else if(t.order==="XZY"){let m=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=m*d+x,e[5]=o*u,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*u,e[10]=x*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hp,t,Wp)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),cs.crossVectors(n,Kn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),cs.crossVectors(n,Kn)),cs.normalize(),Ma.crossVectors(Kn,cs),s[0]=cs.x,s[4]=Ma.x,s[8]=Kn.x,s[1]=cs.y,s[5]=Ma.y,s[9]=Kn.y,s[2]=cs.z,s[6]=Ma.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],m=n[9],p=n[13],g=n[2],x=n[6],h=n[10],f=n[14],y=n[3],v=n[7],_=n[11],b=n[15],T=s[0],E=s[4],A=s[8],S=s[12],M=s[1],w=s[5],P=s[9],D=s[13],N=s[2],F=s[6],L=s[10],B=s[14],O=s[3],W=s[7],j=s[11],H=s[15];return r[0]=o*T+a*M+c*N+l*O,r[4]=o*E+a*w+c*F+l*W,r[8]=o*A+a*P+c*L+l*j,r[12]=o*S+a*D+c*B+l*H,r[1]=u*T+d*M+m*N+p*O,r[5]=u*E+d*w+m*F+p*W,r[9]=u*A+d*P+m*L+p*j,r[13]=u*S+d*D+m*B+p*H,r[2]=g*T+x*M+h*N+f*O,r[6]=g*E+x*w+h*F+f*W,r[10]=g*A+x*P+h*L+f*j,r[14]=g*S+x*D+h*B+f*H,r[3]=y*T+v*M+_*N+b*O,r[7]=y*E+v*w+_*F+b*W,r[11]=y*A+v*P+_*L+b*j,r[15]=y*S+v*D+_*B+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],m=t[10],p=t[14],g=t[3],x=t[7],h=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*a*m+n*l*m+s*a*p-n*c*p)+x*(+e*c*p-e*l*m+r*o*m-s*o*p+s*l*u-r*c*u)+h*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+f*(-s*a*u-e*c*d+e*a*m+s*o*d-n*o*m+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],m=t[10],p=t[11],g=t[12],x=t[13],h=t[14],f=t[15],y=d*h*l-x*m*l+x*c*p-a*h*p-d*c*f+a*m*f,v=g*m*l-u*h*l-g*c*p+o*h*p+u*c*f-o*m*f,_=u*x*l-g*d*l+g*a*p-o*x*p-u*a*f+o*d*f,b=g*d*c-u*x*c-g*a*m+o*x*m+u*a*h-o*d*h,T=e*y+n*v+s*_+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=y*E,t[1]=(x*m*r-d*h*r-x*s*p+n*h*p+d*s*f-n*m*f)*E,t[2]=(a*h*r-x*c*r+x*s*l-n*h*l-a*s*f+n*c*f)*E,t[3]=(d*c*r-a*m*r-d*s*l+n*m*l+a*s*p-n*c*p)*E,t[4]=v*E,t[5]=(u*h*r-g*m*r+g*s*p-e*h*p-u*s*f+e*m*f)*E,t[6]=(g*c*r-o*h*r-g*s*l+e*h*l+o*s*f-e*c*f)*E,t[7]=(o*m*r-u*c*r+u*s*l-e*m*l-o*s*p+e*c*p)*E,t[8]=_*E,t[9]=(g*d*r-u*x*r-g*n*p+e*x*p+u*n*f-e*d*f)*E,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*f+e*a*f)*E,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*p-e*a*p)*E,t[12]=b*E,t[13]=(u*x*s-g*d*s+g*n*m-e*x*m-u*n*h+e*d*h)*E,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*h-e*a*h)*E,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*m+e*a*m)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,m=r*l,p=r*u,g=r*d,x=o*u,h=o*d,f=a*d,y=c*l,v=c*u,_=c*d,b=n.x,T=n.y,E=n.z;return s[0]=(1-(x+f))*b,s[1]=(p+_)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(m+f))*T,s[6]=(h+y)*T,s[7]=0,s[8]=(g+v)*E,s[9]=(h-y)*E,s[10]=(1-(m+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xi.copy(this);let l=1/r,u=1/o,d=1/a;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,e.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=yi,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-s),m=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===yi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===yo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-s),m=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===yi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===yo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cr=new k,xi=new Re,Hp=new k(0,0,0),Wp=new k(1,1,1),cs=new k,Ma=new k,Kn=new k,Iu=new Re,Pu=new bn,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xp=0,Du=new k,lr=new bn,Gi=new Re,ba=new k,so=new k,qp=new k,Yp=new bn,Lu=new k(1,0,0),Uu=new k(0,1,0),Nu=new k(0,0,1),Fu={type:"added"},Zp={type:"removed"},hr={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ve=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new on,n=new bn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new fe}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(so,ba,this.up):Gi.lookAt(ba,so,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Gi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),hr.child=t,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),m=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new k(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new k,Hi=new k,Bl=new k,Wi=new k,ur=new k,fr=new k,Bu=new k,Ol=new k,zl=new k,kl=new k,Vl=new Ne,Gl=new Ne,Hl=new Ne,Xi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),Hi.subVectors(n,e),Bl.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(Hi),c=_i.dot(Bl),l=Hi.dot(Hi),u=Hi.dot(Bl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,p=(l*c-a*u)*m,g=(o*u-a*c)*m;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(o,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Vl.setScalar(0),Gl.setScalar(0),Hl.setScalar(0),Vl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,n),Hl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vl,r.x),o.addScaledVector(Gl,r.y),o.addScaledVector(Hl,r.z),o}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),Hi.subVectors(t,e),_i.cross(Hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),_i.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),fr.subVectors(r,n),Ol.subVectors(t,n);let c=ur.dot(Ol),l=fr.dot(Ol);if(c<=0&&l<=0)return e.copy(n);zl.subVectors(t,s);let u=ur.dot(zl),d=fr.dot(zl);if(u>=0&&d<=u)return e.copy(s);let m=c*d-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(ur,o);kl.subVectors(t,r);let p=ur.dot(kl),g=fr.dot(kl);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(fr,a);let h=u*g-p*d;if(h<=0&&d-u>=0&&p-g>=0)return Bu.subVectors(r,s),a=(d-u)/(d-u+(p-g)),e.copy(s).addScaledVector(Bu,a);let f=1/(h+x+m);return o=x*f,a=m*f,e.copy(n).addScaledVector(ur,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Th(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wl(o,r,t+1/3),this.g=Wl(o,r,t),this.b=Wl(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=Zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Ce.workingToColorSpace(Cn.copy(this),t),Math.round(ye(Cn.r*255,0,255))*65536+Math.round(ye(Cn.g*255,0,255))*256+Math.round(ye(Cn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=He){Ce.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(Sa);let n=mo(ls.h,Sa.h,e),s=mo(ls.s,Sa.s,e),r=mo(ls.l,Sa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Vt;Vt.NAMES=Zf;var $p=0,ci=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Is,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},an=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new k,wa=new Mt,Jp=0,qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Za,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Za&&(t.usage=this.usage),t}};var So=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wo=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kp=0,ai=new Re,Xl=new Ve,dr=new k,jn=new Gn,ro=new Gn,pn=new k,Ee=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ah(t)?wo:So)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return Xl.lookAt(t),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ro.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(jn.min,ro.min),jn.expandByPoint(pn),pn.addVectors(jn.max,ro.max),jn.expandByPoint(pn)):(jn.expandByPoint(ro.min),jn.expandByPoint(ro.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)pn.fromBufferAttribute(a,l),c&&(dr.fromBufferAttribute(t,l),pn.add(dr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new k,c[A]=new k;let l=new k,u=new k,d=new k,m=new Mt,p=new Mt,g=new Mt,x=new k,h=new k;function f(A,S,M){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),m.fromBufferAttribute(r,A),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(l),d.sub(l),p.sub(m),g.sub(m);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(w),h.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(w),a[A].add(x),a[S].add(x),a[M].add(x),c[A].add(h),c[S].add(h),c[M].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,S=y.length;A<S;++A){let M=y[A],w=M.start,P=M.count;for(let D=w,N=w+P;D<N;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new k,_=new k,b=new k,T=new k;function E(A){b.fromBufferAttribute(s,A),T.copy(b);let S=a[A];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(T,S);let w=_.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,w)}for(let A=0,S=y.length;A<S;++A){let M=y[A],w=M.start,P=M.count;for(let D=w,N=w+P;D<N;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,d=new k;if(t)for(let m=0,p=t.count;m<p;m+=3){let g=t.getX(m+0),x=t.getX(m+1),h=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,h),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,h),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,m=new l.constructor(c.length*u),p=0,g=0;for(let x=0,h=c.length;x<h;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let f=0;f<u;f++)m[g++]=l[p++]}return new qe(m,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let m=l[u],p=t(m,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,m=l.length;d<m;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let m=0,p=d.length;m<p;m++)u.push(d[m].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new Re,As=new Ar,Ta=new Hn,zu=new k,Aa=new k,Ea=new k,Ca=new k,ql=new k,Ra=new k,ku=new k,Ia=new k,de=class extends Ve{constructor(t=new Ee,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(ql.fromBufferAttribute(d,t),o?Ra.addScaledVector(ql,u):Ra.addScaledVector(ql.sub(e),u))}e.add(Ra)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(Ta.containsPoint(As.origin)===!1&&(As.intersectSphere(Ta,zu)===null||As.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),As.copy(t.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let h=m[g],f=o[h.materialIndex],y=Math.max(h.start,p.start),v=Math.min(a.count,Math.min(h.start+h.count,p.start+p.count));for(let _=y,b=v;_<b;_+=3){let T=a.getX(_),E=a.getX(_+1),A=a.getX(_+2);s=Pa(this,f,t,n,l,u,d,T,E,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let h=g,f=x;h<f;h+=3){let y=a.getX(h),v=a.getX(h+1),_=a.getX(h+2);s=Pa(this,o,t,n,l,u,d,y,v,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let h=m[g],f=o[h.materialIndex],y=Math.max(h.start,p.start),v=Math.min(c.count,Math.min(h.start+h.count,p.start+p.count));for(let _=y,b=v;_<b;_+=3){let T=_,E=_+1,A=_+2;s=Pa(this,f,t,n,l,u,d,T,E,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let h=g,f=x;h<f;h+=3){let y=h,v=h+1,_=h+2;s=Pa(this,o,t,n,l,u,d,y,v,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}};function jp(i,t,e,n,s,r,o,a){let c;if(t.side===On?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Yi,a),c===null)return null;Ia.copy(a),Ia.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ia);return l<e.near||l>e.far?null:{distance:l,point:Ia.clone(),object:i}}function Pa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Aa),i.getVertexPosition(c,Ea),i.getVertexPosition(l,Ca);let u=jp(i,t,e,n,Aa,Ea,Ca,ku);if(u){let d=new k;Xi.getBarycoord(ku,Aa,Ea,Ca,d),s&&(u.uv=Xi.getInterpolatedAttribute(s,a,c,l,d,new Mt)),r&&(u.uv1=Xi.getInterpolatedAttribute(r,a,c,l,d,new Mt)),o&&(u.normal=Xi.getInterpolatedAttribute(o,a,c,l,d,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new k,materialIndex:0};Xi.getNormal(Aa,Ea,Ca,m.normal),u.face=m,u.barycoord=d}return u}var Di=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],m=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function g(x,h,f,y,v,_,b,T,E,A,S){let M=_/E,w=b/A,P=_/2,D=b/2,N=T/2,F=E+1,L=A+1,B=0,O=0,W=new k;for(let j=0;j<L;j++){let H=j*w-D;for(let q=0;q<F;q++){let ot=q*M-P;W[x]=ot*y,W[h]=H*v,W[f]=N,l.push(W.x,W.y,W.z),W[x]=0,W[h]=0,W[f]=T>0?1:-1,u.push(W.x,W.y,W.z),d.push(q/E),d.push(1-j/A),B+=1}}for(let j=0;j<A;j++)for(let H=0;H<E;H++){let q=m+H+F*j,ot=m+H+F*(j+1),mt=m+(H+1)+F*(j+1),bt=m+(H+1)+F*j;c.push(q,ot,bt),c.push(ot,mt,bt),O+=6}a.addGroup(p,O,S),p+=O,m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var $f={clone:Vs,merge:In},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},To=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new k,Vu=new Mt,Gu=new Mt,yn=class extends To{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Gu),e.subVectors(Gu,Vu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pr=-90,mr=1,ja=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new yn(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new yn(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new yn(pr,mr,t,e);a.layers=this.layers,this.add(a);let c=new yn(pr,mr,t,e);c.layers=this.layers,this.add(c);let l=new yn(pr,mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,m,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ao=class extends Un{constructor(t=[],e=zs,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Di(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:Ji});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===Xn&&(e.minFilter=Mn),new ja(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Je=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let h=e.getJointPose(x,n),f=this._getHandJoint(l,x);h!==null&&(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=h.radius),f.visible=h!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&m>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Eo=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Co=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Za,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new k,Rr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ds=class extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gr,oo=new k,xr=new k,_r=new k,vr=new Mt,ao=new Mt,Jf=new Re,Da=new k,co=new k,La=new k,Hu=new Mt,Yl=new Mt,Wu=new Mt,Ls=class extends Ve{constructor(t=new ds){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Co(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new Rr(n,3,0,!1)),gr.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=gr,this.material=t,this.center=new Mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),Jf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-_r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ua(Da.set(-.5,-.5,0),_r,o,xr,s,r),Ua(co.set(.5,-.5,0),_r,o,xr,s,r),Ua(La.set(.5,.5,0),_r,o,xr,s,r),Hu.set(0,0),Yl.set(1,0),Wu.set(1,1);let a=t.ray.intersectTriangle(Da,co,La,!1,oo);if(a===null&&(Ua(co.set(-.5,.5,0),_r,o,xr,s,r),Yl.set(0,1),a=t.ray.intersectTriangle(Da,La,co,!1,oo),a===null))return;let c=t.ray.origin.distanceTo(oo);c<t.near||c>t.far||e.push({distance:c,point:oo.clone(),uv:Xi.getInterpolation(oo,Da,co,La,Hu,Yl,Wu,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ua(i,t,e,n,s,r){vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ao.x=r*vr.x-s*vr.y,ao.y=s*vr.x+r*vr.y):ao.copy(vr),i.copy(t),i.x+=ao.x,i.y+=ao.y,i.applyMatrix4(Jf)}var Wn=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Vn,u=Vn,d,m){super(null,o,a,c,l,u,s,r,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new Re,Xu=new Re,Na=[],qu=new Gn,im=new Re,lo=new de,ho=new Hn,Rn=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),qu.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),ho.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Xu.multiplyMatrices(n,yr),lo.matrixWorld=Xu,lo.raycast(t,Na);for(let o=0,a=Na.length;o<a;o++){let c=Na[o];c.instanceId=r,c.object=this,e.push(c)}Na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wn(new Float32Array(s*this.count),s,this.count,Pc,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zl=new k,sm=new k,rm=new fe,kn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zl.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Zl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rm.getNormalMatrix(t),s=this.coplanarPoint(Zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new Hn,om=new Mt(.5,.5),Fa=new k,Ir=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],m=r[6],p=r[7],g=r[8],x=r[9],h=r[10],f=r[11],y=r[12],v=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-o,p-u,f-g,b-y).normalize(),s[1].setComponents(l+o,p+u,f+g,b+y).normalize(),s[2].setComponents(l+a,p+d,f+x,b+v).normalize(),s[3].setComponents(l-a,p-d,f-x,b-v).normalize(),n)s[4].setComponents(c,m,h,_).normalize(),s[5].setComponents(l-c,p-m,f-h,b-_).normalize();else if(s[4].setComponents(l-c,p-m,f-h,b-_).normalize(),e===yi)s[5].setComponents(l+c,p+m,f+h,b+_).normalize();else if(e===yo)s[5].setComponents(c,m,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=om.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yu=new Re,sh=new Ar,Ba=new Hn,Oa=new k,Ro=class extends Ve{constructor(t=new Ee,e=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,t.ray.intersectsSphere(Ba)===!1)return;Yu.copy(s).invert(),sh.copy(t.ray).applyMatrix4(Yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let m=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=m,x=p;g<x;g++){let h=l.getX(g);Oa.fromBufferAttribute(d,h),Zu(Oa,h,c,s,t,e,this)}}else{let m=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=m,x=p;g<x;g++)Oa.fromBufferAttribute(d,g),Zu(Oa,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zu(i,t,e,n,s,r,o){let a=sh.distanceSqToPoint(i);if(a<e){let c=new k;sh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ye=class extends Un{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Io=class extends Un{constructor(t,e,n=vs,s,r,o,a=Vn,c=Vn,l,u=br,d=1){if(u!==br&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:d};super(m,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Po=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ps=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,u=new Mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=e;d++,m+=3){let p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[m]/t+1)/2,u.y=(o[m+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Us=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],p=[],g=0,x=[],h=n/2,f=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(p,2));function y(){let _=new k,b=new k,T=0,E=(e-t)/n;for(let A=0;A<=r;A++){let S=[],M=A/r,w=M*(e-t)+t;for(let P=0;P<=s;P++){let D=P/s,N=D*c+a,F=Math.sin(N),L=Math.cos(N);b.x=w*F,b.y=-M*n+h,b.z=w*L,d.push(b.x,b.y,b.z),_.set(F,E,L).normalize(),m.push(_.x,_.y,_.z),p.push(D,1-M),S.push(g++)}x.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let M=x[S][A],w=x[S+1][A],P=x[S+1][A+1],D=x[S][A+1];(t>0||S!==0)&&(u.push(M,w,D),T+=3),(e>0||S!==r-1)&&(u.push(w,P,D),T+=3)}l.addGroup(f,T,0),f+=T}function v(_){let b=g,T=new Mt,E=new k,A=0,S=_===!0?t:e,M=_===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,h*M,0),m.push(0,M,0),p.push(.5,.5),g++;let w=g;for(let P=0;P<=s;P++){let N=P/s*c+a,F=Math.cos(N),L=Math.sin(N);E.x=S*L,E.y=h*M,E.z=S*F,d.push(E.x,E.y,E.z),m.push(0,M,0),T.x=F*.5+.5,T.y=L*.5*M+.5,p.push(T.x,T.y),g++}for(let P=0;P<s;P++){let D=b+P,N=w+P;_===!0?u.push(N,N+1,D):u.push(N+1,N,D),A+=3}l.addGroup(f,A,_===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Do=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new k,_=new k,b=new k;for(let T=0;T<e.length;T+=3)p(e[T+0],v),p(e[T+1],_),p(e[T+2],b),c(v,_,b,y)}function c(y,v,_,b){let T=b+1,E=[];for(let A=0;A<=T;A++){E[A]=[];let S=y.clone().lerp(_,A/T),M=v.clone().lerp(_,A/T),w=T-A;for(let P=0;P<=w;P++)P===0&&A===T?E[A][P]=S:E[A][P]=S.clone().lerp(M,P/w)}for(let A=0;A<T;A++)for(let S=0;S<2*(T-A)-1;S++){let M=Math.floor(S/2);S%2===0?(m(E[A][M+1]),m(E[A+1][M]),m(E[A][M])):(m(E[A][M+1]),m(E[A+1][M+1]),m(E[A+1][M]))}}function l(y){let v=new k;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new k;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=h(y)/2/Math.PI+.5,b=f(y)/Math.PI+.5;o.push(_,1-b)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],b=o[y+4],T=Math.max(v,_,b),E=Math.min(v,_,b);T>.9&&E<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function p(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new k,v=new k,_=new k,b=new k,T=new Mt,E=new Mt,A=new Mt;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),b.copy(y).add(v).add(_).divideScalar(3);let w=h(b);x(T,M+0,y,w),x(E,M+2,v,w),x(A,M+4,_,w)}}function x(y,v,_,b){b<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=b/2/Math.PI+.5)}function h(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Lo=class i extends Do{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],m=n[s+1]-u,p=(o-u)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Mt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new Re;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dr=class extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,p=l-this.aY;c=m*u-p*d+this.aX,l=m*d+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tc=class extends Dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;m*=u,p*=u,s(o,a,m,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var za=new k,$l=new Ch,Jl=new Ch,Kl=new Ch,sn=class extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),l=za);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=za),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(m),p),h=Math.pow(m.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),h<1e-4&&(h=x),$l.initNonuniformCatmullRom(l.x,d.x,m.x,u.x,g,x,h),Jl.initNonuniformCatmullRom(l.y,d.y,m.y,u.y,g,x,h),Kl.initNonuniformCatmullRom(l.z,d.z,m.z,u.z,g,x,h)}else this.curveType==="catmullrom"&&($l.initCatmullRom(l.x,d.x,m.x,u.x,this.tension),Jl.initCatmullRom(l.y,d.y,m.y,u.y,this.tension),Kl.initCatmullRom(l.z,d.z,m.z,u.z,this.tension));return n.set($l.calc(c),Jl.calc(c),Kl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $u(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function am(i,t){let e=1-i;return e*e*t}function cm(i,t){return 2*(1-i)*i*t}function lm(i,t){return i*i*t}function go(i,t,e,n){return am(i,t)+cm(i,e)+lm(i,n)}function hm(i,t){let e=1-i;return e*e*e*t}function um(i,t){let e=1-i;return 3*e*e*i*t}function fm(i,t){return 3*(1-i)*i*i*t}function dm(i,t){return i*i*i*t}function xo(i,t,e,n,s){return hm(i,t)+um(i,e)+fm(i,n)+dm(i,s)}var Uo=class extends Qn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends Qn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y),xo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends Qn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends Qn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends Qn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends Qn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y),go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ns=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set($u(a,c.x,l.x,u.x,d.x),$u(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:tc,CatmullRomCurve3:sn,CubicBezierCurve:Uo,CubicBezierCurve3:ec,EllipseCurve:Dr,LineCurve:No,LineCurve3:nc,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:Bo,SplineCurve:Ns}),sc=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ic[s.type]().fromJSON(s))}return this}},Fs=class extends sc{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new No(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Fo(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Uo(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ns(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Dr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Lr=class extends Fs{constructor(t){super(t),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fs().fromJSON(s))}return this}};function pm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=vm(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let m=e;m<s;m+=e){let p=i[m],g=i[m+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>d&&(d=g)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return Oo(r,o,e,a,c,l,0),o}function Kf(i,t,e,n,s){let r;if(s===Im(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&Ur(r,r.next)&&(ko(r),r=r.next),r}function Bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||$e(e.prev,e,e.next)===0)){if(ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&wm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?gm(i,n,s,r):mm(i)){t.push(c.i,i.i,l.i),ko(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=xm(Bs(i),t),Oo(i,t,e,n,s,r,2)):o===2&&_m(i,t,e,n,s,r):Oo(Bs(i),t,e,n,s,r,1);break}}}function mm(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),d=Math.min(a,c,l),m=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=m&&g.y>=d&&g.y<=p&&fo(s,a,r,c,o,l,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gm(i,t,e,n){let s=i.prev,r=i,o=i.next;if($e(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,m=o.y,p=Math.min(a,c,l),g=Math.min(u,d,m),x=Math.max(a,c,l),h=Math.max(u,d,m),f=rh(p,g,t,e,n),y=rh(x,h,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=f&&_&&_.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=h&&v!==s&&v!==o&&fo(a,u,c,d,l,m,v.x,v.y)&&$e(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=h&&_!==s&&_!==o&&fo(a,u,c,d,l,m,_.x,_.y)&&$e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=h&&v!==s&&v!==o&&fo(a,u,c,d,l,m,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=h&&_!==s&&_!==o&&fo(a,u,c,d,l,m,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function xm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ur(n,s)&&Qf(n,e,e.next,s)&&zo(n,s)&&zo(s,n)&&(t.push(n.i,e.i,s.i),ko(e),ko(e.next),e=i=s),e=e.next}while(e!==i);return Bs(e)}function _m(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Em(o,a)){let c=td(o,a);o=Bs(o,o.next),c=Bs(c,c.next),Oo(o,t,e,n,s,r,0),Oo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Kf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Am(l))}s.sort(ym);for(let r=0;r<s.length;r++)e=Mm(s[r],e);return e}function ym(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mm(i,t){let e=bm(i,t);if(!e)return t;let n=td(e,i);return Bs(n,n.next),Bs(e,e.next)}function bm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ur(i,e))return e;do{if(Ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&jf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);zo(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&Sm(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function Sm(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function wm(i,t,e,n){let s=i;do s.z===0&&(s.z=rh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function rh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Am(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function fo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&jf(i,t,e,n,s,r,o,a)}function Em(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cm(i,t)&&(zo(i,t)&&zo(t,i)&&Rm(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Ur(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function Qf(i,t,e,n){let s=Va($e(i,t,e)),r=Va($e(i,t,n)),o=Va($e(e,n,i)),a=Va($e(e,n,t));return!!(s!==r&&o!==a||s===0&&ka(i,e,t)||r===0&&ka(i,n,t)||o===0&&ka(e,i,n)||a===0&&ka(e,t,n))}function ka(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Va(i){return i>0?1:i<0?-1:0}function Cm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zo(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function Rm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function td(i,t){let e=oh(i.i,i.x,i.y),n=oh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(i,t,e,n){let s=oh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ah=class{static triangulate(t,e,n=2){return pm(t,e,n)}},Rs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ku(t),ju(n,t);let o=t.length;e.forEach(Ku);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ju(n,e[c]);let a=ah.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ju(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vo=class i extends Ee{constructor(t=new Lr([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,h=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Pm,v,_=!1,b,T,E,A;f&&(v=f.getSpacedPoints(u),_=!0,m=!1,b=f.computeFrenetFrames(u,!1),T=new k,E=new k,A=new k),m||(h=0,p=0,g=0,x=0);let S=a.extractPoints(l),M=S.shape,w=S.holes;if(!Rs.isClockWise(M)){M=M.reverse();for(let G=0,K=w.length;G<K;G++){let X=w[G];Rs.isClockWise(X)&&(w[G]=X.reverse())}}function D(G){let X=10000000000000001e-36,et=G[0];for(let ut=1;ut<=G.length;ut++){let at=ut%G.length,dt=G[at],Yt=dt.x-et.x,jt=dt.y-et.y,U=Yt*Yt+jt*jt,C=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(et.x),Math.abs(et.y)),tt=X*C*C;if(U<=tt){G.splice(at,1),ut--;continue}et=dt}}D(M),w.forEach(D);let N=w.length,F=M;for(let G=0;G<N;G++){let K=w[G];M=M.concat(K)}function L(G,K,X){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(K,X)}let B=M.length;function O(G,K,X){let et,ut,at,dt=G.x-K.x,Yt=G.y-K.y,jt=X.x-G.x,U=X.y-G.y,C=dt*dt+Yt*Yt,tt=dt*U-Yt*jt;if(Math.abs(tt)>Number.EPSILON){let ht=Math.sqrt(C),_t=Math.sqrt(jt*jt+U*U),ct=K.x-Yt/ht,Wt=K.y+dt/ht,At=X.x-U/_t,Gt=X.y+jt/_t,Ht=((At-ct)*U-(Gt-Wt)*jt)/(dt*U-Yt*jt);et=ct+dt*Ht-G.x,ut=Wt+Yt*Ht-G.y;let yt=et*et+ut*ut;if(yt<=2)return new Mt(et,ut);at=Math.sqrt(yt/2)}else{let ht=!1;dt>Number.EPSILON?jt>Number.EPSILON&&(ht=!0):dt<-Number.EPSILON?jt<-Number.EPSILON&&(ht=!0):Math.sign(Yt)===Math.sign(U)&&(ht=!0),ht?(et=-Yt,ut=dt,at=Math.sqrt(C)):(et=dt,ut=Yt,at=Math.sqrt(C/2))}return new Mt(et/at,ut/at)}let W=[];for(let G=0,K=F.length,X=K-1,et=G+1;G<K;G++,X++,et++)X===K&&(X=0),et===K&&(et=0),W[G]=O(F[G],F[X],F[et]);let j=[],H,q=W.concat();for(let G=0,K=N;G<K;G++){let X=w[G];H=[];for(let et=0,ut=X.length,at=ut-1,dt=et+1;et<ut;et++,at++,dt++)at===ut&&(at=0),dt===ut&&(dt=0),H[et]=O(X[et],X[at],X[dt]);j.push(H),q=q.concat(H)}let ot;if(h===0)ot=Rs.triangulateShape(F,w);else{let G=[],K=[];for(let X=0;X<h;X++){let et=X/h,ut=p*Math.cos(et*Math.PI/2),at=g*Math.sin(et*Math.PI/2)+x;for(let dt=0,Yt=F.length;dt<Yt;dt++){let jt=L(F[dt],W[dt],at);rt(jt.x,jt.y,-ut),et===0&&G.push(jt)}for(let dt=0,Yt=N;dt<Yt;dt++){let jt=w[dt];H=j[dt];let U=[];for(let C=0,tt=jt.length;C<tt;C++){let ht=L(jt[C],H[C],at);rt(ht.x,ht.y,-ut),et===0&&U.push(ht)}et===0&&K.push(U)}}ot=Rs.triangulateShape(G,K)}let mt=ot.length,bt=g+x;for(let G=0;G<B;G++){let K=m?L(M[G],q[G],bt):M[G];_?(E.copy(b.normals[0]).multiplyScalar(K.x),T.copy(b.binormals[0]).multiplyScalar(K.y),A.copy(v[0]).add(E).add(T),rt(A.x,A.y,A.z)):rt(K.x,K.y,0)}for(let G=1;G<=u;G++)for(let K=0;K<B;K++){let X=m?L(M[K],q[K],bt):M[K];_?(E.copy(b.normals[G]).multiplyScalar(X.x),T.copy(b.binormals[G]).multiplyScalar(X.y),A.copy(v[G]).add(E).add(T),rt(A.x,A.y,A.z)):rt(X.x,X.y,d/u*G)}for(let G=h-1;G>=0;G--){let K=G/h,X=p*Math.cos(K*Math.PI/2),et=g*Math.sin(K*Math.PI/2)+x;for(let ut=0,at=F.length;ut<at;ut++){let dt=L(F[ut],W[ut],et);rt(dt.x,dt.y,d+X)}for(let ut=0,at=w.length;ut<at;ut++){let dt=w[ut];H=j[ut];for(let Yt=0,jt=dt.length;Yt<jt;Yt++){let U=L(dt[Yt],H[Yt],et);_?rt(U.x,U.y+v[u-1].y,v[u-1].x+X):rt(U.x,U.y,d+X)}}}z(),Y();function z(){let G=s.length/3;if(m){let K=0,X=B*K;for(let et=0;et<mt;et++){let ut=ot[et];ft(ut[2]+X,ut[1]+X,ut[0]+X)}K=u+h*2,X=B*K;for(let et=0;et<mt;et++){let ut=ot[et];ft(ut[0]+X,ut[1]+X,ut[2]+X)}}else{for(let K=0;K<mt;K++){let X=ot[K];ft(X[2],X[1],X[0])}for(let K=0;K<mt;K++){let X=ot[K];ft(X[0]+B*u,X[1]+B*u,X[2]+B*u)}}n.addGroup(G,s.length/3-G,0)}function Y(){let G=s.length/3,K=0;st(F,K),K+=F.length;for(let X=0,et=w.length;X<et;X++){let ut=w[X];st(ut,K),K+=ut.length}n.addGroup(G,s.length/3-G,1)}function st(G,K){let X=G.length;for(;--X>=0;){let et=X,ut=X-1;ut<0&&(ut=G.length-1);for(let at=0,dt=u+h*2;at<dt;at++){let Yt=B*at,jt=B*(at+1),U=K+et+Yt,C=K+ut+Yt,tt=K+ut+jt,ht=K+et+jt;xt(U,C,tt,ht)}}}function rt(G,K,X){c.push(G),c.push(K),c.push(X)}function ft(G,K,X){Z(G),Z(K),Z(X);let et=s.length/3,ut=y.generateTopUV(n,s,et-3,et-2,et-1);R(ut[0]),R(ut[1]),R(ut[2])}function xt(G,K,X,et){Z(G),Z(K),Z(et),Z(K),Z(X),Z(et);let ut=s.length/3,at=y.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);R(at[0]),R(at[1]),R(at[3]),R(at[1]),R(at[2]),R(at[3])}function Z(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function R(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ic[s.type]().fromJSON(s)),new i(n,t.options)}},Pm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new Mt(r,o),new Mt(a,c),new Mt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],m=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],h=t[r*3+1],f=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Mt(o,1-c),new Mt(l,1-d),new Mt(m,1-g),new Mt(x,1-f)]:[new Mt(a,1-c),new Mt(u,1-d),new Mt(p,1-g),new Mt(h,1-f)]}};function Dm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ms=class i extends Do{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Go=class i extends Ee{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,d=new k,m=new Mt,p=new k,g=new k,x=new k,h=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:h=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-h,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:h=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-h,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=e;y++){let v=n+y*u*s,_=Math.sin(v),b=Math.cos(v);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*_,d.y=t[T].y,d.z=t[T].x*b,o.push(d.x,d.y,d.z),m.x=y/e,m.y=T/(t.length-1),a.push(m.x,m.y);let E=c[3*T+0]*_,A=c[3*T+1],S=c[3*T+0]*b;l.push(E,A,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,b=_,T=_+t.length,E=_+t.length+1,A=_+1;r.push(b,T,A),r.push(E,A,T)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Fn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,m=e/c,p=[],g=[],x=[],h=[];for(let f=0;f<u;f++){let y=f*m-o;for(let v=0;v<l;v++){let _=v*d-r;g.push(_,-y,0),x.push(0,0,1),h.push(v/a),h.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let v=y+l*f,_=y+l*(f+1),b=y+1+l*(f+1),T=y+1+l*f;p.push(v,_,T),p.push(_,b,T)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ho=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,m=(e-t)/s,p=new k,g=new Mt;for(let x=0;x<=s;x++){for(let h=0;h<=n;h++){let f=r+h/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,u.push(g.x,g.y)}d+=m}for(let x=0;x<s;x++){let h=x*(n+1);for(let f=0;f<n;f++){let y=f+h,v=y,_=y+n+1,b=y+n+2,T=y+1;a.push(v,_,T),a.push(_,b,T)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var tn=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new k,m=new k,p=[],g=[],x=[],h=[];for(let f=0;f<=n;f++){let y=[],v=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let T=b/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),m.copy(d).normalize(),x.push(m.x,m.y,m.z),h.push(T+_,1-v),y.push(l++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let v=u[f][y+1],_=u[f][y],b=u[f+1][y],T=u[f+1][y+1];(f!==0||o>0)&&p.push(v,_,T),(f!==n-1||c<Math.PI)&&p.push(_,b,T)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ui=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new k,d=new k,m=new k;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,h=p/n*Math.PI*2;d.x=(t+e*Math.cos(h))*Math.cos(x),d.y=(t+e*Math.cos(h))*Math.sin(x),d.z=e*Math.sin(h),a.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,h=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(x,h,y),o.push(h,f,y)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Bn=class i extends Ee{constructor(t=new Bo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Mt,u=new k,d=[],m=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(p,2));function x(){for(let v=0;v<e;v++)h(v);h(r===!1?e:0),y(),f()}function h(v){u=t.getPointAt(v/e,u);let _=o.normals[v],b=o.binormals[v];for(let T=0;T<=s;T++){let E=T/s*Math.PI*2,A=Math.sin(E),S=-Math.cos(E);c.x=S*_.x+A*b.x,c.y=S*_.y+A*b.y,c.z=S*_.z+A*b.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let b=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),E=(s+1)*v+_,A=(s+1)*(v-1)+_;g.push(b,T,A),g.push(T,E,A)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ic[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ke=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wo=class extends ci{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var We=class extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rc=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oc=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ga(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends Os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=t,a=2*e-n;break;case nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eh:o=t,c=2*n-e;break;case nh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,h=x*g,f=-m*h+2*m*x-m*g,y=(1+m)*h+(-1.5-2*m)*x+(-.5+m)*g+1,v=(-1-p)*h+(1.5+p)*x+.5*g,_=p*h-p*x;for(let b=0;b!==a;++b)r[b]=f*o[u+b]+y*o[l+b]+v*o[c+b]+_*o[d+b];return r}},cc=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*d+o[c+m]*u;return r}},lc=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ga(e,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ga(t.times,Array),values:Ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Lm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,m=d-n,p=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[m+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,m=o*n;for(let p=0;p!==n;++p)e[m+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ya;var gs=class extends ti{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=_o;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="color";var uc=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="number";var fc=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xo=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends ti{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=_o;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=l.length;d<m;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ed=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},qo=class extends Nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jl=new Re,Qu=new k,tf=new k,gc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ef=new Re,uo=new k,Ql=new k,ch=class extends gc{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),uo.setFromMatrixPosition(t.matrixWorld),n.position.copy(uo),Ql.copy(n.position),Ql.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ql),n.updateMatrixWorld(),s.makeTranslation(-uo.x,-uo.y,-uo.z),ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ef,n.coordinateSystem,n.reversedDepth)}},Yo=class extends Nr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Zo=class extends To{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends gc{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fr=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Rh="\\[\\]\\.:\\/",Um=new RegExp("["+Rh+"]","g"),Ih="[^"+Rh+"]",Nm="[^"+Rh.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Bm=/(WCOD+)?/.source.replace("WCOD",Nm),Om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),km=new RegExp("^"+Fm+Bm+Om+zm+"$"),Vm=["material","materials","bones","map"],hh=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(t){let e=km.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=hh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z1=new Float32Array(1);var nf=new Re,$i=class{constructor(t,e,n=0,s=1/0){this.ray=new Ar(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(t,e=!0,n=[]){return uh(t,this,n,e),n.sort(sf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)uh(t[s],this,n,e);return n.sort(sf),n}};function sf(i,t){return i.distance-t.distance}function uh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)uh(r[o],t,e,!0)}}function Ph(i,t,e,n){let s=Gm(n);switch(e){case yh:return i*t;case Pc:return i*t/s.components*s.byteLength;case Dc:return i*t/s.components*s.byteLength;case bh:return i*t*2/s.components*s.byteLength;case Lc:return i*t*2/s.components*s.byteLength;case Mh:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case Uc:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Oc:return Math.max(i,16)*Math.max(t,8)/4;case Nc:case Bc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nl:case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rl:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case al:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gm(i){switch(i){case Mi:case gh:return{byteLength:1,components:1};case Br:case xh:case Or:return{byteLength:2,components:1};case Rc:case Ic:return{byteLength:2,components:4};case vs:case Cc:case bi:return{byteLength:4,components:1};case _h:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Td(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ym(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let m=0;for(let p=1;p<d.length;p++){let g=d[m],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++m,d[m]=x)}d.length=m+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,a0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,c0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,x0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,v0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,k0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,q0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Y0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ig=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ex=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ax=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_x=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Tx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:Zm,alphahash_pars_fragment:$m,alphamap_fragment:Jm,alphamap_pars_fragment:Km,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:c0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,cube_uv_reflection_fragment:_0,defaultnormal_vertex:v0,displacementmap_pars_vertex:y0,displacementmap_vertex:M0,emissivemap_fragment:b0,emissivemap_pars_fragment:S0,colorspace_fragment:w0,colorspace_pars_fragment:T0,envmap_fragment:A0,envmap_common_pars_fragment:E0,envmap_pars_fragment:C0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:k0,envmap_vertex:I0,fog_vertex:P0,fog_pars_vertex:D0,fog_fragment:L0,fog_pars_fragment:U0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:F0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:O0,lights_pars_begin:z0,lights_toon_fragment:V0,lights_toon_pars_fragment:G0,lights_phong_fragment:H0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:Z0,lights_fragment_end:$0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:Q0,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:cg,morphtarget_pars_vertex:lg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:vg,iridescence_pars_fragment:yg,opaque_fragment:Mg,packing:bg,premultiplied_alpha_fragment:Sg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Pg,shadowmask_pars_fragment:Dg,skinbase_vertex:Lg,skinning_pars_vertex:Ug,skinning_vertex:Ng,skinnormal_vertex:Fg,specularmap_fragment:Bg,specularmap_pars_fragment:Og,tonemapping_fragment:zg,tonemapping_pars_fragment:kg,transmission_fragment:Vg,transmission_pars_fragment:Gg,uv_pars_fragment:Hg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:$g,backgroundCube_frag:Jg,cube_vert:Kg,cube_frag:jg,depth_vert:Qg,depth_frag:tx,distanceRGBA_vert:ex,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:cx,meshlambert_vert:lx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:vx,meshtoon_frag:yx,points_vert:Mx,points_frag:bx,shadow_vert:Sx,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ax},Bt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Fi={basic:{uniforms:In([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:In([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:In([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:In([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:In([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:In([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:In([Bt.points,Bt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:In([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:In([Bt.common,Bt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:In([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:In([Bt.sprite,Bt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:In([Bt.common,Bt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:In([Bt.lights,Bt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Fi.physical={uniforms:In([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var hl={r:0,b:0,g:0},Gs=new on,Ex=new Re;function Cx(i,t,e,n,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,u,d=null,m=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,b=g(v);b===null?f(a,c):b&&b.isColor&&(f(b,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(v,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===Ko)?(u===void 0&&(u=new de(new Di(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Vs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Gs.copy(_.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(Gs)),u.material.toneMapped=Ce.getTransfer(b.colorSpace)!==ze,(d!==b||m!==b.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=b,m=b.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new de(new Fn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Vs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(b.colorSpace)!==ze,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||m!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,m=b.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,_){v.getRGB(hl,Eh(i)),n.buffers.color.setClear(hl.r,hl.g,hl.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:x,addToRenderList:h,dispose:y}}function Rx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(M,w,P,D,N){let F=!1,L=d(D,P,w);r!==L&&(r=L,l(r.object)),F=p(M,D,P,N),F&&g(M,D,P,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(M,w,P,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,w,P){let D=P.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let F=N[w.id];F===void 0&&(F={},N[w.id]=F);let L=F[D];return L===void 0&&(L=m(c()),F[D]=L),L}function m(M){let w=[],P=[],D=[];for(let N=0;N<e;N++)w[N]=0,P[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:D,object:M,attributes:{},index:null}}function p(M,w,P,D){let N=r.attributes,F=w.attributes,L=0,B=P.getAttributes();for(let O in B)if(B[O].location>=0){let j=N[O],H=F[O];if(H===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),j===void 0||j.attribute!==H||H&&j.data!==H.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function g(M,w,P,D){let N={},F=w.attributes,L=0,B=P.getAttributes();for(let O in B)if(B[O].location>=0){let j=F[O];j===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));let H={};H.attribute=j,j&&j.data&&(H.data=j.data),N[O]=H,L++}r.attributes=N,r.attributesNum=L,r.index=D}function x(){let M=r.newAttributes;for(let w=0,P=M.length;w<P;w++)M[w]=0}function h(M){f(M,0)}function f(M,w){let P=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;P[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),N[M]!==w&&(i.vertexAttribDivisor(M,w),N[M]=w)}function y(){let M=r.newAttributes,w=r.enabledAttributes;for(let P=0,D=w.length;P<D;P++)w[P]!==M[P]&&(i.disableVertexAttribArray(P),w[P]=0)}function v(M,w,P,D,N,F,L){L===!0?i.vertexAttribIPointer(M,w,P,N,F):i.vertexAttribPointer(M,w,P,D,N,F)}function _(M,w,P,D){x();let N=D.attributes,F=P.getAttributes(),L=w.defaultAttributeValues;for(let B in F){let O=F[B];if(O.location>=0){let W=N[B];if(W===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let j=W.normalized,H=W.itemSize,q=t.get(W);if(q===void 0)continue;let ot=q.buffer,mt=q.type,bt=q.bytesPerElement,z=mt===i.INT||mt===i.UNSIGNED_INT||W.gpuType===Cc;if(W.isInterleavedBufferAttribute){let Y=W.data,st=Y.stride,rt=W.offset;if(Y.isInstancedInterleavedBuffer){for(let ft=0;ft<O.locationSize;ft++)f(O.location+ft,Y.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ft=0;ft<O.locationSize;ft++)h(O.location+ft);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let ft=0;ft<O.locationSize;ft++)v(O.location+ft,H/O.locationSize,mt,j,st*bt,(rt+H/O.locationSize*ft)*bt,z)}else{if(W.isInstancedBufferAttribute){for(let Y=0;Y<O.locationSize;Y++)f(O.location+Y,W.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Y=0;Y<O.locationSize;Y++)h(O.location+Y);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Y=0;Y<O.locationSize;Y++)v(O.location+Y,H/O.locationSize,mt,j,H*bt,H/O.locationSize*Y*bt,z)}}else if(L!==void 0){let j=L[B];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(O.location,j);break;case 3:i.vertexAttrib3fv(O.location,j);break;case 4:i.vertexAttrib4fv(O.location,j);break;default:i.vertexAttrib1fv(O.location,j)}}}}y()}function b(){A();for(let M in n){let w=n[M];for(let P in w){let D=w[P];for(let N in D)u(D[N].object),delete D[N];delete w[P]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let w=n[M.id];for(let P in w){let D=w[P];for(let N in D)u(D[N].object),delete D[N];delete w[P]}delete n[M.id]}function E(M){for(let w in n){let P=n[w];if(P[M.id]===void 0)continue;let D=P[M.id];for(let N in D)u(D[N].object),delete D[N];delete P[M.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:h,disableUnusedAttributes:y}}function Ix(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];e.update(p,n,1)}function c(l,u,d,m){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],m[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,m,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*m[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Px(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===Or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Mi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==bi&&!A)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:h,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function Dx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new kn,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let p=d.length!==0||m||n!==0||s;return s=m,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){e=u(d,m,0)},this.setState=function(d,m,p){let g=d.clippingPlanes,x=d.clipIntersection,h=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!h)r?u(null):l();else{let y=r?0:n,v=y*4,_=f.clippingState||null;c.value=_,_=u(g,m,v,p);for(let b=0;b!==v;++b)_[b]=e[b];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,m,p,g){let x=d!==null?d.length:0,h=null;if(x!==0){if(h=c.value,g!==!0||h===null){let f=p+x*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(h===null||h.length<f)&&(h=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(h,_),h[_+3]=o.constant}c.value=h,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,h}}function Lx(i){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=zs:a===Ac&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tc||a===Ac)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gr=4,nd=[.125,.215,.35,.446,.526,.582],Xs=20,Dh=new Zo,id=new Vt,Lh=null,Uh=0,Nh=0,Fh=!1,Ws=(1+Math.sqrt(5))/2,Vr=1/Ws,sd=[new k(-Ws,Vr,0),new k(Ws,Vr,0),new k(-Vr,0,Ws),new k(Vr,0,Ws),new k(0,Ws,-Vr),new k(0,Ws,Vr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ux=new k,dl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ux}=r;Lh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lh,Uh,Nh),this._renderer.xr.enabled=Fh,t.scissorTest=!1,ul(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Or,format:qn,colorSpace:Ds,depthBuffer:!1},s=rd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(r)),this._blurMaterial=Fx(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,Dh)}_sceneToCubeUV(t,e,n,s,r){let c=new yn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,p=d.toneMapping;d.getClearColor(id),d.toneMapping=Ki,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new an({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),h=new de(new Di,x),f=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,f=!0):(x.color.copy(id),f=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let b=this._cubeSize;ul(s,_*b,v>2?b:0,b,b),d.setRenderTarget(s),f&&d.render(h,c),d.render(t,c)}h.geometry.dispose(),h.material.dispose(),d.toneMapping=p,d.autoClear=m,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ul(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Dh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sd[(s-r-1)%sd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new de(this._lodPlanes[s],l),m=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Xs-1),x=r/g,h=isFinite(r)?1+Math.floor(u*x):Xs;h>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Xs}`);let f=[],y=0;for(let E=0;E<Xs;++E){let A=E/x,S=Math.exp(-A*A/2);f.push(S),E===0?y+=S:E<h&&(y+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;m.envMap.value=t.texture,m.samples.value=h,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:v}=this;m.dTheta.value=g,m.mipInt.value=v-n;let _=this._sizeLods[s],b=3*_*(s>v-Gr?s-v+Gr:0),T=4*(this._cubeSize-_);ul(e,b,T,3*_,2*_),c.setRenderTarget(e),c.render(d,Dh)}};function Nx(i){let t=[],e=[],n=[],s=i,r=i-Gr+1+nd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Gr?c=nd[o-i+Gr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,m=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,x=3,h=2,f=1,y=new Float32Array(x*g*p),v=new Float32Array(h*g*p),_=new Float32Array(f*g*p);for(let T=0;T<p;T++){let E=T%3*2/3-1,A=T>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];y.set(S,x*g*T),v.set(m,h*g*T);let M=[T,T,T,T,T,T];_.set(M,f*g*T)}let b=new Ee;b.setAttribute("position",new qe(y,x)),b.setAttribute("uv",new qe(v,h)),b.setAttribute("faceIndex",new qe(_,f)),t.push(b),s>Gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rd(i,t,e){let n=new Pi(i,t,e);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ul(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fx(i,t,e){let n=new Float32Array(Xs),s=new k(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function od(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ad(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function qh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Bx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Tc||c===Ac,u=c===zs||c===ks;if(l||u){let d=t.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new dl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new dl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ox(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zx(i,t,e,n){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let p=r.get(m);p&&(t.remove(p),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function c(d){let m=d.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function l(d){let m=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,_=y.length;v<_;v+=3){let b=y[v+0],T=y[v+1],E=y[v+2];m.push(b,T,T,E,E,b)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let b=v+0,T=v+1,E=v+2;m.push(b,T,T,E,E,b)}}else return;let h=new(Ah(m)?wo:So)(m,1);h.version=x;let f=r.get(d);f&&t.remove(f),r.set(d,h)}function u(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function kx(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,p){i.drawElements(n,p,r,m*o),e.update(p,n,1)}function l(m,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,m*o,g),e.update(p,n,g))}function u(m,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,g);let h=0;for(let f=0;f<g;f++)h+=p[f];e.update(h,n,1)}function d(m,p,g,x){if(g===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let f=0;f<m.length;f++)l(m[f]/o,p[f],x[f]);else{h.multiDrawElementsInstancedWEBGL(n,p,0,r,m,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gx(i,t,e){let n=new WeakMap,s=new Ne;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==d){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*b*4*d),E=new bo(T,_,b,d);E.type=bi,E.needsUpdate=!0;let A=v*4;for(let M=0;M<d;M++){let w=h[M],P=f[M],D=y[M],N=_*b*4*M;for(let F=0;F<w.count;F++){let L=F*A;p===!0&&(s.fromBufferAttribute(w,F),T[N+L+0]=s.x,T[N+L+1]=s.y,T[N+L+2]=s.z,T[N+L+3]=0),g===!0&&(s.fromBufferAttribute(P,F),T[N+L+4]=s.x,T[N+L+5]=s.y,T[N+L+6]=s.z,T[N+L+7]=0),x===!0&&(s.fromBufferAttribute(D,F),T[N+L+8]=s.x,T[N+L+9]=s.y,T[N+L+10]=s.z,T[N+L+11]=D.itemSize===4?s.w:1)}}m={count:d,texture:E,size:new Mt(_,b)},n.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Hx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ad=new Un,cd=new Io(1,1),Ed=new bo,Cd=new Ka,Rd=new Ao,ld=[],hd=[],ud=new Float32Array(16),fd=new Float32Array(9),dd=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ld[s];if(r===void 0&&(r=new Float32Array(s),ld[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ml(i,t){let e=hd[t];e===void 0&&(e=new Int32Array(t),hd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;dd.set(n),i.uniformMatrix2fv(this.addr,!1,dd),ln(e,n)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),ln(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,n))return;ud.set(n),i.uniformMatrix4fv(this.addr,!1,ud),ln(e,n)}}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function e_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function r_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cd.compareFunction=Sh,r=cd):r=Ad,e.setTexture2D(t||r,s)}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cd,s)}function a_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rd,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ed,s)}function l_(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return c_}}function h_(i,t){i.uniform1fv(this.addr,t)}function u_(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function f_(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function d_(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function p_(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m_(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g_(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x_(i,t){i.uniform1iv(this.addr,t)}function __(i,t){i.uniform2iv(this.addr,t)}function v_(i,t){i.uniform3iv(this.addr,t)}function y_(i,t){i.uniform4iv(this.addr,t)}function M_(i,t){i.uniform1uiv(this.addr,t)}function b_(i,t){i.uniform2uiv(this.addr,t)}function S_(i,t){i.uniform3uiv(this.addr,t)}function w_(i,t){i.uniform4uiv(this.addr,t)}function T_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ad,r[o])}function A_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cd,r[o])}function E_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Rd,r[o])}function C_(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ed,r[o])}function R_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return b_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return C_}}var Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=l_(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R_(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function pd(i,t){i.seq.push(t),i.map[t.id]=t}function I_(i,t,e){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pd(e,l===void 0?new Oh(a,i,t):new zh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new kh(a),pd(e,d)),e=d}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);I_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function md(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var P_=37297,D_=0;function L_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var gd=new fe;function U_(i){Ce._getMatrix(gd,Ce.workingColorSpace,i);let t=`mat3( ${gd.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case vo:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+L_(i.getShaderSource(t),a)}else return r}function N_(i,t){let e=U_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F_(i,t){let e;switch(t){case Cf:e="Linear";break;case Rf:e="Reinhard";break;case If:e="Cineon";break;case Pf:e="ACESFilmic";break;case Lf:e="AgX";break;case Uf:e="Neutral";break;case Df:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fl=new k;function B_(){Ce.getLuminanceCoefficients(fl);let i=fl.x.toFixed(4),t=fl.y.toFixed(4),e=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function z_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function sa(i){return i!==""}function _d(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(V_,H_)}var G_=new Map;function H_(i,t){let e=xe[t];if(e===void 0){let n=G_.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vh(e)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(i){return i.replace(W_,X_)}function X_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function q_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$o?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===af?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Y_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case ks:t="ENVMAP_TYPE_CUBE";break;case Ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function $_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jo:t="ENVMAP_BLENDING_MULTIPLY";break;case Af:t="ENVMAP_BLENDING_MIX";break;case Ef:t="ENVMAP_BLENDING_ADD";break}return t}function J_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function K_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=q_(e),l=Y_(e),u=Z_(e),d=$_(e),m=J_(e),p=O_(e),g=z_(r),x=s.createProgram(),h,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),h.length>0&&(h+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sa).join(`
`),f.length>0&&(f+=`
`)):(h=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),f=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ki?F_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,N_("linearToOutputTexel",e.outputColorSpace),B_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sa).join(`
`)),o=Vh(o),o=_d(o,e),o=vd(o,e),a=Vh(a),a=_d(a,e),a=vd(a,e),o=yd(o),a=yd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,h=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,f=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+h+o,_=y+f+a,b=md(s,s.VERTEX_SHADER,v),T=md(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(T)||"",F=P.trim(),L=D.trim(),B=N.trim(),O=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,T);else{let j=xd(s,b,"vertex"),H=xd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+j+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||B==="")&&(W=!1);W&&(w.diagnostics={runnable:O,programLog:F,vertexShader:{log:L,prefix:h},fragmentShader:{log:B,prefix:f}})}s.deleteShader(b),s.deleteShader(T),A=new Hr(s,x),S=k_(s,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,P_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var j_=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hh(t),e.set(t,n)),n}},Hh=class{constructor(t){this.id=j_++,this.code=t,this.usedTimes=0}};function Q_(i,t,e,n,s,r,o){let a=new Er,c=new Gh,l=new Set,u=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function h(S,M,w,P,D){let N=P.fog,F=D.geometry,L=S.isMeshStandardMaterial?P.environment:null,B=(S.isMeshStandardMaterial?e:t).get(S.envMap||L),O=B&&B.mapping===Ko?B.image.height:null,W=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,H=j!==void 0?j.length:0,q=0;F.morphAttributes.position!==void 0&&(q=1),F.morphAttributes.normal!==void 0&&(q=2),F.morphAttributes.color!==void 0&&(q=3);let ot,mt,bt,z;if(W){let Se=Fi[W];ot=Se.vertexShader,mt=Se.fragmentShader}else ot=S.vertexShader,mt=S.fragmentShader,c.update(S),bt=c.getVertexShaderID(S),z=c.getFragmentShaderID(S);let Y=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),rt=D.isInstancedMesh===!0,ft=D.isBatchedMesh===!0,xt=!!S.map,Z=!!S.matcap,R=!!B,G=!!S.aoMap,K=!!S.lightMap,X=!!S.bumpMap,et=!!S.normalMap,ut=!!S.displacementMap,at=!!S.emissiveMap,dt=!!S.metalnessMap,Yt=!!S.roughnessMap,jt=S.anisotropy>0,U=S.clearcoat>0,C=S.dispersion>0,tt=S.iridescence>0,ht=S.sheen>0,_t=S.transmission>0,ct=jt&&!!S.anisotropyMap,Wt=U&&!!S.clearcoatMap,At=U&&!!S.clearcoatNormalMap,Gt=U&&!!S.clearcoatRoughnessMap,Ht=tt&&!!S.iridescenceMap,yt=tt&&!!S.iridescenceThicknessMap,Ut=ht&&!!S.sheenColorMap,Jt=ht&&!!S.sheenRoughnessMap,Xt=!!S.specularMap,Pt=!!S.specularColorMap,re=!!S.specularIntensityMap,$=_t&&!!S.transmissionMap,wt=_t&&!!S.thicknessMap,Et=!!S.gradientMap,Ct=!!S.alphaMap,St=S.alphaTest>0,gt=!!S.alphaHash,Ot=!!S.extensions,oe=Ki;S.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(oe=i.toneMapping);let De={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:ot,fragmentShader:mt,defines:S.defines,customVertexShaderID:bt,customFragmentShaderID:z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ft,batchingColor:ft&&D._colorsTexture!==null,instancing:rt,instancingColor:rt&&D.instanceColor!==null,instancingMorph:rt&&D.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ds,alphaToCoverage:!!S.alphaToCoverage,map:xt,matcap:Z,envMap:R,envMapMode:R&&B.mapping,envMapCubeUVHeight:O,aoMap:G,lightMap:K,bumpMap:X,normalMap:et,displacementMap:m&&ut,emissiveMap:at,normalMapObjectSpace:et&&S.normalMapType===Of,normalMapTangentSpace:et&&S.normalMapType===ia,metalnessMap:dt,roughnessMap:Yt,anisotropy:jt,anisotropyMap:ct,clearcoat:U,clearcoatMap:Wt,clearcoatNormalMap:At,clearcoatRoughnessMap:Gt,dispersion:C,iridescence:tt,iridescenceMap:Ht,iridescenceThicknessMap:yt,sheen:ht,sheenColorMap:Ut,sheenRoughnessMap:Jt,specularMap:Xt,specularColorMap:Pt,specularIntensityMap:re,transmission:_t,transmissionMap:$,thicknessMap:wt,gradientMap:Et,opaque:S.transparent===!1&&S.blending===Is&&S.alphaToCoverage===!1,alphaMap:Ct,alphaTest:St,alphaHash:gt,combine:S.combine,mapUv:xt&&x(S.map.channel),aoMapUv:G&&x(S.aoMap.channel),lightMapUv:K&&x(S.lightMap.channel),bumpMapUv:X&&x(S.bumpMap.channel),normalMapUv:et&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:at&&x(S.emissiveMap.channel),metalnessMapUv:dt&&x(S.metalnessMap.channel),roughnessMapUv:Yt&&x(S.roughnessMap.channel),anisotropyMapUv:ct&&x(S.anisotropyMap.channel),clearcoatMapUv:Wt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:At&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&x(S.sheenRoughnessMap.channel),specularMapUv:Xt&&x(S.specularMap.channel),specularColorMapUv:Pt&&x(S.specularColorMap.channel),specularIntensityMapUv:re&&x(S.specularIntensityMap.channel),transmissionMapUv:$&&x(S.transmissionMap.channel),thicknessMapUv:wt&&x(S.thicknessMap.channel),alphaMapUv:Ct&&x(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(et||jt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(xt||Ct),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:st,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:xt&&S.map.isVideoTexture===!0&&Ce.getTransfer(S.map.colorSpace)===ze,decodeVideoTextureEmissive:at&&S.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(S.emissiveMap.colorSpace)===ze,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===be,flipSided:S.side===On,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let w in S.defines)M.push(w),M.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],w;if(M){let P=Fi[M];w=$f.clone(P.uniforms)}else w=S.uniforms;return w}function b(S,M){let w;for(let P=0,D=u.length;P<D;P++){let N=u[P];if(N.cacheKey===M){w=N,++w.usedTimes;break}}return w===void 0&&(w=new K_(i,M,S,r),u.push(w)),w}function T(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function E(S){c.remove(S)}function A(){c.dispose()}return{getParameters:h,getProgramCacheKey:f,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:A}}function t1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function e1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,m,p,g,x,h){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:m,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:h},i[t]=f):(f.id=d.id,f.object=d,f.geometry=m,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=h),t++,f}function a(d,m,p,g,x,h){let f=o(d,m,p,g,x,h);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,m,p,g,x,h){let f=o(d,m,p,g,x,h);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,m){e.length>1&&e.sort(d||e1),n.length>1&&n.sort(m||bd),s.length>1&&s.sort(m||bd)}function u(){for(let d=t,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function n1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Sd,i.set(n,[o])):s>=r.length?(o=new Sd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function i1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Vt};break;case"SpotLight":e={position:new k,direction:new k,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function s1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var r1=0;function o1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function a1(i){let t=new i1,e=s1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new Re,o=new Re;function a(l){let u=0,d=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,h=0,f=0,y=0,v=0,_=0,b=0,T=0,E=0;l.sort(o1);for(let S=0,M=l.length;S<M;S++){let w=l[S],P=w.color,D=w.intensity,N=w.distance,F=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=P.r*D,d+=P.g*D,m+=P.b*D;else if(w.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(w.sh.coefficients[L],D);E++}else if(w.isDirectionalLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,O=e.get(w);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=w.shadow.matrix,y++}n.directional[p]=L,p++}else if(w.isSpotLight){let L=t.get(w);L.position.setFromMatrixPosition(w.matrixWorld),L.color.copy(P).multiplyScalar(D),L.distance=N,L.coneCos=Math.cos(w.angle),L.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),L.decay=w.decay,n.spot[x]=L;let B=w.shadow;if(w.map&&(n.spotLightMap[b]=w.map,b++,B.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[x]=B.matrix,w.castShadow){let O=e.get(w);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=F,_++}x++}else if(w.isRectAreaLight){let L=t.get(w);L.color.copy(P).multiplyScalar(D),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),n.rectArea[h]=L,h++}else if(w.isPointLight){let L=t.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),L.distance=w.distance,L.decay=w.decay,w.castShadow){let B=w.shadow,O=e.get(w);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=w.shadow.matrix,v++}n.point[g]=L,g++}else if(w.isHemisphereLight){let L=t.get(w);L.skyColor.copy(w.color).multiplyScalar(D),L.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[f]=L,f++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=m;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==h||A.hemiLength!==f||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==b||A.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=h,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=h,A.hemiLength=f,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=b,A.numLightProbes=E,n.version=r1++)}function c(l,u){let d=0,m=0,p=0,g=0,x=0,h=u.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let v=l[f];if(v.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(h),d++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(h),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(h),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(h),o.identity(),r.copy(v.matrixWorld),r.premultiply(h),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(h),m++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(h),x++}}}return{setup:a,setupView:c,state:n}}function wd(i){let t=new a1(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function c1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wd(i),t.set(s,[a])):r>=o.length?(a=new wd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var l1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function u1(i,t,e){let n=new Ir,s=new Mt,r=new Mt,o=new Ne,a=new rc({depthPacking:Bf}),c=new oc,l={},u=e.maxTextureSize,d={[Yi]:On,[On]:Yi,[be]:be},m=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:l1,fragmentShader:h1}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(g,m),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let f=this.type;this.render=function(T,E,A){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=f!==Ni&&this.type===Ni,N=f===Ni&&this.type!==Ni;for(let F=0,L=T.length;F<L;F++){let B=T[F],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();if(s.multiply(W),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,O.mapSize.y=r.y)),O.map===null||D===!0||N===!0){let H=this.type!==Ni?{minFilter:Vn,magFilter:Vn}:{};O.map!==null&&O.map.dispose(),O.map=new Pi(s.x,s.y,H),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let j=O.getViewportCount();for(let H=0;H<j;H++){let q=O.getViewport(H);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),P.viewport(o),O.updateMatrices(B,H),n=O.getFrustum(),_(E,A,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===Ni&&y(O,A),O.needsUpdate=!1}f=this.type,h.needsUpdate=!1,i.setRenderTarget(S,M,w)};function y(T,E){let A=t.update(x);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Pi(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,A,m,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,A,p,x,null)}function v(T,E,A,S){let M=null,w=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)M=w;else if(M=A.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=M.uuid,D=E.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let F=N[D];F===void 0&&(F=M.clone(),N[D]=F,E.addEventListener("dispose",b)),M=F}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Ni?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=i.properties.get(M);P.light=A}return M}function _(T,E,A,S,M){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ni)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let D=t.update(T),N=T.material;if(Array.isArray(N)){let F=D.groups;for(let L=0,B=F.length;L<B;L++){let O=F[L],W=N[O.materialIndex];if(W&&W.visible){let j=v(T,W,S,M);T.onBeforeShadow(i,T,E,A,D,j,O),i.renderBufferDirect(A,null,D,j,T,O),T.onAfterShadow(i,T,E,A,D,j,O)}}}else if(N.visible){let F=v(T,N,S,M);T.onBeforeShadow(i,T,E,A,D,F,null),i.renderBufferDirect(A,null,D,F,T,null),T.onAfterShadow(i,T,E,A,D,F,null)}}let P=T.children;for(let D=0,N=P.length;D<N;D++)_(P[D],E,A,S,M)}function b(T){T.target.removeEventListener("dispose",b);for(let A in l){let S=l[A],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var f1={[_c]:vc,[yc]:Sc,[Mc]:wc,[Ps]:bc,[vc]:_c,[Sc]:yc,[wc]:Mc,[bc]:Ps};function d1(i,t){function e(){let $=!1,wt=new Ne,Et=null,Ct=new Ne(0,0,0,0);return{setMask:function(St){Et!==St&&!$&&(i.colorMask(St,St,St,St),Et=St)},setLocked:function(St){$=St},setClear:function(St,gt,Ot,oe,De){De===!0&&(St*=oe,gt*=oe,Ot*=oe),wt.set(St,gt,Ot,oe),Ct.equals(wt)===!1&&(i.clearColor(St,gt,Ot,oe),Ct.copy(wt))},reset:function(){$=!1,Et=null,Ct.set(-1,0,0,0)}}}function n(){let $=!1,wt=!1,Et=null,Ct=null,St=null;return{setReversed:function(gt){if(wt!==gt){let Ot=t.get("EXT_clip_control");gt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),wt=gt;let oe=St;St=null,this.setClear(oe)}},getReversed:function(){return wt},setTest:function(gt){gt?Y(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(gt){Et!==gt&&!$&&(i.depthMask(gt),Et=gt)},setFunc:function(gt){if(wt&&(gt=f1[gt]),Ct!==gt){switch(gt){case _c:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=gt}},setLocked:function(gt){$=gt},setClear:function(gt){St!==gt&&(wt&&(gt=1-gt),i.clearDepth(gt),St=gt)},reset:function(){$=!1,Et=null,Ct=null,St=null,wt=!1}}}function s(){let $=!1,wt=null,Et=null,Ct=null,St=null,gt=null,Ot=null,oe=null,De=null;return{setTest:function(Se){$||(Se?Y(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(Se){wt!==Se&&!$&&(i.stencilMask(Se),wt=Se)},setFunc:function(Se,gn,wn){(Et!==Se||Ct!==gn||St!==wn)&&(i.stencilFunc(Se,gn,wn),Et=Se,Ct=gn,St=wn)},setOp:function(Se,gn,wn){(gt!==Se||Ot!==gn||oe!==wn)&&(i.stencilOp(Se,gn,wn),gt=Se,Ot=gn,oe=wn)},setLocked:function(Se){$=Se},setClear:function(Se){De!==Se&&(i.clearStencil(Se),De=Se)},reset:function(){$=!1,wt=null,Et=null,Ct=null,St=null,gt=null,Ot=null,oe=null,De=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},m=new WeakMap,p=[],g=null,x=!1,h=null,f=null,y=null,v=null,_=null,b=null,T=null,E=new Vt(0,0,0),A=0,S=!1,M=null,w=null,P=null,D=null,N=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,B=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=B>=2);let W=null,j={},H=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),ot=new Ne().fromArray(H),mt=new Ne().fromArray(q);function bt($,wt,Et,Ct){let St=new Uint8Array(4),gt=i.createTexture();i.bindTexture($,gt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Et;Ot++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(wt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return gt}let z={};z[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Ps),X(!1),et(fh),Y(i.CULL_FACE),G(Ji);function Y($){u[$]!==!0&&(i.enable($),u[$]=!0)}function st($){u[$]!==!1&&(i.disable($),u[$]=!1)}function rt($,wt){return d[$]!==wt?(i.bindFramebuffer($,wt),d[$]=wt,$===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=wt),$===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function ft($,wt){let Et=p,Ct=!1;if($){Et=m.get(wt),Et===void 0&&(Et=[],m.set(wt,Et));let St=$.textures;if(Et.length!==St.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ot=St.length;gt<Ot;gt++)Et[gt]=i.COLOR_ATTACHMENT0+gt;Et.length=St.length,Ct=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(Et)}function xt($){return g!==$?(i.useProgram($),g=$,!0):!1}let Z={[fs]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};Z[uf]=i.MIN,Z[ff]=i.MAX;let R={[df]:i.ZERO,[pf]:i.ONE,[mf]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[bf]:i.CONSTANT_COLOR,[Sf]:i.ONE_MINUS_CONSTANT_COLOR,[wf]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function G($,wt,Et,Ct,St,gt,Ot,oe,De,Se){if($===Ji){x===!0&&(st(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),$!==cf){if($!==h||Se!==S){if((f!==fs||_!==fs)&&(i.blendEquation(i.FUNC_ADD),f=fs,_=fs),Se)switch($){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}y=null,v=null,b=null,T=null,E.set(0,0,0),A=0,h=$,S=Se}return}St=St||wt,gt=gt||Et,Ot=Ot||Ct,(wt!==f||St!==_)&&(i.blendEquationSeparate(Z[wt],Z[St]),f=wt,_=St),(Et!==y||Ct!==v||gt!==b||Ot!==T)&&(i.blendFuncSeparate(R[Et],R[Ct],R[gt],R[Ot]),y=Et,v=Ct,b=gt,T=Ot),(oe.equals(E)===!1||De!==A)&&(i.blendColor(oe.r,oe.g,oe.b,De),E.copy(oe),A=De),h=$,S=!1}function K($,wt){$.side===be?st(i.CULL_FACE):Y(i.CULL_FACE);let Et=$.side===On;wt&&(Et=!Et),X(Et),$.blending===Is&&$.transparent===!1?G(Ji):G($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Ct=$.stencilWrite;a.setTest(Ct),Ct&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),at($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function X($){M!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),M=$)}function et($){$!==rf?(Y(i.CULL_FACE),$!==w&&($===fh?i.cullFace(i.BACK):$===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),w=$}function ut($){$!==P&&(L&&i.lineWidth($),P=$)}function at($,wt,Et){$?(Y(i.POLYGON_OFFSET_FILL),(D!==wt||N!==Et)&&(i.polygonOffset(wt,Et),D=wt,N=Et)):st(i.POLYGON_OFFSET_FILL)}function dt($){$?Y(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function Yt($){$===void 0&&($=i.TEXTURE0+F-1),W!==$&&(i.activeTexture($),W=$)}function jt($,wt,Et){Et===void 0&&(W===null?Et=i.TEXTURE0+F-1:Et=W);let Ct=j[Et];Ct===void 0&&(Ct={type:void 0,texture:void 0},j[Et]=Ct),(Ct.type!==$||Ct.texture!==wt)&&(W!==Et&&(i.activeTexture(Et),W=Et),i.bindTexture($,wt||z[$]),Ct.type=$,Ct.texture=wt)}function U(){let $=j[W];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ht(){try{i.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function At(){try{i.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Gt(){try{i.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ht(){try{i.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{i.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ut($){ot.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),ot.copy($))}function Jt($){mt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),mt.copy($))}function Xt($,wt){let Et=l.get(wt);Et===void 0&&(Et=new WeakMap,l.set(wt,Et));let Ct=Et.get($);Ct===void 0&&(Ct=i.getUniformBlockIndex(wt,$.name),Et.set($,Ct))}function Pt($,wt){let Ct=l.get(wt).get($);c.get(wt)!==Ct&&(i.uniformBlockBinding(wt,Ct,$.__bindingPointIndex),c.set(wt,Ct))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},W=null,j={},d={},m=new WeakMap,p=[],g=null,x=!1,h=null,f=null,y=null,v=null,_=null,b=null,T=null,E=new Vt(0,0,0),A=0,S=!1,M=null,w=null,P=null,D=null,N=null,ot.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:st,bindFramebuffer:rt,drawBuffers:ft,useProgram:xt,setBlending:G,setMaterial:K,setFlipSided:X,setCullFace:et,setLineWidth:ut,setPolygonOffset:at,setScissorTest:dt,activeTexture:Yt,bindTexture:jt,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:tt,texImage2D:Ht,texImage3D:yt,updateUBOMapping:Xt,uniformBlockBinding:Pt,texStorage2D:At,texStorage3D:Gt,texSubImage2D:ht,texSubImage3D:_t,compressedTexSubImage2D:ct,compressedTexSubImage3D:Wt,scissor:Ut,viewport:Jt,reset:re}}function p1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,u=new WeakMap,d,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,C){return p?new OffscreenCanvas(U,C):Mo("canvas")}function x(U,C,tt){let ht=1,_t=jt(U);if((_t.width>tt||_t.height>tt)&&(ht=tt/Math.max(_t.width,_t.height)),ht<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ct=Math.floor(ht*_t.width),Wt=Math.floor(ht*_t.height);d===void 0&&(d=g(ct,Wt));let At=C?g(ct,Wt):d;return At.width=ct,At.height=Wt,At.getContext("2d").drawImage(U,0,0,ct,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ct+"x"+Wt+")."),At}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),U;return U}function h(U){return U.generateMipmaps}function f(U){i.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(U,C,tt,ht,_t=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ct=C;if(C===i.RED&&(tt===i.FLOAT&&(ct=i.R32F),tt===i.HALF_FLOAT&&(ct=i.R16F),tt===i.UNSIGNED_BYTE&&(ct=i.R8)),C===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.R8UI),tt===i.UNSIGNED_SHORT&&(ct=i.R16UI),tt===i.UNSIGNED_INT&&(ct=i.R32UI),tt===i.BYTE&&(ct=i.R8I),tt===i.SHORT&&(ct=i.R16I),tt===i.INT&&(ct=i.R32I)),C===i.RG&&(tt===i.FLOAT&&(ct=i.RG32F),tt===i.HALF_FLOAT&&(ct=i.RG16F),tt===i.UNSIGNED_BYTE&&(ct=i.RG8)),C===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ct=i.RG16UI),tt===i.UNSIGNED_INT&&(ct=i.RG32UI),tt===i.BYTE&&(ct=i.RG8I),tt===i.SHORT&&(ct=i.RG16I),tt===i.INT&&(ct=i.RG32I)),C===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),tt===i.UNSIGNED_INT&&(ct=i.RGB32UI),tt===i.BYTE&&(ct=i.RGB8I),tt===i.SHORT&&(ct=i.RGB16I),tt===i.INT&&(ct=i.RGB32I)),C===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ct=i.RGBA32UI),tt===i.BYTE&&(ct=i.RGBA8I),tt===i.SHORT&&(ct=i.RGBA16I),tt===i.INT&&(ct=i.RGBA32I)),C===i.RGB&&(tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),C===i.RGBA){let Wt=_t?vo:Ce.getTransfer(ht);tt===i.FLOAT&&(ct=i.RGBA32F),tt===i.HALF_FLOAT&&(ct=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ct=Wt===ze?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(U,C){let tt;return U?C===null||C===vs||C===zr?tt=i.DEPTH24_STENCIL8:C===bi?tt=i.DEPTH32F_STENCIL8:C===Br&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===vs||C===zr?tt=i.DEPTH_COMPONENT24:C===bi?tt=i.DEPTH_COMPONENT32F:C===Br&&(tt=i.DEPTH_COMPONENT16),tt}function b(U,C){return h(U)===!0||U.isFramebufferTexture&&U.minFilter!==Vn&&U.minFilter!==Mn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function T(U){let C=U.target;C.removeEventListener("dispose",T),A(C),C.isVideoTexture&&u.delete(C)}function E(U){let C=U.target;C.removeEventListener("dispose",E),M(C)}function A(U){let C=n.get(U);if(C.__webglInit===void 0)return;let tt=U.source,ht=m.get(tt);if(ht){let _t=ht[C.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&S(U),Object.keys(ht).length===0&&m.delete(tt)}n.remove(U)}function S(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let tt=U.source,ht=m.get(tt);delete ht[C.__cacheKey],o.memory.textures--}function M(U){let C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(C.__webglFramebuffer[ht]))for(let _t=0;_t<C.__webglFramebuffer[ht].length;_t++)i.deleteFramebuffer(C.__webglFramebuffer[ht][_t]);else i.deleteFramebuffer(C.__webglFramebuffer[ht]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ht])}else{if(Array.isArray(C.__webglFramebuffer))for(let ht=0;ht<C.__webglFramebuffer.length;ht++)i.deleteFramebuffer(C.__webglFramebuffer[ht]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ht=0;ht<C.__webglColorRenderbuffer.length;ht++)C.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ht]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let tt=U.textures;for(let ht=0,_t=tt.length;ht<_t;ht++){let ct=n.get(tt[ht]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(tt[ht])}n.remove(U)}let w=0;function P(){w=0}function D(){let U=w;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),w+=1,U}function N(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function F(U,C){let tt=n.get(U);if(U.isVideoTexture&&dt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&tt.__version!==U.version){let ht=U.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(tt,U,C);return}}else U.isExternalTexture&&(tt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+C)}function L(U,C){let tt=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){z(tt,U,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+C)}function B(U,C){let tt=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){z(tt,U,C);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+C)}function O(U,C){let tt=n.get(U);if(U.version>0&&tt.__version!==U.version){Y(tt,U,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+C)}let W={[mn]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},j={[Vn]:i.NEAREST,[Nf]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Ec]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},H={[zf]:i.NEVER,[Xf]:i.ALWAYS,[kf]:i.LESS,[Sh]:i.LEQUAL,[Vf]:i.EQUAL,[Wf]:i.GEQUAL,[Gf]:i.GREATER,[Hf]:i.NOTEQUAL};function q(U,C){if(C.type===bi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Mn||C.magFilter===Ec||C.magFilter===jo||C.magFilter===Xn||C.minFilter===Mn||C.minFilter===Ec||C.minFilter===jo||C.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,W[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,W[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,W[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,j[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,j[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,H[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Vn||C.minFilter!==jo&&C.minFilter!==Xn||C.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ot(U,C){let tt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",T));let ht=C.source,_t=m.get(ht);_t===void 0&&(_t={},m.set(ht,_t));let ct=N(C);if(ct!==U.__cacheKey){_t[ct]===void 0&&(_t[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),_t[ct].usedTimes++;let Wt=_t[U.__cacheKey];Wt!==void 0&&(_t[U.__cacheKey].usedTimes--,Wt.usedTimes===0&&S(C)),U.__cacheKey=ct,U.__webglTexture=_t[ct].texture}return tt}function mt(U,C,tt){return Math.floor(Math.floor(U/tt)/C)}function bt(U,C,tt,ht){let ct=U.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,tt,ht,C.data);else{ct.sort((yt,Ut)=>yt.start-Ut.start);let Wt=0;for(let yt=1;yt<ct.length;yt++){let Ut=ct[Wt],Jt=ct[yt],Xt=Ut.start+Ut.count,Pt=mt(Jt.start,C.width,4),re=mt(Ut.start,C.width,4);Jt.start<=Xt+1&&Pt===re&&mt(Jt.start+Jt.count-1,C.width,4)===Pt?Ut.count=Math.max(Ut.count,Jt.start+Jt.count-Ut.start):(++Wt,ct[Wt]=Jt)}ct.length=Wt+1;let At=i.getParameter(i.UNPACK_ROW_LENGTH),Gt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ht=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let yt=0,Ut=ct.length;yt<Ut;yt++){let Jt=ct[yt],Xt=Math.floor(Jt.start/4),Pt=Math.ceil(Jt.count/4),re=Xt%C.width,$=Math.floor(Xt/C.width),wt=Pt,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,re),i.pixelStorei(i.UNPACK_SKIP_ROWS,$),e.texSubImage2D(i.TEXTURE_2D,0,re,$,wt,Et,tt,ht,C.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,At),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ht)}}function z(U,C,tt){let ht=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ht=i.TEXTURE_3D);let _t=ot(U,C),ct=C.source;e.bindTexture(ht,U.__webglTexture,i.TEXTURE0+tt);let Wt=n.get(ct);if(ct.version!==Wt.__version||_t===!0){e.activeTexture(i.TEXTURE0+tt);let At=Ce.getPrimaries(Ce.workingColorSpace),Gt=C.colorSpace===ji?null:Ce.getPrimaries(C.colorSpace),Ht=C.colorSpace===ji||At===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let yt=x(C.image,!1,s.maxTextureSize);yt=Yt(C,yt);let Ut=r.convert(C.format,C.colorSpace),Jt=r.convert(C.type),Xt=v(C.internalFormat,Ut,Jt,C.colorSpace,C.isVideoTexture);q(ht,C);let Pt,re=C.mipmaps,$=C.isVideoTexture!==!0,wt=Wt.__version===void 0||_t===!0,Et=ct.dataReady,Ct=b(C,yt);if(C.isDepthTexture)Xt=_(C.format===kr,C.type),wt&&($?e.texStorage2D(i.TEXTURE_2D,1,Xt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,yt.width,yt.height,0,Ut,Jt,null));else if(C.isDataTexture)if(re.length>0){$&&wt&&e.texStorage2D(i.TEXTURE_2D,Ct,Xt,re[0].width,re[0].height);for(let St=0,gt=re.length;St<gt;St++)Pt=re[St],$?Et&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Pt.width,Pt.height,Ut,Jt,Pt.data):e.texImage2D(i.TEXTURE_2D,St,Xt,Pt.width,Pt.height,0,Ut,Jt,Pt.data);C.generateMipmaps=!1}else $?(wt&&e.texStorage2D(i.TEXTURE_2D,Ct,Xt,yt.width,yt.height),Et&&bt(C,yt,Ut,Jt)):e.texImage2D(i.TEXTURE_2D,0,Xt,yt.width,yt.height,0,Ut,Jt,yt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){$&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Xt,re[0].width,re[0].height,yt.depth);for(let St=0,gt=re.length;St<gt;St++)if(Pt=re[St],C.format!==qn)if(Ut!==null)if($){if(Et)if(C.layerUpdates.size>0){let Ot=Ph(Pt.width,Pt.height,C.format,C.type);for(let oe of C.layerUpdates){let De=Pt.data.subarray(oe*Ot/Pt.data.BYTES_PER_ELEMENT,(oe+1)*Ot/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,oe,Pt.width,Pt.height,1,Ut,De)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Pt.width,Pt.height,yt.depth,Ut,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,Xt,Pt.width,Pt.height,yt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,Pt.width,Pt.height,yt.depth,Ut,Jt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,Xt,Pt.width,Pt.height,yt.depth,0,Ut,Jt,Pt.data)}else{$&&wt&&e.texStorage2D(i.TEXTURE_2D,Ct,Xt,re[0].width,re[0].height);for(let St=0,gt=re.length;St<gt;St++)Pt=re[St],C.format!==qn?Ut!==null?$?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,Pt.width,Pt.height,Ut,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,Xt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Et&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Pt.width,Pt.height,Ut,Jt,Pt.data):e.texImage2D(i.TEXTURE_2D,St,Xt,Pt.width,Pt.height,0,Ut,Jt,Pt.data)}else if(C.isDataArrayTexture)if($){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Xt,yt.width,yt.height,yt.depth),Et)if(C.layerUpdates.size>0){let St=Ph(yt.width,yt.height,C.format,C.type);for(let gt of C.layerUpdates){let Ot=yt.data.subarray(gt*St/yt.data.BYTES_PER_ELEMENT,(gt+1)*St/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,yt.width,yt.height,1,Ut,Jt,Ot)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ut,Jt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,yt.width,yt.height,yt.depth,0,Ut,Jt,yt.data);else if(C.isData3DTexture)$?(wt&&e.texStorage3D(i.TEXTURE_3D,Ct,Xt,yt.width,yt.height,yt.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ut,Jt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,yt.width,yt.height,yt.depth,0,Ut,Jt,yt.data);else if(C.isFramebufferTexture){if(wt)if($)e.texStorage2D(i.TEXTURE_2D,Ct,Xt,yt.width,yt.height);else{let St=yt.width,gt=yt.height;for(let Ot=0;Ot<Ct;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,Xt,St,gt,0,Ut,Jt,null),St>>=1,gt>>=1}}else if(re.length>0){if($&&wt){let St=jt(re[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Xt,St.width,St.height)}for(let St=0,gt=re.length;St<gt;St++)Pt=re[St],$?Et&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Ut,Jt,Pt):e.texImage2D(i.TEXTURE_2D,St,Xt,Ut,Jt,Pt);C.generateMipmaps=!1}else if($){if(wt){let St=jt(yt);e.texStorage2D(i.TEXTURE_2D,Ct,Xt,St.width,St.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,Jt,yt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Ut,Jt,yt);h(C)&&f(ht),Wt.__version=ct.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Y(U,C,tt){if(C.image.length!==6)return;let ht=ot(U,C),_t=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+tt);let ct=n.get(_t);if(_t.version!==ct.__version||ht===!0){e.activeTexture(i.TEXTURE0+tt);let Wt=Ce.getPrimaries(Ce.workingColorSpace),At=C.colorSpace===ji?null:Ce.getPrimaries(C.colorSpace),Gt=C.colorSpace===ji||Wt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Ht=C.isCompressedTexture||C.image[0].isCompressedTexture,yt=C.image[0]&&C.image[0].isDataTexture,Ut=[];for(let gt=0;gt<6;gt++)!Ht&&!yt?Ut[gt]=x(C.image[gt],!0,s.maxCubemapSize):Ut[gt]=yt?C.image[gt].image:C.image[gt],Ut[gt]=Yt(C,Ut[gt]);let Jt=Ut[0],Xt=r.convert(C.format,C.colorSpace),Pt=r.convert(C.type),re=v(C.internalFormat,Xt,Pt,C.colorSpace),$=C.isVideoTexture!==!0,wt=ct.__version===void 0||ht===!0,Et=_t.dataReady,Ct=b(C,Jt);q(i.TEXTURE_CUBE_MAP,C);let St;if(Ht){$&&wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,re,Jt.width,Jt.height);for(let gt=0;gt<6;gt++){St=Ut[gt].mipmaps;for(let Ot=0;Ot<St.length;Ot++){let oe=St[Ot];C.format!==qn?Xt!==null?$?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot,0,0,oe.width,oe.height,Xt,oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot,re,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot,0,0,oe.width,oe.height,Xt,Pt,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot,re,oe.width,oe.height,0,Xt,Pt,oe.data)}}}else{if(St=C.mipmaps,$&&wt){St.length>0&&Ct++;let gt=jt(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,re,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(yt){$?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Ut[gt].width,Ut[gt].height,Xt,Pt,Ut[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,re,Ut[gt].width,Ut[gt].height,0,Xt,Pt,Ut[gt].data);for(let Ot=0;Ot<St.length;Ot++){let De=St[Ot].image[gt].image;$?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot+1,0,0,De.width,De.height,Xt,Pt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot+1,re,De.width,De.height,0,Xt,Pt,De.data)}}else{$?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Xt,Pt,Ut[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,re,Xt,Pt,Ut[gt]);for(let Ot=0;Ot<St.length;Ot++){let oe=St[Ot];$?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot+1,0,0,Xt,Pt,oe.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ot+1,re,Xt,Pt,oe.image[gt])}}}h(C)&&f(i.TEXTURE_CUBE_MAP),ct.__version=_t.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function st(U,C,tt,ht,_t,ct){let Wt=r.convert(tt.format,tt.colorSpace),At=r.convert(tt.type),Gt=v(tt.internalFormat,Wt,At,tt.colorSpace),Ht=n.get(C),yt=n.get(tt);if(yt.__renderTarget=C,!Ht.__hasExternalTextures){let Ut=Math.max(1,C.width>>ct),Jt=Math.max(1,C.height>>ct);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,ct,Gt,Ut,Jt,C.depth,0,Wt,At,null):e.texImage2D(_t,ct,Gt,Ut,Jt,0,Wt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),at(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,_t,yt.__webglTexture,0,ut(C)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,_t,yt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(U,C,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let ht=C.depthTexture,_t=ht&&ht.isDepthTexture?ht.type:null,ct=_(C.stencilBuffer,_t),Wt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=ut(C);at(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,ct,C.width,C.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,ct,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,U)}else{let ht=C.textures;for(let _t=0;_t<ht.length;_t++){let ct=ht[_t],Wt=r.convert(ct.format,ct.colorSpace),At=r.convert(ct.type),Gt=v(ct.internalFormat,Wt,At,ct.colorSpace),Ht=ut(C);tt&&at(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Gt,C.width,C.height):at(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,Gt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(C.depthTexture);ht.__renderTarget=C,(!ht.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);let _t=ht.__webglTexture,ct=ut(C);if(C.depthTexture.format===br)at(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,_t,0);else if(C.depthTexture.format===kr)at(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function xt(U){let C=n.get(U),tt=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let ht=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ht){let _t=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ht.removeEventListener("dispose",_t)};ht.addEventListener("dispose",_t),C.__depthDisposeCallback=_t}C.__boundDepthTexture=ht}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");let ht=U.texture.mipmaps;ht&&ht.length>0?ft(C.__webglFramebuffer[0],U):ft(C.__webglFramebuffer,U)}else if(tt){C.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ht]),C.__webglDepthbuffer[ht]===void 0)C.__webglDepthbuffer[ht]=i.createRenderbuffer(),rt(C.__webglDepthbuffer[ht],U,!1);else{let _t=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=C.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ct)}}else{let ht=U.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),rt(C.__webglDepthbuffer,U,!1);else{let _t=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,ct)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(U,C,tt){let ht=n.get(U);C!==void 0&&st(ht.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&xt(U)}function R(U){let C=U.texture,tt=n.get(U),ht=n.get(C);U.addEventListener("dispose",E);let _t=U.textures,ct=U.isWebGLCubeRenderTarget===!0,Wt=_t.length>1;if(Wt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=C.version,o.memory.textures++),ct){tt.__webglFramebuffer=[];for(let At=0;At<6;At++)if(C.mipmaps&&C.mipmaps.length>0){tt.__webglFramebuffer[At]=[];for(let Gt=0;Gt<C.mipmaps.length;Gt++)tt.__webglFramebuffer[At][Gt]=i.createFramebuffer()}else tt.__webglFramebuffer[At]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){tt.__webglFramebuffer=[];for(let At=0;At<C.mipmaps.length;At++)tt.__webglFramebuffer[At]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let At=0,Gt=_t.length;At<Gt;At++){let Ht=n.get(_t[At]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&at(U)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let At=0;At<_t.length;At++){let Gt=_t[At];tt.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[At]);let Ht=r.convert(Gt.format,Gt.colorSpace),yt=r.convert(Gt.type),Ut=v(Gt.internalFormat,Ht,yt,Gt.colorSpace,U.isXRRenderTarget===!0),Jt=ut(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ut,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,tt.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(tt.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),q(i.TEXTURE_CUBE_MAP,C);for(let At=0;At<6;At++)if(C.mipmaps&&C.mipmaps.length>0)for(let Gt=0;Gt<C.mipmaps.length;Gt++)st(tt.__webglFramebuffer[At][Gt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Gt);else st(tt.__webglFramebuffer[At],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);h(C)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let At=0,Gt=_t.length;At<Gt;At++){let Ht=_t[At],yt=n.get(Ht),Ut=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ut=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,yt.__webglTexture),q(Ut,Ht),st(tt.__webglFramebuffer,U,Ht,i.COLOR_ATTACHMENT0+At,Ut,0),h(Ht)&&f(Ut)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(At=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,ht.__webglTexture),q(At,C),C.mipmaps&&C.mipmaps.length>0)for(let Gt=0;Gt<C.mipmaps.length;Gt++)st(tt.__webglFramebuffer[Gt],U,C,i.COLOR_ATTACHMENT0,At,Gt);else st(tt.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,At,0);h(C)&&f(At),e.unbindTexture()}U.depthBuffer&&xt(U)}function G(U){let C=U.textures;for(let tt=0,ht=C.length;tt<ht;tt++){let _t=C[tt];if(h(_t)){let ct=y(U),Wt=n.get(_t).__webglTexture;e.bindTexture(ct,Wt),f(ct),e.unbindTexture()}}}let K=[],X=[];function et(U){if(U.samples>0){if(at(U)===!1){let C=U.textures,tt=U.width,ht=U.height,_t=i.COLOR_BUFFER_BIT,ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(U),At=C.length>1;if(At)for(let Ht=0;Ht<C.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);let Gt=U.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ht=0;Ht<C.length;Ht++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ht]);let yt=n.get(C[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,tt,ht,0,0,tt,ht,_t,i.NEAREST),c===!0&&(K.length=0,X.length=0,K.push(i.COLOR_ATTACHMENT0+Ht),U.depthBuffer&&U.resolveDepthBuffer===!1&&(K.push(ct),X.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,X)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Ht=0;Ht<C.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ht]);let yt=n.get(C[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ut(U){return Math.min(s.maxSamples,U.samples)}function at(U){let C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function dt(U){let C=o.render.frame;u.get(U)!==C&&(u.set(U,C),U.update())}function Yt(U,C){let tt=U.colorSpace,ht=U.format,_t=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||tt!==Ds&&tt!==ji&&(Ce.getTransfer(tt)===ze?(ht!==qn||_t!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),C}function jt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=L,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=Z,this.setupRenderTarget=R,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=at}function m1(i,t){function e(n,s=ji){let r,o=Ce.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Or)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===qn)return i.RGBA;if(n===br)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Dc)return i.RED_INTEGER;if(n===bh)return i.RG;if(n===Lc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nc||n===Fc||n===Bc||n===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===kc||n===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===kc)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c||n===Jc||n===Kc||n===jc||n===Qc||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nl)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rl||n===ol||n===al||n===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var g1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:g1,fragmentShader:x1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,m=null,p=null,g=null,x=typeof XRWebGLBinding<"u",h=new Wh,f={},y=e.getContextAttributes(),v=null,_=null,b=[],T=[],E=new Mt,A=null,S=new yn;S.viewport=new Ne;let M=new yn;M.viewport=new Ne;let w=[S,M],P=new xc,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=b[z];return Y===void 0&&(Y=new Cr,b[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=b[z];return Y===void 0&&(Y=new Cr,b[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=b[z];return Y===void 0&&(Y=new Cr,b[z]=Y),Y.getHandSpace()};function F(z){let Y=T.indexOf(z.inputSource);if(Y===-1)return;let st=b[Y];st!==void 0&&(st.update(z.inputSource,z.frame,l||o),st.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let z=0;z<b.length;z++){let Y=T[z];Y!==null&&(T[z]=null,b[z].disconnect(Y))}D=null,N=null,h.reset();for(let z in f)delete f[z];t.setRenderTarget(v),p=null,m=null,d=null,s=null,_=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,rt=null,ft=null;y.depth&&(ft=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?kr:br,rt=y.stencil?zr:vs);let xt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),m=d.createProjectionLayer(xt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new Pi(m.textureWidth,m.textureHeight,{format:qn,type:Mi,depthTexture:new Io(m.textureWidth,m.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Pi(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function B(z){for(let Y=0;Y<z.removed.length;Y++){let st=z.removed[Y],rt=T.indexOf(st);rt>=0&&(T[rt]=null,b[rt].disconnect(st))}for(let Y=0;Y<z.added.length;Y++){let st=z.added[Y],rt=T.indexOf(st);if(rt===-1){for(let xt=0;xt<b.length;xt++)if(xt>=T.length){T.push(st),rt=xt;break}else if(T[xt]===null){T[xt]=st,rt=xt;break}if(rt===-1)break}let ft=b[rt];ft&&ft.connect(st)}}let O=new k,W=new k;function j(z,Y,st){O.setFromMatrixPosition(Y.matrixWorld),W.setFromMatrixPosition(st.matrixWorld);let rt=O.distanceTo(W),ft=Y.projectionMatrix.elements,xt=st.projectionMatrix.elements,Z=ft[14]/(ft[10]-1),R=ft[14]/(ft[10]+1),G=(ft[9]+1)/ft[5],K=(ft[9]-1)/ft[5],X=(ft[8]-1)/ft[0],et=(xt[8]+1)/xt[0],ut=Z*X,at=Z*et,dt=rt/(-X+et),Yt=dt*-X;if(Y.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Yt),z.translateZ(dt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ft[10]===-1)z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let jt=Z+dt,U=R+dt,C=ut-Yt,tt=at+(rt-Yt),ht=G*R/U*jt,_t=K*R/U*jt;z.projectionMatrix.makePerspective(C,tt,ht,_t,jt,U),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function H(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Y=z.near,st=z.far;h.texture!==null&&(h.depthNear>0&&(Y=h.depthNear),h.depthFar>0&&(st=h.depthFar)),P.near=M.near=S.near=Y,P.far=M.far=S.far=st,(D!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,N=P.far),P.layers.mask=z.layers.mask|6,S.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let rt=z.parent,ft=P.cameras;H(P,rt);for(let xt=0;xt<ft.length;xt++)H(ft[xt],rt);ft.length===2?j(P,S,M):P.projectionMatrix.copy(S.projectionMatrix),q(z,P,rt)};function q(z,Y,st){st===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(st.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Sr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(m===null&&p===null))return c},this.setFoveation=function(z){c=z,m!==null&&(m.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(P)},this.getCameraTexture=function(z){return f[z]};let ot=null;function mt(z,Y){if(u=Y.getViewerPose(l||o),g=Y,u!==null){let st=u.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let rt=!1;st.length!==P.cameras.length&&(P.cameras.length=0,rt=!0);for(let R=0;R<st.length;R++){let G=st[R],K=null;if(p!==null)K=p.getViewport(G);else{let et=d.getViewSubImage(m,G);K=et.viewport,R===0&&(t.setRenderTargetTextures(_,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(_))}let X=w[R];X===void 0&&(X=new yn,X.layers.enable(R),X.viewport=new Ne,w[R]=X),X.matrix.fromArray(G.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(G.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(K.x,K.y,K.width,K.height),R===0&&(P.matrix.copy(X.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),rt===!0&&P.cameras.push(X)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let R=d.getDepthInformation(st[0]);R&&R.isValid&&R.texture&&h.init(R,s.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let R=0;R<st.length;R++){let G=st[R].camera;if(G){let K=f[G];K||(K=new Po,f[G]=K);let X=d.getCameraImage(G);K.sourceTexture=X}}}}for(let st=0;st<b.length;st++){let rt=T[st],ft=b[st];rt!==null&&ft!==void 0&&ft.update(rt,Y,l||o)}ot&&ot(z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let bt=new Td;bt.setAnimationLoop(mt),this.setAnimationLoop=function(z){ot=z},this.dispose=function(){}}},Hs=new on,_1=new Re;function v1(i,t){function e(h,f){h.matrixAutoUpdate===!0&&h.updateMatrix(),f.value.copy(h.matrix)}function n(h,f){f.color.getRGB(h.fogColor.value,Eh(i)),f.isFog?(h.fogNear.value=f.near,h.fogFar.value=f.far):f.isFogExp2&&(h.fogDensity.value=f.density)}function s(h,f,y,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(h,f):f.isMeshToonMaterial?(r(h,f),d(h,f)):f.isMeshPhongMaterial?(r(h,f),u(h,f)):f.isMeshStandardMaterial?(r(h,f),m(h,f),f.isMeshPhysicalMaterial&&p(h,f,_)):f.isMeshMatcapMaterial?(r(h,f),g(h,f)):f.isMeshDepthMaterial?r(h,f):f.isMeshDistanceMaterial?(r(h,f),x(h,f)):f.isMeshNormalMaterial?r(h,f):f.isLineBasicMaterial?(o(h,f),f.isLineDashedMaterial&&a(h,f)):f.isPointsMaterial?c(h,f,y,v):f.isSpriteMaterial?l(h,f):f.isShadowMaterial?(h.color.value.copy(f.color),h.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(h,f){h.opacity.value=f.opacity,f.color&&h.diffuse.value.copy(f.color),f.emissive&&h.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(h.map.value=f.map,e(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.bumpMap&&(h.bumpMap.value=f.bumpMap,e(f.bumpMap,h.bumpMapTransform),h.bumpScale.value=f.bumpScale,f.side===On&&(h.bumpScale.value*=-1)),f.normalMap&&(h.normalMap.value=f.normalMap,e(f.normalMap,h.normalMapTransform),h.normalScale.value.copy(f.normalScale),f.side===On&&h.normalScale.value.negate()),f.displacementMap&&(h.displacementMap.value=f.displacementMap,e(f.displacementMap,h.displacementMapTransform),h.displacementScale.value=f.displacementScale,h.displacementBias.value=f.displacementBias),f.emissiveMap&&(h.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,h.emissiveMapTransform)),f.specularMap&&(h.specularMap.value=f.specularMap,e(f.specularMap,h.specularMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest);let y=t.get(f),v=y.envMap,_=y.envMapRotation;v&&(h.envMap.value=v,Hs.copy(_),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),h.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(Hs)),h.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=f.reflectivity,h.ior.value=f.ior,h.refractionRatio.value=f.refractionRatio),f.lightMap&&(h.lightMap.value=f.lightMap,h.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,h.lightMapTransform)),f.aoMap&&(h.aoMap.value=f.aoMap,h.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,h.aoMapTransform))}function o(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,f.map&&(h.map.value=f.map,e(f.map,h.mapTransform))}function a(h,f){h.dashSize.value=f.dashSize,h.totalSize.value=f.dashSize+f.gapSize,h.scale.value=f.scale}function c(h,f,y,v){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.size.value=f.size*y,h.scale.value=v*.5,f.map&&(h.map.value=f.map,e(f.map,h.uvTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function l(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.rotation.value=f.rotation,f.map&&(h.map.value=f.map,e(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,e(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function u(h,f){h.specular.value.copy(f.specular),h.shininess.value=Math.max(f.shininess,1e-4)}function d(h,f){f.gradientMap&&(h.gradientMap.value=f.gradientMap)}function m(h,f){h.metalness.value=f.metalness,f.metalnessMap&&(h.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,h.metalnessMapTransform)),h.roughness.value=f.roughness,f.roughnessMap&&(h.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,h.roughnessMapTransform)),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)}function p(h,f,y){h.ior.value=f.ior,f.sheen>0&&(h.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),h.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(h.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,h.sheenColorMapTransform)),f.sheenRoughnessMap&&(h.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,h.sheenRoughnessMapTransform))),f.clearcoat>0&&(h.clearcoat.value=f.clearcoat,h.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(h.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,h.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(h.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===On&&h.clearcoatNormalScale.value.negate())),f.dispersion>0&&(h.dispersion.value=f.dispersion),f.iridescence>0&&(h.iridescence.value=f.iridescence,h.iridescenceIOR.value=f.iridescenceIOR,h.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(h.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,h.iridescenceMapTransform)),f.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),f.transmission>0&&(h.transmission.value=f.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(h.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,h.transmissionMapTransform)),h.thickness.value=f.thickness,f.thicknessMap&&(h.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=f.attenuationDistance,h.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(h.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(h.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=f.specularIntensity,h.specularColor.value.copy(f.specularColor),f.specularColorMap&&(h.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,h.specularColorMapTransform)),f.specularIntensityMap&&(h.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,f){f.matcap&&(h.matcap.value=f.matcap)}function x(h,f){let y=t.get(f).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",h));let b=v.program;n.updateUBOMapping(y,b);let T=t.render.frame;r[y.id]!==T&&(m(y),r[y.id]=T)}function u(y){let v=d();y.__bindingPointIndex=v;let _=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){let v=s[y.id],_=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,E=_.length;T<E;T++){let A=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,M=A.length;S<M;S++){let w=A[S];if(p(w,T,S,b)===!0){let P=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],N=0;for(let F=0;F<D.length;F++){let L=D[F],B=x(L);typeof L=="number"||typeof L=="boolean"?(w.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,P+N,w.__data)):L.isMatrix3?(w.__data[0]=L.elements[0],w.__data[1]=L.elements[1],w.__data[2]=L.elements[2],w.__data[3]=0,w.__data[4]=L.elements[3],w.__data[5]=L.elements[4],w.__data[6]=L.elements[5],w.__data[7]=0,w.__data[8]=L.elements[6],w.__data[9]=L.elements[7],w.__data[10]=L.elements[8],w.__data[11]=0):(L.toArray(w.__data,N),N+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,v,_,b){let T=y.value,E=v+"_"+_;if(b[E]===void 0)return typeof T=="number"||typeof T=="boolean"?b[E]=T:b[E]=T.clone(),!0;{let A=b[E];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return b[E]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(y){let v=y.uniforms,_=0,b=16;for(let E=0,A=v.length;E<A;E++){let S=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,w=S.length;M<w;M++){let P=S[M],D=Array.isArray(P.value)?P.value:[P.value];for(let N=0,F=D.length;N<F;N++){let L=D[N],B=x(L),O=_%b,W=O%B.boundary,j=O+W;_+=W,j!==0&&b-j<B.storage&&(_+=b-j),P.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=B.storage}}}let T=_%b;return T>0&&(_+=b-T),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function h(y){let v=y.target;v.removeEventListener("dispose",h);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var pl=class{constructor(t={}){let{canvas:e=qf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),h=null,f=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=He;let T=0,E=0,A=null,S=-1,M=null,w=new Ne,P=new Ne,D=null,N=new Vt(0),F=0,L=e.width,B=e.height,O=1,W=null,j=null,H=new Ne(0,0,L,B),q=new Ne(0,0,L,B),ot=!1,mt=new Ir,bt=!1,z=!1,Y=new Re,st=new k,rt=new Ne,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Z(){return A===null?O:1}let R=n;function G(I,J){return e.getContext(I,J)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",St,!1),R===null){let J="webgl2";if(R=G(J,I),R===null)throw G(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let K,X,et,ut,at,dt,Yt,jt,U,C,tt,ht,_t,ct,Wt,At,Gt,Ht,yt,Ut,Jt,Xt,Pt,re;function $(){K=new Ox(R),K.init(),Xt=new m1(R,K),X=new Px(R,K,t,Xt),et=new d1(R,K),X.reversedDepthBuffer&&m&&et.buffers.depth.setReversed(!0),ut=new Vx(R),at=new t1,dt=new p1(R,K,et,at,X,Xt,ut),Yt=new Lx(_),jt=new Bx(_),U=new Ym(R),Pt=new Rx(R,U),C=new zx(R,U,ut,Pt),tt=new Hx(R,C,U,ut),yt=new Gx(R,X,dt),At=new Dx(at),ht=new Q_(_,Yt,jt,K,X,Pt,At),_t=new v1(_,at),ct=new n1,Wt=new c1(K),Ht=new Cx(_,Yt,jt,et,tt,p,c),Gt=new u1(_,tt,X),re=new y1(R,ut,X,et),Ut=new Ix(R,K,ut),Jt=new kx(R,K,ut),ut.programs=ht.programs,_.capabilities=X,_.extensions=K,_.properties=at,_.renderLists=ct,_.shadowMap=Gt,_.state=et,_.info=ut}$();let wt=new Xh(_,R);this.xr=wt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let I=K.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=K.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(L,B,!1))},this.getSize=function(I){return I.set(L,B)},this.setSize=function(I,J,nt=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=I,B=J,e.width=Math.floor(I*O),e.height=Math.floor(J*O),nt===!0&&(e.style.width=I+"px",e.style.height=J+"px"),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(L*O,B*O).floor()},this.setDrawingBufferSize=function(I,J,nt){L=I,B=J,O=nt,e.width=Math.floor(I*nt),e.height=Math.floor(J*nt),this.setViewport(0,0,I,J)},this.getCurrentViewport=function(I){return I.copy(w)},this.getViewport=function(I){return I.copy(H)},this.setViewport=function(I,J,nt,it){I.isVector4?H.set(I.x,I.y,I.z,I.w):H.set(I,J,nt,it),et.viewport(w.copy(H).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(q)},this.setScissor=function(I,J,nt,it){I.isVector4?q.set(I.x,I.y,I.z,I.w):q.set(I,J,nt,it),et.scissor(P.copy(q).multiplyScalar(O).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(I){et.setScissorTest(ot=I)},this.setOpaqueSort=function(I){W=I},this.setTransparentSort=function(I){j=I},this.getClearColor=function(I){return I.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(I=!0,J=!0,nt=!0){let it=0;if(I){let Q=!1;if(A!==null){let vt=A.texture.format;Q=vt===Uc||vt===Lc||vt===Dc}if(Q){let vt=A.texture.type,Rt=vt===Mi||vt===vs||vt===Br||vt===zr||vt===Rc||vt===Ic,Lt=Ht.getClearColor(),Ft=Ht.getClearAlpha(),te=Lt.r,ie=Lt.g,kt=Lt.b;Rt?(g[0]=te,g[1]=ie,g[2]=kt,g[3]=Ft,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=te,x[1]=ie,x[2]=kt,x[3]=Ft,R.clearBufferiv(R.COLOR,0,x))}else it|=R.COLOR_BUFFER_BIT}J&&(it|=R.DEPTH_BUFFER_BIT),nt&&(it|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ht.dispose(),ct.dispose(),Wt.dispose(),at.dispose(),Yt.dispose(),jt.dispose(),tt.dispose(),Pt.dispose(),re.dispose(),ht.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",wn),wt.removeEventListener("sessionend",ri),pt.stop()};function Et(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=ut.autoReset,J=Gt.enabled,nt=Gt.autoUpdate,it=Gt.needsUpdate,Q=Gt.type;$(),ut.autoReset=I,Gt.enabled=J,Gt.autoUpdate=nt,Gt.needsUpdate=it,Gt.type=Q}function St(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function gt(I){let J=I.target;J.removeEventListener("dispose",gt),Ot(J)}function Ot(I){oe(I),at.remove(I)}function oe(I){let J=at.get(I).programs;J!==void 0&&(J.forEach(function(nt){ht.releaseProgram(nt)}),I.isShaderMaterial&&ht.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,nt,it,Q,vt){J===null&&(J=ft);let Rt=Q.isMesh&&Q.matrixWorld.determinant()<0,Lt=_e(I,J,nt,it,Q);et.setMaterial(it,Rt);let Ft=nt.index,te=1;if(it.wireframe===!0){if(Ft=C.getWireframeAttribute(nt),Ft===void 0)return;te=2}let ie=nt.drawRange,kt=nt.attributes.position,Qt=ie.start*te,Ie=(ie.start+ie.count)*te;vt!==null&&(Qt=Math.max(Qt,vt.start*te),Ie=Math.min(Ie,(vt.start+vt.count)*te)),Ft!==null?(Qt=Math.max(Qt,0),Ie=Math.min(Ie,Ft.count)):kt!=null&&(Qt=Math.max(Qt,0),Ie=Math.min(Ie,kt.count));let Fe=Ie-Qt;if(Fe<0||Fe===1/0)return;Pt.setup(Q,it,Lt,nt,Ft);let ve,Me=Ut;if(Ft!==null&&(ve=U.get(Ft),Me=Jt,Me.setIndex(ve)),Q.isMesh)it.wireframe===!0?(et.setLineWidth(it.wireframeLinewidth*Z()),Me.setMode(R.LINES)):Me.setMode(R.TRIANGLES);else if(Q.isLine){let ee=it.linewidth;ee===void 0&&(ee=1),et.setLineWidth(ee*Z()),Q.isLineSegments?Me.setMode(R.LINES):Q.isLineLoop?Me.setMode(R.LINE_LOOP):Me.setMode(R.LINE_STRIP)}else Q.isPoints?Me.setMode(R.POINTS):Q.isSprite&&Me.setMode(R.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Me.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ee=Q._multiDrawStarts,Zt=Q._multiDrawCounts,we=Q._multiDrawCount,un=Ft?U.get(Ft).bytesPerElement:1,oi=at.get(it).currentProgram.getUniforms();for(let fn=0;fn<we;fn++)oi.setValue(R,"_gl_DrawID",fn),Me.render(ee[fn]/un,Zt[fn])}else if(Q.isInstancedMesh)Me.renderInstances(Qt,Fe,Q.count);else if(nt.isInstancedBufferGeometry){let ee=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Zt=Math.min(nt.instanceCount,ee);Me.renderInstances(Qt,Fe,Zt)}else Me.render(Qt,Fe)};function De(I,J,nt){I.transparent===!0&&I.side===be&&I.forceSinglePass===!1?(I.side=On,I.needsUpdate=!0,ge(I,J,nt),I.side=Yi,I.needsUpdate=!0,ge(I,J,nt),I.side=be):ge(I,J,nt)}this.compile=function(I,J,nt=null){nt===null&&(nt=I),f=Wt.get(nt),f.init(J),v.push(f),nt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(f.pushLight(Q),Q.castShadow&&f.pushShadow(Q))}),I!==nt&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(f.pushLight(Q),Q.castShadow&&f.pushShadow(Q))}),f.setupLights();let it=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let vt=Q.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){let Lt=vt[Rt];De(Lt,nt,Q),it.add(Lt)}else De(vt,nt,Q),it.add(vt)}),f=v.pop(),it},this.compileAsync=function(I,J,nt=null){let it=this.compile(I,J,nt);return new Promise(Q=>{function vt(){if(it.forEach(function(Rt){at.get(Rt).currentProgram.isReady()&&it.delete(Rt)}),it.size===0){Q(I);return}setTimeout(vt,10)}K.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Se=null;function gn(I){Se&&Se(I)}function wn(){pt.stop()}function ri(){pt.start()}let pt=new Td;pt.setAnimationLoop(gn),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(I){Se=I,wt.setAnimationLoop(I),I===null?pt.stop():pt.start()},wt.addEventListener("sessionstart",wn),wt.addEventListener("sessionend",ri),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(J),J=wt.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,J,A),f=Wt.get(I,v.length),f.init(J),v.push(f),Y.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),mt.setFromProjectionMatrix(Y,yi,J.reversedDepth),z=this.localClippingEnabled,bt=At.init(this.clippingPlanes,z),h=ct.get(I,y.length),h.init(),y.push(h),wt.enabled===!0&&wt.isPresenting===!0){let vt=_.xr.getDepthSensingMesh();vt!==null&&qt(vt,J,-1/0,_.sortObjects)}qt(I,J,0,_.sortObjects),h.finish(),_.sortObjects===!0&&h.sort(W,j),xt=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,xt&&Ht.addToRenderList(h,I),this.info.render.frame++,bt===!0&&At.beginShadows();let nt=f.state.shadowsArray;Gt.render(nt,I,J),bt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=h.opaque,Q=h.transmissive;if(f.setupLights(),J.isArrayCamera){let vt=J.cameras;if(Q.length>0)for(let Rt=0,Lt=vt.length;Rt<Lt;Rt++){let Ft=vt[Rt];ae(it,Q,I,Ft)}xt&&Ht.render(I);for(let Rt=0,Lt=vt.length;Rt<Lt;Rt++){let Ft=vt[Rt];he(h,I,Ft,Ft.viewport)}}else Q.length>0&&ae(it,Q,I,J),xt&&Ht.render(I),he(h,I,J);A!==null&&E===0&&(dt.updateMultisampleRenderTarget(A),dt.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(_,I,J),Pt.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],bt===!0&&At.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?h=y[y.length-1]:h=null};function qt(I,J,nt,it){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)nt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||mt.intersectsSprite(I)){it&&rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Y);let Rt=tt.update(I),Lt=I.material;Lt.visible&&h.push(I,Rt,Lt,nt,rt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||mt.intersectsObject(I))){let Rt=tt.update(I),Lt=I.material;if(it&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),rt.copy(I.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),rt.copy(Rt.boundingSphere.center)),rt.applyMatrix4(I.matrixWorld).applyMatrix4(Y)),Array.isArray(Lt)){let Ft=Rt.groups;for(let te=0,ie=Ft.length;te<ie;te++){let kt=Ft[te],Qt=Lt[kt.materialIndex];Qt&&Qt.visible&&h.push(I,Rt,Qt,nt,rt.z,kt)}}else Lt.visible&&h.push(I,Rt,Lt,nt,rt.z,null)}}let vt=I.children;for(let Rt=0,Lt=vt.length;Rt<Lt;Rt++)qt(vt[Rt],J,nt,it)}function he(I,J,nt,it){let Q=I.opaque,vt=I.transmissive,Rt=I.transparent;f.setupLightsView(nt),bt===!0&&At.setGlobalState(_.clippingPlanes,nt),it&&et.viewport(w.copy(it)),Q.length>0&&me(Q,J,nt),vt.length>0&&me(vt,J,nt),Rt.length>0&&me(Rt,J,nt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function ae(I,J,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[it.id]===void 0&&(f.state.transmissionRenderTarget[it.id]=new Pi(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Or:Mi,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let vt=f.state.transmissionRenderTarget[it.id],Rt=it.viewport||w;vt.setSize(Rt.z*_.transmissionResolutionScale,Rt.w*_.transmissionResolutionScale);let Lt=_.getRenderTarget(),Ft=_.getActiveCubeFace(),te=_.getActiveMipmapLevel();_.setRenderTarget(vt),_.getClearColor(N),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),xt&&Ht.render(nt);let ie=_.toneMapping;_.toneMapping=Ki;let kt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),f.setupLightsView(it),bt===!0&&At.setGlobalState(_.clippingPlanes,it),me(I,nt,it),dt.updateMultisampleRenderTarget(vt),dt.updateRenderTargetMipmap(vt),K.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ie=0,Fe=J.length;Ie<Fe;Ie++){let ve=J[Ie],Me=ve.object,ee=ve.geometry,Zt=ve.material,we=ve.group;if(Zt.side===be&&Me.layers.test(it.layers)){let un=Zt.side;Zt.side=On,Zt.needsUpdate=!0,se(Me,nt,it,ee,Zt,we),Zt.side=un,Zt.needsUpdate=!0,Qt=!0}}Qt===!0&&(dt.updateMultisampleRenderTarget(vt),dt.updateRenderTargetMipmap(vt))}_.setRenderTarget(Lt,Ft,te),_.setClearColor(N,F),kt!==void 0&&(it.viewport=kt),_.toneMapping=ie}function me(I,J,nt){let it=J.isScene===!0?J.overrideMaterial:null;for(let Q=0,vt=I.length;Q<vt;Q++){let Rt=I[Q],Lt=Rt.object,Ft=Rt.geometry,te=Rt.group,ie=Rt.material;ie.allowOverride===!0&&it!==null&&(ie=it),Lt.layers.test(nt.layers)&&se(Lt,J,nt,Ft,ie,te)}}function se(I,J,nt,it,Q,vt){I.onBeforeRender(_,J,nt,it,Q,vt),I.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(_,J,nt,it,I,vt),Q.transparent===!0&&Q.side===be&&Q.forceSinglePass===!1?(Q.side=On,Q.needsUpdate=!0,_.renderBufferDirect(nt,J,it,Q,I,vt),Q.side=Yi,Q.needsUpdate=!0,_.renderBufferDirect(nt,J,it,Q,I,vt),Q.side=be):_.renderBufferDirect(nt,J,it,Q,I,vt),I.onAfterRender(_,J,nt,it,Q,vt)}function ge(I,J,nt){J.isScene!==!0&&(J=ft);let it=at.get(I),Q=f.state.lights,vt=f.state.shadowsArray,Rt=Q.state.version,Lt=ht.getParameters(I,Q.state,vt,J,nt),Ft=ht.getProgramCacheKey(Lt),te=it.programs;it.environment=I.isMeshStandardMaterial?J.environment:null,it.fog=J.fog,it.envMap=(I.isMeshStandardMaterial?jt:Yt).get(I.envMap||it.environment),it.envMapRotation=it.environment!==null&&I.envMap===null?J.environmentRotation:I.envMapRotation,te===void 0&&(I.addEventListener("dispose",gt),te=new Map,it.programs=te);let ie=te.get(Ft);if(ie!==void 0){if(it.currentProgram===ie&&it.lightsStateVersion===Rt)return Le(I,Lt),ie}else Lt.uniforms=ht.getUniforms(I),I.onBeforeCompile(Lt,_),ie=ht.acquireProgram(Lt,Ft),te.set(Ft,ie),it.uniforms=Lt.uniforms;let kt=it.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(kt.clippingPlanes=At.uniform),Le(I,Lt),it.needsLights=Qe(I),it.lightsStateVersion=Rt,it.needsLights&&(kt.ambientLightColor.value=Q.state.ambient,kt.lightProbe.value=Q.state.probe,kt.directionalLights.value=Q.state.directional,kt.directionalLightShadows.value=Q.state.directionalShadow,kt.spotLights.value=Q.state.spot,kt.spotLightShadows.value=Q.state.spotShadow,kt.rectAreaLights.value=Q.state.rectArea,kt.ltc_1.value=Q.state.rectAreaLTC1,kt.ltc_2.value=Q.state.rectAreaLTC2,kt.pointLights.value=Q.state.point,kt.pointLightShadows.value=Q.state.pointShadow,kt.hemisphereLights.value=Q.state.hemi,kt.directionalShadowMap.value=Q.state.directionalShadowMap,kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,kt.spotShadowMap.value=Q.state.spotShadowMap,kt.spotLightMatrix.value=Q.state.spotLightMatrix,kt.spotLightMap.value=Q.state.spotLightMap,kt.pointShadowMap.value=Q.state.pointShadowMap,kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),it.currentProgram=ie,it.uniformsList=null,ie}function ce(I){if(I.uniformsList===null){let J=I.currentProgram.getUniforms();I.uniformsList=Hr.seqWithValue(J.seq,I.uniforms)}return I.uniformsList}function Le(I,J){let nt=at.get(I);nt.outputColorSpace=J.outputColorSpace,nt.batching=J.batching,nt.batchingColor=J.batchingColor,nt.instancing=J.instancing,nt.instancingColor=J.instancingColor,nt.instancingMorph=J.instancingMorph,nt.skinning=J.skinning,nt.morphTargets=J.morphTargets,nt.morphNormals=J.morphNormals,nt.morphColors=J.morphColors,nt.morphTargetsCount=J.morphTargetsCount,nt.numClippingPlanes=J.numClippingPlanes,nt.numIntersection=J.numClipIntersection,nt.vertexAlphas=J.vertexAlphas,nt.vertexTangents=J.vertexTangents,nt.toneMapping=J.toneMapping}function _e(I,J,nt,it,Q){J.isScene!==!0&&(J=ft),dt.resetTextureUnits();let vt=J.fog,Rt=it.isMeshStandardMaterial?J.environment:null,Lt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ds,Ft=(it.isMeshStandardMaterial?jt:Yt).get(it.envMap||Rt),te=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ie=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),kt=!!nt.morphAttributes.position,Qt=!!nt.morphAttributes.normal,Ie=!!nt.morphAttributes.color,Fe=Ki;it.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=_.toneMapping);let ve=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Me=ve!==void 0?ve.length:0,ee=at.get(it),Zt=f.state.lights;if(bt===!0&&(z===!0||I!==M)){let _n=I===M&&it.id===S;At.setState(it,I,_n)}let we=!1;it.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Zt.state.version||ee.outputColorSpace!==Lt||Q.isBatchedMesh&&ee.batching===!1||!Q.isBatchedMesh&&ee.batching===!0||Q.isBatchedMesh&&ee.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&ee.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&ee.instancing===!1||!Q.isInstancedMesh&&ee.instancing===!0||Q.isSkinnedMesh&&ee.skinning===!1||!Q.isSkinnedMesh&&ee.skinning===!0||Q.isInstancedMesh&&ee.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ee.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ee.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ee.instancingMorph===!1&&Q.morphTexture!==null||ee.envMap!==Ft||it.fog===!0&&ee.fog!==vt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==At.numPlanes||ee.numIntersection!==At.numIntersection)||ee.vertexAlphas!==te||ee.vertexTangents!==ie||ee.morphTargets!==kt||ee.morphNormals!==Qt||ee.morphColors!==Ie||ee.toneMapping!==Fe||ee.morphTargetsCount!==Me)&&(we=!0):(we=!0,ee.__version=it.version);let un=ee.currentProgram;we===!0&&(un=ge(it,J,Q));let oi=!1,fn=!1,dn=!1,Pe=un.getUniforms(),xn=ee.uniforms;if(et.useProgram(un.program)&&(oi=!0,fn=!0,dn=!0),it.id!==S&&(S=it.id,fn=!0),oi||M!==I){et.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Pe.setValue(R,"projectionMatrix",I.projectionMatrix),Pe.setValue(R,"viewMatrix",I.matrixWorldInverse);let Ue=Pe.map.cameraPosition;Ue!==void 0&&Ue.setValue(R,st.setFromMatrixPosition(I.matrixWorld)),X.logarithmicDepthBuffer&&Pe.setValue(R,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Pe.setValue(R,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,fn=!0,dn=!0)}if(Q.isSkinnedMesh){Pe.setOptional(R,Q,"bindMatrix"),Pe.setOptional(R,Q,"bindMatrixInverse");let _n=Q.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Pe.setValue(R,"boneTexture",_n.boneTexture,dt))}Q.isBatchedMesh&&(Pe.setOptional(R,Q,"batchingTexture"),Pe.setValue(R,"batchingTexture",Q._matricesTexture,dt),Pe.setOptional(R,Q,"batchingIdTexture"),Pe.setValue(R,"batchingIdTexture",Q._indirectTexture,dt),Pe.setOptional(R,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Pe.setValue(R,"batchingColorTexture",Q._colorsTexture,dt));let Tn=nt.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&yt.update(Q,nt,un),(fn||ee.receiveShadow!==Q.receiveShadow)&&(ee.receiveShadow=Q.receiveShadow,Pe.setValue(R,"receiveShadow",Q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(xn.envMap.value=Ft,xn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&J.environment!==null&&(xn.envMapIntensity.value=J.environmentIntensity),fn&&(Pe.setValue(R,"toneMappingExposure",_.toneMappingExposure),ee.needsLights&&Te(xn,dn),vt&&it.fog===!0&&_t.refreshFogUniforms(xn,vt),_t.refreshMaterialUniforms(xn,it,O,B,f.state.transmissionRenderTarget[I.id]),Hr.upload(R,ce(ee),xn,dt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Hr.upload(R,ce(ee),xn,dt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Pe.setValue(R,"center",Q.center),Pe.setValue(R,"modelViewMatrix",Q.modelViewMatrix),Pe.setValue(R,"normalMatrix",Q.normalMatrix),Pe.setValue(R,"modelMatrix",Q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let _n=it.uniformsGroups;for(let Ue=0,Qs=_n.length;Ue<Qs;Ue++){let pi=_n[Ue];re.update(pi,un),re.bind(pi,un)}}return un}function Te(I,J){I.ambientLightColor.needsUpdate=J,I.lightProbe.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function Qe(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,J,nt){let it=at.get(I);it.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),at.get(I.texture).__webglTexture=J,at.get(I.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,J){let nt=at.get(I);nt.__webglFramebuffer=J,nt.__useDefaultFramebuffer=J===void 0};let Kt=R.createFramebuffer();this.setRenderTarget=function(I,J=0,nt=0){A=I,T=J,E=nt;let it=!0,Q=null,vt=!1,Rt=!1;if(I){let Ft=at.get(I);if(Ft.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(R.FRAMEBUFFER,null),it=!1;else if(Ft.__webglFramebuffer===void 0)dt.setupRenderTarget(I);else if(Ft.__hasExternalTextures)dt.rebindTextures(I,at.get(I.texture).__webglTexture,at.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let kt=I.depthTexture;if(Ft.__boundDepthTexture!==kt){if(kt!==null&&at.has(kt)&&(I.width!==kt.image.width||I.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(I)}}let te=I.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Rt=!0);let ie=at.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ie[J])?Q=ie[J][nt]:Q=ie[J],vt=!0):I.samples>0&&dt.useMultisampledRTT(I)===!1?Q=at.get(I).__webglMultisampledFramebuffer:Array.isArray(ie)?Q=ie[nt]:Q=ie,w.copy(I.viewport),P.copy(I.scissor),D=I.scissorTest}else w.copy(H).multiplyScalar(O).floor(),P.copy(q).multiplyScalar(O).floor(),D=ot;if(nt!==0&&(Q=Kt),et.bindFramebuffer(R.FRAMEBUFFER,Q)&&it&&et.drawBuffers(I,Q),et.viewport(w),et.scissor(P),et.setScissorTest(D),vt){let Ft=at.get(I.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ft.__webglTexture,nt)}else if(Rt){let Ft=J;for(let te=0;te<I.textures.length;te++){let ie=at.get(I.textures[te]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+te,ie.__webglTexture,nt,Ft)}}else if(I!==null&&nt!==0){let Ft=at.get(I.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ft.__webglTexture,nt)}S=-1},this.readRenderTargetPixels=function(I,J,nt,it,Q,vt,Rt,Lt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=at.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ft=Ft[Rt]),Ft){et.bindFramebuffer(R.FRAMEBUFFER,Ft);try{let te=I.textures[Lt],ie=te.format,kt=te.type;if(!X.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-it&&nt>=0&&nt<=I.height-Q&&(I.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Lt),R.readPixels(J,nt,it,Q,Xt.convert(ie),Xt.convert(kt),vt))}finally{let te=A!==null?at.get(A).__webglFramebuffer:null;et.bindFramebuffer(R.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(I,J,nt,it,Q,vt,Rt,Lt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=at.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ft=Ft[Rt]),Ft)if(J>=0&&J<=I.width-it&&nt>=0&&nt<=I.height-Q){et.bindFramebuffer(R.FRAMEBUFFER,Ft);let te=I.textures[Lt],ie=te.format,kt=te.type;if(!X.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Qt),R.bufferData(R.PIXEL_PACK_BUFFER,vt.byteLength,R.STREAM_READ),I.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Lt),R.readPixels(J,nt,it,Q,Xt.convert(ie),Xt.convert(kt),0);let Ie=A!==null?at.get(A).__webglFramebuffer:null;et.bindFramebuffer(R.FRAMEBUFFER,Ie);let Fe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Yf(R,Fe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Qt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,vt),R.deleteBuffer(Qt),R.deleteSync(Fe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,J=null,nt=0){let it=Math.pow(2,-nt),Q=Math.floor(I.image.width*it),vt=Math.floor(I.image.height*it),Rt=J!==null?J.x:0,Lt=J!==null?J.y:0;dt.setTexture2D(I,0),R.copyTexSubImage2D(R.TEXTURE_2D,nt,0,0,Rt,Lt,Q,vt),et.unbindTexture()};let Ae=R.createFramebuffer(),Ge=R.createFramebuffer();this.copyTextureToTexture=function(I,J,nt=null,it=null,Q=0,vt=null){vt===null&&(Q!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=Q,Q=0):vt=0);let Rt,Lt,Ft,te,ie,kt,Qt,Ie,Fe,ve=I.isCompressedTexture?I.mipmaps[vt]:I.image;if(nt!==null)Rt=nt.max.x-nt.min.x,Lt=nt.max.y-nt.min.y,Ft=nt.isBox3?nt.max.z-nt.min.z:1,te=nt.min.x,ie=nt.min.y,kt=nt.isBox3?nt.min.z:0;else{let Tn=Math.pow(2,-Q);Rt=Math.floor(ve.width*Tn),Lt=Math.floor(ve.height*Tn),I.isDataArrayTexture?Ft=ve.depth:I.isData3DTexture?Ft=Math.floor(ve.depth*Tn):Ft=1,te=0,ie=0,kt=0}it!==null?(Qt=it.x,Ie=it.y,Fe=it.z):(Qt=0,Ie=0,Fe=0);let Me=Xt.convert(J.format),ee=Xt.convert(J.type),Zt;J.isData3DTexture?(dt.setTexture3D(J,0),Zt=R.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(dt.setTexture2DArray(J,0),Zt=R.TEXTURE_2D_ARRAY):(dt.setTexture2D(J,0),Zt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,J.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,J.unpackAlignment);let we=R.getParameter(R.UNPACK_ROW_LENGTH),un=R.getParameter(R.UNPACK_IMAGE_HEIGHT),oi=R.getParameter(R.UNPACK_SKIP_PIXELS),fn=R.getParameter(R.UNPACK_SKIP_ROWS),dn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ve.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ve.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,te),R.pixelStorei(R.UNPACK_SKIP_ROWS,ie),R.pixelStorei(R.UNPACK_SKIP_IMAGES,kt);let Pe=I.isDataArrayTexture||I.isData3DTexture,xn=J.isDataArrayTexture||J.isData3DTexture;if(I.isDepthTexture){let Tn=at.get(I),_n=at.get(J),Ue=at.get(Tn.__renderTarget),Qs=at.get(_n.__renderTarget);et.bindFramebuffer(R.READ_FRAMEBUFFER,Ue.__webglFramebuffer),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,Qs.__webglFramebuffer);for(let pi=0;pi<Ft;pi++)Pe&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,at.get(I).__webglTexture,Q,kt+pi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,at.get(J).__webglTexture,vt,Fe+pi)),R.blitFramebuffer(te,ie,Rt,Lt,Qt,Ie,Rt,Lt,R.DEPTH_BUFFER_BIT,R.NEAREST);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||at.has(I)){let Tn=at.get(I),_n=at.get(J);et.bindFramebuffer(R.READ_FRAMEBUFFER,Ae),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ge);for(let Ue=0;Ue<Ft;Ue++)Pe?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Tn.__webglTexture,Q,kt+Ue):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Tn.__webglTexture,Q),xn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_n.__webglTexture,vt,Fe+Ue):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,_n.__webglTexture,vt),Q!==0?R.blitFramebuffer(te,ie,Rt,Lt,Qt,Ie,Rt,Lt,R.COLOR_BUFFER_BIT,R.NEAREST):xn?R.copyTexSubImage3D(Zt,vt,Qt,Ie,Fe+Ue,te,ie,Rt,Lt):R.copyTexSubImage2D(Zt,vt,Qt,Ie,te,ie,Rt,Lt);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else xn?I.isDataTexture||I.isData3DTexture?R.texSubImage3D(Zt,vt,Qt,Ie,Fe,Rt,Lt,Ft,Me,ee,ve.data):J.isCompressedArrayTexture?R.compressedTexSubImage3D(Zt,vt,Qt,Ie,Fe,Rt,Lt,Ft,Me,ve.data):R.texSubImage3D(Zt,vt,Qt,Ie,Fe,Rt,Lt,Ft,Me,ee,ve):I.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,vt,Qt,Ie,Rt,Lt,Me,ee,ve.data):I.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,vt,Qt,Ie,ve.width,ve.height,Me,ve.data):R.texSubImage2D(R.TEXTURE_2D,vt,Qt,Ie,Rt,Lt,Me,ee,ve);R.pixelStorei(R.UNPACK_ROW_LENGTH,we),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,un),R.pixelStorei(R.UNPACK_SKIP_PIXELS,oi),R.pixelStorei(R.UNPACK_SKIP_ROWS,fn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,dn),vt===0&&J.generateMipmaps&&R.generateMipmap(Zt),et.unbindTexture()},this.initRenderTarget=function(I){at.get(I).__webglFramebuffer===void 0&&dt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?dt.setTextureCube(I,0):I.isData3DTexture?dt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?dt.setTexture2DArray(I,0):dt.setTexture2D(I,0),et.unbindTexture()},this.resetState=function(){T=0,E=0,A=null,et.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Id=11;function Yh(i){let t=new Wn(new Uint8Array([255,255,255,255]),1,1);t.needsUpdate=!0;let e={value:t},n=i.onBeforeCompile,s=i.customProgramCacheKey?i.customProgramCacheKey():"meadow";return i.customProgramCacheKey=()=>s+"-contact",i.onBeforeCompile=function(r,o){n&&n.call(this,r,o),r.uniforms.contactMap=e,r.vertexShader=`varying vec2 shadowCoord;
`+r.vertexShader.replace("#include <project_vertex>",`shadowCoord=(modelMatrix*vec4(transformed,1.)).xz/${Id}.0+.5;
#include <project_vertex>`),r.fragmentShader=`varying vec2 shadowCoord;uniform sampler2D contactMap;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=texture2D(contactMap,shadowCoord).rgb;`)},i.userData.contactUniform=e,e}function Pd(i,t,e,n,s){let o=Id,a=document.createElement("canvas");a.width=a.height=512;let c=a.getContext("2d");c.fillStyle="white",c.fillRect(0,0,512,512),c.translate(512/2,512/2),c.scale(512/o,512/o);let l=c.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,"#181b20"),l.addColorStop(.35,"#35352bcd"),l.addColorStop(.68,"#55483a55"),l.addColorStop(1,"#53453700"),c.fillStyle=l;function u(h,f,y,v,_,b){c.save(),c.translate(h,f),c.rotate(_),c.scale(y,v),c.globalAlpha=b,c.fillRect(-1,-1,2,2),c.restore()}let d=new k;function m(h,f,y,v){let _=h.geometry.attributes.position,b=new Set;for(let T=0;T<_.count;T++){d.fromBufferAttribute(_,T).applyMatrix4(h.matrixWorld);let E=d.y-s(d.x,d.z);if(E>f||E<-.1)continue;let A=Math.round(d.x/y)*2048+Math.round(d.z/y);b.has(A)||(b.add(A),u(d.x,d.z,y*1.9,y*1.9,0,v*(1-Math.max(0,E)/f)))}}u(-.54,0,1.58,1.26,0,.57),m(e,.29,.098,.27);for(let{point:h,h:f,root:y,kind:v}of t)!y||v==="\u9526\u9CA4"||v==="\u6811\u4E0A\u77E5\u4E86"||(u(h.x,h.z,f*.83,f*.63,-y.rotation.y,.28),u(h.x,h.z,f*.53,f*.39,-y.rotation.y,.36),y.updateMatrixWorld(!0),y.traverse(_=>{_.isMesh&&!_.userData.fuzz&&m(_,f*.105,f*.053,.31)}));for(let{x:h,z:f,w:y,d:v,angle:_}of n)u(h,f,y*1.64,v*1.62,_,.56);let p=new Ye(a);p.flipY=!1;let g=i.userData.contactUniform||Yh(i),x=g.value;g.value=p,x&&x.dispose&&x.dispose()}var M1={\u82CF\u5F1F:{length:1.12,lift:.49,grain:.016,shine:.2,cheek:.06},\u4E54\u4E54:{length:1.32,lift:.55,grain:.019,shine:.24,cheek:.34},\u4E86\u4E86:{length:1.88,lift:.61,grain:.014,shine:.29,cheek:.52},\u90A6\u90A6:{length:1.62,lift:.71,grain:.018,shine:.23,cheek:.16},\u5C0F\u552F:{length:1.58,lift:.78,grain:.021,shine:.27,cheek:.16}},Dd=88672,Pn=()=>(Dd=Dd*16807%2147483647)/2147483647,Zh=null;function b1(){if(Zh)return Zh;let i=256,t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d");e.fillStyle="#858585",e.fillRect(0,0,i,i);for(let s=0;s<1e3;s++){let r=Pn()*i,o=Pn()*i,a=7+Pn()*19,c=(Pn()-.5)*3,l=Pn()>.5?"#fff1cc48":"#1c161f46";for(let u=0;u<3;u++){let d=u?(Pn()-.5)*4:0,m=u?.25+Pn()*.4:1.8;e.fillStyle=u===0?l:Pn()<.5?"#ffffff80":"#17111170";for(let p of r<8?[r,r+i]:r>i-8?[r,r-i]:[r])for(let g of o+a>i?[o,o-i]:[o])e.beginPath(),e.moveTo(p+d,g),e.quadraticCurveTo(p+d-m,g+a*.4,p+c+d*.48,g+a),e.quadraticCurveTo(p+d+m,g+a*.4,p+d,g),e.fill()}}let n=new Ye(t);return n.wrapS=n.wrapT=mn,n.anisotropy=4,Zh=n,n}function S1(i,t){i.uniforms.weave={value:b1()},i.uniforms.furGrain={value:t.grain},i.uniforms.furShine={value:t.shine},i.vertexShader=`varying vec3 nap,axis;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 nap=position; axis=normal;`),i.fragmentShader=`varying vec3 nap,axis;uniform sampler2D weave; uniform float furGrain,furShine;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec3 w=pow(abs(axis),vec3(3.));w/=max(.001,dot(w,vec3(1.)));
  vec3 f=nap*furGrain;
  f.x+=.13*axis.x+.017*sin(f.y*10.+f.z*7.);
  f.z+=.064*axis.z+.022*cos(8.*f.y-4.*f.x);
  f.y+=.032*sin(f.x*14.+f.z*6.);
  float strand=dot(w,vec3(texture2D(weave,f.zy).r,texture2D(weave,f.xz).r,texture2D(weave,f.xy).r));
  diffuseColor.rgb*=1.+(strand-.51)*.98;
 `).replace("#include <opaque_fragment>",`
  float velvet=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
  outgoingLight+=velvet*furShine*(diffuseColor.rgb+vec3(.11,.084,.068))*(.66+.72*strand);
  #include <opaque_fragment>
 `)}var $h=new We({vertexColors:!0,side:be,transparent:!0,depthWrite:!1,forceSinglePass:!0});$h.customProgramCacheKey=()=>"coat-fibers";$h.onBeforeCompile=i=>{i.vertexShader=`attribute float fiberAlpha;varying float vFiberAlpha;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFiberAlpha=fiberAlpha;`),i.fragmentShader=`varying float vFiberAlpha;
`+i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a=vFiberAlpha;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`)};function w1(i,t,e){let n=i.material,s=i.geometry,{position:r,normal:o,color:a,uv:c}=s.attributes,l=s.index,u=n.map?.image;if(!l)return null;let d=new k,m=d.clone(),p=d.clone(),g=d.clone(),x=d.clone(),h=d.clone(),f=d.clone(),y=d.clone(),v=new Vt,_=new Vt,b=[],T=[],E=[],A=[],S=(P,D,N)=>{let F=f.copy(g).addScaledVector(y,P).addScaledVector(h,D);A.push(.92-P*.62),b.push(F.x,F.y,F.z),T.push(x.x,x.y,x.z),E.push(v.r*N,v.g*N,v.b*N)};for(let P=0;P<l.count;P+=3){let D=l.getX(P),N=l.getX(P+1),F=l.getX(P+2);d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,N).sub(d),p.fromBufferAttribute(r,F).sub(d);let L=Math.floor(h.crossVectors(m,p).length()*.09+Pn());for(let B=0;B<L;B++){let O=Pn(),W=Pn();O+W>1&&(O=1-O,W=1-W),g.copy(d).addScaledVector(m,O).addScaledVector(p,W);let{x:j,y:H,z:q}=g;if((u||e==="\u82CF\u5F1F")&&q>17&&Math.abs(j)<20&&H<(u?19:7))continue;let ot=(st,rt)=>st.array[D*st.itemSize+rt]*(1-O-W)+st.array[N*st.itemSize+rt]*O+st.array[F*st.itemSize+rt]*W;if(x.set(ot(o,0),ot(o,1),ot(o,2)).normalize(),v.setRGB(ot(a,0),ot(a,1),ot(a,2)),u?.data&&c){let st=4*(Math.min(u.width-1,Math.floor(ot(c,0)*u.width))+Math.min(u.height-1,Math.floor(ot(c,1)*u.height))*u.width);v.multiply(_.setRGB(u.data[st]/255,u.data[st+1]/255,u.data[st+2]/255,He))}let mt=u?t.cheek*Math.abs(x.x):0,bt=.24*Math.sin(j*.34+H*.2+q*.41),z=t.length*(.64+Pn()*.6)*(1+mt);y.set(x.x*.48+bt+Pn()*.19,-1,-.42-.51*x.y+bt),y.addScaledVector(x,-y.dot(x)).normalize(),h.crossVectors(y,x).normalize().multiplyScalar(.14+.17*Pn()),y.addScaledVector(x,t.lift*(.78+Pn()*.44)).multiplyScalar(z),g.addScaledVector(x,-.09);let Y=.94+Pn()*.14;S(0,-1,.87*Y),S(0,1,.92*Y),S(1,0,1.15*Y),S(0,.34,.92*Y),S(0,1.7,.9*Y),S(.86,1.65,1.09*Y)}}if(!b.length)return null;let M=new Ee;for(let[P,D]of Object.entries({position:b,normal:T,color:E}))M.setAttribute(P,new $t(D,3));M.setAttribute("fiberAlpha",new $t(A,1));let w=new de(M,$h);return w.receiveShadow=!0,w.userData.fuzz=!0,w.raycast=()=>{},i.add(w),w}function Ld(i,t,e=!1){let n=M1[t];if(!n)return null;let s=[];i.traverse(a=>{a.isMesh&&a.material.userData.coat&&s.push(a)});for(let a of s){let c=a.material=a.material.clone();c.onBeforeCompile=l=>S1(l,n),c.customProgramCacheKey=()=>"velvet-8"}if(e)return null;let r=!1,o=[];return function(){if(!r){r=!0;for(let c of s){let l=w1(c,n,t);l&&o.push(l)}}return o}}function li(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ee,l=0;for(let u=0;u<i.length;++u){let d=i[u],m=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(e){let u=0,d=[];for(let m=0;m<i.length;++m){let p=i[m].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=i[m].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Ud(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let m=0;m<d;++m){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][m]);let g=Ud(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Ud(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new qe(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/e;for(let m=0,p=u.count;m<p;m++)for(let g=0;g<e;g++){let x=u.getComponent(m,g);a.setComponent(m+d,g,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var hi=2*Math.PI,{sin:Dt,cos:ue,abs:Ys,pow:Qi}=Math,hn=[-1,1],Jh=(...i)=>new k(...i),gl=i=>new Vt(i),Zs=2957602,Yn=16775400,Kh=15570823,jh=16035385;var qs=new Ke({vertexColors:!0,roughness:.86}),rn=new Ke({vertexColors:!0,roughness:.28,metalness:.11});qs.customProgramCacheKey=()=>"rig-plush";qs.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vFibre;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFibre=position;`),i.fragmentShader=`varying vec3 vFibre;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 f=vFibre*vec3(2.1,.86,2.15);
 float resolution=1.-smoothstep(.4,2.,length(fwidth(f)));
 vec3 p=fract(floor(f)*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yxz+33.33);
 diffuseColor.rgb*=1.+.12*resolution*(fract((p.x+p.y)*p.z)-.5);`)};var ui=qs.clone();ui.userData.coat=!0;function Si(i){let t=new Je,e=new Map,n=new Map;t.name=i;function s(g=0,x=0,h=0,f){let y=new Je,v=Jh(g,x,h);return n.set(y,v),y.position.copy(v),f&&y.position.sub(n.get(f)),(f||t).add(y),y}let r=s();function o(g,x,h,f=qs){let y=x.attributes.position;x.computeBoundingBox();let v=x.boundingBox.min.y,_=Math.max(1,x.boundingBox.max.y-v),b=new qe(new Float32Array(y.count*3),3);for(let A=0;A<y.count;A++){let S=y.getY(A),M=(S-v)/_,w=gl(typeof h=="function"?h(y.getX(A),S,y.getZ(A)):h),P=.66+.34*M;b.setXYZ(A,w.r*P,w.g*(P-.046*(1-M)),w.b*(P-.089*(1-M)))}x.setAttribute("color",b),f.map||x.deleteAttribute("uv");let T=n.get(g);x.translate(-T.x,-T.y,-T.z),e.has(g)||e.set(g,new Map);let E=e.get(g);E.has(f)||E.set(f,[]),E.get(f).push(x)}function a(g,x,h,f,y,v,_=v,b=v,T=0,E=0,A=0,S=null,M=0,w=qs){if(M=M||(v>=16?20:v>=6?14:v>=2?10:6),M>=44&&typeof x=="function"){let D=M>=70?256:192,N=D/2,F=new Uint8Array(D*N*4);for(let B=0;B<N;B++){let O=Math.PI*(1-(B+.5)/N),W=Dt(O),j=ue(O);for(let H=0;H<D;H++){let q=hi*(H+.5)/D,[ot,mt,bt]=S(-ue(q)*W,j,Dt(q)*W),z=x(h+v*ot,f+_*mt,y+b*bt),Y=(B*D+H)*4;F[Y]=z>>16,F[Y+1]=z>>8&255,F[Y+2]=z&255,F[Y+3]=255}}let L=new Wn(F,D,N);L.generateMipmaps=!0,L.minFilter=Xn,L.magFilter=Mn,L.colorSpace=He,L.wrapS=mn,L.anisotropy=4,L.needsUpdate=!0,w=w.clone(),w.map=L,x=16777215,M=28}else M>32&&(M=Math.min(28,Math.round(M*.65)));let P=new tn(1,M,M/2+1);if(S){let D=P.attributes.position;for(let N=0;N<D.count;N++)D.setXYZ(N,...S(D.getX(N),D.getY(N),D.getZ(N)));P.computeVertexNormals()}P.scale(v,_,b).rotateZ(T).rotateX(E).rotateY(A).translate(h,f,y),o(g,P,x,w)}function c(g,x,h,f,y,v,_,b,T,E,A,S,M){a(g,x,h,f,y,v,_,b,T,E,A,S,M,ui)}function l(g,x,h,f,y=8,v=qs){let _=new sn(f.map(A=>Jh(...A))),b=Math.max(7,f.length*3),T=new Bn(_,b,1,y,!1),E=T.attributes.position;for(let A=0;A<=b;A++){let S=A/b,M=_.getPointAt(S),w=typeof h=="function"?h(S):h;for(let P=0;P<=y;P++){let D=A*(y+1)+P,N=Jh().fromBufferAttribute(E,D).sub(M).multiplyScalar(w).add(M);E.setXYZ(D,N.x,N.y,N.z)}}T.computeVertexNormals(),o(g,T,x,v)}function u(g,x,h,f=1,y=48,v=qs){let _=new Ns(h.map(T=>new Mt(...T))),b=new Go(_.getPoints(h.length*3),y);o(g,b.scale(1,1,f),x,v)}function d(g,x,h,f,y,v=1){let _=new Ui(f,y,6,42);o(g,_.rotateX(Math.PI/2).scale(1,1,v).translate(0,h,0),x)}function m(g,x,h,f,y,v=9457968){let _=s(0,h,f,g);for(let b of hn){let T=x*b;a(_,(E,A)=>A<h-y*.42?v:2168859,T,h,f,y,y*1.21,y*.66,-b*.05,0,b*.22,null,18,rn),a(_,Yn,T-y*.24,h+y*.47,f+y*.57,y*.29),a(_,16238982,T+y*.32,h-y*.44,f+y*.59,y*.113)}return(b,T)=>{_.scale.y=1-.93*Qi(Math.max(0,ue(b*1.77+T)),148)}}function p(g){for(let[y,v]of e)for(let[_,b]of v)y.add(new de(li(b),_));let x=new Gn().setFromObject(t,!0),h=1/(x.max.y-x.min.y),f=new Je;return f.scale.setScalar(h),f.position.y=-x.min.y*h,f.add(...t.children.slice()),t.add(f),{name:i,root:t,tick:g}}return{body:r,joint:s,sculpt:a,coatShape:c,sweep:l,lathe:u,hoop:d,eyes:m,done:p}}var ra=(i,t,e)=>[i*(1-t*.23),t,e*(1-t*.22)];function Nd({sculpt:i,joint:t},e,n,s,r,o,a){let c=t(0,s,r,e);for(let l of hn){let d=function(m,p,g,x,h,f,y,v){i(c,m,n*l+p*ue(u)+x*Dt(u),s+g,r-p*Dt(u)+x*ue(u),h,f,y,l*.12,0,u,null,20,v)},u=a*l;a>.7&&d(13349530,0,0,-.65,o*1.55,o*1.28,o*.58),d(2103833,0,0,0,o*1.28,o*1.1,o*.6),d(7817510,0,0,o*.24,o,o*.94,o*.58,rn),d(1052434,0,.08*o,.54*o,.84*o,.8*o,o*.37,rn),d(16775659,-o*.28,o*.39,o*.85,o*.17,o*.13,o*.09)}return(l,u)=>c.scale.y=1-.94*Qi(Math.max(0,ue(l*1.64+u)),154)}function Fd(){let i=Si("\u90A6\u90A6"),{body:t,joint:e,sculpt:n,coatShape:s,sweep:r,done:o}=i,a=e(0,22,0,t);a.rotation.set(-.32,0,-.09);let c=e(0,61,8,a),l=e(-22,51,5,a),u=[],d=2433830,m=3288880,p=15853782;s(a,(h,f,y)=>{let v=42+.12*y-.005*h*h+.7*Dt(.8*h)*ue(f);return f>v?d:f<13?12692106:p},0,35,-4,34,36,29,0,.12,0,(h,f,y)=>[h*(1-.18*f),Math.max(-.94,f),y*(1-.16*f)-.11*f],54);for(let h of hn){let f=h>0;s(a,d,h*(f?24:22),f?17:19,f?16:8,16,16,f?24:20,-h*.18,f?-.28:-.52,h*.18,ra);let y=h*(f?29:24),v=f?12:14,_=f?41:29,b=e(y,v,_,a);s(b,m,y,v,_,10.3,14.5,10.6,0,0,0,(E,A,S)=>[E*(1+.12*A),A,S*(1-.2*A)]),n(b,5325632,y,v-1,_+9.2,6.6,5.7,2,0,0,0,(E,A,S)=>[E*(1+.25*A),A-.2*E*E,S]);for(let E=-2;E<=2;E++){let A=y+E*3.35,S=v+8-E*E*.66;n(b,d,A,S,_+5.4,2.6,4.7,3,-E*.09),n(b,6707285,A,S,_+8,1.52,2,.79),r(b,10060653,M=>.8*(1-M)+.04,[[A,S+2,_+6],[A,S+3.1,_+8],[A,S+2.85,_+9]])}b.rotation.set(f?.04:-.34,h*.24,-h*(f?.24:.44));let T=e(h*17,85,11,c);u.push(T),s(T,d,h*20,89,11,8.1,9.2,6,-.44*h),n(T,1644571,h*20,89,14.3,5.3,6.2,2.9,-.43*h)}s(c,(h,f,y)=>{let v=f-71,b=((Ys(h)-13+.41*v)/(6.4-.088*v))**2+(v/9.7)**2+.048*Dt(1.7*h)*ue(f*1.5);return y>17&&b<1?b<.83?d:4208693:f<65?15391940:Yn},0,73,14,28.2,22.5,22,0,0,0,(h,f,y)=>{let v=Math.exp(-h*h*9-(f+.38)**2*6);return[h*(1-.14*f-.04*ue(f*5)),f,y+Math.max(0,y)*.39*v]},76);let x=Nd(i,c,10.2,73.2,34.7,1.95,.47);n(c,2170396,0,66.5,42.4,5.18,2.84,2.54,0,0,0,(h,f,y)=>[h*(1+.32*f),f+.13*h*h,y],24);for(let h of hn)n(c,920846,h*2.6,66.25,44.44,1.39,.87,.57,h*.41,0,h*.35),r(c,3746338,.33,[[0,64.5,42],[0,61.5,39.2],[h*2,61.3,38.65],[h*5.5,60.3,35.5]]);r(l,d,h=>10.8-3.4*h,[[-21,51,3],[-31,41,14],[-29,39,28],[-18,45,36]],16,ui),r(a,d,h=>11-2.5*h,[[21,50,1],[33,34,-4],[36,18,-10],[32,10,-12]],16,ui);for(let[h,f,y,v]of[[l,-16,46,37],[a,32,9,-12]]){s(h,d,f,y,v,9.4,8.5,8.6,.28);for(let _=-2;_<=2;_++){let b=f+2.8*_,T=y-3.6+.9*_,E=v+4.9-.55*_*_;n(h,m,b,T,E,2.6,3.9,3.1,.2),r(h,9468515,A=>.65*(1-A)+.06,[[b,T-1,E+1],[b+.7,T-2.5,E+2.6],[b+1,T-3.7,E+2.5]])}}r(l,7373630,1.93,[[-34,21,40],[-16,44,39],[1,65,39]],12);for(let h=0;h<4;h++)n(l,h===3?15390865:11777646,-33.5+11.5*h,22+14*h,40-h*.33,2.2,.72,2.2,-.68);r(l,7636539,h=>.8-.71*h,[[-26,31,40],[-37,34,42],[-48,45,41]]);for(let[h,f,y]of[[-42,44,.26],[-48,38,1.46],[-43,33,1.95],[-50,48,.71]])n(l,6982978,h,f,42,2.4,10,.81,y,.13,0,(v,_,b)=>[v*(1-_*_),_,b-_*_*2]);return o((h,f=0)=>{let y=Qi(.5+.5*Dt(1.41*h),2),v=y*ue(h*9.3);x(h,2.2),c.rotation.set(.26+.045*y+.021*v-.14*f,-.12+.047*Dt(.92*h)+.17*f,.11+.044*Dt(1.2*h)-f*.12),l.rotation.z=-.12*(1-y)+.02*v-.17*f,l.rotation.x=.058*(1-y)+.013*v,u[0].rotation.z=.14*Qi(Math.max(0,Dt(h*3)),14),u[1].rotation.x=-f*.28})}function Bd(){let i=Si("\u5C0F\u552F"),{body:t,joint:e,sculpt:n,coatShape:s,sweep:r,done:o}=i,a=e(0,62,8,t),c=[],l=e(0,63,34,a),u=[e(-8.5,48,11,t),e(8.5,48,11,t)],d=16313818,m=12820096;s(t,(g,x,h)=>h>8&&x<56?Yn:x>50&&h<-6?15061690:d,0,37,-2,19.5,29,19,0,.15,0,(g,x,h)=>[g*(1-.26*x),x,h*(1-.2*x)],44),s(t,Yn,0,15,-22,8.5,8.5,8.5,-.18,-.3);for(let g of hn){s(t,d,g*12.5,18,-4,11.5,15.5,15,-g*.14,.25),s(t,Yn,g*11.5,5,8,6.2,5,16.5,-g*.08,0,g*.16);let x=u[g<0?0:1],h=g*8.5;s(x,d,h,45,14,4.8,9.5,5.2,-g*.24,.68,0),s(x,Yn,g*6.8,40,21.5,4.2,3.8,5.6,0,.35,-g*.22);for(let y=-1;y<=1;y++)n(x,d,g*6.8+1.8*y,39.5,25.2-y*y*.5,1.6,2.1,2.5);let f=e(6.5*g,79,10,a);c.push(f),s(f,(y,v,_)=>{let b=y-6.5*g,T=(v-97)/20;return _>10&&b*b/22+T*T*1.3<1?b*b/20+T*T*1.3>.8?15580075:13800066:v>111?m:d},6.5*g,97,10,7,21,3.8,0,0,0,(y,v,_)=>[y*(1+.16*v),v,_-.64*Math.max(0,_)**4+.2*y*v*g],52)}s(a,(g,x,h)=>h>15&&(Ys(g)-11)**2/19+(x-73)**2/15<1?Yn:x<64?Yn:d,0,69,14,15.6,15.2,18.2,0,0,0,(g,x,h)=>[g*(1-.34*h-.11*x+.06*Math.exp(-10*(x+.34)**2)),x*(1-.16*h)-.22*h,h+.11*Math.max(0,h)*Math.exp(-g*g*7-(x+.12)**2*6)],52);let p=Nd(i,a,10.5,71.5,22.2,2.52,.85);for(let g of hn){n(l,Yn,3*g,61.6,31,4.1,3.15,3.55),r(l,7357756,.21,[[0,64,34.8],[0,61.3,33.5],[g*1.8,60,33.2]]);for(let x=-2;x<=2;x++)r(l,11770243,h=>.15-.13*h,[[5*g,62+x*.57,32.5],[14*g,62+x*1.5,33.5-.54*x*x],[(23-x*x)*g,61+x*3,29.5+x]],4)}return n(l,12151130,0,64,34,2.38,1.45,1.48,0,0,0,(g,x,h)=>[g*(1+.5*x),x,h]),o((g,x=0)=>{let h=Dt(17*g)*(.58+.42*ue(2*g)),f=Dt(g*2.4)*.025+x*.08;p(g,1.5),t.rotation.x=f,a.rotation.set(.06+.03*ue(3*g)+.016*h-.15*x,.18+.13*Dt(g*1.38)+.26*x,.13+.05*Dt(g*2)+.1*x),l.position.y=1+.54*h,u[0].rotation.x=-.12+.14*Dt(g*4.2)-x*.35*Dt(g*10),u[1].rotation.x=-.12-.14*Dt(g*4.2)-x*.35*ue(g*10),c[0].rotation.set(-.08+.08*ue(1.7*g)+.24*x,-.22,.16+.14*Qi(Math.max(0,Dt(g*2)),7)),c[1].rotation.set(.26+.11*Dt(g*1.33)-.26*x,.34,-.56-.18*Qi(Math.max(0,Dt(g*3.2)),12))})}function Qh(i){let{body:t,joint:e,sculpt:n,coatShape:s,sweep:r,done:o}=Si(i?"\u4E54\u4E54":"\u4E86\u4E86"),a=i?14060096:16447473,c=i?16772044:16776697,l=3154718,u=(M,w,P)=>[M,w,P];function d(M,w,P){if(!i)return c;let D=Ys(M),N=w+.32*P+.092*D+1.5*Dt(P*.19+M*.18)+.58*Dt(.33*M-w*.34);if(w<24&&P>10&&D<12+.14*w)return c;let F=Math.sin(N*.76+.32*Dt(.63*P));return F>.64+.22*Dt(P*.14+N*.13)||F<-.92-.115*ue(.19*w+P*.32)?l:P>12+.22*D?15578474:a}let m=[],p=null,g;if(i){s(t,d,0,22,-16,22,19,32,0,.12,0,(w,P,D)=>[w*(1-.12*P),P,D*(1-.06*P)],52),s(t,d,0,28,12,21,21,23,0,-.08,0,(w,P,D)=>[w*(1-.1*P),P,D*(1-.06*P)],48),s(t,d,0,43,21,14,14,14,0,.28,0,u,32),s(t,c,0,20,21,12,13,13,0,.16,0,(w,P,D)=>[w*(1-.08*P),P,D],32),g=e(0,11,-42,t);let M=[[0,11,-42],[-18,7,-46],[-36,6,-32],[-43,8,-9],[-45,14,9],[-41,22,14]];r(g,(w,P,D)=>w<-40||Dt((D-w)*.73)>.2?l:a,w=>4.4-1.5*w**5,M,14,ui),n(g,l,...M.at(-1),2.9);for(let w of hn)s(t,d,w*19,16,-20,13.5,15,21,-w*.18,.12,0,u,42),s(t,d,w*22,9,-4,7.5,8.5,14,w*.12,-.18,0,u,32),n(t,16175767,w*22,4.5,6,6.8,4.2,9.5,0,0,w*.18);s(t,d,13.5,26,15,10.5,14,13,-.12,.16,0,u,32),r(t,d,w=>8.8-2.4*w,[[14,25,16],[14.5,13,29],[13,6.4,45.5]],16,ui),n(t,16175767,12.5,5,46.8,7.6,4.9,10.2,0,.05,.08);for(let w=0;w<4;w++)n(t,16374700,12.5+(w-1.5)*3.4,3.5,53-.6*(w-1.5)**2,2.7,3.4,4.4,0,0,.07*(w-1.5));s(t,d,-13.5,26,14,10.5,14,13,.12,.16,0,u,32),r(t,d,w=>8.8-2.4*w,[[-14,25,15],[-13.5,13,25],[-4.2,6.4,38.2]],16,ui),n(t,16175767,-2.2,5,39.2,7.4,4.9,9.8,0,.05,-.52);for(let w=0;w<4;w++)n(t,16374700,-2.2+(w-1.5)*3.1*ue(.52),3.5,43.2+(w-1.5)*3.1*Dt(.52),2.6,3.3,4.2,0,0,-.52+.07*(w-1.5))}else{s(t,a,0,35,-7,16,32,17,0,.44,0,(F,L,B)=>[F*(1-.14*L),L,B*(1-.07*L)],52),s(t,a,0,50,5.5,14,20,14.5,0,.24,0,(F,L,B)=>[F*(1-.11*L),L,B*(1-.08*L)],48),s(t,a,0,59,9.5,9.8,9.5,9.5,0,.12,0,u,32),s(t,c,0,44,10.2,9.6,14.5,7.2,0,.14,0,(F,L,B)=>[F*(1-.08*L),L,B*(1-.1*L)],36),g=e(0,8,-20,t);let M=[[0,8,-20],[14,12,-24],[22,23,-21],[21,37,-15],[15,49,-11],[18,58,-8]];r(g,a,F=>3.5-1.15*F**2,M,14,ui),n(g,c,...M.at(-1),2.35);for(let F of hn){let O=F*9.4;s(t,a,O,18,-10,9.4*.94,16,17,-.13*F,.28,0,u,46),s(t,a,F*12,13,-1,4.5*1.2,10.5,11.5,.09*F,-.58,0,u,46),n(t,c,F*11.5,4,5.5,4.5,4.1,8),s(t,a,F*10.2,43,7.5,6.2,10.8,7.2,-F*.14,.18,0,u,32)}let w=4.5,P=5.8,D=21.2;s(t,a,P,28.5,0,w,24.5,1,0,0,0,(F,L,B)=>{let O=(1.22+.42*L+.12*Dt(5*L))/Math.sqrt(1-.84*L*L),W=7+(D-7)*(.5-.5*L)**1.45,j=3.6*(.5+.5*L);return[F*O+j/w,L,W+w*1.06*B*O]},48),n(t,c,P,4.8,D,w*1.1,4.8,1.46*w,0,.1,.08);for(let F=0;F<4;F++)n(t,c,P+(F-1.5)*w*.48,3.4,D+w*(.86-.105*(F-1.5)**2),.39*w,3.4,.66*w,0,0,.07*(F-1.5));p=e(-9.5,43,8,t),r(p,a,F=>5.4-1.4*F,[[-9.5,43,8],[-13.5,38,17],[-11.5,49,22.5],[-9.8,55,21.5]],14,ui),n(p,c,-9.6,56.5,21.5,4.8,4.6,4.2,.18,-.22,.25),n(p,15115682,-9.6,56.2,24.7,2.4,2.1,1.1);for(let F=0;F<3;F++)n(p,15247782,-9.6+(F-1)*2.1,58.6-Math.abs(F-1)*.5,24.5,.95,1.05,.7);let N=[];for(let F=0;F<=28;F++){let L=2*Math.PI*F/28;N.push([10.4*Dt(L),56.4-2.4*ue(L),9.4+9.8*ue(L)])}r(t,11808805,.92,N,10),n(t,14459195,0,52.2,19.1,3.1,3.1,3.1,0,0,0,u,18,rn),n(t,7227162,0,50.5,21.1,1.3,.55,.8),n(t,5584402,0,50.2,21.5,.6,.6,.55)}let x=i?56:67,h=i?26:13,f=i?21.5:15.4,y=i?18:13.4,v=i?20:14.2,_=e(0,x-9,h-5,t);function b(M,w,P){let D=Ys(M)/f,N=(w-x)/y,F=(P-h)/v,L=N+.03*Dt(14*D+N*5)+.016*ue(27*D+N*9)+(M<0?.027:-.01);return F<.24?d(M,w,P):N<-.47+.35*D||D>.68&&N<.14?D>.58&&N>-.47&&Dt(23*(L-.47*D))>.58+.28*ue(D*14)?l:c:D>.51&&Ys(L-.42*D+.28)<.047?l:((D-.422)/.26)**2+((N-.21-.36*(D-.422)+.027*Dt(20*D))/.111)**2<1?c:D<.58&&N>.23+.31*D&&(D<.029+.018*ue(N*23)&&N>.42||Dt(30*(L+.35*D-.91*D*D))>.43+.58*D)||D>.56&&Dt(25*(L-.72*D))>.5+.3*Dt(11*D)?l:N<.01&&D>.27&&D<.62?c:N>.1?a:15114066}s(_,i?b:a,0,x,h,f,y,v,0,0,0,(M,w,P)=>[M*(1-.08*w-.12*w*w+(i?0:.08*Math.exp(-8*(w+.24)**2))),w,P*(1-.07*w-.08*M*M)],72);let T=e(0,x+.04*y,h,_);for(let M of hn){let w=e(M*.69*f,x+.56*y,h,_);m.push(w);let P=x+(i?.66:.76)*y,D=M*f*(i?.783:.715),N=(H,q,ot)=>[H*(1-(i?.16:.72)*q),q,ot*(1-.38*q)];n(w,i?l:a,D,P,h,f*.347,y*(i?.41:.74),v*.24,-M*.29,0,M*.33,N,28),n(w,i?9000516:15118760,D+M*1.1,P,h+v*.095,f*.26,y*(i?.29:.62),v*.18,-M*.29,0,M*.33,N,26),i&&n(w,c,D,P+1,h-4.2,3.3,3,1.2);for(let H=0;H<5;H++){let q=D+M*(H-2)*.88;r(w,c,ot=>.36*(1-ot),[[q,P-3,h+4],[q+M*.4,P-1,h+4.5],[q+M*1.5,P+.1+H%3,h+4]])}if(i){s(_,b,M*14.3,x-5.5,h+5,6.4,10.2,7,-M*.16,-.14,0,(H,q,ot)=>[H*(1+.39*q),q,ot],50);for(let H=0;H<5;H++)r(_,c,q=>2.18*(1-q),[[M*(19-H*.83),x-4-H,h+9],[M*(21-H*.8),x-7-H*1.34,h+9],[M*(22.5-H*.92),x-8-H*1.85,h+8]],9,ui)}let F=M*(i?.398:.382)*f,L=x+(i?.048:.035)*y,B=h+v*(i?.89:.86),O=i?2.56:2.38,W=(H,q,ot)=>[H,q*(1-(i?.46:.34)*H*H),ot],j=i?Zs:3943464;n(T,j,F,L,B,O*(i?1.16:1.12),O*(i?.86:.88),O*.56,(i?.14:.08)*M,0,M*(i?.36:.31),W,26),n(T,i?13997620:6135179,F+.12*M,L-.06,B+.36,O*(i?.98:.96),O*(i?.75:.8),O*.56,(i?.14:.08)*M,0,M*(i?.36:.31),W,28,rn),n(T,1446163,F+M*(i?.42:.2),L-.04,B+(i?1.08:.98),i?1.24:1.12,i?1.66:1.58,i?.68:.62,0,0,M*(i?.36:.27),u,18,rn),n(T,16777215,F+M*(i?.36:.14)-.5,L+.54,B+(i?1.64:1.5),.44),n(T,16774104,F+M*(i?.28:.12)+.45,L-.5,B+(i?1.56:1.44),.2),r(T,j,H=>(i?.18:.13)+(i?.16:.13)*Dt(Math.PI*H),[[F-M*O*1.12,L-.5,B+.7],[F-M*O*.42,L+1.52,B+1.05],[F+M*O*.35,L+1.75,B+.62],[F+M*O*1.16,L+.65,B-.7]])}let E=h+v*1.24,A=x-y*.31;n(_,i?14982229:a,0,x-.15*y,h+v*.947,f*.221,y*.39,v*.258,0,-.4,0,(M,w,P)=>[M*(1-.24*w),w,P],28),n(_,c,0,A-y*.36,E-v*.21,f*.31,y*.2,v*.24);for(let M of hn){let w=f*.21*M,P=A-y*.16,D=E-v*.156;n(_,c,w,P,D,f*.294,y*.224,v*.24,.17*M,0,0,u,26);for(let N=0;N<8;N++){let F=w+M*(N%4)*f*.049,L=P+(N<4?.75:-.71),B=D+v*(.232-.009*(N%4)**2);n(_,i?5648927:12163209,F,L,B,.29),N%2===1&&r(_,Yn,O=>.114-.091*O,[[F,L,B],[F+M*6,L+.7,B+1],[F+M*14,L+1-.28*N,B+1],[F+M*f*1.13,L+2-N,B-3]],5)}}let S=(M,w,P)=>[M*(.93+.5*w),w,P];return n(_,Zs,0,A,E,f*.181,y*.12,v*.114,0,0,0,S,24),n(_,i?10903122:15047320,0,A+.52,E+.51,f*.16,y*.102,v*.108,0,0,0,S,24),r(_,Zs,.24,[[0,A-.8,E+.6],[0,A-2,E+.2],[0,A-4,E-.3]]),o((M,w=0)=>{_.rotation.y=(i?-.24:.26)+.12*Dt(M*.58)+w*(i?.22:-.2),_.rotation.x=(i?.04:-.08)+.034*Dt(1.5*M)-w*.16,_.rotation.z=.027*Dt(.93*M)+(i?-.05:.14),T.scale.y=1-.97*Math.pow(Math.max(0,ue(M*1.32+(i?1:2.7))),305),m.forEach((P,D)=>P.rotation.z=.32*(D?1:-1)*Math.pow(Math.max(0,ue(M*(D?1.5:1.13)+D*3)),45)),p&&(p.rotation.z=.12*Dt(M*2.4)+w*.28*Dt(M*8),p.rotation.x=-.08*Dt(M*1.8)-w*.18),g.rotation.y=(i?.11:.09)*Dt(M*1.1),g.rotation.z=i?0:.08*ue(M*1.3),t.scale.y=1+.005*Dt(1.98*M)})}function T1(){let{body:i,joint:t,sculpt:e,sweep:n,lathe:s,hoop:r,eyes:o,done:a}=Si("\u82B1\u751F\u7C73"),c=t(0,70,0),l=t(-14,32,19),u=t(-18,44,0),d=15314005,m=4491688,p=16764518,g=[[0,9],[9,10],[17,13],[21,19],[23,27],[22,34],[19,40],[17,45],[18,50],[20,56],[20,65],[17,71],[9,75],[0,76]];s(i,(h,f,y)=>y>7&&f>50?16238199:d,g,.89);for(let h=0;h<15;h++){let f=h*hi/15,y=g.slice(1,ue(f)>.35?9:-1).map(([v,_],b)=>[v*Dt(f+.035*Dt(b*4)),_,v*.89*ue(f+.035*Dt(b*4))]);n(i,16437900,.56,y,5)}for(let[h,f]of g.slice(2,9))r(i,16238714,f,h,.49,.89);for(let h of hn){let f=h<0?6.5:-4.5,y=h<0?7.2:6,v=h<0?-.22:.1;e(i,8405792,h*10,y,f,8.2,6,11,0,v,h*.16),e(i,14595437,h*10,y-2,f,8.4,2.6,11.3,0,v,h*.16),e(i,Kh,h*12,55,14,3.2,1.7,1.1,0,0,h*.56),e(h<0?u:i,d,h*23,h<0?52:39,h<0?4:1,5.7,11.2,6.3,h<0?1.08:.48,h<0?-.28:0,0,ra)}let x=o(i,8,60,16.5,2.35);n(i,Zs,.66,[[-5,55,17.1],[0,53,17.1],[5,55,17.1]]),s(c,15115060,[[0,70],[21,69],[30,68],[32,69],[29,71],[21,74],[19,76],[18,83],[15,88],[10,91],[0,92]]);for(let[h,f]of[[69,32],[71,29],[72,26.3],[73,23.6],[74,21],[80,18.57],[82,18.2],[84,17.67],[86,16.6],[88,15],[90,12],[91,9],[92,5]])r(c,p,h,f,.55);s(c,11811366,[[19.5,75.5],[19.8,76],[19.1,79],[18.3,79.4]]);for(let h=0;h<5;h++)e(c,Yn,13+3*ue(h*hi/5),78+3*Dt(h*hi/5),15.7,2.3);e(c,jh,13,78,17.6,2.5),n(i,m,1.4,[[17,50,1],[14,47,12],[0,38,19],[-15,28,20]]),e(l,m,-17,29,17,11,10,6,-.24);for(let h=0;h<5;h++)e(l,jh,-17+4*ue(h*hi/5),29+4*Dt(h*hi/5),22.4,2.4,2.4,1.8);return e(l,14313249,-17,29,23.6,2.4),a((h,f=0)=>{x(h,1.4),i.rotation.set(.05,-.18+.04*Dt(h*1.4),.08+.03*Dt(h*2.2)),c.rotation.z=-.14+.055*Dt(2*h)-f*.17,c.rotation.x=-.09*f+.032*ue(1.4*h),u.rotation.z=.22+.18*ue(3*h)+f*(.42+.24*ue(10*h)),l.rotation.z=.14+.24*Dt(h*2.7)+f*.32})}function A1(){let{body:i,joint:t,sculpt:e,sweep:n,lathe:s,hoop:r,eyes:o,done:a}=Si("\u51EF\u6587"),c=t(0,70,0),l=[],u=16446425,d=9684157;n(i,d,5.2,[[24,65,0],[44,62,0],[48,50,0],[44,29,0],[24,22,0]],14),n(i,15007735,1.13,[[27,67,4],[46,62,4],[49,48,4],[44,29,4],[28,25,4]]),s(i,d,[[0,0],[25,0],[29,2],[29,7],[26,11],[0,11]],1,40,rn),s(i,(p,g)=>gl(12275466).lerp(gl(16760625),.5+.49*ue((g-41)*.068)),[[0,7],[24,7],[27,13],[27,65],[27.5,73],[0,74]],1,40,rn),r(i,15138809,5,29,.84),r(i,u,72,28,2);for(let p=0;p<16;p++){let g=p*hi/16;e(i,16764260,25.7*Dt(g),20,25.7*ue(g),2.2,11,2.2,0,0,0,null,12,rn)}for(let p of hn)n(i,16772032,g=>1.2*Dt(g*3)+.05,[[p*22,14,16],[p*22,42,16.5],[p*22,69,17]]),e(i,Kh,p*15,39,22.8,3.7,2,1.6);let m=o(i,10.7,45,25.5,2.93);n(i,Zs,.78,[[-5,40,26.8],[0,37.5,27.2],[5,40,26.8]]),e(c,u,0,74,0,32,11,30,0,0,0,(p,g,x)=>{let h=1+.083*Dt(11*p+x)*ue(9*x)*Dt(5*g+4*x);return[h*p,h*g,h*x]},42);for(let[p,g,x,h]of[[-16,79,7,13],[1,85,2,14],[17,81,-6,12],[14,78,13,12],[-3,78,18,11],[-15,70,21,8],[22,72,15,10]])e(c,u,p,g,x,h);e(c,u,-16,62,22,5,11,5,0,0,0,ra),e(c,u,-9,64,26,3,5,3);for(let p=0;p<3;p++){let g=t(0,44,0);l.push(g);for(let x=0;x<6;x++){let h=(x+.65)*hi/6+p*.08;e(g,16771480,27.2*Dt(h),44+5*Dt(81*x+62*p),27.2*ue(h),.78+.48*ue(3*x+p))}}return a((p,g=0)=>{m(p,3.3),i.rotation.set(.04,.22,.16+.035*Dt(p*2.1)+g*.14*Dt(p*7)),c.scale.y=1+.055*Dt(3*p)+.24*g,c.rotation.z=-.08+.04*ue(p*2.44)-.11*g,l.forEach((x,h)=>{let f=(p*.47+h/3)%1;x.position.y=15+f*53,x.scale.y=Dt(f*Math.PI)})})}function Od(){return[Qh(!0),A1(),Bd()]}function zd(){return[Fd(),T1(),Qh(!1)]}var{sin:pe,cos:Sn,PI:fi,pow:$s}=Math,ei=fi*2,Xr=[-1,1],qr=(...i)=>new k(...i),wi=i=>new Vt(i),ys=new Ke({vertexColors:!0,roughness:.83}),Bi=ys.clone();Bi.userData.coat=!0;var en=new Ke({vertexColors:!0,roughness:.27,metalness:.14,side:be}),tu=en.clone();tu.customProgramCacheKey=()=>"hero-lens";tu.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 r=reflect(-normalize(vViewPosition),normal);
    float band = smoothstep(.01,.46,r.y)*(1.-smoothstep(.46,1.,r.y));
    float glint=pow(max(0.,dot(r,normalize(vec3(-.76,.56,.37)))),48.);
    float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=vec3(.029,.105,.157)*(band+fres)+vec3(.94,.87,.66)*glint*.7;
    #include <opaque_fragment>
  `)};function kd(){let i=new Je,t=new Map;function e(u,d,m,p){let g=new Je;return u.add(g),g.position.set(d,m,p),g}let n=e(i,0,0,0);function s(u,d,m,p=ys){t.has(u)||t.set(u,new Map);let g=t.get(u);g.has(p)||g.set(p,[]),d.deleteAttribute("uv");let x=d.attributes.position,h=[];d.computeBoundingBox();let f=d.boundingBox.min.y,y=d.boundingBox.max.y-f||1;for(let v=0;v<x.count;v++){let _=x.getX(v),b=x.getY(v),T=x.getZ(v),E=wi(typeof m=="function"?m(_,b,T,v):m);E.multiplyScalar(.68+.32*(b-f)/y),h.push(E.r,E.g,E.b)}d.setAttribute("color",new $t(h,3)),g.get(p).push(d)}function r(u,d,m,p,g=ys,x=0,h=0){let f=Math.max(...p),y=f>10?16:f>3?10:8;s(u,new tn(1,y,Math.max(4,y/2+1)).scale(...p).rotateZ(x).rotateY(h).translate(...m),d,g)}function o(u,d,m,p,g=ys){let x=new sn(p.map(_=>qr(..._))),h=Math.max(5,p.length*2),f=typeof m=="number"&&m<1?5:7,y=new Bn(x,h,1,f,!1),v=y.attributes.position;for(let _=0;_<=h;_++){let b=x.getPointAt(_/h),T=typeof m=="function"?m(_/h):m;for(let E=0;E<=f;E++){let A=_*(f+1)+E,S=qr().fromBufferAttribute(v,A).sub(b).multiplyScalar(T).add(b);v.setXYZ(A,S.x,S.y,S.z)}}y.computeVertexNormals(),s(u,y,d,g)}function a(u,d,m,p,g,x){let h=[],f=[];for(let v=0;v<=p;v++)for(let _=0;_<=m;_++){h.push(...g(_/m,v/p));let b=v*(m+1)+_;_<m&&v<p&&f.push(b,b+1,b+m+1,b+m+1,b+1,b+m+2)}let y=new Ee;y.setAttribute("position",new $t(h,3)),y.setIndex(f),y.computeVertexNormals(),s(u,y,d,x)}function c(u,d,m,p=ys,g=18){let x=[1,3].map(h=>new sn(m.map(f=>qr(f[h]||0,f[0],f[h+1]||0)),!1,"catmullrom",.32));a(u,d,g,Math.max(m.length-1,Math.round((m.length-1)*1.4)),(h,f)=>{let y=x[0].getPoint(f),v=x[1].getPoint(f);return[v.z+pe(ei*h)*y.x,y.y,v.x+Sn(ei*h)*y.z]},p)}function l(u,d){for(let[g,x]of t)for(let[h,f]of x){let y=new de(li(f),h);g.add(y)}let m=new Gn().setFromObject(i,!0),p=m.max.y-m.min.y;return n.scale.setScalar(1/p),n.position.y=-m.min.y/p,i.name=u,{root:i,name:u,tick:d}}return{hinge:e,stage:n,form:c,curve:o,oval:r,patch:a,finish:l}}function E1(){let{stage:i,hinge:t,form:e,curve:n,oval:s,patch:r,finish:o}=kd(),a=4531995,c=15779215,l=12482881,u=12751176,d=new Ke({vertexColors:!0,roughness:.46}),m=t(i,0,0,0),p=t(i,0,87,50),g=t(p,0,-13,1),x=[],h=[],f=t(i,0,81,-64),y=L=>Math.max(0,Math.min(1,L)),v=(L,B,O)=>wi(L).lerp(wi(B),y(O)),_=(L,B)=>Math.exp(-L*L/(B*B)),b=[[-68,.1,72,.2],[-66,9,69,10],[-61,16,67,17],[-53,20,66,21],[-44,21,66,22],[-34,20,64,22],[-23,21,62,23],[-10,22,62,23.5],[3,21,63,24],[14,19,65,26],[22,18,67,26],[29,16,69,22],[36,13,73,18],[44,11,80,13],[50,9,82,10],[55,.1,83,.1]],T=L=>new sn(b.map(B=>qr(B[0],B[L],B[L+1])),!1,"catmullrom",.4),E=T(1),A=T(2),S=(L,B,O)=>{let W=v(9982766,14193486,.9-.76*_(O-33,17)-.26*_(O+45,15));return W.lerp(wi(7684390),.58*_(L,5)*y((B-73)/10)),W.lerp(wi(15975562),y((51-B)/13)*.8)};r(m,S,28,28,(L,B)=>{let O=E.getPoint(B),W=A.getPoint(B),j=Sn(ei*L),H=pe(ei*L),q=W.y-W.z*j,ot=.62*pe(.96*(O.x-.29*q))*_(O.x-36,9)*_(q-72,14);return[H*(O.y+ot+.8*j),q,O.x]},Bi),e(m,(L,B,O)=>v(9916971,14721121,.5+.36*pe(B*.78-O*.49)),[[42,.1,.1,31],[44,2.4,5,31],[48,3.3,8.1,32],[52,5,9,34],[56,4.6,10,37],[60,5.4,10,39],[66,6,10,42],[73,6,8,45],[80,2,2,45]],Bi);for(let L of Xr)for(let B of[!0,!1]){let O=B?-48+L*4:18-L*3,W=B?68:70,j=t(i,L*(B?12:10),W,O),H=B?L<0?-.17:.19:L>0?-.23:.16;j.rotation.x=H;let q=t(j,0,-W,0);e(q,(mt,bt,z)=>v(15251321,S(mt+L*11,bt,z+O),y((bt-12)/34)*.78+.22),B?[[5.4,2.9,3,0],[8,3.7,4,-1],[12,3.2,3.5,-2],[21,3,3.5,-3],[26,4.1,5,-4],[30,4.5,5.1,-4],[37,5.2,7,0],[44,6.4,10,3],[50,7.6,13,2],[59,9.1,15,0],[67,8.2,15,-1],[76,6.4,11,-1],[83,.1,.1,-1]]:[[5.8,3.2,3,0],[9,3.8,4,-1],[14,3.1,3.6,-.5],[21,3.3,3.8,0],[25,4.2,4.4,.5],[29,4.1,4.1,.2],[35,4.6,5.4,-.7],[42,6,8,-2],[47,6.9,10,-3],[56,9.3,13,-1],[64,9.6,13,0],[72,8.4,11,-1],[83,5.7,7,-2],[89,.1,.1,-3]],Bi,22);for(let mt of Xr){let bt=t(q,mt*1.99,0,0);bt.rotation.y=mt*.055,e(bt,(z,Y,st)=>v(3681833,8873293,Y/7),[[0,.1,.1,1],[.12,2.05,5.45,1.42],[1.1,2.14,5.62,1.4],[3.9,1.99,4.4,.63],[5.4,1.62,3.21,0],[6,.1,.1,0]],ys,16)}}n(f,(L,B,O)=>v(a,l,(B+58)/50),L=>2.2-1.35*L,[[0,0,0],[0,-7,-5],[-1,-23,-7],[-1,-40,-6],[0,-54,-5]],Bi),e(f,5714720,[[-67,.1,.1,-2,3],[-63,1.6,1.8,-4,1],[-58,2.5,2.3,-5],[-53,2.3,2.2,-5],[-48,.3,.3,-5]],Bi,14);let M=(L,B,O)=>{let W=v(8733734,13994828,.5+.4*_(L,5)-.46*_(B+2,5));return W.lerp(wi(c),y((-B-16)/9)),W.lerp(wi(15381872),.56*_(Math.abs(L)-10,3.5)*_(B+4,4.7))},w=[[-28,.2,.2,16],[-26,7,6.3,15.5],[-22,8,7.5,14],[-17,7.6,9,10],[-12,9.2,11.6,6],[-8,11.9,12.8,3],[-3,11.9,12.4,1.6],[2,11.4,11,1],[6,10.9,9,0],[9,9,7,-1],[11,5,5,-1],[12,.1,.1,0]],P=new sn(w.map(([L,B,O])=>qr(B,L,O)),!1,"catmullrom",.32),D=new sn(w.map(([L,,,B])=>qr(0,L,B)),!1,"catmullrom",.32);r(p,M,36,24,(L,B)=>{let O=P.getPoint(B),W=pe(ei*L),j=Sn(ei*L),H=(1.95*_(O.y+.75,2.8)+.48*_(O.y+4,2))*_(j-.54,.28);return[(O.x+H)*W,O.y,(O.z+H)*j+D.getPoint(B).z]},Bi),e(g,15121027,[[-19,.1,.1,14],[-18,5.1,4.8,14],[-15.1,7,6.5,14],[-12,7,8,11],[-8,7.1,9,9],[0,7.7,9,4],[4,.1,.1,0]],Bi),e(p,(L,B,O)=>v(3483429,8872538,(B+29)*.095),[[-29,.1,.1,18],[-28.4,5.9,4.3,18],[-27,8.5,5.1,18.6],[-24.5,8.9,5.3,18.8],[-22,7.1,4.2,19],[-20.7,4.5,3,19],[-20,.1,.1,19]],d),n(p,4861989,.34,[[-6.6,-27.1,15],[-5.2,-28.5,20],[0,-28.7,22],[5.2,-28.5,20],[6.6,-27.1,15]]);for(let L of Xr){let B=t(p,L*5.8,-24.4,22.62);B.rotation.y=L*.55,s(B,2366234,[0,0,0],[2,1.1,.51],ys,L*.36),n(B,9596511,.27,[[-L*1.8,-.31,.1],[0,1,.12],[L*1.5,1.27,0],[L*2,.37,-.1]],d);let O=t(p,L*9.89,-2.7,8.4);O.rotation.y=L*.98,O.rotation.z=L*.17;let W=t(O,0,0,1.28);h.push(W),s(W,4728855,[0,0,0],[2.07,1.38,.78],en),s(W,1708817,[0,.15,.31],[1.73,.86,.55],en),s(W,16772562,[-.53,.46,.8],[.24,.21,.1],en),n(W,3941403,H=>.11+.28*pe(fi*H),[[-L*2.55,-.4,-.15],[-L,1.02,.55],[L*.7,1.23,.55],[L*2.28,.23,-.22]]),n(W,6567715,.19,[[-L*2.5,-.37,-.13],[0,-1.24,.1],[L*2.16,.15,-.13]]),n(O,11957819,H=>.07+.42*pe(fi*H),[[-L*3,1.2,.1],[0,2.3,.92],[L*3.1,1.82,-.12]],Bi);let j=t(p,L*9,1.5,-3.5);x.push(j),r(j,(H,q,ot)=>v(6501155,14852193,y((Math.abs(q)-1.7)*.8)+y(-ot)),24,20,(H,q)=>{let ot=pe(fi*$s(q,1.14))**.69,mt=ei*H*L;return[L*(.05+16*q),ot*4.2*Sn(mt)-q*4.8,ot*(1.8*pe(mt)+2*Sn(mt)**2)-q*3]},Bi),n(p,(H,q,ot)=>v(15059865,4798508,y((Math.abs(H)-16)/10+.045*pe(H*4))),H=>3.65*$s(1-H,.69)+.035,[[L*8,7,-1],[L*14,7.5,-2],[L*20,9,-2.7],[L*24.7,13,-2.6],[L*26,19,-1.8],[L*24.9,22.7,.4]])}let N=[];for(let L=0;L<=40;L++){let B=ei*L/40;N.push([15.05*pe(B),72-18.9*Sn(B),36+6.7*Sn(B)])}n(i,9514525,.97,N);let F=t(i,0,53,43);return n(F,u,.47,[[-2,-3,.5],[-2,-.2,.3],[0,.55,0],[2,0,.3],[2,-3,.5]],en),e(F,u,[[-9,.1,.1],[-8.7,4.2,4.2],[-8,4.4,4.4],[-6.7,3.4,3.4],[-3.5,2.7,2.7],[-2.2,.1,.1]],en),s(F,6766882,[0,-9,0],[1,1.3,1],en),o("\u82CF\u5F1F",(L,B=0)=>{let O=pe(L*1.71),W=pe(4.6*L)*(.59+.4*Sn(.69*L));m.scale.x=1+.009*O,m.scale.y=1+.0026*O,p.rotation.set(-.1+.027*O+.21*B,.32+.085*pe(.89*L)-.14*B,-.06+.034*pe(.77*L)),g.position.y=-13-.53*(1+W),g.position.x=.69*Sn(4.6*L),x.forEach((j,H)=>{j.rotation.z=Xr[H]*(-.04+.04*pe(L*1.5+H)+.37*$s(Math.max(0,Sn(L*2.4+2*H)),14))});for(let j of h)j.scale.y=1-.945*$s(Math.max(0,Sn(L*1.34+1)),132);f.rotation.set(.14,0,.18+.095*pe(L*1.3)+.42*pe(L*4.1)*$s(.5+.5*pe(L*.88),6)),F.rotation.z=.048*O+.13*B})}function C1(){let{stage:i,hinge:t,form:e,curve:n,oval:s,patch:r,finish:o}=kd(),a=1252914,c=2507359,l=14195256,u=16767618,d=16774358,m=t(i,0,11,0),p=t(m,0,42,0),g=t(m,-29,17,-7),x=new an({vertexColors:!0,side:be}),h=[],f=b=>34*Math.sqrt(Math.max(0,1-((b-44)/44)**2))*(1-(b-44)*.0054);function y(b,T,E=0){let A=f(T)+E;return[A*pe(b),T,A*.91*Sn(b)]}r(m,(b,T,E)=>{let A=Math.atan2(b,E),S=16+4*Sn(A*4);if(Math.abs(T-S)<1.2&&E<0)return l;let M=wi(a).lerp(wi(c),T/130+.1*pe(3*A));return T<S&&M.multiplyScalar(.45),M},32,20,(b,T)=>y(ei*b,88*(.5-.5*Sn(T*fi))),en);for(let b of Xr){let T=t(i,b*14.5,0,b>0?6.5:-5.5);T.rotation.y=b>0?.34:-.38,T.rotation.x=b>0?-.05:.04,e(T,(A,S)=>S<3?1448488:S<5?16764520:S<7?d:a,[[0,0,0,5],[.3,11,16,6],[2,12,17,6],[4,12.3,17.6,6],[6,12,17,6],[8,11,16,5],[11,10,14,4],[15,9,10],[21,8,9],[23,0,0]],en,20);for(let A of[9,11.6])n(T,d,.72,[[-6,A,16.5-(A-9)],[0,A,19.9-(A-9)*1.42],[6,A,16.5-(A-9)]]);let E=(A,S,M,w,P,D,N=en)=>s(m,D,[A*b,S,M],[P,w,w],N);E(32,43,0,12.8,5,a),E(34.6,43,0,11.8,4.6,l),E(36.4,43,0,9.2,3.4,a),E(37.5,43,0,6.7,2.9,5881021),E(38.2,43,0,5.8,2.75,c),E(39,43,0,2.8,2,u);for(let A=0;A<3;A++)E(37.1,43+Sn(A*ei/3)*10.6,pe(A*ei/3)*10.6,.87,.75,a);for(let A=0;A<3;A++)n(m,A===1?l:c,S=>.23+.94*pe(fi*S),[[.73,26],[.93,26.6],[1.17,28]].map(([S,M])=>y(b*S,M-A*3,.52)),en);for(let A=0;A<2;A++){let S=[];for(let M=0;M<=14;M++){let w=M/14,P=1-.8*w,D=w*fi*2.25;S.push(y(b*(.73+A*1.2+.24*Sn(D)*P),66+5*pe(D)*P,.66))}n(m,l,M=>.26+.57*(1-M),S,en),n(m,l,M=>.11+.93*pe(fi*M),[[.78,64],[.93,62],[1.21,65],[1.53,71]].map(([M,w])=>y(b*(M+A*1.2),w,.67)),en)}for(let A of[0,1])n(m,A?11368497:l,S=>.22+.73*pe(fi*S),[[.33,77],[.43,82],[.64,86],[1.43,87.3],[2.65,85],[2.96,69]].map(([S,M])=>y(b*(S+A*.18),M,.6)),en)}let v=[[.24,83],[-.18,73],[.1,73],[-.17,62]];for(let b=0;b<2;b++)n(m,b?u:l,T=>.12+pe(fi*T)*[2.35,1.51][b],v.map(([T,E])=>y(T,E,.7+b*.83)),en);let _=(b,T,E=0)=>{let A=$s(Math.abs(b),3.7),S=42+T*(13.2-4.4*A)+2.6*A+2.62*Math.exp(-b*b*28)*(1-T)/2,[M,,w]=y(b*1.24,S,2.55+E);return[M,S-42,w+2.37*(1-b*b)]};r(p,(b,T,E)=>wi(466999).lerp(wi(2380676),Be.smoothstep(T,-8,13)),24,8,(b,T)=>_(2*b-1,2*T-1),tu);for(let b of Xr){n(p,l,1.1,Array.from({length:13},(A,S)=>_(S/6-1,b)),en),n(p,l,1.1,[-1,0,1].map(A=>_(b,A)),en);let T=t(p,0,0,0);h.push(T);let E=(A,S)=>_(b*(.137+.43*A),-.185+.31*A+S*(.041+.115*pe(fi*A)),1);r(T,9437170,10,2,(A,S)=>E(A,2*S-1),x),n(T,d,.36,[E(.11,0),E(.59,0),E(.94,0)],x),n(p,10014443,.4,[[.49,.74],[.62,.78],[.82,.78]].map(([A,S])=>_(A*b,S,.33)),en)}n(m,d,b=>.29+.66*pe(fi*b),[[-.19,22],[-.03,21.2],[.11,21.9],[.24,24]].map(([b,T])=>y(b,T,.63)),en);for(let b=0;b<3;b++)n(m,[9578010,14563616,12003095][b],2.68,Array.from({length:27},(T,E)=>y(ei*E/26,13.2+b*2.24+1.94*pe(ei*E/26),2)),ys);s(g,13187361,[0,0,0],[5.4,6,6]);for(let b of[0,1]){let T=(E,A)=>[-E*(24+b*4)+3*E*E*(1-Math.abs(A)),E*(9-b*13)+A*(3.3+1.9*E)+pe(E*5)*3,-E*(14+b*5)+pe(E*5)*3+A*1.4];r(g,b?11678240:14305065,18,4,(E,A)=>T(E,A*2-1),en),n(g,u,.47,[0,.2,.4,.6,.8,1].map(E=>T(E,.72)),en)}return o("Danking",(b,T=0)=>{m.position.y=11+.47*pe(2.2*b)+T*2.5,m.rotation.set(.05,-.16+.109*pe(b*.91)+.31*T,.07+.018*pe(b*1.9)-.087*T),p.rotation.set(-.08-.135*T+.023*pe(b*1.6),.18,0),g.rotation.x=.22*pe(b*2.74)+.14*pe(b*4),g.rotation.y=.32+.16*pe(b*2.17),g.rotation.z=.15+.06*pe(b*3.1),x.color.setScalar(.94+.08*pe(b*3.3)+T*.55);for(let E of h)E.position.x=1.44*pe(b*1.3),E.scale.y=1-.85*$s(.5+.5*Sn(b*2.15+.38),95)+.31*T})}function Vd(){return[E1(),C1()]}var Yr=(...i)=>new k(...i),ts=2*Math.PI,xl=Be.clamp;function R1(){let e=new Uint8Array(65536),n=2219,s=()=>(n=n*16807%2147483647)/2147483647,r=new Float32Array(16384);for(let c=8;c<=64;c*=2){let l=Float32Array.from({length:c*c},s),u=Math.pow(8/c,1.13),d=(m,p)=>l[m%c+p%c*c];for(let m=0;m<128;m++)for(let p=0;p<128;p++){let g=p*c/128,x=m*c/128,h=g|0,f=x|0,y=Be.smoothstep(g-h,0,1),v=Be.smoothstep(x-f,0,1);r[p+128*m]+=u*((1-v)*((1-y)*d(h,f)+y*d(h+1,f))+v*((1-y)*d(h,f+1)+y*d(h+1,f+1)))}}let o=(c,l)=>r[(c&127)+(l&127)*128];for(let c=0;c<128;c++)for(let l=0;l<128;l++){let u=(l+128*c)*4;e[u]=xl(128+(o(l+1,c)-o(l-1,c))*1220,0,255),e[u+1]=xl(128+(o(l,c+1)-o(l,c-1))*1220,0,255),e[u+2]=xl(r[l+128*c]*140,0,255),e[u+3]=255}let a=new Wn(e,128,128);return a.wrapS=a.wrapT=mn,a.generateMipmaps=!0,a.minFilter=Xn,a.magFilter=Mn,a.needsUpdate=!0,a}function I1(i,t,e){let n={ripple:{value:R1()},time:{value:0},night:{value:0},warm:{value:0},center:{value:new Mt(t,e)},wake:{value:new Ne}},s=new Nn({uniforms:n,side:be,vertexShader:`
   varying vec3 p;
   varying vec2 uvPool;
   void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    uvPool=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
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
    float deep=1.-smoothstep(.38,.97,r);
    float dapple=texture2D(ripple,x*.42+drift*.13).b;
    vec3 bed=mix(vec3(.225,.48,.304),vec3(.014,.158,.16),deep);
    bed*=.64+dapple*.75;
    float caustic=1.-smoothstep(.016,.099,abs(.98-wind.b-eddy.b*.76));
    bed+=caustic*caustic*(.012+.061*(1.-deep))*vec3(.72,1.,.7);
    vec2 shade=(local-vec2(.02,-.05))*vec2(3.1,13.5);
    bed*=1.-.56*exp(-dot(shade,shade));
    float fresnel=.17+.67*pow(1.-max(0.,dot(eye,n)),3.);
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
   }`}),r=new de(i,s);return r.position.y=.34,r.rotation.x=-Math.PI/2,r}function P1(){let i=[];function t(x,h){if(x.index&&(x=x.toNonIndexed()),x.deleteAttribute("uv"),x.attributes.skinCoord||x.setAttribute("skinCoord",new qe(new Float32Array(2*x.attributes.position.count).fill(-1),2)),h){let f=new Vt(h),y=new Float32Array(x.attributes.position.count*3);for(let v=0;v<y.length;v+=3)f.toArray(y,v);x.setAttribute("color",new qe(y,3))}i.push(x)}function e(x,h,f,y=!1){let v=[],_=[],b=[],T=[];for(let A=0;A<=x;A++)for(let S=0;S<=h;S++){let[M,w,P,D]=f(A/x,S/h);if(y&&v.push(A/x,S/h),_.push(M,w,P),b.push(D.r,D.g,D.b),A<x&&S<h){let N=A*(h+1)+S,F=N+h+1;T.push(N,N+1,F,N+1,F+1,F)}}let E=new Ee;y&&E.setAttribute("skinCoord",new $t(v,2)),E.setAttribute("position",new $t(_,3)),E.setAttribute("color",new $t(b,3)),E.setIndex(T),E.computeVertexNormals(),t(E)}let n=new Vt(16776176),s=new Vt(15218704),r=new Vt(16760394);e(36,16,(x,h)=>{let f=h*ts,y=Math.cos(f),v=Math.sin(f),b=.062*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(x,.76))),.78)*(1.24-.66*x)+.009*x**10+.007*(1-x)**20,T=x*.62-.3,E=v*b*.92,A=y*b*1.04,S=x+.026*Math.sin(f*5+x*23)+.018*Math.cos(f*3-x*11),M=Math.min(Math.abs(S-.15)-.082+.028*(1-y),Math.abs(S-.42+v*.068)-.092,Math.abs(S-.69+y*.065)-.072),w=n.clone().lerp(s,1-Be.smoothstep(M,-.004,.009)),P=Math.abs(x-.225+.045*y*y);return w.multiplyScalar((.9+.1*y)*(1-.3*Math.exp(-P*P*4800)*v*v)),[T,A,E,w]},!0);let o=new Ui(.0095,.0026,5,12).rotateY(Math.PI*.5).scale(1,.72,1).translate(-.3,0,0);t(o,15312003),t(new tn(.0085,8,6).scale(.35,.68,1).translate(-.299,0,0),7421493);for(let x of[-1,1]){let h=(y,v,_,b,T)=>t(new tn(b,8,6).translate(y,v,_*x),T);h(-.216,.021,.036,.0095,10779206),h(-.218,.022,.039,.0074,2760992),h(-.221,.025,.043,.0026,16776685);let f=[[-.288,-.003,.01],[-.294,-.006,.02],[-.276,-.005,.029]].map(([y,v,_])=>Yr(y,v,_*x));t(new Bn(new sn(f),6,.0013,4),14856811),e(8,14,(y,v)=>{let _=Math.sin(Math.PI*v),b=1-.28*Math.exp(-Math.pow(v*2.6,2)),T=(.155+.085*v-.02*v**5)*b,E=.292+y*T,A=.004*y+x*(.012*v+y*(.058*v-.012*v**5)),S=x*(.005+.058*y*Math.pow(v,.72)+.016*y*_)+.012*y*y*Math.sin(v*5+x),M=n.clone().lerp(s,(1-y)**1.8*.72).lerp(r,.14);return[E,A,S,M.multiplyScalar(.86+.14*Math.cos(v*ts*7))]});for(let y of[-.125,.075]){let v=y<0;e(7,9,(_,b)=>{let T=v?1:.55,E=_*(.78+.22*Math.sin(b*Math.PI)),S=y+T*(E*((v?.108:.068)+.035*b)+.042*b),P=x*((v?.036:.024)+(v?.112:.068)*E*(1-.68*b*b)),D=n.clone().lerp(r,.28).lerp(s,(1-_)**1.6*(v?.42:.32));return[S,-.006+.015*_-.006*b+.003*Math.cos(b*5),P,D.multiplyScalar(.93+.1*Math.cos(b*ts*6))]})}}e(16,4,(x,h)=>[-.065+x*.255+h*.028,.056-.036*x+h*.036*Math.sin(Math.PI*Math.pow(x,.58)),.007*h*Math.sin(4*x),n.clone().lerp(s,.62*(1-h))]);let a=li(i),c=new de(a,new Wo({vertexColors:!0,side:be,shininess:36,specular:6450786})),l=a.attributes.position,u=a.attributes.normal,d=l.array.slice(),m=u.array.slice();l.setUsage(ll),u.setUsage(ll),a.boundingSphere=new Hn(Yr(),.62);let p=Array.from({length:160},()=>({x:0,z:0,s:0,c:1}));function g(x){let h=x*5.27+.73*Math.sin(x*1.96),f=.69+.29*Math.cos(x*1.96);for(let v=0;v<p.length;v++){let _=p[v],b=p[v-1],T=(v-56)*.006,E=f*(.095*Math.sin(h-5.8*T)+Math.pow(Math.max(T,0)*1.95,1.35)*1.08*Math.sin(h-8.4*T));_.s=Math.sin(E),_.c=Math.cos(E),_.x=b?b.x+.006*_.c:T,_.z=b?b.z+.006*_.s:0}let y=p[56];for(let v=0;v<d.length;v+=3){let _=d[v],b=d[v+1],T=d[v+2],E=xl(Math.floor(_/.006)+56,0,p.length-1),A=p[E],S=_-(E-56)*.006;l.array[v]=A.x-y.x+S*A.c-T*A.s,l.array[v+2]=A.z-y.z+S*A.s+T*A.c,l.array[v+1]=b+Math.max(0,Math.abs(T)-.068)*.14*Math.sin(h*.65+T*3),u.array[v]=m[v]*A.c-m[v+2]*A.s,u.array[v+2]=m[v]*A.s+m[v+2]*A.c}l.needsUpdate=!0,u.needsUpdate=!0}return{fish:c,swim:g}}function Gd({scene:i,put:t,leaf:e,moss:n,R:s,px:r,pz:o,rx:a,rz:c}){let l=(W,j,H)=>{let q=(1+.045*Math.sin(3*W+.67)+.027*Math.cos(5*W+.4))*j;return Yr(r+a*q*Math.cos(W),H,o+c*q*Math.sin(W))},u=new ps(1,56);for(let W=0;W<u.attributes.position.count;W++){let j=l((W-1)*ts/56,W?1:0,.34);u.attributes.position.setXYZ(W,j.x,-j.z,0)}let d=I1(u,r,o),m=d.material.uniforms,{fish:p,swim:g}=P1();p.material.customProgramCacheKey=()=>"pond-koi",p.material.onBeforeCompile=W=>{Object.assign(W.uniforms,{current:m.ripple,pondTime:m.time}),W.vertexShader=`attribute vec2 skinCoord;varying vec2 scaleUv;varying vec3 koiPos;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
scaleUv=skinCoord;koiPos=(modelMatrix*vec4(position,1.)).xyz;`),W.fragmentShader=`varying vec2 scaleUv;varying vec3 koiPos;uniform float pondTime;uniform sampler2D current;
`+W.fragmentShader.replace("#include <opaque_fragment>",`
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
  `)},i.add(d,p);let x=[],h=new tn(1,6,5),f=new tn(1,10,7),y=f.attributes.position;for(let W=0;W<y.count;W++){let j=y.getX(W),H=y.getY(W),q=y.getZ(W),ot=1+.064*Math.sin(6*j-4*q+1.2*H)+.045*Math.sin(5*q+H*4);y.setXYZ(W,j*ot+.21*H,.86*H-.145*H**3+.084*Math.sin(j*4-q*3),q*ot+.16*j*H)}f.computeVertexNormals();let v=new Ke({roughness:.94}),_={value:0};v.customProgramCacheKey=()=>"pond-rock",v.onBeforeCompile=W=>{W.uniforms.uWinter=_,W.vertexShader=`varying vec3 riverPos,riverN;
`+W.vertexShader.replace("#include <project_vertex>",`
    riverPos=(instanceMatrix*vec4(transformed,1.)).xyz;
    riverN=normalize(mat3(instanceMatrix)*objectNormal);
    #include <project_vertex>`),W.fragmentShader=`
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
  `+W.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec2 loc=riverPos.xz+riverPos.y*vec2(.63,-.75);
    float clump=strata(loc*22.);
    float grain=strata(loc*157.);
    float wet=1.-smoothstep(.325,.374,riverPos.y+.009*clump);
    float mossCover=smoothstep(.55,.86,clump*.65+grain*.18+strata(loc*7.)*.52-.17);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.124,.167,.044),vec3(.45,.50,.48),uWinter),mossCover);
    diffuseColor.rgb*=(.66+.29*clump+.38*grain)*mix(vec3(1.),vec3(.43,.54,.52),wet);
    diffuseColor.rgb+=vec3(.08,.082,.064)*smoothstep(.86,.97,grain);
    if(uWinter>.01)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.92,.94),uWinter*smoothstep(.56,.88,riverN.y)*(1.-wet)*.66);
  `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor-=.58*wet;`)};let b=new We({color:16777215}),T=[8486253,10393473,11382937,9011313,7567215,11312517],E=[7639882,5598528,9086306,10004557];for(let W=0;W<51;W++){let j=(W+s(-.17,.17))*ts/51,H=s(.083,.129),q=s(.069,.145),ot=l(j,.996+.022*Math.sin(j*11),.303+.012*Math.sin(j*9)),mt=1+.17*Math.cos(j*7)+.12*Math.sin(j*9),bt=H*mt,z=H*s(1.11,1.58),Y=.87+.26*Math.sin(j*3+.3)+.19*Math.sin(j*8-.4);ot.y+=.019*Math.sin(5*j)-.006,t(f,v,ot,bt,q*mt*Y,z,-j,s(-.34,.34),s(-.21,.21),T[W%6]),x.push({x:ot.x,z:ot.z,w:bt,d:z,angle:j});for(let st=0;st<4;st++){let rt=s(.017,.054),ft=l(j+s(-.047,.047),s(.865,.981),.318+.012*Math.cos(j*8));t(h,b,ft,rt,rt*.72,rt*1.39,-j,0,0,[5272936,8033408,11581080][st%3])}if(W%6===1)for(let st=0;st<8;st++){let rt=s(.021,.067);t(h,b,l(j+s(-.095,.095),1.046,.341),rt*1.37,rt*.57,rt,-j,0,.23,E[st%4])}if([0,22,26,29,34,39,45,49].includes(W)){let st=l(j,1.03,.308);for(let rt=0;rt<13;rt++)t(e,n,st,.054,.19,s(.147,.382),j+rt*2.4,-s(.69,1.43),s(-.46,.46),E[rt%4])}}let A=new Ho(.001,1,32,3,.095,ts-.19).rotateX(-Math.PI/2),S=A.attributes.position,M=[];for(let W=0;W<S.count;W++){let j=S.getX(W),H=S.getZ(W),q=Math.atan2(H,j),ot=Math.hypot(j,H),mt=1+.04*Math.sin(5*q)+.026*Math.sin(11*q+ot);S.setXYZ(W,j*mt+.046*ot,.012+.065*ot**3*(1+Math.sin(4*q+.4))+.017*ot*Math.sin(11*q),H*mt);let bt=.67+.36*ot+.07*Math.sin(q*6)+.05*Math.cos(ot*12);M.push(bt,bt,.76*bt)}A.setAttribute("color",new $t(M,3)),A.computeVertexNormals();let w=new We({vertexColors:!0,side:be});w.customProgramCacheKey=()=>"pond-lily",w.onBeforeCompile=W=>{W.vertexShader=`varying vec2 lotus;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lotus=position.xz;`),W.fragmentShader=`varying vec2 lotus;
`+W.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float a=atan(lotus.y,lotus.x),r=length(lotus);
   float lines=pow(.5+.5*cos(a*15.+.47*sin(a*6.+r*3.)),22.);
   diffuseColor.rgb+=vec3(.091,.097,.021)*(lines+.86*smoothstep(.91,.99,r));
  `)};let P=new tn(1,12,9),D=P.attributes.position,N=[];for(let W=0;W<D.count;W++){let j=D.getX(W),H=D.getY(W),q=D.getZ(W);D.setXYZ(W,j*(1-.47*H),H,q*.14+H*H*.5-j*j*.34),N.push(1,1-.43*H*H,1-.27*H*H)}P.setAttribute("color",new $t(N,3)),P.computeVertexNormals();let F=new We({vertexColors:!0});for(let[W,j,H,q]of[[.37,.74,.114,0],[.65,.73,.126,1],[.84,.79,.081,0],[2.2,.765,.095,0],[2.39,.751,.142,1],[2.56,.73,.108,0],[3.2,.77,.117,0],[3.53,.727,.104,1],[4.94,.81,.081,0],[5.13,.8,.101,0],[5.27,.79,.116,0],[5.49,.76,.136,1]]){let ot=l(W,j,.349+s(0,.005));if(t(A,w,ot,H*1.17,H,H,s(0,ts),0,0,[4553809,6524754,3503454][Math.floor(W*6)%3]),!!q){for(let mt=0;mt<2;mt++)for(let bt=0;bt<8;bt++){let z=bt*ts/8+.36*mt,Y=ot.clone().add(Yr(Math.sin(z)*H*(.32-.11*mt),H*(.257+.143*mt),Math.cos(z)*H*(.32-.11*mt)));t(P,F,Y,.21*H,H*(.43-mt*.08),.18*H,z,1.06-mt*.46+.08*Math.sin(41*z),0,mt?16773085:15703204)}for(let mt=0;mt<11;mt++){let bt=ts*mt/11;t(h,b,ot.clone().add(Yr(Math.cos(bt)*H*.17,H*.565,Math.sin(bt)*H*.17)),H*.037,H*.106,H*.037,bt,0,0,16764769)}t(h,b,ot.clone().add(Yr(0,H*.49,0)),H*.157,H*.158,H*.157,0,0,0,16169795)}}let L=-1/0;function B(W,j=1,H=!0){let q=W*.001,ot=q*.509+.74+.114*Math.sin(q*.98),mt=Math.atan2(c*.416*Math.cos(ot),a*.529*Math.sin(ot));p.position.set(r+a*.529*Math.cos(ot),.354+.016*Math.sin(q*2.2),o+c*.416*Math.sin(ot)),p.rotation.set(.07*Math.cos(q*2.2),mt,.08*Math.sin(q*1.6)),(W===0||H&&W-L>=42)&&(L=W,g(q)),m.wake.value.set(p.position.x,p.position.z,Math.cos(mt),-Math.sin(mt)),m.night.value=j===3?1:0,m.warm.value=j===2?1:j===0?.32:0,m.time.value=q%4096}function O(W){_.value=W===3?1:0,w.color.set([16777215,13955800,14071152,8229262][W]),b.color.set([16777215,16055024,15127216,13030358][W])}return B(0),{pool:d,fish:p,tick:B,stones:x,setSeason:O,blossom:F}}function D1(){let e=document.createElement("canvas");e.width=256,e.height=128;let n=e.getContext("2d");n.clearRect(0,0,256,128);let s=n.createLinearGradient(0,128*.5,256,128*.5);s.addColorStop(0,"rgba(224,186,74,0.92)"),s.addColorStop(.28,"rgba(176,222,148,0.68)"),s.addColorStop(.75,"rgba(232,245,204,0.52)"),s.addColorStop(1,"rgba(248,242,212,0.34)"),n.beginPath(),n.moveTo(8,128*.56),n.bezierCurveTo(256*.18,128*.12,256*.68,128*.06,256*.96,128*.36),n.bezierCurveTo(256*.99,128*.58,256*.76,128*.9,256*.34,128*.86),n.bezierCurveTo(256*.16,128*.84,256*.06,128*.72,8,128*.56),n.closePath(),n.fillStyle=s,n.fill(),n.strokeStyle="rgba(238,194,68,0.96)",n.lineWidth=5.2,n.lineCap="round",n.beginPath(),n.moveTo(8,128*.54),n.bezierCurveTo(256*.22,128*.14,256*.66,128*.1,256*.94,128*.36),n.stroke(),n.strokeStyle="rgba(68,94,42,0.84)",n.lineWidth=2.3;let r=[[[14,128*.56],[256*.42,128*.38],[256*.74,128*.33],[256*.92,128*.42]],[[18,128*.6],[256*.46,128*.52],[256*.76,128*.52],[256*.9,128*.58]],[[24,128*.66],[256*.48,128*.68],[256*.72,128*.7],[256*.84,128*.72]],[[256*.38,128*.41],[256*.56,128*.24],[256*.8,128*.25]],[[256*.52,128*.53],[256*.64,128*.66],[256*.76,128*.76]]];for(let a of r){n.beginPath(),n.moveTo(...a[0]);for(let c=1;c<a.length;c++)n.lineTo(...a[c]);n.stroke()}n.strokeStyle="rgba(76,104,48,0.72)",n.lineWidth=1.7;for(let[a,c,l,u]of[[.54,.36,.58,.52],[.68,.34,.7,.52],[.64,.52,.6,.69],[.78,.42,.74,.68]])n.beginPath(),n.moveTo(256*a,128*c),n.lineTo(256*l,128*u),n.stroke();let o=new Ye(e);return o.colorSpace=He,o.anisotropy=4,new Ke({map:o,transparent:!0,opacity:.95,roughness:.18,metalness:.14,emissive:2833688,emissiveIntensity:.28,side:be,depthWrite:!1})}function Hd(){let{body:i,joint:t,sculpt:e,sweep:n,done:s}=Si("\u77E5\u4E86"),r=4758102,o=7127662,a=15911772,c=13129757,l=3040312;e(i,(m,p,g)=>p>56&&p<66&&g>1?a:g>3?o:r,0,50,2,14.5,19.5,11,0,0,0,(m,p,g)=>[m*(1-.08*p),p,g*(1+.12*p)],28,rn),e(i,a,0,67.5,4.2,14.4,6.4,8.6,0,-.12,0,null,20,rn),e(i,r,0,75.5,3.8,15.5,6.8,8,0,.1,0,null,22,rn);for(let m of hn)e(i,c,m*14.4,76.5,5.2,4.6,5.2,4.8,0,0,m*.28,null,18,rn),e(i,16773836,m*15.9,78.2,8.4,1.2,1.5,.75,0,0,m*.25,null,10,rn),n(i,4797720,p=>.55*(1-p)+.15,[[m*6,80,8.8],[m*13,85,12],[m*20,89,11.5]],5);for(let[m,p]of[[-2.7,78],[0,80],[2.7,78]])e(i,16763213,m,p,11.2,1.15,1.15,.75,0,0,0,null,8,rn);e(i,(m,p,g)=>Dt(p*.68)>.38?a:g>2?o:l,0,25,1.5,13,21.5,10,0,.06,0,(m,p,g)=>[m*(.62+.42*p),p,g*(.58+.44*p)],26,rn);for(let m of hn)for(let[p,g,x,h]of[[62,15,21,-6],[48,18,24,-8],[33,16,22,-7]])n(i,3360546,f=>1.65-.6*f,[[m*8.5,p,1],[m*g,p+h*.35,4.5],[m*x,p+h,-7]],6);let u=D1(),d=[];for(let m of hn){let p=t(m*10,59,10,i),g=new Fn(66,28,6,3),x=g.attributes.position;for(let f=0;f<x.count;f++){let y=x.getX(f)+33,v=x.getY(f),_=y/66,b=3.8*Dt(Math.PI*_)*(1-.3*(v/14)**2);x.setXYZ(f,y,v,b)}g.computeVertexNormals();let h=new de(g,u);h.rotation.order="YXZ",h.rotation.set(m*.36,-m*.54,-Math.PI/2+m*.44),p.add(h),d.push({pivot:p,s:m})}return s((m,p=0)=>{let g=p>0?Dt(m*58)*(.14+.24*p):Dt(m*22)*Qi(Math.max(0,Dt(m*1.15)),14)*.09;i.scale.z=1+.022*Dt(m*3.2)+.035*p*Dt(m*28);for(let{pivot:x,s:h}of d)x.rotation.y=h*(.03*Dt(m*2.1)+g),x.rotation.z=h*(.02*Dt(m*1.7)+g*.6)})}function Wd(){let{body:i,sculpt:t,sweep:e,done:n}=Si("\u7EA2\u5851\u6599\u51F3"),s=13576994,r=14432044,o=10296342,a=4593943,c=new Ke({vertexColors:!0,roughness:.36,metalness:.04}),l=new Ke({vertexColors:!0,roughness:.72,metalness:.02});t(i,(g,x,h)=>x>53.5?r:x<49.5?o:s,0,52.5,0,22,4.4,22,0,0,0,(g,x,h)=>{let f=Math.abs(g),y=Math.abs(h),v=Math.pow(f**4+y**4+1e-4,.25),_=v>.001?Math.min(1.18,1/Math.max(.85,v)):1;return[g*_,x*(x>0?.55:1.15),h*_]},32,c);let d=[];for(let g=0;g<=32;g++){let x=hi*g/32,h=ue(x),f=Dt(x),y=1/Math.pow(Math.abs(h)**4+Math.abs(f)**4,.25);d.push([h*y*21.8,48.8,f*y*21.8])}e(i,o,1.65,d,8,c),t(i,2756366,0,54.85,0,5.2,.85,2.55,0,0,0,null,16,l);let m=[];for(let g=0;g<=24;g++){let x=hi*g/24;m.push([5.45*ue(x),54.9,2.75*Dt(x)])}e(i,r,.68,m,6,c);let p=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[g,x]of p)e(i,(h,f)=>f<4?a:f>42?o:s,h=>3.35-1.1*h,[[g*16.2,49,x*16.2],[g*19.2,26,x*19.2],[g*22.6,1.2,x*22.6]],8,c),e(i,o,h=>1.55-.45*h,[[g*13.8,48.2,x*13.8],[g*17.2,26,x*17.2],[g*20.5,3,x*20.5]],6,c),t(i,a,g*22.6,1.1,x*22.6,2.45,1.2,2.45,0,0,0,null,10,c);for(let g=0;g<4;g++){let[x,h]=p[g],[f,y]=p[(g+1)%4];e(i,o,1.35,[[x*20.2,17.5,h*20.2],[(x+f)*10.1,18.2,(h+y)*10.1],[f*20.2,17.5,y*20.2]],6,c)}return n((g,x=0)=>{let h=x>0?Dt(g*13.5)*x*.095:.004*Dt(g*1.4);i.rotation.z=h,i.rotation.x=x>0?ue(g*9.5)*x*.04:0})}var Oi=(...i)=>new k(...i),Js=(i,t)=>-.09+.42*Math.sqrt(Math.max(0,1-(i/4.82)**2-(t/4.02)**2)),eu=[["\u82CF\u5F1F","\u8001\u9EC4\u725B",-1.75,2.55,1.36,.52,.205],["\u9CA4\u9C7C\u70AB","\u9526\u9CA4",0,1.89,1.1,0],["\u4E54\u4E54","\u731B\u864E",2.45,.08,.84,-.34,.18],["\u51EF\u6587","\u624E\u5564",3.53,1.26,.83,-.26,-.12],["\u5C0F\u552F","\u5C0F\u5154",-3.32,1.47,.92,.26,-.56],["\u90A6\u90A6","\u718A\u732B",-3.16,-.5,.96,.34,.57],["\u82B1\u751F\u7C73","\u82B1\u751F",1.04,.69,.82,-.24,-.12],["\u4E86\u4E86","\u767D\u732B",-1.04,.7,.78,.36,.23],["Danking","\u95EA\u7535\u86CB",1.77,2.65,1.25,-.36,-.03],["\u77E5\u4E86","\u6811\u4E0A\u77E5\u4E86",-.45,.42,.56,0,-.22],["\u7EA2\u5851\u6599\u51F3","\u591C\u5BB5\u4E13\u5EA7",2.86,2.02,.56,-.36,.26]],nu=0,iu=1.89,Xd=1.31,qd=.79,Zr=(i,t)=>Math.hypot((i-nu)/Xd,(t-iu)/qd)<1.19||eu.some(([,e,n,s,r])=>e!=="\u6811\u4E0A\u77E5\u4E86"&&Math.hypot(i-n,t-s)<.57*r+.075);function Yd({scene:i,put:t,flushBatches:e,leaf:n,grass:s,timber:r,moss:o,R:a,trunk:c,isMobile:l=!1,onReady:u}){Yh(s);let d=new $i,m=eu.map(([w,P,D,N,F,L,B=L])=>{if(w==="\u9CA4\u9C7C\u70AB")return{name:w,kind:P,root:null,point:Oi(nu,.335,iu),yaw:B,h:F};let O=Js(D,N);return{name:w,kind:P,root:null,tick:null,ensureFuzz:null,point:Oi(D,O+F*.5,N),yaw:B,h:F}}),p=new Map(eu.map((w,P)=>[w[0],{row:w,idx:P}])),g=null,x=0,h=!1,f=0;function y({name:w,root:P,tick:D}){let N=p.get(w);if(!N)return;let[,F,L,B,O,W]=N.row,j=m[N.idx];if(F==="\u6811\u4E0A\u77E5\u4E86"){r.updateMatrixWorld(!0);let q=c?c.getPointAt(.185):Oi(-.24,1.28,-.06),ot=Oi(q.x-.38,q.y+.06,q.z+1.85);d.set(ot,q.clone().sub(ot).normalize());let mt=d.intersectObject(r,!1)[0],bt=mt?mt.point.clone():Oi(-.42,1.28,.54),z=bt.clone().sub(q).setY(.14).normalize(),Y=c?c.getTangentAt(.185).normalize():Oi(.1,1,-.06).normalize(),st=Oi().crossVectors(Y,z).normalize(),rt=Oi().crossVectors(z,st).normalize(),ft=new Re().makeBasis(st,rt,z);P.scale.setScalar(O),P.quaternion.setFromRotationMatrix(ft),P.position.copy(bt).addScaledVector(z,.095).addScaledVector(rt,-O*.44),P.traverse(xt=>{xt.isMesh&&!xt.material.transparent&&(xt.castShadow=!l,xt.receiveShadow=!l)}),i.add(P),j.root=P,j.tick=D,j.point=bt.clone().addScaledVector(z,.11),j.yaw=Math.atan2(z.x,z.z);return}let H=Js(L,B);if(P.scale.setScalar(O),P.position.set(L,H-.026,B),P.rotation.y=W,w==="\u82CF\u5F1F"){let q=Oi(L*.42/23.232400000000002,H+.09,B*.42/16.160399999999996).normalize();P.quaternion.premultiply(new bn().setFromUnitVectors(Oi(0,1,0),q)),P.position.y=H-.012}P.traverse(q=>{q.isMesh&&!q.material.transparent&&(q.castShadow=!l,q.receiveShadow=!l)}),j.root=P,j.tick=D,j.ensureFuzz=Ld(P,w,l),i.add(P)}let v=[()=>{g=Gd({scene:i,put:t,leaf:n,moss:o,R:a,px:nu,pz:iu,rx:Xd,rz:qd}),g.setSeason(x),m[1].root=g.fish,e?.()},()=>{for(let w of Vd())y(w)},()=>{for(let w of Od())y(w)},()=>{for(let w of zd())y(w)},()=>{y(Hd()),y(Wd()),Pd(s,m,r,g.stones,Js),S(0,1,!0),h=!0,u?.()}];function _(){return f>=v.length?!1:(v[f++](),f<v.length)}function b(){for(;f<v.length;)_()}let T=-1,E=0;function A(w){T=w,E=performance.now()}function S(w,P,D=!0){g&&g.tick(w,P,D);for(let N=0;N<m.length;N++){let F=m[N];if(!F.tick)continue;let L=Be.clamp((w-E-340)/1700,0,1);F.tick(w*.001,N===T?Math.sin(L*Math.PI)**2:0)}}function M(w){x=w,g&&g.setSeason(w)}return{occupants:m,tick:S,greet:A,setPondSeason:M,step:_,ensureReady:b,get ready(){return h},get pool(){return g?g.pool:null},get pondBlossom(){return g?g.blossom:null}}}var Ti=(...i)=>new k(...i),Ai=Math.PI*2,{cos:ni,sin:Ze,hypot:Zd}=Math,{smoothstep:Ei,clamp:$d}=Be;function L1(i){let e=new Float32Array(65536);for(let[a,c]of[[8,23],[16,22],[32,20],[64,20],[128,22]]){let l=Float32Array.from({length:a*a},()=>i(-c,c));for(let u=0;u<256;u++){let d=u*a/256,m=Math.floor(d),p=m*a,g=(m+1)%a*a,x=Ei(d-m,0,1);for(let h=0;h<256;h++){let f=h*a/256,y=Math.floor(f),v=(y+1)%a,_=Ei(f-y,0,1);e[u*256+h]+=(l[p+y]*(1-_)+l[p+v]*_)*(1-x)+(l[g+y]*(1-_)+l[g+v]*_)*x}}}let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=s.createImageData(256,256);for(let a=0;a<e.length;a++){let c=e[a]+i(-27,27);r.data.set([194+c,204+c*.8,176+c*.66,255],a*4)}s.putImageData(r,0,0);for(let a=0;a<1400;a++){let c=i(0,256),l=i(0,256),u=.35+i()**3*2.2;s.fillStyle=a%2?"#f9ecc570":"#58442a5e",s.beginPath(),s.ellipse(c,l,u*.51,u,i(0,Ai),0,Ai),s.fill()}let o=new Ye(n);return o.wrapS=o.wrapT=mn,o.anisotropy=4,o}function Jd({scene:i,put:t,green:e,ball:n,isMobile:s=!1}){let r=94361,o=(z=0,Y=1)=>z+(Y-z)*((r=r*16807%2147483647)/2147483647),a=z=>z[Math.floor(o()*z.length)],c=L1(o),l={value:0},u=s?new We({map:c,bumpMap:c,bumpScale:.014,vertexColors:!0}):new Ke({roughness:1,map:c,bumpMap:c,bumpScale:.014,vertexColors:!0});u.customProgramCacheKey=()=>s?"meadow-season-lambert":"meadow-season",u.onBeforeCompile=z=>{z.uniforms.uWinter=l,z.vertexShader=`varying vec3 mWorldPos,mWorldN;
`+z.vertexShader.replace("#include <project_vertex>",`mWorldPos=(modelMatrix*vec4(transformed,1.)).xyz;
   mWorldN=normalize(mat3(modelMatrix)*objectNormal);
   #include <project_vertex>`),z.fragmentShader=`varying vec3 mWorldPos,mWorldN;uniform float uWinter;
`+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   if(uWinter>.01){
    float drift=.5+.5*sin(mWorldPos.x*2.1+mWorldPos.z*1.7)*cos(mWorldPos.z*2.7-mWorldPos.x*1.3);
    float snowMask=uWinter*smoothstep(.58,.86,mWorldN.y)*smoothstep(.18,.78,drift+.22*smoothstep(1.2,4.2,length(mWorldPos.xz)));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.91,.93),snowMask*.76);
   }`)};let d=z=>3.13-.67*(z-2.07)**2,m=(z,Y)=>Zd(z-d(Y),Math.max(0,1.44-Y,Y-2.91)),p=z=>.035*Ze(z*5+.75)+.026*ni(z*9)+.017*ni(15*z+3)+.009*Ze(31*z)+.006*ni(47*z),g=(z,Y)=>{let st=Y+p(z)*Ei(Y,.74,1),rt=4.82*st*ni(z),ft=4.02*st*Ze(z),xt=Ei(Y,.82,1),Z=Ze(rt*3.84+ft*2.6)*ni(ft*3.52-rt*1.7)+.32*Ze(rt*10.3-ft*8.2)+.19*ni(rt*17+ft*14),R=.118+.048*Ze(z*10)+.034*Ze(z*23)+.027*ni(z*41),G=1-Ei(m(rt,ft)+.038*Z,.16,.47),K=$d(G+.82*Ei(-Z,.32,1.11),0,1),X=Js(rt,ft)-.004;return Zr(rt,ft)||(X+=(.014*Z+.018*(1-K))*(1-xt)+xt*(R-X)),{x:rt,y:X,z:ft,patch:Z,dry:K}},x=36,h=128,f=[],y=[],v=[],_=[],b=[[1.012,-.04],[1.014,-.094],[1.007,-.162],[.982,-.246],[.93,-.31],[.74,-.36],[0,-.41]],T=x+b.length;for(let z=0;z<=T;z++)for(let Y=0;Y<h;Y++){let st=Y/h*Ai,rt=Math.min(1,z/x),{x:ft,y:xt,z:Z,patch:R,dry:G}=g(st,rt),K=$d(.32+.18*Ze(2.8*ft-.3*Z)+.19*R+.26*rt+o(-.13,.13),0,1),X=new Vt(4679230).lerp(new Vt(11779697),K);if(X.lerp(new Vt(12820082),G*.91),X.multiplyScalar((.61+.39*Ei(Zd(ft+.28,Z),.35,2))*(.81+.18*Ze(ft*1.3+Z)*ni(Z*3)+.16*K)),z>x){let[et,ut]=b[z-x-1],at=.012*Ze(st*37+z)*Ze(st*9);ft*=et*(1+at),Z*=et*(1+at),xt=xt*et+ut*(1+.22*ni(9*st)+.11*Ze(st*25))+.009*Ze(Y*3)*et,X.lerp(new Vt(8214847),Ei(-ut,.02,.145+.049*R)),X.multiplyScalar(o(.7,1.12)*(.88-.51*Ei(-ut,.1,.31)))}if(f.push(ft,xt,Z),y.push(ft*.69+xt*.83,Z*.69-xt*.61),v.push(X.r,X.g,X.b),z<T){let et=z*h+Y,ut=z*h+(Y+1)%h;_.push(et,ut,et+h,ut,ut+h,et+h)}}let E=new Ee;E.setAttribute("position",new $t(f,3)),E.setAttribute("color",new $t(v,3)),E.setAttribute("uv",new $t(y,2)),E.setIndex(_),E.computeVertexNormals();let A=new de(E,u);A.receiveShadow=!0,i.add(A);let S=s?new We({vertexColors:!0,map:c,bumpMap:c,bumpScale:.003}):new Ke({vertexColors:!0,roughness:1,map:c,bumpMap:c,bumpScale:.003});S.userData.noShadow=!0,S.customProgramCacheKey=()=>s?"meadow-rock-lambert":"meadow-rock",S.onBeforeCompile=z=>{z.uniforms.uWinter=l,z.vertexShader=`varying vec3 rWorldN;
`+z.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 rWorldN=normalize(mat3(instanceMatrix)*objectNormal);`),z.fragmentShader=`varying vec3 rWorldN;uniform float uWinter;
`+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   if(uWinter>.01)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.89,.92,.94),uWinter*smoothstep(.52,.85,rWorldN.y)*.68);`)};function M(z){let Y=new ms(1,1),st=Y.attributes.position,rt=Y.attributes.normal,ft=Y.attributes.uv,xt=[];for(let Z=0;Z<st.count;Z++){let R=st.getX(Z),G=st.getY(Z),K=st.getZ(Z),X=1+.078*Ze(6*R+z+3*K)+.073*Ze(5*K+4*G+z),et=z===2?Math.tanh(G*2.4)*.74:G;st.setXYZ(Z,R*X+.17*K,et*X,K*X),rt.setXYZ(Z,R,G*(z===2?3:1),K),ft.setXY(Z,.25*R+.18*G,.27*K-.18*G);let ut=.38+.65*Ei(et,-.52,.63)+.06*Ze(3*K+z);xt.push(ut,ut,ut)}return Y.setAttribute("color",new $t(xt,3)),Y}let w=[M(0),M(1)],P=M(2),D=[9275508,11180672,9601386,11643280],N=[6519876,8753999,5400635];for(let z=0;z<7;z++){let Y=1.52+z*.239,st=d(Y)+o(-.06,.06),rt=Js(st,Y);t(P,S,Ti(st,rt+.012,Y),o(.177,.282),o(.053,.089),o(.121,.17),o(-.58,.39),.085,o(-.17,.03),a(D));for(let ft=0;ft<4;ft++){let xt=st+(ft%2?-1:1)*o(.17,.31),Z=Y+o(-.11,.11),R=o(.018,.074);t(w[ft%2],S,Ti(xt,Js(xt,Z)+.006,Z),R,R*.57,R*.78,o(0,Ai),.1,.1,a(D))}}for(let z=0;z<145;z++){let Y=o(0,Ai),st=z<76?o(.935,1):Math.sqrt(o(.22,.93)),rt=.043+o()**2*(st>.91?.228:.174);for(let ft=0;ft<4;ft++){let{x:xt,y:Z,z:R}=g(Y+o(-.045,.045),st-o(0,.05));if(Zr(xt,R)||m(xt,R)<.36)continue;let G=ft?rt*o(.22,.63):rt;t(w[ft%2],S,Ti(xt,Z-G*.135,R),G*1.11,G*o(.51,.9),G*.8,o(0,Ai),o(-.34,.34),o(-.23,.23),a(o()<.59?N:D))}}let F=e.clone();F.side=be,F.map=null,F.flatShading=!1,F.vertexColors=!0,F.userData.noShadow=!0,F.onBeforeCompile=e.onBeforeCompile,F.customProgramCacheKey=e.customProgramCacheKey;function L(z){let Y=new Ee,st=[],rt=[],ft=[],xt=3;for(let Z=0;Z<=xt;Z++){let R=Z/xt,G=z?.47*Ze(R*Math.PI)**.72+.014:.46*(1-R)+.01,K=.18*Ze(R*Math.PI)-R*R*.24,X=.48+.61*R;st.push(-G,K,R,G,K+R*.06,R),rt.push(X,X,X,X*.92,X*.92,X*.92);let et=2*Z;Z<xt&&ft.push(et,et+2,et+1,et+1,et+2,et+3)}return Y.setAttribute("position",new $t(st,3)),Y.setAttribute("color",new $t(rt,3)),Y.setIndex(ft),Y.computeVertexNormals(),Y}let B=L(!1),O=L(!0),W=[5602628,8691794,10925924,10859856,6719045,7835723],j=s?1100:1800,H=s?360:580,q=s?1.24:1.08;for(let z=0;z<j;z++){let Y=o(0,Ai),st=z<H?o(.893,1):Math.sqrt(o(.04,.99)),{x:rt,y:ft,z:xt,dry:Z,patch:R}=g(Y,st);if(Zr(rt,xt)||m(rt,xt)<.246||o()<Z*.79)continue;let G=R>.3&&z%4===0,K=o(.045,.15)*(G?1.59:1),X=o(0,Ai),et=s?4:5;for(let ut=0;ut<et;ut++){let at=X+ut*2.4,dt=K*o(.61,1.47);t(G?O:B,F,Ti(rt+.022*Ze(at),ft-.026,xt+.022*ni(at)),(G?.45*dt:o(.009,.022))*q,dt,dt,at,-o(.54,1.73),o(-.69,.69),a(W))}}let ot=new Us(.68,1,1,4),mt=new We;mt.userData.noShadow=!0;let bt=new tn(1,5,3);for(let z=0;z<110;z++){let Y=o(0,Ai),st=z<57?o(.86,.978):Math.sqrt(o(.1,.91)),rt=a([16774355,16776159,16768657,15378042,16776159]),ft=Math.floor(o(2,8));for(let xt=0;xt<ft;xt++){let{x:Z,y:R,z:G}=g(Y+o(-.05,.05),st+o(-.036,.02));if(Zr(Z,G)||m(Z,G)<.255)continue;let K=o(.055,.184),X=o(.012,.032);t(ot,mt,Ti(Z,R+K*.5-.008,G),.004,K+.018,.004,0,0,0,6451507);for(let et=0;et<5;et++){let ut=et*Ai/5+z;t(bt,mt,Ti(Z+Ze(ut)*X,R+K,G+ni(ut)*X),X*.68,X*.32,X,ut,-.28,0,rt)}t(n,mt,Ti(Z,R+K+.005,G),X*.63,X*.56,X*.63,0,0,0,14852412),t(O,F,Ti(Z,R+K*.31,G),.043,.088,.078,Y+xt*2,-.76,0,a(W))}}for(let z=0;z<30;z++){let Y=o(0,Ai);for(let st=0;st<5;st++){let rt=Y+o(-.066,.066),{x:ft,y:xt,z:Z}=g(rt,1);if(Zr(ft,Z))continue;let R=o(.11,.39),G=Math.ceil(R/.039),K=o(.048,.107),X=Ti(ft-.06*ni(rt),xt-.041,Z-.06*Ze(rt));for(let et=0;et<G;et++){let ut=et/G,at=.018*Ze(Math.PI*ut*2)+.074*Ei(ut,0,.43),dt=Ti(ft+at*ni(rt),xt-.017-ut*R,Z+at*Ze(rt)),Yt=dt.clone().sub(X),jt=Yt.length(),U=new on().setFromQuaternion(new bn().setFromUnitVectors(Ti(0,1,0),Yt.normalize()),"YXZ");t(ot,mt,X.clone().lerp(dt,.5),.007,jt+.004,.007,U.y,U.x,U.z,6714690),X=dt;let C=K*(1-ut*.47)*(1+.18*Ze(24*rt+3*et));t(O,F,dt,C*.91,C,C,Math.PI*.5-rt+(et%2?1.1:-1.1),o(.14,.6),o(-.39,.39),a(W))}}}return u.userData.setSeason=z=>{l.value=z===3?1:0,u.color.set([16777215,13955294,15320979,13621466][z]),F.color.set([16777215,9226128,14461282,11846336][z]),mt.color.set([16777215,16774104,15249530,10397862][z]),S.color.set([16777215,16054768,15785668,14476520][z])},u.userData.blooms=mt,u}function Kd(i,t,e){let n={value:0},s={value:0};function r(a,c){a.customProgramCacheKey=()=>"spring-"+c,a.onBeforeCompile=l=>{a===i&&(l.vertexShader=`#define CANOPY_BLADE 1
`+l.vertexShader,l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      float grazing=1.-abs(dot(normal,eye));
      vec3 pigment=diffuseColor.rgb;
      outgoingLight+=pigment*vec3(.86,1.,.74)*(.067+.14*grazing*grazing);
      #if NUM_DIR_LIGHTS > 0
       vec3 towardSun=directionalLights[0].direction;
       float through=max(0.,-dot(normal,towardSun));
       float wax=pow(max(0.,dot(normal,normalize(eye+towardSun))),13.);
       outgoingLight+=directionalLights[0].color*(pigment*vec3(.23,.18,.046)*through+.013*wax);
      #endif
      #include <opaque_fragment>
    `)),l.uniforms.gardenTime=n,l.uniforms.windPower=s,l.vertexShader=`uniform float gardenTime,windPower;
`+l.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
     vec3 foot = instanceMatrix[3].xyz;
     float stem = clamp(position.z,0.,1.);
     float delay = dot(foot,vec3(1.63,-.72,.91));
     float air = gardenTime*1.62 - delay;
     float breeze = sin(air) + .39*sin(air*1.47+foot.z) + .22*sin(3.6*air+foot.x);
     float gust = .45+.55*smoothstep(-.65,.84,sin(air*.35+.31*foot.y));
     float phase = dot(instanceMatrix[2].xyz,vec3(8.9,6.2,-7.1));
     float flutter = sin(gardenTime*5.27+phase-delay);
     float lean = windPower*gust*stem*${c};
     #ifdef CANOPY_BLADE
      // Each twig has its own sweep and every blade its own camber.
      float curl=sin(1.19*phase+delay);
      transformed.x+=.078*stem*stem*curl+.083*position.x*cos(phase+stem*5.);
      transformed.y+=.124*stem*stem*sin(phase+delay)+.39*position.x*curl*stem;
      transformed.z+=.018*stem*curl;
     #else
      transformed.x+=.036*stem*sin(phase)*stem;
     #endif
     transformed.y+=.096*stem*stem*cos(phase+1.3)+.23*position.x*sin(phase)*stem;
     transformed.y+=lean*(.082*breeze+.051*flutter*stem+.28*position.x*sin(phase+air));
     transformed.x+=lean*stem*(.047*breeze+.015*flutter);
     transformed.z-=lean*.018*breeze;
    #endif
   `)}}r(i,"1.0");let o=t.clone();return r(o,".73"),{green:o,update(a,c,l){s.value=l?0:[1,.78,1.17,.51][c],n.value=a*.001}}}var Ci=(...i)=>new k(...i),jd=i=>new Vt(i),zi=2*Math.PI,oa=Be.clamp,Ks=(i,t,e=0)=>Ci(t*Math.sin(i),e,t*Math.cos(i));function U1(i,t){let s=i.cloneNode();s.width=512,s.height=256;let r=s.getContext("2d"),o=758,a=()=>(o=o*16807%2147483647)/2147483647;for(let d=0;d<2;d++)r.putImageData(t,d*256,0);let c=[[80,63,19,6],[282,180,13,5],[440,106,29,9],[160,220,21,6]],l=[];for(let d=0;d<180;d++){let m=a()*256,p=a()*512,g=14+a()**2*176,x=d<28?1.6+a()*3:.35+a()*.9,h=new Path2D,f=[],y=1/0,v=-1/0;for(let _=0;_<=20;_++){let b=_/20,T=p+b*g,E=T%512,A=m+3.5*Math.sin(E*zi/128+m*.084)+1.5*Math.cos(E*zi/64+m*.26)+.9*Math.sin(E*zi/32+m)+a()*.8;for(let[M,w,P,D]of c){let N=A-w;Math.abs(N)<D*3&&Math.abs(E-M)<P*2.5&&(A+=Math.sign(N)*D*1.5*Math.exp(-1*((E-M)/P)**2*.63-Math.abs(N)/D*.84))}let S=x*(.27+.73*a())*Math.sin(b*Math.PI);A-S<y&&(y=A-S),A+S>v&&(v=A+S),h.lineTo(T,A-S),f.push([T,A+S])}for(let _=f.length-1;_>=0;_--)h.lineTo(...f[_]);h.closePath(),l.push([h,a()>.75?"#ffe8b47c":d<28?"#27110a9e":"#1d0f0884",p+g>512,y<0,v>256])}for(let[d,m,p,g,x]of l){let h=p?[0,-512]:[0],f=g?[0,256]:x?[0,-256]:[0];for(let y of f)for(let v of h)r.save(),r.translate(v,y),r.save(),r.translate(0,1),r.fillStyle="#fff6ca8a",r.fill(d),r.restore(),r.fillStyle=m,r.fill(d),r.restore()}for(let[d,m,p,g]of c)for(let x=5;x>=1;x--)r.fillStyle=x===1?"#3a1a13bd":x%2?"#76483088":"#ffdf9b75",r.beginPath(),r.ellipse(d+x*.7,m,p*x/5,g*x/5,-.05,0,zi),r.fill();let u=new Ye(s);return u.wrapS=u.wrapT=mn,u.anisotropy=4,u}function N1(i,t){let e=i.cloneNode(),n=128,s=256;e.width=n,e.height=s;let r=e.getContext("2d"),o=p=>64+2*Math.sin(p*zi)*Math.sin(p*Math.PI),a=p=>51*Math.sin(Math.PI*p)**.73*(1.34-.7*p),c=p=>s*.945*(1-p),l=r.createLinearGradient(0,s,0,0);l.addColorStop(0,"#788e80"),l.addColorStop(.42,"#accdcc"),l.addColorStop(.85,"#dfeca9"),l.addColorStop(1,"#ffeab1"),r.fillStyle=l,r.fillRect(0,0,n,s);let u=r.getImageData(0,0,n,s);for(let p=0;p<s;p++){let g=1-p/c(0),x=o(g);for(let h=0;h<n;h++){let f=(h-x)*2,y=(p*n+h)*4,_=(t.data[y*2%t.data.length]-216)*.48+7*Math.sin(.084*f+p*.054)+6*Math.cos(.22*p-.079*Math.abs(f))+(f<0?-17:7)-34*Math.exp(-Math.abs(f)*.081);for(let b=0;b<3;b++)u.data[y+b]+=_}}r.putImageData(u,0,0);for(let p of[-1,1])for(let g=0;g<9;g++){let x=.016+g*.096+p*.012,h=x+.187*(1-x**2),f=y=>{let v=x+(h-x)*(.61*y+.39*y*y);return[o(v)+p*a(h)*y,c(v)]};for(let y=1;y<5;y++){let v=.17*y,[_,b]=f(v),T=9*(1-x)*(1.4-v);r.beginPath(),r.moveTo(_,b),r.quadraticCurveTo(_+p*T*.44,b-6.5,_+p*T*.54,b-1.94*T),r.lineWidth=1,r.strokeStyle="#fffabe82",r.stroke()}for(let y of[1.5,0]){r.beginPath();for(let v=0;v<=8;v++){let[_,b]=f(v/8);r.lineTo(_,b+y)}r.strokeStyle=y?"#43592e54":"#fffbbddc",r.lineWidth=(y?2.2:1.6)*(1-x*.68),r.stroke()}}r.beginPath();for(let p of[1,-1])for(let g=0;g<=32;g++){let x=(p>0?g:32-g)/32;r.lineTo(o(x)+p*(1.7-1.5*x),c(x))}r.lineTo(62,s),r.lineTo(66,s),r.fillStyle="#fff3a6",r.fill();let d=r.getImageData(0,0,n,s).data;for(let p=0;p<s;p++){let g=1-p/c(0);for(let x of[1,-1]){let h=(g*26+.19*Math.sin(g*39+x)+x*.31)%1,f=g<0?1.8:a(g)*(1+.028*x*Math.sin(11*g)+.018*Math.sin(g*32+x)-.032*h);for(let y=x===1?64:63;y>=0&&y<n;y+=x){let v=(p*n+y)*4,_=f-Math.abs(y-o(g));d[v+3]=255*oa(_+.5,0,1),_<2.5&&_>-1&&(d[v]+=36,d[v+1]+=23,d[v+2]-=19)}}}let m=new Wn(d,n,s);return m.flipY=!0,m.generateMipmaps=!0,m.minFilter=Xn,m.magFilter=Mn,m.anisotropy=4,m.needsUpdate=!0,m}function Qd({gr:i,im:t,bark:e,leafMat:n,branches:s,buds:r,tops:o,surfaces:a,put:c,ball:l,moss:u,mat:d,scene:m,tmp:p}){let g=47824,x=(B=0,O=1)=>B+(O-B)*((g=g*16807%2147483647)/2147483647),h=B=>B[Math.floor(x()*B.length)];e.map=U1(i,t),e.bumpMap=e.map,e.bumpScale=.026;let f={value:new Vt(5204021)},y={value:0};e.customProgramCacheKey=()=>"bark-fissure-moss",e.onBeforeCompile=B=>{B.uniforms.barkMoss=f,B.uniforms.barkWinter=y,B.vertexShader=`varying vec3 barkPos,barkN;
`+B.vertexShader.replace("#include <project_vertex>",`barkPos=(modelMatrix*vec4(transformed,1.)).xyz;
   barkN=normalize(mat3(modelMatrix)*objectNormal);
   #include <project_vertex>`),B.fragmentShader=`varying vec3 barkPos,barkN;uniform vec3 barkMoss;uniform float barkWinter;
`+B.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
   }`)};let v=B=>{y.value=B===3?1:0,f.value.set([5204021,4152882,9140028,9675422][B])};n.map=N1(i,t),n.alphaTest=.42,n.emissive.set(1054982),n.emissiveIntensity=.25;function _(B,O,W=.014){let j=new sn(B),H=O>.55?44:O>.24?15:O>.1?10:O>.05?5:3,q=O>.55?24:O>.24?12:O>.1?8:O>.05?5:4,ot=new Bn(j,H,1,q,!1),{position:mt,uv:bt}=ot.attributes,z=[],Y=x(0,zi),st=oa(j.getLength()/(2+O*7),.17,1.3);for(let ft=0;ft<=H;ft++){let xt=ft/H,Z=j.getPointAt(xt),R=W+(O-W)*(1-xt)**1.24;for(let G=0;G<=q;G++){let K=G*zi/q,X=K+xt*.87+.094*Math.sin(xt*12+2*K+Y),et=ft*(q+1)+G,ut=.52*Math.cos(5*X+Math.sin(3*xt))+.29*Math.cos(9*X-xt*7)+.17*Math.sin(16*X+12*xt),at=Ci().fromBufferAttribute(mt,et).sub(Z).multiplyScalar(R*(1+.19*ut)).add(Z);mt.setXYZ(et,at.x,at.y,at.z),bt.setXY(et,xt*st+Y*.19,G/q+.045*Math.sin(xt*6+K+Y)+.08*xt);let dt=jd(2826268).lerp(jd(11962979),oa(.425+.406*ut+.09*Math.cos(2*K+Y+xt*8),0,1));z.push(dt.r,dt.g,dt.b)}}ot.setAttribute("color",new $t(z,3)),ot.computeVertexNormals();let rt=ot.attributes.normal;for(let ft=0;ft<=H;ft++){let xt=ft*(q+1),Z=Ci().fromBufferAttribute(rt,xt).add(Ci().fromBufferAttribute(rt,xt+q)).normalize();rt.setXYZ(xt,Z.x,Z.y,Z.z),rt.setXYZ(xt+q,Z.x,Z.y,Z.z)}return s.push(ot),j}let b=_([[-.66,.1,0],[-.28,.85,0],[-.15,1.61,-.18],[-.64,2.33,-.04],[-.63,3,.06],[.14,3.81,-.24],[.3,4.83,-.15],[-.08,5.65,.05],[.14,6.45,0],[-.23,7.04,.08]].map(B=>Ci(...B)),.71,.078);for(let B=0;B<12;B++){let O=zi*B/12+x(-.19,.19),W=x(.15,.32),j=x(1.12,2.08),H=[b.getPointAt(W)];for(let q=1;q<=6;q++){let ot=q/6,mt=b.getPointAt(.015+(W-.015)*(1-ot)**1.65);H.push(mt.add(Ks(O+.23*Math.sin(6*ot+B),j*(.37*ot+.63*ot**3),x(-.05,.06))))}_(H,x(.205,.347),.017)}let T=new tn(1,12,8);for(let B=0;B<82;B++){let O=x(0,zi),W=x(.62,1.85),j=Ks(O,W,.39-.086*W);j.x-=.5;let H=x(.041,.15);c(T,u,j,H,H*.47,H*.84,O,.12,0,h([6385992,7503953,9213534]))}_([[-1.25,.15,.25],[-.75,.72,.27],[-.46,1.36,.29],[-.72,1.97,.16],[-1.22,2.43,.24],[-1.97,2.73,.38],[-2.7,2.91,.39]].map(B=>Ci(...B)),.37,.056),_([[.36,.07,.28],[.04,.46,.32],[.09,1.14,.33],[-.25,1.86,.36],[-.51,2.49,.25],[-.3,3.16,.23],[.04,3.79,.16]].map(B=>Ci(...B)),.28,.043);let E=[[.195,-1.39,4.57,1.24,.35],[.27,1.12,4.44,.98,.17],[.32,-2.56,3.68,1.5,.43],[.34,2.46,3.51,1.42,.28],[.36,-.45,3.72,1.39,.21],[.4,3.18,3.58,1.82,.45],[.46,-1.62,3.78,1.62,.26],[.51,.42,3.08,1.12,.12],[.55,1.54,4.02,1.19,.27],[.59,-2.4,2.9,1.24,.35],[.61,2.43,2.92,1.75,.1],[.68,-.65,2.23,1.04,.35],[.71,1.06,2.44,1.26,.15],[.76,-1.75,1.96,1.25,.3],[.81,3,1.81,1.14,.47],[.85,.53,1.73,1.07,.14],[.92,1.98,1.39,.846,.11]];for(let[B,O,W,j,H]of E){let q=b.getPointAt(B),ot=[q],mt=x(-.21,.21);for(let z=1;z<=6;z++){let Y=z/6;ot.push(q.clone().add(Ks(O+mt*Math.sin(Y*5),W*Y,j*Y+H*Math.sin(Y*5)+x(-.09,.09))))}let bt=_(ot,.365-.235*B,.028);for(let z=0;z<8;z++){let Y=bt.getPointAt(.25+z*.104+x(-.018,.018)),st=O+(z%2?1:-1)*x(.59,1.47),rt=x(.48,1.16),ft=x(.32,1.04),xt=x(-.34,.34),Z=_([Y,Y.clone().add(Ks(st+xt,rt*.48,ft*.69)),Y.clone().add(Ks(st,rt,ft))],.084);for(let R=0;R<4;R++){let G=Z.getPointAt(.29+.235*R),K=G.clone().add(Ks(st+R*2.4,x(.19,.58),x(.04,.39)));_([G,G.clone().lerp(K,.53).add(Ci(0,.095,0)),K],.036,.009),r.push(K)}}}let A=new de(li(s),e);A.castShadow=A.receiveShadow=!0,m.add(A);let S=new Ee,M=[],w=[],P=[],D=[],N=4;for(let B=0;B<=N;B++){let O=B/N,W=Math.sin(Math.PI*O),j=.212*W**.72*(1.17-.43*O)+.002;for(let H=0;H<3;H++){let q=H-1,ot=j*q*(1+.06*q+.036*Math.cos(19*O+2*q));M.push(ot+.035*W,.141*W-O*O*.41-(.051*q*q+.023*Math.abs(q))*W+q*O*.078*W+.012*W*Math.sin(18*O+q)*q*q,O);let mt=(.71+.43*O)*(1-.09*q+.065*q*q);w.push(mt,mt,mt),P.push(.5+q*(.069+1.97*j),O)}if(B<N)for(let H=B*3;H<B*3+2;H++)D.push(H,H+3,H+1,H+3,H+4,H+1)}S.setAttribute("position",new $t(M,3)),S.setAttribute("color",new $t(w,3)),S.setAttribute("uv",new $t(P,2)),S.setIndex(D),S.computeVertexNormals();let F=[],L=d(16775922);for(let B of r){let O=x(0,zi),W=oa(.77+(B.y-4)*.068+B.z*.04+x(-.13,.19),.46,1.18),j=Math.floor(x(8,16)),H=x(.17,.78),q=x(.83,1.14),ot=x(-.29,.48);for(let mt=0;mt<j;mt++){let bt=O+mt*2.399+x(-.25,.25),z=q*x(.275,.652),Y=ot+x(-.62,.42),st=B.clone().add(Ks(bt,x(.008,.035),x(-.012,.019)));c(S,n,st,z*x(.68,1.29),z,z,bt,Y,x(-.62,.62)),F.push({lum:W*x(.78,1.18),mix:oa(H+x(-.31,.32),0,1)});let rt=Ci(0,-z*.41,z).applyEuler(p.rotation).add(st);a.push(rt,st.clone().lerp(rt,.58).add(Ci(0,.129,0))),mt%2===0&&o.push(rt)}x()<.47&&c(l,L,B.clone().add(Ci(0,.126,0)),.266,.069,.186,O)}return{timber:A,leaf:S,leaves:F,snow:L,trunk:b,setBarkSeason:v}}var{clamp:es,smoothstep:Ms}=Be;function tp({cam:i,camera:t,render:e,reduced:n,full:s}){let r=!1,o=0,a=!1,c=!1,l=0,u=0,d=0,m=0,p=0,g=0,x=0,h=0,f=()=>2*Math.tan(t.fov*Math.PI/360)*i.d/innerHeight,y=()=>Math.max(.31,.51-i.d*Math.sin(i.pitch));function v(){a=c=!1,p=g=d=m=0}function _(S){v(),u=S,l=performance.now(),a=c=!0,x=i.height,h=i.yaw,o=i.pitch,r=i.d>=s()*.84}function b(S,M){if(r){let F=Math.max(-.12,Math.asin(es((.51-x)/i.d,-1,1)));o=es(o+M*1.64/innerHeight,F,.91),h-=S*es(2.48/Math.min(innerWidth,innerHeight),.0022,.005);return}let w=f()/Math.max(.64,Math.cos(i.pitch)),P=-M*Math.min(w*1.035,10.4/innerHeight),D=P>0?8.26-x:x-y(),N=.44+.56*Ms(D,0,Math.abs(w*innerHeight)*.082);x=es(x+P*N,y(),8.26),h-=S*es(1.78/Math.min(innerWidth,innerHeight),.0018,.0041)*(.56+.44*Ms(i.d,1,9))}function T(S,M,w,P){c||_(w),!r&&P==="mouse"&&(M=-M);let D=es(w-u,1,85),N=Math.exp(-D/32);p=p*N+S,g=g*N+M;let F=Math.hypot(p,g)||1;S*=Ms(Math.abs(p)/F,.065,.44),M*=Ms(Math.abs(g)/F,.065,.44);let L=1-Math.exp(-D/32);d=(S*d<0?0:d)*(1-L)+L*S/D,m=(M*m<0?0:m)*(1-L)+L*M/D,u=w,b(S,M),n&&(i.height=x,i.yaw=h,i.pitch=o),e()}function E(S){if(!c)return;if(c=!1,n){v();return}let M=(1-Ms(S-u,13,63))*Ms(Math.hypot(d,m),.16,.74),w=r?(1-Ms(S-u,22,132))*Ms(Math.abs(d),.025,.25):M;d=es(d*w,-1.5,1.5),m=es(m*M,-1.65,1.65),e()}function A(S){if(!a)return;let M=es(S-l,0,46);if(l=Math.max(S,l),!c){let P=Math.exp(-M/62),D=r?320:62,N=Math.exp(-M/D);b(d*D*(1-N),m*62*(1-P)),d*=N,m*=P}let w=n?1:1-Math.exp(-M/12);i.height+=(x-i.height)*w,i.pitch+=(o-i.pitch)*(r?1-Math.exp(-M/27):w),i.yaw+=(h-i.yaw)*(r?1-Math.exp(-M/74):w),!c&&Math.abs(d)+Math.abs(m)<.002&&Math.abs(x-i.height)<15e-5&&Math.abs(h-i.yaw)<5e-5&&Math.abs(o-i.pitch)<5e-5&&(i.height=x,i.yaw=h,i.pitch=o,v())}return{begin:_,drag:T,release:E,tick:A,cancel:v,get active(){return a}}}var Ri=(...i)=>new k(...i),ii=Be.clamp,je=i=>document.getElementById(i);function ep({reduced:i,cam:t,camera:e,pointer:n,canvas:s,render:r,visit:o,fly:a,full:c,hit:l,find:u,yardLife:d,timber:m,buds:p,stop:g,busy:x}){let{occupants:h}=d,f=new $i,y=je("resident"),v=Z=>new Mt(Z.clientX,Z.clientY),_=()=>{let[Z,R]=n.values();return Z.clone().lerp(R,.5)},b=()=>{let[Z,R]=n.values();return Math.max(1,Z.distanceTo(R))};function T(Z){return f.setFromCamera({x:2*Z.x/innerWidth-1,y:1-2*Z.y/innerHeight},e),f.ray}let E=new Hn,A=Ri(),S=Ri(0,.34,1.89);function M(Z,R=!1){let G=T(Z);if(G.direction.y>0&&G.origin.y>1.8)return;let K=d.pool,X=[];for(let at of h){if(!at.root)continue;let dt=at.kind==="\u9526\u9CA4";E.center.copy(dt?S:at.point),E.radius=dt?1.45:at.h*(R?.56:.46),G.intersectSphere(E,A)&&X.push({o:at,dist:G.origin.distanceTo(A),isPool:dt})}if(!X.length)return;X.sort((at,dt)=>at.dist-dt.dist);let et=f.intersectObject(m)[0]?.distance??1/0,ut=[];for(let at of X){if(at.dist>=et)break;at.isPool&&K&&ut.push(K),at.o.root&&ut.push(at.o.root)}if(ut.length){let at=f.intersectObjects(ut,!0)[0];if(at&&at.distance<et){let dt=at.object;for(;dt.parent&&!dt.parent.isScene;)dt=dt.parent;return h.find(Yt=>Yt.root===dt||K&&dt===K&&Yt.root===h[1].root)}}if(R){for(let at of X)if(at.dist<et)return at.o}}function w(Z){let R=T(Z),G=[m];for(let dt of h)dt.root&&G.push(dt.root);d.pool&&G.push(d.pool);let X=f.intersectObjects(G,!0)[0]?.distance??1/0,et=R.intersectPlane(new kn(Ri(0,1,0),-.26),Ri());et&&Math.hypot(et.x,et.z*1.18)<4.8&&(X=Math.min(X,et.distanceTo(R.origin)));let ut=new Hn(Ri(),.41),at=Ri();for(let dt of p)ut.center.copy(dt),R.intersectSphere(ut,at)&&(X=Math.min(X,R.origin.distanceTo(at)));return R.at(Number.isFinite(X)?X:t.d,Ri())}let P=tp({cam:t,camera:e,render:r,reduced:i,full:c}),D,N=0;function F(){P.cancel(),D=null}function L(Z){if(P.tick(Z),!D)return;let R=ii(Z-D.last,0,60);D.last=Math.max(Z,D.last);let G=Math.abs(D.left)<75e-5?D.left:D.left*(1-Math.exp(-R/44));D.left-=G,q(Math.exp(G),D.p,D.dest),D.left||(D=null)}let B=-1;function O(Z){document.body.classList.toggle("quiet",Z),je("quiet").setAttribute("aria-pressed",Z),je("quiet").title=Z?"\u663E\u793A\u754C\u9762":"\u9690\u85CF\u754C\u9762",je("quiet").setAttribute("aria-label",je("quiet").title)}je("quiet").onclick=()=>O(!document.body.classList.contains("quiet")),document.addEventListener("keydown",Z=>{Z.key==="Escape"&&!document.querySelector("dialog[open]")&&O(!1)});function W(Z){if(x())return;d.ensureReady?.(),g(),B=(Z+h.length)%h.length;let{point:R,h:G,yaw:K,name:X,kind:et}=h[B];d.greet(B);let ut=et==="\u9526\u9CA4",at=et==="\u6811\u4E0A\u77E5\u4E86",dt=et==="\u591C\u5BB5\u4E13\u5EA7";document.body.dataset.mode="friend";for(let jt of document.querySelectorAll("[data-view]"))jt.setAttribute("aria-pressed","false");je("steps").hidden=!0,y.hidden=!1,je("tip").hidden=!0,je("who").textContent=X+" \xB7 "+et;let Yt=ut?Math.max(3.82,4.65/e.aspect):at?Math.max(1.68,1.85/e.aspect):dt?Math.max(1.78,1.95/e.aspect):X==="\u4E54\u4E54"?Math.max(2.35,2.45/e.aspect):Math.max(2.05,G*3.4,G*(X==="\u82CF\u5F1F"?2.74:2.62)/e.aspect);a({x:R.x,z:R.z,height:R.y,yaw:K,pitch:ut?.92:at?.12:dt?.34:X==="\u82CF\u5F1F"?.17:.204,d:Yt})}je("prev").onclick=()=>W(B-1),je("next").onclick=()=>W(B+1),je("friends").onclick=()=>W(0),je("backyard").onclick=()=>o("yard");function j(){let Z=Math.hypot(t.x,t.z),R=Math.min(1,5.45/(Z||1));t.x*=R,t.z*=R,t.height=ii(t.height,.29,8.35),t.pitch=ii(t.pitch,Math.max(-.23,Math.asin(ii((.51-t.height)/t.d,-1,1))),1.17),r()}function H(Z,R){let G=t.d*2*Math.tan(e.fov*Math.PI/360)/innerHeight,K=Ri(-Z*G,R*G,0).applyQuaternion(e.quaternion);t.x+=K.x,t.height+=K.y,t.z+=K.z,j()}function q(Z,R=new Mt(innerWidth/2,innerHeight/2),G){if(x())return;G||g();let K=Ri(t.x,t.height,t.z),X=t.d,et=G||(Z>1?w(R):Ri(0,3.14,0)),ut=ii(X/Z,.88,c()*1.18),at=Z>1?1-ut/X:Math.min(1,(ut-X)/Math.max(.1,c()-X));if(K.lerp(et,at),t.x=K.x,t.z=K.z,t.height=K.y,t.d=ut,Z<1&&X<c()){let dt=Yt=>Be.smoothstep(Yt/c(),.7,1);t.pitch=Be.lerp(t.pitch,.195,(dt(ut)-dt(X))/Math.max(1e-7,1-dt(X)))}j()}function ot(Z){let R=ii(t.d*.83,2.55,8.6)/innerHeight,G=Math.max(.31,.51-t.d*Math.sin(t.pitch));t.height=ii(t.height+Z*R,G,8.26),r()}let mt=!1;function bt(Z){mt=Z,je("tilt").setAttribute("aria-pressed",Z),je("tilt").title=Z?"\u6062\u590D\u4E0A\u4E0B\u6D4F\u89C8":"\u5207\u6362\u5230\u4FEF\u4EF0",je("tip").hidden=!1,je("tip").textContent=Z?"\u4FEF\u4EF0\u5DF2\u5F00\u542F \xB7 \u518D\u70B9\u4E00\u6B21\u6062\u590D\u4E0A\u4E0B\u6D4F\u89C8":"\u5168\u666F\u4E0A\u4E0B\u4FEF\u4EF0 \xB7 \u653E\u5927\u540E\u4E0A\u4E0B\u6D4F\u89C8"}je("tilt").onclick=()=>bt(!mt);for(let Z of document.querySelectorAll("[data-view],#reset,#friends,#backyard"))Z.addEventListener("click",()=>{mt&&bt(!1)});let z,Y=!1,st=!1,rt,ft=!1,xt=!1;return s.oncontextmenu=Z=>Z.preventDefault(),s.onpointerdown=Z=>{x()||(g(),s.setPointerCapture(Z.pointerId),z=v(Z),n.set(Z.pointerId,z),st=Z.button===2||Z.shiftKey,ft=mt||Z.altKey||Z.button===1,xt=!1,s.style.cursor="grabbing",Y=n.size===1&&!st&&Z.button===0,je("tip").hidden=!0)},s.onpointermove=Z=>{if(!n.has(Z.pointerId)){Z.pointerType==="mouse"&&!D&&!P.active&&performance.now()-N>45&&(N=performance.now(),s.style.cursor=l(Z)||M(v(Z))?"pointer":"grab");return}let R=n.get(Z.pointerId),G=v(Z),K=Z.pointerType==="touch"?12:5;if(G.distanceTo(z)>K&&(Y=!1),n.size===2){let X=b(),et=_();n.set(Z.pointerId,G);let ut=_().sub(et);Math.abs(b()-X)>.15&&q(b()/X,et),H(ut.x,ut.y)}else if(n.size===1){n.set(Z.pointerId,G);let X=G.x-R.x,et=G.y-R.y;if(st)H(X,et);else if(ft)t.yaw-=X*.0045,t.pitch+=et*.0036,j();else{if(!xt){if(z.distanceTo(G)<(Z.pointerType==="touch"?8:2)){n.set(Z.pointerId,R);return}xt=!0,Y=!1,rt=null}P.drag(X,et,Z.timeStamp,Z.pointerType)}}},s.onpointercancel=s.onlostpointercapture=Z=>{n.delete(Z.pointerId)&&(Y=!1,F(),s.style.cursor="grab")},window.addEventListener("blur",()=>{n.clear(),Y=!1,F(),s.style.cursor="grab"}),s.onpointerup=Z=>{if(!n.has(Z.pointerId)||(n.delete(Z.pointerId),n.size===1&&(z=n.values().next().value,xt=!1),n.size||(P.release(Z.timeStamp),s.style.cursor="grab"),!Y||x()||n.size))return;Y=!1;let R=v(Z),G=M(R,!0),K=l(Z);if(G&&(!K||G.point.distanceTo(e.position)<K.v.distanceTo(e.position)))return W(h.indexOf(G));if(K)return u(K);if(rt&&rt.p.distanceTo(R)<22&&performance.now()-rt.t<375){let X=w(R);rt=null,a({x:ii(X.x,-5.5,5.5),z:ii(X.z,-5.3,5.3),height:ii(X.y,.33,8.35),pitch:t.pitch,yaw:t.yaw,d:ii(t.d*.48,1.53,5.6)})}else rt={p:R,t:performance.now()}},s.onwheel=Z=>{if(Z.preventDefault(),x()||n.size)return;let R=ii(-Z.deltaY*(Z.deltaMode===1?16:Z.deltaMode===2?innerHeight:1)*.0016,-.69,.69),G=v(Z);if(R){if(i)return q(Math.exp(R),G);(!D||D.left*R<0||D.p.distanceTo(G)>42)&&(g(),D={p:G,left:0,last:performance.now(),dest:R>0?w(G):Ri(0,3.14,0)}),D.left=ii(D.left+R,-2,2),r()}},s.onkeydown=Z=>{if(x())return;if(Z.key==="Home")return o("all",2,!0);if(Z.key==="+"||Z.key==="=")return q(1.25);if(Z.key==="-")return q(.8);if(!Z.key.startsWith("Arrow"))return;g(),Z.preventDefault();let R=+(Z.key==="ArrowRight")-+(Z.key==="ArrowLeft"),G=+(Z.key==="ArrowUp")-+(Z.key==="ArrowDown");if(Z.shiftKey)return H(R*52,G*52);t.yaw+=R*.13,Z.altKey||mt?(t.pitch+=G*.08,j()):ot(G*92)},je("plus").onclick=()=>q(1.24),je("minus").onclick=()=>q(1/1.24),je("reset").onclick=()=>o("all",2,!0),{tick:L,cancel:F,get active(){return!!D||P.active}}}var $r=2*Math.PI;function np({scene:i,buds:t,trunk:e,radial:n,R:s,reduced:r}){let o=null,a=null,c=null,l=null,u=null,d=null,m=null,p=[];function g(M){let w=M;return(P=0,D=1)=>P+(D-P)*((w=w*16807%2147483647)/2147483647)}function x(){if(a)return a;let M=document.createElement("canvas");M.width=M.height=64;let w=M.getContext("2d"),P=w.createRadialGradient(32,32,0,32,32,32);for(let[D,N]of[[0,"#fffbe0"],[.16,"#ffd479e6"],[.42,"#ff9c3878"],[1,"#ff7a2000"]])P.addColorStop(D,N);return w.fillStyle=P,w.fillRect(0,0,64,64),a=new Ye(M),a}function h(){if(o)return;let M=g(1203522287),w=[];for(let N=0;N<5;N++){let F=new ps(.048,7).scale(.71,1,1).translate(0,.046,0).rotateX(.31).rotateZ(N*$r/5);w.push(F)}w.push(new ps(.022,7).translate(0,0,.014));let P=li(w);o=new Rn(P,new We({side:be,emissive:3744797}),1300);let D=new Ve;for(let N=0;N<1300;N++){let F=t[Math.floor(N/4)*173%t.length];D.position.copy(F).add(n(M(0,$r),M(.09,.33),M(.19,.396))),D.rotation.set(M(-1.45,.4),Math.atan2(F.x,F.z)+M(-1.55,1.55),M(0,$r)),D.scale.setScalar(M(.55,1.22)),D.updateMatrix(),o.setMatrixAt(N,D.matrix),o.setColorAt(N,new Vt([16775657,16110519,16771806,15059377][N%4]))}o.computeBoundingSphere(),i.add(o)}function f(){if(u)return;let M=g(903522287);c=new Ee,l=new Float32Array(330);for(let w=0;w<l.length;w+=3)n(M(0,$r),M(.86,3.83),M(.2,2.25)).toArray(l,w);c.setAttribute("position",new qe(l.slice(),3)),u=new Ro(c,new Pr({size:.112,map:x(),transparent:!0,depthWrite:!1,blending:_s})),i.add(u)}function y(){if(d)return;let M=[];for(let w=0;w<7;w++){let P=[];for(let F=1;F<=27;F++){let L=F/40,B=e.getPointAt(L),O=.078+(.71-.078)*(1-L)**1.24;P.push(B.add(n(w*$r/7+L*4+.08*Math.sin(21*L+w),O*1.024)))}let D=new Bn(new sn(P),56,.008,4,!1),N=D.attributes.uv;for(let F=0;F<N.count;F++)N.setX(F,N.getX(F)+w*.29);M.push(D)}d=new de(li(M),new Nn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying float v; void main(){v=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uTime; varying float v; void main(){float p=fract(v-uTime*.16);gl_FragColor=vec4(1.,.82,.43,.12+.82*pow(p,6.));}"})),i.add(d)}function v(){if(m)return;m=new Je;let M=[],w=new We({color:5928795,side:be}),P=new tn(1,9,4);for(let B=0;B<12;B++){let O=B*$r/12;M.push(P.clone().scale(.049,.118,.026).rotateX(B%2?.55:1).translate(0,.095,.074).rotateY(O))}let D=li(M),N=new We({color:16768960,emissive:15372090,emissiveIntensity:.68}),F=new Us(.22,.132,.066,18),L=new ds({map:x(),blending:_s,transparent:!0,depthWrite:!1});p=[];for(let B=0;B<9;B++){let O=[-.19,-1.17,-1.77,.19,1.28,1.96,2.59,3.2,3.95][B],W=new Je,j=new de(D,N),H=new de(F,w),q=new Ls(L.clone());q.position.y=.18,q.scale.setScalar(.54),W.add(j,H,q),W.position.copy(n(O,4.28,.154)),W.position.z*=.812,W.scale.setScalar(.76+B%3*.1),m.add(W),p.push(q)}i.add(m)}let _=0,b=!1,T=0,E=0;function A(M,w){E=_,_=M,b=w,T=performance.now(),M>=100&&h(),M>=500&&f(),M>=1e3&&y(),M>=2e3&&v(),u&&(u.visible=M>=500,u.material.opacity=b?.93:.59),d&&(d.visible=M>=1e3),m&&(m.visible=M>=2e3),o&&(o.count=M>=5e3?1300:M>=100?152:0,o.visible=!!o.count),S(T+950)}function S(M){let w=Math.max(0,(M-T)/1e3);if(u&&u.visible){let P=c.attributes.position;for(let D=0;D<l.length;D+=3){let N=D+M*63e-5;P.setXYZ(D/3,l[D]+.21*Math.cos(N),l[D+1]+.16*Math.sin(N*1.71),l[D+2]+.16*Math.sin(N))}P.needsUpdate=!0}if(d&&d.visible&&(d.material.uniforms.uTime.value=M*.001),m&&m.visible)for(let P=0;P<p.length;P++){let D=E>=2e3||r?1:Be.smoothstep(w-P*.112,0,.53);p[P].material.opacity=D*(b?.94:.69)*(.91+.09*Math.sin(P+M*.002))}if(o&&!r&&_>E&&_>=100){let P=E>=100?152:0,D=_>=5e3?1300:152;o.count=Math.floor(P+(D-P)*Be.smoothstep(w,0,1.35))}}return{set:A,tick:S,active:M=>!r&&(_>=500||_>=100&&M-T<1400)}}var Jr=(...i)=>new k(...i),aa=Math.PI*2,bs=i=>Math.min(1,Math.max(0,i)),ca=i=>i*i*(3-2*i);function ip(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Ye(e);return n.colorSpace=He,n}function sp({scene:i,camera:t,personal:e,mine:n,cam:s,angle:r,radius:o,radial:a,done:c,renderer:l}){let u=n.end,d=n.s,m=n.v.clone(),p=new bn().setFromEuler(new on(0,n.yaw,n.tilt,"YXZ")),g=r(m),x=a(g,1),h=a(g+Math.PI/2,1),f=document.querySelector("#ceremony"),y=f.querySelector("span"),v=4480,_=!1,b,T,E,A,S,M,w,P,D,N=null;function F(){b&&(b.position.copy(m),b.quaternion.copy(p),b.scale.setScalar(d))}function L(){_&&(P.visible=M.visible=w.visible=!1,f.hidden=!0,E.material.depthTest=!0)}function B(){if(_)return;_=!0,b=new Je,T=new Je,e.add(b),b.add(T),n.rope.visible=!1,E=n.mesh,T.add(E),E.position.set(0,-.038,.053),E.scale.set(.86,.85,1),E.rotation.set(0,0,0);let q=new Lr;q.moveTo(-.435,-.41),q.quadraticCurveTo(-.435,-.5,-.345,-.5),q.lineTo(.345,-.5),q.quadraticCurveTo(.435,-.5,.435,-.41),q.lineTo(.435,.287),q.quadraticCurveTo(.435,.344,.39,.362),q.lineTo(.079,.499),q.quadraticCurveTo(0,.53,-.079,.499),q.lineTo(-.39,.362),q.quadraticCurveTo(-.435,.344,-.435,.287),q.closePath();let ot=new Fs;ot.absarc(0,.403,.038,0,aa,!0),q.holes.push(ot);let mt=ip(256,R=>{R.fillStyle="#c38851",R.fillRect(0,0,256,256);for(let G=0;G<200;G++){R.strokeStyle=G%4?"#5031192a":"#f6dc9899",R.lineWidth=.4+G%4*.35,R.beginPath();for(let K=0;K<=256;K+=6)R.lineTo(G*1.3+2.6*Math.sin(K*.074+G*.08)+Math.sin(K*.14+G*.1),K);R.stroke()}});mt.wrapS=mt.wrapT=mn;let bt=new de(new Vo(q,{depth:.053,bevelSize:.013,bevelThickness:.012,bevelSegments:2}).translate(0,0,-.0265),new Ke({map:mt,roughness:.74,emissive:3415307}));T.add(bt);let z=new de(new Ui(.042,.007,6,18),new an({color:15384440}));z.position.set(0,.403,.045),T.add(z),F(),A=new Je,e.add(A);let Y=Jr(0,.404,.051).multiplyScalar(d).applyQuaternion(p).add(m),st=new We({color:11876646,emissive:4393223}),rt=[Y,Y.clone().lerp(u,.65).addScaledVector(x,.023)];for(let R=0;R<=16;R++){let G=R/16;rt.push(u.clone().addScaledVector(x,.039*Math.cos(G*aa*1.94)).addScaledVector(h,.04*(G-.5)).add(Jr(0,.048*Math.sin(G*aa*1.94),0)))}let ft=u.clone().addScaledVector(x,.055);rt.push(ft);for(let R of[-1,1])for(let G=1;G<=8;G++){let K=G/8;rt.push(ft.clone().addScaledVector(h,R*.071*Math.sin(K*Math.PI)).add(Jr(0,.023*Math.sin(K*aa)+.019*Math.sin(K*Math.PI),0)))}rt.push(ft.clone().addScaledVector(h,.028).add(Jr(0,-.063,0)),ft.clone().addScaledVector(h,.056).add(Jr(0,-.12,0))),S=new Bn(new sn(rt),96,.007,5,!1),A.add(new de(S,st));let xt=ip(128,R=>{let G=R.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,"#ffda7200"),G.addColorStop(.36,"#ffda7244"),G.addColorStop(.54,"#ffd785c9"),G.addColorStop(.8,"#ffcc5c35"),G.addColorStop(1,"#ffbc5500"),R.fillStyle=G,R.fillRect(0,0,128,128)});M=new Ls(new ds({map:xt,blending:_s,transparent:!0,depthWrite:!1})),M.position.copy(m).addScaledVector(x,.018),e.add(M),w=new de(new Ui(.699,.007,6,64),new an({color:16768640,transparent:!0,depthWrite:!1})),w.position.z=.02,T.add(w);let Z=new tn(1,6,4);P=new Rn(Z,new an({side:be}),34),D=new Ve;for(let R=0;R<P.count;R++)P.setColorAt(R,new Vt([16774623,16765374,15643793,16770251,16760749][R%5]));P.frustumCulled=!1,e.add(P),L()}function O(q){B();let ot={x:m.x,z:m.z,yaw:s.yaw+Math.atan2(Math.sin(g-s.yaw),Math.cos(g-s.yaw)),height:m.y+.047,pitch:.036,d:Math.max(d*4.6,d*3.82/t.aspect)};N={at:performance.now(),from:{...s},target:ot},e.visible=!0,A.visible=!1,f.hidden=!1,y.textContent="\u5FC3\u613F\u5347\u8D77",document.body.classList.add("tying"),l.shadowMap.needsUpdate=!0,q&&W()}function W(){N&&(Object.assign(s,N.target),N=null,F(),A.visible=!0,S.setDrawRange(0,1/0),L(),document.body.classList.remove("tying"),l.shadowMap.needsUpdate=!0,c())}function j(q){if(!N)return;let ot=q-N.at;if(ot>=v){W();return}let mt=ca(bs((ot-540)/1840));for(let bt of Object.keys(N.from))s[bt]=Be.lerp(N.from[bt],N.target[bt],mt);s.yaw+=Math.sin(mt*Math.PI)*.175,s.pitch+=Math.sin(mt*Math.PI)*.045}function H(q){if(!N)return;let ot=q-N.at,mt=ca(bs(ot/900)),bt=ca(bs((ot-920)/1520)),z=t.worldToLocal(m.clone()),Y=ca(bs((ot-1850)/590)),st=Be.lerp(.87,Math.max(.55,-z.z),Y),rt=Jr(st*.048*Math.sin(bt*aa),st*(-.045+.139*mt-.086*bt),-st);b.position.copy(t.localToWorld(rt.lerp(z,Y))),b.scale.setScalar(Be.lerp(.178*st*Math.min(1,t.aspect*1.65)*(.75+.25*mt),d,Y)),b.quaternion.copy(t.quaternion).slerp(p,bt),b.rotateY((1-bt)*.36*Math.sin(ot*.0036)),b.rotateZ((1-bt)*.11*Math.sin(ot*.006));let ft=bs((ot-2380)/840);A.visible=ft>0,S.setDrawRange(0,30*Math.floor(96*ca(ft))),y.textContent=ot<780?"\u5FC3\u613F\u5347\u8D77":ot<2380?"\u98DE\u5411\u679D\u5934":ot<3210?"\u7CFB\u4E0A\u7EA2\u7EF3":"\u613F\u6709\u6240\u5F52";let xt=bs((ot-3e3)/1450),Z=bs((ot-3350)/1120);if(P.visible=xt>0,P.visible){for(let R=0;R<P.count;R++){let G=bs(xt*1.28-R%6*.046),K=R*2.399,X=.056+(.3+R%11*.041)*(1-(1-G)**2);D.position.copy(m).addScaledVector(h,Math.cos(K)*X+.085*G*G).addScaledVector(x,Math.sin(K*4)*X*.54+.098),D.position.y+=Math.sin(K)*X*.72+.34*G-.57*G*G,D.rotation.set(K+G*7,G*4,K*.83-G*4),D.scale.set(.014,.034,.005).multiplyScalar(Math.sin(Math.PI*G)**.6),D.updateMatrix(),P.setMatrixAt(R,D.matrix)}P.instanceMatrix.needsUpdate=!0}w.visible=M.visible=Z>0,w.material.opacity=.86*Math.sin(Z*Math.PI),w.scale.setScalar(.82+.37*Z),M.material.opacity=.43*Math.sin(Z*Math.PI),M.scale.setScalar(d*(1.92+Z*.78))}return{ensureBuilt:B,begin:O,finish:W,before:j,after:H,get busy(){return!!N}}}function rp({scene:i,reduced:t}){let n=new Fn(1,1),s=new an({side:be,transparent:!0,opacity:.82,depthWrite:!1}),r=new Rn(n,s,64);r.frustumCulled=!1,r.visible=!1,i.add(r);let o=61907,a=(x=0,h=1)=>x+(h-x)*((o=o*16807%2147483647)/2147483647),c=Array.from({length:64},()=>({a:a(0,Math.PI*2),r:a(1.1,4.9),y0:a(1,7.6),vy:a(.18,.42),sway:a(.35,.95),phase:a(0,Math.PI*2),size:a(.048,.092),spin:a(.7,2.1)*(a()>.5?1:-1)})),l=new Ve,u=new Vt,d=[[16770795,16765404,16774633,16303055],[],[14393416,13069364,15252571,12081192],[16777215,15660538,14937847,16383231]],m=0;function p(x){m=x;let h=d[x]||[];if(r.visible=!t&&h.length>0,!!r.visible){for(let f=0;f<64;f++)u.setHex(h[f%h.length]),r.setColorAt(f,u);r.instanceColor&&(r.instanceColor.needsUpdate=!0),s.opacity=x===3?.88:.8,g(performance.now())}}function g(x){if(!r.visible||t)return;let h=x*.001,f=m===3,y=f?.72:m===2?.95:.68;for(let v=0;v<64;v++){let _=c[v],T=7.6-(7.6-_.y0+h*_.vy*y)%6.9,E=_.a+h*.08*(v%2?1:-1),A=_.r+Math.sin(h*_.sway+_.phase)*.38;l.position.set(A*Math.sin(E),T,A*Math.cos(E)),f?(l.rotation.set(h*.4+_.phase,h*.6,_.phase),l.scale.set(_.size*.72,_.size*.72,1)):m===2?(l.rotation.set(h*_.spin,h*_.spin*.7+_.phase,Math.sin(h*2+_.phase)*.8),l.scale.set(_.size*1.15,_.size*.62,1)):(l.rotation.set(h*_.spin*.6+_.phase,h*.5,Math.cos(h*1.7+_.phase)*.9),l.scale.set(_.size*.85,_.size*.58,1)),l.updateMatrix(),r.setMatrixAt(v,l.matrix)}r.instanceMatrix.needsUpdate=!0}return{setSeason:p,tick:g}}var js=(...i)=>new k(...i),su=2*Math.PI,op=2e3;function Kr(i,t,{goldRim:e=!1,size:n=256}={}){let s=n/2,r=n*.44,o=n*.375;i.clearRect(0,0,n,n),i.save(),i.fillStyle=e?"#fff7e2":"#fcf8ee",i.beginPath();for(let a=0;a<=48;a++){let c=a/48*su,l=1+.018*Math.sin(c*6+.4)+.012*Math.cos(c*11),u=s+Math.cos(c)*r*l,d=s+Math.sin(c)*r*l;a===0?i.moveTo(u,d):i.lineTo(u,d)}if(i.closePath(),i.fill(),i.lineWidth=Math.max(2,n*.014),i.strokeStyle=e?"#d6a446":"#c9b794",i.stroke(),i.beginPath(),i.arc(s,s,o,0,su),i.closePath(),i.clip(),t&&t.naturalWidth>0){let a=t.naturalWidth,c=t.naturalHeight,l=Math.min(a,c),u=(a-l)/2,d=(c-l)/2;i.drawImage(t,u,d,l,l,s-o,s-o,o*2,o*2)}else i.fillStyle="#eadfc8",i.fillRect(0,0,n,n);i.restore(),e&&(i.save(),i.beginPath(),i.arc(s,s,o+n*.01,0,su),i.lineWidth=Math.max(2.5,n*.018),i.strokeStyle="#dfb152",i.stroke(),i.restore())}function ap({surfaces:i,seats:t,scene:e,sheetTex:n,sheet:s,tiles:r,ink:o,personal:a,angle:c,radial:l,camera:u,timber:d,render:m}){let p=310844616,g=(pt=0,qt=1)=>pt+(qt-pt)*((p=p*16807%2147483647)/2147483647),x=js(0,1,0),h=new Ve,f=t.map((pt,qt)=>{let he=c(pt),ae=g(-.245,.245),me=pt.size,se=he+g(-.26,.26),ge=pt.clone().add(js(-Math.sin(ae)*.32*me,.32*me,0).applyAxisAngle(js(0,1,0),se)).add(l(se,.009));return{slot:qt,v:pt.clone(),yaw:se,tilt:ae,s:me,pin:ge,end:pt.hook.clone(),yard:!!pt.yard}}),y=new Set,v=pt=>[pt.x,pt.y,pt.z].map(qt=>Math.round(qt*10)).join("/"),_=i.filter((pt,qt)=>qt%2===0&&Math.hypot(pt.x,pt.z)>1.13);for(let pt=_.length-1;pt>0;pt--){let qt=Math.floor(g(0,pt+1));[_[pt],_[qt]]=[_[qt],_[pt]]}let b=0,T=op+1;for(let pt=f.length;pt<T;pt++){let qt,he,ae,me;for(let ce=0;ce<24;ce++){he=_[b++%_.length],ae=c(he),me=g(.11,.195),qt=he.clone().add(l(ae,.06,-g(.12,.31)));let Le=v(qt);if(!(y.has(Le)||qt.y<2.22||qt.distanceToSquared(f[0].v)<.45)){y.add(Le);break}}let se=ae+g(-.38,.38),ge=g(-.36,.36);f.push({slot:pt,v:qt,yaw:se,tilt:ge,s:me,pin:qt.clone().add(js(0,me*.29,0)),end:he.clone(),yard:!1})}let E=16,A=128,S=E*E,M=256,w=4,P=25e3,D=null,N=null,F=new Wn(new Uint8Array(4),1,1,qn);F.needsUpdate=!0;let L=null,B=null,O=null;function W(){if(D)return;D=document.createElement("canvas"),D.width=D.height=E*A,N=D.getContext("2d");let pt=new Ye(D);pt.colorSpace=He,pt.anisotropy=4,F.dispose(),F=pt,L&&(L.uniforms.customTex.value=F),B=document.createElement("canvas"),B.width=B.height=A,O=B.getContext("2d")}let j=new Map,H=new Map,q=new Map,ot=new Map,mt=new Map,bt=new Map,z=0,Y=new Fn(1,1),st=new Li(new Float32Array(T*2),2),rt=new Li(new Float32Array(T),1),ft=new Li(new Float32Array(T),1);Y.setAttribute("tileOffset",st),Y.setAttribute("customCell",rt),Y.setAttribute("isGold",ft);let xt=new an({map:n,side:be,alphaTest:.42,alphaToCoverage:!0});xt.customProgramCacheKey=()=>"wish-gallery-card",xt.onBeforeCompile=pt=>{L=pt,pt.uniforms.customTex={value:F},pt.vertexShader=`attribute vec2 tileOffset; attribute float customCell, isGold; varying vec2 vCustomUv; varying float vHasCustom, vGold, vSize;
`+pt.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
           vMapUv = (uv + tileOffset) / 6.0;
           vHasCustom = step(-0.5, customCell);
           float cc = max(customCell, 0.0);
           float cx = mod(cc, ${E}.0);
           float cy = ${E-1}.0 - floor(cc / ${E}.0);
           vCustomUv = (uv + vec2(cx, cy)) / ${E}.0;
           vGold = isGold;`).replace("#include <project_vertex>",`#include <project_vertex>
           vSize = length(instanceMatrix[0].xyz) / max(.1, -mvPosition.z);`),pt.fragmentShader=`uniform sampler2D customTex; varying vec2 vCustomUv; varying float vHasCustom, vGold, vSize;
`+pt.fragmentShader.replace("#include <map_fragment>",`vec4 inkColor = vHasCustom > 0.5 ? texture2D(customTex, vCustomUv) : texture2D(map, vMapUv);
         float closeUp = smoothstep(.024, .068, vSize);
         float paperRim = closeUp * (1. - smoothstep(.44, .86, inkColor.a));
         vec3 rimCol = vGold > 0.5 ? vec3(.95, .79, .42) : vec3(.96, .90, .78);
         inkColor.rgb = mix(inkColor.rgb, rimCol, paperRim * (vGold > 0.5 ? .72 : .42));
         inkColor.rgb *= mix(.76, 1., smoothstep(.007, .032, vSize));
         diffuseColor *= inkColor;`)};let Z=new Rn(Y,xt,T),R=new Rn(new Di,new We({color:9057318}),T),G=new Rn(new ms(1,0),new We({color:11021856}),T),K=new Rn(new ms(1,0),new We({color:14263361,emissive:4927238,emissiveIntensity:.35}),T);Z.count=R.count=G.count=K.count=0,e.add(Z,R,G,K);let X=document.createElement("canvas");X.width=X.height=256;let et=X.getContext("2d"),ut=new Ye(X);ut.colorSpace=He;let at=new an({map:ut,side:be,alphaTest:.42,alphaToCoverage:!0}),dt=new Fn(1,1),Yt=[],jt=[],U=null,C=f[0],tt=!0,ht=new Float32Array(16),_t=0,ct=0,Wt=new Map,At=new Re,Gt=js(),Ht=new $i,yt=js(),Ut=new kn,Jt=js();function Xt(pt,qt){q.has(pt)&&q.delete(pt),q.set(pt,qt),q.size>M&&q.delete(q.keys().next().value)}function Pt(pt){let qt=performance.now();if(H.has(pt)){let se=H.get(pt),ge=j.get(se);return ge&&(ge.lastUsed=qt),se}if(j.size<S){for(let se=0;se<S;se++)if(!j.has(se))return j.set(se,{url:pt,lastUsed:qt}),H.set(pt,se),se}let he=-1,ae=1/0;for(let[se,ge]of j.entries()){let ce=bt.has(ge.url),Le=ge.lastUsed+(ce?1e12:0);Le<ae&&(ae=Le,he=se)}if(he<0)return-1;let me=j.get(he);if(me){H.delete(me.url);let se=bt.get(me.url);if(se){for(let ge of se)rt.setX(ge,-1);rt.needsUpdate=!0}}return j.set(he,{url:pt,lastUsed:qt}),H.set(pt,he),he}function re(pt,qt){W();let he=Pt(pt);if(he<0)return-1;let ae=he%E*A,me=Math.floor(he/E)*A;Kr(O,qt,{goldRim:!0,size:A}),N.clearRect(ae,me,A,A),N.drawImage(B,ae,me),F.needsUpdate=!0;let se=bt.get(pt);if(se&&se.length){for(let ge of se)rt.setX(ge,he);rt.needsUpdate=!0,m()}return he}function $(pt,{priority:qt=!1,onReady:he=null}={}){if(!pt)return!1;let ae=q.get(pt);if(ae&&ae.complete&&ae.naturalWidth>0){if(Xt(pt,ae),bt.has(pt)&&!H.has(pt))re(pt,ae);else if(H.has(pt)){let ce=j.get(H.get(pt));ce&&(ce.lastUsed=performance.now())}return he&&he(ae),!0}let me=mt.get(pt);if(!qt&&me&&performance.now()-me<P)return!1;if(ot.has(pt))return he&&ot.get(pt).add(he),!0;if(!qt&&z>=w)return!1;let se=new Set;he&&se.add(he),ot.set(pt,se),z+=1;let ge=new Image;return ge.decoding="async",ge.onload=()=>{z=Math.max(0,z-1);let ce=ot.get(pt);if(ot.delete(pt),ge.naturalWidth>0&&(mt.delete(pt),Xt(pt,ge),bt.has(pt)&&re(pt,ge),ce))for(let Le of ce)Le(ge)},ge.onerror=()=>{z=Math.max(0,z-1),ot.delete(pt),mt.set(pt,performance.now())},ge.src=pt,!0}function wt(pt,qt="all",he=20){if(!jt.length||!pt)return;let ae=performance.now(),me=qt==="branch"||he<=14.5,se=me?15.5*15.5:676,ge=me?160:36,ce=[];for(let Te=0;Te<jt.length;Te++){let Qe=jt[Te],Kt=pt.distanceToSquared(Qe.v);Kt<=se&&ce.push({w:Qe,distSq:Kt})}if(!ce.length)return;ce.sort((Te,Qe)=>Te.distSq-Qe.distSq);let Le=Math.min(ce.length,ge),_e=!1;for(let Te=0;Te<Le;Te++){let{w:Qe}=ce[Te],Kt=Qe.avatar_url;if(!Kt)continue;if(H.has(Kt)){let Ge=H.get(Kt),I=j.get(Ge);I&&(I.lastUsed=ae),rt.getX(Qe._instIdx)!==Ge&&(rt.setX(Qe._instIdx,Ge),_e=!0);continue}let Ae=q.get(Kt);if(Ae&&Ae.complete&&Ae.naturalWidth>0){re(Kt,Ae);continue}if(z>=w)break;$(Kt,{priority:!1})}_e&&(rt.needsUpdate=!0,m())}function Et(pt,qt){if(!pt||!qt)return;let he=Math.max(0,Math.min(35,Number(pt.icon_idx)||0));a.userData.icon=he,a.userData.avatarUrl=pt.avatar_mode==="huya"&&pt.avatar_url?pt.avatar_url:"",pt.avatar_mode==="huya"&&pt.avatar_url?(qt.geometry=r[he],qt.material=o,$(pt.avatar_url,{priority:!0,onReady:ae=>{a.userData.avatarUrl===pt.avatar_url&&(Kr(et,ae,{goldRim:!0,size:256}),ut.needsUpdate=!0,qt.geometry=dt,qt.material=at,m())}})):(qt.geometry=r[he],qt.material=o)}function Ct(pt,qt,he){U=qt||null;let ae=U?U.id:null,me=(pt||[]).filter(_e=>_e.id!==ae);Yt=[],jt=[],bt=new Map;let se=0,ge=0,ce=new Vt(16777215),Le=new Vt(16775398);for(let _e=0;_e<me.length&&_e<T-1;_e++){let Te=me[_e],Qe=Number.isFinite(Number(Te.local_slot))?Number(Te.local_slot):(Number(Te.slot_index)||_e)%op,Kt=Math.max(1,Math.min(f.length-1,Qe+1)),Ae=f[Kt],Ge={...Te,v:Ae.v,yaw:Ae.yaw,tilt:Ae.tilt,s:Ae.s,pin:Ae.pin,end:Ae.end,_instIdx:_e};Yt.push(Ge),h.position.copy(Ae.v),h.rotation.set(0,Ae.yaw,Ae.tilt,"YXZ"),h.scale.set(Ae.s,Ae.s,1),h.updateMatrix(),Z.setMatrixAt(_e,h.matrix);let I=Te.tier==="huya"||Te.tier==="official";Z.setColorAt(_e,I?Le:ce);let J=Math.max(0,Math.min(35,Number(Te.icon_idx)||0));st.setXY(_e,J%6,5-Math.floor(J/6)),ft.setX(_e,I?1:0);let nt=-1;if(Te.avatar_mode==="huya"&&Te.avatar_url&&(jt.push(Ge),bt.has(Te.avatar_url)||bt.set(Te.avatar_url,[]),bt.get(Te.avatar_url).push(_e),H.has(Te.avatar_url))){nt=H.get(Te.avatar_url);let vt=j.get(nt);vt&&(vt.lastUsed=performance.now())}rt.setX(_e,nt);let it=Ae.pin.clone().sub(Ae.end),Q=_e<40?.011:.007;h.position.copy(Ae.pin).lerp(Ae.end,.5),h.scale.set(Q,it.length(),Q),h.quaternion.setFromUnitVectors(x,it.normalize()),h.updateMatrix(),R.setMatrixAt(_e,h.matrix),h.position.copy(Ae.pin),h.rotation.set(0,Ae.yaw,Ae.tilt,"YXZ"),h.scale.set(.017,.026,.017),h.updateMatrix(),I?K.setMatrixAt(ge++,h.matrix):G.setMatrixAt(se++,h.matrix)}Z.count=R.count=Yt.length,G.count=se,K.count=ge,Z.instanceMatrix.needsUpdate=!0,Z.instanceColor&&(Z.instanceColor.needsUpdate=!0),R.instanceMatrix.needsUpdate=!0,G.instanceMatrix.needsUpdate=!0,K.instanceMatrix.needsUpdate=!0,st.needsUpdate=!0,rt.needsUpdate=!0,ft.needsUpdate=!0;for(let _e of[Z,R,G,K])_e.count>0&&_e.computeBoundingSphere();U&&(U={...U,v:C.v,yaw:C.yaw,tilt:C.tilt,s:C.s,pin:C.pin,end:C.end,isPersonal:!0},Et(U,he)),tt=!0}function St(pt,qt){qt.clearRect(0,0,256,256);let he=Math.max(0,Math.min(35,Number(pt&&pt.icon_idx)||0)),ae=s.width/6,me=()=>{qt.drawImage(s,he%6*ae,Math.floor(he/6)*ae,ae,ae,0,0,256,256)};if(pt&&pt.avatar_mode==="huya"&&pt.avatar_url){let se=q.get(pt.avatar_url);if(se&&se.complete&&se.naturalWidth>0){Kr(qt,se,{goldRim:!0,size:256});return}me(),$(pt.avatar_url,{priority:!0,onReady:ge=>{Kr(qt,ge,{goldRim:!0,size:256})}});return}me()}let gt=48,Ot=gt*6,oe=null;function De(){oe=null}function Se(){if(oe)return oe;let pt=document.createElement("canvas");pt.width=pt.height=Ot;let qt=pt.getContext("2d");qt.drawImage(s,0,0,s.width,s.height,0,0,Ot,Ot);let he=qt.getImageData(0,0,Ot,Ot).data,ae=new Uint8Array(Ot*Ot);for(let me=0,se=3;me<ae.length;me++,se+=4)ae[me]=he[se];return oe=ae,ae}function gn(){return U?[U,...Yt]:Yt}function wn(){if(_t!==innerWidth||ct!==innerHeight)return!0;let pt=u.matrixWorld.elements;for(let qt=0;qt<16;qt++)if(Math.abs(pt[qt]-ht[qt])>1e-5)return!0;return!1}function ri(pt){let qt=gn();if(tt||wn()){Wt.clear();let ce=u.matrixWorld.elements;for(let _e=0;_e<16;_e++)ht[_e]=ce[_e];_t=innerWidth,ct=innerHeight,tt=!1,At.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse);let Le=innerHeight*u.projectionMatrix.elements[5]*.5;for(let _e of qt){let Te=_e.v;if(Gt.copy(Te).applyMatrix4(At),Gt.z>1||Gt.z<0||Math.abs(Gt.x)>1.3||Math.abs(Gt.y)>1.3)continue;let Qe=(1+Gt.x)*innerWidth*.5,Kt=(1-Gt.y)*innerHeight*.5,Ae=u.position.distanceTo(Te),Ge=Math.min(innerHeight*.66,Math.max(24,Le*_e.s*.88/Ae)),I={w:_e,x:Qe,y:Kt,depth:Ae,r:Ge};for(let J=Math.floor((Qe-Ge)/64);J<=Math.floor((Qe+Ge)/64);J++)for(let nt=Math.floor((Kt-Ge)/64);nt<=Math.floor((Kt+Ge)/64);nt++){let it=nt*4096+J;Wt.has(it)||Wt.set(it,[]),Wt.get(it).push(I)}}}let he=pt.clientX,ae=pt.clientY,me=Wt.get(Math.floor(ae/64)*4096+Math.floor(he/64));if(!me)return null;Ht.setFromCamera({x:2*he/innerWidth-1,y:1-2*ae/innerHeight},u);let se=null,ge=1/0;for(let{w:ce,x:Le,y:_e,depth:Te,r:Qe}of me){let Kt=Math.hypot(Le-he,_e-ae);if(Kt>Qe)continue;let Ae=Math.sin(ce.yaw),Ge=Math.cos(ce.yaw);if(Ut.setFromNormalAndCoplanarPoint(Jt.set(Ae,0,Ge),ce.v),!Ht.ray.intersectPlane(Ut,yt))continue;yt.sub(ce.v);let I=(yt.x*Ge-yt.z*Ae)/ce.s,J=yt.y/ce.s,nt=Math.cos(ce.tilt),it=Math.sin(ce.tilt),Q=.5+I*nt+J*it,vt=.5+I*it-J*nt,Rt=ce.avatar_mode==="huya"&&ce.avatar_url,Lt=!1;if(Rt)Lt=Math.hypot(Q-.5,vt-.5)<.46;else if(Q>=0&&vt>=0&&Q<1&&vt<1){let te=Math.max(0,Math.min(35,Number(ce.icon_idx)||0)),ie=Se(),kt=Math.floor(Q*gt)+te%6*gt+(Math.floor(vt*gt)+Math.floor(te/6)*gt)*Ot;Lt=ie[kt]>109}if(!Lt&&Kt>(pt.pointerType==="touch"?24:8))continue;let Ft=Lt?Te:100+Kt+Te*.07;Ft<ge&&(se=ce,ge=Ft)}if(se&&pt.type==="pointerup"){let ce=u.position.distanceTo(se.v),Le=Math.hypot(u.position.x,u.position.z);if(ce>Math.max(1.5,Le-2.6)&&(Ht.set(u.position,yt.subVectors(se.v,u.position).normalize()),Ht.far=ce-.14,Ht.intersectObject(d).length))return null}return se}return{setWishes:Ct,pumpVisibleAvatars:wt,previewPortrait:St,lookup:ri,invalidateAlphaMask:De,allActiveWishes:gn,get personalWish(){return U},material:xt,personalPhotoMat:at,get drawn(){return Z.count+(a.visible?1:0)},get atlasUsed(){return j.size}}}var zt=i=>document.querySelector(i),Dn=(...i)=>new k(...i),ru=i=>new Vt(i),Lb=2*Math.PI,ou=Be.clamp,cp=["\u4E07\u4E8B\u80DC\u610F","\u5E73\u5B89\u559C\u4E50","\u5FC3\u60F3\u4E8B\u6210","\u5C71\u6D77\u76F8\u9022","\u6240\u613F\u7686\u6210","\u4E00\u5207\u987A\u5229","\u5C81\u5C81\u5E38\u5B89","\u597D\u4E8B\u53D1\u751F"],_l=27139,si=(i=0,t=1)=>i+(t-i)*((_l=_l*16807%2147483647)/2147483647),F1=i=>i[Math.floor(Math.random()*i.length)],di=(i,t,e=0)=>Dn(t*Math.sin(i),e,t*Math.cos(i));function lp(){let i=new Date(Date.now()+288e5);return{year:i.getUTCFullYear(),month:i.getUTCMonth()+1,hour:i.getUTCHours()}}function B1(i){return i>=3&&i<=5?0:i>=6&&i<=8?1:i>=9&&i<=11?2:3}function hp(i){try{let t=localStorage.getItem("nn-home-theme");if(t==="dark")return 3;if(t==="light")return 1}catch{}return i>=5&&i<=8?0:i>=9&&i<=16?1:i>=17&&i<=19?2:3}async function O1(){window.NNMemberUI&&typeof window.NNMemberUI.init=="function"&&window.NNMemberUI.init({mount:"#memberNavSlot"});let i=zt("#wtChromeTop");typeof ResizeObserver=="function"&&i&&new ResizeObserver(V=>{let lt=V[0]?.contentRect,Tt=Math.ceil(lt?lt.height:i.getBoundingClientRect().height);document.body.style.setProperty("--wt-top",`${Math.max(44,Tt)}px`)}).observe(i);let t=innerWidth<760||matchMedia("(pointer: coarse)").matches,e=zt("#atlas"),n=zt("#bg"),s=zt("#moon"),r=zt("#steps"),o=zt("#level"),a=zt("#up"),c=zt("#down"),l=zt("#tip"),u=zt("#resident"),d=zt("#spin"),m=zt("#subtitle"),p=zt("#hang"),g=zt("#meet"),x=zt("#loading"),h=new Eo,f=new yn(36,1,.045,100),y=zt("#tree"),v=new pl({canvas:y,alpha:!0,antialias:!0,powerPreference:"high-performance"});v.debug.checkShaderErrors=!1;let _=new qo(16776175,14470083,1.84),b=new Fr(16773587,1.76),T=new Fr(16774357,.76),E=new Yo(16757852,0,12.5,1.45);b.position.set(-6,10,6),T.position.set(3,4,-6),E.position.set(0,2.35,.55),h.add(_,b,T,E),v.shadowMap.enabled=!t,t||(v.shadowMap.type=$o,v.shadowMap.autoUpdate=!1,v.shadowMap.needsUpdate=!0,b.castShadow=!0,b.target.position.set(0,3.7,0),h.add(b.target),b.shadow.mapSize.set(1024,1024),b.shadow.bias=-24e-5,b.shadow.normalBias=.012,Object.assign(b.shadow.camera,{left:-6.35,right:6.35,bottom:-5.65,top:5.65,near:.1,far:22}),b.shadow.camera.updateProjectionMatrix());let A=(V,lt={})=>new We({color:V,...lt}),S=new Lo(1,0),M=new Di,w=new Ve,P=new Map;function D(V,lt,Tt,It,Nt=It,ne=It,le=0,ke=0,vn=0,An=16777215){P.has(lt)||P.set(lt,new Map);let to=P.get(lt);to.has(V)||to.set(V,[]),w.position.copy(Tt),w.rotation.set(ke,le,vn,"YXZ"),w.scale.set(It,Nt,ne),w.updateMatrix(),to.get(V).push([w.matrix.clone(),ru(An)])}function N(V,lt,Tt,It,Nt){let ne=lt.clone().sub(V),le=new on().setFromQuaternion(new bn().setFromUnitVectors(Dn(0,1,0),ne.clone().normalize()),"YXZ");D(M,It,V.clone().lerp(lt,.5),Tt,ne.length(),Tt,le.y,le.x,le.z,Nt)}let F=document.createElement("canvas");F.width=F.height=256;let L=F.getContext("2d"),B=L.createImageData(256,256);for(let V=0;V<B.data.length;V+=4){let lt=si(180,255);B.data.set([lt,lt,lt,255],V)}L.putImageData(B,0,0);let O=new Ye(F);O.wrapS=O.wrapT=mn;let W=t?new We({vertexColors:!0,map:O}):new Ke({vertexColors:!0,map:O,roughness:.9}),j=A(16777215,{side:be,vertexColors:!0,map:O}),H=A(16777215,{flatShading:!0,map:O}),q=A(16777215,{map:O,side:be}),ot=[],mt=[],bt=[],z=[],{timber:Y,leaf:st,leaves:rt,snow:ft,trunk:xt,setBarkSeason:Z}=Qd({gr:F,im:B,bark:W,leafMat:j,branches:ot,buds:mt,tops:bt,surfaces:z,put:D,ball:S,moss:q,mat:A,scene:h,tmp:w}),R=Kd(j,q),G=Jd({scene:h,put:D,green:R.green,ball:S,isMobile:t});_l=30691025;let K=[];for(let[V,lt]of[[1.47,3.05]]){let Tt;for(let It=0;It<=Math.ceil(lt*3.28);It++){let Nt=di(V+It*.3,4.08,.75);if(Nt.z*=.82,D(M,H,Nt.clone().add(Dn(0,-.21,0)),.078,.701,.069,It*.3,0,si(-.09,.09),6901045),Tt){for(let ne of[0,-.25])N(Tt.clone().add(Dn(0,ne,0)),Nt.clone().add(Dn(0,ne,0)),.055,H,7953219);for(let ne of[.18,.5,.84])si()>.25&&K.push(Tt.clone().lerp(Nt,ne))}Tt=Nt}}let X=document.createElement("canvas");X.width=X.height=128;let et=X.getContext("2d"),ut=et.createRadialGradient(64,64,0,64,64,64);ut.addColorStop(0,"#211810ac"),ut.addColorStop(.61,"#493a2d66"),ut.addColorStop(1,"#453d3300"),et.fillStyle=ut,et.fillRect(0,0,128,128);let at=new Ye(X),dt=new de(new Fn(13,11),new an({map:at,transparent:!0,depthWrite:!1}));dt.rotation.x=-Math.PI/2,dt.position.y=-.46,h.add(dt);let Yt=A(9453617),jt=A(12863269,{emissive:6625288}),U=A(12486726),C=V=>Math.atan2(V.x,V.z),tt=V=>Math.hypot(V.x,V.z),ht=bt.filter(V=>tt(V)>1.1).sort((V,lt)=>tt(lt)-tt(V)),_t=new Map;for(let V of z){let lt=Math.floor(V.y*2),Tt=_t.get(lt);Tt||(Tt=[],_t.set(lt,Tt)),Tt.push(V)}let ct=[];for(let V of ht){let lt=C(V),Tt=tt(V);if(ct.some(Jn=>Math.abs(Jn.y-V.y)<.285&&Math.abs(Math.sin((C(Jn)-lt)*.5))*Tt*2<.285&&tt(Jn)>Tt+.6)||si()<.09+.08*Math.cos(V.y*6+lt*9))continue;let It=V.clone().add(di(lt,.12,-si(.165,.385))),Nt=si(.202,.389)*(si()<.112?1.32:1);if(ct.some(Jn=>Jn.distanceTo(It)<.42*(Jn.size+Nt)+.014||Math.hypot(Jn.y-It.y,Math.sin((C(Jn)-lt)/2)*Tt*2)<(Jn.size+Nt)*.336))continue;let ne=0,le=Math.sin(lt),ke=Math.cos(lt),vn=.17+Nt*.42,An=.15+Nt*.43,to=Math.floor((It.y-vn)*2),bp=Math.floor((It.y+vn)*2);for(let Jn=to;Jn<=bp;Jn++){let Tl=_t.get(Jn);if(Tl)for(let Al=0;Al<Tl.length;Al++){let eo=Tl[Al];Math.abs(eo.y-It.y)>vn||Math.abs(eo.x*ke-eo.z*le)>An||(ne=Math.max(ne,eo.x*le+eo.z*ke-Tt+.085))}}ne>.7||(It.add(di(lt,Math.max(0,ne-.066))),It.size=Nt,It.hook=V,ct.push(It))}ct.sort((V,lt)=>Math.hypot(V.x+.79,V.y-3.67)-V.z*.85-(Math.hypot(lt.x+.79,lt.y-3.67)-lt.z*.85));for(let V of K){let lt=V.clone().add(di(C(V),.084,-si(.143,.253)));lt.hook=V,lt.size=si(.205,.319),lt.yard=!0,ct.push(lt)}let Wt=[[11,228,430,624,827,1031,1237],[8,228,426,624,827,1025,1240],[11,219,421,621,824,1034,1240],[12,214,434,614,829,1032,1244],[11,212,430,624,821,1029,1242],[11,217,420,618,823,1035,1243]],At=[10,222,435,637,842,1041,1246],Gt=[],Ht=t?170:256,yt=Math.round(Ht*(9/256)),Ut=Ht-yt*2,Jt=document.createElement("canvas");Jt.width=Jt.height=Ht*6;let Xt=Jt.getContext("2d"),Pt=!1;for(let V=0;V<36;V++){let lt=V%6,Tt=Math.floor(V/6),It=new Fn(1,1),Nt=It.attributes.uv;for(let ne=0;ne<4;ne++)Nt.setXY(ne,(lt+Nt.getX(ne))/6,1-(Tt+1-Nt.getY(ne))/6);Gt.push(It)}let re=new Ye(Jt);re.colorSpace=He,re.anisotropy=t?2:4;function $(){if(Pt||!e.complete||!e.naturalWidth)return!1;Pt=!0;let V=e.naturalWidth/1254,lt=e.naturalHeight/1254;Xt.clearRect(0,0,Jt.width,Jt.height);for(let Tt=0;Tt<36;Tt++){let It=Tt%6,Nt=Math.floor(Tt/6),ne=Wt[Nt],le=At;Xt.drawImage(e,ne[It]*V,le[Nt]*lt,(ne[It+1]-ne[It])*V,(le[Nt+1]-le[Nt])*lt,Ht*It+yt,Ht*Nt+yt,Ut,Ut)}return re.needsUpdate=!0,!0}$();let wt=new an({map:re,side:be,alphaTest:.42,alphaToCoverage:!0}),Et=new Je;h.add(Et);let Ct=ct[0],St=C(Ct),gt=Ct.hook;Ct.add(di(St,.46,-.04)),Ct.size=.343,Ct.hook=Ct.clone().add(Dn(0,.355,0));let Ot=di(St+Math.PI/2,1),oe=gt.clone().addScaledVector(Ot,-.38).add(Dn(0,.25,0)),De=Ct.hook.clone().addScaledVector(Ot,-.18).add(Dn(0,.028,0));N(gt,oe,.069,H,5455149),N(oe,De,.054,H,7031349),N(De,Ct.hook,.048,H,6833459),N(Ct.hook,Ct.hook.clone().addScaledVector(Ot,.31).add(Dn(0,.088,0)),.039,H,7359542);for(let V=0;V<7;V++){let lt=Ct.hook.clone().addScaledVector(Ot,V%2?.27:-.31).add(Dn(0,.07,0));D(st,j,lt,.276,.24,.31,V*2.38,-.63,V*.45),rt.push({lum:1.13,mix:.48})}for(let V=1;V<ct.length;V++){let lt=ct[V];if(!lt.yard&&tt(lt)-tt(lt.hook)>.24){let Tt=C(lt),It=lt.hook.clone(),Nt=lt.hook.clone().add(di(Tt,tt(lt)-tt(lt.hook)-.084,.02)),ne=Nt.clone().sub(It),le=C(ne),ke=It.clone().lerp(Nt,.54).add(Dn(0,.097,0));N(lt.hook,ke,.021,H,6375217),N(ke,Nt,.016,H,6375217);for(let vn of[-1,1]){let An=Math.min(.44,ne.length()*.71+.094);D(st,j,ke,An,An,An,le+vn*.6,-.16,vn*.36),rt.push({lum:.91,mix:.58})}lt.hook=Nt}if(V%13===3){let Tt=lt.hook.clone().add(Dn(.19,.085,.08));D(S,jt,Tt,.108,.127,.108);for(let It of[-.12,.12])D(M,U,Tt.clone().add(Dn(0,It,0)),.084,.032,.084)}}let Se=si(-.2,.2),gn=St+si(-.18,.18),wn=Ct.clone().add(Dn(-Math.sin(Se)*.32*Ct.size,.32*Ct.size,0).applyAxisAngle(Dn(0,1,0),gn)).add(di(gn,.009)),ri=new de(Gt[0],wt);ri.position.copy(Ct),ri.scale.set(Ct.size,Ct.size,1),ri.rotation.set(0,gn,Se,"YXZ"),ri.castShadow=!0,Et.add(ri);let pt=new de(M,Yt),qt=wn.clone().sub(Ct.hook);pt.position.copy(wn).lerp(Ct.hook,.5),pt.scale.set(.014,qt.length(),.014),pt.quaternion.setFromUnitVectors(Dn(0,1,0),qt.normalize()),Et.add(pt),Et.visible=!1;let he={v:Ct,yaw:gn,tilt:Se,s:Ct.size,mesh:ri,rope:pt,pin:wn,end:Ct.hook},ae=new Map,me=[];function se(){for(let[V,lt]of P){let Tt=ae.get(V);Tt||(Tt=[],ae.set(V,Tt));let It=!t&&!V.transparent&&!V.userData?.noShadow&&V===j;for(let[Nt,ne]of lt){let le=new Rn(Nt,V,ne.length);ne.forEach(([ke,vn],An)=>{le.setMatrixAt(An,ke),le.setColorAt(An,vn)}),It&&(le.castShadow=!0),t||(le.receiveShadow=!0),h.add(le),Tt.push(le),Nt===st&&me.push(le)}}P.clear()}let ge=[],ce=Yd({scene:h,put:D,flushBatches:se,leaf:st,grass:G,timber:Y,moss:q,R:si,trunk:xt,isMobile:t,onReady:()=>{ge=ce.occupants.filter(V=>typeof V.ensureFuzz=="function").map(V=>({ensureFuzz:V.ensureFuzz,layers:null,point:V.point,h:V.h}));for(let V of ae.get(ce.pondBlossom)||[])V.visible=dn!==3;v.shadowMap.needsUpdate=!0,kt()}});_l=1203522287;let Le=matchMedia("(prefers-reduced-motion:reduce)").matches,_e=np({scene:h,buds:mt,trunk:xt,radial:di,R:si,reduced:Le}),Te=rp({scene:h,reduced:Le});se();let Qe=st.clone();Qe.setIndex([0,6,2,6,8,2,6,12,8,12,14,8]);let Kt={x:0,z:0,yaw:0,pitch:.195,height:3.14,d:1},Ae=new Map,Ge,I="all",J,nt=0,it=!1,Q=0,vt=!1,Rt=null,Lt=2,Ft=[2.86,3.82,4.79,5.76,6.67,7.36],te=()=>Math.max(20.05,19.05/f.aspect),ie=(V,lt=Lt)=>V==="all"?{x:0,z:0,height:3.14,pitch:.195,d:te()}:V==="yard"?{x:0,z:1.11,height:.71,pitch:.425,d:Math.max(10.72,13.95/f.aspect)}:{x:0,z:0,height:Ft[lt],pitch:.055,d:[4.1,4.32,4.12,3.46,2.85,2.15][lt]+Math.max(4.13,2.46/f.aspect)};function kt(){!nt&&!document.hidden&&(nt=requestAnimationFrame(fp))}let Qt=ap({surfaces:z,seats:ct,scene:h,sheetTex:re,sheet:Jt,tiles:Gt,ink:wt,personal:Et,angle:C,radial:di,camera:f,timber:Y,render:kt}),Ie=lp(),Fe=Ie.year,ve=Fe,Me=1,ee=0,Zt={year:Fe,current_year:Fe,years:[Fe],tree_no:1,tree_count:1,tree_capacity:2e3,official_count:0,year_real_count:0,year_total_count:0,real_count:0,total_count:0,wishes:[],me:null,viewer:{logged_in:!1,huya_bound:!1,has_huya_avatar:!1,huya_nick:"",display_name:"",resident_no:"",me_avatar_url:""}},we=0,un=zt("#season"),oi=zt("#time"),fn=zt("#fest");un.selectedIndex=B1(Ie.month),oi.selectedIndex=hp(Ie.hour),fn.selectedIndex=0;let dn=un.selectedIndex,Pe=oi.selectedIndex,xn=fn.selectedIndex;function Tn(){v.shadowMap.needsUpdate=!0,dn=un.selectedIndex,Pe=oi.selectedIndex,xn=fn.selectedIndex;let V=Pe===3;_e.set(Zt.total_count||0,V),Te.setSeason(dn),G.userData.setSeason?.(dn),ce.setPondSeason?.(dn),Z?.(dn),q.color.set([16777215,13232322,14200424,13095636][dn]);for(let It of ae.get(ce.pondBlossom)||[])It.visible=dn!==3;for(let It of ae.get(G.userData.blooms)||[])It.visible=dn!==3||It.geometry.type==="CylinderGeometry";document.body.dataset.phase=String(Pe),document.documentElement.classList.toggle("night",V);let lt=[[3234113,11848054],[2444857,8823898],[9523507,14986576],[6056291,12108210]][dn],Tt=ae.get(j)[0];rt.forEach(({lum:It,mix:Nt},ne)=>Tt.setColorAt(ne,ru(lt[0]).lerp(ru(lt[1]),Nt).multiplyScalar(It))),Tt.instanceColor.needsUpdate=!0;for(let It of[ft,jt,U])for(let Nt of ae.get(It)||[])Nt.visible=It===ft?dn===3:xn===1;s.hidden=xn!==2,_.intensity=V?.96:1.44,_.color.set([16775911,14807551,16770515,9089771][Pe]),b.color.set([16768420,16773330,16761737,10404085][Pe]),b.intensity=V?.95:2.24,T.intensity=V?2.05:1.34,T.color.set(V?10801407:16770490),E.intensity=V?xn===1?4.2:3.1:Pe===2?.85:0,wt.color.set(V?16771003:16776696),Qt.material.color.copy(wt.color),Qt.personalPhotoMat.color.copy(wt.color),kt()}function _n(){let V=Kt.d;for(let lt of me)V>14.5?lt.geometry=Qe:V<13.8&&(lt.geometry=st);for(let lt of ge){let Tt=lt.h*innerHeight/f.position.distanceTo(lt.point);if(!lt.layers){if(Tt<=115)continue;lt.layers=lt.ensureFuzz()||[]}for(let It of lt.layers)It.visible=Tt>(It.visible?105:115)}}let Ue=sp({scene:h,camera:f,personal:Et,mine:he,cam:Kt,angle:C,radius:tt,radial:di,renderer:v,done:()=>{Qt.personalWish&&xu(Qt.personalWish),kt()}});function Qs(){for(let V of document.querySelectorAll("[data-view]"))V.setAttribute("aria-pressed",String(V.dataset.view===I));document.body.dataset.mode=I,zt("#steps").hidden=I!=="branch",pi(),zt("#tip").textContent=I==="yard"?"\u8F7B\u70B9\u4F19\u4F34\u6216\u5F69\u86CB\u9760\u8FD1\u770B \xB7 \u53CC\u6307\u79FB\u52A8\u89C6\u91CE":I==="all"?"\u5DE6\u53F3\u65CB\u8F6C \xB7 \u4E0A\u4E0B\u4FEF\u4EF0 \xB7 \u653E\u5927\u540E\u4E0A\u4E0B\u6D4F\u89C8":matchMedia("(pointer: fine)").matches?"\u9F20\u6807\u4E0B\u62C9\u770B\u6811\u9876 \xB7 \u4E0A\u63A8\u770B\u6811\u6839":"\u4E0A\u5212\u770B\u6811\u9876 \xB7 \u4E0B\u5212\u770B\u6811\u6839"}function pi(){zt("#level").textContent="\u7B2C "+(Lt+1)+" \u5C42",zt("#up").disabled=Lt===Ft.length-1,zt("#down").disabled=!Lt}let au=window.treeStats={frames:0},cu=NaN,lu=NaN,up=t?50:30;function fp(V){nt=0;let lt=Ge?.active,Tt=Zn.open||$n.open;if(Tt&&!Ue.busy&&!J)return;if(!lt&&!J&&!Ue.busy&&!it&&!Le&&V-Q<up&&!Ae.size){kt();return}Ge?.tick(V),_e.tick(V),Te.tick(V);let It=!Le&&I!=="branch"&&Kt.d<16&&Kt.height<3.6;ce.tick(Le?0:V,Pe,It),R.update(V,dn,Le);let Nt=Math.min(.08,(V-Q)/1e3);if(Q=V,Ue.busy)Ue.before(V);else if(J){let le=J,ke=ou((V-le.start)/le.duration,0,1),vn=ke*ke*(3-2*ke);for(let An of Object.keys(le.target))Kt[An]=Be.lerp(le.from[An],le.target[An],vn);ke===1&&(J=null,le.done&&le.done())}else it&&!Tt&&(Kt.yaw+=Nt*.082);if(I==="branch"&&!J&&!Rt&&!Ue.busy&&!r.hidden){let le=Ft.reduce((ke,vn,An)=>Math.abs(vn-Kt.height)<Math.abs(Ft[ke]-Kt.height)?An:ke,0);le!==Lt&&(Lt=le,pi())}let ne=di(Kt.yaw,Kt.d*Math.cos(Kt.pitch),Kt.height+Kt.d*Math.sin(Kt.pitch));ne.x+=Kt.x,ne.z+=Kt.z,ne.y=Math.max(.49,ne.y),f.position.copy(ne),f.lookAt(Kt.x,Kt.height,Kt.z),f.updateMatrixWorld(),(Math.abs(Kt.yaw-cu)>1e-4||Math.abs(Kt.pitch-lu)>1e-4)&&(cu=Kt.yaw,lu=Kt.pitch,n.style.transform=`translate3d(${(-18*Math.sin(Kt.yaw)).toFixed(2)}px,${((Kt.pitch-.118)*15).toFixed(2)}px,0)`),Ue.after(V),_n(),V-ee>240&&(ee=V,Qt.pumpVisibleAvatars(f.position,I,Kt.d)),v.render(h,f),Object.assign(au,{frames:au.frames+1,calls:v.info.render.calls,triangles:v.info.render.triangles,total:Zt.year_total_count??Zt.total_count,treeNo:Me,treeCount:Zt.tree_count||1,atlasUsed:Qt.atlasUsed,drawn:Qt.drawn,courtyardReady:ce.ready,yaw:Kt.yaw,pose:{...Kt}}),(Ge?.active||Ue.busy||J||(it||!Le)&&!(Zn.open||$n.open))&&kt()}function tr(){Ge?.cancel(),J=null,Rt=null,hu(!1)}function hu(V){V&&Ge?.cancel(),it=V,d.setAttribute("aria-pressed",String(V)),d.title=V?"\u6682\u505C\u65CB\u8F6C":"\u81EA\u52A8\u65CB\u8F6C",kt()}function jr(V,lt){Ge?.cancel(),vt=!0;let Tt=V.yaw-Kt.yaw;Number.isFinite(Tt)&&(V.yaw=Kt.yaw+Math.atan2(Math.sin(Tt),Math.cos(Tt))),J={target:V,from:{...Kt},done:lt,start:performance.now(),duration:Le?1:520},kt()}function la(V,lt=Lt,Tt=!1){V==="yard"&&ce.ensureReady(),ns=null,tr(),I=V,Lt=ou(lt,0,Ft.length-1),Qs(),jr({...ie(I),yaw:Tt||V==="yard"?0:Kt.yaw},()=>{vt=!1}),u.hidden=!0,l.hidden=!1}function uu(){v.setPixelRatio(Math.min(devicePixelRatio,t?1.35:1.75)),v.setSize(innerWidth,innerHeight,!1),f.aspect=innerWidth/innerHeight,f.updateProjectionMatrix(),!vt&&!J&&!Rt&&!Ue.busy&&Object.assign(Kt,ie(I)),kt()}let ns=null,Zn=zt("#card"),$n=zt("#edit"),fu=zt("#cardBadges"),er=zt("#composeIdentity"),du=zt("#composeErr"),vl=zt("#composeHint"),dp=zt("#huyaChoiceWrap"),pu=zt("#huyaChoiceBtn"),pp=zt("#huyaPreviewCanvas"),mi=zt("#nick"),mu=zt("#message"),yl=zt("#kind"),Ml=zt("#submitWishBtn"),nr=zt("#year"),ir=zt("#treeNo"),mp=zt("#treeSep");for(let V of cp)yl.add(new Option(V));let ha=0,Ss="preset",bl=!1,ua=!1;function fa(){pu.setAttribute("aria-pressed",String(Ss==="huya"));for(let[V,lt]of[...zt("#picker").children].entries())lt.setAttribute("aria-pressed",String(Ss==="preset"&&ha===V))}function gu(){if(ua||!Pt&&!$())return;ua=!0;let V=document.createDocumentFragment(),lt=Jt.width/6;for(let Tt=0;Tt<36;Tt++){let It=document.createElement("button");It.type="button",It.title="\u624B\u7ED8\u7EB8\u7247 "+(Tt+1);let Nt=document.createElement("canvas");Nt.width=Nt.height=64,Nt.getContext("2d").drawImage(Jt,Tt%6*lt,Math.floor(Tt/6)*lt,lt,lt,0,0,64,64),It.append(Nt),It.onclick=()=>{Ss="preset",ha=Tt,fa()},V.append(It)}zt("#picker").append(V),fa()}pu.onclick=()=>{Zt.viewer.has_huya_avatar&&(Ss="huya",fa())};function gp(V){fu.textContent="";let lt=(Tt,It)=>{let Nt=document.createElement("span");Nt.className="wt-badge "+It,Nt.textContent=Tt,fu.append(Nt)};V.tier==="official"?lt("\u725B\u725B\u5B87\u5B99\u4E3B\u64AD\u795D\u613F","is-gold"):V.tier==="huya"?(lt("\u864E\u7259\u8BA4\u8BC1\u6C34\u53CB","is-gold"),V.resident_no&&lt(V.resident_no,"is-soft"),V.home_star&&V.home_star.name&&lt("\u4E3B\u661F \xB7 "+V.home_star.name.replace(/【牛牛】/g,""),"is-star")):V.tier==="member"?lt("\u725B\u725B\u5C45\u6C11"+(V.resident_no?" \xB7 "+V.resident_no:""),"is-member"):lt("\u8DEF\u8FC7\u6C34\u53CB","is-soft")}function xu(V){if(!V||$n.open||Zn.open)return;let lt=zt("#portrait").getContext("2d");Qt.previewPortrait(V,lt),zt("#card h2").textContent=V.title||cp[V.title_idx||0],zt("#card p").textContent=V.message,zt("#author").textContent=V.nick,gp(V);let Tt=!!(Zt.me&&V.id===Zt.me.id),It=(Zt.tree_count||1)>1?` \xB7 \u7B2C ${V.tree_no||Me} \u68F5\u6811`:"";zt("#number").textContent=V.code+It+" \xB7 "+(Tt?"\u6211\u7684\u5FC3\u613F":V.is_official?"\u5B98\u65B9\u795D\u613F":"\u6C34\u53CB\u5FC3\u613F");let Nt=Tt&&ve===Zt.current_year;zt("#rewrite").hidden=!Nt,zt("#replay").hidden=!Tt,zt("#again").hidden=Qt.allActiveWishes().length<=1,Zn.showModal()}function Qr(V){if(!V)return;ns||(ns={...Kt}),tr(),Rt=V,zt("#tip").hidden=!0;let lt=V.v;jr({x:lt.x,z:lt.z,height:lt.y,pitch:0,yaw:C(lt),d:Math.max(1.16,.81/f.aspect)},()=>{Rt===V&&xu(V)})}function _u(){let V=Qt.allActiveWishes().filter(lt=>lt!==Rt);V.length&&Qr(F1(V))}function vu(){Rt=null,zt("#tip").hidden=!zt("#resident").hidden;let V=ns||ie(I);ns=null,jr(V)}function yu(){Zn.close(),vu()}function Mu(V=!1){tr(),Rt=Qt.personalWish,zt("#tip").hidden=!0,Ue.begin(Le&&!V),kt()}zt("#skip").onclick=()=>Ue.finish(),zt("#replay").onclick=()=>{Zn.close(),Mu(!0)},document.addEventListener("keydown",V=>{Ue.busy&&V.key==="Escape"&&(V.preventDefault(),Ue.finish())});function da(V){du.textContent=V||"",du.hidden=!V}function xp(){let V=Zt.viewer.me_avatar_url;if(!V)return;let lt=pp.getContext("2d"),Tt=new Image;Tt.decoding="async",Tt.onload=()=>Kr(lt,Tt,{goldRim:!0,size:128}),Tt.src=V}function _p(V){er.textContent="",er.className="wt-id-banner "+(V.huya_bound?"is-huya":V.logged_in?"is-member":"is-guest");let lt=document.createElement("div");lt.className="wt-id-copy";let Tt=document.createElement("strong"),It=document.createElement("span");if(lt.append(Tt,It),er.append(lt),V.huya_bound){let Nt=V.huya_nick||V.display_name||"\u864E\u7259\u8BA4\u8BC1\u6C34\u53CB";Tt.textContent="\u864E\u7259\u8BA4\u8BC1\u6C34\u53CB \xB7 "+Nt+(V.resident_no?" \xB7 "+V.resident_no:""),It.textContent=V.has_huya_avatar?"\u7F72\u540D\u5DF2\u540C\u6B65\u864E\u7259\u6635\u79F0\uFF0C\u9ED8\u8BA4\u542F\u7528\u771F\u5B9E\u5934\u50CF\u4E0E\u91D1\u8FB9\u724C\uFF0C\u4E5F\u53EF\u6539\u9009\u624B\u7ED8\u7EB8\u7247\u3002":"\u7F72\u540D\u5DF2\u540C\u6B65\u864E\u7259\u6635\u79F0\uFF0C\u5DF2\u5F00\u542F\u8BA4\u8BC1\u91D1\u8FB9\u4E0E\u8DE8\u8BBE\u5907\u4E91\u7AEF\u4FDD\u5B58\u3002";let ne=document.createElement("span");ne.className="wt-id-tag",ne.textContent="\u5DF2\u8BA4\u8BC1",er.append(ne)}else if(V.logged_in){Tt.textContent="\u725B\u725B\u5C45\u6C11"+(V.resident_no?" \xB7 "+V.resident_no:""),It.textContent="\u5DF2\u5F00\u542F\u8DE8\u8BBE\u5907\u4E91\u7AEF\u4FDD\u5B58\uFF0C\u7ED1\u5B9A\u864E\u7259\u53EF\u89E3\u9501\u771F\u5B9E\u5934\u50CF\u4E0E\u8BA4\u8BC1\u91D1\u8FB9\u3002";let Nt=document.createElement("button");Nt.type="button",Nt.className="wt-id-act",Nt.textContent="\u7ED1\u5B9A\u864E\u7259",Nt.onclick=()=>{$n.close(),window.NNMemberUI?.openModal?.("bind")},er.append(Nt)}else{Tt.textContent="\u5F53\u524D\u672A\u767B\u5F55 \xB7 \u6E38\u5BA2\u8EAB\u4EFD",It.textContent="\u6E38\u5BA2\u4EC5\u5F53\u524D\u6D4F\u89C8\u5668\u53EF\u4FEE\u6539\u4E14\u4EC5\u624B\u7ED8\u7EB8\u7247\uFF1B\u767B\u5F55\u53EF\u8DE8\u8BBE\u5907\u4FDD\u5B58\uFF0C\u7ED1\u864E\u7259\u89E3\u9501\u771F\u5B9E\u5934\u50CF\u4E0E\u91D1\u8FB9\u3002";let Nt=document.createElement("button");Nt.type="button",Nt.className="wt-id-act",Nt.textContent="\u53BB\u767B\u5F55",Nt.onclick=()=>{$n.close(),window.NNMemberUI?.openModal?.("login")},er.append(Nt)}}function pa(){if(ve!==Zt.current_year){ve=Zt.current_year,nr.value=String(ve),is(ve,1).then(()=>pa());return}ns||(ns={...Kt}),tr(),da("");let V=Zt.me,lt=Zt.viewer;_p(lt),dp.hidden=!lt.has_huya_avatar,lt.has_huya_avatar&&xp(),ha=V&&Number(V.icon_idx)||0,V?Ss=V.avatar_mode==="huya"&&lt.has_huya_avatar?"huya":"preset":Ss=lt.has_huya_avatar?"huya":"preset",fa(),yl.selectedIndex=V&&Number(V.title_idx)||0,mu.value=V&&V.message||"",lt.huya_bound?(mi.value=lt.huya_nick||lt.display_name||"\u864E\u7259\u8BA4\u8BC1\u6C34\u53CB",mi.readOnly=!0,mi.placeholder="\u5DF2\u9501\u5B9A\u864E\u7259\u6635\u79F0",vl.textContent="\u5DF2\u9501\u5B9A\u864E\u7259\u6635\u79F0\uFF0C\u6BCF\u5E74\u4E00\u613F\u53EF\u968F\u65F6\u4FEE\u6539\u3002"):lt.logged_in?(mi.readOnly=!1,mi.value=V?V.nick||"":lt.display_name||"",mi.placeholder=lt.display_name||"\u7F72\u540D\uFF0C\u7559\u7A7A\u663E\u793A\u725B\u725B\u5C45\u6C11",vl.textContent="\u6BCF\u5E74\u4E00\u613F\u8DE8\u8BBE\u5907\u4E91\u7AEF\u4FDD\u5B58\uFF0C\u53EF\u5728\u9876\u90E8\u70B9\u51FB\u7ED1\u5B9A\u864E\u7259\u5347\u7EA7\u5934\u50CF\u4E0E\u91D1\u8FB9\u3002"):(mi.readOnly=!1,mi.value=V&&V.nick||"",mi.placeholder="\u7F72\u540D\uFF0C\u7559\u7A7A\u663E\u793A\u533F\u540D\u6C34\u53CB",vl.textContent="\u6E38\u5BA2\u4E5F\u53EF\u76F4\u63A5\u6302\u613F\uFF0C\u5982\u6362\u8BBE\u5907\u6216\u6E05\u7F13\u5B58\u5C06\u65E0\u6CD5\u4FEE\u6539\u6B64\u5FC3\u613F\u3002"),zt("#edit h2").textContent=V?"\u4FEE\u6539\u6211\u7684\u5FC3\u613F":"\u6302\u4E2A\u5FC3\u613F",Ml.textContent=V?"\u4FDD\u5B58\u4FEE\u6539":"\u7CFB\u4E0A\u7EA2\u7EF3",$n.showModal(),ua||requestAnimationFrame(gu)}function vp(){v.shadowMap.needsUpdate=!0;let V=!!Zt.me,lt=!!(V&&(Number(Zt.me.tree_no)||1)===Me);lt&&Ue.ensureBuilt(),Et.visible=lt,Qt.setWishes(Zt.wishes,lt?Zt.me:null,ri),_e.set(Zt.total_count||0,Pe===3),g.disabled=Qt.allActiveWishes().length===0;let Tt=Number(Zt.year_real_count??Zt.real_count)||0,It=Math.max(1,Number(Zt.tree_count)||1);Tt>0?m.textContent=It>1?`${Zt.year} \u5E74 \xB7 \u5171 ${Tt} \u613F \xB7 \u7B2C ${Me}/${It} \u68F5\u6811`:`${Zt.year} \u5E74 \xB7 \u5DF2\u6C47\u805A ${Tt} \u679A\u6C34\u53CB\u5FC3\u613F`:m.textContent=`${Zt.year} \u5E74 \xB7 \u5FEB\u6765\u6302\u4E0A\u4ECA\u5E74\u7B2C\u4E00\u679A\u5FC3\u613F`;let Nt=Zt.year===Zt.current_year;p.textContent=V&&Nt?"\u4FEE\u6539\u5FC3\u613F":"\u6302\u4E2A\u5FC3\u613F",p.disabled=!1;let ne=Array.isArray(Zt.years)&&Zt.years.length?Zt.years:[Zt.current_year];nr.textContent="";for(let le of ne)nr.add(new Option(`${le} \u5E74`,String(le)));if(nr.value=String(Zt.year),ir.hidden=mp.hidden=It<=1,It>1){ir.textContent="";for(let le=1;le<=It;le++)ir.add(new Option(`\u7B2C ${le} \u68F5\u6811`,String(le)));ir.value=String(Me)}ee=0,Qt.pumpVisibleAvatars(f.position,I,Kt.d),kt()}async function is(V,lt=1){let Tt=++we;try{let It=`${V}:${lt}`,Nt;if(window.__WISH_PREFETCH__&&window.__WISH_PREFETCH_KEY__===It){let le=window.__WISH_PREFETCH__;window.__WISH_PREFETCH__=null,Nt=await le}else Nt=await fetch(`/api/wish-tree?year=${encodeURIComponent(V)}&tree=${encodeURIComponent(lt)}`,{credentials:"same-origin"});if(!Nt.ok)throw new Error(`HTTP ${Nt.status}`);let ne=await Nt.json();if(Tt!==we)return;Zt=ne,ve=ne.year,Me=Number(ne.tree_no)||1,Fe=ne.current_year,vp()}catch{if(Tt!==we)return;zt("#subtitle").textContent="\u5FC3\u613F\u6570\u636E\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u5237\u65B0"}}zt("#edit form").onsubmit=async V=>{if(V.preventDefault(),!(Ue.busy||bl)){bl=!0,Ml.disabled=!0,da("");try{let lt={year:Zt.current_year,title_idx:yl.selectedIndex,icon_idx:ha,avatar_mode:Ss,nick:mi.readOnly?void 0:mi.value.trim(),message:mu.value.trim()},Tt=await fetch("/api/wish-tree/wish",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(lt)}),It=await Tt.json().catch(()=>({}));if(!Tt.ok||!It.ok){da(It.error||"\u63D0\u4EA4\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");return}let Nt=It.wish&&Number(It.wish.tree_no)||1;await is(Zt.current_year,Nt),$n.close(),Qt.personalWish&&Mu()}catch{da("\u7F51\u7EDC\u5F02\u5E38\uFF0C\u672A\u80FD\u63D0\u4EA4\u5FC3\u613F\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559")}finally{bl=!1,Ml.disabled=!1}}};async function bu(V){let lt=String(V||"").trim().toUpperCase().replace(/^QY-?/,"");if(!lt)return null;let Tt=lt.match(/^(\d{4})-(\d{1,8})$/),It=Tt?Number(Tt[1]):ve,Nt=Tt?Tt[2]:lt;if(/^\d{1,8}$/.test(Nt)&&It===ve){let ne=String(Number.parseInt(Nt,10)).padStart(4,"0"),le=Qt.allActiveWishes().find(ke=>ke.serial===ne||ke.code===`QY-${ve}-${ne}`);if(le)return le}try{let ne=await fetch(`/api/wish-tree/lookup?year=${encodeURIComponent(It)}&code=${encodeURIComponent(V)}`,{credentials:"same-origin"});if(!ne.ok)return null;let le=await ne.json();if(!le.ok||!le.wish)return null;let ke=le.wish;return(ke.year!==ve||(Number(ke.tree_no)||1)!==Me)&&await is(ke.year,ke.tree_no||1),Qt.allActiveWishes().find(vn=>vn.id===ke.id||vn.serial===ke.serial)||null}catch{return null}}let ss=zt("#code");ss.oninput=()=>ss.setCustomValidity(""),zt("#lookup").onsubmit=async V=>{V.preventDefault();let lt=await bu(ss.value);if(!lt){ss.setCustomValidity("\u6682\u65F6\u627E\u4E0D\u5230\u8FD9\u4E2A\u5FC3\u613F\u7F16\u53F7"),ss.reportValidity();return}ss.blur(),ss.setCustomValidity(""),Qr(lt)},zt("#card .close").onclick=zt(".closeCard").onclick=yu,Zn.oncancel=V=>{V.preventDefault(),yu()},zt("#again").onclick=()=>{Zn.close(),_u()},zt("#meet").onclick=_u,zt("#mine").onclick=async()=>{if(!Zt.me){pa();return}let V=Number(Zt.me.tree_no)||1;V!==Me&&await is(ve,V),Qt.personalWish&&Qr(Qt.personalWish)},zt("#hang").onclick=pa,zt("#rewrite").onclick=()=>{Zn.close(),pa()},zt("#edit .close").onclick=()=>$n.close(),$n.onclose=()=>{Rt?kt():vu()},Zn.addEventListener("close",kt),Ge=ep({reduced:Le,cam:Kt,camera:f,pointer:Ae,canvas:y,render:kt,visit:la,fly:jr,full:te,hit:Qt.lookup,find:Qr,yardLife:ce,timber:Y,buds:mt,stop:()=>{tr(),vt=!0,ns=null},busy:()=>Ue.busy}),zt("#spin").onclick=()=>hu(!it);for(let V of document.querySelectorAll("[data-view]"))V.onclick=()=>{la(V.dataset.view),zt("#tip").hidden=!1};function Su(V){tr(),Lt=ou(Lt+V,0,Ft.length-1),pi(),jr({height:Ft[Lt]})}zt("#up").onclick=()=>Su(1),zt("#down").onclick=()=>Su(-1);for(let V of[un,oi,fn])V.onchange=Tn;nr.onchange=async()=>{let V=Number(nr.value)||Fe;await is(V,1),la("all",2,!0),ss.value=""},ir.onchange=async()=>{let V=Number(ir.value)||1;await is(ve,V),la("all",2,!0)},window.addEventListener("nn-member-change",()=>{$n.open&&$n.close(),Zn.open&&Zn.close(),is(ve,Me)}),window.addEventListener("storage",V=>{V.key==="nn-home-theme"&&(oi.selectedIndex=hp(lp().hour),Tn())}),addEventListener("resize",uu),document.addEventListener("visibilitychange",kt);let Sl=new URLSearchParams(location.search),yp=Number(Sl.get("year"))||Fe,Mp=Math.max(1,Number(Sl.get("tree"))||1),wu=(Sl.get("code")||"").trim(),ma=()=>{$()&&(Qt.invalidateAlphaMask(),$n.open&&!ua&&gu(),kt())};Pt||(e.complete&&e.naturalWidth>0?ma():e.addEventListener("load",()=>{e.decode?e.decode().then(ma,ma):ma()},{once:!0})),uu(),Tn(),Qs(),await is(yp,Mp),x.hidden=!0;let wl=()=>{if(ce.ready)return;if(document.hidden||J||Ge?.active||Ae.size||Ue.busy||Zn.open||$n.open){setTimeout(()=>requestAnimationFrame(wl),80);return}let V=ce.step();kt(),V&&setTimeout(()=>requestAnimationFrame(wl),16)};if(requestAnimationFrame(()=>setTimeout(wl,24)),wu){let V=await bu(wu);V&&Qr(V)}}O1().catch(i=>{console.error(i);let t=zt("#loading");t&&(t.textContent="\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u6253\u5F00\u3002")});})();
