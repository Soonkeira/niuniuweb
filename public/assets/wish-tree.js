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
 */var Du=0,Kl=1,Lu=2;var jl=1,sc=2,Ci=3,Vi=0,zn=1,Me=2,Wi=0,Ts=1,ds=2,Ql=3,th=4,Uu=5,os=100,Nu=101,Fu=102,Bu=103,Ou=104,zu=200,ku=201,Vu=202,Gu=203,Ia=204,Pa=205,Hu=206,Wu=207,Xu=208,qu=209,Yu=210,Zu=211,$u=212,Ju=213,Ku=214,rc=0,oc=1,ac=2,As=3,cc=4,lc=5,hc=6,uc=7,zo=0,ju=1,Qu=2,Xi=0,td=1,ed=2,nd=3,id=4,sd=5,rd=6,od=7;var eh=300,Us=301,Ns=302,dc=303,fc=304,ko=306,xn=1e3,rs=1001,Da=1002,Vn=1003,ad=1004;var Vo=1005;var Mn=1006,pc=1007;var Wn=1008;var Kn=1009,nh=1010,ih=1011,Cr=1012,mc=1013,fs=1014,xi=1015,ps=1016,gc=1017,xc=1018,Rr=1020,sh=35902,rh=35899,oh=1021,ah=1022,Xn=1023,fr=1026,Ir=1027,_c=1028,vc=1029,ch=1030,yc=1031;var Mc=1033,Go=33776,Ho=33777,Wo=33778,Xo=33779,bc=35840,Sc=35841,wc=35842,Tc=35843,Ac=36196,Ec=37492,Cc=37496,Rc=37808,Ic=37809,Pc=37810,Dc=37811,Lc=37812,Uc=37813,Nc=37814,Fc=37815,Bc=37816,Oc=37817,zc=37818,kc=37819,Vc=37820,Gc=37821,Hc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Zc=36285,$c=36286;var ao=2300,La=2301,Ra=2302,zl=2400,kl=2401,Vl=2402;var cd=3200,ld=3201;var qo=0,hd=1,qi="",ke="srgb",Es="srgb-linear",co="linear",Ne="srgb";var Ss=7680;var Gl=519,ud=512,dd=513,fd=514,lh=515,pd=516,md=517,gd=518,xd=519,Ua=35044,Jc=35048;var hh="300 es",gi=2e3,lo=2001;var Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,io=Math.PI/180,pr=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function uh(i,t){return(i%t+t)%t}function qf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yf(i,t,e){return i!==t?(e-i)/(t-i):0}function so(i,t,e){return(1-e)*i+e*t}function Zf(i,t,e,n){return so(i,t,1-Math.exp(-e*n))}function $f(i,t=1){return t-Math.abs(uh(i,t*2)-t)}function Jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qf(i,t){return i+Math.random()*(t-i)}function tp(i){return i*(.5-Math.random())}function ep(i){i!==void 0&&(Qh=i);let t=Qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function np(i){return i*io}function ip(i){return i*pr}function sp(i){return(i&i-1)===0&&i!==0}function rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function op(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ap(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),d=o((t+n)/2),p=r((t-n)/2),m=o((t-n)/2),f=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*p,c*m,a*l);break;case"YZY":i.set(c*m,a*d,c*p,a*l);break;case"ZXZ":i.set(c*p,c*m,a*d,a*l);break;case"XZX":i.set(a*d,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ie={DEG2RAD:io,RAD2DEG:pr,generateUUID:wi,clamp:_e,euclideanModulo:uh,mapLinear:qf,inverseLerp:Yf,lerp:so,damp:Zf,pingpong:$f,smoothstep:Jf,smootherstep:Kf,randInt:jf,randFloat:Qf,randFloatSpread:tp,seededRandom:ep,degToRad:np,radToDeg:ip,isPowerOfTwo:sp,ceilPowerOfTwo:rp,floorPowerOfTwo:op,setQuaternionFromProperEuler:ap,normalize:Ue,denormalize:mi},bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],p=n[s+3],m=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=p;return}if(a===1){t[e+0]=m,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(p!==g||c!==m||l!==f||d!==x){let h=1-a,u=c*m+l*f+d*x+p*g,v=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let b=Math.sqrt(y),w=Math.atan2(b,u*v);h=Math.sin(h*w)/b,a=Math.sin(a*w)/b}let _=a*v;if(c=c*h+m*_,l=l*h+f*_,d=d*h+x*_,p=p*h+g*_,h===1-a){let b=1/Math.sqrt(c*c+l*l+d*d+p*p);c*=b,l*=b,d*=b,p*=b}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],p=r[o],m=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+d*p+c*f-l*m,t[e+1]=c*x+d*m+l*p-a*f,t[e+2]=l*x+d*f+a*m-c*p,t[e+3]=d*x-a*p-c*m-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),p=a(r/2),m=c(n/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=m*d*p+l*f*x,this._y=l*f*p-m*d*x,this._z=l*d*x+m*f*p,this._w=l*d*p-m*f*x;break;case"YXZ":this._x=m*d*p+l*f*x,this._y=l*f*p-m*d*x,this._z=l*d*x-m*f*p,this._w=l*d*p+m*f*x;break;case"ZXY":this._x=m*d*p-l*f*x,this._y=l*f*p+m*d*x,this._z=l*d*x+m*f*p,this._w=l*d*p-m*f*x;break;case"ZYX":this._x=m*d*p-l*f*x,this._y=l*f*p+m*d*x,this._z=l*d*x-m*f*p,this._w=l*d*p+m*f*x;break;case"YZX":this._x=m*d*p+l*f*x,this._y=l*f*p+m*d*x,this._z=l*d*x-m*f*p,this._w=l*d*p-m*f*x;break;case"XZY":this._x=m*d*p-l*f*x,this._y=l*f*p-m*d*x,this._z=l*d*x+m*f*p,this._w=l*d*p+m*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],p=e[10],m=n+a+p;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(d-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,a),p=Math.sin((1-e)*d)/l,m=Math.sin(e*d)/l;return this._w=o*p+this._w*m,this._x=n*p+this._x*m,this._y=s*p+this._y*m,this._z=r*p+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),d=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*d,this.y=n+c*d+a*l-r*p,this.z=s+c*p+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new O,tu=new bn,ue=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],p=n[7],m=n[2],f=n[5],x=n[8],g=s[0],h=s[3],u=s[6],v=s[1],y=s[4],_=s[7],b=s[2],w=s[5],E=s[8];return r[0]=o*g+a*v+c*b,r[3]=o*h+a*y+c*w,r[6]=o*u+a*_+c*E,r[1]=l*g+d*v+p*b,r[4]=l*h+d*y+p*w,r[7]=l*u+d*_+p*E,r[2]=m*g+f*v+x*b,r[5]=m*h+f*y+x*w,r[8]=m*u+f*_+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],p=d*o-a*l,m=a*c-d*r,f=l*r-o*c,x=e*p+n*m+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=p*g,t[1]=(s*l-d*n)*g,t[2]=(a*n-s*o)*g,t[3]=m*g,t[4]=(d*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fl.makeScale(t,e)),this}rotate(t){return this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fl=new ue;function dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=ho("canvas");return i.style.display="block",i}var eu={};function mr(i){i in eu||(eu[i]=!0,console.warn(i))}function vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:t,whitePoint:n,transfer:co,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var Ae=cp();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,Na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$s===void 0&&($s=ho("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lp=0,gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pl(s[o].image)):r.push(pl(s[o]))}else r=pl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hp=0,ml=new O,Fn=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rs,s=rs,r=Mn,o=Wn,a=Xn,c=Kn,l=i.DEFAULT_ANISOTROPY,d=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=wi(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=eh;Fn.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],d=c[4],p=c[8],m=c[1],f=c[5],x=c[9],g=c[2],h=c[6],u=c[10];if(Math.abs(d-m)<.01&&Math.abs(p-g)<.01&&Math.abs(x-h)<.01){if(Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(x+h)<.1&&Math.abs(l+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(f+1)/2,b=(u+1)/2,w=(d+m)/4,E=(p+g)/4,T=(x+h)/4;return y>_&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=E/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((h-x)*(h-x)+(p-g)*(p-g)+(m-d)*(m-d));return Math.abs(v)<.001&&(v=1),this.x=(h-x)/v,this.y=(p-g)/v,this.z=(m-d)/v,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fa=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Fn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},uo=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),ia.subVectors(this.max,qr),Js.subVectors(t.a,qr),Ks.subVectors(t.b,qr),js.subVectors(t.c,qr),Qi.subVectors(Ks,Js),ts.subVectors(js,Ks),vs.subVectors(Js,js);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-vs.z,vs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,vs.z,0,-vs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-vs.y,vs.x,0];return!gl(e,Js,Ks,js,ia)||(e=[1,0,0,0,1,0,0,0,1],!gl(e,Js,Ks,js,ia))?!1:(sa.crossVectors(Qi,ts),e=[sa.x,sa.y,sa.z],gl(e,Js,Ks,js,ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new O,new O,new O,new O,new O,new O,new O,new O],di=new O,na=new Gn,Js=new O,Ks=new O,js=new O,Qi=new O,ts=new O,vs=new O,qr=new O,ia=new O,sa=new O,ys=new O;function gl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),d=n.dot(ys);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var up=new Gn,Yr=new O,xl=new O,Hn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(xl)),this.expandByPoint(Yr.copy(t.center).sub(xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ni=new O,_l=new O,ra=new O,es=new O,vl=new O,oa=new O,yl=new O,xr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_l.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),es.copy(this.origin).sub(_l);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ra),a=es.dot(this.direction),c=-es.dot(ra),l=es.lengthSq(),d=Math.abs(1-o*o),p,m,f,x;if(d>0)if(p=o*c-a,m=o*a-c,x=r*d,p>=0)if(m>=-x)if(m<=x){let g=1/d;p*=g,m*=g,f=p*(p+o*m+2*a)+m*(o*p+m+2*c)+l}else m=r,p=Math.max(0,-(o*m+a)),f=-p*p+m*(m+2*c)+l;else m=-r,p=Math.max(0,-(o*m+a)),f=-p*p+m*(m+2*c)+l;else m<=-x?(p=Math.max(0,-(-o*r+a)),m=p>0?-r:Math.min(Math.max(-r,-c),r),f=-p*p+m*(m+2*c)+l):m<=x?(p=0,m=Math.min(Math.max(-r,-c),r),f=m*(m+2*c)+l):(p=Math.max(0,-(o*r+a)),m=p>0?r:Math.min(Math.max(-r,-c),r),f=-p*p+m*(m+2*c)+l);else m=o>0?-r:r,p=Math.max(0,-(o*m+a)),f=-p*p+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(_l).addScaledVector(ra,m),f}intersectSphere(t,e){Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),d>=0?(r=(t.min.y-m.y)*d,o=(t.max.y-m.y)*d):(r=(t.max.y-m.y)*d,o=(t.min.y-m.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-m.z)*p,c=(t.max.z-m.z)*p):(a=(t.max.z-m.z)*p,c=(t.min.z-m.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){vl.subVectors(e,t),oa.subVectors(n,t),yl.crossVectors(vl,oa);let o=this.direction.dot(yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);let c=a*this.direction.dot(oa.crossVectors(es,oa));if(c<0)return null;let l=a*this.direction.dot(vl.cross(es));if(l<0||c+l>o)return null;let d=-a*es.dot(yl);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class i{constructor(t,e,n,s,r,o,a,c,l,d,p,m,f,x,g,h){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,d,p,m,f,x,g,h)}set(t,e,n,s,r,o,a,c,l,d,p,m,f,x,g,h){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=d,u[10]=p,u[14]=m,u[3]=f,u[7]=x,u[11]=g,u[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=o*d,f=o*p,x=a*d,g=a*p;e[0]=c*d,e[4]=-c*p,e[8]=l,e[1]=f+x*l,e[5]=m-g*l,e[9]=-a*c,e[2]=g-m*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){let m=c*d,f=c*p,x=l*d,g=l*p;e[0]=m+g*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*p,e[5]=o*d,e[9]=-a,e[2]=f*a-x,e[6]=g+m*a,e[10]=o*c}else if(t.order==="ZXY"){let m=c*d,f=c*p,x=l*d,g=l*p;e[0]=m-g*a,e[4]=-o*p,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*d,e[9]=g-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let m=o*d,f=o*p,x=a*d,g=a*p;e[0]=c*d,e[4]=x*l-f,e[8]=m*l+g,e[1]=c*p,e[5]=g*l+m,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*d,e[4]=g-m*p,e[8]=x*p+f,e[1]=p,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*p+x,e[10]=m-g*p}else if(t.order==="XZY"){let m=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*d,e[4]=-p,e[8]=l*d,e[1]=m*p+g,e[5]=o*d,e[9]=f*p-x,e[2]=x*p-f,e[6]=a*d,e[10]=g*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,fp)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),ns.crossVectors(n,Yn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),ns.crossVectors(n,Yn)),ns.normalize(),aa.crossVectors(Yn,ns),s[0]=ns.x,s[4]=aa.x,s[8]=Yn.x,s[1]=ns.y,s[5]=aa.y,s[9]=Yn.y,s[2]=ns.z,s[6]=aa.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],p=n[5],m=n[9],f=n[13],x=n[2],g=n[6],h=n[10],u=n[14],v=n[3],y=n[7],_=n[11],b=n[15],w=s[0],E=s[4],T=s[8],S=s[12],M=s[1],C=s[5],U=s[9],N=s[13],B=s[2],k=s[6],D=s[10],F=s[14],I=s[3],X=s[7],V=s[11],H=s[15];return r[0]=o*w+a*M+c*B+l*I,r[4]=o*E+a*C+c*k+l*X,r[8]=o*T+a*U+c*D+l*V,r[12]=o*S+a*N+c*F+l*H,r[1]=d*w+p*M+m*B+f*I,r[5]=d*E+p*C+m*k+f*X,r[9]=d*T+p*U+m*D+f*V,r[13]=d*S+p*N+m*F+f*H,r[2]=x*w+g*M+h*B+u*I,r[6]=x*E+g*C+h*k+u*X,r[10]=x*T+g*U+h*D+u*V,r[14]=x*S+g*N+h*F+u*H,r[3]=v*w+y*M+_*B+b*I,r[7]=v*E+y*C+_*k+b*X,r[11]=v*T+y*U+_*D+b*V,r[15]=v*S+y*N+_*F+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],p=t[6],m=t[10],f=t[14],x=t[3],g=t[7],h=t[11],u=t[15];return x*(+r*c*p-s*l*p-r*a*m+n*l*m+s*a*f-n*c*f)+g*(+e*c*f-e*l*m+r*o*m-s*o*f+s*l*d-r*c*d)+h*(+e*l*p-e*a*f-r*o*p+n*o*f+r*a*d-n*l*d)+u*(-s*a*d-e*c*p+e*a*m+s*o*p-n*o*m+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],p=t[9],m=t[10],f=t[11],x=t[12],g=t[13],h=t[14],u=t[15],v=p*h*l-g*m*l+g*c*f-a*h*f-p*c*u+a*m*u,y=x*m*l-d*h*l-x*c*f+o*h*f+d*c*u-o*m*u,_=d*g*l-x*p*l+x*a*f-o*g*f-d*a*u+o*p*u,b=x*p*c-d*g*c-x*a*m+o*g*m+d*a*h-o*p*h,w=e*v+n*y+s*_+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=v*E,t[1]=(g*m*r-p*h*r-g*s*f+n*h*f+p*s*u-n*m*u)*E,t[2]=(a*h*r-g*c*r+g*s*l-n*h*l-a*s*u+n*c*u)*E,t[3]=(p*c*r-a*m*r-p*s*l+n*m*l+a*s*f-n*c*f)*E,t[4]=y*E,t[5]=(d*h*r-x*m*r+x*s*f-e*h*f-d*s*u+e*m*u)*E,t[6]=(x*c*r-o*h*r-x*s*l+e*h*l+o*s*u-e*c*u)*E,t[7]=(o*m*r-d*c*r+d*s*l-e*m*l-o*s*f+e*c*f)*E,t[8]=_*E,t[9]=(x*p*r-d*g*r-x*n*f+e*g*f+d*n*u-e*p*u)*E,t[10]=(o*g*r-x*a*r+x*n*l-e*g*l-o*n*u+e*a*u)*E,t[11]=(d*a*r-o*p*r-d*n*l+e*p*l+o*n*f-e*a*f)*E,t[12]=b*E,t[13]=(d*g*s-x*p*s+x*n*m-e*g*m-d*n*h+e*p*h)*E,t[14]=(x*a*s-o*g*s-x*n*c+e*g*c+o*n*h-e*a*h)*E,t[15]=(o*p*s-d*a*s+d*n*c-e*p*c-o*n*m+e*a*m)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,p=a+a,m=r*l,f=r*d,x=r*p,g=o*d,h=o*p,u=a*p,v=c*l,y=c*d,_=c*p,b=n.x,w=n.y,E=n.z;return s[0]=(1-(g+u))*b,s[1]=(f+_)*b,s[2]=(x-y)*b,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(m+u))*w,s[6]=(h+v)*w,s[7]=0,s[8]=(x+y)*E,s[9]=(h-v)*E,s[10]=(1-(m+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fi.copy(this);let l=1/r,d=1/o,p=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=d,fi.elements[5]*=d,fi.elements[6]*=d,fi.elements[8]*=p,fi.elements[9]*=p,fi.elements[10]*=p,e.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gi,c=!1){let l=this.elements,d=2*r/(e-t),p=2*r/(n-s),m=(e+t)/(e-t),f=(n+s)/(n-s),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===gi)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lo)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gi,c=!1){let l=this.elements,d=2/(e-t),p=2/(n-s),m=-(e+t)/(e-t),f=-(n+s)/(n-s),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===gi)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===lo)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new O,fi=new be,dp=new O(0,0,0),fp=new O(1,1,1),ns=new O,aa=new O,Yn=new O,su=new be,ru=new bn,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],p=s[2],m=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,ou=new O,tr=new bn,Fi=new be,ca=new O,Zr=new O,mp=new O,gp=new bn,au=new O(1,0,0),cu=new O(0,1,0),lu=new O(0,0,1),hu={type:"added"},xp={type:"removed"},er={type:"childadded",child:null},Ml={type:"childremoved",child:null},Be=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new un,n=new bn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ue}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Zr,ca,this.up):Fi.lookAt(ca,Zr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Fi),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),er.child=t,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),p=o(t.shapes),m=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Be.DEFAULT_UP=new O(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new O,Bi=new O,bl=new O,Oi=new O,nr=new O,ir=new O,uu=new O,Sl=new O,wl=new O,Tl=new O,Al=new we,El=new we,Cl=new we,zi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),Bi.subVectors(n,e),bl.subVectors(t,e);let o=pi.dot(pi),a=pi.dot(Bi),c=pi.dot(bl),l=Bi.dot(Bi),d=Bi.dot(bl),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let m=1/p,f=(l*c-a*d)*m,x=(o*d-a*c)*m;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Al.setScalar(0),El.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(t,e),El.fromBufferAttribute(t,n),Cl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Al,r.x),o.addScaledVector(El,r.y),o.addScaledVector(Cl,r.z),o}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),Bi.subVectors(t,e),pi.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),pi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,n),ir.subVectors(r,n),Sl.subVectors(t,n);let c=nr.dot(Sl),l=ir.dot(Sl);if(c<=0&&l<=0)return e.copy(n);wl.subVectors(t,s);let d=nr.dot(wl),p=ir.dot(wl);if(d>=0&&p<=d)return e.copy(s);let m=c*p-d*l;if(m<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(nr,o);Tl.subVectors(t,r);let f=nr.dot(Tl),x=ir.dot(Tl);if(x>=0&&f<=x)return e.copy(r);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(ir,a);let h=d*x-f*p;if(h<=0&&p-d>=0&&f-x>=0)return uu.subVectors(r,s),a=(p-d)/(p-d+(f-x)),e.copy(s).addScaledVector(uu,a);let u=1/(h+g+m);return o=g*u,a=m*u,e.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},la={h:0,s:0,l:0};function Rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=uh(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Rl(o,r,t+1/3),this.g=Rl(o,r,t),this.b=Rl(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Ae.workingToColorSpace(Cn.copy(this),t),Math.round(_e(Cn.r*255,0,255))*65536+Math.round(_e(Cn.g*255,0,255))*256+Math.round(_e(Cn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=d<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=ke){Ae.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(la);let n=so(is.h,la.h,e),s=so(is.s,la.s,e),r=so(is.l,la.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ft;Ft.NAMES=yd;var _p=0,si=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Ts,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Pa,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},dn=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var rn=new O,ha=new bt,vp=0,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ua&&(t.usage=this.usage),t}};var fo=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var po=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},yp=0,ni=new be,Il=new Be,sr=new O,Zn=new Gn,$r=new Gn,gn=new O,Te=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dh(t)?po:fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(Zn.min,$r.min),Zn.expandByPoint(gn),gn.addVectors(Zn.max,$r.max),Zn.expandByPoint(gn)):(Zn.expandByPoint($r.min),Zn.expandByPoint($r.max))}Zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)gn.fromBufferAttribute(a,l),c&&(sr.fromBufferAttribute(t,l),gn.add(sr)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new O,c[T]=new O;let l=new O,d=new O,p=new O,m=new bt,f=new bt,x=new bt,g=new O,h=new O;function u(T,S,M){l.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),p.fromBufferAttribute(n,M),m.fromBufferAttribute(r,T),f.fromBufferAttribute(r,S),x.fromBufferAttribute(r,M),d.sub(l),p.sub(l),f.sub(m),x.sub(m);let C=1/(f.x*x.y-x.x*f.y);isFinite(C)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(p,-f.y).multiplyScalar(C),h.copy(p).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(C),a[T].add(g),a[S].add(g),a[M].add(g),c[T].add(h),c[S].add(h),c[M].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,S=v.length;T<S;++T){let M=v[T],C=M.start,U=M.count;for(let N=C,B=C+U;N<B;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new O,_=new O,b=new O,w=new O;function E(T){b.fromBufferAttribute(s,T),w.copy(b);let S=a[T];y.copy(S),y.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(w,S);let C=_.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,C)}for(let T=0,S=v.length;T<S;++T){let M=v[T],C=M.start,U=M.count;for(let N=C,B=C+U;N<B;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,d=new O,p=new O;if(t)for(let m=0,f=t.count;m<f;m+=3){let x=t.getX(m+0),g=t.getX(m+1),h=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,h),d.subVectors(o,r),p.subVectors(s,r),d.cross(p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,h),a.add(d),c.add(d),l.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let m=0,f=e.count;m<f;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),d.subVectors(o,r),p.subVectors(s,r),d.cross(p),n.setXYZ(m+0,d.x,d.y,d.z),n.setXYZ(m+1,d.x,d.y,d.z),n.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,p=a.normalized,m=new l.constructor(c.length*d),f=0,x=0;for(let g=0,h=c.length;g<h;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*d;for(let u=0;u<d;u++)m[x++]=l[f++]}return new Xe(m,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,p=l.length;d<p;d++){let m=l[d],f=t(m,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let p=0,m=l.length;p<m;p++){let f=l[p];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],p=r[l];for(let m=0,f=p.length;m<f;m++)d.push(p[m].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new be,Ms=new xr,ua=new Hn,fu=new O,da=new O,fa=new O,pa=new O,Pl=new O,ma=new O,pu=new O,ga=new O,he=class extends Be{constructor(t=new Te,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],p=r[c];d!==0&&(Pl.fromBufferAttribute(p,t),o?ma.addScaledVector(Pl,d):ma.addScaledVector(Pl.sub(e),d))}e.add(ma)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(ua.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(ua,fu)===null||Ms.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(du.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=m.length;x<g;x++){let h=m[x],u=o[h.materialIndex],v=Math.max(h.start,f.start),y=Math.min(a.count,Math.min(h.start+h.count,f.start+f.count));for(let _=v,b=y;_<b;_+=3){let w=a.getX(_),E=a.getX(_+1),T=a.getX(_+2);s=xa(this,u,t,n,l,d,p,w,E,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let h=x,u=g;h<u;h+=3){let v=a.getX(h),y=a.getX(h+1),_=a.getX(h+2);s=xa(this,o,t,n,l,d,p,v,y,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=m.length;x<g;x++){let h=m[x],u=o[h.materialIndex],v=Math.max(h.start,f.start),y=Math.min(c.count,Math.min(h.start+h.count,f.start+f.count));for(let _=v,b=y;_<b;_+=3){let w=_,E=_+1,T=_+2;s=xa(this,u,t,n,l,d,p,w,E,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let h=x,u=g;h<u;h+=3){let v=h,y=h+1,_=h+2;s=xa(this,o,t,n,l,d,p,v,y,_),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}};function Mp(i,t,e,n,s,r,o,a){let c;if(t.side===zn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Vi,a),c===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ga);return l<e.near||l>e.far?null:{distance:l,point:ga.clone(),object:i}}function xa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,da),i.getVertexPosition(c,fa),i.getVertexPosition(l,pa);let d=Mp(i,t,e,n,da,fa,pa,pu);if(d){let p=new O;zi.getBarycoord(pu,da,fa,pa,p),s&&(d.uv=zi.getInterpolatedAttribute(s,a,c,l,p,new bt)),r&&(d.uv1=zi.getInterpolatedAttribute(r,a,c,l,p,new bt)),o&&(d.normal=zi.getInterpolatedAttribute(o,a,c,l,p,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new O,materialIndex:0};zi.getNormal(da,fa,pa,m.normal),d.face=m,d.barycoord=p}return d}var Ti=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],p=[],m=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(p,2));function x(g,h,u,v,y,_,b,w,E,T,S){let M=_/E,C=b/T,U=_/2,N=b/2,B=w/2,k=E+1,D=T+1,F=0,I=0,X=new O;for(let V=0;V<D;V++){let H=V*C-N;for(let z=0;z<k;z++){let et=z*M-U;X[g]=et*v,X[h]=H*y,X[u]=B,l.push(X.x,X.y,X.z),X[g]=0,X[h]=0,X[u]=w>0?1:-1,d.push(X.x,X.y,X.z),p.push(z/E),p.push(1-V/T),F+=1}}for(let V=0;V<T;V++)for(let H=0;H<E;H++){let z=m+H+k*V,et=m+H+k*(V+1),mt=m+(H+1)+k*(V+1),lt=m+(H+1)+k*V;c.push(z,et,lt),c.push(et,mt,lt),I+=6}a.addGroup(f,I,S),f+=I,m+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function bp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Kc={clone:Fs,merge:Pn},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mo=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new O,mu=new bt,gu=new bt,hn=class extends mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rr=-90,or=1,Oa=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new hn(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new hn(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new hn(rr,or,t,e);a.layers=this.layers,this.add(a);let c=new hn(rr,or,t,e);c.layers=this.layers,this.add(c);let l=new hn(rr,or,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(p,m,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},go=class extends Fn{constructor(t=[],e=Us,n,s,r,o,a,c,l,d){super(t,e,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},za=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Wi});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=Mn),new Oa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Je=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let h=e.getJointPose(g,n),u=this._getHandJoint(l,g);h!==null&&(u.matrix.fromArray(h.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=h.radius),u.visible=h!==null}let d=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],m=d.position.distanceTo(p.position),f=.02,x=.005;l.inputState.pinching&&m>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var xo=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},_o=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new O,yr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},as=class extends si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ar,Jr=new O,cr=new O,lr=new O,hr=new bt,Kr=new bt,Md=new be,_a=new O,jr=new O,va=new O,xu=new bt,Dl=new bt,_u=new bt,Cs=class extends Be{constructor(t=new as){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _o(e,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new yr(n,3,0,!1)),ar.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=ar,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),Md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-lr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ya(_a.set(-.5,-.5,0),lr,o,cr,s,r),ya(jr.set(.5,-.5,0),lr,o,cr,s,r),ya(va.set(.5,.5,0),lr,o,cr,s,r),xu.set(0,0),Dl.set(1,0),_u.set(1,1);let a=t.ray.intersectTriangle(_a,jr,va,!1,Jr);if(a===null&&(ya(jr.set(-.5,.5,0),lr,o,cr,s,r),Dl.set(0,1),a=t.ray.intersectTriangle(_a,va,jr,!1,Jr),a===null))return;let c=t.ray.origin.distanceTo(Jr);c<t.near||c>t.far||e.push({distance:c,point:Jr.clone(),uv:zi.getInterpolation(Jr,_a,jr,va,xu,Dl,_u,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ya(i,t,e,n,s,r){hr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Kr.x=r*hr.x-s*hr.y,Kr.y=s*hr.x+r*hr.y):Kr.copy(hr),i.copy(t),i.x+=Kr.x,i.y+=Kr.y,i.applyMatrix4(Md)}var ri=class extends Fn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Vn,d=Vn,p,m){super(null,o,a,c,l,d,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new be,vu=new be,Ma=[],yu=new Gn,Ap=new be,Qr=new he,to=new Hn,In=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),yu.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),to.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(to)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),t.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),vu.multiplyMatrices(n,ur),Qr.matrixWorld=vu,Qr.raycast(t,Ma);for(let o=0,a=Ma.length;o<a;o++){let c=Ma[o];c.instanceId=r,c.object=this,e.push(c)}Ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,_c,xi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ll=new O,Ep=new O,Cp=new ue,Rn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ll.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ll),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new Hn,Rp=new bt(.5,.5),ba=new O,Mr=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],p=r[5],m=r[6],f=r[7],x=r[8],g=r[9],h=r[10],u=r[11],v=r[12],y=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-o,f-d,u-x,b-v).normalize(),s[1].setComponents(l+o,f+d,u+x,b+v).normalize(),s[2].setComponents(l+a,f+p,u+g,b+y).normalize(),s[3].setComponents(l-a,f-p,u-g,b-y).normalize(),n)s[4].setComponents(c,m,h,_).normalize(),s[5].setComponents(l-c,f-m,u-h,b-_).normalize();else if(s[4].setComponents(l-c,f-m,u-h,b-_).normalize(),e===gi)s[5].setComponents(l+c,f+m,u+h,b+_).normalize();else if(e===lo)s[5].setComponents(c,m,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=Rp.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var br=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mu=new be,Hl=new xr,Sa=new Hn,wa=new O,vo=class extends Be{constructor(t=new Te,e=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Mu.copy(s).invert(),Hl.copy(t.ray).applyMatrix4(Mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let m=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=m,g=f;x<g;x++){let h=l.getX(x);wa.fromBufferAttribute(p,h),bu(wa,h,c,s,t,e,this)}}else{let m=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let x=m,g=f;x<g;x++)wa.fromBufferAttribute(p,x),bu(wa,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bu(i,t,e,n,s,r,o){let a=Hl.distanceSqToPoint(i);if(a<e){let c=new O;Hl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qe=class extends Fn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yo=class extends Fn{constructor(t,e,n=fs,s,r,o,a=Vn,c=Vn,l,d=fr,p=1){if(d!==fr&&d!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mo=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var cs=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,d=new bt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,m=3;p<=e;p++,m+=3){let f=n+p/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[m]/t+1)/2,d.y=(o[m+1]/t+1)/2,c.push(d.x,d.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rs=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],m=[],f=[],x=0,g=[],h=n/2,u=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(m,3)),this.setAttribute("uv",new Kt(f,2));function v(){let _=new O,b=new O,w=0,E=(e-t)/n;for(let T=0;T<=r;T++){let S=[],M=T/r,C=M*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,B=N*c+a,k=Math.sin(B),D=Math.cos(B);b.x=C*k,b.y=-M*n+h,b.z=C*D,p.push(b.x,b.y,b.z),_.set(k,E,D).normalize(),m.push(_.x,_.y,_.z),f.push(N,1-M),S.push(x++)}g.push(S)}for(let T=0;T<s;T++)for(let S=0;S<r;S++){let M=g[S][T],C=g[S+1][T],U=g[S+1][T+1],N=g[S][T+1];(t>0||S!==0)&&(d.push(M,C,N),w+=3),(e>0||S!==r-1)&&(d.push(C,U,N),w+=3)}l.addGroup(u,w,0),u+=w}function y(_){let b=x,w=new bt,E=new O,T=0,S=_===!0?t:e,M=_===!0?1:-1;for(let U=1;U<=s;U++)p.push(0,h*M,0),m.push(0,M,0),f.push(.5,.5),x++;let C=x;for(let U=0;U<=s;U++){let B=U/s*c+a,k=Math.cos(B),D=Math.sin(B);E.x=S*D,E.y=h*M,E.z=S*k,p.push(E.x,E.y,E.z),m.push(0,M,0),w.x=k*.5+.5,w.y=D*.5*M+.5,f.push(w.x,w.y),x++}for(let U=0;U<s;U++){let N=b+U,B=C+U;_===!0?d.push(B,B+1,N):d.push(B+1,B,N),T+=3}l.addGroup(u,T,_===!0?1:2),u+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bo=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new O,_=new O,b=new O;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],_),f(e[w+2],b),c(y,_,b,v)}function c(v,y,_,b){let w=b+1,E=[];for(let T=0;T<=w;T++){E[T]=[];let S=v.clone().lerp(_,T/w),M=y.clone().lerp(_,T/w),C=w-T;for(let U=0;U<=C;U++)U===0&&T===w?E[T][U]=S:E[T][U]=S.clone().lerp(M,U/C)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){let M=Math.floor(S/2);S%2===0?(m(E[T][M+1]),m(E[T+1][M]),m(E[T][M])):(m(E[T][M+1]),m(E[T+1][M+1]),m(E[T+1][M]))}}function l(v){let y=new O;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function d(){let v=new O;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=h(v)/2/Math.PI+.5,b=u(v)/Math.PI+.5;o.push(_,1-b)}x(),p()}function p(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],b=o[v+4],w=Math.max(y,_,b),E=Math.min(y,_,b);w>.9&&E<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function m(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function x(){let v=new O,y=new O,_=new O,b=new O,w=new bt,E=new bt,T=new bt;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),b.copy(v).add(y).add(_).divideScalar(3);let C=h(b);g(w,M+0,v,C),g(E,M+2,y,C),g(T,M+4,_,C)}}function g(v,y,_,b){b<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=b/2/Math.PI+.5)}function h(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},So=class i extends bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let d=n[s],m=n[s+1]-d,f=(o-d)/m;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new bt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new be;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(_e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Sr=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=c-this.aX,f=l-this.aY;c=m*d-f*p+this.aX,l=m*p+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends Sr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,d,p){let m=(o-r)/l-(a-r)/(l+d)+(a-o)/d,f=(a-o)/d-(c-o)/(d+p)+(c-a)/p;m*=d,f*=d,s(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ta=new O,Ul=new ph,Nl=new ph,Fl=new ph,on=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),l=Ta);let p=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(m),f),h=Math.pow(m.distanceToSquared(d),f);g<1e-4&&(g=1),x<1e-4&&(x=g),h<1e-4&&(h=g),Ul.initNonuniformCatmullRom(l.x,p.x,m.x,d.x,x,g,h),Nl.initNonuniformCatmullRom(l.y,p.y,m.y,d.y,x,g,h),Fl.initNonuniformCatmullRom(l.z,p.z,m.z,d.z,x,g,h)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,p.x,m.x,d.x,this.tension),Nl.initCatmullRom(l.y,p.y,m.y,d.y,this.tension),Fl.initCatmullRom(l.z,p.z,m.z,d.z,this.tension));return n.set(Ul.calc(c),Nl.calc(c),Fl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Su(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ip(i,t){let e=1-i;return e*e*t}function Pp(i,t){return 2*(1-i)*i*t}function Dp(i,t){return i*i*t}function ro(i,t,e,n){return Ip(i,t)+Pp(i,e)+Dp(i,n)}function Lp(i,t){let e=1-i;return e*e*e*t}function Up(i,t){let e=1-i;return 3*e*e*i*t}function Np(i,t){return 3*(1-i)*i*i*t}function Fp(i,t){return i*i*i*t}function oo(i,t,e,n,s){return Lp(i,t)+Up(i,e)+Np(i,n)+Fp(i,s)}var wo=class extends $n{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends $n{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y),oo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends $n{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends $n{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends $n{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends $n{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y),ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Is=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(Su(a,c.x,l.x,d.x,p.x),Su(a,c.y,l.y,d.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:on,CubicBezierCurve:wo,CubicBezierCurve3:Va,EllipseCurve:Sr,LineCurve:To,LineCurve3:Ga,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Eo,SplineCurve:Is}),Wa=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ha[s.type]().fromJSON(s))}return this}},Ps=class extends Wa{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new To(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ao(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new wo(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Is(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Sr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wr=class extends Ps{constructor(t){super(t),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ps().fromJSON(s))}return this}};function Bp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=bd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Gp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let d=-1/0,p=-1/0;for(let m=e;m<s;m+=e){let f=i[m],x=i[m+1];f<a&&(a=f),x<c&&(c=x),f>d&&(d=f),x>p&&(p=x)}l=Math.max(d-a,p-c),l=l!==0?32767/l:0}return Co(r,o,e,a,c,l,0),o}function bd(i,t,e,n,s){let r;if(s===Qp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wu(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(Io(r),r=r.next),r}function Ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||$e(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Co(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Yp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?zp(i,n,s,r):Op(i)){t.push(c.i,i.i,l.i),Io(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=kp(Ds(i),t),Co(i,t,e,n,s,r,2)):o===2&&Vp(i,t,e,n,s,r):Co(Ds(i),t,e,n,s,r,1);break}}}function Op(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,d=Math.min(s,r,o),p=Math.min(a,c,l),m=Math.max(s,r,o),f=Math.max(a,c,l),x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=f&&no(s,a,r,c,o,l,x.x,x.y)&&$e(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function zp(i,t,e,n){let s=i.prev,r=i,o=i.next;if($e(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,d=s.y,p=r.y,m=o.y,f=Math.min(a,c,l),x=Math.min(d,p,m),g=Math.max(a,c,l),h=Math.max(d,p,m),u=Wl(f,x,t,e,n),v=Wl(g,h,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=u&&_&&_.z<=v;){if(y.x>=f&&y.x<=g&&y.y>=x&&y.y<=h&&y!==s&&y!==o&&no(a,d,c,p,l,m,y.x,y.y)&&$e(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=g&&_.y>=x&&_.y<=h&&_!==s&&_!==o&&no(a,d,c,p,l,m,_.x,_.y)&&$e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=u;){if(y.x>=f&&y.x<=g&&y.y>=x&&y.y<=h&&y!==s&&y!==o&&no(a,d,c,p,l,m,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=h&&_!==s&&_!==o&&no(a,d,c,p,l,m,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function kp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Tr(n,s)&&wd(n,e,e.next,s)&&Ro(n,s)&&Ro(s,n)&&(t.push(n.i,e.i,s.i),Io(e),Io(e.next),e=i=s),e=e.next}while(e!==i);return Ds(e)}function Vp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jp(o,a)){let c=Td(o,a);o=Ds(o,o.next),c=Ds(c,c.next),Co(o,t,e,n,s,r,0),Co(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=bd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push($p(l))}s.sort(Hp);for(let r=0;r<s.length;r++)e=Wp(s[r],e);return e}function Hp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Wp(i,t){let e=Xp(i,t);if(!e)return t;let n=Td(e,i);return Ds(n,n.next),Ds(e,e.next)}function Xp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Sd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Ro(e,i)&&(p<d||p===d&&(e.x>o.x||e.x===o.x&&qp(o,e)))&&(o=e,d=p)}e=e.next}while(e!==a);return o}function qp(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function Yp(i,t,e,n){let s=i;do s.z===0&&(s.z=Wl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zp(s)}function Zp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Wl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $p(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function no(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Sd(i,t,e,n,s,r,o,a)}function Jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kp(i,t)&&(Ro(i,t)&&Ro(t,i)&&jp(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Tr(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function wd(i,t,e,n){let s=Ea($e(i,t,e)),r=Ea($e(i,t,n)),o=Ea($e(e,n,i)),a=Ea($e(e,n,t));return!!(s!==r&&o!==a||s===0&&Aa(i,e,t)||r===0&&Aa(i,n,t)||o===0&&Aa(e,i,n)||a===0&&Aa(e,t,n))}function Aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ea(i){return i>0?1:i<0?-1:0}function Kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ro(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function jp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Td(i,t){let e=Xl(i.i,i.x,i.y),n=Xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wu(i,t,e,n){let s=Xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ql=class{static triangulate(t,e,n=2){return Bp(t,e,n)}},ws=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Tu(t),Au(n,t);let o=t.length;e.forEach(Tu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Au(n,e[c]);let a=ql.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Tu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Po=class i extends Te{constructor(t=new wr([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,h=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:tm,y,_=!1,b,w,E,T;u&&(y=u.getSpacedPoints(d),_=!0,m=!1,b=u.computeFrenetFrames(d,!1),w=new O,E=new O,T=new O),m||(h=0,f=0,x=0,g=0);let S=a.extractPoints(l),M=S.shape,C=S.holes;if(!ws.isClockWise(M)){M=M.reverse();for(let Z=0,j=C.length;Z<j;Z++){let it=C[Z];ws.isClockWise(it)&&(C[Z]=it.reverse())}}function N(Z){let it=10000000000000001e-36,ot=Z[0];for(let vt=1;vt<=Z.length;vt++){let pt=vt%Z.length,_t=Z[pt],Ht=_t.x-ot.x,Yt=_t.y-ot.y,L=Ht*Ht+Yt*Yt,A=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(ot.x),Math.abs(ot.y)),tt=it*A*A;if(L<=tt){Z.splice(pt,1),vt--;continue}ot=_t}}N(M),C.forEach(N);let B=C.length,k=M;for(let Z=0;Z<B;Z++){let j=C[Z];M=M.concat(j)}function D(Z,j,it){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(j,it)}let F=M.length;function I(Z,j,it){let ot,vt,pt,_t=Z.x-j.x,Ht=Z.y-j.y,Yt=it.x-Z.x,L=it.y-Z.y,A=_t*_t+Ht*Ht,tt=_t*L-Ht*Yt;if(Math.abs(tt)>Number.EPSILON){let at=Math.sqrt(A),gt=Math.sqrt(Yt*Yt+L*L),ut=j.x-Ht/at,Vt=j.y+_t/at,wt=it.x-L/gt,kt=it.y+Yt/gt,Wt=((wt-ut)*L-(kt-Vt)*Yt)/(_t*L-Ht*Yt);ot=ut+_t*Wt-Z.x,vt=Vt+Ht*Wt-Z.y;let Mt=ot*ot+vt*vt;if(Mt<=2)return new bt(ot,vt);pt=Math.sqrt(Mt/2)}else{let at=!1;_t>Number.EPSILON?Yt>Number.EPSILON&&(at=!0):_t<-Number.EPSILON?Yt<-Number.EPSILON&&(at=!0):Math.sign(Ht)===Math.sign(L)&&(at=!0),at?(ot=-Ht,vt=_t,pt=Math.sqrt(A)):(ot=_t,vt=Ht,pt=Math.sqrt(A/2))}return new bt(ot/pt,vt/pt)}let X=[];for(let Z=0,j=k.length,it=j-1,ot=Z+1;Z<j;Z++,it++,ot++)it===j&&(it=0),ot===j&&(ot=0),X[Z]=I(k[Z],k[it],k[ot]);let V=[],H,z=X.concat();for(let Z=0,j=B;Z<j;Z++){let it=C[Z];H=[];for(let ot=0,vt=it.length,pt=vt-1,_t=ot+1;ot<vt;ot++,pt++,_t++)pt===vt&&(pt=0),_t===vt&&(_t=0),H[ot]=I(it[ot],it[pt],it[_t]);V.push(H),z=z.concat(H)}let et;if(h===0)et=ws.triangulateShape(k,C);else{let Z=[],j=[];for(let it=0;it<h;it++){let ot=it/h,vt=f*Math.cos(ot*Math.PI/2),pt=x*Math.sin(ot*Math.PI/2)+g;for(let _t=0,Ht=k.length;_t<Ht;_t++){let Yt=D(k[_t],X[_t],pt);ft(Yt.x,Yt.y,-vt),ot===0&&Z.push(Yt)}for(let _t=0,Ht=B;_t<Ht;_t++){let Yt=C[_t];H=V[_t];let L=[];for(let A=0,tt=Yt.length;A<tt;A++){let at=D(Yt[A],H[A],pt);ft(at.x,at.y,-vt),ot===0&&L.push(at)}ot===0&&j.push(L)}}et=ws.triangulateShape(Z,j)}let mt=et.length,lt=x+g;for(let Z=0;Z<F;Z++){let j=m?D(M[Z],z[Z],lt):M[Z];_?(E.copy(b.normals[0]).multiplyScalar(j.x),w.copy(b.binormals[0]).multiplyScalar(j.y),T.copy(y[0]).add(E).add(w),ft(T.x,T.y,T.z)):ft(j.x,j.y,0)}for(let Z=1;Z<=d;Z++)for(let j=0;j<F;j++){let it=m?D(M[j],z[j],lt):M[j];_?(E.copy(b.normals[Z]).multiplyScalar(it.x),w.copy(b.binormals[Z]).multiplyScalar(it.y),T.copy(y[Z]).add(E).add(w),ft(T.x,T.y,T.z)):ft(it.x,it.y,p/d*Z)}for(let Z=h-1;Z>=0;Z--){let j=Z/h,it=f*Math.cos(j*Math.PI/2),ot=x*Math.sin(j*Math.PI/2)+g;for(let vt=0,pt=k.length;vt<pt;vt++){let _t=D(k[vt],X[vt],ot);ft(_t.x,_t.y,p+it)}for(let vt=0,pt=C.length;vt<pt;vt++){let _t=C[vt];H=V[vt];for(let Ht=0,Yt=_t.length;Ht<Yt;Ht++){let L=D(_t[Ht],H[Ht],ot);_?ft(L.x,L.y+y[d-1].y,y[d-1].x+it):ft(L.x,L.y,p+it)}}}q(),$();function q(){let Z=s.length/3;if(m){let j=0,it=F*j;for(let ot=0;ot<mt;ot++){let vt=et[ot];dt(vt[2]+it,vt[1]+it,vt[0]+it)}j=d+h*2,it=F*j;for(let ot=0;ot<mt;ot++){let vt=et[ot];dt(vt[0]+it,vt[1]+it,vt[2]+it)}}else{for(let j=0;j<mt;j++){let it=et[j];dt(it[2],it[1],it[0])}for(let j=0;j<mt;j++){let it=et[j];dt(it[0]+F*d,it[1]+F*d,it[2]+F*d)}}n.addGroup(Z,s.length/3-Z,0)}function $(){let Z=s.length/3,j=0;nt(k,j),j+=k.length;for(let it=0,ot=C.length;it<ot;it++){let vt=C[it];nt(vt,j),j+=vt.length}n.addGroup(Z,s.length/3-Z,1)}function nt(Z,j){let it=Z.length;for(;--it>=0;){let ot=it,vt=it-1;vt<0&&(vt=Z.length-1);for(let pt=0,_t=d+h*2;pt<_t;pt++){let Ht=F*pt,Yt=F*(pt+1),L=j+ot+Ht,A=j+vt+Ht,tt=j+vt+Yt,at=j+ot+Yt;W(L,A,tt,at)}}}function ft(Z,j,it){c.push(Z),c.push(j),c.push(it)}function dt(Z,j,it){J(Z),J(j),J(it);let ot=s.length/3,vt=v.generateTopUV(n,s,ot-3,ot-2,ot-1);P(vt[0]),P(vt[1]),P(vt[2])}function W(Z,j,it,ot){J(Z),J(j),J(ot),J(j),J(it),J(ot);let vt=s.length/3,pt=v.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);P(pt[0]),P(pt[1]),P(pt[3]),P(pt[1]),P(pt[2]),P(pt[3])}function J(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function P(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return em(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ha[s.type]().fromJSON(s)),new i(n,t.options)}},tm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],d=t[s*3+1];return[new bt(r,o),new bt(a,c),new bt(l,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],p=t[n*3+2],m=t[s*3],f=t[s*3+1],x=t[s*3+2],g=t[r*3],h=t[r*3+1],u=t[r*3+2];return Math.abs(a-d)<Math.abs(o-l)?[new bt(o,1-c),new bt(l,1-p),new bt(m,1-x),new bt(g,1-u)]:[new bt(a,1-c),new bt(d,1-p),new bt(f,1-x),new bt(h,1-u)]}};function em(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ls=class i extends bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Do=class i extends Te{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],d=1/e,p=new O,m=new bt,f=new O,x=new O,g=new O,h=0,u=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:h=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,f.x=u*1,f.y=-h,f.z=u*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:h=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,f.x=u*1,f.y=-h,f.z=u*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(x)}for(let v=0;v<=e;v++){let y=n+v*d*s,_=Math.sin(y),b=Math.cos(y);for(let w=0;w<=t.length-1;w++){p.x=t[w].x*_,p.y=t[w].y,p.z=t[w].x*b,o.push(p.x,p.y,p.z),m.x=v/e,m.y=w/(t.length-1),a.push(m.x,m.y);let E=c[3*w+0]*_,T=c[3*w+1],S=c[3*w+0]*b;l.push(E,T,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,b=_,w=_+t.length,E=_+t.length+1,T=_+1;r.push(b,w,T),r.push(E,T,w)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Bn=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,p=t/a,m=e/c,f=[],x=[],g=[],h=[];for(let u=0;u<d;u++){let v=u*m-o;for(let y=0;y<l;y++){let _=y*p-r;x.push(_,-v,0),g.push(0,0,1),h.push(y/a),h.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<a;v++){let y=v+l*u,_=v+l*(u+1),b=v+1+l*(u+1),w=v+1+l*u;f.push(y,_,w),f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Lo=class i extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],d=[],p=t,m=(e-t)/s,f=new O,x=new bt;for(let g=0;g<=s;g++){for(let h=0;h<=n;h++){let u=r+h/n*o;f.x=p*Math.cos(u),f.y=p*Math.sin(u),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,d.push(x.x,x.y)}p+=m}for(let g=0;g<s;g++){let h=g*(n+1);for(let u=0;u<n;u++){let v=u+h,y=v,_=v+n+1,b=v+n+2,w=v+1;a.push(y,_,w),a.push(_,b,w)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var nn=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],p=new O,m=new O,f=[],x=[],g=[],h=[];for(let u=0;u<=n;u++){let v=[],y=u/n,_=0;u===0&&o===0?_=.5/e:u===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let w=b/e;p.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),p.y=t*Math.cos(o+y*a),p.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),x.push(p.x,p.y,p.z),m.copy(p).normalize(),g.push(m.x,m.y,m.z),h.push(w+_,1-y),v.push(l++)}d.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let y=d[u][v+1],_=d[u][v],b=d[u+1][v],w=d[u+1][v+1];(u!==0||o>0)&&f.push(y,_,w),(u!==n-1||c<Math.PI)&&f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ei=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],d=new O,p=new O,m=new O;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){let g=x/s*r,h=f/n*Math.PI*2;p.x=(t+e*Math.cos(h))*Math.cos(g),p.y=(t+e*Math.cos(h))*Math.sin(g),p.z=e*Math.sin(h),a.push(p.x,p.y,p.z),d.x=t*Math.cos(g),d.y=t*Math.sin(g),m.subVectors(p,d).normalize(),c.push(m.x,m.y,m.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){let g=(s+1)*f+x-1,h=(s+1)*(f-1)+x-1,u=(s+1)*(f-1)+x,v=(s+1)*f+x;o.push(g,h,v),o.push(h,u,v)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var On=class i extends Te{constructor(t=new Eo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new bt,d=new O,p=[],m=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(m,3)),this.setAttribute("uv",new Kt(f,2));function g(){for(let y=0;y<e;y++)h(y);h(r===!1?e:0),v(),u()}function h(y){d=t.getPointAt(y/e,d);let _=o.normals[y],b=o.binormals[y];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,T=Math.sin(E),S=-Math.cos(E);c.x=S*_.x+T*b.x,c.y=S*_.y+T*b.y,c.z=S*_.z+T*b.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=d.x+n*c.x,a.y=d.y+n*c.y,a.z=d.z+n*c.z,p.push(a.x,a.y,a.z)}}function u(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let b=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),E=(s+1)*y+_,T=(s+1)*(y-1)+_;x.push(b,w,T),x.push(w,E,T)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ke=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Uo=class extends si{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var je=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xa=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ca(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kl:r=t,a=2*e-n;break;case Vl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:o=t,c=2*n-e;break;case Vl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),g=x*x,h=g*x,u=-m*h+2*m*g-m*x,v=(1+m)*h+(-1.5-2*m)*g+(-.5+m)*x+1,y=(-1-f)*h+(1.5+f)*g+.5*x,_=f*h-f*g;for(let b=0;b!==a;++b)r[b]=u*o[d+b]+v*o[l+b]+y*o[c+b]+_*o[p+b];return r}},Za=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),p=1-d;for(let m=0;m!==a;++m)r[m]=o[l+m]*p+o[c+m]*d;return r}},$a=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&nm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,m=p-n,f=p+n;for(let x=0;x!==n;++x){let g=e[p+x];if(g!==e[m+x]||g!==e[f+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,m=o*n;for(let f=0;f!==n;++f)e[m+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=La;var hs=class extends Jn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ao;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="number";var ja=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let d=l+a;l!==d;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},No=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Jn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ao;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,p){return l.push(d,p),this},this.removeHandler=function(d){let p=l.indexOf(d);return p!==-1&&l.splice(p,2),this},this.getHandler=function(d){for(let p=0,m=l.length;p<m;p+=2){let f=l[p],x=l[p+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ad=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fo=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Bl=new be,Eu=new O,Cu=new O,nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),Bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ru=new be,eo=new O,Ol=new O,Yl=class extends nc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),eo.setFromMatrixPosition(t.matrixWorld),n.position.copy(eo),Ol.copy(n.position),Ol.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ol),n.updateMatrixWorld(),s.makeTranslation(-eo.x,-eo.y,-eo.z),Ru.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru,n.coordinateSystem,n.reversedDepth)}},Bo=class extends Ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Oo=class extends mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zl=class extends nc{constructor(){super(new Oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Zl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ic=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var mh="\\[\\]\\.:\\/",im=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",sm="[^"+mh.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",gh),om=/(WCOD+)?/.source.replace("WCOD",sm),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),lm=new RegExp("^"+rm+om+am+cm+"$"),hm=["material","materials","bones","map"],$l=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(im,"")}static parseTrackName(t){let e=lm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=$l;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c1=new Float32Array(1);var Iu=new be,Hi=class{constructor(t,e,n=0,s=1/0){this.ray=new xr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Iu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iu),this}intersectObject(t,e=!0,n=[]){return Jl(t,this,n,e),n.sort(Pu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Jl(t[s],this,n,e);return n.sort(Pu),n}};function Pu(i,t){return i.distance-t.distance}function Jl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Jl(r[o],t,e,!0)}}function xh(i,t,e,n){let s=um(n);switch(e){case oh:return i*t;case _c:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case ch:return i*t*2/s.components*s.byteLength;case yc:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case Mc:return i*t*4/s.components*s.byteLength;case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Tc:return Math.max(i,16)*Math.max(t,8)/4;case bc:case wc:return Math.max(i,8)*Math.max(t,8)/2;case Ac:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(i){switch(i){case Kn:case nh:return{byteLength:1,components:1};case Cr:case ih:case ps:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case fs:case mc:case xi:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,p=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let d=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,d);else{p.sort((f,x)=>f.start-x.start);let m=0;for(let f=1;f<p.length;f++){let x=p[m],g=p[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++m,p[m]=g)}p.length=m+1;for(let f=0,x=p.length;f<x;f++){let g=p[f];i.bufferSubData(l,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`struct PhysicalMaterial {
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
}`,g0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:xm,alphahash_pars_fragment:_m,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:Mm,alphatest_pars_fragment:bm,aomap_fragment:Sm,aomap_pars_fragment:wm,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Em,beginnormal_vertex:Cm,bsdfs:Rm,iridescence_fragment:Im,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Nm,color_fragment:Fm,color_pars_fragment:Bm,color_pars_vertex:Om,color_vertex:zm,common:km,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:$m,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Km,envmap_pars_vertex:jm,envmap_physical_pars_fragment:l0,envmap_vertex:Qm,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:c0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:d0,lights_phong_pars_fragment:f0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:_0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:b0,map_fragment:S0,map_pars_fragment:w0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:C0,morphinstance_vertex:R0,morphcolor_vertex:I0,morphnormal_vertex:P0,morphtarget_pars_vertex:D0,morphtarget_vertex:L0,normal_fragment_begin:U0,normal_fragment_maps:N0,normal_pars_fragment:F0,normal_pars_vertex:B0,normal_vertex:O0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:H0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:$0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Q0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:cg,tonemapping_pars_fragment:lg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:_g,backgroundCube_frag:vg,cube_vert:yg,cube_frag:Mg,depth_vert:bg,depth_frag:Sg,distanceRGBA_vert:wg,distanceRGBA_frag:Tg,equirect_vert:Ag,equirect_frag:Eg,linedashed_vert:Cg,linedashed_frag:Rg,meshbasic_vert:Ig,meshbasic_frag:Pg,meshlambert_vert:Dg,meshlambert_frag:Lg,meshmatcap_vert:Ug,meshmatcap_frag:Ng,meshnormal_vert:Fg,meshnormal_frag:Bg,meshphong_vert:Og,meshphong_frag:zg,meshphysical_vert:kg,meshphysical_frag:Vg,meshtoon_vert:Gg,meshtoon_frag:Hg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:$g},zt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Ri={basic:{uniforms:Pn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Pn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Pn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Pn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Pn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Pn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Pn([zt.points,zt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Pn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Pn([zt.common,zt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Pn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Pn([zt.sprite,zt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Pn([zt.common,zt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Pn([zt.lights,zt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Ri.physical={uniforms:Pn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var jc={r:0,b:0,g:0},Bs=new un,Jg=new be;function Kg(i,t,e,n,s,r,o){let a=new Ft(0),c=r===!0?0:1,l,d,p=null,m=0,f=null;function x(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1,b=x(y);b===null?u(a,c):b&&b.isColor&&(u(b,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(y,_){let b=x(_);b&&(b.isCubeTexture||b.mapping===ko)?(d===void 0&&(d=new he(new Ti(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Fs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Bs.copy(_.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Bs)),d.material.toneMapped=Ae.getTransfer(b.colorSpace)!==Ne,(p!==b||m!==b.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,p=b,m=b.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new he(new Bn(2,2),new Sn({name:"BackgroundMaterial",uniforms:Fs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(b.colorSpace)!==Ne,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(p!==b||m!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,p=b,m=b.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function u(y,_){y.getRGB(jc,fh(i)),n.buffers.color.setClear(jc.r,jc.g,jc.b,_,o)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,u(a,c)},render:g,addToRenderList:h,dispose:v}}function jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(M,C,U,N,B){let k=!1,D=p(N,U,C);r!==D&&(r=D,l(r.object)),k=f(M,N,U,B),k&&x(M,N,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(M,C,U,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function p(M,C,U){let N=U.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let k=B[C.id];k===void 0&&(k={},B[C.id]=k);let D=k[N];return D===void 0&&(D=m(c()),k[N]=D),D}function m(M){let C=[],U=[],N=[];for(let B=0;B<e;B++)C[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,C,U,N){let B=r.attributes,k=C.attributes,D=0,F=U.getAttributes();for(let I in F)if(F[I].location>=0){let V=B[I],H=k[I];if(H===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),V===void 0||V.attribute!==H||H&&V.data!==H.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function x(M,C,U,N){let B={},k=C.attributes,D=0,F=U.getAttributes();for(let I in F)if(F[I].location>=0){let V=k[I];V===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));let H={};H.attribute=V,V&&V.data&&(H.data=V.data),B[I]=H,D++}r.attributes=B,r.attributesNum=D,r.index=N}function g(){let M=r.newAttributes;for(let C=0,U=M.length;C<U;C++)M[C]=0}function h(M){u(M,0)}function u(M,C){let U=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;U[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),B[M]!==C&&(i.vertexAttribDivisor(M,C),B[M]=C)}function v(){let M=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==M[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function y(M,C,U,N,B,k,D){D===!0?i.vertexAttribIPointer(M,C,U,B,k):i.vertexAttribPointer(M,C,U,N,B,k)}function _(M,C,U,N){g();let B=N.attributes,k=U.getAttributes(),D=C.defaultAttributeValues;for(let F in k){let I=k[F];if(I.location>=0){let X=B[F];if(X===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){let V=X.normalized,H=X.itemSize,z=t.get(X);if(z===void 0)continue;let et=z.buffer,mt=z.type,lt=z.bytesPerElement,q=mt===i.INT||mt===i.UNSIGNED_INT||X.gpuType===mc;if(X.isInterleavedBufferAttribute){let $=X.data,nt=$.stride,ft=X.offset;if($.isInstancedInterleavedBuffer){for(let dt=0;dt<I.locationSize;dt++)u(I.location+dt,$.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let dt=0;dt<I.locationSize;dt++)h(I.location+dt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let dt=0;dt<I.locationSize;dt++)y(I.location+dt,H/I.locationSize,mt,V,nt*lt,(ft+H/I.locationSize*dt)*lt,q)}else{if(X.isInstancedBufferAttribute){for(let $=0;$<I.locationSize;$++)u(I.location+$,X.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let $=0;$<I.locationSize;$++)h(I.location+$);i.bindBuffer(i.ARRAY_BUFFER,et);for(let $=0;$<I.locationSize;$++)y(I.location+$,H/I.locationSize,mt,V,H*lt,H/I.locationSize*$*lt,q)}}else if(D!==void 0){let V=D[F];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(I.location,V);break;case 3:i.vertexAttrib3fv(I.location,V);break;case 4:i.vertexAttrib4fv(I.location,V);break;default:i.vertexAttrib1fv(I.location,V)}}}}v()}function b(){T();for(let M in n){let C=n[M];for(let U in C){let N=C[U];for(let B in N)d(N[B].object),delete N[B];delete C[U]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let U in C){let N=C[U];for(let B in N)d(N[B].object),delete N[B];delete C[U]}delete n[M.id]}function E(M){for(let C in n){let U=n[C];if(U[M.id]===void 0)continue;let N=U[M.id];for(let B in N)d(N[B].object),delete N[B];delete U[M.id]}}function T(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:h,disableUnusedAttributes:v}}function Qg(i,t,e){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,p){p!==0&&(i.drawArraysInstanced(n,l,d,p),e.update(d,n,p))}function a(l,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,p);let f=0;for(let x=0;x<p;x++)f+=d[x];e.update(f,n,1)}function c(l,d,p,m){if(p===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],d[x],m[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,m,0,p);let x=0;for(let g=0;g<p;g++)x+=d[g]*m[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Xn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Kn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==xi&&!T)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let p=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function ex(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Rn,a=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let f=p.length!==0||m||n!==0||s;return s=m,n=p.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=d(p,m,0)},this.setState=function(p,m,f){let x=p.clippingPlanes,g=p.clipIntersection,h=p.clipShadows,u=i.get(p);if(!s||x===null||x.length===0||r&&!h)r?d(null):l();else{let v=r?0:n,y=v*4,_=u.clippingState||null;c.value=_,_=d(x,m,y,f);for(let b=0;b!==y;++b)_[b]=e[b];u.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,m,f,x){let g=p!==null?p.length:0,h=null;if(g!==0){if(h=c.value,x!==!0||h===null){let u=f+g*4,v=m.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<u)&&(h=new Float32Array(u));for(let y=0,_=f;y!==g;++y,_+=4)o.copy(p[y]).applyMatrix4(v,a),o.normal.toArray(h,_),h[_+3]=o.constant}c.value=h,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,h}}function nx(i){let t=new WeakMap;function e(o,a){return a===dc?o.mapping=Us:a===fc&&(o.mapping=Ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===dc||a===fc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new za(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dr=4,Ed=[.125,.215,.35,.446,.526,.582],ks=20,_h=new Oo,Cd=new Ft,vh=null,yh=0,Mh=0,bh=!1,zs=(1+Math.sqrt(5))/2,Pr=1/zs,Rd=[new O(-zs,Pr,0),new O(zs,Pr,0),new O(-Pr,0,zs),new O(Pr,0,zs),new O(0,zs,-Pr),new O(0,zs,Pr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ix=new O,el=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ix}=r;vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vh,yh,Mh),this._renderer.xr.enabled=bh,t.scissorTest=!1,Qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:ps,format:Xn,colorSpace:Es,depthBuffer:!1},s=Id(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sx(r)),this._blurMaterial=rx(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,_h)}_sceneToCubeUV(t,e,n,s,r){let c=new hn(90,1,e,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,m=p.autoClear,f=p.toneMapping;p.getClearColor(Cd),p.toneMapping=Xi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null));let g=new dn({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),h=new he(new Ti,g),u=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,u=!0):(g.color.copy(Cd),u=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[y]));let b=this._cubeSize;Qc(s,_*b,y>2?b:0,b,b),p.setRenderTarget(s),u&&p.render(h,c),p.render(t,c)}h.geometry.dispose(),h.material.dispose(),p.toneMapping=f,p.autoClear=m,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Qc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,_h)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rd[(s-r-1)%Rd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,p=new he(this._lodPlanes[s],l),m=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ks-1),g=r/x,h=isFinite(r)?1+Math.floor(d*g):ks;h>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${ks}`);let u=[],v=0;for(let E=0;E<ks;++E){let T=E/g,S=Math.exp(-T*T/2);u.push(S),E===0?v+=S:E<h&&(v+=2*S)}for(let E=0;E<u.length;E++)u[E]=u[E]/v;m.envMap.value=t.texture,m.samples.value=h,m.weights.value=u,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=x,m.mipInt.value=y-n;let _=this._sizeLods[s],b=3*_*(s>y-Dr?s-y+Dr:0),w=4*(this._cubeSize-_);Qc(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(p,_h)}};function sx(i){let t=[],e=[],n=[],s=i,r=i-Dr+1+Ed.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Dr?c=Ed[o-i+Dr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),d=-l,p=1+l,m=[d,d,p,d,p,p,d,d,p,p,d,p],f=6,x=6,g=3,h=2,u=1,v=new Float32Array(g*x*f),y=new Float32Array(h*x*f),_=new Float32Array(u*x*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,T=w>2?0:-1,S=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];v.set(S,g*x*w),y.set(m,h*x*w);let M=[w,w,w,w,w,w];_.set(M,u*x*w)}let b=new Te;b.setAttribute("position",new Xe(v,g)),b.setAttribute("uv",new Xe(y,h)),b.setAttribute("faceIndex",new Xe(_,u)),t.push(b),s>Dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Id(i,t,e){let n=new ii(i,t,e);return n.texture.mapping=ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rx(i,t,e){let n=new Float32Array(ks),s=new O(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Pd(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Dd(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function ox(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===dc||c===fc,d=c===Us||c===Ns;if(l||d){let p=t.get(a),m=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new el(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new el(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let c=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cx(i,t,e,n){let s={},r=new WeakMap;function o(p){let m=p.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(t.remove(f),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(p,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function c(p){let m=p.attributes;for(let f in m)t.update(m[f],i.ARRAY_BUFFER)}function l(p){let m=[],f=p.index,x=p.attributes.position,g=0;if(f!==null){let v=f.array;g=f.version;for(let y=0,_=v.length;y<_;y+=3){let b=v[y+0],w=v[y+1],E=v[y+2];m.push(b,w,w,E,E,b)}}else if(x!==void 0){let v=x.array;g=x.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let b=y+0,w=y+1,E=y+2;m.push(b,w,w,E,E,b)}}else return;let h=new(dh(m)?po:fo)(m,1);h.version=g;let u=r.get(p);u&&t.remove(u),r.set(p,h)}function d(p){let m=r.get(p);if(m){let f=p.index;f!==null&&m.version<f.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:d}}function lx(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,f){i.drawElements(n,f,r,m*o),e.update(f,n,1)}function l(m,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,m*o,x),e.update(f,n,x))}function d(m,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,x);let h=0;for(let u=0;u<x;u++)h+=f[u];e.update(h,n,1)}function p(m,f,x,g){if(x===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<m.length;u++)l(m[u]/o,f[u],g[u]);else{h.multiDrawElementsInstancedWEBGL(n,f,0,r,m,0,g,0,x);let u=0;for(let v=0;v<x;v++)u+=f[v]*g[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,t,e){let n=new WeakMap,s=new we;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=d!==void 0?d.length:0,m=n.get(a);if(m===void 0||m.count!==p){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*p),E=new uo(w,_,b,p);E.type=xi,E.needsUpdate=!0;let T=y*4;for(let M=0;M<p;M++){let C=h[M],U=u[M],N=v[M],B=_*b*4*M;for(let k=0;k<C.count;k++){let D=k*T;f===!0&&(s.fromBufferAttribute(C,k),w[B+D+0]=s.x,w[B+D+1]=s.y,w[B+D+2]=s.z,w[B+D+3]=0),x===!0&&(s.fromBufferAttribute(U,k),w[B+D+4]=s.x,w[B+D+5]=s.y,w[B+D+6]=s.z,w[B+D+7]=0),g===!0&&(s.fromBufferAttribute(N,k),w[B+D+8]=s.x,w[B+D+9]=s.y,w[B+D+10]=s.z,w[B+D+11]=N.itemSize===4?s.w:1)}}m={count:p,texture:E,size:new bt(_,b)},n.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function dx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,p=t.get(c,d);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return p}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Kd=new Fn,Ld=new yo(1,1),jd=new uo,Qd=new Ba,tf=new go,Ud=[],Nd=[],Fd=new Float32Array(16),Bd=new Float32Array(9),Od=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Od.set(n),i.uniformMatrix2fv(this.addr,!1,Od),pn(e,n)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),pn(e,n)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),pn(e,n)}}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ld.compareFunction=lh,r=Ld):r=Kd,e.setTexture2D(t||r,s)}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qd,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tf,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jd,s)}function Dx(i){switch(i){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Tx;case 36295:return Ax;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}function Lx(i,t){i.uniform1fv(this.addr,t)}function Ux(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Nx(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function Fx(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function Bx(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ox(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zx(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kx(i,t){i.uniform1iv(this.addr,t)}function Vx(i,t){i.uniform2iv(this.addr,t)}function Gx(i,t){i.uniform3iv(this.addr,t)}function Hx(i,t){i.uniform4iv(this.addr,t)}function Wx(i,t){i.uniform1uiv(this.addr,t)}function Xx(i,t){i.uniform2uiv(this.addr,t)}function qx(i,t){i.uniform3uiv(this.addr,t)}function Yx(i,t){i.uniform4uiv(this.addr,t)}function Zx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kd,r[o])}function $x(i,t,e){let n=this.cache,s=t.length,r=il(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qd,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tf,r[o])}function Kx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jd,r[o])}function jx(i){switch(i){case 5126:return Lx;case 35664:return Ux;case 35665:return Nx;case 35666:return Fx;case 35674:return Bx;case 35675:return Ox;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Vx;case 35668:case 35672:return Gx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Kx}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dx(e.type)}},Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function zd(i,t){i.seq.push(t),i.map[t.id]=t}function Qx(i,t,e){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),o=Sh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){zd(e,l===void 0?new wh(a,i,t):new Th(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Ah(a),zd(e,p)),e=p}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t_=37297,e_=0;function n_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vd=new ue;function i_(i){Ae._getMatrix(Vd,Ae.workingColorSpace,i);let t=`mat3( ${Vd.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case co:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n_(i.getShaderSource(t),a)}else return r}function s_(i,t){let e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r_(i,t){let e;switch(t){case td:e="Linear";break;case ed:e="Reinhard";break;case nd:e="Cineon";break;case id:e="ACESFilmic";break;case rd:e="AgX";break;case od:e="Neutral";break;case sd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tl=new O;function o_(){Ae.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function c_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Yo(i){return i!==""}function Hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(h_,d_)}var u_=new Map;function d_(i,t){let e=ge[t];if(e===void 0){let n=u_.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Eh(e)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(f_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function m_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function g_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ns&&(t="ENVMAP_MODE_REFRACTION"),t}function __(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zo:t="ENVMAP_BLENDING_MULTIPLY";break;case ju:t="ENVMAP_BLENDING_MIX";break;case Qu:t="ENVMAP_BLENDING_ADD";break}return t}function v_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=m_(e),l=g_(e),d=x_(e),p=__(e),m=v_(e),f=a_(e),x=c_(r),g=s.createProgram(),h,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Yo).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Yo).join(`
`),u.length>0&&(u+=`
`)):(h=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),u=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?ge.tonemapping_pars_fragment:"",e.toneMapping!==Xi?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yo).join(`
`)),o=Eh(o),o=Hd(o,e),o=Wd(o,e),a=Eh(a),a=Hd(a,e),a=Wd(a,e),o=Xd(o),a=Xd(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=v+h+o,_=v+u+a,b=kd(s,s.VERTEX_SHADER,y),w=kd(s,s.FRAGMENT_SHADER,_);s.attachShader(g,b),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(w)||"",k=U.trim(),D=N.trim(),F=B.trim(),I=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,w);else{let V=Gd(s,b,"vertex"),H=Gd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+V+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||F==="")&&(X=!1);X&&(C.diagnostics={runnable:I,programLog:k,vertexShader:{log:D,prefix:h},fragmentShader:{log:F,prefix:u}})}s.deleteShader(b),s.deleteShader(w),T=new Lr(s,g),S=l_(s,g)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,t_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var M_=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rh(t),e.set(t,n)),n}},Rh=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function b_(i,t,e,n,s,r,o){let a=new _r,c=new Ch,l=new Set,d=[],p=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function h(S,M,C,U,N){let B=U.fog,k=N.geometry,D=S.isMeshStandardMaterial?U.environment:null,F=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),I=F&&F.mapping===ko?F.image.height:null,X=x[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let V=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,H=V!==void 0?V.length:0,z=0;k.morphAttributes.position!==void 0&&(z=1),k.morphAttributes.normal!==void 0&&(z=2),k.morphAttributes.color!==void 0&&(z=3);let et,mt,lt,q;if(X){let Et=Ri[X];et=Et.vertexShader,mt=Et.fragmentShader}else et=S.vertexShader,mt=S.fragmentShader,c.update(S),lt=c.getVertexShaderID(S),q=c.getFragmentShaderID(S);let $=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),ft=N.isInstancedMesh===!0,dt=N.isBatchedMesh===!0,W=!!S.map,J=!!S.matcap,P=!!F,Z=!!S.aoMap,j=!!S.lightMap,it=!!S.bumpMap,ot=!!S.normalMap,vt=!!S.displacementMap,pt=!!S.emissiveMap,_t=!!S.metalnessMap,Ht=!!S.roughnessMap,Yt=S.anisotropy>0,L=S.clearcoat>0,A=S.dispersion>0,tt=S.iridescence>0,at=S.sheen>0,gt=S.transmission>0,ut=Yt&&!!S.anisotropyMap,Vt=L&&!!S.clearcoatMap,wt=L&&!!S.clearcoatNormalMap,kt=L&&!!S.clearcoatRoughnessMap,Wt=tt&&!!S.iridescenceMap,Mt=tt&&!!S.iridescenceThicknessMap,Pt=at&&!!S.sheenColorMap,ne=at&&!!S.sheenRoughnessMap,$t=!!S.specularMap,It=!!S.specularColorMap,se=!!S.specularIntensityMap,Y=gt&&!!S.transmissionMap,Tt=gt&&!!S.thicknessMap,At=!!S.gradientMap,Ot=!!S.alphaMap,St=S.alphaTest>0,xt=!!S.alphaHash,qt=!!S.extensions,Ut=Xi;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let ht={shaderID:X,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:mt,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:dt,batchingColor:dt&&N._colorsTexture!==null,instancing:ft,instancingColor:ft&&N.instanceColor!==null,instancingMorph:ft&&N.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Es,alphaToCoverage:!!S.alphaToCoverage,map:W,matcap:J,envMap:P,envMapMode:P&&F.mapping,envMapCubeUVHeight:I,aoMap:Z,lightMap:j,bumpMap:it,normalMap:ot,displacementMap:m&&vt,emissiveMap:pt,normalMapObjectSpace:ot&&S.normalMapType===hd,normalMapTangentSpace:ot&&S.normalMapType===qo,metalnessMap:_t,roughnessMap:Ht,anisotropy:Yt,anisotropyMap:ut,clearcoat:L,clearcoatMap:Vt,clearcoatNormalMap:wt,clearcoatRoughnessMap:kt,dispersion:A,iridescence:tt,iridescenceMap:Wt,iridescenceThicknessMap:Mt,sheen:at,sheenColorMap:Pt,sheenRoughnessMap:ne,specularMap:$t,specularColorMap:It,specularIntensityMap:se,transmission:gt,transmissionMap:Y,thicknessMap:Tt,gradientMap:At,opaque:S.transparent===!1&&S.blending===Ts&&S.alphaToCoverage===!1,alphaMap:Ot,alphaTest:St,alphaHash:xt,combine:S.combine,mapUv:W&&g(S.map.channel),aoMapUv:Z&&g(S.aoMap.channel),lightMapUv:j&&g(S.lightMap.channel),bumpMapUv:it&&g(S.bumpMap.channel),normalMapUv:ot&&g(S.normalMap.channel),displacementMapUv:vt&&g(S.displacementMap.channel),emissiveMapUv:pt&&g(S.emissiveMap.channel),metalnessMapUv:_t&&g(S.metalnessMap.channel),roughnessMapUv:Ht&&g(S.roughnessMap.channel),anisotropyMapUv:ut&&g(S.anisotropyMap.channel),clearcoatMapUv:Vt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:wt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(S.sheenRoughnessMap.channel),specularMapUv:$t&&g(S.specularMap.channel),specularColorMapUv:It&&g(S.specularColorMap.channel),specularIntensityMapUv:se&&g(S.specularIntensityMap.channel),transmissionMapUv:Y&&g(S.transmissionMap.channel),thicknessMapUv:Tt&&g(S.thicknessMap.channel),alphaMapUv:Ot&&g(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ot||Yt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(W||Ot),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:nt,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:z,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:W&&S.map.isVideoTexture===!0&&Ae.getTransfer(S.map.colorSpace)===Ne,decodeVideoTextureEmissive:pt&&S.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(S.emissiveMap.colorSpace)===Ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Me,flipSided:S.side===zn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function u(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=x[S.type],C;if(M){let U=Ri[M];C=Kc.clone(U.uniforms)}else C=S.uniforms;return C}function b(S,M){let C;for(let U=0,N=d.length;U<N;U++){let B=d[U];if(B.cacheKey===M){C=B,++C.usedTimes;break}}return C===void 0&&(C=new y_(i,M,S,r),d.push(C)),C}function w(S){if(--S.usedTimes===0){let M=d.indexOf(S);d[M]=d[d.length-1],d.pop(),S.destroy()}}function E(S){c.remove(S)}function T(){c.dispose()}return{getParameters:h,getProgramCacheKey:u,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:d,dispose:T}}function S_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,m,f,x,g,h){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:m,material:f,groupOrder:x,renderOrder:p.renderOrder,z:g,group:h},i[t]=u):(u.id=p.id,u.object=p,u.geometry=m,u.material=f,u.groupOrder=x,u.renderOrder=p.renderOrder,u.z=g,u.group=h),t++,u}function a(p,m,f,x,g,h){let u=o(p,m,f,x,g,h);f.transmission>0?n.push(u):f.transparent===!0?s.push(u):e.push(u)}function c(p,m,f,x,g,h){let u=o(p,m,f,x,g,h);f.transmission>0?n.unshift(u):f.transparent===!0?s.unshift(u):e.unshift(u)}function l(p,m){e.length>1&&e.sort(p||w_),n.length>1&&n.sort(m||Yd),s.length>1&&s.sort(m||Yd)}function d(){for(let p=t,m=i.length;p<m;p++){let f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function T_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zd,i.set(n,[o])):s>=r.length?(o=new Zd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ft};break;case"SpotLight":e={position:new O,direction:new O,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function E_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I_(i){let t=new A_,e=E_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new be,o=new be;function a(l){let d=0,p=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,x=0,g=0,h=0,u=0,v=0,y=0,_=0,b=0,w=0,E=0;l.sort(R_);for(let S=0,M=l.length;S<M;S++){let C=l[S],U=C.color,N=C.intensity,B=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=U.r*N,p+=U.g*N,m+=U.b*N;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],N);E++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,I=e.get(C);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=D,f++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(U).multiplyScalar(N),D.distance=B,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[g]=D;let F=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,F.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[g]=F.matrix,C.castShadow){let I=e.get(C);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,n.spotShadow[g]=I,n.spotShadowMap[g]=k,_++}g++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(U).multiplyScalar(N),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[h]=D,h++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let F=C.shadow,I=e.get(C);I.shadowIntensity=F.intensity,I.shadowBias=F.bias,I.shadowNormalBias=F.normalBias,I.shadowRadius=F.radius,I.shadowMapSize=F.mapSize,I.shadowCameraNear=F.camera.near,I.shadowCameraFar=F.camera.far,n.pointShadow[x]=I,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=C.shadow.matrix,y++}n.point[x]=D,x++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(N),D.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[u]=D,u++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=m;let T=n.hash;(T.directionalLength!==f||T.pointLength!==x||T.spotLength!==g||T.rectAreaLength!==h||T.hemiLength!==u||T.numDirectionalShadows!==v||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==b||T.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=h,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,T.directionalLength=f,T.pointLength=x,T.spotLength=g,T.rectAreaLength=h,T.hemiLength=u,T.numDirectionalShadows=v,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=b,T.numLightProbes=E,n.version=C_++)}function c(l,d){let p=0,m=0,f=0,x=0,g=0,h=d.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){let y=l[u];if(y.isDirectionalLight){let _=n.directional[p];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(h),p++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(h),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(h),f++}else if(y.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(h),o.identity(),r.copy(y.matrixWorld),r.premultiply(h),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let _=n.point[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(h),m++}else if(y.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(h),g++}}}return{setup:a,setupView:c,state:n}}function $d(i){let t=new I_(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function P_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $d(i),t.set(s,[a])):r>=o.length?(a=new $d(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`;function U_(i,t,e){let n=new Mr,s=new bt,r=new bt,o=new we,a=new Xa({depthPacking:ld}),c=new qa,l={},d=e.maxTextureSize,p={[Vi]:zn,[zn]:Vi,[Me]:Me},m=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:D_,fragmentShader:L_}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let x=new Te;x.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new he(x,m),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let u=this.type;this.render=function(w,E,T){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Wi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=u!==Ci&&this.type===Ci,B=u===Ci&&this.type!==Ci;for(let k=0,D=w.length;k<D;k++){let F=w[k],I=F.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let X=I.getFrameExtents();if(s.multiply(X),r.copy(I.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/X.x),s.x=r.x*X.x,I.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/X.y),s.y=r.y*X.y,I.mapSize.y=r.y)),I.map===null||N===!0||B===!0){let H=this.type!==Ci?{minFilter:Vn,magFilter:Vn}:{};I.map!==null&&I.map.dispose(),I.map=new ii(s.x,s.y,H),I.map.texture.name=F.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let V=I.getViewportCount();for(let H=0;H<V;H++){let z=I.getViewport(H);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),U.viewport(o),I.updateMatrices(F,H),n=I.getFrustum(),_(E,T,I.camera,F,this.type)}I.isPointLightShadow!==!0&&this.type===Ci&&v(I,T),I.needsUpdate=!1}u=this.type,h.needsUpdate=!1,i.setRenderTarget(S,M,C)};function v(w,E){let T=t.update(g);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ii(s.x,s.y)),m.uniforms.shadow_pass.value=w.map.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,T,m,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,T,f,g,null)}function y(w,E,T,S){let M=null,C=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=M.uuid,N=E.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let k=B[N];k===void 0&&(k=M.clone(),B[N]=k,E.addEventListener("dispose",b)),M=k}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Ci?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:p[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=T}return M}function _(w,E,T,S,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ci)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let N=t.update(w),B=w.material;if(Array.isArray(B)){let k=N.groups;for(let D=0,F=k.length;D<F;D++){let I=k[D],X=B[I.materialIndex];if(X&&X.visible){let V=y(w,X,S,M);w.onBeforeShadow(i,w,E,T,N,V,I),i.renderBufferDirect(T,null,N,V,w,I),w.onAfterShadow(i,w,E,T,N,V,I)}}}else if(B.visible){let k=y(w,B,S,M);w.onBeforeShadow(i,w,E,T,N,k,null),i.renderBufferDirect(T,null,N,k,w,null),w.onAfterShadow(i,w,E,T,N,k,null)}}let U=w.children;for(let N=0,B=U.length;N<B;N++)_(U[N],E,T,S,M)}function b(w){w.target.removeEventListener("dispose",b);for(let T in l){let S=l[T],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var N_={[rc]:oc,[ac]:hc,[cc]:uc,[As]:lc,[oc]:rc,[hc]:ac,[uc]:cc,[lc]:As};function F_(i,t){function e(){let Y=!1,Tt=new we,At=null,Ot=new we(0,0,0,0);return{setMask:function(St){At!==St&&!Y&&(i.colorMask(St,St,St,St),At=St)},setLocked:function(St){Y=St},setClear:function(St,xt,qt,Ut,ht){ht===!0&&(St*=Ut,xt*=Ut,qt*=Ut),Tt.set(St,xt,qt,Ut),Ot.equals(Tt)===!1&&(i.clearColor(St,xt,qt,Ut),Ot.copy(Tt))},reset:function(){Y=!1,At=null,Ot.set(-1,0,0,0)}}}function n(){let Y=!1,Tt=!1,At=null,Ot=null,St=null;return{setReversed:function(xt){if(Tt!==xt){let qt=t.get("EXT_clip_control");xt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Tt=xt;let Ut=St;St=null,this.setClear(Ut)}},getReversed:function(){return Tt},setTest:function(xt){xt?$(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(xt){At!==xt&&!Y&&(i.depthMask(xt),At=xt)},setFunc:function(xt){if(Tt&&(xt=N_[xt]),Ot!==xt){switch(xt){case rc:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ot=xt}},setLocked:function(xt){Y=xt},setClear:function(xt){St!==xt&&(Tt&&(xt=1-xt),i.clearDepth(xt),St=xt)},reset:function(){Y=!1,At=null,Ot=null,St=null,Tt=!1}}}function s(){let Y=!1,Tt=null,At=null,Ot=null,St=null,xt=null,qt=null,Ut=null,ht=null;return{setTest:function(Et){Y||(Et?$(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Et){Tt!==Et&&!Y&&(i.stencilMask(Et),Tt=Et)},setFunc:function(Et,Zt,jt){(At!==Et||Ot!==Zt||St!==jt)&&(i.stencilFunc(Et,Zt,jt),At=Et,Ot=Zt,St=jt)},setOp:function(Et,Zt,jt){(xt!==Et||qt!==Zt||Ut!==jt)&&(i.stencilOp(Et,Zt,jt),xt=Et,qt=Zt,Ut=jt)},setLocked:function(Et){Y=Et},setClear:function(Et){ht!==Et&&(i.clearStencil(Et),ht=Et)},reset:function(){Y=!1,Tt=null,At=null,Ot=null,St=null,xt=null,qt=null,Ut=null,ht=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,d={},p={},m=new WeakMap,f=[],x=null,g=!1,h=null,u=null,v=null,y=null,_=null,b=null,w=null,E=new Ft(0,0,0),T=0,S=!1,M=null,C=null,U=null,N=null,B=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,F=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),D=F>=1):I.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),D=F>=2);let X=null,V={},H=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),et=new we().fromArray(H),mt=new we().fromArray(z);function lt(Y,Tt,At,Ot){let St=new Uint8Array(4),xt=i.createTexture();i.bindTexture(Y,xt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<At;qt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(Tt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return xt}let q={};q[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(As),it(!1),ot(Kl),$(i.CULL_FACE),Z(Wi);function $(Y){d[Y]!==!0&&(i.enable(Y),d[Y]=!0)}function nt(Y){d[Y]!==!1&&(i.disable(Y),d[Y]=!1)}function ft(Y,Tt){return p[Y]!==Tt?(i.bindFramebuffer(Y,Tt),p[Y]=Tt,Y===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Tt),Y===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function dt(Y,Tt){let At=f,Ot=!1;if(Y){At=m.get(Tt),At===void 0&&(At=[],m.set(Tt,At));let St=Y.textures;if(At.length!==St.length||At[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,qt=St.length;xt<qt;xt++)At[xt]=i.COLOR_ATTACHMENT0+xt;At.length=St.length,Ot=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,Ot=!0);Ot&&i.drawBuffers(At)}function W(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}let J={[os]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};J[Bu]=i.MIN,J[Ou]=i.MAX;let P={[zu]:i.ZERO,[ku]:i.ONE,[Vu]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(Y,Tt,At,Ot,St,xt,qt,Ut,ht,Et){if(Y===Wi){g===!0&&(nt(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),Y!==Uu){if(Y!==h||Et!==S){if((u!==os||_!==os)&&(i.blendEquation(i.FUNC_ADD),u=os,_=os),Et)switch(Y){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,y=null,b=null,w=null,E.set(0,0,0),T=0,h=Y,S=Et}return}St=St||Tt,xt=xt||At,qt=qt||Ot,(Tt!==u||St!==_)&&(i.blendEquationSeparate(J[Tt],J[St]),u=Tt,_=St),(At!==v||Ot!==y||xt!==b||qt!==w)&&(i.blendFuncSeparate(P[At],P[Ot],P[xt],P[qt]),v=At,y=Ot,b=xt,w=qt),(Ut.equals(E)===!1||ht!==T)&&(i.blendColor(Ut.r,Ut.g,Ut.b,ht),E.copy(Ut),T=ht),h=Y,S=!1}function j(Y,Tt){Y.side===Me?nt(i.CULL_FACE):$(i.CULL_FACE);let At=Y.side===zn;Tt&&(At=!At),it(At),Y.blending===Ts&&Y.transparent===!1?Z(Wi):Z(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ot=Y.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),pt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(Y){M!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),M=Y)}function ot(Y){Y!==Du?($(i.CULL_FACE),Y!==C&&(Y===Kl?i.cullFace(i.BACK):Y===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),C=Y}function vt(Y){Y!==U&&(D&&i.lineWidth(Y),U=Y)}function pt(Y,Tt,At){Y?($(i.POLYGON_OFFSET_FILL),(N!==Tt||B!==At)&&(i.polygonOffset(Tt,At),N=Tt,B=At)):nt(i.POLYGON_OFFSET_FILL)}function _t(Y){Y?$(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Ht(Y){Y===void 0&&(Y=i.TEXTURE0+k-1),X!==Y&&(i.activeTexture(Y),X=Y)}function Yt(Y,Tt,At){At===void 0&&(X===null?At=i.TEXTURE0+k-1:At=X);let Ot=V[At];Ot===void 0&&(Ot={type:void 0,texture:void 0},V[At]=Ot),(Ot.type!==Y||Ot.texture!==Tt)&&(X!==At&&(i.activeTexture(At),X=At),i.bindTexture(Y,Tt||q[Y]),Ot.type=Y,Ot.texture=Tt)}function L(){let Y=V[X];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function wt(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Wt(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pt(Y){et.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),et.copy(Y))}function ne(Y){mt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),mt.copy(Y))}function $t(Y,Tt){let At=l.get(Tt);At===void 0&&(At=new WeakMap,l.set(Tt,At));let Ot=At.get(Y);Ot===void 0&&(Ot=i.getUniformBlockIndex(Tt,Y.name),At.set(Y,Ot))}function It(Y,Tt){let Ot=l.get(Tt).get(Y);c.get(Tt)!==Ot&&(i.uniformBlockBinding(Tt,Ot,Y.__bindingPointIndex),c.set(Tt,Ot))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},X=null,V={},p={},m=new WeakMap,f=[],x=null,g=!1,h=null,u=null,v=null,y=null,_=null,b=null,w=null,E=new Ft(0,0,0),T=0,S=!1,M=null,C=null,U=null,N=null,B=null,et.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:nt,bindFramebuffer:ft,drawBuffers:dt,useProgram:W,setBlending:Z,setMaterial:j,setFlipSided:it,setCullFace:ot,setLineWidth:vt,setPolygonOffset:pt,setScissorTest:_t,activeTexture:Ht,bindTexture:Yt,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:tt,texImage2D:Wt,texImage3D:Mt,updateUBOMapping:$t,uniformBlockBinding:It,texStorage2D:wt,texStorage3D:kt,texSubImage2D:at,texSubImage3D:gt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Vt,scissor:Pt,viewport:ne,reset:se}}function B_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,d=new WeakMap,p,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return f?new OffscreenCanvas(L,A):ho("canvas")}function g(L,A,tt){let at=1,gt=Yt(L);if((gt.width>tt||gt.height>tt)&&(at=tt/Math.max(gt.width,gt.height)),at<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ut=Math.floor(at*gt.width),Vt=Math.floor(at*gt.height);p===void 0&&(p=x(ut,Vt));let wt=A?x(ut,Vt):p;return wt.width=ut,wt.height=Vt,wt.getContext("2d").drawImage(L,0,0,ut,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+ut+"x"+Vt+")."),wt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),L;return L}function h(L){return L.generateMipmaps}function u(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,A,tt,at,gt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ut=A;if(A===i.RED&&(tt===i.FLOAT&&(ut=i.R32F),tt===i.HALF_FLOAT&&(ut=i.R16F),tt===i.UNSIGNED_BYTE&&(ut=i.R8)),A===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.R8UI),tt===i.UNSIGNED_SHORT&&(ut=i.R16UI),tt===i.UNSIGNED_INT&&(ut=i.R32UI),tt===i.BYTE&&(ut=i.R8I),tt===i.SHORT&&(ut=i.R16I),tt===i.INT&&(ut=i.R32I)),A===i.RG&&(tt===i.FLOAT&&(ut=i.RG32F),tt===i.HALF_FLOAT&&(ut=i.RG16F),tt===i.UNSIGNED_BYTE&&(ut=i.RG8)),A===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RG16UI),tt===i.UNSIGNED_INT&&(ut=i.RG32UI),tt===i.BYTE&&(ut=i.RG8I),tt===i.SHORT&&(ut=i.RG16I),tt===i.INT&&(ut=i.RG32I)),A===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),tt===i.UNSIGNED_INT&&(ut=i.RGB32UI),tt===i.BYTE&&(ut=i.RGB8I),tt===i.SHORT&&(ut=i.RGB16I),tt===i.INT&&(ut=i.RGB32I)),A===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ut=i.RGBA32UI),tt===i.BYTE&&(ut=i.RGBA8I),tt===i.SHORT&&(ut=i.RGBA16I),tt===i.INT&&(ut=i.RGBA32I)),A===i.RGB&&(tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),A===i.RGBA){let Vt=gt?co:Ae.getTransfer(at);tt===i.FLOAT&&(ut=i.RGBA32F),tt===i.HALF_FLOAT&&(ut=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ut=Vt===Ne?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function _(L,A){let tt;return L?A===null||A===fs||A===Rr?tt=i.DEPTH24_STENCIL8:A===xi?tt=i.DEPTH32F_STENCIL8:A===Cr&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fs||A===Rr?tt=i.DEPTH_COMPONENT24:A===xi?tt=i.DEPTH_COMPONENT32F:A===Cr&&(tt=i.DEPTH_COMPONENT16),tt}function b(L,A){return h(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vn&&L.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){let A=L.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&d.delete(A)}function E(L){let A=L.target;A.removeEventListener("dispose",E),M(A)}function T(L){let A=n.get(L);if(A.__webglInit===void 0)return;let tt=L.source,at=m.get(tt);if(at){let gt=at[A.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&S(L),Object.keys(at).length===0&&m.delete(tt)}n.remove(L)}function S(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let tt=L.source,at=m.get(tt);delete at[A.__cacheKey],o.memory.textures--}function M(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(A.__webglFramebuffer[at]))for(let gt=0;gt<A.__webglFramebuffer[at].length;gt++)i.deleteFramebuffer(A.__webglFramebuffer[at][gt]);else i.deleteFramebuffer(A.__webglFramebuffer[at]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[at])}else{if(Array.isArray(A.__webglFramebuffer))for(let at=0;at<A.__webglFramebuffer.length;at++)i.deleteFramebuffer(A.__webglFramebuffer[at]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let at=0;at<A.__webglColorRenderbuffer.length;at++)A.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[at]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let tt=L.textures;for(let at=0,gt=tt.length;at<gt;at++){let ut=n.get(tt[at]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(tt[at])}n.remove(L)}let C=0;function U(){C=0}function N(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function B(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function k(L,A){let tt=n.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&tt.__version!==L.version){let at=L.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(tt,L,A);return}}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+A)}function D(L,A){let tt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){q(tt,L,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+A)}function F(L,A){let tt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){q(tt,L,A);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+A)}function I(L,A){let tt=n.get(L);if(L.version>0&&tt.__version!==L.version){$(tt,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+A)}let X={[xn]:i.REPEAT,[rs]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},V={[Vn]:i.NEAREST,[ad]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[pc]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},H={[ud]:i.NEVER,[xd]:i.ALWAYS,[dd]:i.LESS,[lh]:i.LEQUAL,[fd]:i.EQUAL,[gd]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function z(L,A){if(A.type===xi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===pc||A.magFilter===Vo||A.magFilter===Wn||A.minFilter===Mn||A.minFilter===pc||A.minFilter===Vo||A.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,X[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,X[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,X[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Vn||A.minFilter!==Vo&&A.minFilter!==Wn||A.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function et(L,A){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));let at=A.source,gt=m.get(at);gt===void 0&&(gt={},m.set(at,gt));let ut=B(A);if(ut!==L.__cacheKey){gt[ut]===void 0&&(gt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),gt[ut].usedTimes++;let Vt=gt[L.__cacheKey];Vt!==void 0&&(gt[L.__cacheKey].usedTimes--,Vt.usedTimes===0&&S(A)),L.__cacheKey=ut,L.__webglTexture=gt[ut].texture}return tt}function mt(L,A,tt){return Math.floor(Math.floor(L/tt)/A)}function lt(L,A,tt,at){let ut=L.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,tt,at,A.data);else{ut.sort((Mt,Pt)=>Mt.start-Pt.start);let Vt=0;for(let Mt=1;Mt<ut.length;Mt++){let Pt=ut[Vt],ne=ut[Mt],$t=Pt.start+Pt.count,It=mt(ne.start,A.width,4),se=mt(Pt.start,A.width,4);ne.start<=$t+1&&It===se&&mt(ne.start+ne.count-1,A.width,4)===It?Pt.count=Math.max(Pt.count,ne.start+ne.count-Pt.start):(++Vt,ut[Vt]=ne)}ut.length=Vt+1;let wt=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),Wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Mt=0,Pt=ut.length;Mt<Pt;Mt++){let ne=ut[Mt],$t=Math.floor(ne.start/4),It=Math.ceil(ne.count/4),se=$t%A.width,Y=Math.floor($t/A.width),Tt=It,At=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,se),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(i.TEXTURE_2D,0,se,Y,Tt,At,tt,at,A.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,wt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Wt)}}function q(L,A,tt){let at=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(at=i.TEXTURE_3D);let gt=et(L,A),ut=A.source;e.bindTexture(at,L.__webglTexture,i.TEXTURE0+tt);let Vt=n.get(ut);if(ut.version!==Vt.__version||gt===!0){e.activeTexture(i.TEXTURE0+tt);let wt=Ae.getPrimaries(Ae.workingColorSpace),kt=A.colorSpace===qi?null:Ae.getPrimaries(A.colorSpace),Wt=A.colorSpace===qi||wt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Mt=g(A.image,!1,s.maxTextureSize);Mt=Ht(A,Mt);let Pt=r.convert(A.format,A.colorSpace),ne=r.convert(A.type),$t=y(A.internalFormat,Pt,ne,A.colorSpace,A.isVideoTexture);z(at,A);let It,se=A.mipmaps,Y=A.isVideoTexture!==!0,Tt=Vt.__version===void 0||gt===!0,At=ut.dataReady,Ot=b(A,Mt);if(A.isDepthTexture)$t=_(A.format===Ir,A.type),Tt&&(Y?e.texStorage2D(i.TEXTURE_2D,1,$t,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,$t,Mt.width,Mt.height,0,Pt,ne,null));else if(A.isDataTexture)if(se.length>0){Y&&Tt&&e.texStorage2D(i.TEXTURE_2D,Ot,$t,se[0].width,se[0].height);for(let St=0,xt=se.length;St<xt;St++)It=se[St],Y?At&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,It.width,It.height,Pt,ne,It.data):e.texImage2D(i.TEXTURE_2D,St,$t,It.width,It.height,0,Pt,ne,It.data);A.generateMipmaps=!1}else Y?(Tt&&e.texStorage2D(i.TEXTURE_2D,Ot,$t,Mt.width,Mt.height),At&&lt(A,Mt,Pt,ne)):e.texImage2D(i.TEXTURE_2D,0,$t,Mt.width,Mt.height,0,Pt,ne,Mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Y&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,$t,se[0].width,se[0].height,Mt.depth);for(let St=0,xt=se.length;St<xt;St++)if(It=se[St],A.format!==Xn)if(Pt!==null)if(Y){if(At)if(A.layerUpdates.size>0){let qt=xh(It.width,It.height,A.format,A.type);for(let Ut of A.layerUpdates){let ht=It.data.subarray(Ut*qt/It.data.BYTES_PER_ELEMENT,(Ut+1)*qt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Ut,It.width,It.height,1,Pt,ht)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,It.width,It.height,Mt.depth,Pt,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,$t,It.width,It.height,Mt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,It.width,It.height,Mt.depth,Pt,ne,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,$t,It.width,It.height,Mt.depth,0,Pt,ne,It.data)}else{Y&&Tt&&e.texStorage2D(i.TEXTURE_2D,Ot,$t,se[0].width,se[0].height);for(let St=0,xt=se.length;St<xt;St++)It=se[St],A.format!==Xn?Pt!==null?Y?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,It.width,It.height,Pt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,St,$t,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?At&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,It.width,It.height,Pt,ne,It.data):e.texImage2D(i.TEXTURE_2D,St,$t,It.width,It.height,0,Pt,ne,It.data)}else if(A.isDataArrayTexture)if(Y){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,$t,Mt.width,Mt.height,Mt.depth),At)if(A.layerUpdates.size>0){let St=xh(Mt.width,Mt.height,A.format,A.type);for(let xt of A.layerUpdates){let qt=Mt.data.subarray(xt*St/Mt.data.BYTES_PER_ELEMENT,(xt+1)*St/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,Pt,ne,qt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Pt,ne,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,Mt.width,Mt.height,Mt.depth,0,Pt,ne,Mt.data);else if(A.isData3DTexture)Y?(Tt&&e.texStorage3D(i.TEXTURE_3D,Ot,$t,Mt.width,Mt.height,Mt.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Pt,ne,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,$t,Mt.width,Mt.height,Mt.depth,0,Pt,ne,Mt.data);else if(A.isFramebufferTexture){if(Tt)if(Y)e.texStorage2D(i.TEXTURE_2D,Ot,$t,Mt.width,Mt.height);else{let St=Mt.width,xt=Mt.height;for(let qt=0;qt<Ot;qt++)e.texImage2D(i.TEXTURE_2D,qt,$t,St,xt,0,Pt,ne,null),St>>=1,xt>>=1}}else if(se.length>0){if(Y&&Tt){let St=Yt(se[0]);e.texStorage2D(i.TEXTURE_2D,Ot,$t,St.width,St.height)}for(let St=0,xt=se.length;St<xt;St++)It=se[St],Y?At&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Pt,ne,It):e.texImage2D(i.TEXTURE_2D,St,$t,Pt,ne,It);A.generateMipmaps=!1}else if(Y){if(Tt){let St=Yt(Mt);e.texStorage2D(i.TEXTURE_2D,Ot,$t,St.width,St.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,ne,Mt)}else e.texImage2D(i.TEXTURE_2D,0,$t,Pt,ne,Mt);h(A)&&u(at),Vt.__version=ut.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function $(L,A,tt){if(A.image.length!==6)return;let at=et(L,A),gt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+tt);let ut=n.get(gt);if(gt.version!==ut.__version||at===!0){e.activeTexture(i.TEXTURE0+tt);let Vt=Ae.getPrimaries(Ae.workingColorSpace),wt=A.colorSpace===qi?null:Ae.getPrimaries(A.colorSpace),kt=A.colorSpace===qi||Vt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Wt=A.isCompressedTexture||A.image[0].isCompressedTexture,Mt=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let xt=0;xt<6;xt++)!Wt&&!Mt?Pt[xt]=g(A.image[xt],!0,s.maxCubemapSize):Pt[xt]=Mt?A.image[xt].image:A.image[xt],Pt[xt]=Ht(A,Pt[xt]);let ne=Pt[0],$t=r.convert(A.format,A.colorSpace),It=r.convert(A.type),se=y(A.internalFormat,$t,It,A.colorSpace),Y=A.isVideoTexture!==!0,Tt=ut.__version===void 0||at===!0,At=gt.dataReady,Ot=b(A,ne);z(i.TEXTURE_CUBE_MAP,A);let St;if(Wt){Y&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,se,ne.width,ne.height);for(let xt=0;xt<6;xt++){St=Pt[xt].mipmaps;for(let qt=0;qt<St.length;qt++){let Ut=St[qt];A.format!==Xn?$t!==null?Y?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,0,0,Ut.width,Ut.height,$t,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,se,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,0,0,Ut.width,Ut.height,$t,It,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,se,Ut.width,Ut.height,0,$t,It,Ut.data)}}}else{if(St=A.mipmaps,Y&&Tt){St.length>0&&Ot++;let xt=Yt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,se,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){Y?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Pt[xt].width,Pt[xt].height,$t,It,Pt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,se,Pt[xt].width,Pt[xt].height,0,$t,It,Pt[xt].data);for(let qt=0;qt<St.length;qt++){let ht=St[qt].image[xt].image;Y?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,0,0,ht.width,ht.height,$t,It,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,se,ht.width,ht.height,0,$t,It,ht.data)}}else{Y?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,$t,It,Pt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,se,$t,It,Pt[xt]);for(let qt=0;qt<St.length;qt++){let Ut=St[qt];Y?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,0,0,$t,It,Ut.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,se,$t,It,Ut.image[xt])}}}h(A)&&u(i.TEXTURE_CUBE_MAP),ut.__version=gt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function nt(L,A,tt,at,gt,ut){let Vt=r.convert(tt.format,tt.colorSpace),wt=r.convert(tt.type),kt=y(tt.internalFormat,Vt,wt,tt.colorSpace),Wt=n.get(A),Mt=n.get(tt);if(Mt.__renderTarget=A,!Wt.__hasExternalTextures){let Pt=Math.max(1,A.width>>ut),ne=Math.max(1,A.height>>ut);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,ut,kt,Pt,ne,A.depth,0,Vt,wt,null):e.texImage2D(gt,ut,kt,Pt,ne,0,Vt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,gt,Mt.__webglTexture,0,vt(A)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,gt,Mt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(L,A,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let at=A.depthTexture,gt=at&&at.isDepthTexture?at.type:null,ut=_(A.stencilBuffer,gt),Vt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=vt(A);pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,ut,A.width,A.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,ut,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ut,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,L)}else{let at=A.textures;for(let gt=0;gt<at.length;gt++){let ut=at[gt],Vt=r.convert(ut.format,ut.colorSpace),wt=r.convert(ut.type),kt=y(ut.internalFormat,Vt,wt,ut.colorSpace),Wt=vt(A);tt&&pt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,kt,A.width,A.height):pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,kt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,kt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(A.depthTexture);at.__renderTarget=A,(!at.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let gt=at.__webglTexture,ut=vt(A);if(A.depthTexture.format===fr)pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(A.depthTexture.format===Ir)pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function W(L){let A=n.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let at=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),at){let gt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,at.removeEventListener("dispose",gt)};at.addEventListener("dispose",gt),A.__depthDisposeCallback=gt}A.__boundDepthTexture=at}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");let at=L.texture.mipmaps;at&&at.length>0?dt(A.__webglFramebuffer[0],L):dt(A.__webglFramebuffer,L)}else if(tt){A.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[at]),A.__webglDepthbuffer[at]===void 0)A.__webglDepthbuffer[at]=i.createRenderbuffer(),ft(A.__webglDepthbuffer[at],L,!1);else{let gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,ut)}}else{let at=L.texture.mipmaps;if(at&&at.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ft(A.__webglDepthbuffer,L,!1);else{let gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,ut)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(L,A,tt){let at=n.get(L);A!==void 0&&nt(at.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&W(L)}function P(L){let A=L.texture,tt=n.get(L),at=n.get(A);L.addEventListener("dispose",E);let gt=L.textures,ut=L.isWebGLCubeRenderTarget===!0,Vt=gt.length>1;if(Vt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=A.version,o.memory.textures++),ut){tt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(A.mipmaps&&A.mipmaps.length>0){tt.__webglFramebuffer[wt]=[];for(let kt=0;kt<A.mipmaps.length;kt++)tt.__webglFramebuffer[wt][kt]=i.createFramebuffer()}else tt.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){tt.__webglFramebuffer=[];for(let wt=0;wt<A.mipmaps.length;wt++)tt.__webglFramebuffer[wt]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let wt=0,kt=gt.length;wt<kt;wt++){let Wt=n.get(gt[wt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&pt(L)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let wt=0;wt<gt.length;wt++){let kt=gt[wt];tt.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[wt]);let Wt=r.convert(kt.format,kt.colorSpace),Mt=r.convert(kt.type),Pt=y(kt.internalFormat,Wt,Mt,kt.colorSpace,L.isXRRenderTarget===!0),ne=vt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Pt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(tt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),z(i.TEXTURE_CUBE_MAP,A);for(let wt=0;wt<6;wt++)if(A.mipmaps&&A.mipmaps.length>0)for(let kt=0;kt<A.mipmaps.length;kt++)nt(tt.__webglFramebuffer[wt][kt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,kt);else nt(tt.__webglFramebuffer[wt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);h(A)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let wt=0,kt=gt.length;wt<kt;wt++){let Wt=gt[wt],Mt=n.get(Wt),Pt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Pt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,Mt.__webglTexture),z(Pt,Wt),nt(tt.__webglFramebuffer,L,Wt,i.COLOR_ATTACHMENT0+wt,Pt,0),h(Wt)&&u(Pt)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(wt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,at.__webglTexture),z(wt,A),A.mipmaps&&A.mipmaps.length>0)for(let kt=0;kt<A.mipmaps.length;kt++)nt(tt.__webglFramebuffer[kt],L,A,i.COLOR_ATTACHMENT0,wt,kt);else nt(tt.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,wt,0);h(A)&&u(wt),e.unbindTexture()}L.depthBuffer&&W(L)}function Z(L){let A=L.textures;for(let tt=0,at=A.length;tt<at;tt++){let gt=A[tt];if(h(gt)){let ut=v(L),Vt=n.get(gt).__webglTexture;e.bindTexture(ut,Vt),u(ut),e.unbindTexture()}}}let j=[],it=[];function ot(L){if(L.samples>0){if(pt(L)===!1){let A=L.textures,tt=L.width,at=L.height,gt=i.COLOR_BUFFER_BIT,ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(L),wt=A.length>1;if(wt)for(let Wt=0;Wt<A.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);let kt=L.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Wt=0;Wt<A.length;Wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);let Mt=n.get(A[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,tt,at,0,0,tt,at,gt,i.NEAREST),c===!0&&(j.length=0,it.length=0,j.push(i.COLOR_ATTACHMENT0+Wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(j.push(ut),it.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Wt=0;Wt<A.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Wt]);let Mt=n.get(A[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function vt(L){return Math.min(s.maxSamples,L.samples)}function pt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _t(L){let A=o.render.frame;d.get(L)!==A&&(d.set(L,A),L.update())}function Ht(L,A){let tt=L.colorSpace,at=L.format,gt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||tt!==Es&&tt!==qi&&(Ae.getTransfer(tt)===Ne?(at!==Xn||gt!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),A}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=D,this.setTexture3D=F,this.setTextureCube=I,this.rebindTextures=J,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=pt}function O_(i,t){function e(n,s=qi){let r,o=Ae.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ah)return i.RGB;if(n===Xn)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===Ir)return i.DEPTH_STENCIL;if(n===_c)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===ch)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===Go||n===Ho||n===Wo||n===Xo)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===Sc||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Ec||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Ec)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc||n===zc||n===kc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===Zc||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,p=null,m=null,f=null,x=null,g=typeof XRWebGLBinding<"u",h=new Ih,u={},v=e.getContextAttributes(),y=null,_=null,b=[],w=[],E=new bt,T=null,S=new hn;S.viewport=new we;let M=new hn;M.viewport=new we;let C=[S,M],U=new ic,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=b[q];return $===void 0&&($=new vr,b[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=b[q];return $===void 0&&($=new vr,b[q]=$),$.getGripSpace()},this.getHand=function(q){let $=b[q];return $===void 0&&($=new vr,b[q]=$),$.getHandSpace()};function k(q){let $=w.indexOf(q.inputSource);if($===-1)return;let nt=b[$];nt!==void 0&&(nt.update(q.inputSource,q.frame,l||o),nt.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",F);for(let q=0;q<b.length;q++){let $=w[q];$!==null&&(w[q]=null,b[q].disconnect($))}N=null,B=null,h.reset();for(let q in u)delete u[q];t.setRenderTarget(y),f=null,m=null,p=null,s=null,_=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",D),s.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ft=null,dt=null;v.depth&&(dt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?Ir:fr,ft=v.stencil?Rr:fs);let W={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(W),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new ii(m.textureWidth,m.textureHeight,{format:Xn,type:Kn,depthTexture:new yo(m.textureWidth,m.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ii(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function F(q){for(let $=0;$<q.removed.length;$++){let nt=q.removed[$],ft=w.indexOf(nt);ft>=0&&(w[ft]=null,b[ft].disconnect(nt))}for(let $=0;$<q.added.length;$++){let nt=q.added[$],ft=w.indexOf(nt);if(ft===-1){for(let W=0;W<b.length;W++)if(W>=w.length){w.push(nt),ft=W;break}else if(w[W]===null){w[W]=nt,ft=W;break}if(ft===-1)break}let dt=b[ft];dt&&dt.connect(nt)}}let I=new O,X=new O;function V(q,$,nt){I.setFromMatrixPosition($.matrixWorld),X.setFromMatrixPosition(nt.matrixWorld);let ft=I.distanceTo(X),dt=$.projectionMatrix.elements,W=nt.projectionMatrix.elements,J=dt[14]/(dt[10]-1),P=dt[14]/(dt[10]+1),Z=(dt[9]+1)/dt[5],j=(dt[9]-1)/dt[5],it=(dt[8]-1)/dt[0],ot=(W[8]+1)/W[0],vt=J*it,pt=J*ot,_t=ft/(-it+ot),Ht=_t*-it;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ht),q.translateZ(_t),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),dt[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Yt=J+_t,L=P+_t,A=vt-Ht,tt=pt+(ft-Ht),at=Z*P/L*Yt,gt=j*P/L*Yt;q.projectionMatrix.makePerspective(A,tt,at,gt,Yt,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function H(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,nt=q.far;h.texture!==null&&(h.depthNear>0&&($=h.depthNear),h.depthFar>0&&(nt=h.depthFar)),U.near=M.near=S.near=$,U.far=M.far=S.far=nt,(N!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,B=U.far),U.layers.mask=q.layers.mask|6,S.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;let ft=q.parent,dt=U.cameras;H(U,ft);for(let W=0;W<dt.length;W++)H(dt[W],ft);dt.length===2?V(U,S,M):U.projectionMatrix.copy(S.projectionMatrix),z(q,U,ft)};function z(q,$,nt){nt===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(nt.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=pr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function(q){c=q,m!==null&&(m.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(U)},this.getCameraTexture=function(q){return u[q]};let et=null;function mt(q,$){if(d=$.getViewerPose(l||o),x=$,d!==null){let nt=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ft=!1;nt.length!==U.cameras.length&&(U.cameras.length=0,ft=!0);for(let P=0;P<nt.length;P++){let Z=nt[P],j=null;if(f!==null)j=f.getViewport(Z);else{let ot=p.getViewSubImage(m,Z);j=ot.viewport,P===0&&(t.setRenderTargetTextures(_,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(_))}let it=C[P];it===void 0&&(it=new hn,it.layers.enable(P),it.viewport=new we,C[P]=it),it.matrix.fromArray(Z.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Z.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(j.x,j.y,j.width,j.height),P===0&&(U.matrix.copy(it.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ft===!0&&U.cameras.push(it)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){p=n.getBinding();let P=p.getDepthInformation(nt[0]);P&&P.isValid&&P.texture&&h.init(P,s.renderState)}if(dt&&dt.includes("camera-access")&&g){t.state.unbindTexture(),p=n.getBinding();for(let P=0;P<nt.length;P++){let Z=nt[P].camera;if(Z){let j=u[Z];j||(j=new Mo,u[Z]=j);let it=p.getCameraImage(Z);j.sourceTexture=it}}}}for(let nt=0;nt<b.length;nt++){let ft=w[nt],dt=b[nt];ft!==null&&dt!==void 0&&dt.update(ft,$,l||o)}et&&et(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let lt=new Jd;lt.setAnimationLoop(mt),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}},Os=new un,V_=new be;function G_(i,t){function e(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function n(h,u){u.color.getRGB(h.fogColor.value,fh(i)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function s(h,u,v,y,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(h,u):u.isMeshToonMaterial?(r(h,u),p(h,u)):u.isMeshPhongMaterial?(r(h,u),d(h,u)):u.isMeshStandardMaterial?(r(h,u),m(h,u),u.isMeshPhysicalMaterial&&f(h,u,_)):u.isMeshMatcapMaterial?(r(h,u),x(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),g(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(o(h,u),u.isLineDashedMaterial&&a(h,u)):u.isPointsMaterial?c(h,u,v,y):u.isSpriteMaterial?l(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,e(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===zn&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,e(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===zn&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,e(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,e(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);let v=t.get(u),y=v.envMap,_=v.envMapRotation;y&&(h.envMap.value=y,Os.copy(_),Os.x*=-1,Os.y*=-1,Os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(Os)),h.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,h.aoMapTransform))}function o(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform))}function a(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function c(h,u,v,y){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*v,h.scale.value=y*.5,u.map&&(h.map.value=u.map,e(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function l(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function d(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function p(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function m(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function f(h,u,v){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===zn&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,h.specularIntensityMapTransform))}function x(h,u){u.matcap&&(h.matcap.value=u.matcap)}function g(h,u){let v=t.get(u).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(x(v),_=d(v),s[v.id]=_,v.addEventListener("dispose",h));let b=y.program;n.updateUBOMapping(v,b);let w=t.render.frame;r[v.id]!==w&&(m(v),r[v.id]=w)}function d(v){let y=p();v.__bindingPointIndex=y;let _=i.createBuffer(),b=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function p(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(v){let y=s[v.id],_=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,E=_.length;w<E;w++){let T=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=T.length;S<M;S++){let C=T[S];if(f(C,w,S,b)===!0){let U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],B=0;for(let k=0;k<N.length;k++){let D=N[k],F=g(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,U+B,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,B),B+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,_,b){let w=v.value,E=y+"_"+_;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{let T=b[E];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return b[E]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function x(v){let y=v.uniforms,_=0,b=16;for(let E=0,T=y.length;E<T;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,C=S.length;M<C;M++){let U=S[M],N=Array.isArray(U.value)?U.value:[U.value];for(let B=0,k=N.length;B<k;B++){let D=N[B],F=g(D),I=_%b,X=I%F.boundary,V=I+X;_+=X,V!==0&&b-V<F.storage&&(_+=b-V),U.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=F.storage}}}let w=_%b;return w>0&&(_+=b-w),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function h(v){let y=v.target;y.removeEventListener("dispose",h);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var nl=class{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),g=new Int32Array(4),h=null,u=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=ke;let w=0,E=0,T=null,S=-1,M=null,C=new we,U=new we,N=null,B=new Ft(0),k=0,D=e.width,F=e.height,I=1,X=null,V=null,H=new we(0,0,D,F),z=new we(0,0,D,F),et=!1,mt=new Mr,lt=!1,q=!1,$=new be,nt=new O,ft=new we,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function J(){return T===null?I:1}let P=n;function Z(R,K){return e.getContext(R,K)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",St,!1),P===null){let K="webgl2";if(P=Z(K,R),P===null)throw Z(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let j,it,ot,vt,pt,_t,Ht,Yt,L,A,tt,at,gt,ut,Vt,wt,kt,Wt,Mt,Pt,ne,$t,It,se;function Y(){j=new ax(P),j.init(),$t=new O_(P,j),it=new tx(P,j,t,$t),ot=new F_(P,j),it.reversedDepthBuffer&&m&&ot.buffers.depth.setReversed(!0),vt=new hx(P),pt=new S_,_t=new B_(P,j,ot,pt,it,$t,vt),Ht=new nx(_),Yt=new ox(_),L=new gm(P),It=new jg(P,L),A=new cx(P,L,vt,It),tt=new dx(P,A,L,vt),Mt=new ux(P,it,_t),wt=new ex(pt),at=new b_(_,Ht,Yt,j,it,It,wt),gt=new G_(_,pt),ut=new T_,Vt=new P_(j),Wt=new Kg(_,Ht,Yt,ot,tt,f,c),kt=new U_(_,tt,it),se=new H_(P,vt,it,ot),Pt=new Qg(P,j,vt),ne=new lx(P,j,vt),vt.programs=at.programs,_.capabilities=it,_.extensions=j,_.properties=pt,_.renderLists=ut,_.shadowMap=kt,_.state=ot,_.info=vt}Y();let Tt=new Ph(_,P);this.xr=Tt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=j.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=j.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(R){R!==void 0&&(I=R,this.setSize(D,F,!1))},this.getSize=function(R){return R.set(D,F)},this.setSize=function(R,K,st=!0){if(Tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=R,F=K,e.width=Math.floor(R*I),e.height=Math.floor(K*I),st===!0&&(e.style.width=R+"px",e.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(D*I,F*I).floor()},this.setDrawingBufferSize=function(R,K,st){D=R,F=K,I=st,e.width=Math.floor(R*st),e.height=Math.floor(K*st),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,K,st,rt){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,K,st,rt),ot.viewport(C.copy(H).multiplyScalar(I).round())},this.getScissor=function(R){return R.copy(z)},this.setScissor=function(R,K,st,rt){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,K,st,rt),ot.scissor(U.copy(z).multiplyScalar(I).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){ot.setScissorTest(et=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){V=R},this.getClearColor=function(R){return R.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,st=!0){let rt=0;if(R){let Q=!1;if(T!==null){let yt=T.texture.format;Q=yt===Mc||yt===yc||yt===vc}if(Q){let yt=T.texture.type,Rt=yt===Kn||yt===fs||yt===Cr||yt===Rr||yt===gc||yt===xc,Xt=Wt.getClearColor(),Gt=Wt.getClearAlpha(),re=Xt.r,Jt=Xt.g,ee=Xt.b;Rt?(x[0]=re,x[1]=Jt,x[2]=ee,x[3]=Gt,P.clearBufferuiv(P.COLOR,0,x)):(g[0]=re,g[1]=Jt,g[2]=ee,g[3]=Gt,P.clearBufferiv(P.COLOR,0,g))}else rt|=P.COLOR_BUFFER_BIT}K&&(rt|=P.DEPTH_BUFFER_BIT),st&&(rt|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Wt.dispose(),ut.dispose(),Vt.dispose(),pt.dispose(),Ht.dispose(),Yt.dispose(),tt.dispose(),It.dispose(),se.dispose(),at.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",jt),Tt.removeEventListener("sessionend",le),ie.stop()};function At(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=vt.autoReset,K=kt.enabled,st=kt.autoUpdate,rt=kt.needsUpdate,Q=kt.type;Y(),vt.autoReset=R,kt.enabled=K,kt.autoUpdate=st,kt.needsUpdate=rt,kt.type=Q}function St(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){let K=R.target;K.removeEventListener("dispose",xt),qt(K)}function qt(R){Ut(R),pt.remove(R)}function Ut(R){let K=pt.get(R).programs;K!==void 0&&(K.forEach(function(st){at.releaseProgram(st)}),R.isShaderMaterial&&at.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,st,rt,Q,yt){K===null&&(K=dt);let Rt=Q.isMesh&&Q.matrixWorld.determinant()<0,Xt=ve(R,K,st,rt,Q);ot.setMaterial(rt,Rt);let Gt=st.index,re=1;if(rt.wireframe===!0){if(Gt=A.getWireframeAttribute(st),Gt===void 0)return;re=2}let Jt=st.drawRange,ee=st.attributes.position,me=Jt.start*re,Re=(Jt.start+Jt.count)*re;yt!==null&&(me=Math.max(me,yt.start*re),Re=Math.min(Re,(yt.start+yt.count)*re)),Gt!==null?(me=Math.max(me,0),Re=Math.min(Re,Gt.count)):ee!=null&&(me=Math.max(me,0),Re=Math.min(Re,ee.count));let We=Re-me;if(We<0||We===1/0)return;It.setup(Q,rt,Xt,st,Gt);let Ee,Pe=Pt;if(Gt!==null&&(Ee=L.get(Gt),Pe=ne,Pe.setIndex(Ee)),Q.isMesh)rt.wireframe===!0?(ot.setLineWidth(rt.wireframeLinewidth*J()),Pe.setMode(P.LINES)):Pe.setMode(P.TRIANGLES);else if(Q.isLine){let Qt=rt.linewidth;Qt===void 0&&(Qt=1),ot.setLineWidth(Qt*J()),Q.isLineSegments?Pe.setMode(P.LINES):Q.isLineLoop?Pe.setMode(P.LINE_LOOP):Pe.setMode(P.LINE_STRIP)}else Q.isPoints?Pe.setMode(P.POINTS):Q.isSprite&&Pe.setMode(P.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Qt=Q._multiDrawStarts,Fe=Q._multiDrawCounts,Se=Q._multiDrawCount,Qe=Gt?L.get(Gt).bytesPerElement:1,Tn=pt.get(rt).currentProgram.getUniforms();for(let Ze=0;Ze<Se;Ze++)Tn.setValue(P,"_gl_DrawID",Ze),Pe.render(Qt[Ze]/Qe,Fe[Ze])}else if(Q.isInstancedMesh)Pe.renderInstances(me,We,Q.count);else if(st.isInstancedBufferGeometry){let Qt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Fe=Math.min(st.instanceCount,Qt);Pe.renderInstances(me,We,Fe)}else Pe.render(me,We)};function ht(R,K,st){R.transparent===!0&&R.side===Me&&R.forceSinglePass===!1?(R.side=zn,R.needsUpdate=!0,Ve(R,K,st),R.side=Vi,R.needsUpdate=!0,Ve(R,K,st),R.side=Me):Ve(R,K,st)}this.compile=function(R,K,st=null){st===null&&(st=R),u=Vt.get(st),u.init(K),y.push(u),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(u.pushLight(Q),Q.castShadow&&u.pushShadow(Q))}),R!==st&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(u.pushLight(Q),Q.castShadow&&u.pushShadow(Q))}),u.setupLights();let rt=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let yt=Q.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){let Xt=yt[Rt];ht(Xt,st,Q),rt.add(Xt)}else ht(yt,st,Q),rt.add(yt)}),u=y.pop(),rt},this.compileAsync=function(R,K,st=null){let rt=this.compile(R,K,st);return new Promise(Q=>{function yt(){if(rt.forEach(function(Rt){pt.get(Rt).currentProgram.isReady()&&rt.delete(Rt)}),rt.size===0){Q(R);return}setTimeout(yt,10)}j.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Et=null;function Zt(R){Et&&Et(R)}function jt(){ie.stop()}function le(){ie.start()}let ie=new Jd;ie.setAnimationLoop(Zt),typeof self<"u"&&ie.setContext(self),this.setAnimationLoop=function(R){Et=R,Tt.setAnimationLoop(R),R===null?ie.stop():ie.start()},Tt.addEventListener("sessionstart",jt),Tt.addEventListener("sessionend",le),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(K),K=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,K,T),u=Vt.get(R,y.length),u.init(K),y.push(u),$.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),mt.setFromProjectionMatrix($,gi,K.reversedDepth),q=this.localClippingEnabled,lt=wt.init(this.clippingPlanes,q),h=ut.get(R,v.length),h.init(),v.push(h),Tt.enabled===!0&&Tt.isPresenting===!0){let yt=_.xr.getDepthSensingMesh();yt!==null&&fe(yt,K,-1/0,_.sortObjects)}fe(R,K,0,_.sortObjects),h.finish(),_.sortObjects===!0&&h.sort(X,V),W=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,W&&Wt.addToRenderList(h,R),this.info.render.frame++,lt===!0&&wt.beginShadows();let st=u.state.shadowsArray;kt.render(st,R,K),lt===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=h.opaque,Q=h.transmissive;if(u.setupLights(),K.isArrayCamera){let yt=K.cameras;if(Q.length>0)for(let Rt=0,Xt=yt.length;Rt<Xt;Rt++){let Gt=yt[Rt];xe(rt,Q,R,Gt)}W&&Wt.render(R);for(let Rt=0,Xt=yt.length;Rt<Xt;Rt++){let Gt=yt[Rt];Le(h,R,Gt,Gt.viewport)}}else Q.length>0&&xe(rt,Q,R,K),W&&Wt.render(R),Le(h,R,K);T!==null&&E===0&&(_t.updateMultisampleRenderTarget(T),_t.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(_,R,K),It.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(u=y[y.length-1],lt===!0&&wt.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?h=v[v.length-1]:h=null};function fe(R,K,st,rt){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||mt.intersectsSprite(R)){rt&&ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4($);let Rt=tt.update(R),Xt=R.material;Xt.visible&&h.push(R,Rt,Xt,st,ft.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||mt.intersectsObject(R))){let Rt=tt.update(R),Xt=R.material;if(rt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ft.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),ft.copy(Rt.boundingSphere.center)),ft.applyMatrix4(R.matrixWorld).applyMatrix4($)),Array.isArray(Xt)){let Gt=Rt.groups;for(let re=0,Jt=Gt.length;re<Jt;re++){let ee=Gt[re],me=Xt[ee.materialIndex];me&&me.visible&&h.push(R,Rt,me,st,ft.z,ee)}}else Xt.visible&&h.push(R,Rt,Xt,st,ft.z,null)}}let yt=R.children;for(let Rt=0,Xt=yt.length;Rt<Xt;Rt++)fe(yt[Rt],K,st,rt)}function Le(R,K,st,rt){let Q=R.opaque,yt=R.transmissive,Rt=R.transparent;u.setupLightsView(st),lt===!0&&wt.setGlobalState(_.clippingPlanes,st),rt&&ot.viewport(C.copy(rt)),Q.length>0&&ae(Q,K,st),yt.length>0&&ae(yt,K,st),Rt.length>0&&ae(Rt,K,st),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function xe(R,K,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[rt.id]===void 0&&(u.state.transmissionRenderTarget[rt.id]=new ii(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?ps:Kn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));let yt=u.state.transmissionRenderTarget[rt.id],Rt=rt.viewport||C;yt.setSize(Rt.z*_.transmissionResolutionScale,Rt.w*_.transmissionResolutionScale);let Xt=_.getRenderTarget(),Gt=_.getActiveCubeFace(),re=_.getActiveMipmapLevel();_.setRenderTarget(yt),_.getClearColor(B),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),W&&Wt.render(st);let Jt=_.toneMapping;_.toneMapping=Xi;let ee=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),u.setupLightsView(rt),lt===!0&&wt.setGlobalState(_.clippingPlanes,rt),ae(R,st,rt),_t.updateMultisampleRenderTarget(yt),_t.updateRenderTargetMipmap(yt),j.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Re=0,We=K.length;Re<We;Re++){let Ee=K[Re],Pe=Ee.object,Qt=Ee.geometry,Fe=Ee.material,Se=Ee.group;if(Fe.side===Me&&Pe.layers.test(rt.layers)){let Qe=Fe.side;Fe.side=zn,Fe.needsUpdate=!0,pe(Pe,st,rt,Qt,Fe,Se),Fe.side=Qe,Fe.needsUpdate=!0,me=!0}}me===!0&&(_t.updateMultisampleRenderTarget(yt),_t.updateRenderTargetMipmap(yt))}_.setRenderTarget(Xt,Gt,re),_.setClearColor(B,k),ee!==void 0&&(rt.viewport=ee),_.toneMapping=Jt}function ae(R,K,st){let rt=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,yt=R.length;Q<yt;Q++){let Rt=R[Q],Xt=Rt.object,Gt=Rt.geometry,re=Rt.group,Jt=Rt.material;Jt.allowOverride===!0&&rt!==null&&(Jt=rt),Xt.layers.test(st.layers)&&pe(Xt,K,st,Gt,Jt,re)}}function pe(R,K,st,rt,Q,yt){R.onBeforeRender(_,K,st,rt,Q,yt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(_,K,st,rt,R,yt),Q.transparent===!0&&Q.side===Me&&Q.forceSinglePass===!1?(Q.side=zn,Q.needsUpdate=!0,_.renderBufferDirect(st,K,rt,Q,R,yt),Q.side=Vi,Q.needsUpdate=!0,_.renderBufferDirect(st,K,rt,Q,R,yt),Q.side=Me):_.renderBufferDirect(st,K,rt,Q,R,yt),R.onAfterRender(_,K,st,rt,Q,yt)}function Ve(R,K,st){K.isScene!==!0&&(K=dt);let rt=pt.get(R),Q=u.state.lights,yt=u.state.shadowsArray,Rt=Q.state.version,Xt=at.getParameters(R,Q.state,yt,K,st),Gt=at.getProgramCacheKey(Xt),re=rt.programs;rt.environment=R.isMeshStandardMaterial?K.environment:null,rt.fog=K.fog,rt.envMap=(R.isMeshStandardMaterial?Yt:Ht).get(R.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,re===void 0&&(R.addEventListener("dispose",xt),re=new Map,rt.programs=re);let Jt=re.get(Gt);if(Jt!==void 0){if(rt.currentProgram===Jt&&rt.lightsStateVersion===Rt)return oe(R,Xt),Jt}else Xt.uniforms=at.getUniforms(R),R.onBeforeCompile(Xt,_),Jt=at.acquireProgram(Xt,Gt),re.set(Gt,Jt),rt.uniforms=Xt.uniforms;let ee=rt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ee.clippingPlanes=wt.uniform),oe(R,Xt),rt.needsLights=cn(R),rt.lightsStateVersion=Rt,rt.needsLights&&(ee.ambientLightColor.value=Q.state.ambient,ee.lightProbe.value=Q.state.probe,ee.directionalLights.value=Q.state.directional,ee.directionalLightShadows.value=Q.state.directionalShadow,ee.spotLights.value=Q.state.spot,ee.spotLightShadows.value=Q.state.spotShadow,ee.rectAreaLights.value=Q.state.rectArea,ee.ltc_1.value=Q.state.rectAreaLTC1,ee.ltc_2.value=Q.state.rectAreaLTC2,ee.pointLights.value=Q.state.point,ee.pointLightShadows.value=Q.state.pointShadow,ee.hemisphereLights.value=Q.state.hemi,ee.directionalShadowMap.value=Q.state.directionalShadowMap,ee.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ee.spotShadowMap.value=Q.state.spotShadowMap,ee.spotLightMatrix.value=Q.state.spotLightMatrix,ee.spotLightMap.value=Q.state.spotLightMap,ee.pointShadowMap.value=Q.state.pointShadowMap,ee.pointShadowMatrix.value=Q.state.pointShadowMatrix),rt.currentProgram=Jt,rt.uniformsList=null,Jt}function He(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Lr.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function oe(R,K){let st=pt.get(R);st.outputColorSpace=K.outputColorSpace,st.batching=K.batching,st.batchingColor=K.batchingColor,st.instancing=K.instancing,st.instancingColor=K.instancingColor,st.instancingMorph=K.instancingMorph,st.skinning=K.skinning,st.morphTargets=K.morphTargets,st.morphNormals=K.morphNormals,st.morphColors=K.morphColors,st.morphTargetsCount=K.morphTargetsCount,st.numClippingPlanes=K.numClippingPlanes,st.numIntersection=K.numClipIntersection,st.vertexAlphas=K.vertexAlphas,st.vertexTangents=K.vertexTangents,st.toneMapping=K.toneMapping}function ve(R,K,st,rt,Q){K.isScene!==!0&&(K=dt),_t.resetTextureUnits();let yt=K.fog,Rt=rt.isMeshStandardMaterial?K.environment:null,Xt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Es,Gt=(rt.isMeshStandardMaterial?Yt:Ht).get(rt.envMap||Rt),re=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Jt=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ee=!!st.morphAttributes.position,me=!!st.morphAttributes.normal,Re=!!st.morphAttributes.color,We=Xi;rt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(We=_.toneMapping);let Ee=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Pe=Ee!==void 0?Ee.length:0,Qt=pt.get(rt),Fe=u.state.lights;if(lt===!0&&(q===!0||R!==M)){let vn=R===M&&rt.id===S;wt.setState(rt,R,vn)}let Se=!1;rt.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Fe.state.version||Qt.outputColorSpace!==Xt||Q.isBatchedMesh&&Qt.batching===!1||!Q.isBatchedMesh&&Qt.batching===!0||Q.isBatchedMesh&&Qt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Qt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Qt.instancing===!1||!Q.isInstancedMesh&&Qt.instancing===!0||Q.isSkinnedMesh&&Qt.skinning===!1||!Q.isSkinnedMesh&&Qt.skinning===!0||Q.isInstancedMesh&&Qt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Qt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Qt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Qt.instancingMorph===!1&&Q.morphTexture!==null||Qt.envMap!==Gt||rt.fog===!0&&Qt.fog!==yt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==wt.numPlanes||Qt.numIntersection!==wt.numIntersection)||Qt.vertexAlphas!==re||Qt.vertexTangents!==Jt||Qt.morphTargets!==ee||Qt.morphNormals!==me||Qt.morphColors!==Re||Qt.toneMapping!==We||Qt.morphTargetsCount!==Pe)&&(Se=!0):(Se=!0,Qt.__version=rt.version);let Qe=Qt.currentProgram;Se===!0&&(Qe=Ve(rt,K,Q));let Tn=!1,Ze=!1,Ji=!1,De=Qe.getUniforms(),Un=Qt.uniforms;if(ot.useProgram(Qe.program)&&(Tn=!0,Ze=!0,Ji=!0),rt.id!==S&&(S=rt.id,Ze=!0),Tn||M!==R){ot.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),De.setValue(P,"projectionMatrix",R.projectionMatrix),De.setValue(P,"viewMatrix",R.matrixWorldInverse);let yn=De.map.cameraPosition;yn!==void 0&&yn.setValue(P,nt.setFromMatrixPosition(R.matrixWorld)),it.logarithmicDepthBuffer&&De.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&De.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ze=!0,Ji=!0)}if(Q.isSkinnedMesh){De.setOptional(P,Q,"bindMatrix"),De.setOptional(P,Q,"bindMatrixInverse");let vn=Q.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),De.setValue(P,"boneTexture",vn.boneTexture,_t))}Q.isBatchedMesh&&(De.setOptional(P,Q,"batchingTexture"),De.setValue(P,"batchingTexture",Q._matricesTexture,_t),De.setOptional(P,Q,"batchingIdTexture"),De.setValue(P,"batchingIdTexture",Q._indirectTexture,_t),De.setOptional(P,Q,"batchingColorTexture"),Q._colorsTexture!==null&&De.setValue(P,"batchingColorTexture",Q._colorsTexture,_t));let An=st.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&Mt.update(Q,st,Qe),(Ze||Qt.receiveShadow!==Q.receiveShadow)&&(Qt.receiveShadow=Q.receiveShadow,De.setValue(P,"receiveShadow",Q.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Un.envMap.value=Gt,Un.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&K.environment!==null&&(Un.envMapIntensity.value=K.environmentIntensity),Ze&&(De.setValue(P,"toneMappingExposure",_.toneMappingExposure),Qt.needsLights&&_n(Un,Ji),yt&&rt.fog===!0&&gt.refreshFogUniforms(Un,yt),gt.refreshMaterialUniforms(Un,rt,I,F,u.state.transmissionRenderTarget[R.id]),Lr.upload(P,He(Qt),Un,_t)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Lr.upload(P,He(Qt),Un,_t),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&De.setValue(P,"center",Q.center),De.setValue(P,"modelViewMatrix",Q.modelViewMatrix),De.setValue(P,"normalMatrix",Q.normalMatrix),De.setValue(P,"modelMatrix",Q.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let vn=rt.uniformsGroups;for(let yn=0,Hr=vn.length;yn<Hr;yn++){let ln=vn[yn];se.update(ln,Qe),se.bind(ln,Qe)}}return Qe}function _n(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function cn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,K,st){let rt=pt.get(R);rt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),pt.get(R.texture).__webglTexture=K,pt.get(R.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:st,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let st=pt.get(R);st.__webglFramebuffer=K,st.__useDefaultFramebuffer=K===void 0};let Oe=P.createFramebuffer();this.setRenderTarget=function(R,K=0,st=0){T=R,w=K,E=st;let rt=!0,Q=null,yt=!1,Rt=!1;if(R){let Gt=pt.get(R);if(Gt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(P.FRAMEBUFFER,null),rt=!1;else if(Gt.__webglFramebuffer===void 0)_t.setupRenderTarget(R);else if(Gt.__hasExternalTextures)_t.rebindTextures(R,pt.get(R.texture).__webglTexture,pt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ee=R.depthTexture;if(Gt.__boundDepthTexture!==ee){if(ee!==null&&pt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(R)}}let re=R.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Rt=!0);let Jt=pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[K])?Q=Jt[K][st]:Q=Jt[K],yt=!0):R.samples>0&&_t.useMultisampledRTT(R)===!1?Q=pt.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?Q=Jt[st]:Q=Jt,C.copy(R.viewport),U.copy(R.scissor),N=R.scissorTest}else C.copy(H).multiplyScalar(I).floor(),U.copy(z).multiplyScalar(I).floor(),N=et;if(st!==0&&(Q=Oe),ot.bindFramebuffer(P.FRAMEBUFFER,Q)&&rt&&ot.drawBuffers(R,Q),ot.viewport(C),ot.scissor(U),ot.setScissorTest(N),yt){let Gt=pt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+K,Gt.__webglTexture,st)}else if(Rt){let Gt=K;for(let re=0;re<R.textures.length;re++){let Jt=pt.get(R.textures[re]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+re,Jt.__webglTexture,st,Gt)}}else if(R!==null&&st!==0){let Gt=pt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gt.__webglTexture,st)}S=-1},this.readRenderTargetPixels=function(R,K,st,rt,Q,yt,Rt,Xt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Gt=Gt[Rt]),Gt){ot.bindFramebuffer(P.FRAMEBUFFER,Gt);try{let re=R.textures[Xt],Jt=re.format,ee=re.type;if(!it.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-rt&&st>=0&&st<=R.height-Q&&(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xt),P.readPixels(K,st,rt,Q,$t.convert(Jt),$t.convert(ee),yt))}finally{let re=T!==null?pt.get(T).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(R,K,st,rt,Q,yt,Rt,Xt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Gt=Gt[Rt]),Gt)if(K>=0&&K<=R.width-rt&&st>=0&&st<=R.height-Q){ot.bindFramebuffer(P.FRAMEBUFFER,Gt);let re=R.textures[Xt],Jt=re.format,ee=re.type;if(!it.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,me),P.bufferData(P.PIXEL_PACK_BUFFER,yt.byteLength,P.STREAM_READ),R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xt),P.readPixels(K,st,rt,Q,$t.convert(Jt),$t.convert(ee),0);let Re=T!==null?pt.get(T).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,Re);let We=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await vd(P,We,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,me),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,yt),P.deleteBuffer(me),P.deleteSync(We),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,st=0){let rt=Math.pow(2,-st),Q=Math.floor(R.image.width*rt),yt=Math.floor(R.image.height*rt),Rt=K!==null?K.x:0,Xt=K!==null?K.y:0;_t.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,st,0,0,Rt,Xt,Q,yt),ot.unbindTexture()};let en=P.createFramebuffer(),ui=P.createFramebuffer();this.copyTextureToTexture=function(R,K,st=null,rt=null,Q=0,yt=null){yt===null&&(Q!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=Q,Q=0):yt=0);let Rt,Xt,Gt,re,Jt,ee,me,Re,We,Ee=R.isCompressedTexture?R.mipmaps[yt]:R.image;if(st!==null)Rt=st.max.x-st.min.x,Xt=st.max.y-st.min.y,Gt=st.isBox3?st.max.z-st.min.z:1,re=st.min.x,Jt=st.min.y,ee=st.isBox3?st.min.z:0;else{let An=Math.pow(2,-Q);Rt=Math.floor(Ee.width*An),Xt=Math.floor(Ee.height*An),R.isDataArrayTexture?Gt=Ee.depth:R.isData3DTexture?Gt=Math.floor(Ee.depth*An):Gt=1,re=0,Jt=0,ee=0}rt!==null?(me=rt.x,Re=rt.y,We=rt.z):(me=0,Re=0,We=0);let Pe=$t.convert(K.format),Qt=$t.convert(K.type),Fe;K.isData3DTexture?(_t.setTexture3D(K,0),Fe=P.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(_t.setTexture2DArray(K,0),Fe=P.TEXTURE_2D_ARRAY):(_t.setTexture2D(K,0),Fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,K.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,K.unpackAlignment);let Se=P.getParameter(P.UNPACK_ROW_LENGTH),Qe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Tn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ze=P.getParameter(P.UNPACK_SKIP_ROWS),Ji=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ee.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ee.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,re),P.pixelStorei(P.UNPACK_SKIP_ROWS,Jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ee);let De=R.isDataArrayTexture||R.isData3DTexture,Un=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let An=pt.get(R),vn=pt.get(K),yn=pt.get(An.__renderTarget),Hr=pt.get(vn.__renderTarget);ot.bindFramebuffer(P.READ_FRAMEBUFFER,yn.__webglFramebuffer),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hr.__webglFramebuffer);for(let ln=0;ln<Gt;ln++)De&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(R).__webglTexture,Q,ee+ln),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(K).__webglTexture,yt,We+ln)),P.blitFramebuffer(re,Jt,Rt,Xt,me,Re,Rt,Xt,P.DEPTH_BUFFER_BIT,P.NEAREST);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||pt.has(R)){let An=pt.get(R),vn=pt.get(K);ot.bindFramebuffer(P.READ_FRAMEBUFFER,en),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,ui);for(let yn=0;yn<Gt;yn++)De?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,An.__webglTexture,Q,ee+yn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,An.__webglTexture,Q),Un?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vn.__webglTexture,yt,We+yn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vn.__webglTexture,yt),Q!==0?P.blitFramebuffer(re,Jt,Rt,Xt,me,Re,Rt,Xt,P.COLOR_BUFFER_BIT,P.NEAREST):Un?P.copyTexSubImage3D(Fe,yt,me,Re,We+yn,re,Jt,Rt,Xt):P.copyTexSubImage2D(Fe,yt,me,Re,re,Jt,Rt,Xt);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Un?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Fe,yt,me,Re,We,Rt,Xt,Gt,Pe,Qt,Ee.data):K.isCompressedArrayTexture?P.compressedTexSubImage3D(Fe,yt,me,Re,We,Rt,Xt,Gt,Pe,Ee.data):P.texSubImage3D(Fe,yt,me,Re,We,Rt,Xt,Gt,Pe,Qt,Ee):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,yt,me,Re,Rt,Xt,Pe,Qt,Ee.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,yt,me,Re,Ee.width,Ee.height,Pe,Ee.data):P.texSubImage2D(P.TEXTURE_2D,yt,me,Re,Rt,Xt,Pe,Qt,Ee);P.pixelStorei(P.UNPACK_ROW_LENGTH,Se),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Qe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Tn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ze),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ji),yt===0&&K.generateMipmaps&&P.generateMipmap(Fe),ot.unbindTexture()},this.initRenderTarget=function(R){pt.get(R).__webglFramebuffer===void 0&&_t.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?_t.setTextureCube(R,0):R.isData3DTexture?_t.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?_t.setTexture2DArray(R,0):_t.setTexture2D(R,0),ot.unbindTexture()},this.resetState=function(){w=0,E=0,T=null,ot.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};function ef(i,t,e,n,s){let a=document.createElement("canvas");a.width=a.height=1024;let c=a.getContext("2d");c.fillStyle="white",c.fillRect(0,0,1024,1024),c.translate(1024/2,1024/2),c.scale(1024/11,1024/11);let l=c.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,"#181b20"),l.addColorStop(.35,"#35352bcd"),l.addColorStop(.68,"#55483a55"),l.addColorStop(1,"#53453700"),c.fillStyle=l;function d(h,u,v,y,_,b){c.save(),c.translate(h,u),c.rotate(_),c.scale(v,y),c.globalAlpha=b,c.fillRect(-1,-1,2,2),c.restore()}let p=new O;function m(h,u,v,y){let _=h.geometry.attributes.position,b=new Set;for(let w=0;w<_.count;w++){p.fromBufferAttribute(_,w).applyMatrix4(h.matrixWorld);let E=p.y-s(p.x,p.z);if(E>u||E<-.1)continue;let T=Math.round(p.x/v)*2048+Math.round(p.z/v);b.has(T)||(b.add(T),d(p.x,p.z,v*1.9,v*1.9,0,y*(1-Math.max(0,E)/u)))}}d(-.54,0,1.58,1.26,0,.57),m(e,.29,.098,.27);for(let{point:h,h:u,root:v,kind:y}of t)y==="\u9526\u9CA4"||y==="\u6811\u4E0A\u77E5\u4E86"||(d(h.x,h.z,u*.83,u*.63,-v.rotation.y,.28),d(h.x,h.z,u*.53,u*.39,-v.rotation.y,.36),v.updateMatrixWorld(!0),v.traverse(_=>{_.isMesh&&!_.userData.fuzz&&m(_,u*.105,u*.053,.31)}));for(let{x:h,z:u,w:v,d:y,angle:_}of n)d(h,u,v*1.64,y*1.62,_,.56);let f=new qe(a);f.flipY=!1;let x=i.onBeforeCompile,g=i.customProgramCacheKey();i.customProgramCacheKey=()=>g+"-contact",i.onBeforeCompile=function(h,u){x.call(this,h,u),h.uniforms.contactMap={value:f},h.vertexShader=`varying vec2 shadowCoord;
`+h.vertexShader.replace("#include <project_vertex>",`shadowCoord=(modelMatrix*vec4(transformed,1.)).xz/11.0+.5;
   #include <project_vertex>`),h.fragmentShader=`varying vec2 shadowCoord;uniform sampler2D contactMap;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb*=texture2D(contactMap,shadowCoord).rgb;`)}}var W_={\u82CF\u5F1F:{length:1.12,lift:.49,grain:.016,shine:.2,cheek:.06},\u4E54\u4E54:{length:1.32,lift:.55,grain:.019,shine:.24,cheek:.34},\u4E86\u4E86:{length:1.88,lift:.61,grain:.014,shine:.29,cheek:.52},\u90A6\u90A6:{length:1.62,lift:.71,grain:.018,shine:.23,cheek:.16},\u5C0F\u552F:{length:1.58,lift:.78,grain:.021,shine:.27,cheek:.16}},nf=88672,Dn=()=>(nf=nf*16807%2147483647)/2147483647;function X_(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");t.fillStyle="#858585",t.fillRect(0,0,512,512);for(let n=0;n<4800;n++){let s=Dn()*512,r=Dn()*512,o=13+Dn()*37,a=(Dn()-.5)*6,c=Dn()>.5?"#fff1cc48":"#1c161f46";for(let l=0;l<5;l++){let d=l?(Dn()-.5)*8:0,p=l?.38+Dn()*.62:3.4;t.fillStyle=l===0?c:Dn()<.5?"#ffffff80":"#17111170";for(let m of s<12?[s,s+512]:s>500?[s,s-512]:[s])for(let f of r+o>512?[r,r-512]:[r])t.beginPath(),t.moveTo(m+d,f),t.quadraticCurveTo(m+d-p,f+o*.4,m+a+d*.48,f+o),t.quadraticCurveTo(m+d+p,f+o*.4,m+d,f),t.fill()}}let e=new qe(i);return e.wrapS=e.wrapT=xn,e.anisotropy=4,e}var q_=X_();function Y_(i,t){i.uniforms.weave={value:q_},i.uniforms.furGrain={value:t.grain},i.uniforms.furShine={value:t.shine},i.vertexShader=`varying vec3 nap,axis;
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
 `)}var sf=new je({vertexColors:!0,side:Me,transparent:!0,depthWrite:!1,forceSinglePass:!0});sf.onBeforeCompile=i=>{i.vertexShader=`attribute float fiberAlpha;varying float vFiberAlpha;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFiberAlpha=fiberAlpha;`),i.fragmentShader=`varying float vFiberAlpha;
`+i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a=vFiberAlpha;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal*=faceDirection;`)};function rf(i,t){let e=W_[t];if(!e)return;let n=[];i.traverse(s=>{s.isMesh&&s.material.userData.coat&&n.push(s)});for(let s of n){let r=s.material=s.material.clone();r.onBeforeCompile=B=>Y_(B,e),r.customProgramCacheKey=()=>"velvet-8";let o=s.geometry,{position:a,normal:c,color:l,uv:d}=o.attributes,p=o.index,m=r.map?.image,f=new O,x=f.clone(),g=f.clone(),h=f.clone(),u=f.clone(),v=f.clone(),y=f.clone(),_=f.clone(),b=new Ft,w=new Ft,E=[],T=[],S=[],M=[],C=(B,k,D)=>{let F=y.copy(h).addScaledVector(_,B).addScaledVector(v,k);M.push(.92-B*.62),E.push(F.x,F.y,F.z),T.push(u.x,u.y,u.z),S.push(b.r*D,b.g*D,b.b*D)};for(let B=0;B<p.count;B+=3){let k=p.getX(B),D=p.getX(B+1),F=p.getX(B+2);f.fromBufferAttribute(a,k),x.fromBufferAttribute(a,D).sub(f),g.fromBufferAttribute(a,F).sub(f);let I=Math.floor(v.crossVectors(x,g).length()*.135+Dn());for(let X=0;X<I;X++){let V=Dn(),H=Dn();V+H>1&&(V=1-V,H=1-H),h.copy(f).addScaledVector(x,V).addScaledVector(g,H);let{x:z,y:et,z:mt}=h;if((m||t==="\u82CF\u5F1F")&&mt>17&&Math.abs(z)<20&&et<(m?19:7))continue;let lt=(dt,W)=>dt.array[k*dt.itemSize+W]*(1-V-H)+dt.array[D*dt.itemSize+W]*V+dt.array[F*dt.itemSize+W]*H;if(u.set(lt(c,0),lt(c,1),lt(c,2)).normalize(),b.setRGB(lt(l,0),lt(l,1),lt(l,2)),m?.data&&d){let dt=4*(Math.min(m.width-1,Math.floor(lt(d,0)*m.width))+Math.min(m.height-1,Math.floor(lt(d,1)*m.height))*m.width);b.multiply(w.setRGB(m.data[dt]/255,m.data[dt+1]/255,m.data[dt+2]/255,ke))}let q=m?e.cheek*Math.abs(u.x):0,$=.24*Math.sin(z*.34+et*.2+mt*.41),nt=e.length*(.64+Dn()*.6)*(1+q);_.set(u.x*.48+$+Dn()*.19,-1,-.42-.51*u.y+$),_.addScaledVector(u,-_.dot(u)).normalize(),v.crossVectors(_,u).normalize().multiplyScalar(.14+.17*Dn()),_.addScaledVector(u,e.lift*(.78+Dn()*.44)).multiplyScalar(nt),h.addScaledVector(u,-.09);let ft=.94+Dn()*.14;C(0,-1,.87*ft),C(0,1,.92*ft),C(1,0,1.15*ft),C(0,.34,.92*ft),C(0,1.7,.9*ft),C(.86,1.65,1.09*ft)}}if(!E.length)continue;let U=new Te;for(let[B,k]of Object.entries({position:E,normal:T,color:S}))U.setAttribute(B,new Kt(k,3));U.setAttribute("fiberAlpha",new Kt(M,1));let N=new he(U,sf);N.receiveShadow=!0,N.userData.fuzz=!0,N.raycast=()=>{},s.add(N)}}function oi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Te,l=0;for(let d=0;d<i.length;++d){let p=i[d],m=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(p.morphAttributes[f])}if(t){let f;if(e)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0,p=[];for(let m=0;m<i.length;++m){let f=i[m].index;for(let x=0;x<f.count;++x)p.push(f.getX(x)+d);d+=i[m].attributes.position.count}c.setIndex(p)}for(let d in r){let p=of(r[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,p)}for(let d in o){let p=o[d][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let m=0;m<p;++m){let f=[];for(let g=0;g<o[d].length;++g)f.push(o[d][g][m]);let x=of(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}return c}function of(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let o=new t(r),a=new Xe(o,e,n),c=0;for(let l=0;l<i.length;++l){let d=i[l];if(d.isInterleavedBufferAttribute){let p=c/e;for(let m=0,f=d.count;m<f;m++)for(let x=0;x<e;x++){let g=d.getComponent(m,x);a.setComponent(m+p,x,g)}}else o.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}var ai=2*Math.PI,{sin:Dt,cos:ce,abs:Vs,pow:Yi}=Math,mn=[-1,1],Lh=(...i)=>new O(...i),sl=i=>new Ft(i),Gs=2957602,qn=16775400,Uh=15570823,Nh=16035385;var Nr=new Ke({vertexColors:!0,roughness:.86}),an=new Ke({vertexColors:!0,roughness:.28,metalness:.11});Nr.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vFibre;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFibre=position;`),i.fragmentShader=`varying vec3 vFibre;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 f=vFibre*vec3(2.1,.86,2.15);
 float resolution=1.-smoothstep(.4,2.,length(fwidth(f)));
 vec3 p=fract(floor(f)*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yxz+33.33);
 diffuseColor.rgb*=1.+.12*resolution*(fract((p.x+p.y)*p.z)-.5);`)};var ci=Nr.clone();ci.userData.coat=!0;function _i(i){let t=new Je,e=new Map,n=new Map;t.name=i;function s(x=0,g=0,h=0,u){let v=new Je,y=Lh(x,g,h);return n.set(v,y),v.position.copy(y),u&&v.position.sub(n.get(u)),(u||t).add(v),v}let r=s();function o(x,g,h,u=Nr){let v=g.attributes.position;g.computeBoundingBox();let y=g.boundingBox.min.y,_=Math.max(1,g.boundingBox.max.y-y),b=new Xe(new Float32Array(v.count*3),3);for(let T=0;T<v.count;T++){let S=v.getY(T),M=(S-y)/_,C=sl(typeof h=="function"?h(v.getX(T),S,v.getZ(T)):h),U=.66+.34*M;b.setXYZ(T,C.r*U,C.g*(U-.046*(1-M)),C.b*(U-.089*(1-M)))}g.setAttribute("color",b),u.map||g.deleteAttribute("uv");let w=n.get(x);g.translate(-w.x,-w.y,-w.z),e.has(x)||e.set(x,new Map);let E=e.get(x);E.has(u)||E.set(u,[]),E.get(u).push(g)}function a(x,g,h,u,v,y,_=y,b=y,w=0,E=0,T=0,S=null,M=0,C=Nr){if(M=M||(y>=16?28:y>=6?18:y>=2?12:8),M>=44&&typeof g=="function"){let N=M>=70?768:384,B=N/2,k=new Uint8Array(N*B*4);for(let F=0;F<B;F++){let I=Math.PI*(1-(F+.5)/B),X=Dt(I),V=ce(I);for(let H=0;H<N;H++){let z=ai*(H+.5)/N,[et,mt,lt]=S(-ce(z)*X,V,Dt(z)*X),q=g(h+y*et,u+_*mt,v+b*lt),$=(F*N+H)*4;k[$]=q>>16,k[$+1]=q>>8&255,k[$+2]=q&255,k[$+3]=255}}let D=new ri(k,N,B);D.generateMipmaps=!0,D.minFilter=Wn,D.magFilter=Mn,D.colorSpace=ke,D.wrapS=xn,D.anisotropy=4,D.needsUpdate=!0,C=C.clone(),C.map=D,g=16777215,M=40}let U=new nn(1,M,M/2+1);if(S){let N=U.attributes.position;for(let B=0;B<N.count;B++)N.setXYZ(B,...S(N.getX(B),N.getY(B),N.getZ(B)));U.computeVertexNormals()}U.scale(y,_,b).rotateZ(w).rotateX(E).rotateY(T).translate(h,u,v),o(x,U,g,C)}function c(x,g,h,u,v,y,_,b,w,E,T,S,M){a(x,g,h,u,v,y,_,b,w,E,T,S,M,ci)}function l(x,g,h,u,v=8,y=Nr){let _=new on(u.map(T=>Lh(...T))),b=Math.max(7,u.length*3),w=new On(_,b,1,v,!1),E=w.attributes.position;for(let T=0;T<=b;T++){let S=T/b,M=_.getPointAt(S),C=typeof h=="function"?h(S):h;for(let U=0;U<=v;U++){let N=T*(v+1)+U,B=Lh().fromBufferAttribute(E,N).sub(M).multiplyScalar(C).add(M);E.setXYZ(N,B.x,B.y,B.z)}}w.computeVertexNormals(),o(x,w,g,y)}function d(x,g,h,u=1,v=48,y=Nr){let _=new Is(h.map(w=>new bt(...w))),b=new Do(_.getPoints(h.length*3),v);o(x,b.scale(1,1,u),g,y)}function p(x,g,h,u,v,y=1){let _=new Ei(u,v,6,42);o(x,_.rotateX(Math.PI/2).scale(1,1,y).translate(0,h,0),g)}function m(x,g,h,u,v,y=9457968){let _=s(0,h,u,x);for(let b of mn){let w=g*b;a(_,(E,T)=>T<h-v*.42?y:2168859,w,h,u,v,v*1.21,v*.66,-b*.05,0,b*.22,null,18,an),a(_,qn,w-v*.24,h+v*.47,u+v*.57,v*.29),a(_,16238982,w+v*.32,h-v*.44,u+v*.59,v*.113)}return(b,w)=>{_.scale.y=1-.93*Yi(Math.max(0,ce(b*1.77+w)),148)}}function f(x){for(let[v,y]of e)for(let[_,b]of y)v.add(new he(oi(b),_));let g=new Gn().setFromObject(t,!0),h=1/(g.max.y-g.min.y),u=new Je;return u.scale.setScalar(h),u.position.y=-g.min.y*h,u.add(...t.children.slice()),t.add(u),{name:i,root:t,tick:x}}return{body:r,joint:s,sculpt:a,coatShape:c,sweep:l,lathe:d,hoop:p,eyes:m,done:f}}var Zo=(i,t,e)=>[i*(1-t*.23),t,e*(1-t*.22)];function af({sculpt:i,joint:t},e,n,s,r,o,a){let c=t(0,s,r,e);for(let l of mn){let p=function(m,f,x,g,h,u,v,y){i(c,m,n*l+f*ce(d)+g*Dt(d),s+x,r-f*Dt(d)+g*ce(d),h,u,v,l*.12,0,d,null,20,y)},d=a*l;a>.7&&p(13349530,0,0,-.65,o*1.55,o*1.28,o*.58),p(2103833,0,0,0,o*1.28,o*1.1,o*.6),p(7817510,0,0,o*.24,o,o*.94,o*.58,an),p(1052434,0,.08*o,.54*o,.84*o,.8*o,o*.37,an),p(16775659,-o*.28,o*.39,o*.85,o*.17,o*.13,o*.09)}return(l,d)=>c.scale.y=1-.94*Yi(Math.max(0,ce(l*1.64+d)),154)}function cf(){let i=_i("\u90A6\u90A6"),{body:t,joint:e,sculpt:n,coatShape:s,sweep:r,done:o}=i,a=e(0,22,0,t);a.rotation.set(-.32,0,-.09);let c=e(0,61,8,a),l=e(-22,51,5,a),d=[],p=2433830,m=3288880,f=15853782;s(a,(h,u,v)=>{let y=42+.12*v-.005*h*h+.7*Dt(.8*h)*ce(u);return u>y?p:u<13?12692106:f},0,35,-4,34,36,29,0,.12,0,(h,u,v)=>[h*(1-.18*u),Math.max(-.94,u),v*(1-.16*u)-.11*u],54);for(let h of mn){let u=h>0;s(a,p,h*(u?24:22),u?17:19,u?16:8,16,16,u?24:20,-h*.18,u?-.28:-.52,h*.18,Zo);let v=h*(u?29:24),y=u?12:14,_=u?41:29,b=e(v,y,_,a);s(b,m,v,y,_,10.3,14.5,10.6,0,0,0,(E,T,S)=>[E*(1+.12*T),T,S*(1-.2*T)]),n(b,5325632,v,y-1,_+9.2,6.6,5.7,2,0,0,0,(E,T,S)=>[E*(1+.25*T),T-.2*E*E,S]);for(let E=-2;E<=2;E++){let T=v+E*3.35,S=y+8-E*E*.66;n(b,p,T,S,_+5.4,2.6,4.7,3,-E*.09),n(b,6707285,T,S,_+8,1.52,2,.79),r(b,10060653,M=>.8*(1-M)+.04,[[T,S+2,_+6],[T,S+3.1,_+8],[T,S+2.85,_+9]])}b.rotation.set(u?.04:-.34,h*.24,-h*(u?.24:.44));let w=e(h*17,85,11,c);d.push(w),s(w,p,h*20,89,11,8.1,9.2,6,-.44*h),n(w,1644571,h*20,89,14.3,5.3,6.2,2.9,-.43*h)}s(c,(h,u,v)=>{let y=u-71,b=((Vs(h)-13+.41*y)/(6.4-.088*y))**2+(y/9.7)**2+.048*Dt(1.7*h)*ce(u*1.5);return v>17&&b<1?b<.83?p:4208693:u<65?15391940:qn},0,73,14,28.2,22.5,22,0,0,0,(h,u,v)=>{let y=Math.exp(-h*h*9-(u+.38)**2*6);return[h*(1-.14*u-.04*ce(u*5)),u,v+Math.max(0,v)*.39*y]},76);let g=af(i,c,10.2,73.2,34.7,1.95,.47);n(c,2170396,0,66.5,42.4,5.18,2.84,2.54,0,0,0,(h,u,v)=>[h*(1+.32*u),u+.13*h*h,v],24);for(let h of mn)n(c,920846,h*2.6,66.25,44.44,1.39,.87,.57,h*.41,0,h*.35),r(c,3746338,.33,[[0,64.5,42],[0,61.5,39.2],[h*2,61.3,38.65],[h*5.5,60.3,35.5]]);r(l,p,h=>10.8-3.4*h,[[-21,51,3],[-31,41,14],[-29,39,28],[-18,45,36]],16,ci),r(a,p,h=>11-2.5*h,[[21,50,1],[33,34,-4],[36,18,-10],[32,10,-12]],16,ci);for(let[h,u,v,y]of[[l,-16,46,37],[a,32,9,-12]]){s(h,p,u,v,y,9.4,8.5,8.6,.28);for(let _=-2;_<=2;_++){let b=u+2.8*_,w=v-3.6+.9*_,E=y+4.9-.55*_*_;n(h,m,b,w,E,2.6,3.9,3.1,.2),r(h,9468515,T=>.65*(1-T)+.06,[[b,w-1,E+1],[b+.7,w-2.5,E+2.6],[b+1,w-3.7,E+2.5]])}}r(l,7373630,1.93,[[-34,21,40],[-16,44,39],[1,65,39]],12);for(let h=0;h<4;h++)n(l,h===3?15390865:11777646,-33.5+11.5*h,22+14*h,40-h*.33,2.2,.72,2.2,-.68);r(l,7636539,h=>.8-.71*h,[[-26,31,40],[-37,34,42],[-48,45,41]]);for(let[h,u,v]of[[-42,44,.26],[-48,38,1.46],[-43,33,1.95],[-50,48,.71]])n(l,6982978,h,u,42,2.4,10,.81,v,.13,0,(y,_,b)=>[y*(1-_*_),_,b-_*_*2]);return o((h,u=0)=>{let v=Yi(.5+.5*Dt(1.41*h),2),y=v*ce(h*9.3);g(h,2.2),c.rotation.set(.26+.045*v+.021*y-.14*u,-.12+.047*Dt(.92*h)+.17*u,.11+.044*Dt(1.2*h)-u*.12),l.rotation.z=-.12*(1-v)+.02*y-.17*u,l.rotation.x=.058*(1-v)+.013*y,d[0].rotation.z=.14*Yi(Math.max(0,Dt(h*3)),14),d[1].rotation.x=-u*.28})}function lf(){let i=_i("\u5C0F\u552F"),{body:t,joint:e,sculpt:n,coatShape:s,sweep:r,done:o}=i,a=e(0,62,8,t),c=[],l=e(0,63,34,a),d=[e(-8.5,48,11,t),e(8.5,48,11,t)],p=16313818,m=12820096;s(t,(x,g,h)=>h>8&&g<56?qn:g>50&&h<-6?15061690:p,0,37,-2,19.5,29,19,0,.15,0,(x,g,h)=>[x*(1-.26*g),g,h*(1-.2*g)],44),s(t,qn,0,15,-22,8.5,8.5,8.5,-.18,-.3);for(let x of mn){s(t,p,x*12.5,18,-4,11.5,15.5,15,-x*.14,.25),s(t,qn,x*11.5,5,8,6.2,5,16.5,-x*.08,0,x*.16);let g=d[x<0?0:1],h=x*8.5;s(g,p,h,45,14,4.8,9.5,5.2,-x*.24,.68,0),s(g,qn,x*6.8,40,21.5,4.2,3.8,5.6,0,.35,-x*.22);for(let v=-1;v<=1;v++)n(g,p,x*6.8+1.8*v,39.5,25.2-v*v*.5,1.6,2.1,2.5);let u=e(6.5*x,79,10,a);c.push(u),s(u,(v,y,_)=>{let b=v-6.5*x,w=(y-97)/20;return _>10&&b*b/22+w*w*1.3<1?b*b/20+w*w*1.3>.8?15580075:13800066:y>111?m:p},6.5*x,97,10,7,21,3.8,0,0,0,(v,y,_)=>[v*(1+.16*y),y,_-.64*Math.max(0,_)**4+.2*v*y*x],52)}s(a,(x,g,h)=>h>15&&(Vs(x)-11)**2/19+(g-73)**2/15<1?qn:g<64?qn:p,0,69,14,15.6,15.2,18.2,0,0,0,(x,g,h)=>[x*(1-.34*h-.11*g+.06*Math.exp(-10*(g+.34)**2)),g*(1-.16*h)-.22*h,h+.11*Math.max(0,h)*Math.exp(-x*x*7-(g+.12)**2*6)],52);let f=af(i,a,10.5,71.5,22.2,2.52,.85);for(let x of mn){n(l,qn,3*x,61.6,31,4.1,3.15,3.55),r(l,7357756,.21,[[0,64,34.8],[0,61.3,33.5],[x*1.8,60,33.2]]);for(let g=-2;g<=2;g++)r(l,11770243,h=>.15-.13*h,[[5*x,62+g*.57,32.5],[14*x,62+g*1.5,33.5-.54*g*g],[(23-g*g)*x,61+g*3,29.5+g]],4)}return n(l,12151130,0,64,34,2.38,1.45,1.48,0,0,0,(x,g,h)=>[x*(1+.5*g),g,h]),o((x,g=0)=>{let h=Dt(17*x)*(.58+.42*ce(2*x)),u=Dt(x*2.4)*.025+g*.08;f(x,1.5),t.rotation.x=u,a.rotation.set(.06+.03*ce(3*x)+.016*h-.15*g,.18+.13*Dt(x*1.38)+.26*g,.13+.05*Dt(x*2)+.1*g),l.position.y=1+.54*h,d[0].rotation.x=-.12+.14*Dt(x*4.2)-g*.35*Dt(x*10),d[1].rotation.x=-.12-.14*Dt(x*4.2)-g*.35*ce(x*10),c[0].rotation.set(-.08+.08*ce(1.7*x)+.24*g,-.22,.16+.14*Yi(Math.max(0,Dt(x*2)),7)),c[1].rotation.set(.26+.11*Dt(x*1.33)-.26*g,.34,-.56-.18*Yi(Math.max(0,Dt(x*3.2)),12))})}function Fh(i){let{body:t,joint:e,sculpt:n,coatShape:s,sweep:r,done:o}=_i(i?"\u4E54\u4E54":"\u4E86\u4E86"),a=i?14060096:16447473,c=i?16772044:16776697,l=3154718,d=(M,C,U)=>[M,C,U];function p(M,C,U){if(!i)return c;let N=Vs(M),B=C+.32*U+.092*N+1.5*Dt(U*.19+M*.18)+.58*Dt(.33*M-C*.34);if(C<24&&U>10&&N<12+.14*C)return c;let k=Math.sin(B*.76+.32*Dt(.63*U));return k>.64+.22*Dt(U*.14+B*.13)||k<-.92-.115*ce(.19*C+U*.32)?l:U>12+.22*N?15578474:a}let m=[],f=null,x;if(i){s(t,p,0,22,-16,22,19,32,0,.12,0,(C,U,N)=>[C*(1-.12*U),U,N*(1-.06*U)],52),s(t,p,0,28,12,21,21,23,0,-.08,0,(C,U,N)=>[C*(1-.1*U),U,N*(1-.06*U)],48),s(t,p,0,43,21,14,14,14,0,.28,0,d,32),s(t,c,0,20,21,12,13,13,0,.16,0,(C,U,N)=>[C*(1-.08*U),U,N],32),x=e(0,11,-42,t);let M=[[0,11,-42],[-18,7,-46],[-36,6,-32],[-43,8,-9],[-45,14,9],[-41,22,14]];r(x,(C,U,N)=>C<-40||Dt((N-C)*.73)>.2?l:a,C=>4.4-1.5*C**5,M,14,ci),n(x,l,...M.at(-1),2.9);for(let C of mn)s(t,p,C*19,16,-20,13.5,15,21,-C*.18,.12,0,d,42),s(t,p,C*22,9,-4,7.5,8.5,14,C*.12,-.18,0,d,32),n(t,16175767,C*22,4.5,6,6.8,4.2,9.5,0,0,C*.18);s(t,p,13.5,26,15,10.5,14,13,-.12,.16,0,d,32),r(t,p,C=>8.8-2.4*C,[[14,25,16],[14.5,13,29],[13,6.4,45.5]],16,ci),n(t,16175767,12.5,5,46.8,7.6,4.9,10.2,0,.05,.08);for(let C=0;C<4;C++)n(t,16374700,12.5+(C-1.5)*3.4,3.5,53-.6*(C-1.5)**2,2.7,3.4,4.4,0,0,.07*(C-1.5));s(t,p,-13.5,26,14,10.5,14,13,.12,.16,0,d,32),r(t,p,C=>8.8-2.4*C,[[-14,25,15],[-13.5,13,25],[-4.2,6.4,38.2]],16,ci),n(t,16175767,-2.2,5,39.2,7.4,4.9,9.8,0,.05,-.52);for(let C=0;C<4;C++)n(t,16374700,-2.2+(C-1.5)*3.1*ce(.52),3.5,43.2+(C-1.5)*3.1*Dt(.52),2.6,3.3,4.2,0,0,-.52+.07*(C-1.5))}else{s(t,a,0,35,-7,16,32,17,0,.44,0,(k,D,F)=>[k*(1-.14*D),D,F*(1-.07*D)],52),s(t,a,0,50,5.5,14,20,14.5,0,.24,0,(k,D,F)=>[k*(1-.11*D),D,F*(1-.08*D)],48),s(t,a,0,59,9.5,9.8,9.5,9.5,0,.12,0,d,32),s(t,c,0,44,10.2,9.6,14.5,7.2,0,.14,0,(k,D,F)=>[k*(1-.08*D),D,F*(1-.1*D)],36),x=e(0,8,-20,t);let M=[[0,8,-20],[14,12,-24],[22,23,-21],[21,37,-15],[15,49,-11],[18,58,-8]];r(x,a,k=>3.5-1.15*k**2,M,14,ci),n(x,c,...M.at(-1),2.35);for(let k of mn){let I=k*9.4;s(t,a,I,18,-10,9.4*.94,16,17,-.13*k,.28,0,d,46),s(t,a,k*12,13,-1,4.5*1.2,10.5,11.5,.09*k,-.58,0,d,46),n(t,c,k*11.5,4,5.5,4.5,4.1,8),s(t,a,k*10.2,43,7.5,6.2,10.8,7.2,-k*.14,.18,0,d,32)}let C=4.5,U=5.8,N=21.2;s(t,a,U,28.5,0,C,24.5,1,0,0,0,(k,D,F)=>{let I=(1.22+.42*D+.12*Dt(5*D))/Math.sqrt(1-.84*D*D),X=7+(N-7)*(.5-.5*D)**1.45,V=3.6*(.5+.5*D);return[k*I+V/C,D,X+C*1.06*F*I]},48),n(t,c,U,4.8,N,C*1.1,4.8,1.46*C,0,.1,.08);for(let k=0;k<4;k++)n(t,c,U+(k-1.5)*C*.48,3.4,N+C*(.86-.105*(k-1.5)**2),.39*C,3.4,.66*C,0,0,.07*(k-1.5));f=e(-9.5,43,8,t),r(f,a,k=>5.4-1.4*k,[[-9.5,43,8],[-13.5,38,17],[-11.5,49,22.5],[-9.8,55,21.5]],14,ci),n(f,c,-9.6,56.5,21.5,4.8,4.6,4.2,.18,-.22,.25),n(f,15115682,-9.6,56.2,24.7,2.4,2.1,1.1);for(let k=0;k<3;k++)n(f,15247782,-9.6+(k-1)*2.1,58.6-Math.abs(k-1)*.5,24.5,.95,1.05,.7);let B=[];for(let k=0;k<=28;k++){let D=2*Math.PI*k/28;B.push([10.4*Dt(D),56.4-2.4*ce(D),9.4+9.8*ce(D)])}r(t,11808805,.92,B,10),n(t,14459195,0,52.2,19.1,3.1,3.1,3.1,0,0,0,d,18,an),n(t,7227162,0,50.5,21.1,1.3,.55,.8),n(t,5584402,0,50.2,21.5,.6,.6,.55)}let g=i?56:67,h=i?26:13,u=i?21.5:15.4,v=i?18:13.4,y=i?20:14.2,_=e(0,g-9,h-5,t);function b(M,C,U){let N=Vs(M)/u,B=(C-g)/v,k=(U-h)/y,D=B+.03*Dt(14*N+B*5)+.016*ce(27*N+B*9)+(M<0?.027:-.01);return k<.24?p(M,C,U):B<-.47+.35*N||N>.68&&B<.14?N>.58&&B>-.47&&Dt(23*(D-.47*N))>.58+.28*ce(N*14)?l:c:N>.51&&Vs(D-.42*N+.28)<.047?l:((N-.422)/.26)**2+((B-.21-.36*(N-.422)+.027*Dt(20*N))/.111)**2<1?c:N<.58&&B>.23+.31*N&&(N<.029+.018*ce(B*23)&&B>.42||Dt(30*(D+.35*N-.91*N*N))>.43+.58*N)||N>.56&&Dt(25*(D-.72*N))>.5+.3*Dt(11*N)?l:B<.01&&N>.27&&N<.62?c:B>.1?a:15114066}s(_,i?b:a,0,g,h,u,v,y,0,0,0,(M,C,U)=>[M*(1-.08*C-.12*C*C+(i?0:.08*Math.exp(-8*(C+.24)**2))),C,U*(1-.07*C-.08*M*M)],72);let w=e(0,g+.04*v,h,_);for(let M of mn){let C=e(M*.69*u,g+.56*v,h,_);m.push(C);let U=g+(i?.66:.76)*v,N=M*u*(i?.783:.715),B=(H,z,et)=>[H*(1-(i?.16:.72)*z),z,et*(1-.38*z)];n(C,i?l:a,N,U,h,u*.347,v*(i?.41:.74),y*.24,-M*.29,0,M*.33,B,28),n(C,i?9000516:15118760,N+M*1.1,U,h+y*.095,u*.26,v*(i?.29:.62),y*.18,-M*.29,0,M*.33,B,26),i&&n(C,c,N,U+1,h-4.2,3.3,3,1.2);for(let H=0;H<5;H++){let z=N+M*(H-2)*.88;r(C,c,et=>.36*(1-et),[[z,U-3,h+4],[z+M*.4,U-1,h+4.5],[z+M*1.5,U+.1+H%3,h+4]])}if(i){s(_,b,M*14.3,g-5.5,h+5,6.4,10.2,7,-M*.16,-.14,0,(H,z,et)=>[H*(1+.39*z),z,et],50);for(let H=0;H<5;H++)r(_,c,z=>2.18*(1-z),[[M*(19-H*.83),g-4-H,h+9],[M*(21-H*.8),g-7-H*1.34,h+9],[M*(22.5-H*.92),g-8-H*1.85,h+8]],9,ci)}let k=M*(i?.398:.382)*u,D=g+(i?.048:.035)*v,F=h+y*(i?.89:.86),I=i?2.56:2.38,X=(H,z,et)=>[H,z*(1-(i?.46:.34)*H*H),et],V=i?Gs:3943464;n(w,V,k,D,F,I*(i?1.16:1.12),I*(i?.86:.88),I*.56,(i?.14:.08)*M,0,M*(i?.36:.31),X,26),n(w,i?13997620:6135179,k+.12*M,D-.06,F+.36,I*(i?.98:.96),I*(i?.75:.8),I*.56,(i?.14:.08)*M,0,M*(i?.36:.31),X,28,an),n(w,1446163,k+M*(i?.42:.2),D-.04,F+(i?1.08:.98),i?1.24:1.12,i?1.66:1.58,i?.68:.62,0,0,M*(i?.36:.27),d,18,an),n(w,16777215,k+M*(i?.36:.14)-.5,D+.54,F+(i?1.64:1.5),.44),n(w,16774104,k+M*(i?.28:.12)+.45,D-.5,F+(i?1.56:1.44),.2),r(w,V,H=>(i?.18:.13)+(i?.16:.13)*Dt(Math.PI*H),[[k-M*I*1.12,D-.5,F+.7],[k-M*I*.42,D+1.52,F+1.05],[k+M*I*.35,D+1.75,F+.62],[k+M*I*1.16,D+.65,F-.7]])}let E=h+y*1.24,T=g-v*.31;n(_,i?14982229:a,0,g-.15*v,h+y*.947,u*.221,v*.39,y*.258,0,-.4,0,(M,C,U)=>[M*(1-.24*C),C,U],28),n(_,c,0,T-v*.36,E-y*.21,u*.31,v*.2,y*.24);for(let M of mn){let C=u*.21*M,U=T-v*.16,N=E-y*.156;n(_,c,C,U,N,u*.294,v*.224,y*.24,.17*M,0,0,d,26);for(let B=0;B<8;B++){let k=C+M*(B%4)*u*.049,D=U+(B<4?.75:-.71),F=N+y*(.232-.009*(B%4)**2);n(_,i?5648927:12163209,k,D,F,.29),B%2===1&&r(_,qn,I=>.114-.091*I,[[k,D,F],[k+M*6,D+.7,F+1],[k+M*14,D+1-.28*B,F+1],[k+M*u*1.13,D+2-B,F-3]],5)}}let S=(M,C,U)=>[M*(.93+.5*C),C,U];return n(_,Gs,0,T,E,u*.181,v*.12,y*.114,0,0,0,S,24),n(_,i?10903122:15047320,0,T+.52,E+.51,u*.16,v*.102,y*.108,0,0,0,S,24),r(_,Gs,.24,[[0,T-.8,E+.6],[0,T-2,E+.2],[0,T-4,E-.3]]),o((M,C=0)=>{_.rotation.y=(i?-.24:.26)+.12*Dt(M*.58)+C*(i?.22:-.2),_.rotation.x=(i?.04:-.08)+.034*Dt(1.5*M)-C*.16,_.rotation.z=.027*Dt(.93*M)+(i?-.05:.14),w.scale.y=1-.97*Math.pow(Math.max(0,ce(M*1.32+(i?1:2.7))),305),m.forEach((U,N)=>U.rotation.z=.32*(N?1:-1)*Math.pow(Math.max(0,ce(M*(N?1.5:1.13)+N*3)),45)),f&&(f.rotation.z=.12*Dt(M*2.4)+C*.28*Dt(M*8),f.rotation.x=-.08*Dt(M*1.8)-C*.18),x.rotation.y=(i?.11:.09)*Dt(M*1.1),x.rotation.z=i?0:.08*ce(M*1.3),t.scale.y=1+.005*Dt(1.98*M)})}function Z_(){let{body:i,joint:t,sculpt:e,sweep:n,lathe:s,hoop:r,eyes:o,done:a}=_i("\u82B1\u751F\u7C73"),c=t(0,70,0),l=t(-14,32,19),d=t(-18,44,0),p=15314005,m=4491688,f=16764518,x=[[0,9],[9,10],[17,13],[21,19],[23,27],[22,34],[19,40],[17,45],[18,50],[20,56],[20,65],[17,71],[9,75],[0,76]];s(i,(h,u,v)=>v>7&&u>50?16238199:p,x,.89);for(let h=0;h<15;h++){let u=h*ai/15,v=x.slice(1,ce(u)>.35?9:-1).map(([y,_],b)=>[y*Dt(u+.035*Dt(b*4)),_,y*.89*ce(u+.035*Dt(b*4))]);n(i,16437900,.56,v,5)}for(let[h,u]of x.slice(2,9))r(i,16238714,u,h,.49,.89);for(let h of mn){let u=h<0?6.5:-4.5,v=h<0?7.2:6,y=h<0?-.22:.1;e(i,8405792,h*10,v,u,8.2,6,11,0,y,h*.16),e(i,14595437,h*10,v-2,u,8.4,2.6,11.3,0,y,h*.16),e(i,Uh,h*12,55,14,3.2,1.7,1.1,0,0,h*.56),e(h<0?d:i,p,h*23,h<0?52:39,h<0?4:1,5.7,11.2,6.3,h<0?1.08:.48,h<0?-.28:0,0,Zo)}let g=o(i,8,60,16.5,2.35);n(i,Gs,.66,[[-5,55,17.1],[0,53,17.1],[5,55,17.1]]),s(c,15115060,[[0,70],[21,69],[30,68],[32,69],[29,71],[21,74],[19,76],[18,83],[15,88],[10,91],[0,92]]);for(let[h,u]of[[69,32],[71,29],[72,26.3],[73,23.6],[74,21],[80,18.57],[82,18.2],[84,17.67],[86,16.6],[88,15],[90,12],[91,9],[92,5]])r(c,f,h,u,.55);s(c,11811366,[[19.5,75.5],[19.8,76],[19.1,79],[18.3,79.4]]);for(let h=0;h<5;h++)e(c,qn,13+3*ce(h*ai/5),78+3*Dt(h*ai/5),15.7,2.3);e(c,Nh,13,78,17.6,2.5),n(i,m,1.4,[[17,50,1],[14,47,12],[0,38,19],[-15,28,20]]),e(l,m,-17,29,17,11,10,6,-.24);for(let h=0;h<5;h++)e(l,Nh,-17+4*ce(h*ai/5),29+4*Dt(h*ai/5),22.4,2.4,2.4,1.8);return e(l,14313249,-17,29,23.6,2.4),a((h,u=0)=>{g(h,1.4),i.rotation.set(.05,-.18+.04*Dt(h*1.4),.08+.03*Dt(h*2.2)),c.rotation.z=-.14+.055*Dt(2*h)-u*.17,c.rotation.x=-.09*u+.032*ce(1.4*h),d.rotation.z=.22+.18*ce(3*h)+u*(.42+.24*ce(10*h)),l.rotation.z=.14+.24*Dt(h*2.7)+u*.32})}function $_(){let{body:i,joint:t,sculpt:e,sweep:n,lathe:s,hoop:r,eyes:o,done:a}=_i("\u51EF\u6587"),c=t(0,70,0),l=[],d=16446425,p=9684157;n(i,p,5.2,[[24,65,0],[44,62,0],[48,50,0],[44,29,0],[24,22,0]],14),n(i,15007735,1.13,[[27,67,4],[46,62,4],[49,48,4],[44,29,4],[28,25,4]]),s(i,p,[[0,0],[25,0],[29,2],[29,7],[26,11],[0,11]],1,40,an),s(i,(f,x)=>sl(12275466).lerp(sl(16760625),.5+.49*ce((x-41)*.068)),[[0,7],[24,7],[27,13],[27,65],[27.5,73],[0,74]],1,40,an),r(i,15138809,5,29,.84),r(i,d,72,28,2);for(let f=0;f<16;f++){let x=f*ai/16;e(i,16764260,25.7*Dt(x),20,25.7*ce(x),2.2,11,2.2,0,0,0,null,12,an)}for(let f of mn)n(i,16772032,x=>1.2*Dt(x*3)+.05,[[f*22,14,16],[f*22,42,16.5],[f*22,69,17]]),e(i,Uh,f*15,39,22.8,3.7,2,1.6);let m=o(i,10.7,45,25.5,2.93);n(i,Gs,.78,[[-5,40,26.8],[0,37.5,27.2],[5,40,26.8]]),e(c,d,0,74,0,32,11,30,0,0,0,(f,x,g)=>{let h=1+.083*Dt(11*f+g)*ce(9*g)*Dt(5*x+4*g);return[h*f,h*x,h*g]},42);for(let[f,x,g,h]of[[-16,79,7,13],[1,85,2,14],[17,81,-6,12],[14,78,13,12],[-3,78,18,11],[-15,70,21,8],[22,72,15,10]])e(c,d,f,x,g,h);e(c,d,-16,62,22,5,11,5,0,0,0,Zo),e(c,d,-9,64,26,3,5,3);for(let f=0;f<3;f++){let x=t(0,44,0);l.push(x);for(let g=0;g<6;g++){let h=(g+.65)*ai/6+f*.08;e(x,16771480,27.2*Dt(h),44+5*Dt(81*g+62*f),27.2*ce(h),.78+.48*ce(3*g+f))}}return a((f,x=0)=>{m(f,3.3),i.rotation.set(.04,.22,.16+.035*Dt(f*2.1)+x*.14*Dt(f*7)),c.scale.y=1+.055*Dt(3*f)+.24*x,c.rotation.z=-.08+.04*ce(f*2.44)-.11*x,l.forEach((g,h)=>{let u=(f*.47+h/3)%1;g.position.y=15+u*53,g.scale.y=Dt(u*Math.PI)})})}function hf(){return[Fh(!0),$_(),lf(),cf(),Z_(),Fh(!1)]}var{sin:de,cos:wn,PI:li,pow:Hs}=Math,jn=li*2,Fr=[-1,1],Br=(...i)=>new O(...i),vi=i=>new Ft(i),ms=new Ke({vertexColors:!0,roughness:.83}),Ii=ms.clone();Ii.userData.coat=!0;var sn=new Ke({vertexColors:!0,roughness:.27,metalness:.14,side:Me}),uf=sn.clone();uf.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 r=reflect(-normalize(vViewPosition),normal);
    float band = smoothstep(.01,.46,r.y)*(1.-smoothstep(.46,1.,r.y));
    float glint=pow(max(0.,dot(r,normalize(vec3(-.76,.56,.37)))),48.);
    float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=vec3(.029,.105,.157)*(band+fres)+vec3(.94,.87,.66)*glint*.7;
    #include <opaque_fragment>
  `)};function df(){let i=new Je,t=new Map;function e(d,p,m,f){let x=new Je;return d.add(x),x.position.set(p,m,f),x}let n=e(i,0,0,0);function s(d,p,m,f=ms){t.has(d)||t.set(d,new Map);let x=t.get(d);x.has(f)||x.set(f,[]),p.deleteAttribute("uv");let g=p.attributes.position,h=[];p.computeBoundingBox();let u=p.boundingBox.min.y,v=p.boundingBox.max.y-u||1;for(let y=0;y<g.count;y++){let _=g.getX(y),b=g.getY(y),w=g.getZ(y),E=vi(typeof m=="function"?m(_,b,w,y):m);E.multiplyScalar(.68+.32*(b-u)/v),h.push(E.r,E.g,E.b)}p.setAttribute("color",new Kt(h,3)),x.get(f).push(p)}function r(d,p,m,f,x=ms,g=0,h=0){let u=Math.max(...f),v=u>10?24:u>3?14:10;s(d,new nn(1,v,v/2+1).scale(...f).rotateZ(g).rotateY(h).translate(...m),p,x)}function o(d,p,m,f,x=ms){let g=new on(f.map(_=>Br(..._))),h=f.length*3,u=typeof m=="number"&&m<1?6:10,v=new On(g,h,1,u,!1),y=v.attributes.position;for(let _=0;_<=h;_++){let b=g.getPointAt(_/h),w=typeof m=="function"?m(_/h):m;for(let E=0;E<=u;E++){let T=_*(u+1)+E,S=Br().fromBufferAttribute(y,T).sub(b).multiplyScalar(w).add(b);y.setXYZ(T,S.x,S.y,S.z)}}v.computeVertexNormals(),s(d,v,p,x)}function a(d,p,m,f,x,g){let h=[],u=[];for(let y=0;y<=f;y++)for(let _=0;_<=m;_++){h.push(...x(_/m,y/f));let b=y*(m+1)+_;_<m&&y<f&&u.push(b,b+1,b+m+1,b+m+1,b+1,b+m+2)}let v=new Te;v.setAttribute("position",new Kt(h,3)),v.setIndex(u),v.computeVertexNormals(),s(d,v,p,g)}function c(d,p,m,f=ms,x=28){let g=[1,3].map(h=>new on(m.map(u=>Br(u[h]||0,u[0],u[h+1]||0)),!1,"catmullrom",.32));a(d,p,x,2*(m.length-1),(h,u)=>{let v=g[0].getPoint(u),y=g[1].getPoint(u);return[y.z+de(jn*h)*v.x,v.y,y.x+wn(jn*h)*v.z]},f)}function l(d,p){for(let[x,g]of t)for(let[h,u]of g){let v=new he(oi(u),h);x.add(v)}let m=new Gn().setFromObject(i,!0),f=m.max.y-m.min.y;return n.scale.setScalar(1/f),n.position.y=-m.min.y/f,i.name=d,{root:i,name:d,tick:p}}return{hinge:e,stage:n,form:c,curve:o,oval:r,patch:a,finish:l}}function J_(){let{stage:i,hinge:t,form:e,curve:n,oval:s,patch:r,finish:o}=df(),a=4531995,c=15779215,l=12482881,d=12751176,p=new Ke({vertexColors:!0,roughness:.46}),m=t(i,0,0,0),f=t(i,0,87,50),x=t(f,0,-13,1),g=[],h=[],u=t(i,0,81,-64),v=D=>Math.max(0,Math.min(1,D)),y=(D,F,I)=>vi(D).lerp(vi(F),v(I)),_=(D,F)=>Math.exp(-D*D/(F*F)),b=[[-68,.1,72,.2],[-66,9,69,10],[-61,16,67,17],[-53,20,66,21],[-44,21,66,22],[-34,20,64,22],[-23,21,62,23],[-10,22,62,23.5],[3,21,63,24],[14,19,65,26],[22,18,67,26],[29,16,69,22],[36,13,73,18],[44,11,80,13],[50,9,82,10],[55,.1,83,.1]],w=D=>new on(b.map(F=>Br(F[0],F[D],F[D+1])),!1,"catmullrom",.4),E=w(1),T=w(2),S=(D,F,I)=>{let X=y(9982766,14193486,.9-.76*_(I-33,17)-.26*_(I+45,15));return X.lerp(vi(7684390),.58*_(D,5)*v((F-73)/10)),X.lerp(vi(15975562),v((51-F)/13)*.8)};r(m,S,44,48,(D,F)=>{let I=E.getPoint(F),X=T.getPoint(F),V=wn(jn*D),H=de(jn*D),z=X.y-X.z*V,et=.62*de(.96*(I.x-.29*z))*_(I.x-36,9)*_(z-72,14);return[H*(I.y+et+.8*V),z,I.x]},Ii),e(m,(D,F,I)=>y(9916971,14721121,.5+.36*de(F*.78-I*.49)),[[42,.1,.1,31],[44,2.4,5,31],[48,3.3,8.1,32],[52,5,9,34],[56,4.6,10,37],[60,5.4,10,39],[66,6,10,42],[73,6,8,45],[80,2,2,45]],Ii);for(let D of Fr)for(let F of[!0,!1]){let I=F?-48+D*4:18-D*3,X=F?68:70,V=t(i,D*(F?12:10),X,I),H=F?D<0?-.17:.19:D>0?-.23:.16;V.rotation.x=H;let z=t(V,0,-X,0);e(z,(mt,lt,q)=>y(15251321,S(mt+D*11,lt,q+I),v((lt-12)/34)*.78+.22),F?[[5.4,2.9,3,0],[8,3.7,4,-1],[12,3.2,3.5,-2],[21,3,3.5,-3],[26,4.1,5,-4],[30,4.5,5.1,-4],[37,5.2,7,0],[44,6.4,10,3],[50,7.6,13,2],[59,9.1,15,0],[67,8.2,15,-1],[76,6.4,11,-1],[83,.1,.1,-1]]:[[5.8,3.2,3,0],[9,3.8,4,-1],[14,3.1,3.6,-.5],[21,3.3,3.8,0],[25,4.2,4.4,.5],[29,4.1,4.1,.2],[35,4.6,5.4,-.7],[42,6,8,-2],[47,6.9,10,-3],[56,9.3,13,-1],[64,9.6,13,0],[72,8.4,11,-1],[83,5.7,7,-2],[89,.1,.1,-3]],Ii,22);for(let mt of Fr){let lt=t(z,mt*1.99,0,0);lt.rotation.y=mt*.055,e(lt,(q,$,nt)=>y(3681833,8873293,$/7),[[0,.1,.1,1],[.12,2.05,5.45,1.42],[1.1,2.14,5.62,1.4],[3.9,1.99,4.4,.63],[5.4,1.62,3.21,0],[6,.1,.1,0]],ms,16)}}n(u,(D,F,I)=>y(a,l,(F+58)/50),D=>2.2-1.35*D,[[0,0,0],[0,-7,-5],[-1,-23,-7],[-1,-40,-6],[0,-54,-5]],Ii),e(u,5714720,[[-67,.1,.1,-2,3],[-63,1.6,1.8,-4,1],[-58,2.5,2.3,-5],[-53,2.3,2.2,-5],[-48,.3,.3,-5]],Ii,14);let M=(D,F,I)=>{let X=y(8733734,13994828,.5+.4*_(D,5)-.46*_(F+2,5));return X.lerp(vi(c),v((-F-16)/9)),X.lerp(vi(15381872),.56*_(Math.abs(D)-10,3.5)*_(F+4,4.7))},C=[[-28,.2,.2,16],[-26,7,6.3,15.5],[-22,8,7.5,14],[-17,7.6,9,10],[-12,9.2,11.6,6],[-8,11.9,12.8,3],[-3,11.9,12.4,1.6],[2,11.4,11,1],[6,10.9,9,0],[9,9,7,-1],[11,5,5,-1],[12,.1,.1,0]],U=new on(C.map(([D,F,I])=>Br(F,D,I)),!1,"catmullrom",.32),N=new on(C.map(([D,,,F])=>Br(0,D,F)),!1,"catmullrom",.32);r(f,M,68,40,(D,F)=>{let I=U.getPoint(F),X=de(jn*D),V=wn(jn*D),H=(1.95*_(I.y+.75,2.8)+.48*_(I.y+4,2))*_(V-.54,.28);return[(I.x+H)*X,I.y,(I.z+H)*V+N.getPoint(F).z]},Ii),e(x,15121027,[[-19,.1,.1,14],[-18,5.1,4.8,14],[-15.1,7,6.5,14],[-12,7,8,11],[-8,7.1,9,9],[0,7.7,9,4],[4,.1,.1,0]],Ii),e(f,(D,F,I)=>y(3483429,8872538,(F+29)*.095),[[-29,.1,.1,18],[-28.4,5.9,4.3,18],[-27,8.5,5.1,18.6],[-24.5,8.9,5.3,18.8],[-22,7.1,4.2,19],[-20.7,4.5,3,19],[-20,.1,.1,19]],p),n(f,4861989,.34,[[-6.6,-27.1,15],[-5.2,-28.5,20],[0,-28.7,22],[5.2,-28.5,20],[6.6,-27.1,15]]);for(let D of Fr){let F=t(f,D*5.8,-24.4,22.62);F.rotation.y=D*.55,s(F,2366234,[0,0,0],[2,1.1,.51],ms,D*.36),n(F,9596511,.27,[[-D*1.8,-.31,.1],[0,1,.12],[D*1.5,1.27,0],[D*2,.37,-.1]],p);let I=t(f,D*9.89,-2.7,8.4);I.rotation.y=D*.98,I.rotation.z=D*.17;let X=t(I,0,0,1.28);h.push(X),s(X,4728855,[0,0,0],[2.07,1.38,.78],sn),s(X,1708817,[0,.15,.31],[1.73,.86,.55],sn),s(X,16772562,[-.53,.46,.8],[.24,.21,.1],sn),n(X,3941403,H=>.11+.28*de(li*H),[[-D*2.55,-.4,-.15],[-D,1.02,.55],[D*.7,1.23,.55],[D*2.28,.23,-.22]]),n(X,6567715,.19,[[-D*2.5,-.37,-.13],[0,-1.24,.1],[D*2.16,.15,-.13]]),n(I,11957819,H=>.07+.42*de(li*H),[[-D*3,1.2,.1],[0,2.3,.92],[D*3.1,1.82,-.12]],Ii);let V=t(f,D*9,1.5,-3.5);g.push(V),r(V,(H,z,et)=>y(6501155,14852193,v((Math.abs(z)-1.7)*.8)+v(-et)),24,20,(H,z)=>{let et=de(li*Hs(z,1.14))**.69,mt=jn*H*D;return[D*(.05+16*z),et*4.2*wn(mt)-z*4.8,et*(1.8*de(mt)+2*wn(mt)**2)-z*3]},Ii),n(f,(H,z,et)=>y(15059865,4798508,v((Math.abs(H)-16)/10+.045*de(H*4))),H=>3.65*Hs(1-H,.69)+.035,[[D*8,7,-1],[D*14,7.5,-2],[D*20,9,-2.7],[D*24.7,13,-2.6],[D*26,19,-1.8],[D*24.9,22.7,.4]])}let B=[];for(let D=0;D<=40;D++){let F=jn*D/40;B.push([15.05*de(F),72-18.9*wn(F),36+6.7*wn(F)])}n(i,9514525,.97,B);let k=t(i,0,53,43);return n(k,d,.47,[[-2,-3,.5],[-2,-.2,.3],[0,.55,0],[2,0,.3],[2,-3,.5]],sn),e(k,d,[[-9,.1,.1],[-8.7,4.2,4.2],[-8,4.4,4.4],[-6.7,3.4,3.4],[-3.5,2.7,2.7],[-2.2,.1,.1]],sn),s(k,6766882,[0,-9,0],[1,1.3,1],sn),o("\u82CF\u5F1F",(D,F=0)=>{let I=de(D*1.71),X=de(4.6*D)*(.59+.4*wn(.69*D));m.scale.x=1+.009*I,m.scale.y=1+.0026*I,f.rotation.set(-.1+.027*I+.21*F,.32+.085*de(.89*D)-.14*F,-.06+.034*de(.77*D)),x.position.y=-13-.53*(1+X),x.position.x=.69*wn(4.6*D),g.forEach((V,H)=>{V.rotation.z=Fr[H]*(-.04+.04*de(D*1.5+H)+.37*Hs(Math.max(0,wn(D*2.4+2*H)),14))});for(let V of h)V.scale.y=1-.945*Hs(Math.max(0,wn(D*1.34+1)),132);u.rotation.set(.14,0,.18+.095*de(D*1.3)+.42*de(D*4.1)*Hs(.5+.5*de(D*.88),6)),k.rotation.z=.048*I+.13*F})}function K_(){let{stage:i,hinge:t,form:e,curve:n,oval:s,patch:r,finish:o}=df(),a=1252914,c=2507359,l=14195256,d=16767618,p=16774358,m=t(i,0,11,0),f=t(m,0,42,0),x=t(m,-29,17,-7),g=new dn({vertexColors:!0,side:Me}),h=[],u=b=>34*Math.sqrt(Math.max(0,1-((b-44)/44)**2))*(1-(b-44)*.0054);function v(b,w,E=0){let T=u(w)+E;return[T*de(b),w,T*.91*wn(b)]}r(m,(b,w,E)=>{let T=Math.atan2(b,E),S=16+4*wn(T*4);if(Math.abs(w-S)<1.2&&E<0)return l;let M=vi(a).lerp(vi(c),w/130+.1*de(3*T));return w<S&&M.multiplyScalar(.45),M},56,34,(b,w)=>v(jn*b,88*(.5-.5*wn(w*li))),sn);for(let b of Fr){let w=t(i,b*14.5,0,b>0?6.5:-5.5);w.rotation.y=b>0?.34:-.38,w.rotation.x=b>0?-.05:.04,e(w,(T,S)=>S<3?1448488:S<5?16764520:S<7?p:a,[[0,0,0,5],[.3,11,16,6],[2,12,17,6],[4,12.3,17.6,6],[6,12,17,6],[8,11,16,5],[11,10,14,4],[15,9,10],[21,8,9],[23,0,0]],sn,20);for(let T of[9,11.6])n(w,p,.72,[[-6,T,16.5-(T-9)],[0,T,19.9-(T-9)*1.42],[6,T,16.5-(T-9)]]);let E=(T,S,M,C,U,N,B=sn)=>s(m,N,[T*b,S,M],[U,C,C],B);E(32,43,0,12.8,5,a),E(34.6,43,0,11.8,4.6,l),E(36.4,43,0,9.2,3.4,a),E(37.5,43,0,6.7,2.9,5881021),E(38.2,43,0,5.8,2.75,c),E(39,43,0,2.8,2,d);for(let T=0;T<3;T++)E(37.1,43+wn(T*jn/3)*10.6,de(T*jn/3)*10.6,.87,.75,a);for(let T=0;T<3;T++)n(m,T===1?l:c,S=>.23+.94*de(li*S),[[.73,26],[.93,26.6],[1.17,28]].map(([S,M])=>v(b*S,M-T*3,.52)),sn);for(let T=0;T<2;T++){let S=[];for(let M=0;M<=14;M++){let C=M/14,U=1-.8*C,N=C*li*2.25;S.push(v(b*(.73+T*1.2+.24*wn(N)*U),66+5*de(N)*U,.66))}n(m,l,M=>.26+.57*(1-M),S,sn),n(m,l,M=>.11+.93*de(li*M),[[.78,64],[.93,62],[1.21,65],[1.53,71]].map(([M,C])=>v(b*(M+T*1.2),C,.67)),sn)}for(let T of[0,1])n(m,T?11368497:l,S=>.22+.73*de(li*S),[[.33,77],[.43,82],[.64,86],[1.43,87.3],[2.65,85],[2.96,69]].map(([S,M])=>v(b*(S+T*.18),M,.6)),sn)}let y=[[.24,83],[-.18,73],[.1,73],[-.17,62]];for(let b=0;b<2;b++)n(m,b?d:l,w=>.12+de(li*w)*[2.35,1.51][b],y.map(([w,E])=>v(w,E,.7+b*.83)),sn);let _=(b,w,E=0)=>{let T=Hs(Math.abs(b),3.7),S=42+w*(13.2-4.4*T)+2.6*T+2.62*Math.exp(-b*b*28)*(1-w)/2,[M,,C]=v(b*1.24,S,2.55+E);return[M,S-42,C+2.37*(1-b*b)]};r(f,(b,w,E)=>vi(466999).lerp(vi(2380676),Ie.smoothstep(w,-8,13)),42,12,(b,w)=>_(2*b-1,2*w-1),uf);for(let b of Fr){n(f,l,1.1,Array.from({length:13},(T,S)=>_(S/6-1,b)),sn),n(f,l,1.1,[-1,0,1].map(T=>_(b,T)),sn);let w=t(f,0,0,0);h.push(w);let E=(T,S)=>_(b*(.137+.43*T),-.185+.31*T+S*(.041+.115*de(li*T)),1);r(w,9437170,10,2,(T,S)=>E(T,2*S-1),g),n(w,p,.36,[E(.11,0),E(.59,0),E(.94,0)],g),n(f,10014443,.4,[[.49,.74],[.62,.78],[.82,.78]].map(([T,S])=>_(T*b,S,.33)),sn)}n(m,p,b=>.29+.66*de(li*b),[[-.19,22],[-.03,21.2],[.11,21.9],[.24,24]].map(([b,w])=>v(b,w,.63)),sn);for(let b=0;b<3;b++)n(m,[9578010,14563616,12003095][b],2.68,Array.from({length:27},(w,E)=>v(jn*E/26,13.2+b*2.24+1.94*de(jn*E/26),2)),ms);s(x,13187361,[0,0,0],[5.4,6,6]);for(let b of[0,1]){let w=(E,T)=>[-E*(24+b*4)+3*E*E*(1-Math.abs(T)),E*(9-b*13)+T*(3.3+1.9*E)+de(E*5)*3,-E*(14+b*5)+de(E*5)*3+T*1.4];r(x,b?11678240:14305065,18,4,(E,T)=>w(E,T*2-1),sn),n(x,d,.47,[0,.2,.4,.6,.8,1].map(E=>w(E,.72)),sn)}return o("Danking",(b,w=0)=>{m.position.y=11+.47*de(2.2*b)+w*2.5,m.rotation.set(.05,-.16+.109*de(b*.91)+.31*w,.07+.018*de(b*1.9)-.087*w),f.rotation.set(-.08-.135*w+.023*de(b*1.6),.18,0),x.rotation.x=.22*de(b*2.74)+.14*de(b*4),x.rotation.y=.32+.16*de(b*2.17),x.rotation.z=.15+.06*de(b*3.1),g.color.setScalar(.94+.08*de(b*3.3)+w*.55);for(let E of h)E.position.x=1.44*de(b*1.3),E.scale.y=1-.85*Hs(.5+.5*wn(b*2.15+.38),95)+.31*w})}function ff(){return[J_(),K_()]}var $o=class i extends he{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new hn;let n=this,s=e.color!==void 0?new Ft(e.color):new Ft(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new Rn,p=new O,m=new O,f=new O,x=new be,g=new O(0,0,-1),h=new we,u=new O,v=new O,y=new we,_=new be,b=this.camera,w=new ii(r,o,{samples:l,type:ps}),E=new Sn({name:c.name!==void 0?c.name:"unspecified",uniforms:Kc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=_,this.material=E,this.onBeforeRender=function(T,S,M){if(m.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),x.extractRotation(n.matrixWorld),p.set(0,0,1),p.applyMatrix4(x),u.subVectors(m,f),u.dot(p)>0===!0&&this.forceUpdate===!1)return;u.reflect(p).negate(),u.add(m),x.extractRotation(M.matrixWorld),g.set(0,0,-1),g.applyMatrix4(x),g.add(f),v.subVectors(m,g),v.reflect(p).negate(),v.add(m),b.position.copy(u),b.up.set(0,1,0),b.up.applyMatrix4(x),b.up.reflect(p),b.lookAt(v),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(b.projectionMatrix),_.multiply(b.matrixWorldInverse),_.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(p,m),d.applyMatrix4(b.matrixWorldInverse),h.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let U=b.projectionMatrix;y.x=(Math.sign(h.x)+U.elements[8])/U.elements[0],y.y=(Math.sign(h.y)+U.elements[9])/U.elements[5],y.z=-1,y.w=(1+U.elements[10])/U.elements[14],h.multiplyScalar(2/h.dot(y)),U.elements[2]=h.x,U.elements[6]=h.y,U.elements[10]=h.z+1-a,U.elements[14]=h.w,n.visible=!1;let N=T.getRenderTarget(),B=T.xr.enabled,k=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(w),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(S,b),T.xr.enabled=B,T.shadowMap.autoUpdate=k,T.setRenderTarget(N);let D=M.viewport;D!==void 0&&T.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};$o.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ws=(...i)=>new O(...i),Zi=2*Math.PI,Bh=Ie.clamp;function j_(){let t=new Uint8Array(262144),e=2219,n=()=>(e=e*16807%2147483647)/2147483647,s=new Float32Array(256*256);for(let a=8;a<=128;a*=2){let c=Float32Array.from({length:a*a},n),l=Math.pow(8/a,1.13),d=(p,m)=>c[p%a+m%a*a];for(let p=0;p<256;p++)for(let m=0;m<256;m++){let f=m*a/256,x=p*a/256,g=f|0,h=x|0,u=Ie.smoothstep(f-g,0,1),v=Ie.smoothstep(x-h,0,1);s[m+256*p]+=l*((1-v)*((1-u)*d(g,h)+u*d(g+1,h))+v*((1-u)*d(g,h+1)+u*d(g+1,h+1)))}}let r=(a,c)=>s[(a&255)+(c&255)*256];for(let a=0;a<256;a++)for(let c=0;c<256;c++){let l=(c+256*a)*4;t[l]=Bh(128+(r(c+1,a)-r(c-1,a))*1220,0,255),t[l+1]=Bh(128+(r(c,a+1)-r(c,a-1))*1220,0,255),t[l+2]=Bh(s[c+256*a]*140,0,255),t[l+3]=255}let o=new ri(t,256,256);return o.wrapS=o.wrapT=xn,o.generateMipmaps=!0,o.minFilter=Wn,o.magFilter=Mn,o.needsUpdate=!0,o}function Q_(i,t,e){let n={ripple:{value:j_()},time:{value:0},night:{value:0},warm:{value:0},center:{value:new bt(t,e)},wake:{value:new we}},s=innerWidth<760?320:512,r=new $o(i,{textureWidth:s,textureHeight:s,multisample:0,clipBias:.001});r.getRenderTarget().texture.type=Kn,r.position.y=.34,r.rotation.x=-Math.PI/2,Object.assign(n,r.material.uniforms,{mirrorMix:{value:0}}),r.material.dispose(),r.material=new Sn({uniforms:n,side:Me,vertexShader:`
   uniform mat4 textureMatrix;
   varying vec4 reflectionPos;
   varying vec3 p;
   varying vec2 uvPool;
   void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    reflectionPos=textureMatrix*vec4(position,1.);
    uvPool=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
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
   }`});let o=r.onBeforeRender,a=Ws(t,.34,e),c=-1/0;return r.onBeforeRender=function(l,d,p){let m=a.distanceTo(p.position);if(n.mirrorMix.value=1-Ie.smoothstep(m,11,15),m>=15)return;let f=performance.now();f-c<75&&n.time.value!==0||(c=f,o.call(r,l,d,p))},r}function t1(){let i=[];function t(g,h){if(g.index&&(g=g.toNonIndexed()),g.deleteAttribute("uv"),g.attributes.skinCoord||g.setAttribute("skinCoord",new Xe(new Float32Array(2*g.attributes.position.count).fill(-1),2)),h){let u=new Ft(h),v=new Float32Array(g.attributes.position.count*3);for(let y=0;y<v.length;y+=3)u.toArray(v,y);g.setAttribute("color",new Xe(v,3))}i.push(g)}function e(g,h,u,v=!1){let y=[],_=[],b=[],w=[];for(let T=0;T<=g;T++)for(let S=0;S<=h;S++){let[M,C,U,N]=u(T/g,S/h);if(v&&y.push(T/g,S/h),_.push(M,C,U),b.push(N.r,N.g,N.b),T<g&&S<h){let B=T*(h+1)+S,k=B+h+1;w.push(B,B+1,k,B+1,k+1,k)}}let E=new Te;v&&E.setAttribute("skinCoord",new Kt(y,2)),E.setAttribute("position",new Kt(_,3)),E.setAttribute("color",new Kt(b,3)),E.setIndex(w),E.computeVertexNormals(),t(E)}let n=new Ft(16775652),s=new Ft(15086604),r=new Ft(16757559);e(80,40,(g,h)=>{let u=h*Zi,v=Math.cos(u),y=Math.sin(u),_=.102*Math.pow(Math.max(0,Math.sin(Math.PI*g)),.56)*(1.53-1.13*g)+.019*g**10+.016*(1-g)**23,b=g*.552-.274,w=y*_,E=v*_*.89,T=g+.029*Math.sin(u*5+g*25)+.022*Math.cos(u*3-g*11),S=Math.min(Math.abs(T-.148)-.087+.031*(1-v),Math.abs(T-.412+y*.078)-.095,Math.abs(T-.698+v*.073)-.077),M=n.clone().lerp(s,1-Ie.smoothstep(S,-.004,.009)),C=Math.abs(g-.239+.052*v*v);return M.multiplyScalar((.89+.11*v)*(1-.36*Math.exp(-C*C*4600)*y*y)),[b,E,w,M]},!0);let o=new Ei(.016,.004,6,20).rotateY(Math.PI*.5).scale(1,.65,1).translate(-.274,0,0);t(o,15312003),t(new nn(.014,12,8).scale(.35,.62,1).translate(-.273,0,0),7421493);for(let g of[-1,1]){let h=(v,y,_,b,w)=>t(new nn(b,12,8).translate(v,y,_*g),w);h(-.191,.032,.075,.014,10779206),h(-.194,.034,.079,.011,2760992),h(-.198,.039,.085,.0037,16776685);let u=[[-.26,.016,.021],[-.284,.015,.047],[-.266,.026,.085]].map(([v,y,_])=>Ws(v,y,_*g));t(new On(new on(u),9,.0024,5),14459993),e(12,24,(v,y)=>{let _=.114+.092*y-.022*y**7,b=.245+v*_,w=.009*v+g*(.023*y+v*(.088*y-.018*y**6)),E=(w-.01)*(.18+.29*v)+.006*v*Math.sin(4*y),T=n.clone().lerp(s,(1-v)**2*.84).lerp(r,.14);return[b,w,E,T.multiplyScalar(.83+.17*Math.cos(y*Zi*8))]});for(let v of[-.089,.085])e(12,16,(y,_)=>{let b=v<0?1:.63,w=y*(.81+.2*Math.sin(_*Math.PI)),E=v+b*(w*(.093+.018*_)+.032*_),T=g*((v<0?.066:.041)+b*.119*w*(1-.76*_*_)),S=n.clone().lerp(r,.4).lerp(s,.49*(1-y));return[E,.002+.019*y+.005*Math.cos(_*5),T,S.multiplyScalar(.92+.13*Math.cos(_*Zi*6))]})}e(36,6,(g,h)=>[-.052+g*.244+h*.03,.07-.049*g+h*.044*Math.sin(Math.PI*Math.pow(g,.58)),.009*h*Math.sin(4*g),n.clone().lerp(s,.66*(1-h))]);let a=oi(i),c=new he(a,new Uo({vertexColors:!0,side:Me,shininess:36,specular:6450786})),l=a.attributes.position,d=a.attributes.normal,p=l.array.slice(),m=d.array.slice();l.setUsage(Jc),d.setUsage(Jc),a.boundingSphere=new Hn(Ws(),.57);let f=Array.from({length:136},()=>({x:0,z:0,s:0,c:1}));function x(g){let h=g*5.27+.73*Math.sin(g*1.96),u=.69+.29*Math.cos(g*1.96);for(let y=0;y<f.length;y++){let _=f[y],b=f[y-1],w=(y-52)*.006,E=u*(.105*Math.sin(h-6*w)+Math.pow(Math.max(w,0)*2.12,1.33)*1.04*Math.sin(h-8.8*w));_.s=Math.sin(E),_.c=Math.cos(E),_.x=b?b.x+.006*_.c:w,_.z=b?b.z+.006*_.s:0}let v=f[52];for(let y=0;y<p.length;y+=3){let _=p[y],b=p[y+1],w=p[y+2],E=Math.floor(_/.006)+52,T=f[E],S=_-(E-52)*.006;l.array[y]=T.x-v.x+S*T.c-w*T.s,l.array[y+2]=T.z-v.z+S*T.s+w*T.c,l.array[y+1]=b+Math.max(0,Math.abs(w)-.096)*.16*Math.sin(h*.65+w*3),d.array[y]=m[y]*T.c-m[y+2]*T.s,d.array[y+2]=m[y]*T.s+m[y+2]*T.c}l.needsUpdate=!0,d.needsUpdate=!0}return{fish:c,swim:x}}function pf({scene:i,put:t,leaf:e,moss:n,R:s,px:r,pz:o,rx:a,rz:c}){let l=(I,X,V)=>{let H=(1+.045*Math.sin(3*I+.67)+.027*Math.cos(5*I+.4))*X;return Ws(r+a*H*Math.cos(I),V,o+c*H*Math.sin(I))},d=new cs(1,96);for(let I=0;I<d.attributes.position.count;I++){let X=l((I-1)*Zi/96,I?1:0,.34);d.attributes.position.setXYZ(I,X.x,-X.z,0)}let p=Q_(d,r,o),m=p.material.uniforms,{fish:f,swim:x}=t1();f.material.onBeforeCompile=I=>{Object.assign(I.uniforms,{current:m.ripple,pondTime:m.time}),I.vertexShader=`attribute vec2 skinCoord;varying vec2 scaleUv;varying vec3 koiPos;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
scaleUv=skinCoord;koiPos=(modelMatrix*vec4(position,1.)).xyz;`),I.fragmentShader=`varying vec2 scaleUv;varying vec3 koiPos;uniform float pondTime;uniform sampler2D current;
`+I.fragmentShader.replace("#include <opaque_fragment>",`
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
  `)},i.add(p,f);let g=[],h=new nn(1,10,7),u=new nn(1,18,12),v=u.attributes.position;for(let I=0;I<v.count;I++){let X=v.getX(I),V=v.getY(I),H=v.getZ(I),z=1+.064*Math.sin(6*X-4*H+1.2*V)+.045*Math.sin(5*H+V*4);v.setXYZ(I,X*z+.21*V,.86*V-.145*V**3+.084*Math.sin(X*4-H*3),H*z+.16*X*V)}u.computeVertexNormals();let y=new Ke({roughness:.94}),_={value:0};y.onBeforeCompile=I=>{I.uniforms.uWinter=_,I.vertexShader=`varying vec3 riverPos,riverN;
`+I.vertexShader.replace("#include <project_vertex>",`
    riverPos=(instanceMatrix*vec4(transformed,1.)).xyz;
    riverN=normalize(mat3(instanceMatrix)*objectNormal);
    #include <project_vertex>`),I.fragmentShader=`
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
  `+I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
 roughnessFactor-=.58*wet;`)};let b=new je({color:16777215}),w=[8486253,10393473,11382937,9011313,7567215,11312517],E=[7639882,5598528,9086306,10004557];for(let I=0;I<51;I++){let X=(I+s(-.17,.17))*Zi/51,V=s(.083,.129),H=s(.069,.145),z=l(X,.996+.022*Math.sin(X*11),.303+.012*Math.sin(X*9)),et=1+.17*Math.cos(X*7)+.12*Math.sin(X*9),mt=V*et,lt=V*s(1.11,1.58),q=.87+.26*Math.sin(X*3+.3)+.19*Math.sin(X*8-.4);z.y+=.019*Math.sin(5*X)-.006,t(u,y,z,mt,H*et*q,lt,-X,s(-.34,.34),s(-.21,.21),w[I%6]),g.push({x:z.x,z:z.z,w:mt,d:lt,angle:X});for(let $=0;$<4;$++){let nt=s(.017,.054),ft=l(X+s(-.047,.047),s(.865,.981),.318+.012*Math.cos(X*8));t(h,b,ft,nt,nt*.72,nt*1.39,-X,0,0,[5272936,8033408,11581080][$%3])}if(I%6===1)for(let $=0;$<8;$++){let nt=s(.021,.067);t(h,b,l(X+s(-.095,.095),1.046,.341),nt*1.37,nt*.57,nt,-X,0,.23,E[$%4])}if([0,22,26,29,34,39,45,49].includes(I)){let $=l(X,1.03,.308);for(let nt=0;nt<13;nt++)t(e,n,$,.054,.19,s(.147,.382),X+nt*2.4,-s(.69,1.43),s(-.46,.46),E[nt%4])}}let T=new Lo(.001,1,96,7,.095,Zi-.19).rotateX(-Math.PI/2),S=T.attributes.position,M=[];for(let I=0;I<S.count;I++){let X=S.getX(I),V=S.getZ(I),H=Math.atan2(V,X),z=Math.hypot(X,V),et=1+.04*Math.sin(5*H)+.026*Math.sin(11*H+z);S.setXYZ(I,X*et+.046*z,.012+.065*z**3*(1+Math.sin(4*H+.4))+.017*z*Math.sin(11*H),V*et);let mt=.67+.36*z+.07*Math.sin(H*6)+.05*Math.cos(z*12);M.push(mt,mt,.76*mt)}T.setAttribute("color",new Kt(M,3)),T.computeVertexNormals();let C=new je({vertexColors:!0,side:Me});C.onBeforeCompile=I=>{I.vertexShader=`varying vec2 lotus;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lotus=position.xz;`),I.fragmentShader=`varying vec2 lotus;
`+I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float a=atan(lotus.y,lotus.x),r=length(lotus);
   float lines=pow(.5+.5*cos(a*15.+.47*sin(a*6.+r*3.)),22.);
   diffuseColor.rgb+=vec3(.091,.097,.021)*(lines+.86*smoothstep(.91,.99,r));
  `)};let U=new nn(1,12,9),N=U.attributes.position,B=[];for(let I=0;I<N.count;I++){let X=N.getX(I),V=N.getY(I),H=N.getZ(I);N.setXYZ(I,X*(1-.47*V),V,H*.14+V*V*.5-X*X*.34),B.push(1,1-.43*V*V,1-.27*V*V)}U.setAttribute("color",new Kt(B,3)),U.computeVertexNormals();let k=new je({vertexColors:!0});for(let[I,X,V,H]of[[.37,.74,.114,0],[.65,.73,.126,1],[.84,.79,.081,0],[2.2,.765,.095,0],[2.39,.751,.142,1],[2.56,.73,.108,0],[3.2,.77,.117,0],[3.53,.727,.104,1],[4.94,.81,.081,0],[5.13,.8,.101,0],[5.27,.79,.116,0],[5.49,.76,.136,1]]){let z=l(I,X,.349+s(0,.005));if(t(T,C,z,V*1.17,V,V,s(0,Zi),0,0,[4553809,6524754,3503454][Math.floor(I*6)%3]),!!H){for(let et=0;et<2;et++)for(let mt=0;mt<8;mt++){let lt=mt*Zi/8+.36*et,q=z.clone().add(Ws(Math.sin(lt)*V*(.32-.11*et),V*(.257+.143*et),Math.cos(lt)*V*(.32-.11*et)));t(U,k,q,.21*V,V*(.43-et*.08),.18*V,lt,1.06-et*.46+.08*Math.sin(41*lt),0,et?16773085:15703204)}for(let et=0;et<11;et++){let mt=Zi*et/11;t(h,b,z.clone().add(Ws(Math.cos(mt)*V*.17,V*.565,Math.sin(mt)*V*.17)),V*.037,V*.106,V*.037,mt,0,0,16764769)}t(h,b,z.clone().add(Ws(0,V*.49,0)),V*.157,V*.158,V*.157,0,0,0,16169795)}}function D(I,X=1){let V=I*.001,H=V*.509+.74+.114*Math.sin(V*.98),z=Math.atan2(c*.416*Math.cos(H),a*.529*Math.sin(H));f.position.set(r+a*.529*Math.cos(H),.354+.016*Math.sin(V*2.2),o+c*.416*Math.sin(H)),f.rotation.set(.07*Math.cos(V*2.2),z,.08*Math.sin(V*1.6)),x(V),m.wake.value.set(f.position.x,f.position.z,Math.cos(z),-Math.sin(z)),m.night.value=X===3?1:0,m.warm.value=X===2?1:X===0?.32:0,m.time.value=V%4096}function F(I){_.value=I===3?1:0,C.color.set([16777215,13955800,14071152,8229262][I]),b.color.set([16777215,16055024,15127216,13030358][I])}return D(0),{pool:p,fish:f,tick:D,stones:g,setSeason:F,blossom:k}}function e1(){let e=document.createElement("canvas");e.width=256,e.height=128;let n=e.getContext("2d");n.clearRect(0,0,256,128);let s=n.createLinearGradient(0,128*.5,256,128*.5);s.addColorStop(0,"rgba(224,186,74,0.92)"),s.addColorStop(.28,"rgba(176,222,148,0.68)"),s.addColorStop(.75,"rgba(232,245,204,0.52)"),s.addColorStop(1,"rgba(248,242,212,0.34)"),n.beginPath(),n.moveTo(8,128*.56),n.bezierCurveTo(256*.18,128*.12,256*.68,128*.06,256*.96,128*.36),n.bezierCurveTo(256*.99,128*.58,256*.76,128*.9,256*.34,128*.86),n.bezierCurveTo(256*.16,128*.84,256*.06,128*.72,8,128*.56),n.closePath(),n.fillStyle=s,n.fill(),n.strokeStyle="rgba(238,194,68,0.96)",n.lineWidth=5.2,n.lineCap="round",n.beginPath(),n.moveTo(8,128*.54),n.bezierCurveTo(256*.22,128*.14,256*.66,128*.1,256*.94,128*.36),n.stroke(),n.strokeStyle="rgba(68,94,42,0.84)",n.lineWidth=2.3;let r=[[[14,128*.56],[256*.42,128*.38],[256*.74,128*.33],[256*.92,128*.42]],[[18,128*.6],[256*.46,128*.52],[256*.76,128*.52],[256*.9,128*.58]],[[24,128*.66],[256*.48,128*.68],[256*.72,128*.7],[256*.84,128*.72]],[[256*.38,128*.41],[256*.56,128*.24],[256*.8,128*.25]],[[256*.52,128*.53],[256*.64,128*.66],[256*.76,128*.76]]];for(let a of r){n.beginPath(),n.moveTo(...a[0]);for(let c=1;c<a.length;c++)n.lineTo(...a[c]);n.stroke()}n.strokeStyle="rgba(76,104,48,0.72)",n.lineWidth=1.7;for(let[a,c,l,d]of[[.54,.36,.58,.52],[.68,.34,.7,.52],[.64,.52,.6,.69],[.78,.42,.74,.68]])n.beginPath(),n.moveTo(256*a,128*c),n.lineTo(256*l,128*d),n.stroke();let o=new qe(e);return o.colorSpace=ke,o.anisotropy=4,new Ke({map:o,transparent:!0,opacity:.95,roughness:.18,metalness:.14,emissive:2833688,emissiveIntensity:.28,side:Me,depthWrite:!1})}function mf(){let{body:i,joint:t,sculpt:e,sweep:n,done:s}=_i("\u77E5\u4E86"),r=4758102,o=7127662,a=15911772,c=13129757,l=3040312;e(i,(m,f,x)=>f>56&&f<66&&x>1?a:x>3?o:r,0,50,2,14.5,19.5,11,0,0,0,(m,f,x)=>[m*(1-.08*f),f,x*(1+.12*f)],28,an),e(i,a,0,67.5,4.2,14.4,6.4,8.6,0,-.12,0,null,20,an),e(i,r,0,75.5,3.8,15.5,6.8,8,0,.1,0,null,22,an);for(let m of mn)e(i,c,m*14.4,76.5,5.2,4.6,5.2,4.8,0,0,m*.28,null,18,an),e(i,16773836,m*15.9,78.2,8.4,1.2,1.5,.75,0,0,m*.25,null,10,an),n(i,4797720,f=>.55*(1-f)+.15,[[m*6,80,8.8],[m*13,85,12],[m*20,89,11.5]],5);for(let[m,f]of[[-2.7,78],[0,80],[2.7,78]])e(i,16763213,m,f,11.2,1.15,1.15,.75,0,0,0,null,8,an);e(i,(m,f,x)=>Dt(f*.68)>.38?a:x>2?o:l,0,25,1.5,13,21.5,10,0,.06,0,(m,f,x)=>[m*(.62+.42*f),f,x*(.58+.44*f)],26,an);for(let m of mn)for(let[f,x,g,h]of[[62,15,21,-6],[48,18,24,-8],[33,16,22,-7]])n(i,3360546,u=>1.65-.6*u,[[m*8.5,f,1],[m*x,f+h*.35,4.5],[m*g,f+h,-7]],6);let d=e1(),p=[];for(let m of mn){let f=t(m*10,59,10,i),x=new Bn(66,28,6,3),g=x.attributes.position;for(let u=0;u<g.count;u++){let v=g.getX(u)+33,y=g.getY(u),_=v/66,b=3.8*Dt(Math.PI*_)*(1-.3*(y/14)**2);g.setXYZ(u,v,y,b)}x.computeVertexNormals();let h=new he(x,d);h.rotation.order="YXZ",h.rotation.set(m*.36,-m*.54,-Math.PI/2+m*.44),f.add(h),p.push({pivot:f,s:m})}return s((m,f=0)=>{let x=f>0?Dt(m*58)*(.14+.24*f):Dt(m*22)*Yi(Math.max(0,Dt(m*1.15)),14)*.09;i.scale.z=1+.022*Dt(m*3.2)+.035*f*Dt(m*28);for(let{pivot:g,s:h}of p)g.rotation.y=h*(.03*Dt(m*2.1)+x),g.rotation.z=h*(.02*Dt(m*1.7)+x*.6)})}function gf(){let{body:i,sculpt:t,sweep:e,done:n}=_i("\u7EA2\u5851\u6599\u51F3"),s=13576994,r=14432044,o=10296342,a=4593943,c=new Ke({vertexColors:!0,roughness:.36,metalness:.04}),l=new Ke({vertexColors:!0,roughness:.72,metalness:.02});t(i,(x,g,h)=>g>53.5?r:g<49.5?o:s,0,52.5,0,22,4.4,22,0,0,0,(x,g,h)=>{let u=Math.abs(x),v=Math.abs(h),y=Math.pow(u**4+v**4+1e-4,.25),_=y>.001?Math.min(1.18,1/Math.max(.85,y)):1;return[x*_,g*(g>0?.55:1.15),h*_]},32,c);let p=[];for(let x=0;x<=32;x++){let g=ai*x/32,h=ce(g),u=Dt(g),v=1/Math.pow(Math.abs(h)**4+Math.abs(u)**4,.25);p.push([h*v*21.8,48.8,u*v*21.8])}e(i,o,1.65,p,8,c),t(i,2756366,0,54.85,0,5.2,.85,2.55,0,0,0,null,16,l);let m=[];for(let x=0;x<=24;x++){let g=ai*x/24;m.push([5.45*ce(g),54.9,2.75*Dt(g)])}e(i,r,.68,m,6,c);let f=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[x,g]of f)e(i,(h,u)=>u<4?a:u>42?o:s,h=>3.35-1.1*h,[[x*16.2,49,g*16.2],[x*19.2,26,g*19.2],[x*22.6,1.2,g*22.6]],8,c),e(i,o,h=>1.55-.45*h,[[x*13.8,48.2,g*13.8],[x*17.2,26,g*17.2],[x*20.5,3,g*20.5]],6,c),t(i,a,x*22.6,1.1,g*22.6,2.45,1.2,2.45,0,0,0,null,10,c);for(let x=0;x<4;x++){let[g,h]=f[x],[u,v]=f[(x+1)%4];e(i,o,1.35,[[g*20.2,17.5,h*20.2],[(g+u)*10.1,18.2,(h+v)*10.1],[u*20.2,17.5,v*20.2]],6,c)}return n((x,g=0)=>{let h=g>0?Dt(x*13.5)*g*.095:.004*Dt(x*1.4);i.rotation.z=h,i.rotation.x=g>0?ce(x*9.5)*g*.04:0})}var Pi=(...i)=>new O(...i),Or=(i,t)=>-.09+.42*Math.sqrt(Math.max(0,1-(i/4.82)**2-(t/4.02)**2)),xf=[["\u82CF\u5F1F","\u8001\u9EC4\u725B",-1.75,2.55,1.36,.52,.205],["\u9CA4\u9C7C\u70AB","\u9526\u9CA4",0,1.89,1.1,0],["\u4E54\u4E54","\u731B\u864E",2.45,.08,.84,-.34,.18],["\u51EF\u6587","\u624E\u5564",3.53,1.26,.83,-.26,-.12],["\u5C0F\u552F","\u5C0F\u5154",-3.32,1.47,.92,.26,-.56],["\u90A6\u90A6","\u718A\u732B",-3.16,-.5,.96,.34,.57],["\u82B1\u751F\u7C73","\u82B1\u751F",1.04,.69,.82,-.24,-.12],["\u4E86\u4E86","\u767D\u732B",-1.04,.7,.78,.36,.23],["Danking","\u95EA\u7535\u86CB",1.77,2.65,1.25,-.36,-.03],["\u77E5\u4E86","\u6811\u4E0A\u77E5\u4E86",-.45,.42,.56,0,-.22],["\u7EA2\u5851\u6599\u51F3","\u591C\u5BB5\u4E13\u5EA7",2.86,2.02,.56,-.36,.26]],Oh=0,zh=1.89,_f=1.31,vf=.79,zr=(i,t)=>Math.hypot((i-Oh)/_f,(t-zh)/vf)<1.19||xf.some(([,e,n,s,r])=>e!=="\u6811\u4E0A\u77E5\u4E86"&&Math.hypot(i-n,t-s)<.57*r+.075);function yf({scene:i,put:t,leaf:e,grass:n,timber:s,moss:r,R:o,trunk:a}){let c=[...ff(),...hf(),mf(),gf()],l=pf({scene:i,put:t,leaf:e,moss:r,R:o,px:Oh,pz:zh,rx:_f,rz:vf});s.updateMatrixWorld(!0);let d=new Hi,p=xf.map(([h,u,v,y,_,b,w=b])=>{if(h==="\u9CA4\u9C7C\u70AB")return{name:h,kind:u,root:l.fish,point:Pi(Oh,.335,zh),yaw:w,h:_};let{root:E,tick:T}=c.find(M=>M.name===h);if(u==="\u6811\u4E0A\u77E5\u4E86"){let M=a?a.getPointAt(.185):Pi(-.24,1.28,-.06),C=Pi(M.x-.38,M.y+.06,M.z+1.85);d.set(C,M.clone().sub(C).normalize());let U=d.intersectObject(s,!1)[0],N=U?U.point.clone():Pi(-.42,1.28,.54),B=N.clone().sub(M).setY(.14).normalize(),k=a?a.getTangentAt(.185).normalize():Pi(.1,1,-.06).normalize(),D=Pi().crossVectors(k,B).normalize(),F=Pi().crossVectors(B,D).normalize(),I=new be().makeBasis(D,F,B);E.scale.setScalar(_),E.quaternion.setFromRotationMatrix(I),E.position.copy(N).addScaledVector(B,.095).addScaledVector(F,-_*.44),E.traverse(V=>{V.isMesh&&!V.material.transparent&&(V.castShadow=!0,V.receiveShadow=!0)}),i.add(E);let X=Math.atan2(B.x,B.z);return{name:h,kind:u,root:E,tick:T,point:N.clone().addScaledVector(B,.11),yaw:X,h:_}}let S=Or(v,y);if(E.scale.setScalar(_),E.position.set(v,S-.026,y),E.rotation.y=b,h==="\u82CF\u5F1F"){let M=Pi(v*.42/23.232400000000002,S+.09,y*.42/16.160399999999996).normalize();E.quaternion.premultiply(new bn().setFromUnitVectors(Pi(0,1,0),M)),E.position.y=S-.012}return E.traverse(M=>{M.isMesh&&!M.material.transparent&&(M.castShadow=!0,M.receiveShadow=!0)}),rf(E,h),i.add(E),{name:h,kind:u,root:E,tick:T,point:Pi(v,S+_*.5,y),yaw:w,h:_}});ef(n,p,s,l.stones,Or);let m=-1,f=0;function x(h){m=h,f=performance.now()}function g(h,u){l.tick(h,u);for(let v=0;v<p.length;v++){let y=Ie.clamp((h-f-340)/1700,0,1);p[v].tick?.(h*.001,v===m?Math.sin(y*Math.PI)**2:0)}}return g(0,1),{occupants:p,tick:g,pool:l.pool,greet:x,setPondSeason:l.setSeason,pondBlossom:l.blossom}}var yi=(...i)=>new O(...i),Mi=Math.PI*2,{cos:Qn,sin:Ye,hypot:Mf}=Math,{smoothstep:bi,clamp:bf}=Ie;function n1(i){let e=new Float32Array(262144);for(let[a,c]of[[8,23],[16,22],[32,20],[64,20],[128,22],[256,25]]){let l=Float32Array.from({length:a*a},()=>i(-c,c));for(let d=0;d<512;d++){let p=d*a/512,m=Math.floor(p),f=m*a,x=(m+1)%a*a,g=bi(p-m,0,1);for(let h=0;h<512;h++){let u=h*a/512,v=Math.floor(u),y=(v+1)%a,_=bi(u-v,0,1);e[d*512+h]+=(l[f+v]*(1-_)+l[f+y]*_)*(1-g)+(l[x+v]*(1-_)+l[x+y]*_)*g}}}let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=s.createImageData(512,512);for(let a=0;a<e.length;a++){let c=e[a]+i(-27,27);r.data.set([194+c,204+c*.8,176+c*.66,255],a*4)}s.putImageData(r,0,0);for(let a=0;a<5500;a++){let c=i(0,512),l=i(0,512),d=.4+i()**3*3;s.fillStyle=a%2?"#f9ecc570":"#58442a5e",s.beginPath(),s.ellipse(c,l,d*.51,d,i(0,Mi),0,Mi),s.fill()}let o=new qe(n);return o.wrapS=o.wrapT=xn,o.anisotropy=4,o}function Sf({scene:i,put:t,green:e,ball:n}){let s=94361,r=(z=0,et=1)=>z+(et-z)*((s=s*16807%2147483647)/2147483647),o=z=>z[Math.floor(r()*z.length)],a=n1(r),c={value:0},l=new Ke({roughness:1,map:a,bumpMap:a,bumpScale:.014,vertexColors:!0});l.customProgramCacheKey=()=>"meadow-season",l.onBeforeCompile=z=>{z.uniforms.uWinter=c,z.vertexShader=`varying vec3 mWorldPos,mWorldN;
`+z.vertexShader.replace("#include <project_vertex>",`mWorldPos=(modelMatrix*vec4(transformed,1.)).xyz;
   mWorldN=normalize(mat3(modelMatrix)*objectNormal);
   #include <project_vertex>`),z.fragmentShader=`varying vec3 mWorldPos,mWorldN;uniform float uWinter;
`+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   if(uWinter>.01){
    float drift=.5+.5*sin(mWorldPos.x*2.1+mWorldPos.z*1.7)*cos(mWorldPos.z*2.7-mWorldPos.x*1.3);
    float snowMask=uWinter*smoothstep(.58,.86,mWorldN.y)*smoothstep(.18,.78,drift+.22*smoothstep(1.2,4.2,length(mWorldPos.xz)));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.91,.93),snowMask*.76);
   }`)};let d=z=>3.13-.67*(z-2.07)**2,p=(z,et)=>Mf(z-d(et),Math.max(0,1.44-et,et-2.91)),m=z=>.035*Ye(z*5+.75)+.026*Qn(z*9)+.017*Qn(15*z+3)+.009*Ye(31*z)+.006*Qn(47*z),f=(z,et)=>{let mt=et+m(z)*bi(et,.74,1),lt=4.82*mt*Qn(z),q=4.02*mt*Ye(z),$=bi(et,.82,1),nt=Ye(lt*3.84+q*2.6)*Qn(q*3.52-lt*1.7)+.32*Ye(lt*10.3-q*8.2)+.19*Qn(lt*17+q*14),ft=.118+.048*Ye(z*10)+.034*Ye(z*23)+.027*Qn(z*41),dt=1-bi(p(lt,q)+.038*nt,.16,.47),W=bf(dt+.82*bi(-nt,.32,1.11),0,1),J=Or(lt,q)-.004;return zr(lt,q)||(J+=(.014*nt+.018*(1-W))*(1-$)+$*(ft-J)),{x:lt,y:J,z:q,patch:nt,dry:W}},x=68,g=268,h=[],u=[],v=[],y=[],_=[[1.012,-.04],[1.014,-.094],[1.007,-.162],[.982,-.246],[.93,-.31],[.74,-.36],[0,-.41]],b=x+_.length;for(let z=0;z<=b;z++)for(let et=0;et<g;et++){let mt=et/g*Mi,lt=Math.min(1,z/x),{x:q,y:$,z:nt,patch:ft,dry:dt}=f(mt,lt),W=bf(.32+.18*Ye(2.8*q-.3*nt)+.19*ft+.26*lt+r(-.13,.13),0,1),J=new Ft(4679230).lerp(new Ft(11779697),W);if(J.lerp(new Ft(12820082),dt*.91),J.multiplyScalar((.61+.39*bi(Mf(q+.28,nt),.35,2))*(.81+.18*Ye(q*1.3+nt)*Qn(nt*3)+.16*W)),z>x){let[P,Z]=_[z-x-1],j=.012*Ye(mt*37+z)*Ye(mt*9);q*=P*(1+j),nt*=P*(1+j),$=$*P+Z*(1+.22*Qn(9*mt)+.11*Ye(mt*25))+.009*Ye(et*3)*P,J.lerp(new Ft(8214847),bi(-Z,.02,.145+.049*ft)),J.multiplyScalar(r(.7,1.12)*(.88-.51*bi(-Z,.1,.31)))}if(h.push(q,$,nt),u.push(q*.69+$*.83,nt*.69-$*.61),v.push(J.r,J.g,J.b),z<b){let P=z*g+et,Z=z*g+(et+1)%g;y.push(P,Z,P+g,Z,Z+g,P+g)}}let w=new Te;w.setAttribute("position",new Kt(h,3)),w.setAttribute("color",new Kt(v,3)),w.setAttribute("uv",new Kt(u,2)),w.setIndex(y),w.computeVertexNormals();let E=new he(w,l);E.receiveShadow=!0,i.add(E);let T=new Ke({vertexColors:!0,roughness:1,map:a,bumpMap:a,bumpScale:.003});T.onBeforeCompile=z=>{z.uniforms.uWinter=c,z.vertexShader=`varying vec3 rWorldN;
`+z.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 rWorldN=normalize(mat3(instanceMatrix)*objectNormal);`),z.fragmentShader=`varying vec3 rWorldN;uniform float uWinter;
`+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   if(uWinter>.01)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.89,.92,.94),uWinter*smoothstep(.52,.85,rWorldN.y)*.68);`)};function S(z){let et=new ls(1,2),mt=et.attributes.position,lt=et.attributes.normal,q=et.attributes.uv,$=[];for(let nt=0;nt<mt.count;nt++){let ft=mt.getX(nt),dt=mt.getY(nt),W=mt.getZ(nt),J=1+.078*Ye(6*ft+z+3*W)+.073*Ye(5*W+4*dt+z),P=z===2?Math.tanh(dt*2.4)*.74:dt;mt.setXYZ(nt,ft*J+.17*W,P*J,W*J),lt.setXYZ(nt,ft,dt*(z===2?3:1),W),q.setXY(nt,.25*ft+.18*dt,.27*W-.18*dt);let Z=.38+.65*bi(P,-.52,.63)+.06*Ye(3*W+z);$.push(Z,Z,Z)}return et.setAttribute("color",new Kt($,3)),et}let M=[S(0),S(1)],C=S(2),U=[9275508,11180672,9601386,11643280],N=[6519876,8753999,5400635];for(let z=0;z<7;z++){let et=1.52+z*.239,mt=d(et)+r(-.06,.06),lt=Or(mt,et);t(C,T,yi(mt,lt+.012,et),r(.177,.282),r(.053,.089),r(.121,.17),r(-.58,.39),.085,r(-.17,.03),o(U));for(let q=0;q<4;q++){let $=mt+(q%2?-1:1)*r(.17,.31),nt=et+r(-.11,.11),ft=r(.018,.074);t(M[q%2],T,yi($,Or($,nt)+.006,nt),ft,ft*.57,ft*.78,r(0,Mi),.1,.1,o(U))}}for(let z=0;z<145;z++){let et=r(0,Mi),mt=z<76?r(.935,1):Math.sqrt(r(.22,.93)),lt=.043+r()**2*(mt>.91?.228:.174);for(let q=0;q<4;q++){let{x:$,y:nt,z:ft}=f(et+r(-.045,.045),mt-r(0,.05));if(zr($,ft)||p($,ft)<.36)continue;let dt=q?lt*r(.22,.63):lt;t(M[q%2],T,yi($,nt-dt*.135,ft),dt*1.11,dt*r(.51,.9),dt*.8,r(0,Mi),r(-.34,.34),r(-.23,.23),o(r()<.59?N:U))}}let B=e.clone();B.side=Me,B.map=null,B.flatShading=!1,B.vertexColors=!0,B.onBeforeCompile=e.onBeforeCompile,B.customProgramCacheKey=e.customProgramCacheKey;function k(z){let et=new Te,mt=[],lt=[],q=[];for(let $=0;$<=4;$++){let nt=$/4,ft=z?.47*Ye(nt*Math.PI)**.72+.014:.46*(1-nt)+.01,dt=.18*Ye(nt*Math.PI)-nt*nt*.24,W=.48+.61*nt;mt.push(-ft,dt,nt,ft,dt+nt*.06,nt),lt.push(W,W,W,W*.92,W*.92,W*.92);let J=2*$;$<4&&q.push(J,J+2,J+1,J+1,J+2,J+3)}return et.setAttribute("position",new Kt(mt,3)),et.setAttribute("color",new Kt(lt,3)),et.setIndex(q),et.computeVertexNormals(),et}let D=k(!1),F=k(!0),I=[5602628,8691794,10925924,10859856,6719045,7835723];for(let z=0;z<2260;z++){let et=r(0,Mi),mt=z<700?r(.893,1):Math.sqrt(r(.04,.99)),{x:lt,y:q,z:$,dry:nt,patch:ft}=f(et,mt);if(zr(lt,$)||p(lt,$)<.246||r()<nt*.79)continue;let dt=ft>.3&&z%4===0,W=r(.045,.15)*(dt?1.59:1),J=r(0,Mi);for(let P=0;P<6;P++){let Z=J+P*2.4,j=W*r(.61,1.47);t(dt?F:D,B,yi(lt+.022*Ye(Z),q-.026,$+.022*Qn(Z)),dt?.45*j:r(.009,.022),j,j,Z,-r(.54,1.73),r(-.69,.69),o(I))}}let X=new Rs(.68,1,1,4),V=new je,H=new nn(1,5,3);for(let z=0;z<110;z++){let et=r(0,Mi),mt=z<57?r(.86,.978):Math.sqrt(r(.1,.91)),lt=o([16774355,16776159,16768657,15378042,16776159]),q=Math.floor(r(2,8));for(let $=0;$<q;$++){let{x:nt,y:ft,z:dt}=f(et+r(-.05,.05),mt+r(-.036,.02));if(zr(nt,dt)||p(nt,dt)<.255)continue;let W=r(.055,.184),J=r(.012,.032);t(X,V,yi(nt,ft+W*.5-.008,dt),.004,W+.018,.004,0,0,0,6451507);for(let P=0;P<5;P++){let Z=P*Mi/5+z;t(H,V,yi(nt+Ye(Z)*J,ft+W,dt+Qn(Z)*J),J*.68,J*.32,J,Z,-.28,0,lt)}t(n,V,yi(nt,ft+W+.005,dt),J*.63,J*.56,J*.63,0,0,0,14852412),t(F,B,yi(nt,ft+W*.31,dt),.043,.088,.078,et+$*2,-.76,0,o(I))}}for(let z=0;z<30;z++){let et=r(0,Mi);for(let mt=0;mt<5;mt++){let lt=et+r(-.066,.066),{x:q,y:$,z:nt}=f(lt,1);if(zr(q,nt))continue;let ft=r(.11,.39),dt=Math.ceil(ft/.039),W=r(.048,.107),J=yi(q-.06*Qn(lt),$-.041,nt-.06*Ye(lt));for(let P=0;P<dt;P++){let Z=P/dt,j=.018*Ye(Math.PI*Z*2)+.074*bi(Z,0,.43),it=yi(q+j*Qn(lt),$-.017-Z*ft,nt+j*Ye(lt)),ot=it.clone().sub(J),vt=ot.length(),pt=new un().setFromQuaternion(new bn().setFromUnitVectors(yi(0,1,0),ot.normalize()),"YXZ");t(X,V,J.clone().lerp(it,.5),.007,vt+.004,.007,pt.y,pt.x,pt.z,6714690),J=it;let _t=W*(1-Z*.47)*(1+.18*Ye(24*lt+3*P));t(F,B,it,_t*.91,_t,_t,Math.PI*.5-lt+(P%2?1.1:-1.1),r(.14,.6),r(-.39,.39),o(I))}}}return l.userData.setSeason=z=>{c.value=z===3?1:0,l.color.set([16777215,13955294,15320979,13621466][z]),B.color.set([16777215,9226128,14461282,11846336][z]),V.color.set([16777215,16774104,15249530,10397862][z]),T.color.set([16777215,16054768,15785668,14476520][z])},l.userData.blooms=V,l}function wf(i,t,e){let n={value:0},s={value:0};function r(a,c){a.customProgramCacheKey=()=>"spring-"+c,a.onBeforeCompile=l=>{a===i&&(l.vertexShader=`#define CANOPY_BLADE 1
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
   `)}}r(i,"1.0");let o=t.clone();return r(o,".73"),{green:o,update(a,c,l){s.value=l?0:[1,.78,1.17,.51][c],n.value=a*.001}}}var Si=(...i)=>new O(...i),Tf=i=>new Ft(i),Di=2*Math.PI,Jo=Ie.clamp,Xs=(i,t,e=0)=>Si(t*Math.sin(i),e,t*Math.cos(i));function i1(i,t){let e=i.cloneNode();e.width=1024,e.height=512;let n=e.getContext("2d"),s=758,r=()=>(s=s*16807%2147483647)/2147483647;for(let l=0;l<4;l++)for(let d=0;d<2;d++)n.putImageData(t,l*256,d*256);let o=[[159,126,37,12],[565,361,25,9],[880,211,58,18],[319,440,42,11]],a=[];for(let l=0;l<420;l++){let d=r()*512,p=r()*1024,m=25+r()**2*352,f=l<54?3+r()*6:.45+r()*1.55,x=new Path2D,g=[];for(let h=0;h<=42;h++){let u=h/42,v=p+u*m,y=v%1024,_=d+7*Math.sin(y*Di/256+d*.042)+3*Math.cos(y*Di/128+d*.13)+1.8*Math.sin(y*Di/64+d)+r()*1.6;for(let[w,E,T,S]of o){let M=_-E;Math.abs(M)<S*3&&Math.abs(y-w)<T*2.5&&(_+=Math.sign(M)*S*1.5*Math.exp(-1*((y-w)/T)**2*.63-Math.abs(M)/S*.84))}let b=f*(.27+.73*r())*Math.sin(u*Math.PI);x.lineTo(v,_-b),g.push([v,_+b])}for(let h=g.length-1;h>=0;h--)x.lineTo(...g[h]);x.closePath(),a.push([x,r()>.75?"#ffe8b47c":l<54?"#27110a9e":"#1d0f0884"])}for(let l of[-512,0,512])for(let d of[-1024,0]){n.save(),n.translate(d,l);for(let[p,m]of a)n.save(),n.translate(0,1.8),n.fillStyle="#fff6ca8a",n.fill(p),n.restore(),n.fillStyle=m,n.fill(p);n.restore()}for(let[l,d,p,m]of o)for(let f=6;f>=1;f--)n.fillStyle=f===1?"#3a1a13bd":f%2?"#76483088":"#ffdf9b75",n.beginPath(),n.ellipse(l+f*1.2,d,p*f/6,m*f/6,-.05,0,Di),n.fill();let c=new qe(e);return c.wrapS=c.wrapT=xn,c.anisotropy=4,c}function s1(i,t){let e=i.cloneNode(),n=256,s=512;e.width=n,e.height=s;let r=e.getContext("2d"),o=f=>128+4*Math.sin(f*Di)*Math.sin(f*Math.PI),a=f=>102*Math.sin(Math.PI*f)**.73*(1.34-.7*f),c=f=>s*.945*(1-f),l=r.createLinearGradient(0,s,0,0);l.addColorStop(0,"#788e80"),l.addColorStop(.42,"#accdcc"),l.addColorStop(.85,"#dfeca9"),l.addColorStop(1,"#ffeab1"),r.fillStyle=l,r.fillRect(0,0,n,s);let d=r.getImageData(0,0,n,s);for(let f=0;f<s;f++){let x=1-f/c(0),g=o(x);for(let h=0;h<n;h++){let u=h-g,v=(f*n+h)*4,_=(t.data[v%t.data.length]-216)*.48+7*Math.sin(.084*u+f*.027)+6*Math.cos(.11*f-.079*Math.abs(u))+(u<0?-17:7)-34*Math.exp(-Math.abs(u)*.081);for(let b=0;b<3;b++)d.data[v+b]+=_}}r.putImageData(d,0,0);for(let f of[-1,1])for(let x=0;x<9;x++){let g=.016+x*.096+f*.012,h=g+.187*(1-g**2),u=v=>{let y=g+(h-g)*(.61*v+.39*v*v);return[o(y)+f*a(h)*v,c(y)]};for(let v=1;v<5;v++){let y=.17*v,[_,b]=u(y),w=18*(1-g)*(1.4-y);r.beginPath(),r.moveTo(_,b),r.quadraticCurveTo(_+f*w*.44,b-13,_+f*w*.54,b-1.94*w),r.lineWidth=1.65,r.strokeStyle="#fffabe82",r.stroke()}for(let v of[3,0]){r.beginPath();for(let y=0;y<=10;y++){let[_,b]=u(y/10);r.lineTo(_,b+v)}r.strokeStyle=v?"#43592e54":"#fffbbddc",r.lineWidth=(v?4.2:3.1)*(1-g*.68),r.stroke()}}r.beginPath();for(let f of[1,-1])for(let x=0;x<=48;x++){let g=(f>0?x:48-x)/48;r.lineTo(o(g)+f*(3.3-3*g),c(g))}r.lineTo(124,s),r.lineTo(132,s),r.fillStyle="#fff3a6",r.fill();let p=r.getImageData(0,0,n,s).data;for(let f=0;f<s;f++){let x=1-f/c(0);for(let g of[1,-1]){let h=(x*26+.19*Math.sin(x*39+g)+g*.31)%1,u=x<0?3.6:a(x)*(1+.028*g*Math.sin(11*x)+.018*Math.sin(x*32+g)-.032*h);for(let v=g===1?128:127;v>=0&&v<n;v+=g){let y=(f*n+v)*4,_=u-Math.abs(v-o(x));p[y+3]=255*Jo(_+.5,0,1),_<5&&_>-2&&(p[y]+=36,p[y+1]+=23,p[y+2]-=19)}}}let m=new ri(p,n,s);return m.flipY=!0,m.generateMipmaps=!0,m.minFilter=Wn,m.magFilter=Mn,m.anisotropy=4,m.needsUpdate=!0,m}function Af({gr:i,im:t,bark:e,leafMat:n,branches:s,buds:r,tops:o,surfaces:a,put:c,ball:l,moss:d,mat:p,scene:m,tmp:f}){let x=47824,g=(F=0,I=1)=>F+(I-F)*((x=x*16807%2147483647)/2147483647),h=F=>F[Math.floor(g()*F.length)];e.map=i1(i,t),e.bumpMap=e.map,e.bumpScale=.026;let u={value:new Ft(5204021)},v={value:0};e.customProgramCacheKey=()=>"bark-fissure-moss",e.onBeforeCompile=F=>{F.uniforms.barkMoss=u,F.uniforms.barkWinter=v,F.vertexShader=`varying vec3 barkPos,barkN;
`+F.vertexShader.replace("#include <project_vertex>",`barkPos=(modelMatrix*vec4(transformed,1.)).xyz;
   barkN=normalize(mat3(modelMatrix)*objectNormal);
   #include <project_vertex>`),F.fragmentShader=`varying vec3 barkPos,barkN;uniform vec3 barkMoss;uniform float barkWinter;
`+F.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
   }`)};let y=F=>{v.value=F===3?1:0,u.value.set([5204021,4152882,9140028,9675422][F])};n.map=s1(i,t),n.alphaTest=.42,n.emissive.set(1054982),n.emissiveIntensity=.25;function _(F,I,X=.014){let V=new on(F),H=I>.55?72:I>.24?24:I>.1?16:I>.05?7:4,z=I>.55?48:I>.24?18:I>.1?12:I>.05?7:5,et=new On(V,H,1,z,!1),{position:mt,uv:lt}=et.attributes,q=[],$=g(0,Di),nt=Jo(V.getLength()/(2+I*7),.17,1.3);for(let dt=0;dt<=H;dt++){let W=dt/H,J=V.getPointAt(W),P=X+(I-X)*(1-W)**1.24;for(let Z=0;Z<=z;Z++){let j=Z*Di/z,it=j+W*.87+.094*Math.sin(W*12+2*j+$),ot=dt*(z+1)+Z,vt=.52*Math.cos(5*it+Math.sin(3*W))+.29*Math.cos(9*it-W*7)+.17*Math.sin(16*it+12*W),pt=Si().fromBufferAttribute(mt,ot).sub(J).multiplyScalar(P*(1+.19*vt)).add(J);mt.setXYZ(ot,pt.x,pt.y,pt.z),lt.setXY(ot,W*nt+$*.19,Z/z+.045*Math.sin(W*6+j+$)+.08*W);let _t=Tf(2826268).lerp(Tf(11962979),Jo(.425+.406*vt+.09*Math.cos(2*j+$+W*8),0,1));q.push(_t.r,_t.g,_t.b)}}et.setAttribute("color",new Kt(q,3)),et.computeVertexNormals();let ft=et.attributes.normal;for(let dt=0;dt<=H;dt++){let W=dt*(z+1),J=Si().fromBufferAttribute(ft,W).add(Si().fromBufferAttribute(ft,W+z)).normalize();ft.setXYZ(W,J.x,J.y,J.z),ft.setXYZ(W+z,J.x,J.y,J.z)}return s.push(et),V}let b=_([[-.66,.1,0],[-.28,.85,0],[-.15,1.61,-.18],[-.64,2.33,-.04],[-.63,3,.06],[.14,3.81,-.24],[.3,4.83,-.15],[-.08,5.65,.05],[.14,6.45,0],[-.23,7.04,.08]].map(F=>Si(...F)),.71,.078);for(let F=0;F<12;F++){let I=Di*F/12+g(-.19,.19),X=g(.15,.32),V=g(1.12,2.08),H=[b.getPointAt(X)];for(let z=1;z<=6;z++){let et=z/6,mt=b.getPointAt(.015+(X-.015)*(1-et)**1.65);H.push(mt.add(Xs(I+.23*Math.sin(6*et+F),V*(.37*et+.63*et**3),g(-.05,.06))))}_(H,g(.205,.347),.017)}let w=new nn(1,12,8);for(let F=0;F<82;F++){let I=g(0,Di),X=g(.62,1.85),V=Xs(I,X,.39-.086*X);V.x-=.5;let H=g(.041,.15);c(w,d,V,H,H*.47,H*.84,I,.12,0,h([6385992,7503953,9213534]))}_([[-1.25,.15,.25],[-.75,.72,.27],[-.46,1.36,.29],[-.72,1.97,.16],[-1.22,2.43,.24],[-1.97,2.73,.38],[-2.7,2.91,.39]].map(F=>Si(...F)),.37,.056),_([[.36,.07,.28],[.04,.46,.32],[.09,1.14,.33],[-.25,1.86,.36],[-.51,2.49,.25],[-.3,3.16,.23],[.04,3.79,.16]].map(F=>Si(...F)),.28,.043);let E=[[.195,-1.39,4.57,1.24,.35],[.27,1.12,4.44,.98,.17],[.32,-2.56,3.68,1.5,.43],[.34,2.46,3.51,1.42,.28],[.36,-.45,3.72,1.39,.21],[.4,3.18,3.58,1.82,.45],[.46,-1.62,3.78,1.62,.26],[.51,.42,3.08,1.12,.12],[.55,1.54,4.02,1.19,.27],[.59,-2.4,2.9,1.24,.35],[.61,2.43,2.92,1.75,.1],[.68,-.65,2.23,1.04,.35],[.71,1.06,2.44,1.26,.15],[.76,-1.75,1.96,1.25,.3],[.81,3,1.81,1.14,.47],[.85,.53,1.73,1.07,.14],[.92,1.98,1.39,.846,.11]];for(let[F,I,X,V,H]of E){let z=b.getPointAt(F),et=[z],mt=g(-.21,.21);for(let q=1;q<=6;q++){let $=q/6;et.push(z.clone().add(Xs(I+mt*Math.sin($*5),X*$,V*$+H*Math.sin($*5)+g(-.09,.09))))}let lt=_(et,.365-.235*F,.028);for(let q=0;q<8;q++){let $=lt.getPointAt(.25+q*.104+g(-.018,.018)),nt=I+(q%2?1:-1)*g(.59,1.47),ft=g(.48,1.16),dt=g(.32,1.04),W=g(-.34,.34),J=_([$,$.clone().add(Xs(nt+W,ft*.48,dt*.69)),$.clone().add(Xs(nt,ft,dt))],.084);for(let P=0;P<4;P++){let Z=J.getPointAt(.29+.235*P),j=Z.clone().add(Xs(nt+P*2.4,g(.19,.58),g(.04,.39)));_([Z,Z.clone().lerp(j,.53).add(Si(0,.095,0)),j],.036,.009),r.push(j)}}}let T=new he(oi(s),e);T.castShadow=T.receiveShadow=!0,m.add(T);let S=new Te,M=[],C=[],U=[],N=[],B=8;for(let F=0;F<=B;F++){let I=F/B,X=Math.sin(Math.PI*I),V=.212*X**.72*(1.17-.43*I)+.002;for(let H=0;H<5;H++){let z=(H-2)/2,et=V*z*(1+.06*z+.036*Math.cos(19*I+2*z));M.push(et+.035*X,.141*X-I*I*.41-(.051*z*z+.023*Math.abs(z))*X+z*I*.078*X+.012*X*Math.sin(18*I+z)*z*z,I);let mt=(.71+.43*I)*(1-.09*z+.065*z*z);C.push(mt,mt,mt),U.push(.5+z*(.069+1.97*V),I)}if(F<B)for(let H=F*5;H<F*5+4;H++)N.push(H,H+5,H+1,H+5,H+6,H+1)}S.setAttribute("position",new Kt(M,3)),S.setAttribute("color",new Kt(C,3)),S.setAttribute("uv",new Kt(U,2)),S.setIndex(N),S.computeVertexNormals();let k=[],D=p(16775922);for(let F of r){let I=g(0,Di),X=Jo(.77+(F.y-4)*.068+F.z*.04+g(-.13,.19),.46,1.18),V=Math.floor(g(8,16)),H=g(.17,.78),z=g(.83,1.14),et=g(-.29,.48);for(let mt=0;mt<V;mt++){let lt=I+mt*2.399+g(-.25,.25),q=z*g(.275,.652),$=et+g(-.62,.42),nt=F.clone().add(Xs(lt,g(.008,.035),g(-.012,.019)));c(S,n,nt,q*g(.68,1.29),q,q,lt,$,g(-.62,.62)),k.push({lum:X*g(.78,1.18),mix:Jo(H+g(-.31,.32),0,1)});let ft=Si(0,-q*.41,q).applyEuler(f.rotation).add(nt);a.push(ft,nt.clone().lerp(ft,.58).add(Si(0,.129,0))),mt%2===0&&o.push(ft)}g()<.47&&c(l,D,F.clone().add(Si(0,.126,0)),.266,.069,.186,I)}return{timber:T,leaf:S,leaves:k,snow:D,trunk:b,setBarkSeason:y}}var{clamp:$i,smoothstep:gs}=Ie;function Ef({cam:i,camera:t,render:e,reduced:n,full:s}){let r=!1,o=0,a=!1,c=!1,l=0,d=0,p=0,m=0,f=0,x=0,g=0,h=0,u=()=>2*Math.tan(t.fov*Math.PI/360)*i.d/innerHeight,v=()=>Math.max(.31,.51-i.d*Math.sin(i.pitch));function y(){a=c=!1,f=x=p=m=0}function _(S){y(),d=S,l=performance.now(),a=c=!0,g=i.height,h=i.yaw,o=i.pitch,r=i.d>=s()*.84}function b(S,M){if(r){let k=Math.max(-.12,Math.asin($i((.51-g)/i.d,-1,1)));o=$i(o+M*1.64/innerHeight,k,.91),h-=S*$i(2.48/Math.min(innerWidth,innerHeight),.0022,.005);return}let C=u()/Math.max(.64,Math.cos(i.pitch)),U=-M*Math.min(C*1.035,10.4/innerHeight),N=U>0?8.26-g:g-v(),B=.44+.56*gs(N,0,Math.abs(C*innerHeight)*.082);g=$i(g+U*B,v(),8.26),h-=S*$i(1.78/Math.min(innerWidth,innerHeight),.0018,.0041)*(.56+.44*gs(i.d,1,9))}function w(S,M,C,U){c||_(C),!r&&U==="mouse"&&(M=-M);let N=$i(C-d,1,85),B=Math.exp(-N/32);f=f*B+S,x=x*B+M;let k=Math.hypot(f,x)||1;S*=gs(Math.abs(f)/k,.065,.44),M*=gs(Math.abs(x)/k,.065,.44);let D=1-Math.exp(-N/32);p=(S*p<0?0:p)*(1-D)+D*S/N,m=(M*m<0?0:m)*(1-D)+D*M/N,d=C,b(S,M),n&&(i.height=g,i.yaw=h,i.pitch=o),e()}function E(S){if(!c)return;if(c=!1,n){y();return}let M=(1-gs(S-d,13,63))*gs(Math.hypot(p,m),.16,.74),C=r?(1-gs(S-d,22,132))*gs(Math.abs(p),.025,.25):M;p=$i(p*C,-1.5,1.5),m=$i(m*M,-1.65,1.65),e()}function T(S){if(!a)return;let M=$i(S-l,0,46);if(l=Math.max(S,l),!c){let U=Math.exp(-M/62),N=r?320:62,B=Math.exp(-M/N);b(p*N*(1-B),m*62*(1-U)),p*=B,m*=U}let C=n?1:1-Math.exp(-M/12);i.height+=(g-i.height)*C,i.pitch+=(o-i.pitch)*(r?1-Math.exp(-M/27):C),i.yaw+=(h-i.yaw)*(r?1-Math.exp(-M/74):C),!c&&Math.abs(p)+Math.abs(m)<.002&&Math.abs(g-i.height)<15e-5&&Math.abs(h-i.yaw)<5e-5&&Math.abs(o-i.pitch)<5e-5&&(i.height=g,i.yaw=h,i.pitch=o,y())}return{begin:_,drag:w,release:E,tick:T,cancel:y,get active(){return a}}}var Li=(...i)=>new O(...i),ti=Ie.clamp,tn=i=>document.getElementById(i);function Cf({reduced:i,cam:t,camera:e,pointer:n,canvas:s,render:r,visit:o,fly:a,full:c,hit:l,find:d,yardLife:p,timber:m,buds:f,stop:x,busy:g}){let{occupants:h,pool:u}=p,v=new Hi,y=tn("resident"),_=W=>new bt(W.clientX,W.clientY),b=()=>{let[W,J]=n.values();return W.clone().lerp(J,.5)},w=()=>{let[W,J]=n.values();return Math.max(1,W.distanceTo(J))};function E(W){return v.setFromCamera({x:2*W.x/innerWidth-1,y:1-2*W.y/innerHeight},e),v.ray}let T=h.map(W=>W.root).concat(u);function S(W,J=!1){let P=E(W);if(P.direction.y>0&&P.origin.y>1.8)return;let Z=v.intersectObject(m)[0]?.distance??1/0,j=v.intersectObjects(T,!0)[0];if(j&&j.distance<Z){let _t=j.object;for(;_t.parent&&!_t.parent.isScene;)_t=_t.parent;return h.find(Ht=>Ht.root===_t||_t===u&&Ht.root===h[1].root)}if(!J)return;let it=null,ot=Z,vt=new Hn,pt=Li();for(let _t of h)if(vt.center.copy(_t.point),vt.radius=_t.h*.44,P.intersectSphere(vt,pt)){let Ht=P.origin.distanceTo(pt);Ht<ot&&(ot=Ht,it=_t)}return it}function M(W){let J=E(W),Z=v.intersectObjects([...T,m],!0)[0]?.distance??1/0,j=J.intersectPlane(new Rn(Li(0,1,0),-.26),Li());j&&Math.hypot(j.x,j.z*1.18)<4.8&&(Z=Math.min(Z,j.distanceTo(J.origin)));let it=new Hn(Li(),.41),ot=Li();for(let vt of f)it.center.copy(vt),J.intersectSphere(it,ot)&&(Z=Math.min(Z,J.origin.distanceTo(ot)));return J.at(Number.isFinite(Z)?Z:t.d,Li())}let C=Ef({cam:t,camera:e,render:r,reduced:i,full:c}),U,N=0;function B(){C.cancel(),U=null}function k(W){if(C.tick(W),!U)return;let J=ti(W-U.last,0,60);U.last=Math.max(W,U.last);let P=Math.abs(U.left)<75e-5?U.left:U.left*(1-Math.exp(-J/44));U.left-=P,H(Math.exp(P),U.p,U.dest),U.left||(U=null)}let D=-1;function F(W){document.body.classList.toggle("quiet",W),tn("quiet").setAttribute("aria-pressed",W),tn("quiet").title=W?"\u663E\u793A\u754C\u9762":"\u9690\u85CF\u754C\u9762",tn("quiet").setAttribute("aria-label",tn("quiet").title)}tn("quiet").onclick=()=>F(!document.body.classList.contains("quiet")),document.addEventListener("keydown",W=>{W.key==="Escape"&&!document.querySelector("dialog[open]")&&F(!1)});function I(W){if(g())return;x(),D=(W+h.length)%h.length;let{point:J,h:P,yaw:Z,name:j,kind:it}=h[D];p.greet(D);let ot=it==="\u9526\u9CA4",vt=it==="\u6811\u4E0A\u77E5\u4E86",pt=it==="\u591C\u5BB5\u4E13\u5EA7";document.body.dataset.mode="friend";for(let Ht of document.querySelectorAll("[data-view]"))Ht.setAttribute("aria-pressed","false");tn("steps").hidden=!0,y.hidden=!1,tn("tip").hidden=!0,tn("who").textContent=j+" \xB7 "+it;let _t=ot?Math.max(3.82,4.65/e.aspect):vt?Math.max(1.68,1.85/e.aspect):pt?Math.max(1.78,1.95/e.aspect):j==="\u4E54\u4E54"?Math.max(2.35,2.45/e.aspect):Math.max(2.05,P*3.4,P*(j==="\u82CF\u5F1F"?2.74:2.62)/e.aspect);a({x:J.x,z:J.z,height:J.y,yaw:Z,pitch:ot?.92:vt?.12:pt?.34:j==="\u82CF\u5F1F"?.17:.204,d:_t})}tn("prev").onclick=()=>I(D-1),tn("next").onclick=()=>I(D+1),tn("friends").onclick=()=>I(0),tn("backyard").onclick=()=>o("yard");function X(){let W=Math.hypot(t.x,t.z),J=Math.min(1,5.45/(W||1));t.x*=J,t.z*=J,t.height=ti(t.height,.29,8.35),t.pitch=ti(t.pitch,Math.max(-.23,Math.asin(ti((.51-t.height)/t.d,-1,1))),1.17),r()}function V(W,J){let P=t.d*2*Math.tan(e.fov*Math.PI/360)/innerHeight,Z=Li(-W*P,J*P,0).applyQuaternion(e.quaternion);t.x+=Z.x,t.height+=Z.y,t.z+=Z.z,X()}function H(W,J=new bt(innerWidth/2,innerHeight/2),P){if(g())return;P||x();let Z=Li(t.x,t.height,t.z),j=t.d,it=P||(W>1?M(J):Li(0,3.14,0)),ot=ti(j/W,.88,c()*1.18),vt=W>1?1-ot/j:Math.min(1,(ot-j)/Math.max(.1,c()-j));if(Z.lerp(it,vt),t.x=Z.x,t.z=Z.z,t.height=Z.y,t.d=ot,W<1&&j<c()){let pt=_t=>Ie.smoothstep(_t/c(),.7,1);t.pitch=Ie.lerp(t.pitch,.195,(pt(ot)-pt(j))/Math.max(1e-7,1-pt(j)))}X()}function z(W){let J=ti(t.d*.83,2.55,8.6)/innerHeight,P=Math.max(.31,.51-t.d*Math.sin(t.pitch));t.height=ti(t.height+W*J,P,8.26),r()}let et=!1;function mt(W){et=W,tn("tilt").setAttribute("aria-pressed",W),tn("tilt").title=W?"\u6062\u590D\u4E0A\u4E0B\u6D4F\u89C8":"\u5207\u6362\u5230\u4FEF\u4EF0",tn("tip").hidden=!1,tn("tip").textContent=W?"\u4FEF\u4EF0\u5DF2\u5F00\u542F \xB7 \u518D\u70B9\u4E00\u6B21\u6062\u590D\u4E0A\u4E0B\u6D4F\u89C8":"\u5168\u666F\u4E0A\u4E0B\u4FEF\u4EF0 \xB7 \u653E\u5927\u540E\u4E0A\u4E0B\u6D4F\u89C8"}tn("tilt").onclick=()=>mt(!et);for(let W of document.querySelectorAll("[data-view],#reset,#friends,#backyard"))W.addEventListener("click",()=>{et&&mt(!1)});let lt,q=!1,$=!1,nt,ft=!1,dt=!1;return s.oncontextmenu=W=>W.preventDefault(),s.onpointerdown=W=>{g()||(x(),s.setPointerCapture(W.pointerId),lt=_(W),n.set(W.pointerId,lt),$=W.button===2||W.shiftKey,ft=et||W.altKey||W.button===1,dt=!1,s.style.cursor="grabbing",q=n.size===1&&!$&&W.button===0,tn("tip").hidden=!0)},s.onpointermove=W=>{if(!n.has(W.pointerId)){W.pointerType==="mouse"&&!U&&!C.active&&performance.now()-N>45&&(N=performance.now(),s.style.cursor=l(W)||S(_(W))?"pointer":"grab");return}let J=n.get(W.pointerId),P=_(W);if(P.distanceTo(lt)>5&&(q=!1),n.size===2){let Z=w(),j=b();n.set(W.pointerId,P);let it=b().sub(j);Math.abs(w()-Z)>.15&&H(w()/Z,j),V(it.x,it.y)}else if(n.size===1){n.set(W.pointerId,P);let Z=P.x-J.x,j=P.y-J.y;if($)V(Z,j);else if(ft)t.yaw-=Z*.0045,t.pitch+=j*.0036,X();else{if(!dt){if(lt.distanceTo(P)<(W.pointerType==="touch"?4:2)){n.set(W.pointerId,J);return}dt=!0,q=!1,nt=null}C.drag(Z,j,W.timeStamp,W.pointerType)}}},s.onpointercancel=s.onlostpointercapture=W=>{n.delete(W.pointerId)&&(q=!1,B(),s.style.cursor="grab")},window.addEventListener("blur",()=>{n.clear(),q=!1,B(),s.style.cursor="grab"}),s.onpointerup=W=>{if(!n.has(W.pointerId)||(n.delete(W.pointerId),n.size===1&&(lt=n.values().next().value,dt=!1),n.size||(C.release(W.timeStamp),s.style.cursor="grab"),!q||g()||n.size))return;q=!1;let J=_(W),P=S(J,!0),Z=l(W);if(P&&(!Z||P.point.distanceTo(e.position)<Z.v.distanceTo(e.position)))return I(h.indexOf(P));if(Z)return d(Z);if(nt&&nt.p.distanceTo(J)<22&&performance.now()-nt.t<375){let j=M(J);nt=null,a({x:ti(j.x,-5.5,5.5),z:ti(j.z,-5.3,5.3),height:ti(j.y,.33,8.35),pitch:t.pitch,yaw:t.yaw,d:ti(t.d*.48,1.53,5.6)})}else nt={p:J,t:performance.now()}},s.onwheel=W=>{if(W.preventDefault(),g()||n.size)return;let J=ti(-W.deltaY*(W.deltaMode===1?16:W.deltaMode===2?innerHeight:1)*.0016,-.69,.69),P=_(W);if(J){if(i)return H(Math.exp(J),P);(!U||U.left*J<0||U.p.distanceTo(P)>42)&&(x(),U={p:P,left:0,last:performance.now(),dest:J>0?M(P):Li(0,3.14,0)}),U.left=ti(U.left+J,-2,2),r()}},s.onkeydown=W=>{if(g())return;if(W.key==="Home")return o("all",2,!0);if(W.key==="+"||W.key==="=")return H(1.25);if(W.key==="-")return H(.8);if(!W.key.startsWith("Arrow"))return;x(),W.preventDefault();let J=+(W.key==="ArrowRight")-+(W.key==="ArrowLeft"),P=+(W.key==="ArrowUp")-+(W.key==="ArrowDown");if(W.shiftKey)return V(J*52,P*52);t.yaw+=J*.13,W.altKey||et?(t.pitch+=P*.08,X()):z(P*92)},tn("plus").onclick=()=>H(1.24),tn("minus").onclick=()=>H(1/1.24),tn("reset").onclick=()=>o("all",2,!0),{tick:k,cancel:B,get active(){return!!U||C.active}}}var kr=2*Math.PI;function Rf({scene:i,buds:t,trunk:e,radial:n,R:s,reduced:r}){let o=[];for(let I=0;I<5;I++){let X=new cs(.048,7).scale(.71,1,1).translate(0,.046,0).rotateX(.31).rotateZ(I*kr/5);o.push(X)}o.push(new cs(.022,7).translate(0,0,.014));let a=oi(o),c=new In(a,new je({side:Me,emissive:3744797}),1300),l=new Be;for(let I=0;I<1300;I++){let X=t[Math.floor(I/4)*173%t.length];l.position.copy(X).add(n(s(0,kr),s(.09,.33),s(.19,.396))),l.rotation.set(s(-1.45,.4),Math.atan2(X.x,X.z)+s(-1.55,1.55),s(0,kr)),l.scale.setScalar(s(.55,1.22)),l.updateMatrix(),c.setMatrixAt(I,l.matrix),c.setColorAt(I,new Ft([16775657,16110519,16771806,15059377][I%4]))}c.computeBoundingSphere(),i.add(c);let d=document.createElement("canvas");d.width=d.height=64;let p=d.getContext("2d"),m=p.createRadialGradient(32,32,0,32,32,32);for(let[I,X]of[[0,"#fffbe0"],[.16,"#ffd479e6"],[.42,"#ff9c3878"],[1,"#ff7a2000"]])m.addColorStop(I,X);p.fillStyle=m,p.fillRect(0,0,64,64);let f=new qe(d),x=new Te,g=new Float32Array(330);for(let I=0;I<g.length;I+=3)n(s(0,kr),s(.86,3.83),s(.2,2.25)).toArray(g,I);x.setAttribute("position",new Xe(g.slice(),3));let h=new vo(x,new br({size:.112,map:f,transparent:!0,depthWrite:!1,blending:ds}));i.add(h);let u=[];for(let I=0;I<7;I++){let X=[];for(let z=1;z<=27;z++){let et=z/40,mt=e.getPointAt(et),lt=.078+(.71-.078)*(1-et)**1.24;X.push(mt.add(n(I*kr/7+et*4+.08*Math.sin(21*et+I),lt*1.024)))}let V=new On(new on(X),74,.008,4,!1),H=V.attributes.uv;for(let z=0;z<H.count;z++)H.setX(z,H.getX(z)+I*.29);u.push(V)}let v=new he(oi(u),new Sn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying float v; void main(){v=uv.x; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uTime; varying float v; void main(){float p=fract(v-uTime*.16);gl_FragColor=vec4(1.,.82,.43,.12+.82*pow(p,6.));}"}));i.add(v);let y=new Je,_=[],b=new je({color:5928795,side:Me}),w=new nn(1,9,4);for(let I=0;I<12;I++){let X=I*kr/12;_.push(w.clone().scale(.049,.118,.026).rotateX(I%2?.55:1).translate(0,.095,.074).rotateY(X))}let E=oi(_),T=new je({color:16768960,emissive:15372090,emissiveIntensity:.68}),S=new Rs(.22,.132,.066,18),M=new as({map:f,blending:ds,transparent:!0,depthWrite:!1}),C=[];for(let I=0;I<9;I++){let X=[-.19,-1.17,-1.77,.19,1.28,1.96,2.59,3.2,3.95][I],V=new Je,H=new he(E,T),z=new he(S,b),et=new Cs(M.clone());et.position.y=.18,et.scale.setScalar(.54),V.add(H,z,et),V.position.copy(n(X,4.28,.154)),V.position.z*=.812,V.scale.setScalar(.76+I%3*.1),y.add(V),C.push(et)}i.add(y);let U=0,N=!1,B=0,k=0;function D(I,X){k=U,U=I,N=X,B=performance.now(),h.visible=I>=500,v.visible=I>=1e3,y.visible=I>=2e3,c.count=I>=5e3?1300:I>=100?152:0,c.visible=!!c.count,h.material.opacity=N?.93:.59,F(B+950)}function F(I){let X=Math.max(0,(I-B)/1e3);if(h.visible){let V=x.attributes.position;for(let H=0;H<g.length;H+=3){let z=H+I*63e-5;V.setXYZ(H/3,g[H]+.21*Math.cos(z),g[H+1]+.16*Math.sin(z*1.71),g[H+2]+.16*Math.sin(z))}V.needsUpdate=!0}if(v.material.uniforms.uTime.value=I*.001,y.visible)for(let V=0;V<C.length;V++){let H=k>=2e3||r?1:Ie.smoothstep(X-V*.112,0,.53);C[V].material.opacity=H*(N?.94:.69)*(.91+.09*Math.sin(V+I*.002))}if(!r&&U>k&&U>=100){let V=k>=100?152:0,H=U>=5e3?1300:152;c.count=Math.floor(V+(H-V)*Ie.smoothstep(X,0,1.35))}}return{set:D,tick:F,active:I=>!r&&(U>=500||U>=100&&I-B<1400)}}var Vr=(...i)=>new O(...i),Ko=Math.PI*2,xs=i=>Math.min(1,Math.max(0,i)),jo=i=>i*i*(3-2*i);function If(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new qe(e);return n.colorSpace=ke,n}function Pf({scene:i,camera:t,personal:e,mine:n,cam:s,angle:r,radius:o,radial:a,done:c,renderer:l}){let d=new Je,p=new Je;e.add(d),d.add(p);let m=n.end,f=n.s;n.rope.visible=!1;let x=n.mesh;p.add(x),x.position.set(0,-.038,.053),x.scale.set(.86,.85,1),x.rotation.set(0,0,0);let g=new wr;g.moveTo(-.435,-.41),g.quadraticCurveTo(-.435,-.5,-.345,-.5),g.lineTo(.345,-.5),g.quadraticCurveTo(.435,-.5,.435,-.41),g.lineTo(.435,.287),g.quadraticCurveTo(.435,.344,.39,.362),g.lineTo(.079,.499),g.quadraticCurveTo(0,.53,-.079,.499),g.lineTo(-.39,.362),g.quadraticCurveTo(-.435,.344,-.435,.287),g.closePath();let h=new Ps;h.absarc(0,.403,.038,0,Ko,!0),g.holes.push(h);let u=If(512,W=>{W.fillStyle="#c38851",W.fillRect(0,0,512,512);for(let J=0;J<420;J++){W.strokeStyle=J%4?"#5031192a":"#f6dc9899",W.lineWidth=.5+J%5*.46,W.beginPath();for(let P=0;P<=512;P+=5)W.lineTo(J*1.27+5*Math.sin(P*.037+J*.08)+2*Math.sin(P*.07+J*.1),P);W.stroke()}});u.wrapS=u.wrapT=xn;let v=new he(new Po(g,{depth:.053,bevelSize:.013,bevelThickness:.012,bevelSegments:3}).translate(0,0,-.0265),new Ke({map:u,roughness:.74,emissive:3415307}));p.add(v);let y=new he(new Ei(.042,.007,6,24),new dn({color:15384440}));y.position.set(0,.403,.045),p.add(y);let _=n.v.clone(),b=new bn().setFromEuler(new un(0,n.yaw,n.tilt,"YXZ")),w=r(_),E=a(w,1),T=a(w+Math.PI/2,1);function S(){d.position.copy(_),d.quaternion.copy(b),d.scale.setScalar(f)}S();let M=new Je;e.add(M);let C=Vr(0,.404,.051).multiplyScalar(f).applyQuaternion(b).add(_),U=new je({color:11876646,emissive:4393223}),N=[C,C.clone().lerp(m,.65).addScaledVector(E,.023)];for(let W=0;W<=20;W++){let J=W/20;N.push(m.clone().addScaledVector(E,.039*Math.cos(J*Ko*1.94)).addScaledVector(T,.04*(J-.5)).add(Vr(0,.048*Math.sin(J*Ko*1.94),0)))}let B=m.clone().addScaledVector(E,.055);N.push(B);for(let W of[-1,1])for(let J=1;J<=10;J++){let P=J/10;N.push(B.clone().addScaledVector(T,W*.071*Math.sin(P*Math.PI)).add(Vr(0,.023*Math.sin(P*Ko)+.019*Math.sin(P*Math.PI),0)))}N.push(B.clone().addScaledVector(T,.028).add(Vr(0,-.063,0)),B.clone().addScaledVector(T,.056).add(Vr(0,-.12,0)));let k=new On(new on(N),126,.007,6,!1);M.add(new he(k,U));let D=If(256,W=>{let J=W.createRadialGradient(128,128,0,128,128,128);J.addColorStop(0,"#ffda7200"),J.addColorStop(.36,"#ffda7244"),J.addColorStop(.54,"#ffd785c9"),J.addColorStop(.8,"#ffcc5c35"),J.addColorStop(1,"#ffbc5500"),W.fillStyle=J,W.fillRect(0,0,256,256)}),F=new Cs(new as({map:D,blending:ds,transparent:!0,depthWrite:!1}));F.position.copy(_).addScaledVector(E,.018),e.add(F);let I=new he(new Ei(.699,.007,6,96),new dn({color:16768640,transparent:!0,depthWrite:!1}));I.position.z=.02,p.add(I);let X=new nn(1,8,5),V=new In(X,new dn({side:Me}),34),H=new Be;for(let W=0;W<V.count;W++)V.setColorAt(W,new Ft([16774623,16765374,15643793,16770251,16760749][W%5]));V.frustumCulled=!1,e.add(V);let z=document.querySelector("#ceremony"),et=z.querySelector("span"),mt=4480,lt=null;function q(){V.visible=F.visible=I.visible=!1,z.hidden=!0,x.material.depthTest=!0}q();function $(W){let J={x:_.x,z:_.z,yaw:s.yaw+Math.atan2(Math.sin(w-s.yaw),Math.cos(w-s.yaw)),height:_.y+.047,pitch:.036,d:Math.max(f*4.6,f*3.82/t.aspect)};lt={at:performance.now(),from:{...s},target:J},e.visible=!0,M.visible=!1,z.hidden=!1,et.textContent="\u5FC3\u613F\u5347\u8D77",document.body.classList.add("tying"),l.shadowMap.needsUpdate=!0,W&&nt()}function nt(){lt&&(Object.assign(s,lt.target),lt=null,S(),M.visible=!0,k.setDrawRange(0,1/0),q(),document.body.classList.remove("tying"),l.shadowMap.needsUpdate=!0,c())}function ft(W){if(!lt)return;let J=W-lt.at;if(J>=mt){nt();return}let P=jo(xs((J-540)/1840));for(let Z of Object.keys(lt.from))s[Z]=Ie.lerp(lt.from[Z],lt.target[Z],P);s.yaw+=Math.sin(P*Math.PI)*.175,s.pitch+=Math.sin(P*Math.PI)*.045}function dt(W){if(!lt)return;let J=W-lt.at,P=jo(xs(J/900)),Z=jo(xs((J-920)/1520)),j=t.worldToLocal(_.clone()),it=jo(xs((J-1850)/590)),ot=Ie.lerp(.87,Math.max(.55,-j.z),it),vt=Vr(ot*.048*Math.sin(Z*Ko),ot*(-.045+.139*P-.086*Z),-ot);d.position.copy(t.localToWorld(vt.lerp(j,it))),d.scale.setScalar(Ie.lerp(.178*ot*Math.min(1,t.aspect*1.65)*(.75+.25*P),f,it)),d.quaternion.copy(t.quaternion).slerp(b,Z),d.rotateY((1-Z)*.36*Math.sin(J*.0036)),d.rotateZ((1-Z)*.11*Math.sin(J*.006));let pt=xs((J-2380)/840);M.visible=pt>0,k.setDrawRange(0,36*Math.floor(126*jo(pt))),et.textContent=J<780?"\u5FC3\u613F\u5347\u8D77":J<2380?"\u98DE\u5411\u679D\u5934":J<3210?"\u7CFB\u4E0A\u7EA2\u7EF3":"\u613F\u6709\u6240\u5F52";let _t=xs((J-3e3)/1450),Ht=xs((J-3350)/1120);if(V.visible=_t>0,V.visible){for(let Yt=0;Yt<V.count;Yt++){let L=xs(_t*1.28-Yt%6*.046),A=Yt*2.399,tt=.056+(.3+Yt%11*.041)*(1-(1-L)**2);H.position.copy(_).addScaledVector(T,Math.cos(A)*tt+.085*L*L).addScaledVector(E,Math.sin(A*4)*tt*.54+.098),H.position.y+=Math.sin(A)*tt*.72+.34*L-.57*L*L,H.rotation.set(A+L*7,L*4,A*.83-L*4),H.scale.set(.014,.034,.005).multiplyScalar(Math.sin(Math.PI*L)**.6),H.updateMatrix(),V.setMatrixAt(Yt,H.matrix)}V.instanceMatrix.needsUpdate=!0}I.visible=F.visible=Ht>0,I.material.opacity=.86*Math.sin(Ht*Math.PI),I.scale.setScalar(.82+.37*Ht),F.material.opacity=.43*Math.sin(Ht*Math.PI),F.scale.setScalar(f*(1.92+Ht*.78))}return{begin:$,finish:nt,before:ft,after:dt,get busy(){return!!lt}}}function Df({scene:i,reduced:t}){let n=new Bn(1,1),s=new dn({side:Me,transparent:!0,opacity:.82,depthWrite:!1}),r=new In(n,s,64);r.frustumCulled=!1,r.visible=!1,i.add(r);let o=61907,a=(g=0,h=1)=>g+(h-g)*((o=o*16807%2147483647)/2147483647),c=Array.from({length:64},()=>({a:a(0,Math.PI*2),r:a(1.1,4.9),y0:a(1,7.6),vy:a(.18,.42),sway:a(.35,.95),phase:a(0,Math.PI*2),size:a(.048,.092),spin:a(.7,2.1)*(a()>.5?1:-1)})),l=new Be,d=new Ft,p=[[16770795,16765404,16774633,16303055],[],[14393416,13069364,15252571,12081192],[16777215,15660538,14937847,16383231]],m=0;function f(g){m=g;let h=p[g]||[];if(r.visible=!t&&h.length>0,!!r.visible){for(let u=0;u<64;u++)d.setHex(h[u%h.length]),r.setColorAt(u,d);r.instanceColor&&(r.instanceColor.needsUpdate=!0),s.opacity=g===3?.88:.8,x(performance.now())}}function x(g){if(!r.visible||t)return;let h=g*.001,u=m===3,v=u?.72:m===2?.95:.68;for(let y=0;y<64;y++){let _=c[y],w=7.6-(7.6-_.y0+h*_.vy*v)%6.9,E=_.a+h*.08*(y%2?1:-1),T=_.r+Math.sin(h*_.sway+_.phase)*.38;l.position.set(T*Math.sin(E),w,T*Math.cos(E)),u?(l.rotation.set(h*.4+_.phase,h*.6,_.phase),l.scale.set(_.size*.72,_.size*.72,1)):m===2?(l.rotation.set(h*_.spin,h*_.spin*.7+_.phase,Math.sin(h*2+_.phase)*.8),l.scale.set(_.size*1.15,_.size*.62,1)):(l.rotation.set(h*_.spin*.6+_.phase,h*.5,Math.cos(h*1.7+_.phase)*.9),l.scale.set(_.size*.85,_.size*.58,1)),l.updateMatrix(),r.setMatrixAt(y,l.matrix)}r.instanceMatrix.needsUpdate=!0}return{setSeason:f,tick:x}}var qs=(...i)=>new O(...i),kh=2*Math.PI,Lf=2e3;function Gr(i,t,{goldRim:e=!1,size:n=256}={}){let s=n/2,r=n*.44,o=n*.375;i.clearRect(0,0,n,n),i.save(),i.fillStyle=e?"#fff7e2":"#fcf8ee",i.beginPath();for(let a=0;a<=48;a++){let c=a/48*kh,l=1+.018*Math.sin(c*6+.4)+.012*Math.cos(c*11),d=s+Math.cos(c)*r*l,p=s+Math.sin(c)*r*l;a===0?i.moveTo(d,p):i.lineTo(d,p)}if(i.closePath(),i.fill(),i.lineWidth=Math.max(2,n*.014),i.strokeStyle=e?"#d6a446":"#c9b794",i.stroke(),i.beginPath(),i.arc(s,s,o,0,kh),i.closePath(),i.clip(),t&&t.naturalWidth>0){let a=t.naturalWidth,c=t.naturalHeight,l=Math.min(a,c),d=(a-l)/2,p=(c-l)/2;i.drawImage(t,d,p,l,l,s-o,s-o,o*2,o*2)}else i.fillStyle="#eadfc8",i.fillRect(0,0,n,n);i.restore(),e&&(i.save(),i.beginPath(),i.arc(s,s,o+n*.01,0,kh),i.lineWidth=Math.max(2.5,n*.018),i.strokeStyle="#dfb152",i.stroke(),i.restore())}function Uf({surfaces:i,seats:t,scene:e,sheetTex:n,sheet:s,tiles:r,ink:o,personal:a,angle:c,radial:l,camera:d,timber:p,render:m}){let f=310844616,x=(ht=0,Et=1)=>ht+(Et-ht)*((f=f*16807%2147483647)/2147483647),g=qs(0,1,0),h=new Be,u=t.map((ht,Et)=>{let Zt=c(ht),jt=x(-.245,.245),le=ht.size,ie=Zt+x(-.26,.26),fe=ht.clone().add(qs(-Math.sin(jt)*.32*le,.32*le,0).applyAxisAngle(qs(0,1,0),ie)).add(l(ie,.009));return{slot:Et,v:ht.clone(),yaw:ie,tilt:jt,s:le,pin:fe,end:ht.hook.clone(),yard:!!ht.yard}}),v=new Set,y=ht=>[ht.x,ht.y,ht.z].map(Et=>Math.round(Et*10)).join("/"),_=i.filter((ht,Et)=>Et%2===0&&Math.hypot(ht.x,ht.z)>1.13);for(let ht=_.length-1;ht>0;ht--){let Et=Math.floor(x(0,ht+1));[_[ht],_[Et]]=[_[Et],_[ht]]}let b=0,w=Lf+1;for(let ht=u.length;ht<w;ht++){let Et,Zt,jt,le;for(let Le=0;Le<24;Le++){Zt=_[b++%_.length],jt=c(Zt),le=x(.11,.195),Et=Zt.clone().add(l(jt,.06,-x(.12,.31)));let xe=y(Et);if(!(v.has(xe)||Et.y<2.22||Et.distanceToSquared(u[0].v)<.45)){v.add(xe);break}}let ie=jt+x(-.38,.38),fe=x(-.36,.36);u.push({slot:ht,v:Et,yaw:ie,tilt:fe,s:le,pin:Et.clone().add(qs(0,le*.29,0)),end:Zt.clone(),yard:!1})}let E=16,T=128,S=E*E,M=256,C=4,U=25e3,N=null,B=null,k=new ri(new Uint8Array(4),1,1,Xn);k.needsUpdate=!0;let D=null,F=null,I=null;function X(){if(N)return;N=document.createElement("canvas"),N.width=N.height=E*T,B=N.getContext("2d");let ht=new qe(N);ht.colorSpace=ke,ht.anisotropy=4,k.dispose(),k=ht,D&&(D.uniforms.customTex.value=k),F=document.createElement("canvas"),F.width=F.height=T,I=F.getContext("2d")}let V=new Map,H=new Map,z=new Map,et=new Map,mt=new Map,lt=new Map,q=0,$=new Bn(1,1),nt=new Ai(new Float32Array(w*2),2),ft=new Ai(new Float32Array(w),1),dt=new Ai(new Float32Array(w),1);$.setAttribute("tileOffset",nt),$.setAttribute("customCell",ft),$.setAttribute("isGold",dt);let W=new dn({map:n,side:Me,alphaTest:.42,alphaToCoverage:!0});W.onBeforeCompile=ht=>{D=ht,ht.uniforms.customTex={value:k},ht.vertexShader=`attribute vec2 tileOffset; attribute float customCell, isGold; varying vec2 vCustomUv; varying float vHasCustom, vGold, vSize;
`+ht.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
           vMapUv = (uv + tileOffset) / 6.0;
           vHasCustom = step(-0.5, customCell);
           float cc = max(customCell, 0.0);
           float cx = mod(cc, ${E}.0);
           float cy = ${E-1}.0 - floor(cc / ${E}.0);
           vCustomUv = (uv + vec2(cx, cy)) / ${E}.0;
           vGold = isGold;`).replace("#include <project_vertex>",`#include <project_vertex>
           vSize = length(instanceMatrix[0].xyz) / max(.1, -mvPosition.z);`),ht.fragmentShader=`uniform sampler2D customTex; varying vec2 vCustomUv; varying float vHasCustom, vGold, vSize;
`+ht.fragmentShader.replace("#include <map_fragment>",`vec4 inkColor = vHasCustom > 0.5 ? texture2D(customTex, vCustomUv) : texture2D(map, vMapUv);
         float closeUp = smoothstep(.024, .068, vSize);
         float paperRim = closeUp * (1. - smoothstep(.44, .86, inkColor.a));
         vec3 rimCol = vGold > 0.5 ? vec3(.95, .79, .42) : vec3(.96, .90, .78);
         inkColor.rgb = mix(inkColor.rgb, rimCol, paperRim * (vGold > 0.5 ? .72 : .42));
         inkColor.rgb *= mix(.76, 1., smoothstep(.007, .032, vSize));
         diffuseColor *= inkColor;`)};let J=new In($,W,w),P=new In(new Ti,new je({color:9057318}),w),Z=new In(new ls(1,0),new je({color:11021856}),w),j=new In(new ls(1,0),new je({color:14263361,emissive:4927238,emissiveIntensity:.35}),w);J.count=P.count=Z.count=j.count=0,e.add(J,P,Z,j);let it=document.createElement("canvas");it.width=it.height=256;let ot=it.getContext("2d"),vt=new qe(it);vt.colorSpace=ke;let pt=new dn({map:vt,side:Me,alphaTest:.42,alphaToCoverage:!0}),_t=new Bn(1,1),Ht=[],Yt=[],L=null,A=u[0],tt=!0,at="",gt=new Map,ut=new be,Vt=qs(),wt=new Hi,kt=qs(),Wt=new Rn;function Mt(ht,Et){z.has(ht)&&z.delete(ht),z.set(ht,Et),z.size>M&&z.delete(z.keys().next().value)}function Pt(ht){let Et=performance.now();if(H.has(ht)){let ie=H.get(ht),fe=V.get(ie);return fe&&(fe.lastUsed=Et),ie}if(V.size<S){for(let ie=0;ie<S;ie++)if(!V.has(ie))return V.set(ie,{url:ht,lastUsed:Et}),H.set(ht,ie),ie}let Zt=-1,jt=1/0;for(let[ie,fe]of V.entries()){let Le=lt.has(fe.url),xe=fe.lastUsed+(Le?1e12:0);xe<jt&&(jt=xe,Zt=ie)}if(Zt<0)return-1;let le=V.get(Zt);if(le){H.delete(le.url);let ie=lt.get(le.url);if(ie){for(let fe of ie)ft.setX(fe,-1);ft.needsUpdate=!0}}return V.set(Zt,{url:ht,lastUsed:Et}),H.set(ht,Zt),Zt}function ne(ht,Et){X();let Zt=Pt(ht);if(Zt<0)return-1;let jt=Zt%E*T,le=Math.floor(Zt/E)*T;Gr(I,Et,{goldRim:!0,size:T}),B.clearRect(jt,le,T,T),B.drawImage(F,jt,le),k.needsUpdate=!0;let ie=lt.get(ht);if(ie&&ie.length){for(let fe of ie)ft.setX(fe,Zt);ft.needsUpdate=!0,m()}return Zt}function $t(ht,{priority:Et=!1,onReady:Zt=null}={}){if(!ht)return!1;let jt=z.get(ht);if(jt&&jt.complete&&jt.naturalWidth>0){if(Mt(ht,jt),lt.has(ht)&&!H.has(ht))ne(ht,jt);else if(H.has(ht)){let Le=V.get(H.get(ht));Le&&(Le.lastUsed=performance.now())}return Zt&&Zt(jt),!0}let le=mt.get(ht);if(!Et&&le&&performance.now()-le<U)return!1;if(et.has(ht))return Zt&&et.get(ht).add(Zt),!0;if(!Et&&q>=C)return!1;let ie=new Set;Zt&&ie.add(Zt),et.set(ht,ie),q+=1;let fe=new Image;return fe.decoding="async",fe.onload=()=>{q=Math.max(0,q-1);let Le=et.get(ht);if(et.delete(ht),fe.naturalWidth>0&&(mt.delete(ht),Mt(ht,fe),lt.has(ht)&&ne(ht,fe),Le))for(let xe of Le)xe(fe)},fe.onerror=()=>{q=Math.max(0,q-1),et.delete(ht),mt.set(ht,performance.now())},fe.src=ht,!0}function It(ht,Et="all",Zt=20){if(!Yt.length||!ht)return;let jt=performance.now(),le=Et==="branch"||Zt<=14.5,ie=le?15.5*15.5:676,fe=le?160:36,Le=[];for(let pe=0;pe<Yt.length;pe++){let Ve=Yt[pe],He=ht.distanceToSquared(Ve.v);He<=ie&&Le.push({w:Ve,distSq:He})}if(!Le.length)return;Le.sort((pe,Ve)=>pe.distSq-Ve.distSq);let xe=Math.min(Le.length,fe),ae=!1;for(let pe=0;pe<xe;pe++){let{w:Ve}=Le[pe],He=Ve.avatar_url;if(!He)continue;if(H.has(He)){let ve=H.get(He),_n=V.get(ve);_n&&(_n.lastUsed=jt),ft.getX(Ve._instIdx)!==ve&&(ft.setX(Ve._instIdx,ve),ae=!0);continue}let oe=z.get(He);if(oe&&oe.complete&&oe.naturalWidth>0){ne(He,oe);continue}if(q>=C)break;$t(He,{priority:!1})}ae&&(ft.needsUpdate=!0,m())}function se(ht,Et){if(!ht||!Et)return;let Zt=Math.max(0,Math.min(35,Number(ht.icon_idx)||0));a.userData.icon=Zt,a.userData.avatarUrl=ht.avatar_mode==="huya"&&ht.avatar_url?ht.avatar_url:"",ht.avatar_mode==="huya"&&ht.avatar_url?(Et.geometry=r[Zt],Et.material=o,$t(ht.avatar_url,{priority:!0,onReady:jt=>{a.userData.avatarUrl===ht.avatar_url&&(Gr(ot,jt,{goldRim:!0,size:256}),vt.needsUpdate=!0,Et.geometry=_t,Et.material=pt,m())}})):(Et.geometry=r[Zt],Et.material=o)}function Y(ht,Et,Zt){L=Et||null;let jt=L?L.id:null,le=(ht||[]).filter(ae=>ae.id!==jt);Ht=[],Yt=[],lt=new Map;let ie=0,fe=0,Le=new Ft(16777215),xe=new Ft(16775398);for(let ae=0;ae<le.length&&ae<w-1;ae++){let pe=le[ae],Ve=Number.isFinite(Number(pe.local_slot))?Number(pe.local_slot):(Number(pe.slot_index)||ae)%Lf,He=Math.max(1,Math.min(u.length-1,Ve+1)),oe=u[He],ve={...pe,v:oe.v,yaw:oe.yaw,tilt:oe.tilt,s:oe.s,pin:oe.pin,end:oe.end,_instIdx:ae};Ht.push(ve),h.position.copy(oe.v),h.rotation.set(0,oe.yaw,oe.tilt,"YXZ"),h.scale.set(oe.s,oe.s,1),h.updateMatrix(),J.setMatrixAt(ae,h.matrix);let _n=pe.tier==="huya"||pe.tier==="official";J.setColorAt(ae,_n?xe:Le);let cn=Math.max(0,Math.min(35,Number(pe.icon_idx)||0));nt.setXY(ae,cn%6,5-Math.floor(cn/6)),dt.setX(ae,_n?1:0);let Oe=-1;if(pe.avatar_mode==="huya"&&pe.avatar_url&&(Yt.push(ve),lt.has(pe.avatar_url)||lt.set(pe.avatar_url,[]),lt.get(pe.avatar_url).push(ae),H.has(pe.avatar_url))){Oe=H.get(pe.avatar_url);let R=V.get(Oe);R&&(R.lastUsed=performance.now())}ft.setX(ae,Oe);let en=oe.pin.clone().sub(oe.end),ui=ae<40?.011:.007;h.position.copy(oe.pin).lerp(oe.end,.5),h.scale.set(ui,en.length(),ui),h.quaternion.setFromUnitVectors(g,en.normalize()),h.updateMatrix(),P.setMatrixAt(ae,h.matrix),h.position.copy(oe.pin),h.rotation.set(0,oe.yaw,oe.tilt,"YXZ"),h.scale.set(.017,.026,.017),h.updateMatrix(),_n?j.setMatrixAt(fe++,h.matrix):Z.setMatrixAt(ie++,h.matrix)}J.count=P.count=Ht.length,Z.count=ie,j.count=fe,J.instanceMatrix.needsUpdate=!0,J.instanceColor&&(J.instanceColor.needsUpdate=!0),P.instanceMatrix.needsUpdate=!0,Z.instanceMatrix.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0,nt.needsUpdate=!0,ft.needsUpdate=!0,dt.needsUpdate=!0;for(let ae of[J,P,Z,j])ae.computeBoundingSphere();L&&(L={...L,v:A.v,yaw:A.yaw,tilt:A.tilt,s:A.s,pin:A.pin,end:A.end,isPersonal:!0},se(L,Zt)),tt=!0}function Tt(ht,Et){Et.clearRect(0,0,256,256);let Zt=Math.max(0,Math.min(35,Number(ht&&ht.icon_idx)||0)),jt=()=>{Et.drawImage(s,Zt%6*256,Math.floor(Zt/6)*256,256,256,0,0,256,256)};if(ht&&ht.avatar_mode==="huya"&&ht.avatar_url){let le=z.get(ht.avatar_url);if(le&&le.complete&&le.naturalWidth>0){Gr(Et,le,{goldRim:!0,size:256});return}jt(),$t(ht.avatar_url,{priority:!0,onReady:ie=>{Gr(Et,ie,{goldRim:!0,size:256})}});return}jt()}let At=64,Ot=At*6,St=null;function xt(){if(St)return St;let ht=document.createElement("canvas");ht.width=ht.height=Ot;let Et=ht.getContext("2d");Et.drawImage(s,0,0,s.width,s.height,0,0,Ot,Ot);let Zt=Et.getImageData(0,0,Ot,Ot).data,jt=new Uint8Array(Ot*Ot);for(let le=0,ie=3;le<jt.length;le++,ie+=4)jt[le]=Zt[ie];return St=jt,jt}function qt(){return L?[L,...Ht]:Ht}function Ut(ht){let Et=d.matrixWorld.elements.join(",")+"/"+innerWidth+"/"+innerHeight,Zt=qt();if(tt||Et!==at){gt.clear(),at=Et,tt=!1,ut.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);let xe=innerHeight*d.projectionMatrix.elements[5]*.5;for(let ae of Zt){let pe=ae.v;if(Vt.copy(pe).applyMatrix4(ut),Vt.z>1||Vt.z<0||Math.abs(Vt.x)>1.3||Math.abs(Vt.y)>1.3)continue;let Ve=(1+Vt.x)*innerWidth*.5,He=(1-Vt.y)*innerHeight*.5,oe=d.position.distanceTo(pe),ve=Math.min(innerHeight*.66,Math.max(22,xe*ae.s*.85/oe)),_n={w:ae,x:Ve,y:He,depth:oe,r:ve};for(let cn=Math.floor((Ve-ve)/64);cn<=Math.floor((Ve+ve)/64);cn++)for(let Oe=Math.floor((He-ve)/64);Oe<=Math.floor((He+ve)/64);Oe++){let en=Oe*4096+cn;gt.has(en)||gt.set(en,[]),gt.get(en).push(_n)}}}let jt=ht.clientX,le=ht.clientY,ie=gt.get(Math.floor(le/64)*4096+Math.floor(jt/64));if(!ie)return null;wt.setFromCamera({x:2*jt/innerWidth-1,y:1-2*le/innerHeight},d);let fe=null,Le=1/0;for(let{w:xe,x:ae,y:pe,depth:Ve,r:He}of ie){let oe=Math.hypot(ae-jt,pe-le);if(oe>He)continue;let ve=Math.sin(xe.yaw),_n=Math.cos(xe.yaw);if(Wt.setFromNormalAndCoplanarPoint(qs(ve,0,_n),xe.v),!wt.ray.intersectPlane(Wt,kt))continue;kt.sub(xe.v);let cn=(kt.x*_n-kt.z*ve)/xe.s,Oe=kt.y/xe.s,en=Math.cos(xe.tilt),ui=Math.sin(xe.tilt),R=.5+cn*en+Oe*ui,K=.5+cn*ui-Oe*en,st=Math.max(0,Math.min(35,Number(xe.icon_idx)||0)),rt=xt(),Q=Math.floor(R*At)+st%6*At+(Math.floor(K*At)+Math.floor(st/6)*At)*Ot,yt=xe.avatar_mode==="huya"&&xe.avatar_url?Math.hypot(R-.5,K-.5)<.46:R>=0&&K>=0&&R<1&&K<1&&rt[Q]>109;if(!yt&&oe>(ht.pointerType==="touch"?20:8))continue;let Rt=yt?Ve:100+oe+Ve*.07;Rt<Le&&(fe=xe,Le=Rt)}return fe&&ht.type==="pointerup"&&(wt.set(d.position,kt.subVectors(fe.v,d.position).normalize()),wt.far=d.position.distanceTo(fe.v)-.14,wt.intersectObject(p).length)?null:fe}return{setWishes:Y,pumpVisibleAvatars:It,previewPortrait:Tt,lookup:Ut,allActiveWishes:qt,get personalWish(){return L},material:W,personalPhotoMat:pt,get drawn(){return J.count+(a.visible?1:0)},get atlasUsed(){return V.size}}}var Bt=i=>document.querySelector(i),Ln=(...i)=>new O(...i),Vh=i=>new Ft(i),rb=2*Math.PI,Gh=Ie.clamp,Nf=["\u4E07\u4E8B\u80DC\u610F","\u5E73\u5B89\u559C\u4E50","\u5FC3\u60F3\u4E8B\u6210","\u5C71\u6D77\u76F8\u9022","\u6240\u613F\u7686\u6210","\u4E00\u5207\u987A\u5229","\u5C81\u5C81\u5E38\u5B89","\u597D\u4E8B\u53D1\u751F"],rl=27139,ei=(i=0,t=1)=>i+(t-i)*((rl=rl*16807%2147483647)/2147483647),r1=i=>i[Math.floor(Math.random()*i.length)],hi=(i,t,e=0)=>Ln(t*Math.sin(i),e,t*Math.cos(i));function Ff(){let i=new Date(Date.now()+288e5);return{year:i.getUTCFullYear(),month:i.getUTCMonth()+1,hour:i.getUTCHours()}}function o1(i){return i>=3&&i<=5?0:i>=6&&i<=8?1:i>=9&&i<=11?2:3}function Bf(i){try{let t=localStorage.getItem("nn-home-theme");if(t==="dark")return 3;if(t==="light")return 1}catch{}return i>=5&&i<=8?0:i>=9&&i<=16?1:i>=17&&i<=19?2:3}async function a1(){window.NNMemberUI&&typeof window.NNMemberUI.init=="function"&&window.NNMemberUI.init({mount:"#memberNavSlot"});let i=Bt("#wtChromeTop"),t=()=>{if(!i)return;let G=Math.ceil(i.getBoundingClientRect().height);document.body.style.setProperty("--wt-top",`${Math.max(44,G)}px`)};t(),typeof ResizeObserver=="function"&&i&&new ResizeObserver(t).observe(i);let e=Bt("#atlas");e.complete||await new Promise((G,ct)=>{e.onload=G,e.onerror=()=>ct(new Error("\u5934\u50CF\u56FE\u96C6\u52A0\u8F7D\u5931\u8D25"))}),e.decode&&await e.decode().catch(()=>{});let n=new xo,s=new hn(36,1,.045,100),r=Bt("#tree"),o=new nl({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});o.debug.checkShaderErrors=!1;let a=new Fo(16776175,14470083,1.84),c=new Er(16773587,1.76),l=new Er(16774357,.76),d=new Bo(16757852,0,12.5,1.45);c.position.set(-6,10,6),l.position.set(3,4,-6),d.position.set(0,2.35,.55),n.add(a,c,l,d),o.shadowMap.enabled=!0,o.shadowMap.type=sc,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0,c.castShadow=!0,c.target.position.set(0,3.7,0),n.add(c.target);let p=innerWidth<760?1024:1536;c.shadow.mapSize.set(p,p),c.shadow.bias=-24e-5,c.shadow.normalBias=.012,Object.assign(c.shadow.camera,{left:-6.35,right:6.35,bottom:-5.65,top:5.65,near:.1,far:22}),c.shadow.camera.updateProjectionMatrix();let m=(G,ct={})=>new je({color:G,...ct}),f=new So(1,0),x=new Ti,g=new Be,h=new Map;function u(G,ct,Ct,Lt,Nt=Lt,te=Lt,ye=0,Ce=0,ze=0,Xr=16777215){h.has(ct)||h.set(ct,new Map);let ul=h.get(ct);ul.has(G)||ul.set(G,[]),g.position.copy(Ct),g.rotation.set(Ce,ye,ze,"YXZ"),g.scale.set(Lt,Nt,te),g.updateMatrix(),ul.get(G).push([g.matrix.clone(),Vh(Xr)])}function v(G,ct,Ct,Lt,Nt){let te=ct.clone().sub(G),ye=new un().setFromQuaternion(new bn().setFromUnitVectors(Ln(0,1,0),te.clone().normalize()),"YXZ");u(x,Lt,G.clone().lerp(ct,.5),Ct,te.length(),Ct,ye.y,ye.x,ye.z,Nt)}let y=document.createElement("canvas");y.width=y.height=256;let _=y.getContext("2d"),b=_.createImageData(256,256);for(let G=0;G<b.data.length;G+=4){let ct=ei(180,255);b.data.set([ct,ct,ct,255],G)}_.putImageData(b,0,0);let w=new qe(y);w.wrapS=w.wrapT=xn;let E=new Ke({vertexColors:!0,map:w,roughness:.9}),T=m(16777215,{side:Me,vertexColors:!0,map:w}),S=m(16777215,{flatShading:!0,map:w}),M=m(16777215,{map:w,side:Me}),C=[],U=[],N=[],B=[],{timber:k,leaf:D,leaves:F,snow:I,trunk:X,setBarkSeason:V}=Af({gr:y,im:b,bark:E,leafMat:T,branches:C,buds:U,tops:N,surfaces:B,put:u,ball:f,moss:M,mat:m,scene:n,tmp:g}),H=wf(T,M),z=Sf({scene:n,put:u,green:H.green,ball:f});rl=30691025;let et=[];for(let[G,ct]of[[1.47,3.05]]){let Ct;for(let Lt=0;Lt<=Math.ceil(ct*3.28);Lt++){let Nt=hi(G+Lt*.3,4.08,.75);if(Nt.z*=.82,u(x,S,Nt.clone().add(Ln(0,-.21,0)),.078,.701,.069,Lt*.3,0,ei(-.09,.09),6901045),Ct){for(let te of[0,-.25])v(Ct.clone().add(Ln(0,te,0)),Nt.clone().add(Ln(0,te,0)),.055,S,7953219);for(let te of[.18,.5,.84])ei()>.25&&et.push(Ct.clone().lerp(Nt,te))}Ct=Nt}}let mt=document.createElement("canvas");mt.width=mt.height=128;let lt=mt.getContext("2d"),q=lt.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,"#211810ac"),q.addColorStop(.61,"#493a2d66"),q.addColorStop(1,"#453d3300"),lt.fillStyle=q,lt.fillRect(0,0,128,128);let $=new qe(mt),nt=new he(new Bn(13,11),new dn({map:$,transparent:!0,depthWrite:!1}));nt.rotation.x=-Math.PI/2,nt.position.y=-.46,n.add(nt);let ft=m(9453617),dt=m(12863269,{emissive:6625288}),W=m(12486726),J=G=>Math.atan2(G.x,G.z),P=G=>Math.hypot(G.x,G.z),Z=N.filter(G=>P(G)>1.1).sort((G,ct)=>P(ct)-P(G)),j=[];for(let G of Z){let ct=J(G),Ct=P(G);if(j.some(ze=>Math.abs(ze.y-G.y)<.285&&Math.abs(Math.sin((J(ze)-ct)*.5))*Ct*2<.285&&P(ze)>Ct+.6)||ei()<.09+.08*Math.cos(G.y*6+ct*9))continue;let Lt=G.clone().add(hi(ct,.12,-ei(.165,.385))),Nt=ei(.202,.389)*(ei()<.112?1.32:1);if(j.some(ze=>ze.distanceTo(Lt)<.42*(ze.size+Nt)+.014||Math.hypot(ze.y-Lt.y,Math.sin((J(ze)-ct)/2)*Ct*2)<(ze.size+Nt)*.336))continue;let te=0,ye=Math.sin(ct),Ce=Math.cos(ct);for(let ze of B)Math.abs(ze.y-Lt.y)>.17+Nt*.42||Math.abs(ze.x*Ce-ze.z*ye)>.15+Nt*.43||(te=Math.max(te,ze.x*ye+ze.z*Ce-Ct+.085));te>.7||(Lt.add(hi(ct,Math.max(0,te-.066))),Lt.size=Nt,Lt.hook=G,j.push(Lt))}j.sort((G,ct)=>Math.hypot(G.x+.79,G.y-3.67)-G.z*.85-(Math.hypot(ct.x+.79,ct.y-3.67)-ct.z*.85));for(let G of et){let ct=G.clone().add(hi(J(G),.084,-ei(.143,.253)));ct.hook=G,ct.size=ei(.205,.319),ct.yard=!0,j.push(ct)}let it=[[11,228,430,624,827,1031,1237],[8,228,426,624,827,1025,1240],[11,219,421,621,824,1034,1240],[12,214,434,614,829,1032,1244],[11,212,430,624,821,1029,1242],[11,217,420,618,823,1035,1243]],ot=[10,222,435,637,842,1041,1246],vt=[],pt=document.createElement("canvas");pt.width=pt.height=1536;let _t=pt.getContext("2d");for(let G=0;G<36;G++){let ct=G%6,Ct=Math.floor(G/6),Lt=it[Ct],Nt=ot;_t.drawImage(e,Lt[ct],Nt[Ct],Lt[ct+1]-Lt[ct],Nt[Ct+1]-Nt[Ct],256*ct+9,256*Ct+9,238,238);let te=new Bn(1,1),ye=te.attributes.uv;for(let Ce=0;Ce<4;Ce++)ye.setXY(Ce,(ct+ye.getX(Ce))/6,1-(Ct+1-ye.getY(Ce))/6);vt.push(te)}let Ht=new qe(pt);Ht.colorSpace=ke,Ht.anisotropy=4;let Yt=new dn({map:Ht,side:Me,alphaTest:.42,alphaToCoverage:!0}),L=new Je;n.add(L);let A=j[0],tt=J(A),at=A.hook;A.add(hi(tt,.46,-.04)),A.size=.343,A.hook=A.clone().add(Ln(0,.355,0));let gt=hi(tt+Math.PI/2,1),ut=at.clone().addScaledVector(gt,-.38).add(Ln(0,.25,0)),Vt=A.hook.clone().addScaledVector(gt,-.18).add(Ln(0,.028,0));v(at,ut,.069,S,5455149),v(ut,Vt,.054,S,7031349),v(Vt,A.hook,.048,S,6833459),v(A.hook,A.hook.clone().addScaledVector(gt,.31).add(Ln(0,.088,0)),.039,S,7359542);for(let G=0;G<7;G++){let ct=A.hook.clone().addScaledVector(gt,G%2?.27:-.31).add(Ln(0,.07,0));u(D,T,ct,.276,.24,.31,G*2.38,-.63,G*.45),F.push({lum:1.13,mix:.48})}for(let G=1;G<j.length;G++){let ct=j[G];if(!ct.yard&&P(ct)-P(ct.hook)>.24){let Ct=J(ct),Lt=ct.hook.clone(),Nt=ct.hook.clone().add(hi(Ct,P(ct)-P(ct.hook)-.084,.02)),te=Nt.clone().sub(Lt),ye=J(te),Ce=Lt.clone().lerp(Nt,.54).add(Ln(0,.097,0));v(ct.hook,Ce,.021,S,6375217),v(Ce,Nt,.016,S,6375217);for(let ze of[-1,1]){let Xr=Math.min(.44,te.length()*.71+.094);u(D,T,Ce,Xr,Xr,Xr,ye+ze*.6,-.16,ze*.36),F.push({lum:.91,mix:.58})}ct.hook=Nt}if(G%13===3){let Ct=ct.hook.clone().add(Ln(.19,.085,.08));u(f,dt,Ct,.108,.127,.108);for(let Lt of[-.12,.12])u(x,W,Ct.clone().add(Ln(0,Lt,0)),.084,.032,.084)}}let wt=ei(-.2,.2),kt=tt+ei(-.18,.18),Wt=A.clone().add(Ln(-Math.sin(wt)*.32*A.size,.32*A.size,0).applyAxisAngle(Ln(0,1,0),kt)).add(hi(kt,.009)),Mt=new he(vt[0],Yt);Mt.position.copy(A),Mt.scale.set(A.size,A.size,1),Mt.rotation.set(0,kt,wt,"YXZ"),Mt.castShadow=!0,L.add(Mt);let Pt=new he(x,ft),ne=Wt.clone().sub(A.hook);Pt.position.copy(Wt).lerp(A.hook,.5),Pt.scale.set(.014,ne.length(),.014),Pt.quaternion.setFromUnitVectors(Ln(0,1,0),ne.normalize()),L.add(Pt),L.visible=!1;let $t={v:A,yaw:kt,tilt:wt,s:A.size,mesh:Mt,rope:Pt,pin:Wt,end:A.hook},It=yf({scene:n,put:u,leaf:D,grass:z,timber:k,moss:M,R:ei,trunk:X});rl=1203522287;let se=matchMedia("(prefers-reduced-motion:reduce)").matches,Y=Rf({scene:n,buds:U,trunk:X,radial:hi,R:ei,reduced:se}),Tt=Df({scene:n,reduced:se}),At=new Map;for(let[G,ct]of h){let Ct=[];At.set(G,Ct);for(let[Lt,Nt]of ct){let te=new In(Lt,G,Nt.length);Nt.forEach(([ye,Ce],ze)=>{te.setMatrixAt(ze,ye),te.setColorAt(ze,Ce)}),G.transparent||(te.castShadow=!0),te.receiveShadow=!0,n.add(te),Ct.push(te)}}let Ot=D.clone(),St=[];for(let G=0;G<8;G+=2)for(let ct=0;ct<4;ct+=2){let Ct=G*5+ct;St.push(Ct,Ct+10,Ct+2,Ct+10,Ct+12,Ct+2)}Ot.setIndex(St);let xt=Array.from(At.values()).flat().filter(G=>G.geometry===D),qt=It.occupants.map(G=>{let ct=[];return G.root.traverse(Ct=>{Ct.userData.fuzz&&ct.push(Ct)}),{layers:ct,point:G.point,h:G.h}}),Ut={x:0,z:0,yaw:0,pitch:.195,height:3.14,d:1},ht=new Map,Et,Zt="all",jt,le=0,ie=!1,fe=0,Le=!1,xe=null,ae=2,pe=[2.86,3.82,4.79,5.76,6.67,7.36],Ve=()=>Math.max(20.05,19.05/s.aspect),He=(G,ct=ae)=>G==="all"?{x:0,z:0,height:3.14,pitch:.195,d:Ve()}:G==="yard"?{x:0,z:1.11,height:.71,pitch:.425,d:Math.max(10.72,13.95/s.aspect)}:{x:0,z:0,height:pe[ct],pitch:.055,d:[4.1,4.32,4.12,3.46,2.85,2.15][ct]+Math.max(4.13,2.46/s.aspect)};function oe(){!le&&!document.hidden&&(le=requestAnimationFrame(We))}let ve=Uf({surfaces:B,seats:j,scene:n,sheetTex:Ht,sheet:pt,tiles:vt,ink:Yt,personal:L,angle:J,radial:hi,camera:s,timber:k,render:oe}),_n=Ff(),cn=_n.year,Oe=cn,en=1,ui=0,R={year:cn,current_year:cn,years:[cn],tree_no:1,tree_count:1,tree_capacity:2e3,official_count:9,year_real_count:0,year_total_count:9,real_count:0,total_count:9,wishes:[],me:null,viewer:{logged_in:!1,huya_bound:!1,has_huya_avatar:!1,huya_nick:"",display_name:"",resident_no:"",me_avatar_url:""}},K=0,st=Bt("#season"),rt=Bt("#time"),Q=Bt("#fest");st.selectedIndex=o1(_n.month),rt.selectedIndex=Bf(_n.hour),Q.selectedIndex=0;let yt=st.selectedIndex,Rt=rt.selectedIndex,Xt=Q.selectedIndex;function Gt(){o.shadowMap.needsUpdate=!0,yt=st.selectedIndex,Rt=rt.selectedIndex,Xt=Q.selectedIndex;let G=Rt===3;Y.set(R.total_count||0,G),Tt.setSeason(yt),z.userData.setSeason?.(yt),It.setPondSeason?.(yt),V?.(yt),M.color.set([16777215,13232322,14200424,13095636][yt]);for(let Lt of At.get(It.pondBlossom)||[])Lt.visible=yt!==3;for(let Lt of At.get(z.userData.blooms)||[])Lt.visible=yt!==3||Lt.geometry.type==="CylinderGeometry";document.body.dataset.phase=String(Rt),document.documentElement.classList.toggle("night",G);let ct=[[3234113,11848054],[2444857,8823898],[9523507,14986576],[6056291,12108210]][yt],Ct=At.get(T)[0];F.forEach(({lum:Lt,mix:Nt},te)=>Ct.setColorAt(te,Vh(ct[0]).lerp(Vh(ct[1]),Nt).multiplyScalar(Lt))),Ct.instanceColor.needsUpdate=!0;for(let Lt of[I,dt,W])for(let Nt of At.get(Lt)||[])Nt.visible=Lt===I?yt===3:Xt===1;Bt("#moon").hidden=Xt!==2,a.intensity=G?.96:1.44,a.color.set([16775911,14807551,16770515,9089771][Rt]),c.color.set([16768420,16773330,16761737,10404085][Rt]),c.intensity=G?.95:2.24,l.intensity=G?2.05:1.34,l.color.set(G?10801407:16770490),d.intensity=G?Xt===1?4.2:3.1:Rt===2?.85:0,Yt.color.set(G?16771003:16776696),ve.material.color.copy(Yt.color),ve.personalPhotoMat.color.copy(Yt.color),oe()}function re(){let G=Ut.d;for(let ct of xt)G>14.5?ct.geometry=Ot:G<13.8&&(ct.geometry=D);for(let{layers:ct,point:Ct,h:Lt}of qt){let Nt=Lt*innerHeight/s.position.distanceTo(Ct);for(let te of ct)te.visible=Nt>(te.visible?105:115)}}let Jt=Pf({scene:n,camera:s,personal:L,mine:$t,cam:Ut,angle:J,radius:P,radial:hi,renderer:o,done:()=>{ve.personalWish&&Xh(ve.personalWish),oe()}});function ee(){for(let G of document.querySelectorAll("[data-view]"))G.setAttribute("aria-pressed",String(G.dataset.view===Zt));document.body.dataset.mode=Zt,Bt("#steps").hidden=Zt!=="branch",me(),Bt("#tip").textContent=Zt==="yard"?"\u8F7B\u70B9\u4F19\u4F34\u6216\u5F69\u86CB\u9760\u8FD1\u770B \xB7 \u53CC\u6307\u79FB\u52A8\u89C6\u91CE":Zt==="all"?"\u5DE6\u53F3\u65CB\u8F6C \xB7 \u4E0A\u4E0B\u4FEF\u4EF0 \xB7 \u653E\u5927\u540E\u4E0A\u4E0B\u6D4F\u89C8":matchMedia("(pointer: fine)").matches?"\u9F20\u6807\u4E0B\u62C9\u770B\u6811\u9876 \xB7 \u4E0A\u63A8\u770B\u6811\u6839":"\u4E0A\u5212\u770B\u6811\u9876 \xB7 \u4E0B\u5212\u770B\u6811\u6839"}function me(){Bt("#level").textContent="\u7B2C "+(ae+1)+" \u5C42",Bt("#up").disabled=ae===pe.length-1,Bt("#down").disabled=!ae}let Re=window.treeStats={frames:0};function We(G){if(le=0,!Et?.active&&!jt&&!Jt.busy&&!ie&&!se&&G-fe<30&&!ht.size){oe();return}Et?.tick(G),Y.tick(G),Tt.tick(G),It.tick(se?0:G,Rt),H.update(G,yt,se);let Ct=Math.min(.08,(G-fe)/1e3);if(fe=G,Jt.busy)Jt.before(G);else if(jt){let Nt=jt,te=Gh((G-Nt.start)/Nt.duration,0,1),ye=te*te*(3-2*te);for(let Ce of Object.keys(Nt.target))Ut[Ce]=Ie.lerp(Nt.from[Ce],Nt.target[Ce],ye);te===1&&(jt=null,Nt.done&&Nt.done())}else ie&&!Bt("dialog[open]")&&(Ut.yaw+=Ct*.082);if(Zt==="branch"&&!jt&&!xe&&!Jt.busy&&!Bt("#steps").hidden){let Nt=pe.reduce((te,ye,Ce)=>Math.abs(ye-Ut.height)<Math.abs(pe[te]-Ut.height)?Ce:te,0);Nt!==ae&&(ae=Nt,me())}let Lt=hi(Ut.yaw,Ut.d*Math.cos(Ut.pitch),Ut.height+Ut.d*Math.sin(Ut.pitch));Lt.x+=Ut.x,Lt.z+=Ut.z,Lt.y=Math.max(.49,Lt.y),s.position.copy(Lt),s.lookAt(Ut.x,Ut.height,Ut.z),s.updateMatrixWorld(),Bt("#bg").style.transform="translate("+-18*Math.sin(Ut.yaw)+"px,"+(Ut.pitch-.118)*15+"px)",Jt.after(G),re(),G-ui>240&&(ui=G,ve.pumpVisibleAvatars(s.position,Zt,Ut.d)),o.render(n,s),Object.assign(Re,{frames:Re.frames+1,calls:o.info.render.calls,triangles:o.info.render.triangles,total:R.year_total_count??R.total_count,treeNo:en,treeCount:R.tree_count||1,atlasUsed:ve.atlasUsed,drawn:ve.drawn,yaw:Ut.yaw,pose:{...Ut}}),(Et?.active||Jt.busy||jt||(ie||!se)&&!Bt("dialog[open]"))&&oe()}function Ee(){Et?.cancel(),jt=null,xe=null,Pe(!1)}function Pe(G){G&&Et?.cancel(),ie=G,Bt("#spin").setAttribute("aria-pressed",String(G)),Bt("#spin").title=G?"\u6682\u505C\u65CB\u8F6C":"\u81EA\u52A8\u65CB\u8F6C",oe()}function Qt(G,ct){Et?.cancel(),Le=!0;let Ct=G.yaw-Ut.yaw;Number.isFinite(Ct)&&(G.yaw=Ut.yaw+Math.atan2(Math.sin(Ct),Math.cos(Ct))),jt={target:G,from:{...Ut},done:ct,start:performance.now(),duration:se?1:690},oe()}function Fe(G,ct=ae,Ct=!1){Qe=null,Ee(),Zt=G,ae=Gh(ct,0,pe.length-1),ee(),Qt({...He(Zt),yaw:Ct||G==="yard"?0:Ut.yaw},()=>{Le=!1}),Bt("#resident").hidden=!0,Bt("#tip").hidden=!1}function Se(){o.setPixelRatio(Math.min(devicePixelRatio,1.8)),o.setSize(innerWidth,innerHeight,!1),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),!Le&&!jt&&!xe&&!Jt.busy&&Object.assign(Ut,He(Zt)),oe()}let Qe=null,Tn=Bt("#card"),Ze=Bt("#edit"),Ji=Bt("#cardBadges"),De=Bt("#composeIdentity"),Un=Bt("#composeErr"),An=Bt("#composeHint"),vn=Bt("#huyaChoiceWrap"),yn=Bt("#huyaChoiceBtn"),Hr=Bt("#huyaPreviewCanvas"),ln=Bt("#nick"),Hh=Bt("#message"),ol=Bt("#kind"),al=Bt("#submitWishBtn"),Ys=Bt("#year"),Zs=Bt("#treeNo"),Of=Bt("#treeSep");for(let G of Nf)ol.add(new Option(G));let Qo=0,_s="preset",cl=!1,Wh=!1;function ll(){yn.setAttribute("aria-pressed",String(_s==="huya"));for(let[G,ct]of[...Bt("#picker").children].entries())ct.setAttribute("aria-pressed",String(_s==="preset"&&Qo===G))}function zf(){if(Wh)return;Wh=!0;let G=document.createDocumentFragment();for(let ct=0;ct<36;ct++){let Ct=document.createElement("button");Ct.type="button",Ct.title="\u624B\u7ED8\u7EB8\u7247 "+(ct+1);let Lt=document.createElement("canvas");Lt.width=Lt.height=96,Lt.getContext("2d").drawImage(pt,ct%6*256,Math.floor(ct/6)*256,256,256,0,0,96,96),Ct.append(Lt),Ct.onclick=()=>{_s="preset",Qo=ct,ll()},G.append(Ct)}Bt("#picker").append(G)}yn.onclick=()=>{R.viewer.has_huya_avatar&&(_s="huya",ll())};function kf(G){Ji.textContent="";let ct=(Ct,Lt)=>{let Nt=document.createElement("span");Nt.className="wt-badge "+Lt,Nt.textContent=Ct,Ji.append(Nt)};G.tier==="official"?ct("\u725B\u725B\u5B87\u5B99\u4E3B\u64AD\u795D\u613F","is-gold"):G.tier==="huya"?(ct("\u864E\u7259\u8BA4\u8BC1\u6C34\u53CB","is-gold"),G.resident_no&&ct(G.resident_no,"is-soft"),G.home_star&&G.home_star.name&&ct("\u4E3B\u661F \xB7 "+G.home_star.name.replace(/【牛牛】/g,""),"is-star")):G.tier==="member"?ct("\u725B\u725B\u5C45\u6C11"+(G.resident_no?" \xB7 "+G.resident_no:""),"is-member"):ct("\u8DEF\u8FC7\u6C34\u53CB","is-soft")}function Xh(G){if(!G||Ze.open||Tn.open)return;let ct=Bt("#portrait").getContext("2d");ve.previewPortrait(G,ct),Bt("#card h2").textContent=G.title||Nf[G.title_idx||0],Bt("#card p").textContent=G.message,Bt("#author").textContent=G.nick,kf(G);let Ct=!!(R.me&&G.id===R.me.id),Lt=(R.tree_count||1)>1?` \xB7 \u7B2C ${G.tree_no||en} \u68F5\u6811`:"";Bt("#number").textContent=G.code+Lt+" \xB7 "+(Ct?"\u6211\u7684\u5FC3\u613F":G.is_official?"\u5B98\u65B9\u795D\u613F":"\u6C34\u53CB\u5FC3\u613F");let Nt=Ct&&Oe===R.current_year;Bt("#rewrite").hidden=!Nt,Bt("#replay").hidden=!Ct,Bt("#again").hidden=ve.allActiveWishes().length<=1,Tn.showModal()}function Wr(G){if(!G)return;Qe||(Qe={...Ut}),Ee(),xe=G,Bt("#tip").hidden=!0;let ct=G.v;Qt({x:ct.x,z:ct.z,height:ct.y,pitch:0,yaw:J(ct),d:Math.max(1.16,.81/s.aspect)},()=>{xe===G&&Xh(G)})}function qh(){let G=ve.allActiveWishes().filter(ct=>ct!==xe);G.length&&Wr(r1(G))}function Yh(){xe=null,Bt("#tip").hidden=!Bt("#resident").hidden;let G=Qe||He(Zt);Qe=null,Qt(G)}function Zh(){Tn.close(),Yh()}function $h(G=!1){Ee(),xe=ve.personalWish,Bt("#tip").hidden=!0,Jt.begin(se&&!G),oe()}Bt("#skip").onclick=()=>Jt.finish(),Bt("#replay").onclick=()=>{Tn.close(),$h(!0)},document.addEventListener("keydown",G=>{Jt.busy&&G.key==="Escape"&&(G.preventDefault(),Jt.finish())});function ta(G){Un.textContent=G||"",Un.hidden=!G}function Vf(){let G=R.viewer.me_avatar_url;if(!G)return;let ct=Hr.getContext("2d"),Ct=new Image;Ct.decoding="async",Ct.onload=()=>Gr(ct,Ct,{goldRim:!0,size:128}),Ct.src=G}function Gf(G){De.textContent="",De.className="wt-id-banner "+(G.huya_bound?"is-huya":G.logged_in?"is-member":"is-guest");let ct=document.createElement("div");ct.className="wt-id-copy";let Ct=document.createElement("strong"),Lt=document.createElement("span");if(ct.append(Ct,Lt),De.append(ct),G.huya_bound){let Nt=G.huya_nick||G.display_name||"\u864E\u7259\u8BA4\u8BC1\u6C34\u53CB";Ct.textContent="\u864E\u7259\u8BA4\u8BC1\u6C34\u53CB \xB7 "+Nt+(G.resident_no?" \xB7 "+G.resident_no:""),Lt.textContent=G.has_huya_avatar?"\u7F72\u540D\u5DF2\u540C\u6B65\u864E\u7259\u6635\u79F0\uFF0C\u9ED8\u8BA4\u542F\u7528\u771F\u5B9E\u5934\u50CF\u4E0E\u91D1\u8FB9\u724C\uFF0C\u4E5F\u53EF\u6539\u9009\u624B\u7ED8\u7EB8\u7247\u3002":"\u7F72\u540D\u5DF2\u540C\u6B65\u864E\u7259\u6635\u79F0\uFF0C\u5DF2\u5F00\u542F\u8BA4\u8BC1\u91D1\u8FB9\u4E0E\u8DE8\u8BBE\u5907\u4E91\u7AEF\u4FDD\u5B58\u3002";let te=document.createElement("span");te.className="wt-id-tag",te.textContent="\u5DF2\u8BA4\u8BC1",De.append(te)}else if(G.logged_in){Ct.textContent="\u725B\u725B\u5C45\u6C11"+(G.resident_no?" \xB7 "+G.resident_no:""),Lt.textContent="\u5DF2\u5F00\u542F\u8DE8\u8BBE\u5907\u4E91\u7AEF\u4FDD\u5B58\uFF0C\u7ED1\u5B9A\u864E\u7259\u53EF\u89E3\u9501\u771F\u5B9E\u5934\u50CF\u4E0E\u8BA4\u8BC1\u91D1\u8FB9\u3002";let Nt=document.createElement("button");Nt.type="button",Nt.className="wt-id-act",Nt.textContent="\u7ED1\u5B9A\u864E\u7259",Nt.onclick=()=>{Ze.close(),window.NNMemberUI?.openModal?.("bind")},De.append(Nt)}else{Ct.textContent="\u5F53\u524D\u672A\u767B\u5F55 \xB7 \u6E38\u5BA2\u8EAB\u4EFD",Lt.textContent="\u6E38\u5BA2\u4EC5\u5F53\u524D\u6D4F\u89C8\u5668\u53EF\u4FEE\u6539\u4E14\u4EC5\u624B\u7ED8\u7EB8\u7247\uFF1B\u767B\u5F55\u53EF\u8DE8\u8BBE\u5907\u4FDD\u5B58\uFF0C\u7ED1\u864E\u7259\u89E3\u9501\u771F\u5B9E\u5934\u50CF\u4E0E\u91D1\u8FB9\u3002";let Nt=document.createElement("button");Nt.type="button",Nt.className="wt-id-act",Nt.textContent="\u53BB\u767B\u5F55",Nt.onclick=()=>{Ze.close(),window.NNMemberUI?.openModal?.("login")},De.append(Nt)}}function ea(){if(Oe!==R.current_year){Oe=R.current_year,Ys.value=String(Oe),Ki(Oe,1).then(()=>ea());return}zf(),Qe||(Qe={...Ut}),Ee(),ta("");let G=R.me,ct=R.viewer;Gf(ct),vn.hidden=!ct.has_huya_avatar,ct.has_huya_avatar&&Vf(),Qo=G&&Number(G.icon_idx)||0,G?_s=G.avatar_mode==="huya"&&ct.has_huya_avatar?"huya":"preset":_s=ct.has_huya_avatar?"huya":"preset",ll(),ol.selectedIndex=G&&Number(G.title_idx)||0,Hh.value=G&&G.message||"",ct.huya_bound?(ln.value=ct.huya_nick||ct.display_name||"\u864E\u7259\u8BA4\u8BC1\u6C34\u53CB",ln.readOnly=!0,ln.placeholder="\u5DF2\u9501\u5B9A\u864E\u7259\u6635\u79F0",An.textContent="\u5DF2\u9501\u5B9A\u864E\u7259\u6635\u79F0\uFF0C\u6BCF\u5E74\u4E00\u613F\u53EF\u968F\u65F6\u4FEE\u6539\u3002"):ct.logged_in?(ln.readOnly=!1,ln.value=G?G.nick||"":ct.display_name||"",ln.placeholder=ct.display_name||"\u7F72\u540D\uFF0C\u7559\u7A7A\u663E\u793A\u725B\u725B\u5C45\u6C11",An.textContent="\u6BCF\u5E74\u4E00\u613F\u8DE8\u8BBE\u5907\u4E91\u7AEF\u4FDD\u5B58\uFF0C\u53EF\u5728\u9876\u90E8\u70B9\u51FB\u7ED1\u5B9A\u864E\u7259\u5347\u7EA7\u5934\u50CF\u4E0E\u91D1\u8FB9\u3002"):(ln.readOnly=!1,ln.value=G&&G.nick||"",ln.placeholder="\u7F72\u540D\uFF0C\u7559\u7A7A\u663E\u793A\u533F\u540D\u6C34\u53CB",An.textContent="\u6E38\u5BA2\u4E5F\u53EF\u76F4\u63A5\u6302\u613F\uFF0C\u5982\u6362\u8BBE\u5907\u6216\u6E05\u7F13\u5B58\u5C06\u65E0\u6CD5\u4FEE\u6539\u6B64\u5FC3\u613F\u3002"),Bt("#edit h2").textContent=G?"\u4FEE\u6539\u6211\u7684\u5FC3\u613F":"\u6302\u4E2A\u5FC3\u613F",al.textContent=G?"\u4FDD\u5B58\u4FEE\u6539":"\u7CFB\u4E0A\u7EA2\u7EF3",Ze.showModal()}function Hf(){o.shadowMap.needsUpdate=!0;let G=!!R.me,ct=!!(G&&(Number(R.me.tree_no)||1)===en);L.visible=ct,ve.setWishes(R.wishes,ct?R.me:null,Mt),Y.set(R.total_count||0,Rt===3),Bt("#meet").disabled=ve.allActiveWishes().length===0;let Ct=Number(R.year_real_count??R.real_count)||0,Lt=Math.max(1,Number(R.tree_count)||1);Ct>0?Bt("#subtitle").textContent=Lt>1?`${R.year} \u5E74 \xB7 \u5171 ${Ct} \u613F \xB7 \u7B2C ${en}/${Lt} \u68F5\u6811`:`${R.year} \u5E74 \xB7 \u5DF2\u6C47\u805A ${Ct} \u679A\u6C34\u53CB\u5FC3\u613F`:Bt("#subtitle").textContent=`${R.year} \u5E74 \xB7 \u9996\u6279\u4E3B\u64AD\u795D\u613F\u5DF2\u6302\u4E0A\u679D\u5934`;let Nt=R.year===R.current_year;Bt("#hang").textContent=G&&Nt?"\u4FEE\u6539\u5FC3\u613F":"\u6302\u4E2A\u5FC3\u613F",Bt("#hang").disabled=!1;let te=Array.isArray(R.years)&&R.years.length?R.years:[R.current_year];Ys.textContent="";for(let ye of te)Ys.add(new Option(`${ye} \u5E74`,String(ye)));if(Ys.value=String(R.year),Zs.hidden=Of.hidden=Lt<=1,Lt>1){Zs.textContent="";for(let ye=1;ye<=Lt;ye++)Zs.add(new Option(`\u7B2C ${ye} \u68F5\u6811`,String(ye)));Zs.value=String(en)}ui=0,ve.pumpVisibleAvatars(s.position,Zt,Ut.d),oe()}async function Ki(G,ct=1){let Ct=++K;try{let Lt=`${G}:${ct}`,Nt;if(window.__WISH_PREFETCH__&&window.__WISH_PREFETCH_KEY__===Lt){let ye=window.__WISH_PREFETCH__;window.__WISH_PREFETCH__=null,Nt=await ye}else Nt=await fetch(`/api/wish-tree?year=${encodeURIComponent(G)}&tree=${encodeURIComponent(ct)}`,{credentials:"same-origin"});if(!Nt.ok)throw new Error(`HTTP ${Nt.status}`);let te=await Nt.json();if(Ct!==K)return;R=te,Oe=te.year,en=Number(te.tree_no)||1,cn=te.current_year,Hf()}catch{if(Ct!==K)return;Bt("#subtitle").textContent="\u5FC3\u613F\u6570\u636E\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u5237\u65B0"}}Bt("#edit form").onsubmit=async G=>{if(G.preventDefault(),!(Jt.busy||cl)){cl=!0,al.disabled=!0,ta("");try{let ct={year:R.current_year,title_idx:ol.selectedIndex,icon_idx:Qo,avatar_mode:_s,nick:ln.readOnly?void 0:ln.value.trim(),message:Hh.value.trim()},Ct=await fetch("/api/wish-tree/wish",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(ct)}),Lt=await Ct.json().catch(()=>({}));if(!Ct.ok||!Lt.ok){ta(Lt.error||"\u63D0\u4EA4\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");return}let Nt=Lt.wish&&Number(Lt.wish.tree_no)||1;await Ki(R.current_year,Nt),Ze.close(),ve.personalWish&&$h()}catch{ta("\u7F51\u7EDC\u5F02\u5E38\uFF0C\u672A\u80FD\u63D0\u4EA4\u5FC3\u613F\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559")}finally{cl=!1,al.disabled=!1}}};async function Jh(G){let ct=String(G||"").trim().toUpperCase().replace(/^QY-?/,"");if(!ct)return null;let Ct=ct.match(/^(\d{4})-(\d{1,8})$/),Lt=Ct?Number(Ct[1]):Oe,Nt=Ct?Ct[2]:ct;if(/^\d{1,8}$/.test(Nt)&&Lt===Oe){let te=String(Number.parseInt(Nt,10)).padStart(4,"0"),ye=ve.allActiveWishes().find(Ce=>Ce.serial===te||Ce.code===`QY-${Oe}-${te}`);if(ye)return ye}try{let te=await fetch(`/api/wish-tree/lookup?year=${encodeURIComponent(Lt)}&code=${encodeURIComponent(G)}`,{credentials:"same-origin"});if(!te.ok)return null;let ye=await te.json();if(!ye.ok||!ye.wish)return null;let Ce=ye.wish;return(Ce.year!==Oe||(Number(Ce.tree_no)||1)!==en)&&await Ki(Ce.year,Ce.tree_no||1),ve.allActiveWishes().find(ze=>ze.id===Ce.id||ze.serial===Ce.serial)||null}catch{return null}}let ji=Bt("#code");ji.oninput=()=>ji.setCustomValidity(""),Bt("#lookup").onsubmit=async G=>{G.preventDefault();let ct=await Jh(ji.value);if(!ct){ji.setCustomValidity("\u6682\u65F6\u627E\u4E0D\u5230\u8FD9\u4E2A\u5FC3\u613F\u7F16\u53F7"),ji.reportValidity();return}ji.blur(),ji.setCustomValidity(""),Wr(ct)},Bt("#card .close").onclick=Bt(".closeCard").onclick=Zh,Tn.oncancel=G=>{G.preventDefault(),Zh()},Bt("#again").onclick=()=>{Tn.close(),qh()},Bt("#meet").onclick=qh,Bt("#mine").onclick=async()=>{if(!R.me){ea();return}let G=Number(R.me.tree_no)||1;G!==en&&await Ki(Oe,G),ve.personalWish&&Wr(ve.personalWish)},Bt("#hang").onclick=ea,Bt("#rewrite").onclick=()=>{Tn.close(),ea()},Bt("#edit .close").onclick=()=>Ze.close(),Ze.onclose=()=>{xe||Yh()},Et=Cf({reduced:se,cam:Ut,camera:s,pointer:ht,canvas:r,render:oe,visit:Fe,fly:Qt,full:Ve,hit:ve.lookup,find:Wr,yardLife:It,timber:k,buds:U,stop:()=>{Ee(),Le=!0,Qe=null},busy:()=>Jt.busy}),Bt("#spin").onclick=()=>Pe(!ie);for(let G of document.querySelectorAll("[data-view]"))G.onclick=()=>{Fe(G.dataset.view),Bt("#tip").hidden=!1};function Kh(G){Ee(),ae=Gh(ae+G,0,pe.length-1),me(),Qt({height:pe[ae]})}Bt("#up").onclick=()=>Kh(1),Bt("#down").onclick=()=>Kh(-1);for(let G of[st,rt,Q])G.onchange=Gt;Ys.onchange=async()=>{let G=Number(Ys.value)||cn;await Ki(G,1),Fe("all",2,!0),ji.value=""},Zs.onchange=async()=>{let G=Number(Zs.value)||1;await Ki(Oe,G),Fe("all",2,!0)},window.addEventListener("nn-member-change",()=>{Ze.open&&Ze.close(),Tn.open&&Tn.close(),Ki(Oe,en)}),window.addEventListener("storage",G=>{G.key==="nn-home-theme"&&(rt.selectedIndex=Bf(Ff().hour),Gt())}),addEventListener("resize",Se),document.addEventListener("visibilitychange",oe);let hl=new URLSearchParams(location.search),Wf=Number(hl.get("year"))||cn,Xf=Math.max(1,Number(hl.get("tree"))||1),jh=(hl.get("code")||"").trim();if(Se(),Gt(),ee(),await Ki(Wf,Xf),Bt("#loading").hidden=!0,jh){let G=await Jh(jh);G&&Wr(G)}}a1().catch(i=>{console.error(i);let t=Bt("#loading");t&&(t.textContent="\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u6253\u5F00\u3002")});})();
