/* Verbo 3D ark viewer, built from tools/ark. Includes three.js 0.187.0 and meshoptimizer 1.3.0, both MIT, see licences.txt. */
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var gu=0,Kl=1,bu=2;var xa=1,xu=2,cr=3,xn=0,Xt=1,Tt=2,ms=0,lr=1,gs=2,Yl=3,Jl=4,vu=5;var bs=100,yu=101,_u=102,Mu=103,wu=104,Su=200,Tu=201,Eu=202,Au=203,$l=204,Zl=205,Ru=206,Cu=207,Pu=208,Iu=209,ku=210,Lu=211,Du=212,Nu=213,Fu=214,mo=0,go=1,bo=2,Gs=3,xo=4,vo=5,yo=6,_o=7,Ql=0,Uu=1,Ou=2,Qn=0,eh=1,th=2,nh=3,va=4,ih=5,sh=6,rh=7,Il="attached",Bu="detached",ah=300,xs=301,hr=302,Xo=303,jo=304,Kn=1e3,wn=1001,Hs=1002,kt=1003,Ko=1004;var vs=1005;var Ot=1006,dr=1007;var An=1008;var hn=1009,oh=1010,ch=1011,ur=1012,Yo=1013,Bn=1014,vn=1015,zn=1016,Jo=1017,$o=1018,ys=1020,lh=35902,hh=35899,dh=1021,uh=1022,Rn=1023,pi=1026,wi=1027,Zo=1028,Qo=1029,Vi=1030,ec=1031;var tc=1033,ya=33776,_a=33777,Ma=33778,wa=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,cc=37496,lc=37488,hc=37489,Sa=37490,dc=37491,uc=37808,fc=37809,pc=37810,mc=37811,gc=37812,bc=37813,xc=37814,vc=37815,yc=37816,_c=37817,Mc=37818,wc=37819,Sc=37820,Tc=37821,Ec=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,Ta=36285,Ic=36286;var is=2300,ss=2301,fo=2302,kl=2303,Ll=2400,Dl=2401,Nl=2402,zu=2500;var fh=0,Ea=1,fr=2,Gu=3200;var kc=0,Hu=1,Si="",It="srgb",tn="srgb-linear",zr="linear",vt="srgb";var po=7680;var Vu=519,Wu=512,qu=513,Xu=514,ph=515,ju=516,Ku=517,mh=518,gh=519,bh=35044;var xh="300 es",Sn=2e3,Vs=2001;function dp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function up(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yu(){let s=Ws("canvas");return s.style.display="block",s}var Md={},qs=null;function Gr(...s){let e="THREE."+s.shift();qs?qs("log",e,...s):console.log(e,...s)}function Ju(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ue(...s){s=Ju(s);let e="THREE."+s.shift();if(qs)qs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Xe(...s){s=Ju(s);let e="THREE."+s.shift();if(qs)qs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ns(...s){let e=s.join(" ");e in Md||(Md[e]=!0,Ue(...s))}function $u(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zu={[mo]:mo,[bo]:yo,[xo]:xo,[Gs]:vo,[go]:go,[yo]:bo,[_o]:_o,[vo]:Gs},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Fr=Math.PI/180,rs=180/Math.PI;function Gn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[s&255]+Yt[s>>8&255]+Yt[s>>16&255]+Yt[s>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function nt(s,e,t){return Math.max(e,Math.min(t,s))}function vh(s,e){return(s%e+e)%e}function fp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function pp(s,e,t){return s!==e?(t-s)/(e-s):0}function Ur(s,e,t){return(1-t)*s+t*e}function mp(s,e,t,n){return Ur(s,e,1-Math.exp(-t*n))}function gp(s,e=1){return e-Math.abs(vh(s,e*2)-e)}function bp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function xp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function vp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function yp(s,e){return s+Math.random()*(e-s)}function _p(s){return s*(.5-Math.random())}function Mp(s){s!==void 0&&(wd=s);let e=wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wp(s){return s*Fr}function Sp(s){return s*rs}function Tp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Ep(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function yh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ap(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*d,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*d,o*l);break;case"ZXZ":s.set(c*d,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*u,o*l);break;case"YXY":s.set(c*u,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*u,o*h,o*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Lc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _h(s,e){if(e.constructor===Float32Array)return s;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Mh(s,e){if(e.constructor===Float32Array)return s;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Dc={DEG2RAD:Fr,RAD2DEG:rs,generateUUID:Gn,clamp:nt,euclideanModulo:vh,mapLinear:fp,inverseLerp:pp,lerp:Ur,damp:mp,pingpong:gp,smoothstep:bp,smootherstep:xp,randInt:vp,randFloat:yp,randFloatSpread:_p,seededRandom:Mp,degToRad:wp,radToDeg:Sp,isPowerOfTwo:Tp,ceilPowerOfTwo:Ep,floorPowerOfTwo:yh,setQuaternionFromProperEuler:Ap,normalize:Mh,denormalize:_h},oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],f=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||c!==f||l!==u||h!==g){let m=c*f+l*u+h*g+d*x;m<0&&(f=-f,u=-u,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),M=Math.sin(b);p=Math.sin(p*b)/M,o=Math.sin(o*b)/M,c=c*p+f*o,l=l*p+u*o,h=h*p+g*o,d=d*p+x*o}else{c=c*p+f*o,l=l*p+u*o,h=h*p+g*o,d=d*p+x*o;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*u-l*f,e[t+1]=c*g+h*f+l*d-o*u,e[t+2]=l*g+h*u+o*f-c*d,e[t+3]=h*g-o*d-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(r/2),f=c(n/2),u=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=i+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sl=new F,Sd=new nn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=i[0],m=i[3],p=i[6],b=i[1],M=i[4],v=i[7],S=i[2],T=i[5],y=i[8];return r[0]=a*x+o*b+c*S,r[3]=a*m+o*M+c*T,r[6]=a*p+o*v+c*y,r[1]=l*x+h*b+d*S,r[4]=l*m+h*M+d*T,r[7]=l*p+h*v+d*y,r[2]=f*x+u*b+g*S,r[5]=f*m+u*M+g*T,r[8]=f*p+u*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,g=t*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rl.makeScale(e,t)),this}rotate(e){return ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rl=new Ye,Td=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let s={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[tn]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:Td,fromXYZ:Ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Td,fromXYZ:Ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}var rt=Rp();function fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Es,Mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=Ws("canvas")),Es.width=e.width,Es.height=e.height;let i=Es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(al(i[a].image)):r.push(al(i[a]))}else r=al(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function al(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Pp=0,ol=new F,Bt=class s extends Yn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=wn,i=wn,r=Ot,a=An,o=Rn,c=hn,l=s.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Gn(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=ah;Bt.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(u+1)/2,S=(p+1)/2,T=(h+f)/4,y=(d+x)/4,w=(g+m)/4;return M>v&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=y/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=y/r,i=w/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Bt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,h,d,f,u,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,d,f,u,g,x,m)}set(e,t,n,i,r,a,o,c,l,h,d,f,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*d,g=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+g*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=g+u*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,u=c*d,g=l*h,x=l*d;t[0]=f+x*o,t[4]=g*o-u,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,u=c*d,g=l*h,x=l*d;t[0]=f-x*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,u=a*d,g=o*h,x=o*d;t[0]=c*h,t[4]=g*l-u,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=u*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,u=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-f*d,t[8]=g*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*c,u=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+x,t[5]=a*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ip,e,kp)}lookAt(e,t,n){let i=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ii.crossVectors(n,fn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ii.crossVectors(n,fn)),Ii.normalize(),Ba.crossVectors(fn,Ii),i[0]=Ii.x,i[4]=Ba.x,i[8]=fn.x,i[1]=Ii.y,i[5]=Ba.y,i[9]=fn.y,i[2]=Ii.z,i[6]=Ba.z,i[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],M=n[7],v=n[11],S=n[15],T=i[0],y=i[4],w=i[8],P=i[12],R=i[1],k=i[5],U=i[9],B=i[13],L=i[2],V=i[6],j=i[10],q=i[14],se=i[3],X=i[7],$=i[11],te=i[15];return r[0]=a*T+o*R+c*L+l*se,r[4]=a*y+o*k+c*V+l*X,r[8]=a*w+o*U+c*j+l*$,r[12]=a*P+o*B+c*q+l*te,r[1]=h*T+d*R+f*L+u*se,r[5]=h*y+d*k+f*V+u*X,r[9]=h*w+d*U+f*j+u*$,r[13]=h*P+d*B+f*q+u*te,r[2]=g*T+x*R+m*L+p*se,r[6]=g*y+x*k+m*V+p*X,r[10]=g*w+x*U+m*j+p*$,r[14]=g*P+x*B+m*q+p*te,r[3]=b*T+M*R+v*L+S*se,r[7]=b*y+M*k+v*V+S*X,r[11]=b*w+M*U+v*j+S*$,r[15]=b*P+M*B+v*q+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15],b=c*u-l*f,M=o*u-l*d,v=o*f-c*d,S=a*u-l*h,T=a*f-c*h,y=a*d-o*h;return t*(x*b-m*M+p*v)-n*(g*b-m*S+p*T)+i*(g*M-x*S+p*y)-r*(g*v-x*T+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+i*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=t*o-n*a,M=t*c-i*a,v=t*l-r*a,S=n*c-i*o,T=n*l-r*o,y=i*l-r*c,w=h*x-d*g,P=h*m-f*g,R=h*p-u*g,k=d*m-f*x,U=d*p-u*x,B=f*p-u*m,L=b*B-M*U+v*k+S*R-T*P+y*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/L;return e[0]=(o*B-c*U+l*k)*V,e[1]=(i*U-n*B-r*k)*V,e[2]=(x*y-m*T+p*S)*V,e[3]=(f*T-d*y-u*S)*V,e[4]=(c*R-a*B-l*P)*V,e[5]=(t*B-i*R+r*P)*V,e[6]=(m*v-g*y-p*M)*V,e[7]=(h*y-f*v+u*M)*V,e[8]=(a*U-o*R+l*w)*V,e[9]=(n*R-t*U-r*w)*V,e[10]=(g*T-x*v+p*b)*V,e[11]=(d*v-h*T-u*b)*V,e[12]=(o*P-a*k-c*w)*V,e[13]=(t*k-n*P+i*w)*V,e[14]=(x*M-g*S-m*b)*V,e[15]=(h*S-d*M+f*b)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,g=r*d,x=a*h,m=a*d,p=o*d,b=c*l,M=c*h,v=c*d,S=n.x,T=n.y,y=n.z;return i[0]=(1-(x+p))*S,i[1]=(u+v)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(u-v)*T,i[5]=(1-(f+p))*T,i[6]=(m+b)*T,i[7]=0,i[8]=(g+M)*y,i[9]=(m-b)*y,i[10]=(1-(f+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=As.set(i[0],i[1],i[2]).length(),o=As.set(i[4],i[5],i[6]).length(),c=As.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Dn.copy(this);let l=1/a,h=1/o,d=1/c;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=Sn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Sn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Sn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Sn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},As=new F,Dn=new Ke,Ip=new F(0,0,0),kp=new F(1,1,1),Ii=new F,Ba=new F,fn=new F,Ad=new Ke,Rd=new nn,mi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lp=0,Cd=new F,Rs=new nn,oi=new Ke,za=new F,Er=new F,Dp=new F,Np=new nn,Pd=new F(1,0,0),Id=new F(0,1,0),kd=new F(0,0,1),Ld={type:"added"},Fp={type:"removed"},Cs={type:"childadded",child:null},cl={type:"childremoved",child:null},St=class s extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new mi,n=new nn,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ye}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Pd,e)}rotateY(e){return this.rotateOnAxis(Id,e)}rotateZ(e){return this.rotateOnAxis(kd,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pd,e)}translateY(e){return this.translateOnAxis(Id,e)}translateZ(e){return this.translateOnAxis(kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Er,za,this.up):oi.lookAt(za,Er,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(oi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fp),cl.child=e,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,Dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};St.DEFAULT_UP=new F(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function ll(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=vh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ll(a,r,e+1/3),this.g=ll(a,r,e),this.b=ll(a,r,e-1/3)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=Qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return rt.workingToColorSpace(Jt.copy(this),e),Math.round(nt(Jt.r*255,0,255))*65536+Math.round(nt(Jt.g*255,0,255))*256+Math.round(nt(Jt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,i=Jt.g,r=Jt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=It){rt.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,i=Jt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Ga);let n=Ur(ki.h,Ga.h,t),i=Ur(ki.s,Ga.s,t),r=Ur(ki.l,Ga.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new ze;ze.NAMES=Qu;var Vr=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new F,ci=new F,hl=new F,li=new F,Ps=new F,Is=new F,Dd=new F,dl=new F,ul=new F,fl=new F,pl=new bt,ml=new bt,gl=new bt,Ui=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Nn.subVectors(e,t),i.cross(Nn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Nn.subVectors(i,t),ci.subVectors(n,t),hl.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(ci),c=Nn.dot(hl),l=ci.dot(ci),h=ci.dot(hl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(pl,r.x),a.addScaledVector(ml,r.y),a.addScaledVector(gl,r.z),a}static isFrontFacing(e,t,n,i){return Nn.subVectors(n,t),ci.subVectors(e,t),Nn.cross(ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Nn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ps.subVectors(i,n),Is.subVectors(r,n),dl.subVectors(e,n);let c=Ps.dot(dl),l=Is.dot(dl);if(c<=0&&l<=0)return t.copy(n);ul.subVectors(e,i);let h=Ps.dot(ul),d=Is.dot(ul);if(h>=0&&d<=h)return t.copy(i);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ps,a);fl.subVectors(e,r);let u=Ps.dot(fl),g=Is.dot(fl);if(g>=0&&u<=g)return t.copy(r);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Is,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Dd.subVectors(r,i),o=(d-h)/(d-h+(u-g)),t.copy(i).addScaledVector(Dd,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Ps,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Va.subVectors(this.max,Ar),ks.subVectors(e.a,Ar),Ls.subVectors(e.b,Ar),Ds.subVectors(e.c,Ar),Li.subVectors(Ls,ks),Di.subVectors(Ds,Ls),Zi.subVectors(ks,Ds);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Zi.z,Zi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Zi.z,0,-Zi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Zi.y,Zi.x,0];return!bl(t,ks,Ls,Ds,Va)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,ks,Ls,Ds,Va))?!1:(Wa.crossVectors(Li,Di),t=[Wa.x,Wa.y,Wa.z],bl(t,ks,Ls,Ds,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new F,new F,new F,new F,new F,new F,new F,new F],Fn=new F,Ha=new gn,ks=new F,Ls=new F,Ds=new F,Li=new F,Di=new F,Zi=new F,Ar=new F,Va=new F,Wa=new F,Qi=new F;function bl(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Qi.fromArray(s,r);let o=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Lt=new F,qa=new oe,Op=0,lt=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_h(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.array)}};var Wr=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qr=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bp=new gn,Rr=new F,xl=new F,on=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Rr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(xl)),this.expandByPoint(Rr.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zp=0,Mn=new Ke,vl=new St,Ns=new F,pn=new gn,Cr=new gn,Vt=new F,ct=class s extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?qr:Wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(pn.min,Cr.min),pn.expandByPoint(Vt),Vt.addVectors(pn.max,Cr.max),pn.expandByPoint(Vt)):(pn.expandByPoint(Cr.min),pn.expandByPoint(Cr.max))}pn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Vt.fromBufferAttribute(o,l),c&&(Ns.fromBufferAttribute(e,l),Vt.add(Ns)),i=Math.max(i,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new F,c[P]=new F;let h=new F,d=new F,f=new F,u=new oe,g=new oe,x=new oe,m=new F,p=new F;function b(P,R,k){l[P]=l[R]=l[k]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,k),u.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,k),d.sub(h),f.sub(h),g.sub(u),x.sub(u);let U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(U),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(U),o[P].add(m),o[R].add(m),o[k].add(m),c[P].add(p),c[R].add(p),c[k].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,R=M.length;P<R;++P){let k=M[P],U=k.start,B=k.count;for(let L=U,V=U+B;L<V;L+=3)b(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new F,S=new F,T=new F,y=new F;function w(P){T.fromBufferAttribute(i,P),y.copy(T);let R=o[P];v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),S.crossVectors(y,R);let U=S.dot(c[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,U)}for(let P=0,R=n.count;P<R;++P)l[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,d=new F;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new lt(f,h,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=e(f,n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Gn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var en=new F,Js=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Lc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_h(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.data.array)}},yl=new F,Gp=new F,Hp=new Ye,Un=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=yl.subVectors(n,t).cross(Gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(yl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hp.getNormalMatrix(e),i=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vp=0,cn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=lr,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Zl,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var di=new F,_l=new F,Xa=new F,ja=new F,Oi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){_l.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(_l);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=ja.dot(this.direction),c=-ja.dot(Xa),l=ja.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(_l).addScaledVector(Xa,f),u}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),i=di.dot(di)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,u=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,M=n.z-a.z,v=Math.abs(c),S=Math.abs(l),T=Math.abs(h),y,w,P,R,k,U,B,L,V,j,q,se;if(v>=S&&v>=T?(P=c,U=d,V=g,se=p,c>=0?(y=l,w=h,R=f,k=u,B=x,L=m,j=b,q=M):(y=h,w=l,R=u,k=f,B=m,L=x,j=M,q=b)):S>=T?(P=l,U=f,V=x,se=b,l>=0?(y=h,w=c,R=u,k=d,B=m,L=g,j=M,q=p):(y=c,w=h,R=d,k=u,B=g,L=m,j=p,q=M)):(P=h,U=u,V=m,se=M,h>=0?(y=c,w=l,R=d,k=f,B=g,L=x,j=p,q=b):(y=l,w=c,R=f,k=d,B=x,L=g,j=b,q=p)),P===0)return null;let X=y/P,$=w/P,te=1/P,Re=R-X*U,Ae=k-$*U,K=B-X*V,ge=L-$*V,we=j-X*se,De=q-$*se,Me=we*ge-De*K,Oe=Re*De-Ae*we,ht=K*Ae-ge*Re;if(i){if(Me<0||Oe<0||ht<0)return null}else if((Me<0||Oe<0||ht<0)&&(Me>0||Oe>0||ht>0))return null;let Ge=Me+Oe+ht;if(Ge===0)return null;let Qe=te*(Me*U+Oe*V+ht*se);return(Ge>0?Qe<0:Qe>0)?null:this.at(Qe/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fd=new Ke,es=new Oi,Ka=new on,Ud=new F,Ya=new F,Ja=new F,$a=new F,Ml=new F,Za=new F,Od=new F,Qa=new F,Ze=class extends St{constructor(e=new ct,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Ml.fromBufferAttribute(d,e),a?Za.addScaledVector(Ml,h):Za.addScaledVector(Ml.sub(t),h))}t.add(Za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Ka.containsPoint(es.origin)===!1&&(es.intersectSphere(Ka,Ud)===null||es.origin.distanceToSquared(Ud)>(e.far-e.near)**2))&&(Fd.copy(r).invert(),es.copy(e.ray).applyMatrix4(Fd),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,S=M;v<S;v+=3){let T=o.getX(v),y=o.getX(v+1),w=o.getX(v+2);i=eo(this,p,e,n,l,h,d,T,y,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);i=eo(this,a,e,n,l,h,d,b,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,S=M;v<S;v+=3){let T=v,y=v+1,w=v+2;i=eo(this,p,e,n,l,h,d,T,y,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=m,M=m+1,v=m+2;i=eo(this,a,e,n,l,h,d,b,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Wp(s,e,t,n,i,r,a,o){let c;if(e.side===Xt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===xn,o),c===null)return null;Qa.copy(o),Qa.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Qa);return l<t.near||l>t.far?null:{distance:l,point:Qa.clone(),object:s}}function eo(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Ya),s.getVertexPosition(c,Ja),s.getVertexPosition(l,$a);let h=Wp(s,e,t,n,Ya,Ja,$a,Od);if(h){let d=new F;Ui.getBarycoord(Od,Ya,Ja,$a,d),i&&(h.uv=Ui.getInterpolatedAttribute(i,o,c,l,d,new oe)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,o,c,l,d,new oe)),a&&(h.normal=Ui.getInterpolatedAttribute(a,o,c,l,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};Ui.getNormal(Ya,Ja,$a,f.normal),h.face=f,h.barycoord=d}return h}var Pr=new bt,Bd=new bt,zd=new bt,qp=new bt,Gd=new Ke,to=new F,wl=new on,Hd=new Ke,Sl=new Oi,Xr=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Il,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(i),e.ray.intersectsSphere(wl)!==!1&&(Hd.copy(i).invert(),Sl.copy(e.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&Sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Il?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Bd.fromBufferAttribute(i.attributes.skinIndex,e),zd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Pr.copy(t),t.set(0,0,0,0)):(Pr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=zd.getComponent(r);if(a!==0){let o=Bd.getComponent(r);Gd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(qp.copy(Pr).applyMatrix4(Gd),a)}}return t.isVector4&&(t.w=Pr.w),t.applyMatrix4(this.bindMatrixInverse)}},$s=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zs=class extends Bt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=kt,h=kt,d,f){super(null,a,o,c,l,h,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vd=new Ke,Xp=new Ke,jr=class s{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Xp;Vd.multiplyMatrices(o,t[r]),Vd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zs(t,e,e,Rn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ue("Skeleton: No bone found with UUID:",r),a=new $s),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Tn=class extends lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new Ke,Wd=new Ke,no=[],qd=new gn,jp=new Ke,Ir=new Ze,kr=new on,gi=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),qd.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),kr.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fs),Wd.multiplyMatrices(n,Fs),Ir.matrixWorld=Wd,Ir.raycast(e,no);for(let a=0,o=no.length;a<o;a++){let c=no[a];c.instanceId=r,c.object=this,t.push(c)}no.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(i*this.count),i,this.count,Zo,vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new on,Kp=new oe(.5,.5),io=new F,Bi=class{constructor(e=new Un,t=new Un,n=new Un,i=new Un,r=new Un,a=new Un){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],M=r[13],v=r[14],S=r[15];if(i[0].setComponents(l-a,u-h,p-g,S-b).normalize(),i[1].setComponents(l+a,u+h,p+g,S+b).normalize(),i[2].setComponents(l+o,u+d,p+x,S+M).normalize(),i[3].setComponents(l-o,u-d,p-x,S-M).normalize(),n)i[4].setComponents(c,f,m,v).normalize(),i[5].setComponents(l-c,u-f,p-m,S-v).normalize();else if(i[4].setComponents(l-c,u-f,p-m,S-v).normalize(),t===Sn)i[5].setComponents(l+c,u+f,p+m,S+v).normalize();else if(t===Vs)i[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=Kp.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(io.x=i.normal.x>0?e.max.x:e.min.x,io.y=i.normal.y>0?e.max.y:e.min.y,io.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new Ke,To=class s{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Bi),n[i].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Bi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Qs=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eo=new F,Ao=new F,jd=new Ke,Lr=new Oi,so=new on,Tl=new F,Kd=new F,as=class extends St{constructor(e=new ct,t=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Eo.fromBufferAttribute(t,i-1),Ao.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Eo.distanceTo(Ao);e.setAttribute("lineDistance",new je(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;jd.copy(i).invert(),Lr.copy(e.ray).applyMatrix4(jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=l){let p=h.getX(x),b=h.getX(x+1),M=ro(this,e,Lr,c,p,b,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=ro(this,e,Lr,c,x,m,g-1);p&&t.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=l){let p=ro(this,e,Lr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ro(this,e,Lr,c,g-1,u,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ro(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Eo.fromBufferAttribute(o,i),Ao.fromBufferAttribute(o,r),t.distanceSqToSegment(Eo,Ao,Tl,Kd)>n)return;Tl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Tl);if(!(l<e.near||l>e.far))return{distance:l,point:Kd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Yd=new F,Jd=new F,os=class extends as{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Yd.fromBufferAttribute(t,i),Jd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yd.distanceTo(Jd);e.setAttribute("lineDistance",new je(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Kr=class extends as{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zi=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$d=new Ke,Fl=new Oi,ao=new on,oo=new F,cs=class extends St{constructor(e=new ct,t=new zi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(i),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;$d.copy(i).invert(),Fl.copy(e.ray).applyMatrix4($d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=f,x=u;g<x;g++){let m=l.getX(g);oo.fromBufferAttribute(d,m),Zd(oo,m,c,i,e,t,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,x=u;g<x;g++)oo.fromBufferAttribute(d,g),Zd(oo,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zd(s,e,t,n,i,r,a){let o=Fl.distanceSqToPoint(s);if(o<t){let c=new F;Fl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yr=class extends Bt{constructor(e=[],t=xs,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jr=class extends Bt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Bt{constructor(e,t,n=Bn,i,r,a,o=kt,c=kt,l,h=pi,d=1){if(h!==pi&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$r=class extends bi{constructor(e,t=Bn,n=xs,i,r,a=kt,o=kt,c,l=pi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zr=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qt=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function g(x,m,p,b,M,v,S,T,y,w,P){let R=v/y,k=S/w,U=v/2,B=S/2,L=T/2,V=y+1,j=w+1,q=0,se=0,X=new F;for(let $=0;$<j;$++){let te=$*k-B;for(let Re=0;Re<V;Re++){let Ae=Re*R-U;X[x]=Ae*b,X[m]=te*M,X[p]=L,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(Re/y),d.push(1-$/w),q+=1}}for(let $=0;$<w;$++)for(let te=0;te<y;te++){let Re=f+te+V*$,Ae=f+te+V*($+1),K=f+(te+1)+V*($+1),ge=f+(te+1)+V*$;c.push(Re,Ae,ge),c.push(Ae,K,ge),se+=6}o.addGroup(u,se,P),u+=se,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ls=class s extends ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new F,h=new oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},On=class s extends ct{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,x=[],m=n/2,p=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(u,2));function b(){let v=new F,S=new F,T=0,y=(t-e)/n;for(let w=0;w<=r;w++){let P=[],R=w/r,k=R*(t-e)+e;for(let U=0;U<=i;U++){let B=U/i,L=B*c+o,V=Math.sin(L),j=Math.cos(L);S.x=k*V,S.y=-R*n+m,S.z=k*j,d.push(S.x,S.y,S.z),v.set(V,y,j).normalize(),f.push(v.x,v.y,v.z),u.push(B,1-R),P.push(g++)}x.push(P)}for(let w=0;w<i;w++)for(let P=0;P<r;P++){let R=x[P][w],k=x[P+1][w],U=x[P+1][w+1],B=x[P][w+1];(e>0||P!==0)&&(h.push(R,k,B),T+=3),(t>0||P!==r-1)&&(h.push(k,U,B),T+=3)}l.addGroup(p,T,0),p+=T}function M(v){let S=g,T=new oe,y=new F,w=0,P=v===!0?e:t,R=v===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,m*R,0),f.push(0,R,0),u.push(.5,.5),g++;let k=g;for(let U=0;U<=i;U++){let L=U/i*c+o,V=Math.cos(L),j=Math.sin(L);y.x=P*j,y.y=m*R,y.z=P*V,d.push(y.x,y.y,y.z),f.push(0,R,0),T.x=V*.5+.5,T.y=j*.5*R+.5,u.push(T.x,T.y),g++}for(let U=0;U<i;U++){let B=S+U,L=k+U;v===!0?h.push(L,L+1,B):h.push(L+1,L,B),w+=3}l.addGroup(p,w,v===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ro=class s extends ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new F,v=new F,S=new F;for(let T=0;T<t.length;T+=3)u(t[T+0],M),u(t[T+1],v),u(t[T+2],S),c(M,v,S,b)}function c(b,M,v,S){let T=S+1,y=[];for(let w=0;w<=T;w++){y[w]=[];let P=b.clone().lerp(v,w/T),R=M.clone().lerp(v,w/T),k=T-w;for(let U=0;U<=k;U++)U===0&&w===T?y[w][U]=P:y[w][U]=P.clone().lerp(R,U/k)}for(let w=0;w<T;w++)for(let P=0;P<2*(T-w)-1;P++){let R=Math.floor(P/2);P%2===0?(f(y[w][R+1]),f(y[w+1][R]),f(y[w][R])):(f(y[w][R+1]),f(y[w+1][R+1]),f(y[w+1][R]))}}function l(b){let M=new F;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(b),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let b=new F;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let v=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;a.push(v,1-S)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let M=a[b+0],v=a[b+2],S=a[b+4],T=Math.max(M,v,S),y=Math.min(M,v,S);T>.9&&y<.1&&(M<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function u(b,M){let v=b*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let b=new F,M=new F,v=new F,S=new F,T=new oe,y=new oe,w=new oe;for(let P=0,R=0;P<r.length;P+=9,R+=6){b.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),T.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),S.copy(b).add(M).add(v).divideScalar(3);let k=m(S);x(T,R+0,b,k),x(y,R+2,M,k),x(w,R+4,v,k)}}function x(b,M,v,S){S<0&&b.x===1&&(a[M]=b.x-1),v.x===0&&v.z===0&&(a[M]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(a-h)/f;return(i+u)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new oe:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,c=new Ke;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(nt(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],u*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends bn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new oe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Co=class extends er{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,u*=h,i(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Qd=new F,eu=new F,El=new wh,Al=new wh,Rl=new wh,Po=class extends bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(eu.subVectors(i[0],i[1]).add(i[0]),l=eu);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Qd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Qd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),El.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,x,m),Al.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,x,m),Rl.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(El.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Al.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Rl.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(El.calc(c),Al.calc(c),Rl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tu(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Yp(s,e){let t=1-s;return t*t*e}function Jp(s,e){return 2*(1-s)*s*e}function $p(s,e){return s*s*e}function Or(s,e,t,n){return Yp(s,e)+Jp(s,t)+$p(s,n)}function Zp(s,e){let t=1-s;return t*t*t*e}function Qp(s,e){let t=1-s;return 3*t*t*s*e}function em(s,e){return 3*(1-s)*s*s*e}function tm(s,e){return s*s*s*e}function Br(s,e,t,n,i){return Zp(s,e)+Qp(s,t)+em(s,n)+tm(s,i)}var Qr=class extends bn{constructor(e=new oe,t=new oe,n=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new oe){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(e,i.x,r.x,a.x,o.x),Br(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends bn{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(e,i.x,r.x,a.x,o.x),Br(e,i.y,r.y,a.y,o.y),Br(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends bn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends bn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends bn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Or(e,i.x,r.x,a.x),Or(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends bn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Or(e,i.x,r.x,a.x),Or(e,i.y,r.y,a.y),Or(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(tu(o,c.x,l.x,h.x,d.x),tu(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new oe().fromArray(i))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Po,CubicBezierCurve:Qr,CubicBezierCurve3:Io,EllipseCurve:er,LineCurve:ea,LineCurve3:ko,QuadraticBezierCurve:ta,QuadraticBezierCurve3:Lo,SplineCurve:na}),Do=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ul[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ia=class extends Do{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ta(this.currentPoint.clone(),new oe(e,t),new oe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Qr(this.currentPoint.clone(),new oe(e,t),new oe(n,i),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new er(e,t,n,i,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jn=class extends ia{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ia().fromJSON(i))}return this}};function nm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ef(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=om(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let h=o,d=c;for(let f=t;f<i;f+=t){let u=s[f],g=s[f+1];u<o&&(o=u),g<c&&(c=g),u>h&&(h=u),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return sa(r,a,t,o,c,l,0),a}function ef(s,e,t,n,i){let r;if(i===xm(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=nu(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=nu(a/n|0,s[a],s[a+1],r);return r&&tr(r,r.next)&&(aa(r),r=r.next),r}function hs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||Ct(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sa(s,e,t,n,i,r,a){if(!s)return;!a&&r&&um(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?sm(s,n,i,r):im(s)){e.push(c.i,s.i,l.i),aa(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=rm(hs(s),e),sa(s,e,t,n,i,r,2)):a===2&&am(s,e,t,n,i,r):sa(hs(s),e,t,n,i,r,1);break}}}function im(s){let e=s.prev,t=s,n=s.next;if(Ct(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),d=Math.min(o,c,l),f=Math.max(i,r,a),u=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Dr(i,o,r,c,a,l,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sm(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Ct(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,d=r.y,f=a.y,u=Math.min(o,c,l),g=Math.min(h,d,f),x=Math.max(o,c,l),m=Math.max(h,d,f),p=Ol(u,g,e,t,n),b=Ol(x,m,e,t,n),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&Dr(o,h,c,d,l,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Dr(o,h,c,d,l,f,v.x,v.y)&&Ct(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==a&&Dr(o,h,c,d,l,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Dr(o,h,c,d,l,f,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function rm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!tr(n,i)&&nf(n,t,t.next,i)&&ra(n,i)&&ra(i,n)&&(e.push(n.i,t.i,i.i),aa(t),aa(t.next),t=s=i),t=t.next}while(t!==s);return hs(t)}function am(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mm(a,o)){let c=sf(a,o);a=hs(a,a.next),c=hs(c,c.next),sa(a,e,t,n,i,r,0),sa(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function om(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=ef(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(pm(l))}i.sort(cm);for(let r=0;r<i.length;r++)t=lm(i[r],t);return t}function cm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function lm(s,e){let t=hm(s,e);if(!t)return e;let n=sf(t,s);return hs(n,n.next),hs(t,t.next)}function hm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(tr(s,t))return t;do{if(tr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&tf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);ra(t,s)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&dm(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function dm(s,e){return Ct(s.prev,s,e.prev)<0&&Ct(e.next,s,s.next)<0}function um(s,e,t,n){let i=s;do i.z===0&&(i.z=Ol(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,fm(i)}function fm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Ol(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function pm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function tf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Dr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&tf(s,e,t,n,i,r,a,o)}function mm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!gm(s,e)&&(ra(s,e)&&ra(e,s)&&bm(s,e)&&(Ct(s.prev,s,e.prev)||Ct(s,e.prev,e))||tr(s,e)&&Ct(s.prev,s,s.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function tr(s,e){return s.x===e.x&&s.y===e.y}function nf(s,e,t,n){let i=lo(Ct(s,e,t)),r=lo(Ct(s,e,n)),a=lo(Ct(t,n,s)),o=lo(Ct(t,n,e));return!!(i!==r&&a!==o||i===0&&co(s,t,e)||r===0&&co(s,n,e)||a===0&&co(t,s,n)||o===0&&co(t,e,n))}function co(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function lo(s){return s>0?1:s<0?-1:0}function gm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&nf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ra(s,e){return Ct(s.prev,s,s.next)<0?Ct(s,e,s.next)>=0&&Ct(s,s.prev,e)>=0:Ct(s,e,s.prev)<0||Ct(s,s.next,e)<0}function bm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function sf(s,e){let t=Bl(s.i,s.x,s.y),n=Bl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nu(s,e,t,n){let i=Bl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function aa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xm(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var zl=class{static triangulate(e,t,n=2){return nm(e,t,n)}},Xn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];iu(e),su(n,e);let a=e.length;t.forEach(iu);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,su(n,t[c]);let o=zl.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function iu(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function su(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var nr=class s extends ct{constructor(e=new Jn([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new je(i,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:vm,M,v=!1,S,T,y,w;if(p){M=p.getSpacedPoints(h),v=!0,f=!1;let ne=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,ne),T=new F,y=new F,w=new F}f||(m=0,u=0,g=0,x=0);let P=o.extractPoints(l),R=P.shape,k=P.holes;if(!Xn.isClockWise(R)){R=R.reverse();for(let ne=0,G=k.length;ne<G;ne++){let ie=k[ne];Xn.isClockWise(ie)&&(k[ne]=ie.reverse())}}function B(ne){let ie=10000000000000001e-36,Te=ne[0];for(let ce=1;ce<=ne.length;ce++){let Ve=ce%ne.length,ke=ne[Ve],We=ke.x-Te.x,st=ke.y-Te.y,tt=We*We+st*st,z=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Te.x),Math.abs(Te.y)),_t=ie*z*z;if(tt<=_t){ne.splice(Ve,1),ce--;continue}Te=ke}}B(R),k.forEach(B);let L=k.length,V=R;for(let ne=0;ne<L;ne++){let G=k[ne];R=R.concat(G)}function j(ne,G,ie){return G||Xe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(G,ie)}let q=R.length;function se(ne,G,ie){let Te,ce,Ve,ke=ne.x-G.x,We=ne.y-G.y,st=ie.x-ne.x,tt=ie.y-ne.y,z=ke*ke+We*We,_t=ke*tt-We*st;if(Math.abs(_t)>Number.EPSILON){let Le=Math.sqrt(z),ft=Math.sqrt(st*st+tt*tt),fe=G.x-We/Le,mt=G.y+ke/Le,Fe=ie.x-tt/ft,He=ie.y+st/ft,I=((Fe-fe)*tt-(He-mt)*st)/(ke*tt-We*st);Te=fe+ke*I-ne.x,ce=mt+We*I-ne.y;let E=Te*Te+ce*ce;if(E<=2)return new oe(Te,ce);Ve=Math.sqrt(E/2)}else{let Le=!1;ke>Number.EPSILON?st>Number.EPSILON&&(Le=!0):ke<-Number.EPSILON?st<-Number.EPSILON&&(Le=!0):Math.sign(We)===Math.sign(tt)&&(Le=!0),Le?(Te=-We,ce=ke,Ve=Math.sqrt(z)):(Te=ke,ce=We,Ve=Math.sqrt(z/2))}return new oe(Te/Ve,ce/Ve)}let X=[];for(let ne=0,G=V.length,ie=G-1,Te=ne+1;ne<G;ne++,ie++,Te++)ie===G&&(ie=0),Te===G&&(Te=0),X[ne]=se(V[ne],V[ie],V[Te]);let $=[],te,Re=X.concat();for(let ne=0,G=L;ne<G;ne++){let ie=k[ne];te=[];for(let Te=0,ce=ie.length,Ve=ce-1,ke=Te+1;Te<ce;Te++,Ve++,ke++)Ve===ce&&(Ve=0),ke===ce&&(ke=0),te[Te]=se(ie[Te],ie[Ve],ie[ke]);$.push(te),Re=Re.concat(te)}let Ae;if(m===0)Ae=Xn.triangulateShape(V,k);else{let ne=[],G=[];for(let ie=0;ie<m;ie++){let Te=ie/m,ce=u*Math.cos(Te*Math.PI/2),Ve=g*Math.sin(Te*Math.PI/2)+x;for(let ke=0,We=V.length;ke<We;ke++){let st=j(V[ke],X[ke],Ve);Oe(st.x,st.y,-ce),Te===0&&ne.push(st)}for(let ke=0,We=L;ke<We;ke++){let st=k[ke];te=$[ke];let tt=[];for(let z=0,_t=st.length;z<_t;z++){let Le=j(st[z],te[z],Ve);Oe(Le.x,Le.y,-ce),Te===0&&tt.push(Le)}Te===0&&G.push(tt)}}Ae=Xn.triangulateShape(ne,G)}let K=Ae.length,ge=g+x;for(let ne=0;ne<q;ne++){let G=f?j(R[ne],Re[ne],ge):R[ne];v?(y.copy(S.normals[0]).multiplyScalar(G.x),T.copy(S.binormals[0]).multiplyScalar(G.y),w.copy(M[0]).add(y).add(T),Oe(w.x,w.y,w.z)):Oe(G.x,G.y,0)}for(let ne=1;ne<=h;ne++)for(let G=0;G<q;G++){let ie=f?j(R[G],Re[G],ge):R[G];v?(y.copy(S.normals[ne]).multiplyScalar(ie.x),T.copy(S.binormals[ne]).multiplyScalar(ie.y),w.copy(M[ne]).add(y).add(T),Oe(w.x,w.y,w.z)):Oe(ie.x,ie.y,d/h*ne)}for(let ne=m-1;ne>=0;ne--){let G=ne/m,ie=u*Math.cos(G*Math.PI/2),Te=g*Math.sin(G*Math.PI/2)+x;for(let ce=0,Ve=V.length;ce<Ve;ce++){let ke=j(V[ce],X[ce],Te);Oe(ke.x,ke.y,d+ie)}for(let ce=0,Ve=k.length;ce<Ve;ce++){let ke=k[ce];te=$[ce];for(let We=0,st=ke.length;We<st;We++){let tt=j(ke[We],te[We],Te);v?Oe(tt.x,tt.y+M[h-1].y,M[h-1].x+ie):Oe(tt.x,tt.y,d+ie)}}}we(),De();function we(){let ne=i.length/3;if(f){let G=0,ie=q*G;for(let Te=0;Te<K;Te++){let ce=Ae[Te];ht(ce[2]+ie,ce[1]+ie,ce[0]+ie)}G=h+m*2,ie=q*G;for(let Te=0;Te<K;Te++){let ce=Ae[Te];ht(ce[0]+ie,ce[1]+ie,ce[2]+ie)}}else{for(let G=0;G<K;G++){let ie=Ae[G];ht(ie[2],ie[1],ie[0])}for(let G=0;G<K;G++){let ie=Ae[G];ht(ie[0]+q*h,ie[1]+q*h,ie[2]+q*h)}}n.addGroup(ne,i.length/3-ne,0)}function De(){let ne=i.length/3,G=0;Me(V,G),G+=V.length;for(let ie=0,Te=k.length;ie<Te;ie++){let ce=k[ie];Me(ce,G),G+=ce.length}n.addGroup(ne,i.length/3-ne,1)}function Me(ne,G){let ie=ne.length;for(;--ie>=0;){let Te=ie,ce=ie-1;ce<0&&(ce=ne.length-1);for(let Ve=0,ke=h+m*2;Ve<ke;Ve++){let We=q*Ve,st=q*(Ve+1),tt=G+Te+We,z=G+ce+We,_t=G+ce+st,Le=G+Te+st;Ge(tt,z,_t,Le)}}}function Oe(ne,G,ie){c.push(ne),c.push(G),c.push(ie)}function ht(ne,G,ie){Qe(ne),Qe(G),Qe(ie);let Te=i.length/3,ce=b.generateTopUV(n,i,Te-3,Te-2,Te-1);et(ce[0]),et(ce[1]),et(ce[2])}function Ge(ne,G,ie,Te){Qe(ne),Qe(G),Qe(Te),Qe(G),Qe(ie),Qe(Te);let ce=i.length/3,Ve=b.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);et(Ve[0]),et(Ve[1]),et(Ve[3]),et(Ve[1]),et(Ve[2]),et(Ve[3])}function Qe(ne){i.push(c[ne*3+0]),i.push(c[ne*3+1]),i.push(c[ne*3+2])}function et(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ym(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ul[i.type]().fromJSON(i)),new s(n,e.options)}},vm={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new oe(r,a),new oe(o,c),new oe(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[i*3],u=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new oe(a,1-c),new oe(l,1-d),new oe(f,1-g),new oe(x,1-p)]:[new oe(o,1-c),new oe(h,1-d),new oe(u,1-g),new oe(m,1-p)]}};function ym(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ds=class s extends ct{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=nt(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new F,f=new oe,u=new F,g=new F,x=new F,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let b=0;b<=t;b++){let M=n+b*h*i,v=Math.sin(M),S=Math.cos(M);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*v,d.y=e[T].y,d.z=e[T].x*S,a.push(d.x,d.y,d.z),f.x=b/t,f.y=T/(e.length-1),o.push(f.x,f.y);let y=c[3*T+0]*v,w=c[3*T+1],P=c[3*T+0]*S;l.push(y,w,P)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let v=M+b*e.length,S=v,T=v+e.length,y=v+e.length+1,w=v+1;r.push(S,T,w),r.push(y,w,T)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},oa=class s extends Ro{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},En=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,f=t/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*f-a;for(let M=0;M<l;M++){let v=M*d-r;g.push(v,-b,0),x.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let M=b+l*p,v=b+l*(p+1),S=b+1+l*(p+1),T=b+1+l*p;u.push(M,v,T),u.push(v,S,T)}this.setIndex(u),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},us=class s extends ct{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],d=e,f=(t-e)/i,u=new F,g=new oe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,M=b,v=b+n+1,S=b+n+2,T=b+1;o.push(M,v,T),o.push(v,S,T)}}this.setIndex(o),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ca=class s extends ct{constructor(e=new Jn([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new je(i,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(a,2));function l(h){let d=i.length/3,f=h.extractPoints(t),u=f.shape,g=f.holes;Xn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Xn.isClockWise(b)===!0&&(g[m]=b.reverse())}let x=Xn.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];u=u.concat(b)}for(let m=0,p=u.length;m<p;m++){let b=u[m];i.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=x.length;m<p;m++){let b=x[m],M=b[0]+d,v=b[1]+d,S=b[2]+d;n.push(M,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _m(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function _m(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var la=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new F,f=new F,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,v=a+M*o,S=e*Math.cos(v),T=Math.sqrt(e*e-S*S),y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let P=w/t,R=i+P*r;d.x=-T*Math.cos(R),d.y=S,d.z=T*Math.sin(R),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(P+y,1-M),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let M=h[p][b+1],v=h[p][b],S=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&u.push(M,v,T),(p!==n-1||c<Math.PI)&&u.push(v,S,T)}this.setIndex(u),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ha=class s extends ct{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],d=[],f=new F,u=new F,g=new F;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=i;p++){let b=p/i*r;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),l.push(u.x,u.y,u.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(p/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let p=(i+1)*x+m-1,b=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,v=(i+1)*x+m;c.push(p,b,v),c.push(b,M,v)}this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function _s(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(ru(i))i.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(ru(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function $t(s){let e={};for(let t=0;t<s.length;t++){let n=_s(s[t]);for(let i in n)e[i]=n[i]}return e}function ru(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Mm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Sh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var rf={clone:_s,merge:$t},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(i.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fs=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fo=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uo=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Nr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Tm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function au(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Em(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var $n=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends $n{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:r=e,o=2*t-n;break;case Nl:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dl:a=e,c=2*n-t;break;case Nl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-u)*m+(1.5+u)*x+.5*g,v=u*m-u*x;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+b*a[l+S]+M*a[c+S]+v*a[d+S];return r}},Bo=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},zo=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class extends $n{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(i-t),x=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*g;return r}let f=o*2,u=e-1;for(let g=0;g!==o;++g){let x=a[l+g],m=a[c+g],p=u*f+g*2,b=d[p],M=d[p+1],v=e*f+g*2,S=h[v],T=h[v+1],y=Rm(n,t,b,S,i);r[g]=af(y,x,M,T,m)}return r}};function af(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Am(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Rm(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=af(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=Am(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fi(t,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fi(e.times,Array),values:Fi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Nr(e.settings)&&(n.settings={inTangents:Fi(e.settings.inTangents,Array),outTangents:Fi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case is:t=this.InterpolantFactoryMethodDiscrete;break;case ss:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth;break;case kl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return ss;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Nr(this.settings)&&(ou(this.settings.inTangents,e),ou(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Nr(this.settings)&&(cu(this.settings.inTangents,e),cu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&up(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[u+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Nr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ou(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function cu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=ss;var xi=class extends ln{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=is;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};da.prototype.ValueTypeName="color";var vi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};vi.prototype.ValueTypeName="number";var Ho=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},yi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends ln{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=is;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Gi.prototype.ValueTypeName="vector";var ua=class{constructor(e="",t=-1,n=[],i=zu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Pm(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ln.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Tm(c);c=au(c,1,h),l=au(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new vi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],f=i[d];f||(i[d]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Cm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vi;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return da;case"quaternion":return yi;case"bool":case"boolean":return xi;case"string":return _i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Pm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Cm(s.type);if(s.times===void 0){let n=[],i=[];Em(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Nr(s.settings)&&(t.settings={inTangents:Fi(s.settings.inTangents,Float32Array),outTangents:Fi(s.settings.outTangents,Float32Array)}),t}var jn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(lu(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!lu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function lu(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vo=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},of=new Vo,Zn=class{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},Gl=class extends Error{constructor(e,t){super(e),this.response=t}},ir=class extends Zn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=jn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ui[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=f?parseInt(f):0,g=u!==0,x=0,m=new ReadableStream({start(p){b();function b(){d.read().then(({done:M,value:v})=>{if(M)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:u});for(let T=0,y=h.length;T<y;T++){let w=h[T];w.onProgress&&w.onProgress(S)}p.enqueue(v),b()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Gl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return l.arrayBuffer().then(g=>u.decode(g))}}}).then(l=>{jn.add(`file:${e}`,l);let h=ui[e];delete ui[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onLoad&&u.onLoad(l)}}).catch(l=>{let h=ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Us=new WeakMap,Wo=class extends Zn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Us.get(a);d===void 0&&(d=[],Us.set(a,d)),d.push({onLoad:t,onError:i})}return a}let o=Ws("img");function c(){h(),t&&t(this);let d=Us.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Us.delete(this),r.manager.itemEnd(e)}function l(d){h(),i&&i(d),jn.remove(`image:${e}`);let f=Us.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(d)}Us.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),jn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Hi=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let r=new Bt,a=new Wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},sr=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Cl=new Ke,hu=new F,du=new F,rr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(hu),du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(du),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ho=new F,uo=new nn,qn=new F,fa=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,uo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ho,uo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ni=new F,uu=new oe,fu=new oe,Ut=class extends fa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,uu,fu),t.subVectors(fu,uu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hl=class extends rr{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pa=class extends sr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Vl=class extends rr{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}},ma=class extends sr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ps=class extends fa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wl=class extends rr{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pl=new WeakMap,ba=class extends Zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Pl.has(a)===!0?(i&&i(Pl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return jn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Pl.set(c,l),jn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});jn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Os=-90,Bs=1,ar=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ut(Os,Bs,e,t);i.layers=this.layers,this.add(i);let r=new Ut(Os,Bs,e,t);r.layers=this.layers,this.add(r);let a=new Ut(Os,Bs,e,t);a.layers=this.layers,this.add(a);let o=new Ut(Os,Bs,e,t);o.layers=this.layers,this.add(o);let c=new Ut(Os,Bs,e,t);c.layers=this.layers,this.add(c);let l=new Ut(Os,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qo=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",Im=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",km="[^"+Th.replace("\\.","")+"]",Lm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Dm=/(WCOD+)?/.source.replace("WCOD",km),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Um=new RegExp("^"+Lm+Dm+Nm+Fm+"$"),Om=["material","materials","bones","map"],ql=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(e){let t=Um.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=ql;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var pu=new Ke,or=class{constructor(e,t,n=0,i=1/0){this.ray=new Oi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pu),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(mu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Xl(e[i],this,n,t);return n.sort(mu),n}};function mu(s,e){return s.distance-e.distance}function Xl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Xl(r[a],e,t,!0)}}var jl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Ah(s,e,t,n){let i=Bm(n);switch(t){case dh:return s*e;case Zo:return s*e/i.components*i.byteLength;case Qo:return s*e/i.components*i.byteLength;case Vi:return s*e*2/i.components*i.byteLength;case ec:return s*e*2/i.components*i.byteLength;case uh:return s*e*3/i.components*i.byteLength;case Rn:return s*e*4/i.components*i.byteLength;case tc:return s*e*4/i.components*i.byteLength;case ya:case _a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ma:case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(s,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(s,8)*Math.max(e,8)/2;case ac:case oc:case lc:case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cc:case Sa:case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Ac:case Rc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cc:case Pc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ta:case Ic:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bm(s){switch(s){case hn:case oh:return{byteLength:1,components:1};case ur:case ch:case zn:return{byteLength:2,components:1};case Jo:case $o:return{byteLength:2,components:4};case Bn:case Yo:case vn:return{byteLength:4,components:1};case lh:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Gm(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let x=d[u];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,ng=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Lg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Bg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$g=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,E0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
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
}`,K0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,eb=`uniform vec3 diffuse;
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
}`,tb=`#include <common>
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
}`,nb=`uniform vec3 diffuse;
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
}`,ib=`#define LAMBERT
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
}`,sb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rb=`#define MATCAP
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
}`,ab=`#define MATCAP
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
}`,ob=`#define NORMAL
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
}`,cb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lb=`#define PHONG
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
}`,hb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,db=`#define STANDARD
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
}`,ub=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,fb=`#define TOON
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
}`,pb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,mb=`uniform float size;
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
}`,gb=`uniform vec3 diffuse;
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
}`,bb=`#include <common>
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
}`,xb=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,vb=`uniform float rotation;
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
}`,yb=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Hm,alphahash_pars_fragment:Vm,alphamap_fragment:Wm,alphamap_pars_fragment:qm,alphatest_fragment:Xm,alphatest_pars_fragment:jm,aomap_fragment:Km,aomap_pars_fragment:Ym,batching_pars_vertex:Jm,batching_vertex:$m,begin_vertex:Zm,beginnormal_vertex:Qm,bsdfs:eg,iridescence_fragment:tg,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:rg,clipping_planes_vertex:ag,color_fragment:og,color_pars_fragment:cg,color_pars_vertex:lg,color_vertex:hg,common:dg,defaultnormal_vertex:ug,displacementmap_pars_vertex:fg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:bg,colorspace_pars_fragment:xg,envmap_fragment:vg,envmap_common_pars_fragment:yg,envmap_pars_fragment:_g,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Lg,envmap_vertex:wg,fog_vertex:Sg,fog_pars_vertex:Tg,fog_fragment:Eg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:kg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ng,lights_phong_fragment:Fg,lights_phong_pars_fragment:Ug,lights_physical_fragment:Og,lights_physical_pars_fragment:Bg,lights_fragment_begin:zg,lights_fragment_maps:Gg,lights_fragment_end:Hg,lightprobes_pars_fragment:Vg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:Xg,logdepthbuf_vertex:jg,map_fragment:Kg,map_pars_fragment:Yg,map_particle_fragment:Jg,map_particle_pars_fragment:$g,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:e0,morphcolor_vertex:t0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:a0,normal_pars_fragment:o0,normal_pars_vertex:c0,normal_vertex:l0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:b0,project_vertex:x0,dithering_fragment:v0,dithering_pars_fragment:y0,roughnessmap_fragment:_0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:S0,shadowmap_vertex:T0,shadowmask_pars_fragment:E0,skinbase_vertex:A0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:P0,specularmap_fragment:I0,specularmap_pars_fragment:k0,tonemapping_fragment:L0,tonemapping_pars_fragment:D0,transmission_fragment:N0,transmission_pars_fragment:F0,uv_pars_fragment:U0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:z0,background_vert:G0,background_frag:H0,backgroundCube_vert:V0,backgroundCube_frag:W0,cube_vert:q0,cube_frag:X0,depth_vert:j0,depth_frag:K0,distance_vert:Y0,distance_frag:J0,equirect_vert:$0,equirect_frag:Z0,linedashed_vert:Q0,linedashed_frag:eb,meshbasic_vert:tb,meshbasic_frag:nb,meshlambert_vert:ib,meshlambert_frag:sb,meshmatcap_vert:rb,meshmatcap_frag:ab,meshnormal_vert:ob,meshnormal_frag:cb,meshphong_vert:lb,meshphong_frag:hb,meshphysical_vert:db,meshphysical_frag:ub,meshtoon_vert:fb,meshtoon_frag:pb,points_vert:mb,points_frag:gb,shadow_vert:bb,shadow_frag:xb,sprite_vert:vb,sprite_frag:yb},Ee={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ti={basic:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:$t([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:$t([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:$t([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:$t([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:$t([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:$t([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:$t([Ee.common,Ee.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:$t([Ee.lights,Ee.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ti.physical={uniforms:$t([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Nc={r:0,b:0,g:0},_b=new Ke,Pf=new Ye;Pf.set(-1,0,0,0,1,0,0,0,1);function Mb(s,e,t,n,i,r){let a=new ze(0),o=i===!0?0:1,c,l,h=null,d=0,f=null;function u(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let v=b.backgroundBlurriness>0;M=e.get(M,v)}return M}function g(b){let M=!1,v=u(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),M=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,M){let v=u(M);v&&v.isCubeTexture?(l===void 0&&(l=new Ze(new qt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:_s(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_b.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pf),l.material.toneMapped=rt.getTransfer(v.colorSpace)!==vt,(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ze(new En(2,2),new xt({name:"BackgroundMaterial",uniforms:_s(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=rt.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(Nc,Sh(s)),t.buffers.color.setClear(Nc.r,Nc.g,Nc.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:x,dispose:p}}function wb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(k,U,B,L,V){let j=!1,q=d(k,L,B,U);r!==q&&(r=q,l(r.object)),j=u(k,L,B,V),j&&g(k,L,B,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(k,U,B,L),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function l(k){return s.bindVertexArray(k)}function h(k){return s.deleteVertexArray(k)}function d(k,U,B,L){let V=L.wireframe===!0,j=n[U.id];j===void 0&&(j={},n[U.id]=j);let q=k.isInstancedMesh===!0?k.id:0,se=j[q];se===void 0&&(se={},j[q]=se);let X=se[B.id];X===void 0&&(X={},se[B.id]=X);let $=X[V];return $===void 0&&($=f(c()),X[V]=$),$}function f(k){let U=[],B=[],L=[];for(let V=0;V<t;V++)U[V]=0,B[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:L,object:k,attributes:{},index:null}}function u(k,U,B,L){let V=r.attributes,j=U.attributes,q=0,se=B.getAttributes();for(let X in se)if(se[X].location>=0){let te=V[X],Re=j[X];if(Re===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(Re=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(Re=k.instanceColor)),te===void 0||te.attribute!==Re||Re&&te.data!==Re.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function g(k,U,B,L){let V={},j=U.attributes,q=0,se=B.getAttributes();for(let X in se)if(se[X].location>=0){let te=j[X];te===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(te=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(te=k.instanceColor));let Re={};Re.attribute=te,te&&te.data&&(Re.data=te.data),V[X]=Re,q++}r.attributes=V,r.attributesNum=q,r.index=L}function x(){let k=r.newAttributes;for(let U=0,B=k.length;U<B;U++)k[U]=0}function m(k){p(k,0)}function p(k,U){let B=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;B[k]=1,L[k]===0&&(s.enableVertexAttribArray(k),L[k]=1),V[k]!==U&&(s.vertexAttribDivisor(k,U),V[k]=U)}function b(){let k=r.newAttributes,U=r.enabledAttributes;for(let B=0,L=U.length;B<L;B++)U[B]!==k[B]&&(s.disableVertexAttribArray(B),U[B]=0)}function M(k,U,B,L,V,j,q){q===!0?s.vertexAttribIPointer(k,U,B,V,j):s.vertexAttribPointer(k,U,B,L,V,j)}function v(k,U,B,L){x();let V=L.attributes,j=B.getAttributes(),q=U.defaultAttributeValues;for(let se in j){let X=j[se];if(X.location>=0){let $=V[se];if($===void 0&&(se==="instanceMatrix"&&k.instanceMatrix&&($=k.instanceMatrix),se==="instanceColor"&&k.instanceColor&&($=k.instanceColor)),$!==void 0){let te=$.normalized,Re=$.itemSize,Ae=e.get($);if(Ae===void 0)continue;let K=Ae.buffer,ge=Ae.type,we=Ae.bytesPerElement,De=ge===s.INT||ge===s.UNSIGNED_INT||$.gpuType===Yo;if($.isInterleavedBufferAttribute){let Me=$.data,Oe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ht=$.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ge=0;Ge<X.locationSize;Ge++)p(X.location+Ge,Me.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ge=0;Ge<X.locationSize;Ge++)m(X.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ge=0;Ge<X.locationSize;Ge++)M(X.location+Ge,Re/X.locationSize,ge,te,Oe*we,(ht+Re/X.locationSize*Ge)*we,De)}else{if($.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)p(X.location+Me,$.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<X.locationSize;Me++)m(X.location+Me);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Me=0;Me<X.locationSize;Me++)M(X.location+Me,Re/X.locationSize,ge,te,Re*we,Re/X.locationSize*Me*we,De)}}else if(q!==void 0){let te=q[se];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(X.location,te);break;case 3:s.vertexAttrib3fv(X.location,te);break;case 4:s.vertexAttrib4fv(X.location,te);break;default:s.vertexAttrib1fv(X.location,te)}}}}b()}function S(){P();for(let k in n){let U=n[k];for(let B in U){let L=U[B];for(let V in L){let j=L[V];for(let q in j)h(j[q].object),delete j[q];delete L[V]}}delete n[k]}}function T(k){if(n[k.id]===void 0)return;let U=n[k.id];for(let B in U){let L=U[B];for(let V in L){let j=L[V];for(let q in j)h(j[q].object),delete j[q];delete L[V]}}delete n[k.id]}function y(k){for(let U in n){let B=n[U];for(let L in B){let V=B[L];if(V[k.id]===void 0)continue;let j=V[k.id];for(let q in j)h(j[q].object),delete j[q];delete V[k.id]}}}function w(k){for(let U in n){let B=n[U],L=k.isInstancedMesh===!0?k.id:0,V=B[L];if(V!==void 0){for(let j in V){let q=V[j];for(let se in q)h(q[se].object),delete q[se];delete V[j]}delete B[L],Object.keys(B).length===0&&delete n[U]}}}function P(){R(),a=!0,r!==i&&(r=i,l(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Sb(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let u=0;u<h;u++)f+=l[u];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Rn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==hn&&y!==vn&&!w&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ue("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:T}}function Eb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Un,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,M=b*4,v=p.clippingState||null;c.value=v,v=h(g,f,M,u);for(let S=0;S!==M;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=u+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=u;M!==x;++M,v+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ca=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qt(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:ms});r.uniforms.tEquirect.value=t;let a=new Ze(i,r),o=t.minFilter;return t.minFilter===An&&(t.minFilter=Ot),new ar(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},cf=256,Ab=3,Rb=20,If=256,kf=16,Cb=3,Pb=new F,Ib=new ze,Uc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ar(1,10,null),this._boxMesh=new Ze(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Pb}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Ib));let m=new ar(n,i,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,yh(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===hr?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lf(e,!1,!1),n=Math.log2(e)-Ab;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xs||e.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kb(),this._integrationMaterial=Lb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Cb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(If*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Db());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function lf(s,e,t){return new Ca(s,{minFilter:An,generateMipmaps:e,type:zn,colorSpace:tn,depthBuffer:t})}function Pa(s,e,t){return new xt({name:s,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Xt,blending:ms,depthTest:!1,depthWrite:!1})}function kb(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${If}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lb(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Db(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hf(){return Pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function df(){return Pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Xo||u===jo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new Ca(g.height);return x.fromEquirectangularTexture(s,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Xo||u===jo,x=u===xs||u===hr;if(g||x){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Uc(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return g&&b&&b.height>0||x&&b&&c(b)?(n===null&&(n=new Uc(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===Xo?f.mapping=xs:u===jo&&(f.mapping=hr),f}function c(f){let u=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&u++;return u===g}function l(f){let u=f.target;u.removeEventListener("dispose",l);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Fb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ns("WebGLRenderer: "+n+" extension not supported."),i}}}function Ub(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?qr:Wr,v=new M(Math.ceil(b/3)*6,1),S=v.array;if(x!==null){let y=x.array;p=x.version;for(let w=0,P=0;w<b;w+=3){let R=y[w+0],k=y[w+1],U=y[w+2];S[P++]=R,S[P++]=k,S[P++]=k,S[P++]=U,S[P++]=U,S[P++]=R}}else{p=m.version;for(let y=0,w=0;y<b;y+=3){let P=y+0,R=y+1,k=y+2;S[w++]=P,S[w++]=R,S[w++]=R,S[w++]=k,S[w++]=k,S[w++]=P}}v.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,v)}function f(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in i){let x=i[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:u}}function Ob(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function l(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*a,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Bb(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function zb(s,e,t){let n=new WeakMap,i=new bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*S*4*d),y=new Hr(T,v,S,d);y.type=vn,y.needsUpdate=!0;let w=M*4;for(let R=0;R<d;R++){let k=m[R],U=p[R],B=b[R],L=v*S*4*R;for(let V=0;V<k.count;V++){let j=V*w;u===!0&&(i.fromBufferAttribute(k,V),T[L+j+0]=i.x,T[L+j+1]=i.y,T[L+j+2]=i.z,T[L+j+3]=0),g===!0&&(i.fromBufferAttribute(U,V),T[L+j+4]=i.x,T[L+j+5]=i.y,T[L+j+6]=i.z,T[L+j+7]=0),x===!0&&(i.fromBufferAttribute(B,V),T[L+j+8]=i.x,T[L+j+9]=i.y,T[L+j+10]=i.z,T[L+j+11]=B.itemSize===4?i.w:1)}}f={count:d,texture:y,size:new oe(v,S)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Gb(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Hb={[eh]:"LINEAR_TONE_MAPPING",[th]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[va]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function Vb(s,e,t,n,i,r){let a=new mn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ct;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let d=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ze(h,d),u=new ps(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,b=null,M=[],v=!1;this.setSize=function(S,T){a.setSize(S,T),o!==null&&o.setSize(S,T),c!==null&&c.setSize(S,T);for(let y=0;y<M.length;y++){let w=M[y];w.setSize&&w.setSize(S,T)}},this.setEffects=function(S){M=S,v=M.length>0&&M[0].isRenderPass===!0;let T=a.width,y=a.height;M.length>0&&o===null&&(o=new mn(T,y,{type:zn,depthBuffer:!1,stencilBuffer:!1}),c=new mn(T,y,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&M.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new bi(T,y),r===!0&&(l.format=wi,l.type=ys)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<M.length;P++){let R=M[P];R.setSize&&R.setSize(T,y),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(S,T){if(m||S.toneMapping===Qn&&M.length===0)return!1;if(b=T,T!==null){let y=T.width,w=T.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return v===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Qn,!0},this.hasRenderPass=function(){return v},this.end=function(S,T){S.toneMapping=p,m=!0;let y=a,w=o;for(let P=0;P<M.length;P++){let R=M[P];R.enabled!==!1&&(R.render(S,w,y,T),R.needsSwap!==!1&&(y=w,w=w===o?c:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,d.defines={},rt.getTransfer(g)===vt&&(d.defines.SRGB_TRANSFER="");let P=Hb[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(b),S.render(f,u),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Lf=new Bt,Df=new bi(1,1),Nf=new $r(1),Ff=new Hr,Uf=new So,Of=new Yr,uf=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function mr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=uf[i];if(r===void 0&&(r=new Float32Array(i),uf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Bc(s,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Wb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function Xb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function jb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function Kb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;gf.set(n),s.uniformMatrix2fv(this.addr,!1,gf),Gt(t,n)}}function Yb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;mf.set(n),s.uniformMatrix3fv(this.addr,!1,mf),Gt(t,n)}}function Jb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;pf.set(n),s.uniformMatrix4fv(this.addr,!1,pf),Gt(t,n)}}function $b(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Zb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function Qb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function tx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function zc(s){return s.version===0&&(s.compareFunction=gh,s.needsUpdate=!0),s}function rx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=zc(Df):r=Lf,t.setTexture2D(e||r,i)}function ax(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Uf,i)}function ox(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=zc(Nf):r=Of,t.setTextureCube(e||r,i)}function cx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ff,i)}function lx(s){switch(s){case 5126:return Wb;case 35664:return qb;case 35665:return Xb;case 35666:return jb;case 35674:return Kb;case 35675:return Yb;case 35676:return Jb;case 5124:case 35670:return $b;case 35667:case 35671:return Zb;case 35668:case 35672:return Qb;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return cx}}function hx(s,e){s.uniform1fv(this.addr,e)}function dx(s,e){let t=mr(e,this.size,2);s.uniform2fv(this.addr,t)}function ux(s,e){let t=mr(e,this.size,3);s.uniform3fv(this.addr,t)}function fx(s,e){let t=mr(e,this.size,4);s.uniform4fv(this.addr,t)}function px(s,e){let t=mr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mx(s,e){let t=mr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gx(s,e){let t=mr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function bx(s,e){s.uniform1iv(this.addr,e)}function xx(s,e){s.uniform2iv(this.addr,e)}function vx(s,e){s.uniform3iv(this.addr,e)}function yx(s,e){s.uniform4iv(this.addr,e)}function _x(s,e){s.uniform1uiv(this.addr,e)}function Mx(s,e){s.uniform2uiv(this.addr,e)}function wx(s,e){s.uniform3uiv(this.addr,e)}function Sx(s,e){s.uniform4uiv(this.addr,e)}function Tx(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=zc(Df):a=Lf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Ex(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Uf,r[a])}function Ax(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=zc(Nf):a=Of;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Rx(s,e,t){let n=this.cache,i=e.length,r=Bc(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ff,r[a])}function Cx(s){switch(s){case 5126:return hx;case 35664:return dx;case 35665:return ux;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return bx;case 35667:case 35671:return xx;case 35668:case 35672:return vx;case 35669:case 35673:return yx;case 5125:return _x;case 36294:return Mx;case 36295:return wx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}var Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lx(t.type)}},Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cx(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function bf(s,e){s.seq.push(e),s.map[e.id]=e}function Px(s,e,t){let n=s.name,i=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),a=Rh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){bf(t,l===void 0?new Ph(o,s,e):new Ih(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new kh(o),bf(t,d)),t=d}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Px(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function xf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ix=37297,kx=0;function Lx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vf=new Ye;function Dx(s){rt._getMatrix(vf,rt.workingColorSpace,s);let e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case zr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Lx(s.getShaderSource(e),o)}else return r}function Nx(s,e){let t=Dx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fx={[eh]:"Linear",[th]:"Reinhard",[nh]:"Cineon",[va]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[ih]:"Custom"};function Ux(s,e){let t=Fx[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fc=new F;function Ox(){rt.getLuminanceCoefficients(Fc);let s=Fc.x.toFixed(4),e=Fc.y.toFixed(4),t=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function zx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ra(s){return s!==""}function _f(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(s){return s.replace(Hx,Vx)}function Vx(s,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lh(t)}var Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(s){return s.replace(Wx,qx)}function qx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Xx={[xa]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function jx(s){return Xx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kx={[hr]:"ENVMAP_MODE_REFRACTION"};function Yx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jx={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[Uu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function $x(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Jx[s.combine]||"ENVMAP_BLENDING_NONE"}function Zx(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=jx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yx(t),d=$x(t),f=Bx(t),u=zx(r),g=i.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ra).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(x=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?it.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Nx("linearToOutputTexel",t.outputColorSpace),Ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Lh(a),a=_f(a,t),a=Mf(a,t),o=Lh(o),o=_f(o,t),o=Mf(o,t),a=wf(a),o=wf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+x+a,M=p+m+o,v=xf(i,i.VERTEX_SHADER,b),S=xf(i,i.FRAGMENT_SHADER,M);i.attachShader(g,v),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(R){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(g)||"",U=i.getShaderInfoLog(v)||"",B=i.getShaderInfoLog(S)||"",L=k.trim(),V=U.trim(),j=B.trim(),q=!0,se=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,v,S);else{let X=yf(i,v,"vertex"),$=yf(i,S,"fragment");Xe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+X+`
`+$)}else L!==""?Ue("WebGLProgram: Program Info Log:",L):(V===""||j==="")&&(se=!1);se&&(R.diagnostics={runnable:q,programLog:L,vertexShader:{log:V,prefix:x},fragmentShader:{log:j,prefix:m}})}i.deleteShader(v),i.deleteShader(S),y=new pr(i,g),w=Gx(i,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(g,Ix)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=S,this}var Qx=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nh(e),t.set(e,n)),n}},Nh=class{constructor(e){this.id=Qx++,this.code=e,this.usedTimes=0}};function ev(s){return s===Vi||s===Sa||s===Ta}function tv(s,e,t,n,i,r){let a=new js,o=new Dh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,w,P,R,k,U){let B=R.fog,L=k.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=e.get(y.envMap||V,j),se=f[y.type],X=n.precision;y.precision!==null&&(X=n.getMaxPrecision(y.precision),X!==y.precision&&Ue("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=$!==void 0?$.length:0,Re=0;L.morphAttributes.position!==void 0&&(Re=1),L.morphAttributes.normal!==void 0&&(Re=2),L.morphAttributes.color!==void 0&&(Re=3);let Ae,K,ge,we;if(se){let Se=ti[se];Ae=Se.vertexShader,K=Se.fragmentShader}else{Ae=y.vertexShader,K=y.fragmentShader;let Se=o.getVertexShaderStage(y),dt=o.getFragmentShaderStage(y);o.update(y,Se,dt),ge=Se.id,we=dt.id}let De=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),Oe=k.isInstancedMesh===!0,ht=k.isBatchedMesh===!0,Ge=!!y.map,Qe=!!y.matcap,et=!!q,ne=et&&q.isPMREMTexture===!0,G=!!y.aoMap,ie=!!y.lightMap,Te=!!y.bumpMap&&y.wireframe===!1,ce=!!y.normalMap,Ve=!!y.displacementMap,ke=!!y.emissiveMap,We=!!y.metalnessMap,st=!!y.roughnessMap,tt=y.anisotropy>0,z=y.clearcoat>0,_t=y.diffuseRoughness>0,Le=y.dispersion>0,ft=y.retroreflectivity>0,fe=y.iridescence>0,mt=y.sheen>0,Fe=y.transmission>0,He=tt&&!!y.anisotropyMap,I=z&&!!y.clearcoatMap,E=z&&!!y.clearcoatNormalMap,W=z&&!!y.clearcoatRoughnessMap,le=_t&&!!y.diffuseRoughnessMap,ee=fe&&!!y.iridescenceMap,xe=fe&&!!y.iridescenceThicknessMap,de=mt&&!!y.sheenColorMap,J=mt&&!!y.sheenRoughnessMap,Z=!!y.specularMap,ve=!!y.specularColorMap,N=!!y.specularIntensityMap,Q=Fe&&!!y.transmissionMap,Y=Fe&&!!y.thicknessMap,ye=!!y.gradientMap,pe=!!y.alphaMap,_e=y.alphaTest>0,Ie=!!y.alphaHash,$e=!!y.extensions,he=Qn;y.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(he=s.toneMapping);let Be=ne?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Je={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:Ae,fragmentShader:K,defines:y.defines,customVertexShaderID:ge,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:ht,batchingColor:ht&&k._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&k.instanceColor!==null,instancingMorph:Oe&&k.morphTexture!==null,outputColorSpace:De===null?s.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ge,matcap:Qe,envMap:et,envMapMode:et&&q.mapping,envMapPMREM:ne,envMapMaxLod:ne?Be.length-1:null,envMapSize:ne?Be[0].width:null,aoMap:G,lightMap:ie,bumpMap:Te,normalMap:ce,displacementMap:Ve,emissiveMap:ke,normalMapObjectSpace:ce&&y.normalMapType===Hu,normalMapTangentSpace:ce&&y.normalMapType===kc,packedNormalMap:ce&&y.normalMapType===kc&&ev(y.normalMap.format),metalnessMap:We,roughnessMap:st,anisotropy:tt,anisotropyMap:He,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:_t,diffuseRoughnessMap:le,dispersion:Le,retroreflection:ft,iridescence:fe,iridescenceMap:ee,iridescenceThicknessMap:xe,sheen:mt,sheenColorMap:de,sheenRoughnessMap:J,specularMap:Z,specularColorMap:ve,specularIntensityMap:N,transmission:Fe,transmissionMap:Q,thicknessMap:Y,gradientMap:ye,opaque:y.transparent===!1&&y.blending===lr&&y.alphaToCoverage===!1,alphaMap:pe,alphaTest:_e,alphaHash:Ie,combine:y.combine,mapUv:Ge&&u(y.map.channel),aoMapUv:G&&u(y.aoMap.channel),lightMapUv:ie&&u(y.lightMap.channel),bumpMapUv:Te&&u(y.bumpMap.channel),normalMapUv:ce&&u(y.normalMap.channel),displacementMapUv:Ve&&u(y.displacementMap.channel),emissiveMapUv:ke&&u(y.emissiveMap.channel),metalnessMapUv:We&&u(y.metalnessMap.channel),roughnessMapUv:st&&u(y.roughnessMap.channel),anisotropyMapUv:He&&u(y.anisotropyMap.channel),clearcoatMapUv:I&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(y.sheenRoughnessMap.channel),specularMapUv:Z&&u(y.specularMap.channel),specularColorMapUv:ve&&u(y.specularColorMap.channel),specularIntensityMapUv:N&&u(y.specularIntensityMap.channel),transmissionMapUv:Q&&u(y.transmissionMap.channel),thicknessMapUv:Y&&u(y.thicknessMap.channel),alphaMapUv:pe&&u(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ce||tt),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(Ge||pe),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:Ge&&y.map.isVideoTexture===!0&&rt.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:ke&&y.emissiveMap.isVideoTexture===!0&&rt.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tt,flipSided:y.side===Xt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)w.push(P),w.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(w,y),p(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function p(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let w=f[y.type],P;if(w){let R=ti[w];P=rf.clone(R.uniforms)}else P=y.uniforms;return P}function M(y,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new Zx(s,w,y,i),l.push(P),h.set(w,P)),P}function v(y){if(--y.usedTimes===0){let w=l.indexOf(y);l[w]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:T}}function nv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function iv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Tf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ef(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,x,m,p){let b=s[e];return b===void 0?(b={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},s[e]=b):(b.id=f.id,b.object=f,b.geometry=u,b.material=g,b.materialVariant=a(f),b.groupOrder=x,b.renderOrder=f.renderOrder,b.z=m,b.group=p),e++,b}function c(f,u,g,x,m,p,b){b.reversedDepth===!0&&(m=-m);let M=o(f,u,g,x,m,p);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function l(f,u,g,x,m,p){let b=o(f,u,g,x,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?i.unshift(b):t.unshift(b)}function h(f,u){t.length>1&&t.sort(f||iv),n.length>1&&n.sort(u||Tf),i.length>1&&i.sort(u||Tf)}function d(){for(let f=e,u=s.length;f<u;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:d,sort:h}}function sv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Ef,s.set(n,[a])):i>=r.length?(a=new Ef,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function rv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ze};break;case"SpotLight":t={position:new F,direction:new F,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function av(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ov=0;function cv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lv(s){let e=new rv,t=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new Ke,a=new Ke;function o(l){let h=0,d=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,b=0,M=0,v=0,S=0,T=0,y=0,w=0,P=0,R=0;l.sort(cv);for(let U=0,B=l.length;U<B;U++){let L=l[U],V=L.color,j=L.intensity,q=L.distance,se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Vi?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*j,d+=V.g*j,f+=V.b*j;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],j);R++}else if(L.isSunLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,te=t.get(L);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=te,n.sunShadowMap[g]=se;let Re=$.getViewportCount();for(let Ae=0;Ae<Re;Ae++)n.sunShadowMatrix[x+Ae]=$.getMatrix(Ae),n.sunShadowCascade[x+Ae]=$._cascadeData[Ae];x+=Re,g++}n.sun[u]=X,u++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,te=t.get(L);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=X,m++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(V).multiplyScalar(j),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[b]=X;let $=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,$.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[b]=$.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,n.spotShadow[b]=te,n.spotShadowMap[b]=se,y++}b++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(V).multiplyScalar(j),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=X,M++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let $=L.shadow,te=t.get(L);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=se,n.pointShadowMatrix[p]=L.shadow.matrix,T++}n.point[p]=X,p++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(j),X.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[v]=X,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let k=n.hash;(k.sunLength!==u||k.directionalLength!==m||k.pointLength!==p||k.spotLength!==b||k.rectAreaLength!==M||k.hemiLength!==v||k.numSunShadows!==g||k.numDirectionalShadows!==S||k.numPointShadows!==T||k.numSpotShadows!==y||k.numSpotMaps!==w||k.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=m,n.spot.length=b,n.rectArea.length=M,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,k.sunLength=u,k.directionalLength=m,k.pointLength=p,k.spotLength=b,k.rectAreaLength=M,k.hemiLength=v,k.numSunShadows=g,k.numDirectionalShadows=S,k.numPointShadows=T,k.numSpotShadows=y,k.numSpotMaps=w,k.numLightProbes=R,n.version=ov++)}function c(l,h){let d=0,f=0,u=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let b=0,M=l.length;b<M;b++){let v=l[b];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),f++}else if(v.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Af(s){let e=new lv(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function hv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Af(s),e.set(i,[o])):r>=a.length?(o=new Af(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],pv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Rf=new Ke,Aa=new F,Ch=new F;function mv(s,e,t){let n=new Bi,i=new oe,r=new oe,a=new bt,o=new Fo,c=new Uo,l={},h=t.maxTextureSize,d={[xn]:Xt,[Xt]:xn,[Tt]:Tt},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:dv,fragmentShader:uv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let p=this.type;this.render=function(T,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===xu&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ms),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==this.type;B&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=T.length;L<V;L++){let j=T[L],q=j.shadow;if(q===void 0){Ue("WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let se=q.getFrameExtents();i.multiply(se),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/se.x),i.x=r.x*se.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/se.y),i.y=r.y*se.y,q.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=X,q.map===null||B===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===cr){if(j.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new mn(i.x,i.y,{format:Vi,type:zn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),q.map.texture.name=j.name+".shadowMap",q.map.depthTexture=new bi(i.x,i.y,vn),q.map.depthTexture.name=j.name+".shadowMapDepth",q.map.depthTexture.format=pi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=kt,q.map.depthTexture.magFilter=kt}else j.isPointLight?(q.map=new Ca(i.x),q.map.depthTexture=new $r(i.x,Bn)):(q.map=new mn(i.x,i.y),q.map.depthTexture=new bi(i.x,i.y,Bn)),q.map.depthTexture.name=j.name+".shadowMap",q.map.depthTexture.format=pi,this.type===xa?(q.map.depthTexture.compareFunction=X?mh:ph,q.map.depthTexture.minFilter=Ot,q.map.depthTexture.magFilter=Ot):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=kt,q.map.depthTexture.magFilter=kt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let $=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();j.isPointLight!==!0&&q.updateMatrices(j,w);let te=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let Re=0;Re<$;Re++){let Ae=q.getCamera(Re);if(j.isPointLight){let K=q.camera,ge=q.matrix,we=j.distance||K.far;we!==K.far&&(K.far=we,K.updateProjectionMatrix()),Aa.setFromMatrixPosition(j.matrixWorld),K.position.copy(Aa),Ch.copy(K.position),Ch.add(fv[Re]),K.up.copy(pv[Re]),K.lookAt(Ch),K.updateMatrixWorld(),ge.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Rf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Rf,K.coordinateSystem,K.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,Re),s.clear();else{Re===0&&(s.setRenderTarget(q.map),s.clear());let K=q.getViewport(Re);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(a)}n=q.getFrustum(Re),v(y,w,Ae,j,te,this.type)}q.isPointLightShadow!==!0&&this.type===cr&&b(q,w),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(P,R,k)};function b(T,y){let w=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new mn(i.x,i.y,{format:Vi,type:zn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(y,null,w,f,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(y,null,w,u,x,null)}function M(T,y,w,P){let R=null,k=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)R=k;else if(R=w.isPointLight===!0?c:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=R.uuid,B=y.uuid,L=l[U];L===void 0&&(L={},l[U]=L);let V=L[B];V===void 0&&(V=R.clone(),L[B]=V,y.addEventListener("dispose",S)),R=V}if(R.visible=y.visible,R.wireframe=y.wireframe,P===cr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:d[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=s.properties.get(R);U.light=w}return R}function v(T,y,w,P,R,k){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===cr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let L=e.update(T),V=T.material;if(Array.isArray(V)){let j=L.groups;for(let q=0,se=j.length;q<se;q++){let X=j[q],$=V[X.materialIndex];if($&&$.visible){let te=M(T,$,P,k);T.onBeforeShadow(s,T,y,w,L,te,X),s.renderBufferDirect(w,null,L,te,T,X),T.onAfterShadow(s,T,y,w,L,te,X)}}}else if(V.visible){let j=M(T,V,P,k);T.onBeforeShadow(s,T,y,w,L,j,null),s.renderBufferDirect(w,null,L,j,T,null),T.onAfterShadow(s,T,y,w,L,j,null)}}let B=T.children;for(let L=0,V=B.length;L<V;L++)v(B[L],y,w,P,R,k)}function S(T){T.target.removeEventListener("dispose",S);for(let w in l){let P=l[w],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function gv(s,e){function t(){let N=!1,Q=new bt,Y=null,ye=new bt(0,0,0,0);return{setMask:function(pe){Y!==pe&&!N&&(s.colorMask(pe,pe,pe,pe),Y=pe)},setLocked:function(pe){N=pe},setClear:function(pe,_e,Ie,$e,he){he===!0&&(pe*=$e,_e*=$e,Ie*=$e),Q.set(pe,_e,Ie,$e),ye.equals(Q)===!1&&(s.clearColor(pe,_e,Ie,$e),ye.copy(Q))},reset:function(){N=!1,Y=null,ye.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,Y=null,ye=null,pe=null;return{setReversed:function(_e){if(Q!==_e){let Ie=e.get("EXT_clip_control");_e?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Q=_e;let $e=pe;pe=null,this.setClear($e)}},getReversed:function(){return Q},setTest:function(_e){_e?Me(s.DEPTH_TEST):Oe(s.DEPTH_TEST)},setMask:function(_e){Y!==_e&&!N&&(s.depthMask(_e),Y=_e)},setFunc:function(_e){if(Q&&(_e=Zu[_e]),ye!==_e){switch(_e){case mo:s.depthFunc(s.NEVER);break;case go:s.depthFunc(s.ALWAYS);break;case bo:s.depthFunc(s.LESS);break;case Gs:s.depthFunc(s.LEQUAL);break;case xo:s.depthFunc(s.EQUAL);break;case vo:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case _o:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=_e}},setLocked:function(_e){N=_e},setClear:function(_e){pe!==_e&&(pe=_e,Q&&(_e=1-_e),s.clearDepth(_e))},reset:function(){N=!1,Y=null,ye=null,pe=null,Q=!1}}}function i(){let N=!1,Q=null,Y=null,ye=null,pe=null,_e=null,Ie=null,$e=null,he=null;return{setTest:function(Be){N||(Be?Me(s.STENCIL_TEST):Oe(s.STENCIL_TEST))},setMask:function(Be){Q!==Be&&!N&&(s.stencilMask(Be),Q=Be)},setFunc:function(Be,Je,Se){(Y!==Be||ye!==Je||pe!==Se)&&(s.stencilFunc(Be,Je,Se),Y=Be,ye=Je,pe=Se)},setOp:function(Be,Je,Se){(_e!==Be||Ie!==Je||$e!==Se)&&(s.stencilOp(Be,Je,Se),_e=Be,Ie=Je,$e=Se)},setLocked:function(Be){N=Be},setClear:function(Be){he!==Be&&(s.clearStencil(Be),he=Be)},reset:function(){N=!1,Q=null,Y=null,ye=null,pe=null,_e=null,Ie=null,$e=null,he=null}}}let r=new t,a=new n,o=new i,c={},l=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],x=null,m=!1,p=null,b=null,M=null,v=null,S=null,T=null,y=null,w=new ze(0,0,0),P=0,R=!1,k=null,U=null,B=null,L=null,V=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,se=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=se>=2);let $=null,te={},Re=s.getParameter(s.SCISSOR_BOX),Ae=s.getParameter(s.VIEWPORT),K=new bt().fromArray(Re),ge=new bt().fromArray(Ae);function we(N,Q,Y,ye){let pe=new Uint8Array(4),_e=s.createTexture();s.bindTexture(N,_e),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<Y;Ie++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(Q+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return _e}let De={};De[s.TEXTURE_2D]=we(s.TEXTURE_2D,s.TEXTURE_2D,1),De[s.TEXTURE_CUBE_MAP]=we(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[s.TEXTURE_2D_ARRAY]=we(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),De[s.TEXTURE_3D]=we(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(s.DEPTH_TEST),a.setFunc(Gs),Te(!1),ce(Kl),Me(s.CULL_FACE),G(ms);function Me(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Oe(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function ht(N,Q){return f[N]!==Q?(s.bindFramebuffer(N,Q),f[N]=Q,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Q),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ge(N,Q){let Y=g,ye=!1;if(N){Y=u.get(Q),Y===void 0&&(Y=[],u.set(Q,Y));let pe=N.textures;if(Y.length!==pe.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,Ie=pe.length;_e<Ie;_e++)Y[_e]=s.COLOR_ATTACHMENT0+_e;Y.length=pe.length,ye=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ye=!0);ye&&s.drawBuffers(Y)}function Qe(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let et={[bs]:s.FUNC_ADD,[yu]:s.FUNC_SUBTRACT,[_u]:s.FUNC_REVERSE_SUBTRACT};et[Mu]=s.MIN,et[wu]=s.MAX;let ne={[Su]:s.ZERO,[Tu]:s.ONE,[Eu]:s.SRC_COLOR,[$l]:s.SRC_ALPHA,[ku]:s.SRC_ALPHA_SATURATE,[Pu]:s.DST_COLOR,[Ru]:s.DST_ALPHA,[Au]:s.ONE_MINUS_SRC_COLOR,[Zl]:s.ONE_MINUS_SRC_ALPHA,[Iu]:s.ONE_MINUS_DST_COLOR,[Cu]:s.ONE_MINUS_DST_ALPHA,[Lu]:s.CONSTANT_COLOR,[Du]:s.ONE_MINUS_CONSTANT_COLOR,[Nu]:s.CONSTANT_ALPHA,[Fu]:s.ONE_MINUS_CONSTANT_ALPHA};function G(N,Q,Y,ye,pe,_e,Ie,$e,he,Be){if(N===ms){m===!0&&(Oe(s.BLEND),m=!1);return}if(m===!1&&(Me(s.BLEND),m=!0),N!==vu){if(N!==p||Be!==R){if((b!==bs||S!==bs)&&(s.blendEquation(s.FUNC_ADD),b=bs,S=bs),Be)switch(N){case lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gs:s.blendFunc(s.ONE,s.ONE);break;case Yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yl:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}M=null,v=null,T=null,y=null,w.set(0,0,0),P=0,p=N,R=Be}return}pe=pe||Q,_e=_e||Y,Ie=Ie||ye,(Q!==b||pe!==S)&&(s.blendEquationSeparate(et[Q],et[pe]),b=Q,S=pe),(Y!==M||ye!==v||_e!==T||Ie!==y)&&(s.blendFuncSeparate(ne[Y],ne[ye],ne[_e],ne[Ie]),M=Y,v=ye,T=_e,y=Ie),($e.equals(w)===!1||he!==P)&&(s.blendColor($e.r,$e.g,$e.b,he),w.copy($e),P=he),p=N,R=!1}function ie(N,Q){N.side===Tt?Oe(s.CULL_FACE):Me(s.CULL_FACE);let Y=N.side===Xt;Q&&(Y=!Y),Te(Y),N.blending===lr&&N.transparent===!1?G(ms):G(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ye=N.stencilWrite;o.setTest(ye),ye&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ke(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Me(s.SAMPLE_ALPHA_TO_COVERAGE):Oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(N){k!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),k=N)}function ce(N){N!==gu?(Me(s.CULL_FACE),N!==U&&(N===Kl?s.cullFace(s.BACK):N===bu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Oe(s.CULL_FACE),U=N}function Ve(N){N!==B&&(q&&s.lineWidth(N),B=N)}function ke(N,Q,Y){N?(Me(s.POLYGON_OFFSET_FILL),(L!==Q||V!==Y)&&(L=Q,V=Y,a.getReversed()&&(Q=-Q,Y=-Y),s.polygonOffset(Q,Y))):Oe(s.POLYGON_OFFSET_FILL)}function We(N){N?Me(s.SCISSOR_TEST):Oe(s.SCISSOR_TEST)}function st(N){N===void 0&&(N=s.TEXTURE0+j-1),$!==N&&(s.activeTexture(N),$=N)}function tt(N,Q,Y){Y===void 0&&($===null?Y=s.TEXTURE0+j-1:Y=$);let ye=te[Y];ye===void 0&&(ye={type:void 0,texture:void 0},te[Y]=ye),(ye.type!==N||ye.texture!==Q)&&($!==Y&&(s.activeTexture(Y),$=Y),s.bindTexture(N,Q||De[N]),ye.type=N,ye.texture=Q)}function z(){let N=te[$];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _t(){try{s.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Le(){try{s.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ft(){try{s.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function fe(){try{s.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function mt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function He(){try{s.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function I(){try{s.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function E(){try{s.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function W(){try{s.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function le(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function ee(N,Q){d[N]!==Q&&(s.pixelStorei(N,Q),d[N]=Q)}function xe(N){K.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function de(N){ge.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function J(N,Q){let Y=l.get(Q);Y===void 0&&(Y=new WeakMap,l.set(Q,Y));let ye=Y.get(N);ye===void 0&&(ye=s.getUniformBlockIndex(Q,N.name),s.uniformBlockBinding(Q,ye,ye),Y.set(N,ye))}function Z(N,Q,Y){let pe=l.get(Q).get(N);c[pe]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,pe,Y),c[pe]=Y)}function ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,te={},f={},c={},u=new WeakMap,g=[],x=null,m=!1,p=null,b=null,M=null,v=null,S=null,T=null,y=null,w=new ze(0,0,0),P=0,R=!1,k=null,U=null,B=null,L=null,V=null,K.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Oe,bindFramebuffer:ht,drawBuffers:Ge,useProgram:Qe,setBlending:G,setMaterial:ie,setFlipSided:Te,setCullFace:ce,setLineWidth:Ve,setPolygonOffset:ke,setScissorTest:We,activeTexture:st,bindTexture:tt,unbindTexture:z,compressedTexImage2D:_t,compressedTexImage3D:Le,texImage2D:E,texImage3D:W,pixelStorei:ee,getParameter:le,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:He,texStorage3D:I,texSubImage2D:ft,texSubImage3D:fe,compressedTexSubImage2D:mt,compressedTexSubImage3D:Fe,scissor:xe,viewport:de,reset:ve}}function bv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return m?new OffscreenCanvas(I,E):Ws("canvas")}function b(I,E,W){let le=1,ee=He(I);if((ee.width>W||ee.height>W)&&(le=W/Math.max(ee.width,ee.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let xe=Math.floor(le*ee.width),de=Math.floor(le*ee.height);f===void 0&&(f=p(xe,de));let J=E?p(xe,de):f;return J.width=xe,J.height=de,J.getContext("2d").drawImage(I,0,0,xe,de),Ue("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+xe+"x"+de+")."),J}else return"data"in I&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(I,E,W,le,ee,xe=!1){if(I!==null){if(s[I]!==void 0)return s[I];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;le&&(de=e.get("EXT_texture_norm16"),de||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===s.RED&&(W===s.FLOAT&&(J=s.R32F),W===s.HALF_FLOAT&&(J=s.R16F),W===s.UNSIGNED_BYTE&&(J=s.R8),W===s.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),W===s.SHORT&&de&&(J=de.R16_SNORM_EXT)),E===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.R8UI),W===s.UNSIGNED_SHORT&&(J=s.R16UI),W===s.UNSIGNED_INT&&(J=s.R32UI),W===s.BYTE&&(J=s.R8I),W===s.SHORT&&(J=s.R16I),W===s.INT&&(J=s.R32I)),E===s.RG&&(W===s.FLOAT&&(J=s.RG32F),W===s.HALF_FLOAT&&(J=s.RG16F),W===s.UNSIGNED_BYTE&&(J=s.RG8),W===s.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),W===s.SHORT&&de&&(J=de.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RG8UI),W===s.UNSIGNED_SHORT&&(J=s.RG16UI),W===s.UNSIGNED_INT&&(J=s.RG32UI),W===s.BYTE&&(J=s.RG8I),W===s.SHORT&&(J=s.RG16I),W===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGB8UI),W===s.UNSIGNED_SHORT&&(J=s.RGB16UI),W===s.UNSIGNED_INT&&(J=s.RGB32UI),W===s.BYTE&&(J=s.RGB8I),W===s.SHORT&&(J=s.RGB16I),W===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),W===s.UNSIGNED_INT&&(J=s.RGBA32UI),W===s.BYTE&&(J=s.RGBA8I),W===s.SHORT&&(J=s.RGBA16I),W===s.INT&&(J=s.RGBA32I)),E===s.RGB&&(W===s.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),W===s.SHORT&&de&&(J=de.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),E===s.RGBA){let Z=xe?zr:rt.getTransfer(ee);W===s.FLOAT&&(J=s.RGBA32F),W===s.HALF_FLOAT&&(J=s.RGBA16F),W===s.UNSIGNED_BYTE&&(J=Z===vt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),W===s.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(I,E){let W;return I?E===null||E===Bn||E===ys?W=s.DEPTH24_STENCIL8:E===vn?W=s.DEPTH32F_STENCIL8:E===ur&&(W=s.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bn||E===ys?W=s.DEPTH_COMPONENT24:E===vn?W=s.DEPTH_COMPONENT32F:E===ur&&(W=s.DEPTH_COMPONENT16),W}function w(I,E){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==kt&&I.minFilter!==Ot?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function P(I){let E=new WeakRef(I);n.get(I).__ref=E,g.add(E),x.register(I,E,E)}function R(I){let E=n.get(I).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function k(I){B(I.target)}function U(I){L(I.target)}function B(I){I.removeEventListener("dispose",k),R(I),j(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function L(I){I.removeEventListener("dispose",U),R(I),se(I)}function V(){for(let I of g){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):B(E))}g.clear(),d.clear()}function j(I){let E=n.get(I);if(E.__webglInit===void 0)return;let W=I.source,le=u.get(W);if(le){let ee=le[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&q(I),Object.keys(le).length===0&&u.delete(W)}n.remove(I)}function q(I){let E=n.get(I);s.deleteTexture(E.__webglTexture);let W=I.source,le=u.get(W);delete le[E.__cacheKey],a.memory.textures--}function se(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&B(W),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let xe=0;xe<E.__webglFramebuffer[ee].length;xe++)s.deleteFramebuffer(E.__webglFramebuffer[ee][xe]);else s.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)s.deleteFramebuffer(E.__webglFramebuffer[ee]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let le=I.textures;for(let ee=0,xe=le.length;ee<xe;ee++){let de=n.get(le[ee]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(le[ee])}n.remove(I)}let X=0;function $(){X=0}function te(){return X}function Re(I){X=I}function Ae(){let I=X;return I>=i.maxTextures&&Ue("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,I}function K(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ge(I,E){let W=n.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let le=I.image;if(le===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+E)}function we(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ie(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+E)}function De(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ie(W,I,E);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+E)}function Me(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Te(W,I,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+E)}let Oe={[Kn]:s.REPEAT,[wn]:s.CLAMP_TO_EDGE,[Hs]:s.MIRRORED_REPEAT},ht={[kt]:s.NEAREST,[Ko]:s.NEAREST_MIPMAP_NEAREST,[vs]:s.NEAREST_MIPMAP_LINEAR,[Ot]:s.LINEAR,[dr]:s.LINEAR_MIPMAP_NEAREST,[An]:s.LINEAR_MIPMAP_LINEAR},Ge={[Wu]:s.NEVER,[gh]:s.ALWAYS,[qu]:s.LESS,[ph]:s.LEQUAL,[Xu]:s.EQUAL,[mh]:s.GEQUAL,[ju]:s.GREATER,[Ku]:s.NOTEQUAL};function Qe(I,E){if(E.type===vn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ot||E.magFilter===dr||E.magFilter===vs||E.magFilter===An||E.minFilter===Ot||E.minFilter===dr||E.minFilter===vs||E.minFilter===An)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Oe[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Oe[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Oe[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ht[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Ge[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kt||E.minFilter!==vs&&E.minFilter!==An||E.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function et(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",k),P(E));let le=E.source,ee=u.get(le);ee===void 0&&(ee={},u.set(le,ee));let xe=K(E);if(xe!==I.__cacheKey){ee[xe]===void 0&&(ee[xe]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ee[xe].usedTimes++;let de=ee[I.__cacheKey];de!==void 0&&(ee[I.__cacheKey].usedTimes--,de.usedTimes===0&&q(E)),I.__cacheKey=xe,I.__webglTexture=ee[xe].texture}return W}function ne(I,E,W){return Math.floor(Math.floor(I/W)/E)}function G(I,E,W,le){let xe=I.updateRanges;if(xe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,W,le,E.data);else{xe.sort((N,Q)=>N.start-Q.start);let de=0;for(let N=1;N<xe.length;N++){let Q=xe[de],Y=xe[N],ye=Q.start+Q.count,pe=ne(Y.start,E.width,4),_e=ne(Q.start,E.width,4);Y.start<=ye+1&&pe===_e&&ne(Y.start+Y.count-1,E.width,4)===pe?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++de,xe[de]=Y)}xe.length=de+1;let J=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),ve=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let N=0,Q=xe.length;N<Q;N++){let Y=xe[N],ye=Math.floor(Y.start/4),pe=Math.ceil(Y.count/4),_e=ye%E.width,Ie=Math.floor(ye/E.width),$e=pe,he=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,_e,Ie,$e,he,W,le,E.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,ve)}}function ie(I,E,W){let le=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=s.TEXTURE_3D);let ee=et(I,E),xe=E.source;t.bindTexture(le,I.__webglTexture,s.TEXTURE0+W);let de=n.get(xe);if(xe.version!==de.__version||ee===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let he=rt.getPrimaries(rt.workingColorSpace),Be=E.colorSpace===Si?null:rt.getPrimaries(E.colorSpace),Je=E.colorSpace===Si||he===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=b(E.image,!1,i.maxTextureSize);Z=Fe(E,Z);let ve=r.convert(E.format,E.colorSpace),N=r.convert(E.type),Q=T(E.internalFormat,ve,N,E.normalized,E.colorSpace,E.isVideoTexture);Qe(le,E);let Y,ye=E.mipmaps,pe=E.isVideoTexture!==!0,_e=de.__version===void 0||ee===!0,Ie=xe.dataReady,$e=w(E,Z);if(E.isDepthTexture)Q=y(E.format===wi,E.type),_e&&(pe?t.texStorage2D(s.TEXTURE_2D,1,Q,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,ve,N,null));else if(E.isDataTexture)if(ye.length>0){pe&&_e&&t.texStorage2D(s.TEXTURE_2D,$e,Q,ye[0].width,ye[0].height);for(let he=0,Be=ye.length;he<Be;he++)Y=ye[he],pe?Ie&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Y.width,Y.height,ve,N,Y.data):t.texImage2D(s.TEXTURE_2D,he,Q,Y.width,Y.height,0,ve,N,Y.data);E.generateMipmaps=!1}else pe?(_e&&t.texStorage2D(s.TEXTURE_2D,$e,Q,Z.width,Z.height),Ie&&G(E,Z,ve,N)):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,ve,N,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pe&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,Q,ye[0].width,ye[0].height,Z.depth);for(let he=0,Be=ye.length;he<Be;he++)if(Y=ye[he],E.format!==Rn)if(ve!==null)if(pe){if(Ie)if(E.layerUpdates.size>0){let Je=Ah(Y.width,Y.height,E.format,E.type);for(let Se of E.layerUpdates){let dt=Y.data.subarray(Se*Je/Y.data.BYTES_PER_ELEMENT,(Se+1)*Je/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Se,Y.width,Y.height,1,ve,dt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Y.width,Y.height,Z.depth,ve,Y.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,Q,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Y.width,Y.height,Z.depth,ve,N,Y.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,Q,Y.width,Y.height,Z.depth,0,ve,N,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pe&&_e&&t.texStorage2D(s.TEXTURE_2D,$e,Q,ye[0].width,ye[0].height);for(let he=0,Be=ye.length;he<Be;he++)Y=ye[he],E.format!==Rn?ve!==null?pe?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,Y.width,Y.height,ve,Y.data):t.compressedTexImage2D(s.TEXTURE_2D,he,Q,Y.width,Y.height,0,Y.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ie&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Y.width,Y.height,ve,N,Y.data):t.texImage2D(s.TEXTURE_2D,he,Q,Y.width,Y.height,0,ve,N,Y.data)}else if(E.isDataArrayTexture)if(pe){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,Q,Z.width,Z.height,Z.depth),Ie)if(E.layerUpdates.size>0){let he=Ah(Z.width,Z.height,E.format,E.type);for(let Be of E.layerUpdates){let Je=Z.data.subarray(Be*he/Z.data.BYTES_PER_ELEMENT,(Be+1)*he/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Be,Z.width,Z.height,1,ve,N,Je)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ve,N,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,Z.width,Z.height,Z.depth,0,ve,N,Z.data);else if(E.isData3DTexture)pe?(_e&&t.texStorage3D(s.TEXTURE_3D,$e,Q,Z.width,Z.height,Z.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ve,N,Z.data)):t.texImage3D(s.TEXTURE_3D,0,Q,Z.width,Z.height,Z.depth,0,ve,N,Z.data);else if(E.isFramebufferTexture){if(_e)if(pe)t.texStorage2D(s.TEXTURE_2D,$e,Q,Z.width,Z.height);else{let he=Z.width,Be=Z.height;for(let Je=0;Je<$e;Je++)t.texImage2D(s.TEXTURE_2D,Je,Q,he,Be,0,ve,N,null),he>>=1,Be>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let he=s.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),Z.parentNode!==he){he.appendChild(Z),d.add(E),he.onpaint=Be=>{let Je=Be.changedElements;for(let Se of d)Je.includes(Se.image)&&(Se.needsUpdate=!0)},he.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let Je=s.RGBA,Se=s.RGBA,dt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Je,Se,dt,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ye.length>0){if(pe&&_e){let he=He(ye[0]);t.texStorage2D(s.TEXTURE_2D,$e,Q,he.width,he.height)}for(let he=0,Be=ye.length;he<Be;he++)Y=ye[he],pe?Ie&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ve,N,Y):t.texImage2D(s.TEXTURE_2D,he,Q,ve,N,Y);E.generateMipmaps=!1}else if(pe){if(_e){let he=He(Z);t.texStorage2D(s.TEXTURE_2D,$e,Q,he.width,he.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,N,Z)}else t.texImage2D(s.TEXTURE_2D,0,Q,ve,N,Z);M(E)&&E.mipmapsAutoUpdate===!0&&v(le),de.__version=xe.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Te(I,E,W){if(E.image.length!==6)return;let le=et(I,E),ee=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);let xe=n.get(ee);if(ee.version!==xe.__version||le===!0){t.activeTexture(s.TEXTURE0+W);let de=rt.getPrimaries(rt.workingColorSpace),J=E.colorSpace===Si?null:rt.getPrimaries(E.colorSpace),Z=E.colorSpace===Si||de===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let Se=0;Se<6;Se++)!ve&&!N?Q[Se]=b(E.image[Se],!0,i.maxCubemapSize):Q[Se]=N?E.image[Se].image:E.image[Se],Q[Se]=Fe(E,Q[Se]);let Y=Q[0],ye=r.convert(E.format,E.colorSpace),pe=r.convert(E.type),_e=T(E.internalFormat,ye,pe,E.normalized,E.colorSpace),Ie=E.isVideoTexture!==!0,$e=xe.__version===void 0||le===!0,he=ee.dataReady,Be=w(E,Y);Qe(s.TEXTURE_CUBE_MAP,E);let Je;if(E.isDepthTexture){if(_e=y(E.format===wi,E.type),$e)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,_e,Y.width,Y.height);else for(let Se=0;Se<6;Se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,Y.width,Y.height,0,ye,pe,null)}else if(ve){Ie&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,_e,Y.width,Y.height);for(let Se=0;Se<6;Se++){Je=Q[Se].mipmaps;for(let dt=0;dt<Je.length;dt++){let At=Je[dt];E.format!==Rn?ye!==null?Ie?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,At.width,At.height,ye,At.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,_e,At.width,At.height,0,At.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,At.width,At.height,ye,pe,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,_e,At.width,At.height,0,ye,pe,At.data)}}}else{if(Je=E.mipmaps,Ie&&$e){Je.length>0&&Be++;let Se=He(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(N){Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Q[Se].width,Q[Se].height,ye,pe,Q[Se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,Q[Se].width,Q[Se].height,0,ye,pe,Q[Se].data);for(let dt=0;dt<Je.length;dt++){let In=Je[dt].image[Se].image;Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,In.width,In.height,ye,pe,In.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,_e,In.width,In.height,0,ye,pe,In.data)}}else{Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ye,pe,Q[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,ye,pe,Q[Se]);for(let dt=0;dt<Je.length;dt++){let At=Je[dt];Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,ye,pe,At.image[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,_e,ye,pe,At.image[Se])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),xe.__version=ee.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ce(I,E,W,le,ee,xe){let de=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Z=T(W.internalFormat,de,J,W.normalized,W.colorSpace),ve=n.get(E),N=n.get(W);if(N.__renderTarget=E,!ve.__hasExternalTextures){let Q=Math.max(1,E.width>>xe),Y=Math.max(1,E.height>>xe);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,xe,Z,Q,Y,E.depth,0,de,J,null):t.texImage2D(ee,xe,Z,Q,Y,0,de,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),fe(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,ee,N.__webglTexture,0,ft(E)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,ee,N.__webglTexture,xe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(I,E,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let le=E.depthTexture,ee=le&&le.isDepthTexture?le.type:null,xe=y(E.stencilBuffer,ee),de=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft(E),xe,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft(E),xe,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,xe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,I)}else{let le=E.textures;for(let ee=0;ee<le.length;ee++){let xe=le[ee],de=r.convert(xe.format,xe.colorSpace),J=r.convert(xe.type),Z=T(xe.internalFormat,de,J,xe.normalized,xe.colorSpace);fe(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft(E),Z,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft(E),Z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Z,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(I,E,W){let le=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(E.depthTexture);ee.__renderTarget=E;let xe=le?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||xe.width!==E.width||xe.height!==E.height)&&(xe.width=E.width,xe.height=E.height,E.depthTexture.needsUpdate=!0),le?Me(E.depthTexture,0):ge(E.depthTexture,0);let de=ee.__webglTexture,J=ft(E),Z=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ve=E.depthTexture.format===wi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===pi)fe(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,Z,de,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ve,Z,de,0);else if(E.depthTexture.format===wi)fe(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,Z,de,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ve,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(I){let E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let le=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",ee)};le.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=le}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)ke(E.__webglFramebuffer[le],I,le);else I.texture.mipmaps.length>0?ke(E.__webglFramebuffer[0],I,0):ke(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=s.createRenderbuffer(),Ve(E.__webglDepthbuffer[le],I,!1);else{let ee=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,xe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ve(E.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function st(I,E,W){let le=n.get(I);E!==void 0&&ce(le.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&We(I)}function tt(I){let E=I.texture,W=n.get(I),le=n.get(E);I.addEventListener("dispose",U),P(I);let ee=I.textures,xe=I.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=E.version,a.memory.textures++),xe){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Z=0;Z<E.mipmaps.length;Z++)W.__webglFramebuffer[J][Z]=s.createFramebuffer()}else W.__webglFramebuffer[J]=s.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)W.__webglFramebuffer[J]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(de)for(let J=0,Z=ee.length;J<Z;J++){let ve=n.get(ee[J]);ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&fe(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let Z=ee[J];W.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let ve=r.convert(Z.format,Z.colorSpace),N=r.convert(Z.type),Q=T(Z.internalFormat,ve,N,Z.normalized,Z.colorSpace,I.isXRRenderTarget===!0),Y=ft(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,Q,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,W.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ve(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xe){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)ce(W.__webglFramebuffer[J][Z],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else ce(W.__webglFramebuffer[J],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(E)?v(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(de){for(let J=0,Z=ee.length;J<Z;J++){let ve=ee[J],N=n.get(ve),Q=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,N.__webglTexture),Qe(Q,ve),ce(W.__webglFramebuffer,I,ve,s.COLOR_ATTACHMENT0+J,Q,0),M(ve)&&v(Q)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,le.__webglTexture),Qe(J,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)ce(W.__webglFramebuffer[Z],I,E,s.COLOR_ATTACHMENT0,J,Z);else ce(W.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,J,0);M(E)?v(J):E.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&We(I)}function z(I){let E=I.textures;for(let W=0,le=E.length;W<le;W++){let ee=E[W];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let xe=S(I),de=n.get(ee).__webglTexture;t.bindTexture(xe,de),v(xe),t.unbindTexture()}}}let _t=[];function Le(I){if(I.samples>0){if(fe(I)===!1){let E=I.textures,W=I.width,le=I.height,ee=s.COLOR_BUFFER_BIT,xe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=n.get(I),J=E.length>1;if(J)for(let ve=0;ve<E.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ve=0;ve<E.length;ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[ve]);let N=n.get(E[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,W,le,0,0,W,le,ee,s.NEAREST),c===!0&&(_t.length=0,_t.push(s.COLOR_ATTACHMENT0+ve),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_t.push(xe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ve=0;ve<E.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,de.__webglColorRenderbuffer[ve]);let N=n.get(E[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,N,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ft(I){return Math.min(i.maxSamples,I.samples)}function fe(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Fe(I,E){let W=I.colorSpace,le=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==tn&&W!==Si&&(rt.getTransfer(W)===vt?(le!==Rn||ee!==hn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",W)),E}function He(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Ae,this.resetTextureUnits=$,this.getTextureUnits=te,this.setTextureUnits=Re,this.setTexture2D=ge,this.setTexture2DArray=we,this.setTexture3D=De,this.setTextureCube=Me,this.rebindTextures=st,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=fe,this.dispose=V}function xv(s,e){function t(n,i=Si){let r,a=rt.getTransfer(i);if(n===hn)return s.UNSIGNED_BYTE;if(n===Jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return s.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return s.BYTE;if(n===ch)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===Yo)return s.INT;if(n===Bn)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===zn)return s.HALF_FLOAT;if(n===dh)return s.ALPHA;if(n===uh)return s.RGB;if(n===Rn)return s.RGBA;if(n===pi)return s.DEPTH_COMPONENT;if(n===wi)return s.DEPTH_STENCIL;if(n===Zo)return s.RED;if(n===Qo)return s.RED_INTEGER;if(n===Vi)return s.RG;if(n===ec)return s.RG_INTEGER;if(n===tc)return s.RGBA_INTEGER;if(n===ya||n===_a||n===Ma||n===wa)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===cc||n===lc||n===hc||n===Sa||n===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===fc||n===pc||n===mc||n===gc||n===bc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===wc||n===Sc||n===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Ac||n===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===Ta||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends Yn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Fh,p={},b=t.getContextAttributes(),M=null,v=null,S=[],T=[],y=new oe,w=null,P=null,R=new Ut;R.viewport=new bt;let k=new Ut;k.viewport=new bt;let U=[R,k],B=new qo,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ge=S[K];return ge===void 0&&(ge=new Ks,S[K]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(K){let ge=S[K];return ge===void 0&&(ge=new Ks,S[K]=ge),ge.getGripSpace()},this.getHand=function(K){let ge=S[K];return ge===void 0&&(ge=new Ks,S[K]=ge),ge.getHandSpace()};function j(K){let ge=T.indexOf(K.inputSource);if(ge===-1)return;let we=S[ge];we!==void 0&&(we.update(K.inputSource,K.frame,l||a),we.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",se);for(let K=0;K<S.length;K++){let ge=T[K];ge!==null&&(T[K]=null,S[K].disconnect(ge))}L=null,V=null,m.reset();for(let K in p)delete p[K];if(e.setRenderTarget(M),u=null,f=null,d=null,i=null,v=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",q),i.addEventListener("inputsourceschange",se),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,De=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=b.stencil?wi:pi,De=b.stencil?ys:Bn);let Oe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Oe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new mn(f.textureWidth,f.textureHeight,{format:Rn,type:hn,depthTexture:new bi(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new mn(u.framebufferWidth,u.framebufferHeight,{format:Rn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(K){for(let ge=0;ge<K.removed.length;ge++){let we=K.removed[ge],De=T.indexOf(we);De>=0&&(T[De]=null,S[De].disconnect(we))}for(let ge=0;ge<K.added.length;ge++){let we=K.added[ge],De=T.indexOf(we);if(De===-1){for(let Oe=0;Oe<S.length;Oe++)if(Oe>=T.length){T.push(we),De=Oe;break}else if(T[Oe]===null){T[Oe]=we,De=Oe;break}if(De===-1)break}let Me=S[De];Me&&Me.connect(we)}}function X(K,ge){ge===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ge.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ge=K.near,we=K.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(we=m.depthFar)),B.near=k.near=R.near=ge,B.far=k.far=R.far=we,(L!==B.near||V!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,V=B.far),B.layers.mask=K.layers.mask|6,R.layers.mask=B.layers.mask&-5,k.layers.mask=B.layers.mask&-3;let De=K.parent,Me=B.cameras;X(B,De);for(let Oe=0;Oe<Me.length;Oe++)X(Me[Oe],De);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),$(K,B,De)};function $(K,ge,we){we===null?K.matrix.copy(ge.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(ge.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ge.projectionMatrix),K.projectionMatrixInverse.copy(ge.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=rs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(K){return p[K]};let te=null;function Re(K,ge){if(h=ge.getViewerPose(l||a),g=ge,h!==null){let we=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let De=!1;we.length!==B.cameras.length&&(B.cameras.length=0,De=!0);for(let Ge=0;Ge<we.length;Ge++){let Qe=we[Ge],et=null;if(u!==null)et=u.getViewport(Qe);else{let G=d.getViewSubImage(f,Qe);et=G.viewport,Ge===0&&(e.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(v))}let ne=U[Ge];ne===void 0&&(ne=new Ut,ne.layers.enable(Ge),ne.viewport=new bt,U[Ge]=ne),ne.matrix.fromArray(Qe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Qe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(et.x,et.y,et.width,et.height),Ge===0&&(B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),De===!0&&B.cameras.push(ne)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ge=d.getDepthInformation(we[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,i.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ge=0;Ge<we.length;Ge++){let Qe=we[Ge].camera;if(Qe){let et=p[Qe];et||(et=new Zr,p[Qe]=et);let ne=d.getCameraImage(Qe);et.sourceTexture=ne}}}}for(let we=0;we<S.length;we++){let De=T[we],Me=S[we];De!==null&&Me!==void 0&&Me.update(De,ge,l||a)}te&&te(K,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}let Ae=new Cf;Ae.setAnimationLoop(Re),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},_v=new Ke,Bf=new Ye;Bf.set(-1,0,0,0,1,0,0,0,1);function Mv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,v=b.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wv(s,e,t,n){let i={},r={};function a(b,M){let v=M.program;n.uniformBlockBinding(b,v,i[b.id])}function o(b,M){let v=i[b.id];v===void 0&&(g(b),v=c(b),i[b.id]=v,b.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(b,S);let T=e.render.frame;r[b.id]!==T&&(l(b),r[b.id]=T)}function c(b){let M=s.createBuffer(),v=b.__size,S=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,v,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(b){let M=i[b.id],v=b.uniforms,S=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,y=v.length;T<y;T++){let w=v[T];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)h(w[P],T,P,S);else h(w,T,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,M,v,S){if(f(b,M,v,S)===!0){let T=b.__offset,y=b.value;if(Array.isArray(y)){let w=0;for(let P=0;P<y.length;P++){let R=y[P],k=x(R,!0);d(R,b.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,b.__data)}}function d(b,M,v){typeof b=="number"||typeof b=="boolean"?M[v]=b:b.isMatrix3?(M[v]=b.elements[0],M[v+1]=b.elements[1],M[v+2]=b.elements[2],M[v+3]=0,M[v+4]=b.elements[3],M[v+5]=b.elements[4],M[v+6]=b.elements[5],M[v+7]=0,M[v+8]=b.elements[6],M[v+9]=b.elements[7],M[v+10]=b.elements[8],M[v+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-v),v):b.toArray(M,v)}function f(b,M,v,S){let T=b.value,y=M+"_"+v;if(Array.isArray(T)){S[y]===void 0&&(S[y]=[]);let w=S[y],P=!1;for(let R=0;R<T.length;R++)u(T[R],w,R)===!0&&(P=!0);return P}return u(T,S,y)}function u(b,M,v){if(M[v]===void 0)return typeof b=="number"||typeof b=="boolean"?M[v]=b:ArrayBuffer.isView(b)?M[v]=b.slice():M[v]=b.clone(),!0;{let S=M[v];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return M[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function g(b){let M=b.uniforms,v=0,S=16;for(let y=0,w=M.length;y<w;y++){let P=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,k=P.length;R<k;R++){let U=P[R],B=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(M[y])||Array.isArray(U.value),V=v;for(let q=0,se=B.length;q<se;q++){let X=B[q],$=x(X,L),te=v%S,Re=te%$.boundary,Ae=te+Re;v+=Re,Ae!==0&&S-Ae<$.storage&&(v+=S-Ae),q===0&&(V=v),v+=$.storage}let j=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new j((v-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let T=v%S;return T>0&&(v+=S-T),b.__size=v,b.__cache={},this}function x(b,M){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let M=b.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:p}}var Sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function Tv(){return ei===null&&(ei=new Zs(Sv,16,16,Vi,zn),ei.name="DFG_LUT",ei.minFilter=Ot,ei.magFilter=Ot,ei.wrapS=wn,ei.wrapT=wn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Oc=class{constructor(e={}){let{canvas:t=Yu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=hn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=u,m=new Set([tc,ec,Qo]),p=new Set([hn,Bn,ur,ys,Jo,$o]),b=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,T=null,y=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,U=null,B=null,L=null,V=null;this._outputColorSpace=It;let j=0,q=0,se=null,X=-1,$=null,te=new bt,Re=new bt,Ae=null,K=new ze(0),ge=0,we=t.width,De=t.height,Me=1,Oe=null,ht=null,Ge=new bt(0,0,we,De),Qe=new bt(0,0,we,De),et=!1,ne=new Bi,G=new To,ie=!1,Te=!1,ce=new Ke,Ve=new F,ke=new bt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function tt(){return se===null?Me:1}let z=n;function _t(_,A){return t.getContext(_,A)}let Le,ft,fe,mt,Fe,He,I,E,W,le,ee,xe,de,J,Z,ve,N,Q,Y,ye,pe,_e,Ie;try{let _={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Se,!1),z===null){let A="webgl2";if(z=_t(A,_),z===null)throw _t(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(_){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Xe("WebGLRenderer: "+_.message),_}function $e(){Le=new Fb(z),Le.init(),pe=new xv(z,Le),ft=new Tb(z,Le,e,pe),fe=new gv(z,Le),ft.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),B=z.createFramebuffer(),L=z.createFramebuffer(),V=z.createFramebuffer(),mt=new Bb(z),Fe=new nv,He=new bv(z,Le,fe,Fe,ft,pe,mt),I=new Nb(R),E=new Gm(z),_e=new wb(z,E),W=new Ub(z,E,mt,_e),le=new Gb(z,W,E,_e,mt),Q=new zb(z,ft,He),Z=new Eb(Fe),ee=new tv(R,I,Le,ft,_e,Z),xe=new Mv(R,Fe),de=new sv,J=new hv(Le),N=new Mb(R,I,fe,le,g,c),ve=new mv(R,le,ft),Ie=new wv(z,mt,ft,fe),Y=new Sb(z,Le,mt),ye=new Ob(z,Le,mt),mt.programs=ee.programs,R.capabilities=ft,R.extensions=Le,R.properties=Fe,R.renderLists=de,R.shadowMap=ve,R.state=fe,R.info=mt}x!==hn&&(P=new Vb(x,t.width,t.height,o,i,r));let he=new Uh(R,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=Le.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Le.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(_){_!==void 0&&(Me=_,this.setSize(we,De,!1))},this.getSize=function(_){return _.set(we,De)},this.setSize=function(_,A,H=!0){if(he.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}we=_,De=A,t.width=Math.floor(_*Me),t.height=Math.floor(A*Me),H===!0&&(t.style.width=_+"px",t.style.height=A+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,_,A)},this.getDrawingBufferSize=function(_){return _.set(we*Me,De*Me).floor()},this.setDrawingBufferSize=function(_,A,H){we=_,De=A,Me=H,t.width=Math.floor(_*H),t.height=Math.floor(A*H),this.setViewport(0,0,_,A)},this.setEffects=function(_){if(x===hn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let A=0;A<_.length;A++)if(_[A].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(te)},this.getViewport=function(_){return _.copy(Ge)},this.setViewport=function(_,A,H,D){_.isVector4?Ge.set(_.x,_.y,_.z,_.w):Ge.set(_,A,H,D),fe.viewport(te.copy(Ge).multiplyScalar(tt()).round())},this.getScissor=function(_){return _.copy(Qe)},this.setScissor=function(_,A,H,D){_.isVector4?Qe.set(_.x,_.y,_.z,_.w):Qe.set(_,A,H,D),fe.scissor(Re.copy(Qe).multiplyScalar(tt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(_){fe.setScissorTest(et=_)},this.setOpaqueSort=function(_){Oe=_},this.setTransparentSort=function(_){ht=_},this.getClearColor=function(_){return _.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(_=!0,A=!0,H=!0){let D=0;if(_){let O=!1;if(se!==null){let ae=se.texture.format;O=m.has(ae)}if(O){let ae=se.texture.type,ue=p.has(ae),re=N.getClearColor(),me=N.getClearAlpha(),be=re.r,Ce=re.g,qe=re.b;ue?(b[0]=be,b[1]=Ce,b[2]=qe,b[3]=me,z.clearBufferuiv(z.COLOR,0,b)):(M[0]=be,M[1]=Ce,M[2]=qe,M[3]=me,z.clearBufferiv(z.COLOR,0,M))}else D|=z.COLOR_BUFFER_BIT}A&&(D|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(D|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&z.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),U=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),N.dispose(),de.dispose(),J.dispose(),He.dispose(),Fe.dispose(),I.dispose(),le.dispose(),W.dispose(),_e.dispose(),Ie.dispose(),ee.dispose(),he.dispose(),he.removeEventListener("sessionstart",Wn),he.removeEventListener("sessionend",Ft),Zt.stop()};function Be(_){_.preventDefault(),Gr("WebGLRenderer: Context Lost."),k=!0}function Je(){Gr("WebGLRenderer: Context Restored."),k=!1;let _=mt.autoReset,A=ve.enabled,H=ve.autoUpdate,D=ve.needsUpdate,O=ve.type;$e(),mt.autoReset=_,ve.enabled=A,ve.autoUpdate=H,ve.needsUpdate=D,ve.type=O}function Se(_){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function dt(_){let A=_.target;A.removeEventListener("dispose",dt),At(A)}function At(_){In(_),Fe.remove(_)}function In(_){let A=Fe.get(_).programs;A!==void 0&&(A.forEach(function(H){ee.releaseProgram(H)}),_.isShaderMaterial&&ee.releaseShaderCache(_))}this.renderBufferDirect=function(_,A,H,D,O,ae){A===null&&(A=We);let ue=O.isMesh&&O.matrixWorld.determinantAffine()<0,re=Ci(_,A,H,D,O);fe.setMaterial(D,ue);let me=H.index,be=1;if(D.wireframe===!0){if(me=W.getWireframeAttribute(H),me===void 0)return;be=2}let Ce=H.drawRange,qe=H.attributes.position,Pe=Ce.start*be,ot=(Ce.start+Ce.count)*be;ae!==null&&(Pe=Math.max(Pe,ae.start*be),ot=Math.min(ot,(ae.start+ae.count)*be)),me!==null?(Pe=Math.max(Pe,0),ot=Math.min(ot,me.count)):qe!=null&&(Pe=Math.max(Pe,0),ot=Math.min(ot,qe.count));let Et=ot-Pe;if(Et<0||Et===1/0)return;_e.setup(O,D,re,H,me);let yt,Mt=Y;if(me!==null&&(yt=E.get(me),Mt=ye,Mt.setIndex(yt)),O.isMesh)D.wireframe===!0?(fe.setLineWidth(D.wireframeLinewidth*tt()),Mt.setMode(z.LINES)):Mt.setMode(z.TRIANGLES);else if(O.isLine){let jt=D.linewidth;jt===void 0&&(jt=1),fe.setLineWidth(jt*tt()),O.isLineSegments?Mt.setMode(z.LINES):O.isLineLoop?Mt.setMode(z.LINE_LOOP):Mt.setMode(z.LINE_STRIP)}else O.isPoints?Mt.setMode(z.POINTS):O.isSprite&&Mt.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Mt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let jt=O._multiDrawStarts,Ne=O._multiDrawCounts,Qt=O._multiDrawCount,gt=me?E.get(me).bytesPerElement:1,Ji=Fe.get(D).currentProgram.getUniforms();for(let Kt=0;Kt<Qt;Kt++)Ji.setValue(z,"_gl_DrawID",Kt),Mt.render(jt[Kt]/gt,Ne[Kt])}else if(O.isInstancedMesh)Mt.renderInstances(Pe,Et,O.count);else if(H.isInstancedBufferGeometry){let jt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ne=Math.min(H.instanceCount,jt);Mt.renderInstances(Pe,Et,Ne)}else Mt.render(Pe,Et)};function Ss(_,A,H,D){U!==null&&_.isNodeMaterial&&U.setObject(D,_),ie===!0&&Z.setState(_,H,!1),_.transparent===!0&&_.side===Tt&&_.forceSinglePass===!1?(_.side=Xt,_.needsUpdate=!0,Ri(_,A,D),_.side=xn,_.needsUpdate=!0,Ri(_,A,D),_.side=Tt):Ri(_,A,D)}this.compile=function(_,A,H=null){H===null&&(H=_),U!==null&&U.renderStart(_,A,H),T=J.get(H),T.init(A),w.push(T),H.traverseVisible(function(O){O.isLight&&O.layers.test(A.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),_!==H&&_.traverseVisible(function(O){O.isLight&&O.layers.test(A.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,ie=Z.init(this.clippingPlanes,Te),ie===!0&&Z.setGlobalState(this.clippingPlanes,A),U!==null&&ve.render(T.state.shadowsArray,H,A);let D=new Set;return _.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ae=O.material;if(ae)if(Array.isArray(ae))for(let ue=0;ue<ae.length;ue++){let re=ae[ue];Ss(re,H,A,O),D.add(re)}else Ss(ae,H,A,O),D.add(ae)}),T=w.pop(),U!==null&&U.renderEnd(),D},this.compileAsync=function(_,A,H=null){let D=this.compile(_,A,H);return new Promise(O=>{function ae(){if(D.forEach(function(ue){let me=Fe.get(ue).currentProgram;(me===void 0||me.isReady())&&D.delete(ue)}),D.size===0){O(_);return}setTimeout(ae,10)}Le.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Sr=null;function kn(_){Sr&&Sr(_)}function Wn(){Zt.stop()}function Ft(){Zt.start()}let Zt=new Cf;Zt.setAnimationLoop(kn),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(_){Sr=_,he.setAnimationLoop(_),_===null?Zt.stop():Zt.start()},he.addEventListener("sessionstart",Wn),he.addEventListener("sessionend",Ft),this.render=function(_,A){if(A!==void 0&&A.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;U!==null&&U.renderStart(_,A);let H=he.enabled===!0&&he.isPresenting===!0,D=P!==null&&(se===null||H)&&P.begin(R,se);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(A),A=he.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,A,se),T=J.get(_,w.length),T.init(A),T.state.textureUnits=He.getTextureUnits(),w.push(T),ce.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?G.setFromArrayCamera(A):ne.setFromProjectionMatrix(ce,Sn,A.reversedDepth),Te=this.localClippingEnabled,ie=Z.init(this.clippingPlanes,Te),S=de.get(_,y.length),S.init(),y.push(S),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let ue=R.xr.getDepthSensingMesh();ue!==null&&Tr(ue,A,-1/0,R.sortObjects)}Tr(_,A,0,R.sortObjects),S.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&S.sort(Oe,ht),st=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,st&&N.addToRenderList(S,_),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Z.beginShadows();let O=T.state.shadowsArray;if(ve.render(O,_,A),ie===!0&&Z.endShadows(),(D&&P.hasRenderPass())===!1){let ue=S.opaque,re=S.transmissive;if(T.setupLights(),A.isArrayCamera){let me=A.cameras;if(re.length>0)for(let be=0,Ce=me.length;be<Ce;be++){let qe=me[be];Da(ue,re,_,qe)}st&&N.render(_);for(let be=0,Ce=me.length;be<Ce;be++){let qe=me[be];ji(S,_,qe,qe.viewport)}}else re.length>0&&Da(ue,re,_,A),st&&N.render(_),ji(S,_,A)}se!==null&&q===0&&(He.updateMultisampleRenderTarget(se),He.updateRenderTargetMipmap(se)),D&&P.end(R),_.isScene===!0&&_.onAfterRender(R,_,A),_e.resetDefaultState(),X=-1,$=null,w.pop(),w.length>0?(T=w[w.length-1],He.setTextureUnits(T.state.textureUnits),ie===!0&&Z.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,U!==null&&U.renderEnd()};function Tr(_,A,H,D){if(_.visible===!1)return;if(_.layers.test(A.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(A);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let ue=A.isArrayCamera?G:ne;if(!_.frustumCulled||_.intersectsFrustum(ue)){D&&ke.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ce);let re=le.update(_),me=_.material;me.visible&&S.push(_,re,me,H,ke.z,null,A)}}else if(_.isMesh||_.isLine||_.isPoints){let ue=A.isArrayCamera?G:ne;if(!_.frustumCulled||_.intersectsFrustum(ue)){let re=le.update(_),me=_.material;if(D&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ke.copy(_.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),ke.copy(re.boundingSphere.center)),ke.applyMatrix4(_.matrixWorld).applyMatrix4(ce)),Array.isArray(me)){let be=re.groups;for(let Ce=0,qe=be.length;Ce<qe;Ce++){let Pe=be[Ce],ot=me[Pe.materialIndex];ot&&ot.visible&&S.push(_,re,ot,H,ke.z,Pe,A)}}else me.visible&&S.push(_,re,me,H,ke.z,null,A)}}}let ae=_.children;for(let ue=0,re=ae.length;ue<re;ue++)Tr(ae[ue],A,H,D)}function ji(_,A,H,D){let{opaque:O,transmissive:ae,transparent:ue}=_;T.setupLightsView(H),ie===!0&&Z.setGlobalState(R.clippingPlanes,H),D&&fe.viewport(te.copy(D)),O.length>0&&ri(O,A,H),ae.length>0&&ri(ae,A,H),ue.length>0&&ri(ue,A,H),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Da(_,A,H,D){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[D.id]===void 0){let Pe=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[D.id]=new mn(1,1,{generateMipmaps:!0,type:Pe?zn:hn,minFilter:An,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let ae=T.state.transmissionRenderTarget[D.id],ue=D.viewport||te;ae.setSize(ue.z*R.transmissionResolutionScale,ue.w*R.transmissionResolutionScale);let re=R.getRenderTarget(),me=R.getActiveCubeFace(),be=R.getActiveMipmapLevel();R.setRenderTarget(ae),R.getClearColor(K),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),st&&N.render(H);let Ce=R.toneMapping;R.toneMapping=Qn;let qe=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),T.setupLightsView(D),ie===!0&&Z.setGlobalState(R.clippingPlanes,D),ri(_,H,D),He.updateMultisampleRenderTarget(ae),He.updateRenderTargetMipmap(ae),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ot=0,Et=A.length;ot<Et;ot++){let yt=A[ot],{object:Mt,geometry:jt,material:Ne,group:Qt}=yt;if(Ne.side===Tt&&Mt.layers.test(D.layers)){let gt=Ne.side;Ne.side=Xt,Ne.needsUpdate=!0,Ki(Mt,H,D,jt,Ne,Qt),Ne.side=gt,Ne.needsUpdate=!0,Pe=!0}}Pe===!0&&(He.updateMultisampleRenderTarget(ae),He.updateRenderTargetMipmap(ae))}R.setRenderTarget(re,me,be),R.setClearColor(K,ge),qe!==void 0&&(D.viewport=qe),R.toneMapping=Ce}function ri(_,A,H){let D=A.isScene===!0?A.overrideMaterial:null;for(let O=0,ae=_.length;O<ae;O++){let ue=_[O],{object:re,geometry:me,group:be}=ue,Ce=ue.material;Ce.allowOverride===!0&&D!==null&&(Ce=D),re.layers.test(H.layers)&&Ki(re,A,H,me,Ce,be)}}function Ki(_,A,H,D,O,ae){U!==null&&O.isNodeMaterial&&U.setObject(_,O),_.onBeforeRender(R,A,H,D,O,ae),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),O.onBeforeRender(R,A,H,D,_,ae),O.transparent===!0&&O.side===Tt&&O.forceSinglePass===!1?(O.side=Xt,O.needsUpdate=!0,R.renderBufferDirect(H,A,D,O,_,ae),O.side=xn,O.needsUpdate=!0,R.renderBufferDirect(H,A,D,O,_,ae),O.side=Tt):R.renderBufferDirect(H,A,D,O,_,ae),_.onAfterRender(R,A,H,D,O,ae)}function Na(_){let A=0;for(let H of _)H.texture!==null&&A++;return A}function Ri(_,A,H){A.isScene!==!0&&(A=We);let D=Fe.get(_),O=T.state.lights,ae=T.state.shadowsArray,ue=O.state.version,re=ee.getParameters(_,O.state,ae,A,H,T.state.lightProbeGridArray),me=ee.getProgramCacheKey(re),be=D.programs;D.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,D.fog=A.fog;let Ce=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;D.envMap=I.get(_.envMap||D.environment,Ce),D.envMapRotation=D.environment!==null&&_.envMap===null?A.environmentRotation:_.envMapRotation,be===void 0&&(_.addEventListener("dispose",dt),be=new Map,D.programs=be,D.programVariants=new Map);let qe=be.get(me);if(qe!==void 0){if(D.currentProgram===qe&&D.lightsStateVersion===ue)return Yi(_,re),qe}else re.uniforms=ee.getUniforms(_),U!==null&&_.isNodeMaterial&&U.build(_,H,re),_.onBeforeCompile(re,R),qe=ee.acquireProgram(re,me),be.set(me,qe),D.uniforms=re.uniforms;let Pe=D.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Pe.clippingPlanes=Z.uniform),Yi(_,re),D.needsLights=il(_),D.lightsStateVersion=ue,D.needsLights&&(Pe.ambientLightColor.value=O.state.ambient,Pe.lightProbe.value=O.state.probe,Pe.sunLights.value=O.state.sun,Pe.sunLightShadows.value=O.state.sunShadow,Pe.directionalLights.value=O.state.directional,Pe.directionalLightShadows.value=O.state.directionalShadow,Pe.spotLights.value=O.state.spot,Pe.spotLightShadows.value=O.state.spotShadow,Pe.rectAreaLights.value=O.state.rectArea,Pe.ltc_1.value=O.state.rectAreaLTC1,Pe.ltc_2.value=O.state.rectAreaLTC2,Pe.pointLights.value=O.state.point,Pe.pointLightShadows.value=O.state.pointShadow,Pe.hemisphereLights.value=O.state.hemi,Pe.sunShadowMatrix.value=O.state.sunShadowMatrix,Pe.sunShadowCascade.value=O.state.sunShadowCascade,Pe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pe.spotLightMatrix.value=O.state.spotLightMatrix,Pe.spotLightMap.value=O.state.spotLightMap,Pe.pointShadowMatrix.value=O.state.pointShadowMatrix),D.numLightProbeGrids=Na(T.state.lightProbeGridArray),D.currentProgram=qe,D.uniformsList=null,qe}function Ts(_,A,H,D,O){let ae=Fe.get(_),ue=ae.currentProgram.id+","+D+","+O,re=ae.programVariants.get(ue);return re===void 0?(re=Ri(_,A,H),ae.programVariants.set(ue,re)):(ae.currentProgram=re,ae.uniformsList=null,ae.outputColorSpace=D,ae.toneMapping=O),re}function Fa(_){if(_.uniformsList===null){let A=_.currentProgram.getUniforms();_.uniformsList=pr.seqWithValue(A.seq,_.uniforms)}return _.uniformsList}function Yi(_,A){let H=Fe.get(_);H.outputColorSpace=A.outputColorSpace,H.batching=A.batching,H.batchingColor=A.batchingColor,H.instancing=A.instancing,H.instancingColor=A.instancingColor,H.instancingMorph=A.instancingMorph,H.skinning=A.skinning,H.morphTargets=A.morphTargets,H.morphNormals=A.morphNormals,H.morphColors=A.morphColors,H.morphTargetsCount=A.morphTargetsCount,H.numClippingPlanes=A.numClippingPlanes,H.numIntersection=A.numClipIntersection,H.vertexAlphas=A.vertexAlphas,H.vertexTangents=A.vertexTangents,H.toneMapping=A.toneMapping}function Ci(_,A,H,D,O){A.isScene!==!0&&(A=We),He.resetTextureUnits();let ae=A.fog,ue=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?A.environment:null,re=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:rt.workingColorSpace,me=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,be=I.get(D.envMap||ue,me),Ce=D.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,qe=!!H.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Pe=!!H.morphAttributes.position,ot=!!H.morphAttributes.normal,Et=!!H.morphAttributes.color,yt=Qn;D.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(yt=R.toneMapping);let Mt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,jt=Mt!==void 0?Mt.length:0,Ne=Fe.get(D),Qt=T.state.lights;if(ie===!0&&(Te===!0||_!==$)){let Rt=_===$&&D.id===X;Z.setState(D,_,Rt)}let gt=!1,Ji=!1;D.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Qt.state.version||O.isBatchedMesh&&Ne.batching===!1||!O.isBatchedMesh&&Ne.batching===!0||O.isBatchedMesh&&Ne.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Ne.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Ne.instancing===!1||!O.isInstancedMesh&&Ne.instancing===!0||O.isSkinnedMesh&&Ne.skinning===!1||!O.isSkinnedMesh&&Ne.skinning===!0||O.isInstancedMesh&&Ne.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ne.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ne.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ne.instancingMorph===!1&&O.morphTexture!==null||Ne.envMap!==be||D.fog===!0&&Ne.fog!==ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Z.numPlanes||Ne.numIntersection!==Z.numIntersection)||Ne.vertexAlphas!==Ce||Ne.vertexTangents!==qe||Ne.morphTargets!==Pe||Ne.morphNormals!==ot||Ne.morphColors!==Et||Ne.morphTargetsCount!==jt||Ne.numLightProbeGrids!==Na(T.state.lightProbeGridArray)?gt=!0:(Ne.outputColorSpace!==re||Ne.toneMapping!==yt)&&(Ji=!0):(gt=!0,Ne.__version=D.version);let Kt=Ne.currentProgram;(gt===!0||Ji===!0)&&(Kt=Ji===!0?Ts(D,A,O,re,yt):Ri(D,A,O),U&&D.isNodeMaterial&&U.onUpdateProgram(D,Kt,Ne));let Oa=!1,Pi=!1,$i=!1,ut=Kt.getUniforms(),Wt=Ne.uniforms;if(fe.useProgram(Kt.program)&&(Oa=!0,Pi=!0,$i=!0),D.id!==X&&(X=D.id,Pi=!0),Oa||$!==_){fe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ut.setValue(z,"projectionMatrix",_.projectionMatrix),ut.setValue(z,"viewMatrix",_.matrixWorldInverse);let Ht=ut.map.cameraPosition;Ht!==void 0&&Ht.setValue(z,Ve.setFromMatrixPosition(_.matrixWorld)),ft.logarithmicDepthBuffer&&ut.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&ut.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),$!==_&&($=_,Pi=!0,$i=!0)}if(Ne.needsLights&&(Qt.state.sunShadowMap.length>0&&ut.setValue(z,"sunShadowMap",Qt.state.sunShadowMap,He),Qt.state.directionalShadowMap.length>0&&ut.setValue(z,"directionalShadowMap",Qt.state.directionalShadowMap,He),Qt.state.spotShadowMap.length>0&&ut.setValue(z,"spotShadowMap",Qt.state.spotShadowMap,He),Qt.state.pointShadowMap.length>0&&ut.setValue(z,"pointShadowMap",Qt.state.pointShadowMap,He)),O.isSkinnedMesh){ut.setOptional(z,O,"bindMatrix"),ut.setOptional(z,O,"bindMatrixInverse");let Rt=O.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ut.setValue(z,"boneTexture",Rt.boneTexture,He))}O.isBatchedMesh&&(ut.setOptional(z,O,"batchingTexture"),ut.setValue(z,"batchingTexture",O._matricesTexture,He),ut.setOptional(z,O,"batchingIdTexture"),ut.setValue(z,"batchingIdTexture",O._indirectTexture,He),ut.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&ut.setValue(z,"batchingColorTexture",O._colorsTexture,He));let Ln=H.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Q.update(O,H,Kt),(Pi||Ne.receiveShadow!==O.receiveShadow)&&(Ne.receiveShadow=O.receiveShadow,ut.setValue(z,"receiveShadow",O.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&A.environment!==null&&(Wt.envMapIntensity.value=A.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Tv()),Pi){if(ut.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Ua(Wt,$i),ae&&D.fog===!0&&xe.refreshFogUniforms(Wt,ae),xe.refreshMaterialUniforms(Wt,D,Me,De,T.state.transmissionRenderTarget[_.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Rt=v,Ht=0;for(let ai of T.state.lightProbeGridArray)ai.texture!==null&&(Rt.textures[Ht]=ai.texture,Rt.min[Ht]=ai.boundingBox.min,Rt.max[Ht]=ai.boundingBox.max,Rt.resolution[Ht]=ai.resolution,Ht++);for(let ai in Rt)Rt[ai].length=Ht;Wt.probesSH.value=Rt.textures,Wt.probesMin.value=Rt.min,Wt.probesMax.value=Rt.max,Wt.probesResolution.value=Rt.resolution}pr.upload(z,Fa(Ne),Wt,He)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(pr.upload(z,Fa(Ne),Wt,He),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&ut.setValue(z,"center",O.center),ut.setValue(z,"modelViewMatrix",O.modelViewMatrix),ut.setValue(z,"normalMatrix",O.normalMatrix),ut.setValue(z,"modelMatrix",O.matrixWorld),D.uniformsGroups!==void 0){let Rt=D.uniformsGroups;for(let Ht=0,ai=Rt.length;Ht<ai;Ht++){let _d=Rt[Ht];Ie.update(_d,Kt),Ie.bind(_d,Kt)}}return Kt}function Ua(_,A){_.ambientLightColor.needsUpdate=A,_.lightProbe.needsUpdate=A,_.sunLights.needsUpdate=A,_.sunLightShadows.needsUpdate=A,_.directionalLights.needsUpdate=A,_.directionalLightShadows.needsUpdate=A,_.pointLights.needsUpdate=A,_.pointLightShadows.needsUpdate=A,_.spotLights.needsUpdate=A,_.spotLightShadows.needsUpdate=A,_.rectAreaLights.needsUpdate=A,_.hemisphereLights.needsUpdate=A}function il(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(_,A,H){let D=Fe.get(_);D.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),Fe.get(_.texture).__webglTexture=A,Fe.get(_.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:H,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,A){let H=Fe.get(_);H.__webglFramebuffer=A,H.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(_,A=0,H=0){se=_,j=A,q=H;let D=null,O=!1,ae=!1;if(_){let re=Fe.get(_);if(re.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(z.FRAMEBUFFER,re.__webglFramebuffer),te.copy(_.viewport),Re.copy(_.scissor),Ae=_.scissorTest,fe.viewport(te),fe.scissor(Re),fe.setScissorTest(Ae),X=-1;return}else if(re.__webglFramebuffer===void 0)He.setupRenderTarget(_);else if(re.__hasExternalTextures)He.rebindTextures(_,Fe.get(_.texture).__webglTexture,Fe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ce=_.depthTexture;if(re.__boundDepthTexture!==Ce){if(Ce!==null&&Fe.has(Ce)&&(_.width!==Ce.image.width||_.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(_)}}let me=_.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(ae=!0);let be=Fe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(be[A])?D=be[A][H]:D=be[A],O=!0):_.samples>0&&He.useMultisampledRTT(_)===!1?D=Fe.get(_).__webglMultisampledFramebuffer:Array.isArray(be)?D=be[H]:D=be,te.copy(_.viewport),Re.copy(_.scissor),Ae=_.scissorTest}else te.copy(Ge).multiplyScalar(Me).floor(),Re.copy(Qe).multiplyScalar(Me).floor(),Ae=et;if(H!==0&&(D=B),fe.bindFramebuffer(z.FRAMEBUFFER,D)&&fe.drawBuffers(_,D),fe.viewport(te),fe.scissor(Re),fe.setScissorTest(Ae),O){let re=Fe.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+A,re.__webglTexture,H)}else if(ae){let re=A;for(let me=0;me<_.textures.length;me++){let be=Fe.get(_.textures[me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+me,be.__webglTexture,H,re)}}else if(_!==null&&H!==0){let re=Fe.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,re.__webglTexture,H)}X=-1};function C(_){let A=Fe.get(_);return(A.__readFormat!==_.format||A.__readType!==_.type)&&(A.__readFormat=_.format,A.__readType=_.type,A.__formatReadable=ft.textureFormatReadable(_.format),A.__typeReadable=ft.textureTypeReadable(_.type)),A}this.readRenderTargetPixels=function(_,A,H,D,O,ae,ue,re=0){if(!(_&&_.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Fe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue],Array.isArray(me)&&(me=me[0])),me){fe.bindFramebuffer(z.FRAMEBUFFER,me);try{let be=_.textures[re],Ce=be.format,qe=be.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+re);let Pe=C(be);if(Pe.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=_.width-D&&H>=0&&H<=_.height-O&&z.readPixels(A,H,D,O,pe.convert(Ce),pe.convert(qe),ae)}finally{let be=se!==null?Fe.get(se).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(_,A,H,D,O,ae,ue,re=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Fe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue],Array.isArray(me)&&(me=me[0])),me)if(A>=0&&A<=_.width-D&&H>=0&&H<=_.height-O){fe.bindFramebuffer(z.FRAMEBUFFER,me);let be=_.textures[re],Ce=be.format,qe=be.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+re);let Pe=C(be);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ot),z.bufferData(z.PIXEL_PACK_BUFFER,ae.byteLength,z.STREAM_READ),z.readPixels(A,H,D,O,pe.convert(Ce),pe.convert(qe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Et=se!==null?Fe.get(se).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,Et);let yt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await $u(z,yt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ot),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ot),z.deleteSync(yt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,A=null,H=0){let D=Math.pow(2,-H),O=Math.floor(_.image.width*D),ae=Math.floor(_.image.height*D),ue=A!==null?A.x:0,re=A!==null?A.y:0;He.setTexture2D(_,0),z.copyTexSubImage2D(z.TEXTURE_2D,H,0,0,ue,re,O,ae),fe.unbindTexture()},this.copyTextureToTexture=function(_,A,H=null,D=null,O=0,ae=0){let ue,re,me,be,Ce,qe,Pe,ot,Et,yt=_.isCompressedTexture?_.mipmaps[ae]:_.image;if(H!==null)ue=H.max.x-H.min.x,re=H.max.y-H.min.y,me=H.isBox3?H.max.z-H.min.z:1,be=H.min.x,Ce=H.min.y,qe=H.isBox3?H.min.z:0;else{let ut=Math.pow(2,-O);ue=Math.floor(yt.width*ut),re=Math.floor(yt.height*ut),_.isDataArrayTexture?me=yt.depth:_.isData3DTexture?me=Math.floor(yt.depth*ut):me=1,be=0,Ce=0,qe=0}D!==null?(Pe=D.x,ot=D.y,Et=D.z):(Pe=0,ot=0,Et=0);let Mt=pe.convert(A.format),jt=pe.convert(A.type),Ne;A.isData3DTexture?(He.setTexture3D(A,0),Ne=z.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(He.setTexture2DArray(A,0),Ne=z.TEXTURE_2D_ARRAY):(He.setTexture2D(A,0),Ne=z.TEXTURE_2D),fe.activeTexture(z.TEXTURE0),fe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,A.flipY),fe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),fe.pixelStorei(z.UNPACK_ALIGNMENT,A.unpackAlignment);let Qt=fe.getParameter(z.UNPACK_ROW_LENGTH),gt=fe.getParameter(z.UNPACK_IMAGE_HEIGHT),Ji=fe.getParameter(z.UNPACK_SKIP_PIXELS),Kt=fe.getParameter(z.UNPACK_SKIP_ROWS),Oa=fe.getParameter(z.UNPACK_SKIP_IMAGES);fe.pixelStorei(z.UNPACK_ROW_LENGTH,yt.width),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt.height),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,be),fe.pixelStorei(z.UNPACK_SKIP_ROWS,Ce),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,qe);let Pi=_.isDataArrayTexture||_.isData3DTexture,$i=A.isDataArrayTexture||A.isData3DTexture;if(_.isDepthTexture){let ut=Fe.get(_),Wt=Fe.get(A),Ln=Fe.get(ut.__renderTarget),Rt=Fe.get(Wt.__renderTarget);fe.bindFramebuffer(z.READ_FRAMEBUFFER,Ln.__webglFramebuffer),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ht=0;Ht<me;Ht++)Pi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(_).__webglTexture,O,qe+Ht),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,ae,Et+Ht)),z.blitFramebuffer(be,Ce,be+ue,Ce+re,Pe,ot,Pe+ue,ot+re,z.DEPTH_BUFFER_BIT,z.NEAREST);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(O!==0||_.isRenderTargetTexture||Fe.has(_)){let ut=Fe.get(_),Wt=Fe.get(A);fe.bindFramebuffer(z.READ_FRAMEBUFFER,L),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let Ln=0;Ln<me;Ln++)Pi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ut.__webglTexture,O,qe+Ln):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ut.__webglTexture,O),$i?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.__webglTexture,ae,Et+Ln):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wt.__webglTexture,ae),O!==0?z.blitFramebuffer(be,Ce,be+ue,Ce+re,Pe,ot,Pe+ue,ot+re,z.COLOR_BUFFER_BIT,z.NEAREST):$i?z.copyTexSubImage3D(Ne,ae,Pe,ot,Et+Ln,be,Ce,ue,re):z.copyTexSubImage2D(Ne,ae,Pe,ot,be,Ce,ue,re);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $i?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(Ne,ae,Pe,ot,Et,ue,re,me,Mt,jt,yt.data):A.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,ae,Pe,ot,Et,ue,re,me,Mt,yt.data):z.texSubImage3D(Ne,ae,Pe,ot,Et,ue,re,me,Mt,jt,yt):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ae,Pe,ot,ue,re,Mt,jt,yt.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ae,Pe,ot,yt.width,yt.height,Mt,yt.data):z.texSubImage2D(z.TEXTURE_2D,ae,Pe,ot,ue,re,Mt,jt,yt);fe.pixelStorei(z.UNPACK_ROW_LENGTH,Qt),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ji),fe.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,Oa),ae===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&z.generateMipmap(Ne),fe.unbindTexture()},this.initRenderTarget=function(_){Fe.get(_).__webglFramebuffer===void 0&&He.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?He.setTextureCube(_,0):_.isData3DTexture?He.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?He.setTexture2DArray(_,0):He.setTexture2D(_,0),fe.unbindTexture()},this.resetState=function(){j=0,q=0,se=null,fe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function Oh(s,e){if(e===fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===fr||e===Ea){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===fr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function zf(s){let e=new Map,t=new Map,n=s.clone();return Gf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Gf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Gf(s.children[n],e.children[n],t)}var Ti=class extends Zn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Gc(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gc(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new rd(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Mi.extractUrlBase(e);a=Mi.resolveURL(l,this.path)}else a=Mi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ir(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Xf){try{a[at.KHR_BINARY_GLTF]=new ad(e)}catch(d){i&&i(d);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new fd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case at.KHR_MATERIALS_UNLIT:a[d]=new Vh;break;case at.KHR_DRACO_MESH_COMPRESSION:a[d]=new od(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[d]=new cd;break;case at.KHR_MESH_QUANTIZATION:a[d]=new ld;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Ev(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Pt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hh=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ze(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],tn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ga(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ma(h),l.distance=d;break;case"spot":l=new pa(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ni(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Vh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){let i=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(i)}},Wh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},qh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(r,r)}return Promise.all(i)}},Xh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},jh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Yh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Jh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},$h=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(r[0],r[1],r[2],tn),Promise.all(i)}},Zh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(r[0],r[1],r[2],tn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(i)}},ed=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},td=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?rn:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},nd=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},id=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},sd=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Gc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,f,i.mode,i.filter).then(function(u){return u.buffer}):a.ready.then(function(){let u=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(u),h,d,f,i.mode,i.filter),u})})}else return null}},rd=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Cn.TRIANGLES&&l.mode!==Cn.TRIANGLE_STRIP&&l.mode!==Cn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],f=l[0].count,u=[];for(let g of d){let x=new Ke,m=new F,p=new nn,b=new F(1,1,1),M=new gi(g.geometry,g.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,S),c.SCALE&&b.fromBufferAttribute(c.SCALE,S),M.setMatrixAt(S,x.compose(m,p,b));let v=null;for(let S in c)if(S==="_COLOR_0"){let T=c[S];M.instanceColor=new Tn(T.array,T.itemSize,T.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let y=M.geometry;v=new ct,v.name=y.name;for(let w in y.attributes)v.setAttribute(w,y.attributes[w]);for(let w in y.morphAttributes)v.morphAttributes[w]=y.morphAttributes[w];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let w of y.groups)v.addGroup(w.start,w.count,w.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),M.geometry=v}let T=c[S];v.setAttribute(S,new Tn(T.array,T.itemSize,T.normalized))}St.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),u.push(M)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},Xf="glTF",Ia=12,Hf={JSON:1313821514,BIN:5130562},ad=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ia,r=new DataView(e,Ia),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Hf.JSON){let l=new Uint8Array(e,Ia+a,o);this.content=n.decode(l)}else if(c===Hf.BIN){let l=Ia+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},od=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=dd[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=dd[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],u=br[f.componentType];l[d]=u.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){i.decodeDracoFile(h,function(u){for(let g in u.attributes){let x=u.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}d(u)},o,l,tn,f)})})}},cd=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ld=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Hc=class extends $n{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,d=(n-t)/h,f=d*d,u=f*d,g=e*l,x=g-l,m=-2*u+3*f,p=u-f,b=1-m,M=p-f+d;for(let v=0;v!==o;v++){let S=a[x+v+o],T=a[x+v+c]*h,y=a[g+v+o],w=a[g+v]*h;r[v]=b*S+M*T+m*y+p*w}return r}},Av=new nn,hd=class extends Hc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Av.fromArray(r).normalize().toArray(r),r}},Cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vf={9728:kt,9729:Ot,9984:Ko,9985:dr,9986:vs,9987:An},Wf={33071:wn,33648:Hs,10497:Kn},Bh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Rv={CUBICSPLINE:void 0,LINEAR:ss,STEP:is},zh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new fs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xn})),s.DefaultMaterial}function Ms(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ni(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Pv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(f)}if(i){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Iv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function kv(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gh(t.attributes):e=s.indices+":"+Gh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Gh(s.targets[n]);return e}function Gh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ud(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Dv=new Ke,fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ev,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Hi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ba(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ir(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ms(r,o,i),ni(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Mi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Bh[i.type],o=br[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new lt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Bh[i.type],l=br[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,f=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(u&&u!==d){let p=Math.floor(f/u),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=t.cache.get(b);M||(x=new l(o,p*u,i.count*u/h),M=new Ys(x,u/h),t.cache.add(b,M)),m=new Js(M,c,f%u/h,g)}else o===null?x=new l(i.count*c):x=new l(o,f,i.count*c),m=new lt(x,c,g);if(i.sparse!==void 0){let p=Bh.SCALAR,b=br[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new b(a[1],M,i.sparse.count*p),T=new l(a[2],v,i.sparse.count*c);o!==null&&(m=new lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,w=S.length;y<w;y++){let P=S[y];if(m.setX(P,T[y*c]),c>=2&&m.setY(P,T[y*c+1]),c>=3&&m.setZ(P,T[y*c+2]),c>=4&&m.setW(P,T[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Vf[f.magFilter]||Ot,h.minFilter=Vf[f.minFilter]||An,h.wrapS=Wf[f.wrapS]||Kn,h.wrapT=Wf[f.wrapT]||Kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==Ot,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(u,g){t.parse(f,u,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let u=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(u,g){let x=u;t.isImageBitmapLoader===!0&&(x=function(m){let p=new Bt(m);p.needsUpdate=!0,u(p)}),t.load(Mi.resolveURL(f,r.path),x,void 0,g)})})}let d=h.then(function(f){return l===!0&&o.revokeObjectURL(c),ni(f,a),f.userData.mimeType=a.mimeType||Lv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new zi,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Qs,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return fs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let d=i[at.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new ze(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],tn),o.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,It)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Tt);let h=r.alphaMode||zh.OPAQUE;if(h===zh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===zh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==sn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==sn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==sn){let d=r.emissiveFactor;o.emissive=new ze().setRGB(d[0],d[1],d[2],tn)}return r.emissiveTexture!==void 0&&a!==sn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),ni(d,r),t.associations.set(d,{materials:e}),r.extensions&&Ms(i,d,r),d})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return qf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=kv(l),d=i[h];if(d)a.push(d.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=qf(new ct,l,t),l.mode===Cn.TRIANGLE_STRIP?f=f.then(u=>Oh(u,Ea)):l.mode===Cn.TRIANGLE_FAN&&(f=f.then(u=>Oh(u,fr))),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Cv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let u=0,g=h.length;u<g;u++){let x=h[u],m=a[u],p,b=l[u];if(m.mode===Cn.TRIANGLES||m.mode===Cn.TRIANGLE_STRIP||m.mode===Cn.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&v?new Xr(x,b):new Ze(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Cn.LINES)p=new os(x,b);else if(m.mode===Cn.LINE_STRIP)p=new as(x,b);else if(m.mode===Cn.LINE_LOOP)p=new Kr(x,b);else if(m.mode===Cn.POINTS)p=new cs(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Iv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ni(p,r),m.extensions&&Ms(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let u=0,g=d.length;u<g;u++)t.associations.set(d[u],{meshes:e,primitives:u});if(d.length===1)return r.extensions&&Ms(i,d[0],r),d[0];let f=new pt;r.extensions&&Ms(i,f,r),t.associations.set(f,{meshes:e});for(let u=0,g=d.length;u<g;u++)f.add(d[u]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(Dc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ps(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new jr(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,f=i.channels.length;d<f;d++){let u=i.channels[d],g=i.samplers[u.sampler],x=u.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let f=d[0],u=d[1],g=d[2],x=d[3],m=d[4],p=[];for(let M=0,v=f.length;M<v;M++){let S=f[M],T=u[M],y=g[M],w=x[M],P=m[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let R=n._createAnimationTracks(S,T,y,w,P);if(R)for(let k=0;k<R.length;k++)p.push(R[k])}let b=new ua(r,void 0,p);return ni(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],f=l[2];f!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(f,Dv)});for(let u=0,g=d.length;u<g;u++)h.add(d[u]);if(h.userData.pivot!==void 0&&d.length>0){let u=h.userData.pivot,g=d[0];h.pivot=new F().fromArray(u),h.position.x-=u[0],h.position.y-=u[1],h.position.z-=u[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new $s:l.length>1?h=new pt:l.length===1?h=l[0]:h=new St,h!==l[0])for(let d=0,f=l.length;d<f;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),ni(h,r),r.extensions&&Ms(n,h,r),r.matrix!==void 0){let d=new Ke;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new pt;n.name&&(r.name=i.createUniqueName(n.name)),ni(r,n),n.extensions&&Ms(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let f=c[h];f.parent!==null?r.add(zf(f)):r.add(f)}let l=h=>{let d=new Map;for(let[f,u]of i.associations)(f instanceof cn||f instanceof Bt)&&d.set(f,u);return h.traverse(f=>{let u=i.associations.get(f);u!=null&&d.set(f,u)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}Wi[r.path]===Wi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Wi[r.path]){case Wi.weights:h=vi;break;case Wi.rotation:h=yi;break;case Wi.translation:case Wi.scale:h=Gi;break;default:n.itemSize===1?h=vi:h=Gi;break}let d=i.interpolation!==void 0?Rv[i.interpolation]:ss,f=this._getArrayFromAccessor(n);for(let u=0,g=c.length;u<g;u++){let x=new h(c[u]+"."+Wi[r.path],t.array,f,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ud(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof yi?hd:Hc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Nv(s,e,t){let n=e.attributes,i=new gn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let h=ud(br[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,c=new F;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],u=f.min,g=f.max;if(u!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(u[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(u[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(u[2]),Math.abs(g[2]))),f.normalized){let x=ud(br[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new on;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function qf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=dd[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return rt.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),ni(s,e),Nv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Pv(s,e.targets,t):s})}var pd=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),M=0;M<p.length;++M){var v=p.charCodeAt(M);b[M]=v>96?v-97:v>64?v-39:v+4}for(var S=0,M=0;M<p.length;++M)b[S++]=b[M]<60?n[b[M]]:(b[M]-60)*64+b[++M];return b.buffer.slice(0,S)}function c(p,b,M,v,S,T,y){var w=p.exports.sbrk,P=v+3&-4,R=w(P*S),k=w(T.length),U=new Uint8Array(p.exports.memory.buffer);U.set(T,k);var B=b(R,v,S,k,T.length);if(B==0&&y&&y(R,P,S),M.set(U.subarray(R,R+v*S)),w(R-w(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function u(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(M){var v=M.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(M),S=d.length;S<p;++S)d[S]=u(v);for(var S=p;S<d.length;++S)d[S].object.postMessage({});d.length=p,URL.revokeObjectURL(v)}function x(p,b,M,v,S){for(var T=d[0],y=1;y<d.length;++y)d[y].pending<T.pending&&(T=d[y]);return new Promise(function(w,P){var R=new Uint8Array(M),k=++f;T.pending+=p,T.requests[k]={resolve:w,reject:P},T.object.postMessage({id:k,count:p,size:b,source:R,mode:v,filter:S},[R.buffer])})}function m(p){var b=p.data;self.ready.then(function(M){if(!b.id)return self.close();try{var v=new Uint8Array(b.count*b.size);c(M,M.exports[b.mode],v,b.count,b.size,b.source,M.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,M,v,S){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,M,v,r.exports[l[S]])},decodeIndexBuffer:function(p,b,M,v){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,M,v)},decodeIndexSequence:function(p,b,M,v){c(r,r.exports.meshopt_decodeIndexSequence,p,b,M,v)},decodeGltfBuffer:function(p,b,M,v,S,T){c(r,r.exports[h[S]],p,b,M,v,r.exports[l[T]])},decodeGltfBufferAsync:function(p,b,M,v,S){return d.length>0?x(p,b,M,h[v],l[S]):a.then(function(){var T=new Uint8Array(p*b);return c(r,r.exports[h[v]],T,p,b,M,r.exports[l[S]]),T})}}})();var _n={};_n.supported=!0;_n.ready=Promise.resolve();function yn(s){if(!s)throw new Error("Assertion failed")}function Vc(s){return s>>>1^-(s&1)}_n.decodeVertexBuffer=(s,e,t,n,i)=>{yn(n[0]===160||n[0]===161);let r=n[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),c=r===0?t:t+t/4,l=n.length-c,h=n.slice(l,l+t),d=r===0?null:n.slice(l+t,l+c),f=1,u=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<e;x+=a){let m=Math.min(e-x,a),p=(m+15&-16)>>>4,b=(p+3&-4)>>>2,M=f;f+=r===0?0:t/4,o.fill(0);for(let v=0;v<t;v++){let S=v*m,T=r===0?0:n[M+(v>>>2)]>>>((v&3)<<1)&3;if(T===2)continue;if(T===3){o.set(n.subarray(f,f+m),S),f+=m;continue}let y=f;f+=b;for(let w=0;w<p;w++){let P=n[y+(w>>>2)]>>>((w&3)<<1)&3,R=u[r===0?0:T+1][P],k=S+(w<<4);if(R!==0)if(R===1){let U=f;f+=2;for(let B=0;B<16;B++){let L=B&7,V=n[U+(B>>>3)]>>>L&1;V===1&&(V=n[f++]),o[k+B]=V}}else if(R===2){let U=f;f+=4;for(let B=0;B<16;B++){let L=6-((B&3)<<1),V=n[U+(B>>>2)]>>>L&3;V===3&&(V=n[f++]),o[k+B]=V}}else if(R===4){let U=f;f+=8;for(let B=0;B<16;B++){let L=4-((B&1)<<2),V=n[U+(B>>>1)]>>>L&15;V===15&&(V=n[f++]),o[k+B]=V}}else o.set(n.subarray(f,f+16),k),f+=16}}for(let v=0;v<m;v++){let S=x+v;for(let T=0;T<t;T+=4){let y=r===0?0:d[T>>>2]&3;if(yn(y!==3),y===0)for(let w=T;w<T+4;w++){let P=Vc(o[w*m+v]),R=h[w]+P&255,k=S*t+w;s[k]=h[w]=R}else if(y===1)for(let w=T;w<T+4;w+=2){let P=Vc(o[w*m+v]+(o[(w+1)*m+v]<<8)),R=h[w]+(h[w+1]<<8);R=R+P&65535;let k=S*t+w;s[k]=h[w]=R&255,s[k+1]=h[w+1]=R>>>8}else if(y===2){let w=T,P=o[w*m+v]+(o[(w+1)*m+v]<<8)+(o[(w+2)*m+v]<<16)+(o[(w+3)*m+v]<<24),R=h[w]+(h[w+1]<<8)+(h[w+2]<<16)+(h[w+3]<<24),k=d[T>>>2]>>>4;R=R^(P>>>k|P<<32-k);let U=S*t+w;s[U]=h[w]=R&255,s[U+1]=h[w+1]=R>>>8&255,s[U+2]=h[w+2]=R>>>16&255,s[U+3]=h[w+3]=R>>>24}}}}let g=Math.max(c,r===0?32:24);if(yn(f==n.length-g),i==="OCTAHEDRAL"){yn(t===4||t===8);let x=new(t===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,e*4),m=t===4?127:32767;for(let p=0;p<e*4;p+=4){let b=x[p+0],M=x[p+1],v=x[p+2];b/=v,M/=v;let S=1-Math.abs(b)-Math.abs(M),T=Math.max(-S,0);b-=b>=0?T:-T,M-=M>=0?T:-T;let y=m/Math.sqrt(b*b+M*M+S*S);x[p+0]=Math.round(b*y),x[p+1]=Math.round(M*y),x[p+2]=Math.round(S*y)}}else if(i==="QUATERNION"){yn(t===8);let x=new Int16Array(s.buffer,s.byteOffset,e*4);for(let m=0;m<e*4;m+=4){let p=x[m+3],b=p&3,M=Math.SQRT1_2/(p|3),v=x[m+0]*M,S=x[m+1]*M,T=x[m+2]*M,y=Math.sqrt(Math.max(0,1-v*v-S*S-T*T));x[m+(b+1)%4]=Math.round(v*32767),x[m+(b+2)%4]=Math.round(S*32767),x[m+(b+3)%4]=Math.round(T*32767),x[m+(b+0)%4]=Math.round(y*32767)}}else if(i==="EXPONENTIAL"){yn((t&3)===0);let x=new Uint32Array(1),m=new Float32Array(x.buffer),p=new Int32Array(s.buffer,s.byteOffset,e*(t/4)),b=new Float32Array(s.buffer,s.byteOffset,e*(t/4));for(let M=0;M<e*(t/4);M++){let v=p[M],S=v>>24,T=v<<8>>8;x[0]=S+127<<23,b[M]=m[0]*T}}else if(i==="COLOR"){yn(t===4||t===8);let x=(1<<t*2)-1,m=new(t===4?Uint8Array:Uint16Array)(s.buffer,s.byteOffset,e*4),p=new(t===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,e*4);for(let b=0;b<e*4;b+=4){let M=m[b+0],v=p[b+1],S=p[b+2],T=m[b+3],w=(1<<31-Math.clz32(T)+1)-1,P=M+v-S,R=M+S,k=M-v-S,U=T&w>>1;U=U<<1|U&1;let B=x/w;m[b+0]=Math.round(P*B),m[b+1]=Math.round(R*B),m[b+2]=Math.round(k*B),m[b+3]=Math.round(U*B)}}};function ws(s,e){return s[s.offset-1-e&s.length-1]}function Dt(s,e){let t=s.offset;s[t]=e,s.offset=t+1&s.length-1}_n.decodeIndexBuffer=(s,e,t,n)=>{yn(n[0]===225),yn(e%3===0),yn(t===2||t===4);let i;t===2?i=new Uint16Array(s.buffer):i=new Uint32Array(s.buffer);let r=e/3,a=1,o=a+r,c=n.length-16;function l(){let m=0;for(let p=0;;p+=7){let b=n[o++];if(m|=(b&127)<<p,b<128)return m}}let h=0,d=0,f=new Uint32Array(32),u=new Uint32Array(16);f.offset=0,u.offset=0;function g(m){return d+=Vc(m)}let x=0;for(let m=0;m<r;m++){let p=n[a++],b=p>>>4,M=p&15;if(b<15){let v=ws(f,(b<<1)+0),S=ws(f,(b<<1)+1),T=-1;if(M===0)T=h++,Dt(u,T);else if(M<13)T=ws(u,M);else if(M===13)T=--d,Dt(u,T);else if(M===14)T=++d,Dt(u,T);else if(M===15){let y=l();T=g(y),Dt(u,T)}Dt(f,S),Dt(f,T),Dt(f,T),Dt(f,v),i[x++]=v,i[x++]=S,i[x++]=T}else{let v=-1,S=-1,T=-1;if(M<14){let y=n[c+M],w=y>>>4,P=y&15;v=h++,w===0?S=h++:S=ws(u,w-1),P===0?T=h++:T=ws(u,P-1),Dt(u,v),w===0&&Dt(u,S),P===0&&Dt(u,T)}else{let y=n[o++];y===0&&(h=0);let w=y>>>4,P=y&15;M===14?v=h++:v=g(l()),w===0?S=h++:w===15?S=g(l()):S=ws(u,w-1),P===0?T=h++:P===15?T=g(l()):T=ws(u,P-1),Dt(u,v),(w===0||w===15)&&Dt(u,S),(P===0||P===15)&&Dt(u,T)}Dt(f,v),Dt(f,S),Dt(f,S),Dt(f,T),Dt(f,T),Dt(f,v),i[x++]=v,i[x++]=S,i[x++]=T}}};_n.decodeIndexSequence=(s,e,t,n)=>{yn(n[0]===209),yn(t===2||t===4);let i;t===2?i=new Uint16Array(s.buffer):i=new Uint32Array(s.buffer);let r=1;function a(){let c=0;for(let l=0;;l+=7){let h=n[r++];if(c|=(h&127)<<l,h<128)return c}}let o=new Uint32Array(2);for(let c=0;c<e;c++){let l=a(),h=l&1,d=Vc(l>>>1);i[c]=o[h]+=d}};_n.decodeGltfBuffer=(s,e,t,n,i,r)=>{let a={ATTRIBUTES:_n.decodeVertexBuffer,TRIANGLES:_n.decodeIndexBuffer,INDICES:_n.decodeIndexSequence};yn(a[i]!==void 0),a[i](s,e,t,n,r)};_n.decodeGltfBufferAsync=(s,e,t,n,i)=>{let r=new Uint8Array(s*e);return _n.decodeGltfBuffer(r,s,e,t,n,i),Promise.resolve(r)};var Fv={planks:{t:"planks",d:.75,s:.1,c:1,k:[.98,.86,.74]},pitch:{t:"planks",d:.95,s:.55,c:.85,k:[.19,.155,.132]},weather:{t:"planks",d:.85,s:.1,c:.9,k:[.6,.56,.5]},beam:{t:"beam",d:.75,s:.1,c:1,k:[.95,.82,.68]},pbeam:{t:"beam",d:.85,s:.5,c:.9,k:[.18,.148,.125]},straw:{t:"straw",d:.8,s:.05,c:1,k:[1,.95,.85]},misc:{t:"misc",d:.5,s:.12,c:1,k:[1,1,1]}},Uv=`
#ifdef USE_CLIP
#endif
attribute vec4 color; uniform vec4 uvm; uniform float gain;
varying vec3 vC; varying vec2 vU; varying vec3 vP; varying vec3 vN;
void main(){ vC=color.rgb; vU=uv*uvm.zw+uvm.xy; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,Ov=`
uniform sampler2D map, nmap; uniform vec3 tint, L, sunC, fogC, lampP; uniform float gain, xp, ins, fill, relief, shine, cont, lampI, fogD, clipZ, clipY, nearC; uniform vec3 spec, amb;
varying vec3 vC; varying vec2 vU; varying vec3 vP; varying vec3 vN;
void main(){
  if(vP.z>clipZ||vP.y>clipY) discard; if(nearC>0.&&abs(vP.z)<.8&&vP.y>nearC&&vP.y<nearC+2.&&distance(cameraPosition,vP)<1.9) discard;
  vec3 E=vC*vC*gain*xp; if(ins>.5){ E+=vec3(.045,.043,.043)*fill; E=E/(1.+.22*E); }
  vec4 tx=texture2D(map,vU); vec3 alb=tx.rgb; float m=dot(alb,vec3(.33)); alb=mix(vec3(m),alb,.94); alb=max(mix(vec3(.17),alb,cont),0.)*tint;
  if(!gl_FrontFacing){ gl_FragColor=vec4(texture2D(map,vP.xy*.25).rgb*vec3(.17,.125,.09)*1.3,1.); 
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    return; }
  vec3 g=normalize(vN), n; vec3 V=cameraPosition-vP; float dist=length(V); V/=dist;
  vec3 nt=texture2D(nmap,vU).xyz; vec2 q=(nt.xy*2.-1.)*relief*smoothstep(60.,8.,dist);
  vec3 dp1=dFdx(vP),dp2=dFdy(vP); vec2 d1=dFdx(vU),d2=dFdy(vU); vec3 a=cross(dp2,g),b=cross(g,dp1);
  vec3 T=a*d1.x+b*d2.x,B=a*d1.y+b*d2.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); n=normalize(g+ (T*q.x+B*q.y)*iv);
  float k=dot(g,L); vec3 Ld=normalize(L-g*min(k,0.)*1.0+g*.35);
  float det=clamp(dot(n,Ld)/max(dot(g,Ld),.25),.25,1.9);
  vec3 col=alb*E*mix(1.,det,.8);
  vec3 Hh=normalize(Ld+V); float sp=pow(max(dot(n,Hh),0.),22.)*shine*nt.z; col+=E*sunC*sp*.42;
  float fr=pow(1.-max(dot(n,V),0.),4.); col+=E*spec*fr*shine*.35;
  if(lampI>0.){ vec3 l=lampP-vP; float d=length(l); l/=d; float nl=max(dot(n,l),0.); col+=(alb*nl+pow(max(dot(n,normalize(l+V)),0.),30.)*shine*nt.z*.5)*vec3(1.,.66,.36)*lampI/(1.+d*d*.55); }
  if(ins<.5) col*=amb;
  col=mix(col,fogC,1.-exp(-pow(dist*fogD,1.6)));
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,xr=async()=>{try{if(typeof WebAssembly!="object")throw 0;return await pd.ready,pd}catch{return _n}},Wc=new F(.52,.6,.62).normalize();var qc=class{constructor(e,t,n={}){this.base=t,this.o=n,this.cv=e;let i=this.r=new Oc({canvas:e,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!n.keep});i.setPixelRatio(Math.min(devicePixelRatio||1,n.dpr||2)),i.toneMapping=va,i.toneMappingExposure=1,this.scene=new Vr,this.cam=new Ut(42,1,.08,1500),this.u={L:{value:Wc.clone()},sunC:{value:new ze(1,.92,.8)},spec:{value:new ze(.7,.85,1)},fogC:{value:new ze(.5,.62,.76)},fogD:{value:.0011},expo:{value:1},expoI:{value:3},fill:{value:1},cutG:{value:0},lampP:{value:new F},lampI:{value:0},clipZ:{value:1e6},nearC:{value:0},clipY:{value:1e6},one:{value:1},amb:{value:new ze(1,1,1)},storm:{value:0},flat_:{value:0}},this.x=[],this.mode="out",this.orb={th:.55,ph:1.475,r:122,t:new F(0,9,0)},this.orbT={...this.orb,t:this.orb.t.clone()},this.w={x:0,y:-8,z:4.6,yaw:0,pit:0,d:1},this.mv={f:0,s:0},this.look={x:0,y:0},this.pv="first",this.cd=3,this.tp={x:0,y:0,s:46},this.keys={},this.models={},this.tex={},this.ab=new AbortController,this.bind(),this.size(),this.ro=new ResizeObserver(()=>this.size()),this.ro.observe(e),this.sky();let r=performance.now(),a=o=>{if(this.dead)return;if(!e.isConnected&&this.seen)return this.dispose();this.seen=this.seen||e.isConnected,this.raf=requestAnimationFrame(a);let c=Math.min(.05,(o-r)/1e3);r=o,this.paused||(this.step(c),this.draw())};this.raf=requestAnimationFrame(a)}dispose(){if(!this.dead){this.dead=1,cancelAnimationFrame(this.raf),this.ab.abort(),this.ro.disconnect(),this.scene.traverse(e=>{e.geometry?.dispose(),[].concat(e.material||[]).forEach(t=>t.dispose())});for(let e in this.tex)this.tex[e].dispose();this.r.dispose(),this.r.forceContextLoss(),this.models={},this.m=null;for(let e of this.x)e.dispose?.()}}size(){if(this.dead)return;let e=this.cv.clientWidth||1,t=this.cv.clientHeight||1;this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.asp=e/t,this.dirty=1}t(e,t){if(this.tex[e])return this.tex[e];let n=new Hi().load(this.base+"tex/"+e+".webp",()=>{this.dirty=1});return n.wrapS=n.wrapT=Kn,n.anisotropy=4,t&&(n.colorSpace=It),this.tex[e]=n}mat(e,t,n,i){let r=Fv[e];return new xt({vertexShader:Uv,fragmentShader:Ov,side:xn,uniforms:{...this.u,map:{value:this.t(r.t,!0)},nmap:{value:this.t(r.t+"_n")},xp:i==="ext"?this.u.expo:this.u.expoI,ins:{value:i==="ext"?0:1},tint:{value:new F(...r.k).multiplyScalar(e==="planks"||e==="beam"?i==="ext"?1.25:1.8:e==="straw"&&i!=="ext"?1.25:1)},relief:{value:r.d},shine:{value:r.s},cont:{value:r.c*(i==="ext"?1:.74)},gain:{value:t},uvm:{value:new bt(...n)}}})}sky(){let e=new la(900,40,20),t=new xt({side:Xt,depthWrite:!1,uniforms:{...this.u,map:{value:this.t("sky")}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map;uniform vec3 L,fogC,amb;uniform float expo,storm;varying vec3 d;void main(){vec3 v=normalize(d);float e=max(v.y,0.);vec3 c=mix(vec3(.36,.56,.80),vec3(.055,.17,.46),pow(clamp(e*1.3,0.,1.),.6));c=mix(fogC,c,smoothstep(-.01,.10,e));
      float a=atan(v.z,v.x)/6.28318+.5;float cl=textureLod(map,vec2(a,1.-asin(clamp(v.y,0.,1.))/1.5708),0.).r;cl=1.-(1.-cl);c=mix(c,vec3(1.,.97,.93),cl*.62*smoothstep(.03,.2,e));
      float s=max(dot(v,L),0.);c+=vec3(1.,.8,.55)*(pow(s,8.)*.12+pow(s,600.)*3.);
      vec3 g=mix(vec3(.30,.34,.38),vec3(.10,.12,.145),clamp(e*1.6,0.,1.))*(.62+1.0*cl);c=mix(c*amb,mix(fogC,g,smoothstep(-.02,.22,e)),storm);
      gl_FragColor=vec4(c*min(expo,3.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),n=(i,r)=>Math.sin(i*3+r)*.5+Math.sin(i*7+r*2.3)*.3+Math.sin(i*17+r*4.1)*.16+Math.sin(i*41+r*7.7)*.07+Math.sin(i*97+r*3.1)*.025;[[430,20,1.3,.42],[590,46,4.2,.62],[760,86,2.6,.78]].forEach(([i,r,a,o])=>{let c=[],l=[];for(let u=0;u<=420;u++){let g=u/420*Math.PI*2,x=Math.max(1,r*(.62+.62*n(g,a)));if(c.push(Math.cos(g)*i,-8,Math.sin(g)*i,Math.cos(g)*i,x,Math.sin(g)*i),u<420){let m=u*2;l.push(m,m+1,m+2,m+1,m+3,m+2)}}let d=new ct;d.setAttribute("position",new je(c,3)),d.setIndex(l);let f=new Ze(d,new xt({side:Tt,uniforms:{...this.u,hz:{value:o},H:{value:r}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 fogC,amb;uniform float hz,H,expo,storm;varying vec3 p;void main(){vec3 c=mix(vec3(.33,.29,.20),vec3(.25,.27,.20),clamp(p.y/H,0.,1.))*amb;c=mix(c,fogC,clamp(hz+.25*(1.-clamp(p.y/H*1.4,0.,1.))+storm*.3,0.,1.));gl_FragColor=vec4(c*min(expo,3.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));f.frustumCulled=!1,(this.hills||=[]).push(f),this.scene.add(f)}),this.skyM=new Ze(e,t),this.skyM.frustumCulled=!1,this.skyM.renderOrder=-1,this.scene.add(this.skyM)}async load(e,t){if(this.models[e])return this.models[e];let n=new Ti;n.setMeshoptDecoder(await xr());let i=this.o.get?await this.o.get(e,t):await(await fetch(this.base+"out/"+e+".glb")).arrayBuffer(),r=await n.parseAsync(i,""),a=r.scene.userData.nav||r.parser.json.scenes[0].extras.nav,o=new pt,c={root:o,nav:a,list:[]};r.scene.updateMatrixWorld(!0),r.scene.traverse(u=>{u.isMesh&&c.list.push(u)});for(let u of c.list){let g=u.userData.name||u.name,[x,m,p,b]=(r.parser.json.nodes[r.parser.associations.get(u)?.nodes]?.name||g).split("|"),M=u.userData.uv||[0,0,1,1];Object.assign(u.userData,{grp:x,part:m,mat:p,zone:+b}),u.material=p==="flame"?new sn({color:new ze(5,2.6,.8)}):this.mat(p,a.scale[x],M,x),u.geometry.computeBoundingSphere();let v=u.matrixWorld.clone();u.parent.remove(u),v.decompose(u.position,u.quaternion,u.scale),o.add(u),u.updateMatrixWorld(!0),u.matrixAutoUpdate=!1}let l=document.createElement("canvas");l.width=l.height=64;let h=l.getContext("2d"),d=h.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"rgba(255,214,150,1)"),d.addColorStop(.12,"rgba(255,180,96,.62)"),d.addColorStop(.4,"rgba(255,140,60,.16)"),d.addColorStop(1,"rgba(255,120,40,0)"),h.fillStyle=d,h.fillRect(0,0,64,64);let f=new Jr(l);return[0,1,2].forEach(u=>{let g=a.lamps.filter(p=>p[3]===u),x=new ct;x.setAttribute("position",new je(g.flatMap(p=>[p[0],p[2]-.02,-p[1]]),3));let m=new cs(x,new zi({map:f,size:1.25,transparent:!0,depthWrite:!1,blending:gs,toneMapped:!1}));m.userData={grp:"d"+(u+1),part:"glow",zone:0,glow:1},m.raycast=()=>{},(c.glow||=[]).push(m),o.add(m)}),c.ground=this.ground(e),o.add(c.ground),o.visible=!1,this.scene.add(o),this.models[e]=c}ground(e){let t=new Hi().load(this.o.ground?this.o.ground(e):this.base+"out/"+e+"-ground.webp",()=>{this.dirty=1});t.flipY=!1;let n=new ls(850,64);n.rotateX(-Math.PI/2);let i=new xt({uniforms:{...this.u,map:{value:this.t("ground",!0)},nmap:{value:this.t("ground_n")},lm:{value:t},gk:{value:1.46}},vertexShader:"varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D map,nmap,lm;uniform vec3 L,fogC,amb;uniform float fogD,gk,expo,cutG,flat_;varying vec3 vP;void main(){vec2 u=vP.xz/9.;vec3 a=texture2D(map,u).rgb;mat2 r1=mat2(.8,.6,-.6,.8),r2=mat2(.36,.93,-.93,.36);vec3 b=texture2D(map,r1*u*.173+.3).rgb;vec3 c=texture2D(map,r2*u*.037+.1).rgb;float ds=length(cameraPosition-vP);a=mix(a,vec3(.235,.165,.092),smoothstep(25.,110.,ds)*.85);b=mix(b,vec3(.235,.165,.092),smoothstep(90.,330.,ds)*.8);float gm=dot(a*(.35+b*.75+c*.95),vec3(.33));a=mix(vec3(gm),a*(.35+b*.75+c*.95),.72)*vec3(1.0,.97,.95);a=mix(a,a*vec3(.80,.90,.62),smoothstep(.36,.50,c.g+b.g*.25-.12)*.75);
        vec2 q=vec2((vP.x+140.)/280.,(-vP.z+70.)/140.);float l=texture2D(lm,clamp(q,.003,.997)).r;l=l*l*gk;vec2 e=smoothstep(vec2(.5),vec2(.46),abs(q-.5));l=mix(1.42,l,e.x*e.y*(1.-cutG*smoothstep(-6.,1.,vP.z))*(1.-flat_));
        float dist=length(cameraPosition-vP);vec3 n=normalize(vec3((texture2D(nmap,u).xy*2.-1.)*.9*smoothstep(70.,5.,dist),1.));n=vec3(n.x,n.z,-n.y);float d=dot(n,L)/L.y;
        vec3 col=a*l*expo*mix(vec3(.72,.82,1.),vec3(1.,.95,.86),smoothstep(.2,1.,l))*mix(1.,d,smoothstep(.25,1.,l)*.85)*amb;col=mix(col,fogC*min(expo,3.),1.-exp(-pow(dist*fogD*1.35,1.7)));gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new Ze(n,i);return r.position.y=-.9,r.updateMatrixWorld(),r.userData={grp:"ext",part:"ground",mat:"g",zone:0},r}async show(e,t){let n=await this.load(e,t);for(let i in this.models)this.models[i].root.visible=!1;return n.root.visible=!0,this.m=n,this.shape=e,this.vis(),this.dirty=1,n}vis(){let e=this.m;if(!e)return;let t=this.mode==="story"?"out":this.mode,n=this.w.d,i=this.w.x;for(let r of e.list){let a=r.userData.grp,o=r.userData.zone,c=!0;if(t==="out")c=a==="ext"||a==="d2"&&Math.abs(o)<=1&&this.doorSide||a==="d3"&&["roof","posts","hullin","opening"].includes(r.userData.part);else if(t==="cut")c=r.userData.part!=="ramp"&&!(a==="ext"&&r.userData.part==="door");else if(this.pv==="top")c=a==="d"+(n+1)||a==="ext"&&["hull","door","ramp","window","ground","scale"].includes(r.userData.part);else{let l=this.outside;c=a==="ext"?!0:l?a==="d2"&&Math.abs(o)<=1||a==="d3"&&["roof","hullin"].includes(r.userData.part):a==="d"+(n+1)||Math.abs(o*27.43-i)<42&&a!=="ext",a==="ext"&&!l&&(c=n>0&&Math.abs(o*27.43-i)<62&&r.userData.part!=="ground"||n===1&&Math.abs(i)<20&&o===0)}r.visible=c}e.glow.forEach((r,a)=>r.visible=t==="cut"||t==="walk"&&this.pv!=="top"&&!this.outside&&a===n),e.ground.visible=t!=="walk"||this.outside||n>0||this.pv==="top";for(let r of this.x)r.vis?.(t,n)}setMode(e){this.mode=e;let t=e==="walk"&&this.pv==="top",n=e==="cut"||t;if(this.u.clipZ.value=e==="cut"?3.1:1e6,this.u.cutG.value=e==="cut"?1:0,this.u.clipY.value=t?this.m.nav.F[this.w.d]+2.15:1e6,this.ds!==n||this.dsm!==this.m){this.ds=n,this.dsm=this.m;for(let i of this.m.list)i.material.side=n?Tt:xn,i.material.needsUpdate=!0}this.cam.fov=e!=="walk"?42:this.pv==="top"?28:this.pv==="third"?60:66,this.cam.updateProjectionMatrix(),this.vis(),this.dirty=1}setView(e){e==="top"&&this.pv!=="top"&&(this.tp={x:Math.max(-46,Math.min(46,this.w.x)),y:0,s:46},this.outside&&this.go(1,0,-8.6,Math.PI/2)),this.pv=e,this.cd=.5,this.w.pit=e==="third"?-.12:-.02,this.setMode("walk")}reset(){if(this.dirty=1,this.mode!=="walk"){this.o.home?.();return}if(this.pv==="top"){this.tp={x:Math.max(-46,Math.min(46,this.w.x)),y:0,s:46};return}this.to={yaw:Math.round(this.w.yaw/(Math.PI/2))*Math.PI/2,pit:this.pv==="third"?-.12:0}}person(){let e=[[[.25,.02],[.235,.35],[.19,.85],[.18,1.02],[.215,1.28],[.2,1.4],[.09,1.47],[.06,1.52]],[[.188,.96],[.195,1],[.19,1.05]],[[.055,1.46],[.055,1.52],[.082,1.56],[.095,1.63],[.088,1.7],[.05,1.745],[0,1.75]],[[.14,1.42],[.115,1.52],[.108,1.64],[.1,1.715],[.055,1.765],[0,1.77]]],t=[[1.1,.92,.7],[.6,.32,.25],[.95,.66,.5],[.62,.34,.27]],n=new pt,i=this.mat("misc",1,[0,0,2,2],"fig");i.uniforms.xp=this.fe={value:.5},i.uniforms.ins={value:0},i.uniforms.L={value:new F(.2,.8,.4).normalize()};let r=(a,o,c=0,l=1)=>{let h=a.attributes.position.count,d=new Float32Array(h*4);for(let u=0;u<h;u++)d[u*4]=Math.sqrt(o[0]),d[u*4+1]=Math.sqrt(o[1]),d[u*4+2]=Math.sqrt(o[2]),d[u*4+3]=1;a.setAttribute("color",new lt(d,4));let f=new Ze(a,i);return f.position.x=c,f.scale.x=l,f.frustumCulled=!1,n.add(f),f};return e.forEach((a,o)=>r(new ds(a.map(c=>new oe(...c)),18),t[o],o===3?-.02:0,o<2?.7:1)),this.arm=[-1,1].map(a=>{let o=new On(.045,.062,.52,8);o.translate(0,-.24,0);let c=r(o,t[0]);return c.position.set(0,1.36,a*.215),c.rotation.x=-a*.09,c}),n.visible=!1,this.scene.add(n),n}mark(){let e=new pt,t=(i,r,a)=>{let o=new Ze(i,new sn({color:r,depthTest:!1,transparent:!0,toneMapped:!1}));o.renderOrder=a,o.rotation.x=-Math.PI/2,o.frustumCulled=!1,e.add(o)};t(new ls(1.15,32),1842458,20),t(new ls(1,32),16777215,21);let n=new Jn;return n.moveTo(.72,0),n.lineTo(-.45,.5),n.lineTo(-.2,0),n.lineTo(-.45,-.5),t(new ca(n),11739199,22),e.visible=!1,this.scene.add(e),e}room(e,t,n){let i=this.m.nav,r=this.w;return this.outside?!(Math.abs(t)<this.hbAt(i.hull,e)+.5&&Math.abs(e)<i.HL+.5)||t<-i.HB:t<-i.HB+.8&&r.d===1&&Math.abs(e)<i.door.x?!0:Math.abs(e)>i.HX[r.d]-.3||Math.abs(t)>this.hbAt(i.hb[r.d],e)-.3?!1:!i.obst[r.d].some(a=>e>a[0]-.08&&e<a[2]+.08&&t>a[1]-.08&&t<a[3]+.08&&(a[2]-a[0]>.5||a[3]-a[1]>.5)&&(r.d>0||n<i.F[0]+1.9))}face(){let e=this.w,t=e.z+1.6,n=a=>{let o=.3;for(;o<9&&this.room(e.x+Math.cos(a)*o,e.y+Math.sin(a)*o,t);)o+=.3;return o},i=-1,r=e.yaw;for(let a=0;a<8;a++){let o=e.yaw+(a%2?1:-1)*Math.ceil(a/2)*Math.PI/4,c=Math.min(n(o),8)+Math.min(n(o+Math.PI),4)*(this.back3?1.5:.2)-a*.25;c>i&&(i=c,r=o)}e.yaw=r,this.dirty=1}spot(e,t){let n=this.cv.getBoundingClientRect(),i=new or;i.setFromCamera(new oe((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.cam);let r=this.m.nav.F[this.w.d],a=(r-i.ray.origin.y)/i.ray.direction.y,o=i.ray.origin.x+i.ray.direction.x*a,c=-(i.ray.origin.z+i.ray.direction.z*a);for(let l=0;l<=1.8;l+=.3)for(let h=0;h<(l?12:1);h++){let d=o+l*Math.cos(h*Math.PI/6),f=c+l*Math.sin(h*Math.PI/6),u=this.floor(d,f,r);if(u!==null&&Math.abs(u-r)<.05)return{x:d,y:f}}return null}go(e,t=-2,n=0,i=0,r=-.03){let a=this.m.nav.F;this.outside=e<0,this.to=null,this.w={x:t,y:n,z:e<0?this.m.nav.GR:a[e],yaw:i,pit:r,d:Math.max(e,0)},e<0&&this.pv==="top"&&(this.pv="first"),this.setMode("walk"),this.pv==="top"&&(this.tp.x=Math.max(-46,Math.min(46,t))),this.ex=1,this.fl=void 0,this.vis(),this.dirty=1}hbAt(e,t){let n=this.m.nav.HL,i=(t+n)/(2*n)*120,r=Math.max(0,Math.min(119,Math.floor(i)));return e[r]+(e[r+1]-e[r])*Math.max(0,Math.min(1,i-r))}floor(e,t,n){let i=this.m.nav,r=.3,a=null,o=l=>{l!==null&&Math.abs(l-n)<.75&&(a===null||Math.abs(l-n)<Math.abs(a-n))&&(a=l)},c=i.out;e>c.x0&&e<c.x1&&t>=c.y0&&t<=c.y1&&o(c.z0+(t-c.y0)/(c.y1-c.y0)*(c.z1-c.z0)),Math.abs(e)<i.door.x&&t>i.door.y0&&t<i.door.y1&&o(i.F[1]);for(let l of i.ramps)e>=l.x0&&e<=l.x1&&t>l.y0+.1&&t<l.y1-.1&&o(l.z0+(e-l.x0)/(l.x1-l.x0)*(l.z1-l.z0));for(let l=0;l<3;l++)Math.abs(i.F[l]-n)>.75||Math.abs(e)>i.HX[l]-.5||Math.abs(t)>this.hbAt(i.hb[l],e)-.45||i.holes[l].some(d=>e>d[0]&&e<d[2]&&t>d[1]&&t<d[3])||i.ramps.some(d=>Math.abs(d.z0-i.F[l])<.1&&e>d.x0+.1&&e<d.x1&&t>d.y0-.1&&t<d.y1+.1)||i.obst[l].some(d=>e>d[0]-r&&e<d[2]+r&&t>d[1]-r&&t<d[3]+r)||o(i.F[l]);return n<.5&&!(Math.abs(t)<this.hbAt(i.hull,e)+.8&&Math.abs(e)<i.HL+.8)&&Math.hypot(e/125,t/95)<1&&!(Math.abs(e)<2.9&&t>c.y0+.3&&t<-10)&&o(i.GR),a}step(e){for(let c of this.x)c.step?.(e);let t=this.keys,n=this.w;if(this.mode==="walk"&&this.m){let c=this.mv.f+(t.ArrowUp||t.w?1:0)-(t.ArrowDown||t.s?1:0),l=this.mv.s+(t.d?1:0)-(t.a?1:0);n.yaw+=((t.ArrowLeft?1:0)-(t.ArrowRight?1:0))*e*1.6;let h=this.look;if((h.x||h.y)&&(this.to=null,n.yaw-=h.x*Math.abs(h.x)**.4*e*1.9,n.pit=Math.max(-1.5,Math.min(1.5,n.pit+h.y*Math.abs(h.y)**.4*e*1.35)),this.dirty=1),this.to){let p=Math.min(1,e*9);n.yaw+=(this.to.yaw-n.yaw)*p,n.pit+=(this.to.pit-n.pit)*p,this.dirty=1,Math.abs(this.to.yaw-n.yaw)+Math.abs(this.to.pit-n.pit)<.002&&(this.to=null)}if(this.pv==="top"&&(c=l=0),this.pv==="third"){let p=4.3,b=Math.cos(n.pit);for(let v=.3;v<4.3;v+=.15)if(!this.room(n.x-Math.cos(n.yaw)*b*v,n.y-Math.sin(n.yaw)*b*v,n.z+1.75-Math.sin(n.pit)*v)){p=Math.max(.35,v-.25);break}let M=this.cd;this.cd+=(p-M)*Math.min(1,e*(p<M?16:3.5)),Math.abs(this.cd-M)>.002&&(this.dirty=1)}let d=Math.hypot(c,l);d>1&&(c/=d,l/=d),this.vf=(this.vf||0)+(c-(this.vf||0))*Math.min(1,e*9),this.vs=(this.vs||0)+(l-(this.vs||0))*Math.min(1,e*9);let f=(this.outside?6.5:3.4)*e,u=Math.cos(n.yaw),g=Math.sin(n.yaw),x=(this.vf*u+this.vs*g)*f,m=(this.vf*g-this.vs*u)*f;if(Math.abs(x)+Math.abs(m)>1e-5){this.dirty=1,this.moved=(this.moved||0)+Math.hypot(x,m)*(this.outside?.36:.56);let p=n.x,b=n.y;for(let[T,y]of[[x,m],[x,0],[0,m]]){let w=this.floor(n.x+T,n.y+y,n.z);if(w!==null){n.x+=T,n.y+=y,n.z+=(w-n.z)*Math.min(1,e*14+0),Math.abs(w-n.z)<.004&&(n.z=w),this.fl=w;break}}let M=this.m.nav.F,v=n.z<(M[0]+M[1])/2?0:n.z<(M[1]+M[2])/2?1:2,S=n.y<-this.m.nav.HB-.2||n.z<.2;if(v!==n.d||S!==this.outside||Math.abs(n.x-(this.lx??1e9))>5){let T=v!==n.d||S!==this.outside;n.d=v,this.outside=S,this.lx=n.x,this.vis(),T&&this.o.onDeck?.(S?-1:v)}}else this.fl!==void 0&&Math.abs(this.fl-n.z)>.003&&Math.abs(this.fl-n.z)<.8&&(n.z+=(this.fl-n.z)*Math.min(1,e*10),this.dirty=1)}else{let c=this.orb,l=this.orbT,h=0;for(let d of["th","ph","r"]){let f=l[d]-c[d];c[d]+=f*Math.min(1,e*9),h+=Math.abs(f)}h+=c.t.distanceTo(l.t),c.t.lerp(l.t,Math.min(1,e*9)),h>1e-4&&(this.dirty=1)}let i=this.mode==="walk"&&!this.outside,r=this.m?.nav,a=1,o=1;i?(a=this.pv==="top"?4.4:[2.9,2.9,4.4][n.d],o=this.pv==="top"?1:1.5):a=this.mode==="cut"?4.2:2.4,this.eo&&(o=this.eo),this.ei&&(a=this.ei);for(let[c,l]of[[this.u.expo,o],[this.u.expoI,a]]){let h=c.value,d=this.ex?l:h+(l-h)*Math.min(1,e*2.2);Math.abs(d-h)>.001&&(c.value=d,this.dirty=1)}this.ex=0,this.u.lampI.value=i&&this.pv!=="top"?1.5:0,this.u.fogD.value=this.mode==="walk"&&!this.outside?6e-4:this.fog||.0011}place(){let e=this.cam;this.u.nearC.value=0;let t=this.fig||=this.person(),n=this.mk||=this.mark(),i=this.mode==="walk";if(t.visible=i&&this.pv==="third"&&this.cd>.8,this.walker&&this.walker.pose(t),n.visible=i&&this.pv==="top",i&&this.pv==="top"){let c=this.tp,l=this.asp<1,h=this.m.nav.F[this.w.d],d=l?c.s:c.s*.62,f=d/2/Math.tan(14*Math.PI/180),u=this.w;e.up.set(l?1:0,0,l?0:-1),e.position.set(c.x,h+f,-c.y),e.lookAt(c.x,h,-c.y),this.u.L.value.set(.3,.8,.4).normalize();let g=d/(this.cv.clientHeight||600)*13;n.scale.setScalar(g),n.position.set(u.x,h+3,-u.y),n.rotation.y=u.yaw}else if(i&&this.pv==="third"){let c=this.w,l=Math.cos(c.pit),h=Math.sin(c.pit),d=this.cd,f=c.x,u=c.z+1.55,g=-c.y,x=Math.min(1,Math.abs(this.vf||0)+Math.abs(this.vs||0)),m=(this.moved||0)*4.4;e.up.set(0,1,0);let p=this.outside?1e3:this.m.nav.F[c.d]+(c.d===2?2.75:3.2)+Math.max(0,c.z-this.m.nav.F[c.d]);e.position.set(f-Math.cos(c.yaw)*l*d,Math.max(c.z+.3,Math.min(p,u+.35-h*d)),g+Math.sin(c.yaw)*l*d),e.lookAt(f+Math.cos(c.yaw)*l*2.2,u+h*2.2,g-Math.sin(c.yaw)*l*2.2),t.position.set(f,c.z+Math.abs(Math.sin(m))*.025*x,g),t.rotation.set(0,c.yaw,Math.sin(m)*.02*x),this.arm.forEach((b,M)=>{b.rotation.z=Math.sin(m)*(M?.42:-.42)*x}),this.st=Math.sin(m)*x,this.fe.value=this.outside?1.25:.62,this.u.nearC.value=this.outside?0:this.m.nav.F[c.d]+1,this.u.lampP.value.set(f+Math.cos(c.yaw)*.5,c.z+1.7,g-Math.sin(c.yaw)*.5),this.outside?this.u.L.value.copy(Wc):this.u.L.value.set(.25,.8,.35).normalize()}else if(i){let c=this.w,l=Math.sin((this.moved||0)*4.4)*.022*Math.min(1,Math.abs(this.vf||0)+Math.abs(this.vs||0));e.position.set(c.x,c.z+1.62+l,-c.y);let h=Math.cos(c.pit);e.up.set(0,1,0),e.lookAt(e.position.x+Math.cos(c.yaw)*h,e.position.y+Math.sin(c.pit),e.position.z-Math.sin(c.yaw)*h),this.u.lampP.value.copy(e.position).add(new F(0,-.25,0)),this.u.L.value.set(.25,.8,.35).normalize(),this.outside&&this.u.L.value.copy(Wc)}else{e.up.set(0,1,0);let c=this.orb,l=Math.max(1,1.25/Math.max(this.asp,.3)*.62),h=c.r*l;e.position.set(c.t.x+h*Math.sin(c.ph)*Math.sin(c.th),Math.max(this.low??-.2,c.t.y+h*Math.cos(c.ph)),c.t.z+h*Math.sin(c.ph)*Math.cos(c.th)),e.lookAt(c.t),this.u.L.value.copy(Wc);let d=Math.cos(c.th)>0;d!==this.doorSide&&(this.doorSide=d,this.vis())}for(let c of this.x)c.place?.();this.skyM.position.copy(e.position);let r=this.cv.clientWidth,a=this.cv.clientHeight,o=(this.lift||0)+(this.mode==="walk"&&this.pv==="third"?a*.09:0);o?e.setViewOffset(r,a,0,o,r,a):e.view?.enabled&&e.clearViewOffset()}draw(e){!this.m||!this.dirty&&!e||(this.dirty=0,this.place(),this.r.render(this.scene,this.cam),this.fc=(this.fc||0)+1)}pick(e,t){let n=this.cv.getBoundingClientRect(),i=new or;i.setFromCamera(new oe((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.cam);let r=this.x.flatMap(h=>h.taps?.()||[]),a=this.m.list.concat(this.m.life||[],r).filter(h=>h.visible),o=(h,d,f)=>(i.setFromCamera(new oe((e+h-n.left)/n.width*2-1,1-(t+d-n.top)/n.height*2),this.cam),i.intersectObjects(f,!1).filter(u=>u.point.z<=this.u.clipZ.value)[0]),c=o(0,0,a);if(!c?.object.userData.who){let h=a.filter(f=>f.userData.who),d=c?.distance??1e9;for(let f=0;f<12;f++){let u=f<6?9:17,g=f*Math.PI/3+(f<6?0:.5),x=o(Math.cos(g)*u,Math.sin(g)*u,h);if(x&&x.distance<d+1.5){c=x;break}}}let l=c?.object.userData;return c?{id:c.instanceId,part:l.who?"a:"+l.who[c.instanceId]:l.part,grp:l.grp,p:c.point,d:c.distance}:null}bind(){let e={signal:this.ab.signal},t=this.cv,n=new Map,i=0,r=0,a=0;t.style.touchAction="none",t.addEventListener("pointerdown",c=>{t.setPointerCapture?.(c.pointerId),n.set(c.pointerId,[c.clientX,c.clientY]),n.size===1&&(i=0,a=performance.now()),r=0,this.o.onTouch?.()}),t.addEventListener("pointermove",c=>{let l=n.get(c.pointerId);if(!l)return;let h=c.clientX-l[0],d=c.clientY-l[1];if(l[0]=c.clientX,l[1]=c.clientY,i+=Math.abs(h)+Math.abs(d),this.dirty=1,this.mode==="walk"&&this.pv!=="top"){this.to=null,this.w.yaw+=h*.0052,this.w.pit=Math.max(-1.5,Math.min(1.5,this.w.pit+d*.0045));return}if(n.size===2){let[f,u]=[...n.values()],g=Math.hypot(f[0]-u[0],f[1]-u[1]);r&&this.zoom(r/g),r=g;return}if(this.mode==="walk"){let f=this.tp,u=(this.asp<1?f.s:f.s*.62)/this.cv.clientHeight;this.asp<1?(f.x+=d*u,f.y+=h*u):(f.x-=h*u,f.y+=d*u),f.x=Math.max(-66,Math.min(66,f.x)),f.y=Math.max(-16,Math.min(16,f.y));return}this.orbT.th-=h*.006,this.orbT.ph=Math.max(this.phm??.35,Math.min(1.56,this.orbT.ph-d*.005))});let o=c=>{n.delete(c.pointerId)&&i<9&&performance.now()-a<500&&c.type==="pointerup"&&!n.size&&(this.mode==="walk"&&this.pv==="top"?this.o.onSpot?.(this.spot(c.clientX,c.clientY)):this.o.onTap?.(this.pick(c.clientX,c.clientY)))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("wheel",c=>{c.preventDefault(),(this.mode!=="walk"||this.pv==="top")&&this.zoom(1+Math.sign(c.deltaY)*.09)},{passive:!1}),addEventListener("keydown",c=>{!/INPUT|TEXTAREA/.test(c.target.tagName)&&this.mode==="walk"&&(this.keys[c.key.length===1?c.key.toLowerCase():c.key]=1,/^Arrow/.test(c.key)&&c.preventDefault())},e),addEventListener("keyup",c=>{this.keys[c.key.length===1?c.key.toLowerCase():c.key]=0},e),addEventListener("blur",()=>{this.keys={}},e)}zoom(e){if(this.mode==="walk"){this.tp.s=Math.max(12,Math.min(160,this.tp.s*e)),this.dirty=1;return}this.orbT.r=Math.max(this.minr||22,Math.min(this.far||260,this.orbT.r*e)),this.dirty=1}};var vr={"5:32":"After Noah was 500 years old, he became the father of Shem, Ham, and Japheth.","6:5":"Then the LORD saw that the wickedness of man was great upon the earth, and that every inclination of the thoughts of his heart was altogether evil all the time.","6:6":"And the LORD regretted that He had made man on the earth, and He was grieved in His heart.","6:7":"So the LORD said, \u201CI will blot out man, whom I have created, from the face of the earth\u2014every man and beast and crawling creature and bird of the air\u2014for I am grieved that I have made them.\u201D","6:8":"Noah, however, found favor in the eyes of the LORD.","6:9":"This is the account of Noah. Noah was a righteous man, blameless in his generation; Noah walked with God.","6:10":"And Noah had three sons: Shem, Ham, and Japheth.","6:11":"Now the earth was corrupt in the sight of God, and full of violence.","6:12":"And God looked upon the earth and saw that it was corrupt; for all living creatures on the earth had corrupted their ways.","6:13":"Then God said to Noah, \u201CThe end of all living creatures has come before Me, because through them the earth is full of violence. Now behold, I will destroy both them and the earth.","6:14":"Make for yourself an ark of gopher wood; make rooms in the ark and coat it with pitch inside and out.","6:15":"And this is how you are to build it: The ark is to be 300 cubits long, 50 cubits wide, and 30 cubits high.","6:16":"You are to make a roof for the ark, finish its walls a cubit from the top, place a door in the side of the ark, and build lower, middle, and upper decks.","6:17":"And behold, I will bring floodwaters upon the earth to destroy every creature under the heavens that has the breath of life. Everything on the earth will perish.","6:18":"But I will establish My covenant with you, and you will enter the ark\u2014you and your sons and your wife and your sons\u2019 wives with you.","6:19":"And you are to bring two of every living creature into the ark\u2014male and female\u2014to keep them alive with you.","6:20":"Two of every kind of bird and animal and crawling creature will come to you to be kept alive.","6:21":"You are also to take for yourself every kind of food that is eaten and gather it as food for yourselves and for the animals.\u201D","6:22":"So Noah did everything precisely as God had commanded him.","7:1":"Then the LORD said to Noah, \u201CGo into the ark, you and all your family, because I have found you righteous in this generation.","7:2":"You are to take with you seven pairs of every kind of clean animal, a male and its mate; a pair of every kind of unclean animal, a male and its mate;","7:3":"and seven pairs of every kind of bird of the air, male and female, to preserve their offspring on the face of all the earth.","7:4":"For seven days from now I will send rain on the earth for forty days and forty nights, and I will wipe from the face of the earth every living thing I have made.\u201D","7:5":"And Noah did all that the LORD had commanded him.","7:6":"Now Noah was 600 years old when the floodwaters came upon the earth.","7:7":"And Noah and his wife, with his sons and their wives, entered the ark to escape the waters of the flood.","7:8":"The clean and unclean animals, the birds, and everything that crawls along the ground","7:9":"came to Noah to enter the ark, two by two, male and female, as God had commanded Noah.","7:10":"And after seven days the floodwaters came upon the earth.","7:11":"In the six hundredth year of Noah\u2019s life, on the seventeenth day of the second month, all the fountains of the great deep burst forth, and the floodgates of the heavens were opened.","7:12":"And the rain fell upon the earth for forty days and forty nights.","7:13":"On that very day Noah entered the ark, along with his sons Shem, Ham, and Japheth, and his wife, and the three wives of his sons\u2014","7:14":"they and every kind of wild animal, livestock, crawling creature, bird, and winged creature.","7:15":"They came to Noah to enter the ark, two by two of every creature with the breath of life.","7:16":"And they entered, the male and female of every living thing, as God had commanded Noah. Then the LORD shut him in.","7:17":"For forty days the flood kept coming on the earth, and the waters rose and lifted the ark high above the earth.","7:18":"So the waters continued to surge and rise greatly on the earth, and the ark floated on the surface of the waters.","7:19":"Finally, the waters completely inundated the earth, so that all the high mountains under all the heavens were covered.","7:20":"The waters rose and covered the mountaintops to a depth of fifteen cubits.","7:21":"And every living thing that moved upon the earth perished\u2014birds, livestock, animals, every creature that swarms upon the earth, and all mankind.","7:22":"Of all that was on dry land, everything that had the breath of life in its nostrils died.","7:23":"And every living thing on the face of the earth was destroyed\u2014man and livestock, crawling creatures and birds of the air; they were blotted out from the earth, and only Noah and those with him in the ark remained.","7:24":"And the waters prevailed upon the earth for 150 days.","8:1":"But God remembered Noah and all the animals and livestock that were with him in the ark. And God sent a wind over the earth, and the waters began to subside.","8:2":"The springs of the deep and the floodgates of the heavens were closed, and the rain from the sky was restrained.","8:3":"The waters receded steadily from the earth, and after 150 days the waters had gone down.","8:4":"On the seventeenth day of the seventh month, the ark came to rest on the mountains of Ararat.","8:5":"And the waters continued to recede until the tenth month, and on the first day of the tenth month the tops of the mountains became visible.","8:6":"After forty days Noah opened the window he had made in the ark","8:7":"and sent out a raven. It kept flying back and forth until the waters had dried up from the earth.","8:8":"Then Noah sent out a dove to see if the waters had receded from the surface of the ground.","8:9":"But the dove found no place to rest her foot, and she returned to him in the ark, because the waters were still covering the surface of all the earth. So he reached out his hand and brought her back inside the ark.","8:10":"Noah waited seven more days and again sent out the dove from the ark.","8:11":"And behold, the dove returned to him in the evening with a freshly plucked olive leaf in her beak. So Noah knew that the waters had receded from the earth.","8:12":"And Noah waited seven more days and sent out the dove again, but this time she did not return to him.","8:13":"In Noah\u2019s six hundred and first year, on the first day of the first month, the waters had dried up from the earth. So Noah removed the covering from the ark and saw that the surface of the ground was dry.","8:14":"By the twenty-seventh day of the second month, the earth was fully dry.","8:15":"Then God said to Noah,","8:16":"\u201CCome out of the ark, you and your wife, along with your sons and their wives.","8:17":"Bring out all the living creatures that are with you\u2014birds, livestock, and everything that crawls upon the ground\u2014so that they can spread out over the earth and be fruitful and multiply upon it.\u201D","8:18":"So Noah came out, along with his sons and his wife and his sons\u2019 wives.","8:19":"Every living creature, every creeping thing, and every bird\u2014everything that moves upon the earth\u2014came out of the ark, kind by kind.","8:20":"Then Noah built an altar to the LORD. And taking from every kind of clean animal and clean bird, he offered burnt offerings on the altar.","8:21":"When the LORD smelled the pleasing aroma, He said in His heart, \u201CNever again will I curse the ground because of man, even though every inclination of his heart is evil from his youth. And never again will I destroy all living creatures as I have done.","8:22":"As long as the earth endures, seedtime and harvest, cold and heat, summer and winter, day and night shall never cease.\u201D","9:1":"And God blessed Noah and his sons and said to them, \u201CBe fruitful and multiply and fill the earth.","9:2":"The fear and dread of you will fall on every living creature on the earth, every bird of the air, every creature that crawls on the ground, and all the fish of the sea. They are delivered into your hand.","9:3":"Everything that lives and moves will be food for you; just as I gave you the green plants, I now give you all things.","9:4":"But you must not eat meat with its lifeblood still in it.","9:5":"And surely I will require the life of any man or beast by whose hand your lifeblood is shed. I will demand an accounting from anyone who takes the life of his fellow man:","9:6":"Whoever sheds the blood of man, by man his blood will be shed; for in His own image God has made mankind.","9:7":"But as for you, be fruitful and multiply; spread out across the earth and multiply upon it.\u201D","9:8":"Then God said to Noah and his sons with him,","9:9":"\u201CBehold, I now establish My covenant with you and your descendants after you,","9:10":"and with every living creature that was with you\u2014the birds, the livestock, and every beast of the earth\u2014every living thing that came out of the ark.","9:11":"And I establish My covenant with you: Never again will all life be cut off by the waters of a flood; never again will there be a flood to destroy the earth.\u201D","9:12":"And God said, \u201CThis is the sign of the covenant I am making between Me and you and every living creature with you, a covenant for all generations to come:","9:13":"I have set My rainbow in the clouds, and it will be a sign of the covenant between Me and the earth.","9:14":"Whenever I form clouds over the earth and the rainbow appears in the clouds,","9:15":"I will remember My covenant between Me and you and every living creature of every kind. Never again will the waters become a flood to destroy all life.","9:16":"And whenever the rainbow appears in the clouds, I will see it and remember the everlasting covenant between God and every living creature of every kind that is on the earth.\u201D","9:17":"So God said to Noah, \u201CThis is the sign of the covenant that I have established between Me and every creature on the earth.\u201D"},jf=(s,e)=>{let[t,n]=s.split(":").map(Number),i=e?+e.split(":")[1]:n;return Array.from({length:i-n+1},(r,a)=>t+":"+(n+a))};var Bv={box:"The shape. This model is a plain box.",ship:"The shape. This model has a curved ship hull."},yr={hull:s=>({t:"Hull",v:["6:14","6:15"],d:"With an 18-inch cubit, that is about 137 by 23 by 14 meters (450 by 75 by 45 feet). The word gopher is used only here in the Bible, and no one is sure which tree it was.",n:Bv[s]}),hullin:()=>({t:"Pitch on the walls",v:["6:14"],d:"The dark coating is the pitch, on the inside of the walls as well as the outside.",n:"The ribs and the way the boards are joined."}),roof:()=>({t:"Roof",v:["6:16","8:13"],d:"The Hebrew word is hard to translate. Some Bibles read it as a roof, others as a window. Genesis 8:13 uses another word for the covering that Noah removed after the flood.",n:"The low slope and the roof boards."}),opening:()=>({t:"Opening under the roof",v:["6:16"],d:"This model reads \u201Ca cubit from the top\u201D as a gap one cubit high (46 cm) all the way round. The Hebrew is hard to translate, so other readings are possible.",n:"The posts that hold up the roof."}),door:()=>({t:"Door",v:["6:16","7:16"],d:"One door, in the side. Genesis says the LORD shut Noah in, not that Noah closed the door.",n:"Its size, which side it was on and which deck it opened to."}),window:()=>({t:"Window",v:["8:6","8:7","8:9"],d:"Noah opened it forty days after the mountaintops appeared. He sent out a raven once and a dove three times. The Hebrew word is not the one in 6:16.",n:"Its size and where it was."}),decks:()=>({t:"Deck",v:["6:16"],d:"Three decks: lower, middle and upper.",n:"The height of each deck. Here it is about 4 meters."}),rooms:()=>({t:"Rooms",v:["6:14"],d:"The Hebrew word for rooms is literally \u201Cnests\u201D.",n:"How many rooms there were, and the rails and gates."}),pens:()=>({t:"Straw and feed",v:["6:20","6:21"],d:"God told Noah to take food for the animals too.",n:"Straw, hay and how the animals were kept."}),cages:()=>({t:"Cages",v:["6:20","7:3"],d:"Birds came in seven pairs of every kind.",n:"The cages. Genesis says birds came, not how they were kept."}),stores:()=>({t:"Food stores",v:["6:21","6:22"],d:"It had to last for more than a year. They entered in month 2 of Noah\u2019s year 600 and came out in month 2 of the next year (7:11, 8:14).",n:"The jars, sacks, baskets and troughs."}),family:()=>({t:"Family room",v:["7:13","6:18"],d:"Eight people were on board: Noah, Shem, Ham, Japheth and their four wives.",n:"Where they stayed, and the furniture."}),posts:()=>({t:"Posts and beams",v:[],d:"Genesis doesn\u2019t describe the frame. These posts hold up the decks.",n:"The frame that holds up the decks."}),rampin:()=>({t:"Ramp between decks",v:[],d:"Genesis doesn\u2019t say how they moved from one deck to another.",n:"How they moved from one deck to another."}),ramp:()=>({t:"Ramp to the door",v:[],d:"Genesis doesn\u2019t say how the animals reached the door.",n:"How the animals reached the door."}),lamps:()=>({t:"Oil lamp",v:[],d:"Genesis doesn\u2019t say how the inside was lit.",n:"How it was lit inside."}),scale:()=>({t:"People for scale",v:[],d:"Each figure is about 1.77 meters (5 ft 10 in) tall, to show how big the ark is.",n:"These figures. They only show the size."}),ground:()=>({t:"Building yard",v:[],d:"The logs, jars, stones and land are there to set the scene.",n:"The logs, jars, stones and land around the ark."})},ka="Leviticus 11 calls this kind clean, so this ark carries seven pairs. Some Bibles read the verse as seven animals, not seven pairs. After the flood, Noah offered some of every clean kind on the altar (8:20).",zv="Leviticus 11 counts this kind as unclean, so this ark carries one pair.",Gv="That this animal was on board by name. Genesis names only the raven and the dove.",Kf="Genesis names Noah, Shem, Ham and Japheth. The four wives are not named.",Nt=(s,e,t,n,i=Gv)=>yr["a:"+s]=()=>({t:e,v:t,d:n,n:i});Nt("sheep","Sheep",["7:2"],ka);Nt("goat","Goats",["7:2"],ka);Nt("ox","Oxen",["7:2"],ka);Nt("stag","Deer",["7:2"],ka.replace("Leviticus 11 calls","Deuteronomy 14 calls"));Nt("doe","Deer",["7:2"],ka.replace("Leviticus 11 calls","Deuteronomy 14 calls"));Nt("camel","Camels",["7:2"],zv);Nt("donkey","Donkeys",["7:2"],"A donkey doesn\u2019t have a split hoof, which Leviticus 11 asks of clean animals, so this ark carries one pair.");Nt("elephant","Elephants",["7:2"],"An elephant doesn\u2019t have a split hoof, which Leviticus 11 asks of clean animals, so this ark carries one pair.");Nt("lion","Lions",["7:2"],"Leviticus 11 counts animals that walk on paws as unclean, so this ark carries one pair.");yr["a:lioness"]=yr["a:lion"];Nt("dove","Doves",["7:3","8:9","8:11","8:12"],"Noah sent a dove out three times. First she found no place to rest, then she brought an olive leaf, and then she did not come back.","The cages, and where the birds were kept.");Nt("raven","Ravens",["7:3","8:6","8:7"],"Noah sent out the raven first, before the dove.","Where the birds were kept, and how many ravens there were.");Nt("noah","Noah",["6:8","6:9","7:6"],"He did everything precisely as God had commanded him (6:22).","What he looked like and wore.");Nt("son","One of Noah\u2019s sons",["6:10","7:13"],Kf+" Noah was over 500 years old when he became their father (5:32).","What they looked like and wore.");for(let s of["wife","wife2"])Nt(s,"One of the wives",["6:18","7:13"],Kf,"What they looked like and wore.");var md="What he looked like and wore, and which figure here is which.",Yf="Her name, what she looked like and wore, and which figure here is which.";Nt("shem","Shem",["6:10","7:13"],"A son of Noah. Abraham came from his family line (11:10\u201326).",md);Nt("ham","Ham",["6:10","7:13"],"A son of Noah, and the father of Canaan (9:18).",md);Nt("japheth","Japheth",["6:10","7:13"],"A son of Noah. Genesis 10:2\u20135 lists the peoples who came from him.",md);Nt("nwife","Noah\u2019s wife",["6:18","7:13"],"Genesis doesn\u2019t give her name.",Yf);for(let[s,e]of[["swife","Shem\u2019s wife"],["hwife","Ham\u2019s wife"],["jwife","Japheth\u2019s wife"]])Nt(s,e,["6:18","7:13"],"Genesis doesn\u2019t give her name. It says Noah\u2019s three sons had three wives on the ark (7:13).",Yf);Nt("folk","People before the flood",["6:5","6:11","6:12"],"Genesis says their thoughts were evil all the time, and that they filled the earth with violence.","Which acts they did, what they looked like and wore, and where they lived.");yr["a:town"]=()=>({t:"Houses",v:[],d:"Genesis doesn\u2019t describe where these people lived.",n:"The houses, the jars and the land."});var Hv=`attribute vec4 color; attribute vec4 iD; attribute vec3 iT; uniform float clipZ, clipY, t; varying vec3 vC,vN,vP,vO; varying vec2 vI;
void main(){ vC=color.rgb*color.rgb; if(iT.x>0.) vC*=mix(vec3(1.),iT,smoothstep(.07,.16,distance(vC,vec3(.56,.34,.22)))); vec4 o=instanceMatrix*vec4(position,1.); vI=iD.xy; vec3 l=OBJ; vO=l;
  if(iD.z>0.){ float hip=iD.z, k=clamp((hip-l.y)/hip,0.,1.); if(l.x<hip*1.5){ float ph=t*iD.w+(l.x>0.?0.:3.14)+(l.z>0.?0.:3.14); float a=pow(k,1.15)*hip*.36*sin(ph); vec3 f=normalize((instanceMatrix*vec4(1.,0.,0.,0.)).xyz); o.xyz+=f*a; o.y+=max(cos(ph),0.)*pow(k,3.)*hip*.13; } }
  if(iD.z<0.){ o.y+=abs(l.z)*sin(t*iD.w)*.75-abs(l.z)*.1; }
  vec4 w=modelMatrix*o; vP=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w; if((modelMatrix*vec4(instanceMatrix[3].xyz,1.)).z>clipZ-.6) gl_Position=vec4(2.,2.,2.,1.); }`,Vv=`uniform vec3 L,fogC,lampP,amb; uniform float expo,expoI,fogD,lampI,clipY,fill; varying vec3 vC,vN,vP,vO; varying vec2 vI;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){ if(vP.y>clipY) discard; vec3 n=normalize(vN),V=cameraPosition-vP; float ds=length(V); V/=ds; vec3 al=vC*(.80+.40*ns(vO*vec3(38.,90.,90.))*smoothstep(9.,2.,ds)+.0); vec3 E;
  if(vI.y>.5){ E=(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.15+mix(vec3(.26,.20,.14),vec3(.42,.52,.66),n.y*.5+.5)*.75)*expo*amb*1.05; }
  else { E=vec3(1.,.80,.58)*vI.x*(.46+.40*n.y+.32*max(dot(n,L),0.))*expoI*1.25+vec3(.06,.055,.05)*fill; E=E/(1.+.22*E); }
  vec3 c=al*E*1.12; if(lampI>0.){ vec3 l=lampP-vP; float d=length(l); c+=al*max(dot(n,l/d)*.8+.2,0.)*vec3(1.,.66,.36)*lampI/(1.+d*d*.55); }
  c+=al*E*pow(1.-max(dot(n,V),0.),3.)*.30; c=mix(c,fogC,1.-exp(-pow(ds*fogD,1.6))); gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Wv={sheep:.5,goat:.52,ox:.9,donkey:.75,camel:1.2,elephant:1.25,lion:.62,lioness:.62,stag:.78,doe:.78,dovefly:-1,noah:.5,son:.5,wife:.5,wife2:.5},ii={noah:["noah"],son:["shem","ham","japheth"],wife:["nwife","hwife"],wife2:["swife","jwife"]},qv={noah:null,shem:null,ham:[.72,1.15,.62],japheth:[1.35,.8,.55],nwife:null,hwife:[.62,.95,1.35],swife:null,jwife:[1.25,1,.55]},Jf={noah:[[-4.6,-33.6,1.9]],wife:[[-3.5,-33,2.4],[6.9,-15.4,2.9]],son:[[-6,-32.6,.3],[5.5,-15,2.2],[9.6,-26.6,1.2]],wife2:[[-6.7,-31.6,-.3],[10.6,-26,2.1]]},Xv=(s,e)=>qv[ii[s]?.[e]],Xc=class{constructor(e){this.V=e,this.t={value:0},e.x.push(this)}fam(e,t){return t.map((n,i)=>{let r=[...n];return r[7]??=0,r[8]=Xv(e,i),r})}async shapes(){if(this.G)return this.G;let e=new Ti;e.setMeshoptDecoder(await xr());let t=await e.parseAsync(await this.V.o.life(),""),n={};return t.scene.updateMatrixWorld(!0),t.scene.traverse(i=>{i.isMesh&&(i.geometry.computeBoundingSphere(),n[i.name]={g:i.geometry,m:i.matrixWorld.clone()})}),this.G=n}async more(e){let t=new Ti;t.setMeshoptDecoder(await xr());let n=await t.parseAsync(await e(),"");await this.shapes(),n.scene.updateMatrixWorld(!0),n.scene.traverse(i=>{i.isMesh&&(i.geometry.computeBoundingSphere(),this.G[i.name]={g:i.geometry,m:i.matrixWorld.clone()})})}mat(e){let t=e.m.elements;return new xt({vertexShader:Hv.replace("OBJ",`position*vec3(${[t[0],t[5],t[10]].map(n=>n.toFixed(8))})+vec3(${[t[12],t[13],t[14]].map(n=>n.toFixed(6))})`),fragmentShader:Vv,uniforms:{...this.V.u,t:this.t}})}inst(e,t,n=0,i=0){let r=this.G[e],a=r.g.clone(),o=new Float32Array(t.length*4),c=new gi(a,(this.mats||={})[e]||=this.mat(r),t.length);return t.forEach((l,h)=>{o[h*4]=l[5]??1,o[h*4+1]=n,o[h*4+2]=i&&Wv[e]||0,o[h*4+3]=i}),a.setAttribute("iD",new Tn(o,4)),t.some(l=>l[8])&&a.setAttribute("iT",new Tn(new Float32Array(t.flatMap(l=>l[8]||[0,0,0])),3)),c.frustumCulled=!1,this.set(c,e,t),c}set(e,t,n){let i=this.o||=new St,r=this.G[t];n.forEach((a,o)=>{i.position.set(a[0],a[2],-a[1]),i.rotation.set(0,a[3],a[7]||0,"YXZ"),i.scale.setScalar(a[4]),i.updateMatrix(),e.setMatrixAt(o,i.matrix.multiply(r.m))}),e.instanceMatrix.needsUpdate=!0,e.boundingSphere=null}async add(e){let t=this.V,n=t.models[e];if(n.life)return;await this.shapes();let i=n.more||=await t.o.more(e);n.life=[];for(let r in i.put)for(let a=0;a<3;a++){let o=ii[r]?this.fam(r,i.put[r]):i.put[r],c=o.filter(h=>h[6]===a);if(!c.length)continue;let l=this.inst(r,c);l.userData={who:ii[r]&&c.map(h=>ii[r][o.indexOf(h)]),grp:"d"+(a+1),deck:a,part:"a:"+r,zone:0},n.life.push(l),n.root.add(l)}for(let r in Jf){let a=this.inst(r,this.fam(r,Jf[r].map(o=>[o[0],o[1],i.ext[0][2],o[2],1,1])),1);a.userData={who:ii[r],grp:"ext",deck:-1,part:"a:"+r,zone:0},n.life.push(a),n.root.add(a)}n.solid||(n.solid=1,i.box.forEach((r,a)=>n.nav.obst[a].push(...r))),this.walker(),t.vis(),t.dirty=1}walker(){let e=this.V;if(e.walker)return;let t=new pt,n={};for(let[i,r,a,o,c,l]of[["b","walker",0,0,0,1],["a0","arm",0,1.34,-.19,-1],["a1","arm",0,1.34,.19,1],["f0","foot",-.02,.4,-.085,1],["f1","foot",-.02,.4,.085,1]]){let h=this.inst(r,[[0,0,0,0,1,1]]),d=new pt;d.position.set(a,o,c),d.scale.z=l===-1&&r==="arm"?1:r==="arm"?-1:1,d.add(h),t.add(d),n[i]=d,h.material=h.material.clone(),h.material.uniforms={...e.u,t:this.t},h.material.side=Tt,h.raycast=()=>{},(n.all||=[]).push(h)}t.visible=!1,e.scene.add(t),e.walker={G:t,pose:i=>{t.visible=i.visible,i.visible&&(i.visible=!1)}},this.after=()=>{let i=e.fig,r=e.st||0,a=Math.abs(e.vf||0)+Math.abs(e.vs||0);if(t.visible){t.position.copy(i.position),t.rotation.copy(i.rotation),n.a0.rotation.z=r*.5,n.a1.rotation.z=-r*.5,n.f0.rotation.z=-r*.55,n.f1.rotation.z=r*.55;for(let o of n.all){let c=o.geometry.attributes.iD;c.array[0]=.32,c.array[1]=e.outside?1:0,c.needsUpdate=!0}}}}place(){this.after?.()}vis(e,t){let n=this.V,i=n.m;for(let r of i.list)r.userData.part==="scale"&&i.life&&(r.visible=!1);for(let r of i.life||[]){let a=r.userData.deck;r.visible=n.mode==="story"?!1:e==="cut"?a>=0:e==="out"?a<0:a<0?n.outside:n.outside?a===1&&!r.userData.who:a===t}}};var Hn=-.88,_r=[.52,.6,.62];var jv={a:null,b:[1.5,.95,.55],c:[.62,1.1,.6],d:[1.9,.75,.5],e:[.75,.7,.62],f:[1.55,1.35,.95]},$f={1:{point:[[-3.4,-24.6,-.25,1,"d"],[4.7,-18.6,2.5,.98,"f"],[.6,-21.4,-.75,1,"e"]],cower:[[-1.75,-24.95,2.95,1,"b"]],grab:[[2.2,-24.2,.1,1,"c"],[3.55,-24.05,3.24,1.02,"a"]],carry:[[6.6,-20.2,-.7,1,"e"],[-6.4,-20.6,3.5,1.02,"b"]],ward:[[-4.6,-19.5,3.6,.97,"f"]]},2:{strike:[[-3.5,-24.4,-.1,1.02,"d"],[3.6,-22.2,2.9,1,"e"]],ward:[[-2.1,-24.5,3.05,1,"b"],[2.1,-21.9,-.25,1,"f"]],grab:[[-6.2,-20.6,.35,1,"a"],[-4.95,-21.1,3.5,1,"c"]],carry:[[5.6,-24.9,-.75,1,"c"],[.2,-19.2,-2.4,.98,"b"]],cower:[[6.3,-18.9,-1.2,1,"a"]],point:[[.7,-25.2,-.2,1,"e"]]}};function Zf(s,e){let t=[],n=[];for(let i in $f[e]){let r=$f[e][i],a=s.inst(i,r.map(o=>[o[0],o[1],Hn,o[2],o[3],1,0,0,jv[o[4]]]),1);a.userData={who:r.map(()=>"folk")},t.push(a),n.push(...r)}return{I:t,sh:Kv(n.map(i=>[i[0],i[1],r=>1]))}}function Kv(s){let e=new En(1,1).rotateX(-Math.PI/2),t=new gi(e,new xt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float a=smoothstep(1.,.15,length(u));gl_FragColor=vec4(.05,.035,.02,a*.62);}"}),s.length),n=new St,i=Math.atan2(-_r[2],-_r[0]);return s.forEach(([r,a],o)=>{n.position.set(r+Math.cos(i)*.55,Hn+.02,-a+Math.sin(i)*.55),n.rotation.y=-i,n.scale.set(2.1,1,.95),n.updateMatrix(),t.setMatrixAt(o,n.matrix)}),t.frustumCulled=!1,t.renderOrder=1,t}function Qf(s){let e=s.V,t=new pt,n=[],i=[],r=7,a=()=>(r=Math.sin(r*91.7+1.3)*4375.85,r-=Math.floor(r)),o=[.36,.245,.15],c=[.035,.025,.018],l=[.17,.105,.06],h=[.4,.19,.1],d=(R,k,U,B,L,V=0,j=1)=>{R.rotateY(V),R.translate(U,B,L),n.push([R.index?R.toNonIndexed():R,k.map(q=>q*j)])},f=(R,k,U,B=0)=>{let L=new qt(R,k,U,B?6:1,B?4:1,B?6:1),V=L.attributes.position;if(B)for(let j=0;j<V.count;j++){let q=V.getX(j),se=V.getY(j),X=V.getZ(j),$=se/k+.5,te=1-.045*$;V.setXYZ(j,q*te+Math.sin(se*2.1+X*1.7)*B,se+($>.9?Math.sin(q*1.3+X*2.2)*B*1.3:0),X*te+Math.sin(se*1.9+q*1.4)*B)}return L.computeVertexNormals(),L},u=[[-8.6,13.5,6.4,3.1,5,.18],[-1.2,11.2,5.6,2.8,4.6,-.06],[7.4,13.2,6.8,3.3,5.2,-.22],[-16,7,7.2,3.4,5.6,.3],[15.5,7.5,6.2,2.9,5.2,-.35],[3.2,2.6,7.6,4.6,5.4,.1],[-7.2,3.2,6,3,5,-.1]];for(let[R,k,U,B,L,V]of u){let j=Math.cos(V),q=Math.sin(V),se=(Ae,K)=>[R+Ae*j+K*q,k-Ae*q+K*j],X=.88+a()*.3;d(f(U,B,L,.05),o,R,Hn+B/2,k,V,X);for(let[Ae,K,ge,we]of[[0,L/2-.16,U-.1,.3],[0,-L/2+.16,U-.1,.3],[U/2-.18,0,.3,L-.2],[-U/2+.18,0,.3,L-.2]]){let[De,Me]=se(Ae*.955,K*.955);d(f(ge*.955,.36,we),o,De,Hn+B+.14,Me,V,X*1.05)}let $=(a()-.5)*U*.4,te=(Ae,K,ge,we,De,Me,Oe=.1)=>{let[ht,Ge]=se(Ae,K);d(f(ge,we,Oe),Me,ht,De,Ge,V)};te($,L/2+0,.98,1.85,Hn+.92,c,.14),te($,L/2+.05,1.3,.16,Hn+1.92,l,.18),te($+($>0?-1.9:1.9),L/2-.02,.55,.5,Hn+B*.62,c,.12);for(let Ae=0;Ae<7;Ae++){let[K,ge]=se((Ae/6-.5)*U*.82,L/2+.08),we=new On(.075,.085,.62,7);we.rotateX(Math.PI/2),d(we,l,K,Hn+B-.32,ge,V)}let Re=[];for(let[Ae,K]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[ge,we]=se(Ae*U/2,K*L/2);Re.push([ge,we],[ge-_r[0]/_r[1]*B,we-_r[2]/_r[1]*B])}i.push(Yv(Re))}let g=(R,k,U,B)=>{let L=new ds([[0,0],[.15,.01],[.25,.16],[.29,.34],[.23,.52],[.12,.62],[.11,.7],[.15,.74],[.1,.74]].map(V=>new oe(V[0]*U,V[1]*U)),14);B&&(L.rotateZ(1.5),L.translate(.3*U,.24*U,0)),d(L,h,R,Hn,k,B||0,.8+a()*.5)};for(let R of[[-5.1,16.6,1],[-5.7,16.9,1.2],[1.9,14.3,1.1],[2.5,14,.9],[4.6,23.2,1,2.4],[-.6,22.7,.9,.7],[-7.4,22.6,1.1,4],[10.4,16.6,1.2]])g(...R);for(let R=0;R<26;R++){let k=-11.5+a()*23,U=15.8+a()*11,B=.12+a()*.3;(a()>.55||Math.abs(k)>7)&&d(f(B*1.5,B,B),[.22,.185,.145],k,Hn+B*.3,U,a()*6)}let x=0;for(let[R]of n)x+=R.attributes.position.count;let m=new Float32Array(x*3),p=new Float32Array(x*3),b=new Float32Array(x*3),M=0;for(let[R,k]of n){let U=R.attributes.position.count;m.set(R.attributes.position.array,M*3),p.set(R.attributes.normal.array,M*3);for(let B=M;B<M+U;B++)b.set(k,B*3);M+=U}let v=new ct;v.setAttribute("position",new lt(m,3)),v.setAttribute("normal",new lt(p,3)),v.setAttribute("c",new lt(b,3)),v.computeBoundingSphere();let S=new Ze(v,new xt({uniforms:e.u,vertexShader:"attribute vec3 c;varying vec3 vP,vN,vC;void main(){vC=c;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 L,amb,fogC;uniform float fogD;varying vec3 vP,vN,vC;float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 n=normalize(vN);float ds=length(cameraPosition-vP);vec2 q=abs(n.y)>.6?vP.xz:vec2(vP.x+vP.z*.7,vP.y);float t=vn(q*vec2(1.3,1.7))*.5+vn(q*vec2(6.,9.))*.3+vn(q*vec2(26.,34.))*.2;float br=smoothstep(.0,.10,fract(vP.y*4.2+vn(q*2.)*.35))*.10;vec3 a=vC*(.62+.72*t+br);a*=mix(.62,1.,smoothstep(-.9,.1,vP.y));vec3 c=a*(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.75+mix(vec3(.25,.21,.17),vec3(.42,.52,.66),n.y*.5+.5)*.85)*amb;c=mix(c,fogC,1.-exp(-pow(ds*fogD*1.2,1.6)));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));S.userData={part:"a:town"},t.add(S);let T=i.flat(),y=new ct;y.setAttribute("position",new je(T,3));let w=new Ze(y,new sn({color:854278,transparent:!0,opacity:.5,depthWrite:!1,side:Tt,toneMapped:!1,stencilWrite:!1}));w.renderOrder=1,t.add(w);let P=new pt;for(let[R,k,U,B]of[[7,.3,13.6,1.8],[5.4,.8,14,1.25],[8.9,.5,13,1.5]]){let L=new pt,V=s.fire(L,1);B<1.8?V.visible=!1:V.scale.set(1.5,.8,1),L.position.set(R,k,U),L.scale.set(B,B*1.1,B),P.add(L)}return t.add(P),{G:t,fire:P,tap:[S]}}function Yv(s){s=s.slice().sort((r,a)=>r[0]-a[0]||r[1]-a[1]);let e=(r,a,o)=>(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]),t=r=>{let a=[];for(let o of r){for(;a.length>1&&e(a[a.length-2],a[a.length-1],o)<=0;)a.pop();a.push(o)}return a.pop(),a},n=t(s).concat(t(s.slice().reverse())),i=[];for(let r=1;r<n.length-1;r++)for(let a of[n[0],n[r],n[r+1]])i.push(a[0],Hn+.012,a[1]);return i}var Jv=`vec3 wv(vec2 p,float t,float a){ float h=0.,x=0.,z=0.; vec2 d; float f,q,s;
  #define W(D,F,A,S) d=normalize(D);f=F;q=A*a;s=dot(d,p)*f+t*S;h+=q*sin(s);x+=q*f*d.x*cos(s);z+=q*f*d.y*cos(s);
  W(vec2(1.,.25),.055,.85,.62) W(vec2(.7,-.6),.10,.42,.9) W(vec2(-.35,1.),.21,.20,1.3) W(vec2(.9,.8),.42,.09,1.9) return vec3(h,x,z); }`,jc="float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}",gd=[.5,.62,.76],La=-.88,$v={why:{none:1,land:0,water:-9,storm:.3,sun:[.98,.92,.86],cam:[.34,1.38,22,0,-.1,22],tall:[.26,1.31,18.5,.3,-.5,22],door:0,town:1},noah:{none:1,land:0,water:-9,storm:.1,sun:[1,.97,.92],cam:[.1,1.5,14,.2,1.2,24],tall:[.08,1.47,14.5,.25,.4,24],door:0,fam:"all"},viol:{none:1,land:0,water:-9,storm:.62,sun:[.92,.82,.74],cam:[-.2,1.4,23,.4,.2,21],tall:[-.06,1.35,23,1.9,1.3,21],door:0,town:2},build:{land:0,water:-9,storm:0,sun:[1,1,1],cam:[.62,1.44,104,0,7,0],tall:[1.12,1.38,158,2,-4,0],door:0,people:1},food:{land:0,water:-9,storm:.05,sun:[1,.98,.94],cam:[-.3,1.46,26,-6,2,32],tall:[-.42,1.44,26,-6,2.6,33],door:0,fam:"food"},seven:{land:0,water:-9,storm:.1,sun:[1,.98,.95],cam:[.42,1.3,40,2,1,32],tall:[.5,1.18,34,5.4,-.4,33],door:0,herd:1,fam:"seven"},come:{land:0,water:-9,storm:.12,sun:[1,.98,.95],cam:[.5,1.44,48,0,4,22],tall:[.36,1.36,47,-2.5,1.5,21],door:0,walk:1},rain:{land:0,water:-9,storm:1,sun:[.62,.7,.8],cam:[.62,1.45,96,0,7,0],tall:[1.05,1.36,150,4,-4,0],door:0,rain:1},day:{land:0,water:-9,storm:.9,sun:[.7,.77,.86],cam:[.4,1.42,30,0,4,20],tall:[.34,1.36,32,-.6,2.2,20],door:0,rain:.8,fam:"ramp"},shut:{land:0,water:-.72,storm:.9,sun:[.72,.78,.86],cam:[.42,1.46,25,0,6,11],tall:[.3,1.45,27,0,4.6,11],door:1,rain:.8},lift:{land:14,water:6.2,storm:1,sun:[.6,.68,.79],cam:[.55,1.5,104,0,8,0],tall:[.98,1.42,150,4,-2,0],door:1,rain:1,sea:1},cover:{land:150,water:6.2,storm:.95,sun:[.6,.69,.8],cam:[.9,1.36,190,0,4,0],tall:[1.1,1.33,190,0,-6,0],door:1,rain:.55,sea:1.25},left:{land:150,water:6.2,storm:.72,sun:[.7,.76,.84],cam:[-1.1,1.22,300,0,0,0],tall:[-1.05,1.16,320,0,-20,0],door:1,sea:.9},wind:{land:150,water:6.2,storm:.18,sun:[.98,.98,1],cam:[-.5,1.46,120,0,7,0],tall:[1.14,1.41,156,3,-2,0],door:1,sea:.8},rest:{mount:1,pk:0,water:-.35,storm:.15,sun:[1,.98,.95],cam:[.75,1.4,130,0,4,0],tall:[1,1.36,165,0,-6,0],door:1,sea:.42},tops:{mount:1,water:-4,storm:.1,sun:[1,.97,.93],cam:[.4,1.44,210,0,18,0],tall:[.42,1.45,215,0,14,0],door:1,sea:.3},raven:{mount:1,water:-11,storm:.1,sun:[1,.98,.95],cam:[.4,1.56,15,28.6,11.6,12],tall:[.3,1.56,15,29.6,11.7,12],door:1,sea:.3,win:1,bird:"raven"},dove1:{mount:1,water:-13,storm:.1,sun:[1,.97,.93],cam:[.18,1.52,10,30,10.4,12],tall:[.16,1.52,11,29.9,9.9,12],door:1,sea:.3,win:1,bird:"dove1"},dove:{mount:1,water:-34,storm:.05,sun:[1.12,.84,.62],fog:[.74,.56,.42],cam:[.3,1.5,14,28,10.4,12],tall:[.22,1.52,13.5,29,9.9,12],door:1,sea:.2,win:1,bird:"dove",gn:.55},dove3:{mount:1,water:-60,storm:0,sun:[1.02,1,.97],cam:[.8,1.42,40,26,8,12],tall:[.98,1.42,38,27,6,12],door:1,win:1,gn:.8},dry:{mount:1,water:-80,storm:0,sun:[1.03,1,.96],cam:[.34,.9,52,16,7,0],tall:[.62,.8,50,16,4,0],door:1,gn:.85,open:1,fam:"deck"},call:{mount:1,water:-80,storm:0,sun:[1,1,.98],cam:[.62,1.42,84,0,5,4],tall:[.95,1.36,118,2,-4,4],door:1,gn:1,ramp:1},out:{mount:1,water:-80,storm:0,sun:[1,1,1],cam:[.5,1.4,58,0,3,18],tall:[.42,1.36,57,1.6,4,18],door:0,walk:-1,gn:1,fam:"off"},altar:{mount:1,water:-80,storm:.06,sun:[1.02,.98,.92],cam:[.34,1.42,24,10,2.4,28],tall:[.3,1.38,25,10,1.4,28],door:0,gn:1,ramp:1,fam:"altar",altar:1},bless:{mount:1,water:-80,storm:0,sun:[1.03,1,.95],cam:[.72,1.44,26,12,2,27],tall:[.8,1.4,27,12,.8,27],door:0,gn:1,ramp:1,fam:"group"},bow:{mount:1,water:-80,storm:.42,sun:[1,.98,.94],cam:[.42,1.49,42,17,9,24],tall:[.4,1.5,43,18.5,7.4,24],door:0,gn:1,ramp:1,fam:"bow",bow:1}},Zv={all:{wife2:[[-3.25,-23,-1.15],[3.7,-22.9,-2.05]],son:[[-2.35,-23.4,-1.25],[.95,-24,-1.72],[2.8,-23.3,-1.95]],noah:[[-1,-24.3,-1.45]],wife:[[-.05,-24.2,-1.55],[1.85,-23.7,-1.85]]},food:{noah:[[-6.6,-34.7,-2.24]],wife:[[-7.5,-33.4,-1.74],[-4,-35.7,-2.24]],son:[[-9.1,-33.5,-1.74],[-4.9,-34.5,-2.24],[-2.5,-35.4,-2.24]],wife2:[[-9.8,-32,-1.74],[-1.7,-36.7,-2.24]]},seven:{noah:[[3.9,-29.4,-1.3]],wife:[[4.9,-28.8,-1.4],[10.4,-28.7,-1.7]],son:[[6.6,-29.2,-1.5],[9.4,-29.1,-1.5],[12.4,-29.3,-1.8]],wife2:[[7.5,-28.5,-1.6],[13.4,-28.8,-1.9]]},deck:{noah:[[21.6,-.9,-1.4]],wife:[[20.6,-.4,-1.2],[15.2,-.2,-1.9]],son:[[18.3,-.9,-1.5],[14.3,-.8,-1.4],[10.6,-.7,-1.1]],wife2:[[17.4,-.2,-1.2],[11.6,-.1,-1.8]]},ramp:{noah:[[-.7,-14.4,1.57]],wife:[[.7,-15.2,1.57],[.75,-24.6,1.57]],son:[[-.7,-18.4,1.5],[-.75,-21.6,1.6],[-.7,-24.9,1.55]],wife2:[[.7,-18.7,1.6],[.7,-21.9,1.5]]},off:{noah:[[9.5,-29.1,-1.4]],wife:[[10.8,-28.1,-1.4],[15.9,-25.6,-1.4]],son:[[12.4,-28,-1.4],[14.8,-26.7,-1.4],[17.4,-25.7,-1.4]],wife2:[[13.4,-26.8,-1.4],[18.4,-24.7,-1.4]]},altar:{noah:[[10.7,-30.8,1.87]],wife:[[7.7,-30.3,.62],[13.7,-27.4,-2.84]],wife2:[[6.2,-29.9,.32],[15.2,-27.9,-3.01]],son:[[5.2,-31.1,.49],[12.7,-28.5,-3.1],[16.1,-26.8,-2.86]]},bow:{noah:[[23.6,-38.2,1.9]],wife:[[25,-37.9,2],[28.3,-36.6,2.2]],son:[[21.6,-37.6,1.7],[26.8,-37.6,2.1],[19.8,-36.4,1.6]],wife2:[[18,-35.4,1.5],[30.4,-36,2.2]]},group:{noah:[[12.4,-27.4,-1.02]],wife:[[13,-26,-1.02],[14.9,-23.8,-1.02]],son:[[11,-28.1,-.52],[14.4,-25.3,-1.02],[10.3,-29.5,-.52]],wife2:[[8.9,-30.1,-.52],[16.3,-23.2,-1.02]]}},Qv=[["sheep",0],["sheep",3.2],["camel",7.5],["goat",11.6],["ox",15],["ox",19],["elephant",25],["donkey",31],["lion",35],["stag",39],["goat",42.4]],Kc=class{constructor(e,t){this.V=e,this.L=t,this.t=0,this.v={land:0,water:-9,storm:0,sun:[1,1,1],door:0,rain:0,sea:0,pk:1,fog:[...gd]},e.x.push(this)}on(e,t){let n=this.V,i=$v[e];if(!i)return;this.sea||this.make(),n.mode!=="story"&&(n.setMode("story"),t=1,this.fresh=1),this.k=e,this.s=i,n.far=420,this.low=void 0,this.split();let r=!!i.mount;(r!==!!this.mt||t)&&(this.mt=r,t=1);let a=n.asp<.8?i.tall:i.cam;if(Object.assign(n.orbT,{th:a[0],ph:a[1],r:a[2]}),n.orbT.t.set(a[3],a[4],a[5]),(this.fresh||r&&t)&&(Object.assign(n.orb,{th:a[0]+.18,ph:a[1],r:a[2]*1.12}),n.orb.t.copy(n.orbT.t)),this.fresh=0,t){let o=this.v;o.land=i.land||0,o.water=i.water,o.storm=i.storm,o.sun=[...i.sun],o.door=i.door,o.rain=i.rain||0,o.sea=i.sea||0,o.pk=i.pk??1,o.fog=[...i.fog||gd]}this.groups(),n.vis(),this.apply(),n.dirty=1}off(){let e=this.V;if(!this.s)return;this.s=null,e.eo=e.ei=e.fog=e.far=e.low=void 0,e.u.flat_.value=0,e.u.storm.value=0,e.u.amb.value.setRGB(1,1,1),e.u.fogC.value.setRGB(.5,.62,.76);for(let n of[this.sea,this.rainM,this.mtn,this.dove,this.raven,this.altar,this.bow,...this.par||[],...this.herd||[],...this.fams||[],...this.set_||[]])n&&(n.visible=!1);e.hills.forEach(n=>{n.visible=!0,n.position.y=0,n.updateMatrix()});let t=e.m;for(let n of Object.values(e.models))n.root.position.set(0,0,0),n.root.rotation.set(0,0,0),n.root.updateMatrixWorld(!0),n.ground.position.set(0,-.9,0),n.ground.quaternion.identity(),n.ground.updateMatrixWorld(!0),n.leaf?.forEach(i=>{i.p.rotation.y=0,i.p.updateMatrixWorld(!0)});e.vis(),e.dirty=1}split(){let e=this.V.m;if(!e.leaf){e.leaf=[-1,1].map(t=>{let n=new pt;return n.position.set(t*2.41,0,11.6),e.root.add(n),{p:n,s:t}});for(let t of e.list)if(t.userData.part==="hull"&&Math.abs(t.userData.zone)<1){let n=t.geometry.attributes.position,i=t.geometry.attributes.color,r=new F,a=[],o=[];for(let l=0;l<n.count;l++){r.fromBufferAttribute(n,l).applyMatrix4(t.matrix);let h=Math.abs(r.x);r.z<10.9||r.y<3.9||r.y>8.9||(h>2.3&&h<5.4?a.push(l):h>=5.6&&h<9&&o.push(i.getX(l)))}if(!o.length)continue;o.sort((l,h)=>l-h);let c=o[o.length>>1];for(let l of a)c/Math.max(i.getX(l),.02)>1&&i.setXYZ(l,c,c*.97,c*.94);i.needsUpdate=!0}for(let t of[...e.list]){if(t.userData.part!=="door"||t.userData.grp!=="ext")continue;let n=t.geometry,i=n.index.array,r=n.attributes.position,a=new F,o=new Float32Array(r.count),c=new Float32Array(r.count);for(let h=0;h<r.count;h++)a.fromBufferAttribute(r,h).applyMatrix4(t.matrix),o[h]=a.x,c[h]=a.z;let l=[[],[],[]];for(let h=0;h<i.length;h+=3){let d=(o[i[h]]+o[i[h+1]]+o[i[h+2]])/3,f=(c[i[h]]+c[i[h+1]]+c[i[h+2]])/3,u=Math.abs(d)>2.55&&f>11.5?d<0?0:1:2;l[u].push(i[h],i[h+1],i[h+2])}n.setIndex(l[2]),[0,1].forEach(h=>{if(!l[h].length)return;let d=new ct;for(let x in n.attributes)d.setAttribute(x,n.attributes[x]);let f=new Float32Array(r.count*4).fill(this.lit||=.66);d.setAttribute("color",new lt(f,4)),d.setIndex(l[h]);let u=new Ze(d,t.material.clone());u.material.uniforms=t.material.uniforms,u.material.side=Tt,d.computeBoundingSphere(),u.userData={...t.userData,part:"door"};let g=e.leaf[h].p;u.applyMatrix4(new Ke().makeTranslation(-g.position.x,0,-g.position.z).multiply(t.matrix)),g.add(u),e.list.push(u)})}e.root.updateMatrixWorld(!0)}}make(){let e=this.V,t=e.u,n=this.T={t:{value:0},sea:{value:0},rain:{value:0},hull:{value:new oe(69,11.6)},near:{value:1}},i=this.disc(96,90,890);this.sea=new Ze(i,new xt({transparent:!0,uniforms:{...t,...n,nmap:{value:e.t("ground_n")}},vertexShader:`uniform float t,sea; varying vec3 vP; varying vec2 vS; ${Jv} void main(){ vec4 w=modelMatrix*vec4(position,1.); float f=smoothstep(330.,50.,length(w.xz)); vec3 q=wv(w.xz,t,sea*f); w.y+=q.x; vP=w.xyz; vS=q.yz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform vec3 L,fogC,amb; uniform vec2 hull; uniform float t,sea,storm,fogD,rain,near; uniform sampler2D nmap; varying vec3 vP; varying vec2 vS; ${jc}
      void main(){ vec3 V=cameraPosition-vP; float ds=length(V); V/=ds; vec2 p=vP.xz; vec2 n1=texture2D(nmap,p*.031+vec2(t*.012,t*.007)).xy-.5, n2=texture2D(nmap,p*.0113+vec2(-t*.004,t*.009)).xy-.5, n3=texture2D(nmap,p*.11+vec2(t*.03,-t*.02)).xy-.5;
        vec2 s=vS*1.0+(n1*.55+n2*.8+n3*.35*smoothstep(90.,10.,ds))*(.35+.65*sea)*smoothstep(1100.,120.,ds); vec3 n=normalize(vec3(-s.x,1.,-s.y)); vec3 R=reflect(-V,n); R.y=abs(R.y);
        vec3 sky=mix(vec3(.36,.56,.80),vec3(.08,.20,.46),pow(clamp(R.y*1.3,0.,1.),.6))*amb; sky=mix(sky,mix(fogC,vec3(.17,.20,.235),smoothstep(.0,.35,R.y)),storm); sky=mix(fogC,sky,smoothstep(0.,.14,R.y));
        float f=.03+.97*pow(1.-max(dot(n,V),0.),5.); vec3 deep=mix(vec3(.035,.115,.14),vec3(.062,.083,.083),storm)*amb*1.5; deep+=vec3(.05,.10,.09)*max(-vS.x*.8+.25,0.)*(1.-storm*.5)*amb; vec3 c=mix(deep,sky,clamp(f,0.,.85));
        c+=vec3(1.,.86,.66)*amb*pow(max(dot(R,L),0.),160.)*2.2*(1.-storm);
        vec2 e=abs(p)-hull; float dh=length(max(e,0.))+min(max(e.x,e.y),0.); float fn=vn(p*.9+t*.25)*.6+vn(p*2.7-t*.4)*.4; float fo=smoothstep(5.5,.2,dh)*smoothstep(.36,.75,fn+.22*smoothstep(3.,0.,dh))*near; fo+=smoothstep(.62,.9,fn)*smoothstep(.02,.10,length(vS))*.35*sea*smoothstep(260.,20.,ds); c=mix(c,vec3(.72,.77,.79)*mix(amb,vec3(.62,.68,.74),storm*.4),clamp(fo,0.,1.)*.72);
        c+=vec3(.5,.55,.6)*.10*rain*step(.965,vn(p*7.+floor(t*9.)*3.7))*smoothstep(60.,8.,ds);
        c=mix(c,fogC,1.-exp(-pow(ds*fogD*1.25,1.7))); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.sea.frustumCulled=!1;let r=5200,a=new Float32Array(r*6),o=new Float32Array(r*2);for(let l=0;l<r;l++){let h=Math.random(),d=Math.random(),f=Math.random();a.set([h,d,f,h,d,f],l*6),o[l*2+1]=1}let c=new ct;c.setAttribute("position",new lt(a,3)),c.setAttribute("e",new lt(o,1)),this.rainM=new os(c,new xt({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:"attribute float e; uniform float t; varying float a; void main(){ float k=position.x>.55?1.:3.4; vec3 B=vec3(34.,26.,34.)*k; vec3 p=position*B; p.y-=t*(24.+8.*position.z); p.x+=t*3.2; vec3 c=cameraPosition; p=mod(p-c+B*.5,B)-B*.5+c; p+=e*vec3(-.13,1.,0.)*.95*k*.8; vec4 v=viewMatrix*vec4(p,1.); a=(.30-.18*e)*smoothstep(1.2,5.,-v.z)*(k>2.?.95:1.); gl_Position=projectionMatrix*v; }",fragmentShader:"uniform float rain; varying float a; void main(){ gl_FragColor=vec4(.80,.86,.92,a*rain); }"})),this.rainM.frustumCulled=!1,this.rainM.renderOrder=5,e.scene.add(this.sea,this.rainM)}disc(e,t,n){let i=[],r=[];for(let o=0;o<=t;o++){let c=n*Math.pow(o/t,2.1);for(let l=0;l<=e;l++){let h=l/e*Math.PI*2;i.push(Math.cos(h)*c,0,Math.sin(h)*c)}}for(let o=0;o<t;o++)for(let c=0;c<e;c++){let l=o*(e+1)+c;r.push(l,l+1,l+e+1,l+1,l+e+2,l+e+1)}let a=new ct;return a.setAttribute("position",new je(i,3)),a.setIndex(r),a}mountain(){if(this.mtn)return;let e=this.V,t=(h,d)=>{let f=Math.sin(h*127.1+d*311.7)*43758.5453;return f-Math.floor(f)},n=(h,d)=>{let f=Math.floor(h),u=Math.floor(d),g=h-f,x=d-u,m=g*g*(3-2*g),p=x*x*(3-2*x);return(t(f,u)*(1-m)+t(f+1,u)*m)*(1-p)+(t(f,u+1)*(1-m)+t(f+1,u+1)*m)*p},i=(h,d)=>{let f=0,u=.5,g=1,x=1;for(let m=0;m<6;m++){let p=1-Math.abs(n(h*g+7.3*m,d*g+3.1*m)*2-1);p*=p*x,x=Math.min(1,p*1.8),f+=p*u,u*=.5,g*=2.07}return f},r=(h,d)=>{let f=Math.max(Math.abs(h)/82,Math.abs(d-6)/38),u=Math.min(1,Math.max(0,(f-.92)/1.5)),g=u*u*(3-2*u),x=Math.hypot(h,d),m=-Math.max(0,x-70)*.3+(i(h/170+3.1,d/170+8.4)-.5)*(44+x*.1),p=(b,M,v,S)=>S*Math.exp(-((h-b)**2+(d-M)**2)/(v*v));return m+=p(-150,-330,190,175)+p(270,-420,170,150)+p(420,80,150,80)+p(-430,60,170,95),(-.95+(n(h/6,d/6)-.5)*.35*Math.min(1,Math.max(0,(Math.abs(d)-13)/6+(Math.abs(h)>72?1:0))))*(1-g)+m*g},a=190,o=620,c=new En(2,2,a,a);c.rotateX(-Math.PI/2);let l=c.attributes.position;for(let h=0;h<l.count;h++){let d=g=>Math.sign(g)*(Math.abs(g)*.22+Math.abs(g)**2.2*.78)*o,f=d(l.getX(h)),u=d(l.getZ(h));l.setXYZ(h,f,r(f,u),u)}c.computeVertexNormals(),this.H=r,this.mtn=new Ze(c,new xt({uniforms:{...e.u,map:{value:e.t("ground",!0)},nmap:{value:e.t("ground_n")},wet:this.T.wet={value:-99},gn:this.T.gn={value:0},pk:this.T.pk={value:1}},vertexShader:"uniform float pk;varying vec3 vP,vN;void main(){vP=position;vP.y=mix(min(vP.y,-1.),vP.y,pk);vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`uniform sampler2D map,nmap; uniform vec3 L,fogC,amb; uniform float fogD,wet,gn; varying vec3 vP,vN; ${jc} void main(){ vec3 g=normalize(vN),V=cameraPosition-vP; float ds=length(V); vec3 w=pow(abs(g),vec3(4.)); w/=w.x+w.y+w.z; vec3 q=vP/11.; vec3 a=texture2D(map,q.xz).rgb*w.y+texture2D(map,q.zy).rgb*w.x+texture2D(map,q.xy).rgb*w.z; q=vP/71.; vec3 b=texture2D(map,q.xz).rgb*w.y+texture2D(map,q.zy).rgb*w.x+texture2D(map,q.xy).rgb*w.z; vec3 r=(texture2D(nmap,vP.xz/11.).xyz*w.y+texture2D(nmap,vP.zy/11.).xyz*w.x+texture2D(nmap,vP.xy/11.).xyz*w.z)*2.-1.; vec3 n=normalize(g+vec3(r.x,0.,-r.y)*.9*smoothstep(400.,10.,ds));
        float s=smoothstep(.62,.88,g.y); float lum=dot(a,vec3(.33))*(.80+.85*dot(b,vec3(.33))); vec3 c=mix(vec3(.62,.56,.50),vec3(.70,.60,.44),s)*lum*1.35; float gr=smoothstep(.70,.92,g.y)*smoothstep(.42,.62,vn(vP.xz*.05)+.25*vn(vP.xz*.4)); c=mix(c,vec3(.27,.31,.15)*lum*2.1,gr*.6*gn*smoothstep(-30.,-5.,vP.y)); float band=.5+.5*sin(vP.y*.55+vn(vP.xz*.03)*6.); c*=mix(1.,.82+.3*band,1.-s); c=mix(c,c*vec3(.50,.47,.45),smoothstep(wet+3.5,wet,vP.y)); c=mix(c,vec3(.86,.89,.93),smoothstep(88.,112.,vP.y+26.*vn(vP.xz*.045))*smoothstep(.45,.75,g.y));
        vec2 e=abs(vP.xz)-vec2(66.,9.5); float dh=length(max(e,0.))+min(max(e.x,e.y),0.); float ao=mix(.28,1.,smoothstep(-1.,7.,dh)); vec2 sh=vP.xz+L.xz/L.y*7.; e=abs(sh)-vec2(66.,10.); float d2=length(max(e,0.))+min(max(e.x,e.y),0.); float sd=smoothstep(-2.,3.5,d2); if(vP.y<-6.) sd=1.;
        c*=(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.9*sd+mix(vec3(.25,.21,.17),vec3(.42,.52,.66),n.y*.5+.5)*.8*ao)*amb; c=mix(c,fogC,1.-exp(-pow(ds*fogD*.95,1.7))); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.mtn.frustumCulled=!1,e.scene.add(this.mtn)}taps(){return this.s?[...this.fams||[],...this.folk||[],...this.s.town&&this.town||[]]:[]}groups(){let e=this.s,t=this.L,n=this.V;if(e.mount&&this.mountain(),!!t?.G){if((e.walk||e.bird)&&!this.par){this.par=[];let i={};Qv.forEach(([o,c])=>{for(let l of[-1,1]){let h=l>0&&o==="lion"?"lioness":l>0&&o==="stag"?"doe":o;(i[h]||=[]).push([c,l])}});for(let o in i){let c=t.inst(o,i[o].map(()=>[0,0,-50,0,1,1]),1,{elephant:3,camel:3.8,ox:4.4}[o]||6.2);c.userData={rows:i[o],n:o},this.par.push(c),this.V.scene.add(c)}let r=this.dove=t.inst("dovefly",[[0,0,0,0,1,1]],1,11);r.geometry.attributes.iD.array[2]=-1,r.visible=!1,this.V.scene.add(r);let a=this.fly=t.inst("dovefly",Array.from({length:6},()=>[0,0,0,0,1,1]),1,13);for(let o=0;o<6;o++)a.geometry.attributes.iD.array[o*4+2]=-1;this.V.scene.add(a)}if(this.par?.forEach(i=>i.visible=!!e.walk),this.fly&&(this.fly.visible=!1),this.dove&&(this.dove.visible=e.bird==="dove"||e.bird==="dove1"),e.bird==="raven"&&!this.raven){let i=this.raven=t.inst("dovefly",[[0,0,-50,0,1.35,1]],1,9),r=i.geometry;r.attributes.iD.array[2]=-1;let a=r.attributes.position.count,o=new Float32Array(a*4).fill(.17);for(let c=3;c<o.length;c+=4)o[c]=1;r.setAttribute("color",new lt(o,4)),n.scene.add(i)}if(this.raven&&(this.raven.visible=e.bird==="raven"),e.herd&&!this.herd){let i=Array.from({length:7},(r,a)=>[[-1.6+a*2.5,-31.2,La,.1+.06*(a%3),1,1],[-1.4+a*2.5,-32.7,La,.05-.05*(a%2),.94,1]]).flat();this.herd=[t.inst("sheep",i,1),t.inst("camel",[[3,-38,La,.06,1,1],[7.4,-38.4,La,.02,.95,1]],1)],n.scene.add(...this.herd)}if(this.herd?.forEach(i=>i.visible=!!e.herd),e.fam){this.fams||(this.fams=[["noah",1],["wife",2],["son",3],["wife2",2]].map(([a,o])=>{let c=t.inst(a,t.fam(a,Array.from({length:o},()=>[0,0,-50,0,1,1])),1);return c.userData={n:a,who:ii[a]},n.scene.add(c),c}));let i=n.m.nav.out,r=(a,o)=>e.fam==="deck"?n.m.nav.F[2]:e.fam==="ramp"?i.z0+Math.max(0,o-i.y0)/(i.y1-i.y0)*(i.z1-i.z0):e.mount?this.H(a,-o):La;for(let a of this.fams){let o=Zv[e.fam][a.userData.n]||[],c=Array.from({length:a.count},(l,h)=>o[h]?[o[h][0],o[h][1],r(o[h][0],o[h][1]),o[h][2],1,1]:[0,0,-60,0,.001,1]);t.set(a,a.userData.n,c)}}if(this.fams?.forEach(i=>i.visible=!!e.fam),e.town)this.people(e.town);else for(let i of this.set_||[])i.visible=!1;e.altar&&!this.altar&&this.mkAltar(),this.altar&&(this.altar.visible=!!e.altar),e.bow&&!this.bow&&this.mkBow(),this.bow&&(this.bow.visible=!!e.bow)}}async people(e){let t=this.V,n=this.L;if(!this.set_){this.set_=[];let r=Qf(this);this.town=r.tap,this.set_.push(r.G),this.fireG=r.fire,t.scene.add(r.G),r.G.visible=!1}this.set_[0].visible=!0,this.fireG.visible=e===2,this.set_.forEach(r=>{r.userData.k&&(r.visible=r.userData.k===e)}),this.fk||(this.fk=n.more(t.o.folk).then(()=>{if(!t.dead){this.folk=[];for(let r of[1,2]){let a=Zf(n,r);this.folk.push(...a.I);for(let o of[...a.I,a.sh])o.userData.k=r,o.visible=!1,this.set_.push(o),t.scene.add(o)}}}).catch(r=>{console.error(r),this.fk=0})),await this.fk;let i=this.s?.town;for(let r of this.set_)r.userData.k&&(r.visible=r.userData.k===i);t.dirty=1}mkAltar(){let e=this.V,t=this.altar=new pt,n=(a=>()=>(a=Math.sin(a*91.7+1.3)*4375.85,a-=Math.floor(a)))(3),i=[],r=new xt({uniforms:e.u,vertexShader:"attribute float k;varying vec3 vP,vN;varying float vk;void main(){vk=k;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 L,amb;varying vec3 vP,vN;varying float vk;${jc}void main(){vec3 n=normalize(vN);vec3 a=vec3(.33,.29,.24)*vk*(.78+.4*vn(vP.xz*9.+vP.y*7.));vec3 c=a*(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.4+mix(vec3(.25,.21,.17),vec3(.42,.52,.66),n.y*.5+.5)*.7)*amb;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});for(let a=0;a<3;a++)for(let o=0;o<4;o++)for(let c=0;c<3;c++){let l=.62+n()*.12,h=.4,d=.62+n()*.14,f=new qt(l,h,d,2,2,2),u=f.attributes.position,g=n()*9;for(let p=0;p<u.count;p++){let b=new F().fromBufferAttribute(u,p),M=1-.1*(Math.abs(b.x)/l*2+Math.abs(b.y)/h*2+Math.abs(b.z)/d*2-1);b.multiplyScalar(M),b.x+=Math.sin(b.y*9+g)*.02,u.setXYZ(p,b.x,b.y,b.z)}let x=f.toNonIndexed();x.rotateY((n()-.5)*.22),x.translate((o-1.5)*.64+(a&1?.08:-.05),.18+a*.37,(c-1)*.64),x.computeVertexNormals(),x.setAttribute("k",new lt(new Float32Array(x.attributes.position.count).fill(.78+n()*.4),1));let m=new Ze(x,r);i.push(m)}t.add(...i),this.smoke=this.fire(t),t.position.set(10,this.H(10,29)-.06,28.6),t.rotation.y=.1,e.scene.add(t)}fire(e,t=0){let n=this.V,i=this.T,r=(o,c,l,h)=>{let d=new Ze(new En(o,c).translate(0,c/2,0),new xt({transparent:!0,depthWrite:!1,side:Tt,uniforms:{t:i.t,amb:n.u.amb,dark:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,dark;uniform vec3 amb;varying vec2 u;${jc}${l}`,...h}));return e.add(d),d};for(let o of[0,1.05,2.1]){let c=r(1.7,1.7,"void main(){vec2 p=vec2(u.x*2.-1.,u.y);float n=vn(vec2(p.x*3.2,p.y*3.-t*2.6))*.6+vn(vec2(p.x*7.,p.y*6.-t*4.4))*.4;float a=smoothstep(.0,.35,1.-abs(p.x)*1.25-p.y*1.05+(n-.5)*.9);vec3 c=mix(vec3(1.,.28,.03),vec3(1.,.82,.38),a*(1.-p.y));gl_FragColor=vec4(c*1.25,a*.62*smoothstep(1.,.75,p.y));}",{blending:gs});c.position.y=1.05,c.rotation.y=o}let a=r(6,26,"void main(){float y=u.y,w=.13+.42*y,x=u.x*2.-1.+sin(y*5.-t*.35)*.10*y-y*.28;float n=vn(vec2(x*3.4,y*8.-t*.75))*.6+vn(vec2(x*8.,y*19.-t*1.3))*.4;float a=smoothstep(w,w*.15,abs(x))*smoothstep(.22,.78,n+.22)*smoothstep(0.,.05,y)*pow(1.-y,1.2)*mix(.85,1.,dark);gl_FragColor=vec4(mix(vec3(.74,.73,.72),vec3(.13,.115,.105),dark)*amb,a);}",{});return a.position.y=1.5,a.renderOrder=4,a}mkBow(){let e=this.V,t=this.bow=new Ze(new us(235,300,160,1,0,Math.PI),new xt({transparent:!0,depthWrite:!1,side:Tt,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){float r=(length(p)-246.)/30.;vec3 c=clamp(vec3(abs(r*4.2-3.6)<1.6?1.-abs(r*4.2-3.6)/1.6:0.,1.-abs(r*4.2-2.2)/1.35,1.-abs(r*4.2-.95)/1.25),0.,1.);c+=vec3(.55,.0,.65)*max(0.,1.-abs(r*4.2-.1)/.7);float a=smoothstep(0.,.16,r)*smoothstep(1.12,.86,r);float in_=smoothstep(-.25,.0,r)*step(r,.02)*.04;gl_FragColor=vec4(mix(vec3(dot(c,vec3(.33))),c,.72)*1.05+.06,a*.46*smoothstep(-5.,60.,p.y)+in_);}"}));t.frustumCulled=!1,t.renderOrder=3,t.scale.setScalar(.2),e.scene.add(t)}vis(){let e=this.V,t=e.m,n=this.s;if(!n||e.mode!=="story")return;let i=n.sea&&!n.mount||n.mount&&!n.walk&&!n.ramp;for(let r of t.list){let a=r.userData;a.part==="ramp"&&(r.visible=!i),a.part==="ground"&&a.grp==="ext"&&(r.visible=!n.mount&&!n.none&&(n.land||0)<100),a.part==="scale"&&(r.visible=!1),n.win&&a.grp==="d3"&&Math.abs(a.zone)<=2&&(r.visible=!0),n.open&&(a.grp==="d3"&&(r.visible=!0),(a.part==="roof"||a.part==="opening")&&(r.visible=!1)),n.none&&a.part!=="ground"&&(r.visible=!1)}for(let r of t.life||[]){let a=r.userData;r.visible=a.deck<0&&n.people&&!n.mount||!!n.win&&a.part==="a:noah"&&a.deck===2||!!n.open&&a.deck===2&&!a.who}}step(e){let t=this.s,n=this.V,i=this.v;if(!t||n.mode!=="story"){t&&n.mode!=="story"&&this.off();return}this.t+=e;let r=Math.min(1,e*1.5),a=(l,h,d=r)=>{i[l]+=(h-i[l])*d},o=Math.min(1,e*.9);a("land",t.land||0,t.land>100?e*.7:o),a("water",t.water,o),a("storm",t.storm),a("rain",t.rain||0),a("sea",t.sea||0,o),a("pk",t.pk??1,e*.55),i.door+=Math.sign(t.door-i.door)*Math.min(Math.abs(t.door-i.door),e*.42);let c=t.fog||gd;for(let l=0;l<3;l++)i.sun[l]+=(t.sun[l]-i.sun[l])*r,i.fog[l]+=(c[l]-i.fog[l])*r;(t.sea||t.rain||t.walk||t.bird||t.altar||t.town===2||Math.abs(i.pk-(t.pk??1))>.002||Math.abs(i.door-t.door)>.001||Math.abs(i.storm-t.storm)>.002||Math.abs(i.water-t.water)>.01)&&(n.dirty=1),this.apply()}apply(){let e=this.V,t=this.v,n=this.s,i=e.m,r=e.u,a=this.T,o=this.t;a.t.value=o,a.sea.value=t.sea,a.rain.value=t.rain,a.hull.value.set(i.nav.HL+.2,i.nav.HB+.3),a.near.value=n.mount||t.water<-.3?0:1,r.storm.value=t.storm,r.amb.value.setRGB(...t.sun);let c=[.215,.25,.285];r.fogC.value.setRGB(...t.fog.map((u,g)=>u+(c[g]-u)*t.storm)),e.eo=1,e.ei=n.open?3.4:void 0,r.flat_.value=n.none?1:0,e.fog=.0011+t.storm*.0012+(t.rain>.3?4e-4:0);let l=n.sea&&!n.mount?Math.min(1,Math.max(0,t.land/12)):0,h=i.root;h.position.y=l*(Math.sin(o*.62)*.55+Math.sin(o*.37)*.3)*t.sea,h.rotation.set(l*Math.sin(o*.47)*.018*t.sea,0,l*Math.sin(o*.39+1)*.01*t.sea),h.updateMatrixWorld(!0);let d=i.ground;d.visible=!n.mount&&t.land<60,d.matrixAutoUpdate=!0,d.position.set(0,-.9-t.land-h.position.y,0),d.rotation.set(-h.rotation.x,0,-h.rotation.z),d.updateMatrixWorld(!0);for(let u of e.hills)u.visible=!n.mount&&t.land<140,u.position.y=-t.land,u.updateMatrixWorld(!0);for(let u of i.list)u.userData.part==="ground"&&t.land>.05&&(u.visible=!1);this.sea.visible=t.water>-8.9&&t.water>-79,this.sea.position.y=t.water,this.sea.updateMatrixWorld(!0),this.rainM.visible=t.rain>.02,this.mtn&&(this.mtn.visible=!!n.mount,a.gn.value=n.gn||0,a.pk.value=t.pk,a.wet.value=Math.max(-34,t.water+1));let f=t.door*t.door*(3-2*t.door);if(i.leaf||this.split(),i.leaf.forEach(u=>{u.p.rotation.y=-u.s*f*Math.PI,u.p.updateMatrixWorld(!0)}),n.walk&&this.par){let u=i.nav.out,g=48,x=[0,0,-u.y0,0];this.L.t.value=o;for(let m of this.par){let p=m.userData.rows.map(([b,M])=>{let v=m.userData.n==="elephant",S=((n.walk>0?-b:b)+o*1.15*1)%g;S<0&&(S+=g);let T=n.walk>0?g-S:S,y=-i.nav.HB+1-T,w=y>u.y0,P=w?Math.min(u.z1,u.z0+(y-u.y0)/(u.y1-u.y0)*(u.z1-u.z0)):u.z0;return[M*(v?1.05:.8)+(w?0:Math.max(0,u.y0-y)*.32+0),y,P,(n.walk>0?1:-1)*Math.PI/2+(w?0:(n.walk>0,.3)),(m.userData.n==="elephant"&&M>0?.9:1)*(T<1.2?.001:1),1,0,w&&y>-i.nav.HB-0?0:w?n.walk>0?.208:-.208:0]});this.L.set(m,m.userData.n,p)}}if(n.bird){this.L.t.value=o;let u=i.nav.win,g=i.nav.HB,x=(u[1][0]+u[1][1])/2;if(n.bird==="dove"){let m=o*.16%1*2*Math.PI,p=29.7+Math.sin(m)*1.5,b=-g-5.2+Math.cos(m)*1.7,M=Math.atan2(-Math.sin(m)*1.7,Math.cos(m)*2.2);this.L.set(this.dove,"dovefly",[[p,b,x+.15+Math.sin(m*2)*.35,M,1.5,1]])}if(n.bird==="raven"){let m=v=>[(e.asp<.8?29.7:27)+Math.sin(v)*1.5,-g-5-Math.cos(v)*1.1,x+3.1+Math.sin(v*2)*.35],p=o*.62,b=m(p),M=m(p+.05);this.L.set(this.raven,"dovefly",[[...b,Math.atan2(M[1]-b[1],M[0]-b[0]),1.7,1]])}if(n.bird==="dove1"){let m=Math.min(1,o*.13%1.25),p=m*m*(3-2*m),b=27.9,M=-g-8.4,v=30.9,S=-g-.75;this.L.set(this.dove,"dovefly",[[b+(v-b)*p,M+(S-M)*p,x-1.6*(1-p)+.1,Math.atan2(S-M,v-b),1.4,1]])}}if(n.bow&&this.bow){let u=e.orb.th,g=e.asp<.8?9:0;this.bow.position.set(-Math.sin(u)*150-Math.cos(u)*g+e.orb.t.x,e.asp<.8?-19:-29,-Math.cos(u)*150+Math.sin(u)*g+e.orb.t.z),this.bow.rotation.set(0,u,0)}n.altar&&this.smoke&&(this.smoke.rotation.y=e.orb.th-this.altar.rotation.y)}},Mr=["Before the flood","Into the ark","The flood","The waters go down","After the flood"],Pn=[{k:"why",p:0,t:"Why the flood came",a:"6:5",b:"6:8",q:"6:5",d:["The LORD regretted that He had made man, and He was grieved in His heart (6:6).","He said He would blot out man, beast, crawling creature and bird (6:7).","Noah found favor in the eyes of the LORD (6:8).","<b>New Testament:</b> Jesus said that people were eating and drinking, marrying and giving in marriage, up to the day Noah entered the ark (Matthew 24:38)."],n:"what each person did, what they looked like and where they lived. This place is made up"},{k:"noah",p:0,t:"Noah and his family",a:"6:9",b:"6:10",q:"6:9-6:10",i:1,d:["Noah was righteous and blameless in his generation, and he walked with God (6:9).","His three sons were Shem, Ham and Japheth (6:10). He became their father after he was 500 years old (5:32).","The family was eight people. Genesis brings in the four wives at 6:18 and counts them at 7:13. It doesn\u2019t give their names.","<b>New Testament:</b> Peter calls Noah a preacher of righteousness (2 Peter 2:5)."],n:"the names of the four wives, and what the eight looked like and wore"},{k:"viol",p:0,t:"The earth is full of violence",a:"6:11",b:"6:13",q:"6:11",d:["All living creatures on the earth had corrupted their ways (6:12).","God told Noah that the earth was full of violence because of them, and that He would destroy both them and the earth (6:13).","Genesis says it twice, in 6:11 and 6:13: full of violence."],n:"which acts of violence. Genesis doesn\u2019t list them"},{k:"build",p:0,t:"Build an ark",a:"6:14",b:"6:16",q:"6:14",d:["300 cubits long, 50 wide and 30 high (6:15). With an 18-inch cubit, that is about 137 by 23 by 14 meters.","A roof, walls finished a cubit from the top, a door in the side, and lower, middle and upper decks (6:16).","The word gopher is used only here in the Bible, and no one is sure which tree it was.","The Hebrew word for roof in 6:16 is hard to translate. Some Bibles read it as a window.","<b>New Testament:</b> By faith Noah built an ark to save his family (Hebrews 11:7)."],n:"where Noah built it and how long it took"},{k:"food",p:0,t:"A covenant, the animals and the food",a:"6:17",b:"6:22",q:"6:18",d:["This is the first time the Bible uses the word covenant.","Two of every living creature, male and female, to keep them alive (6:19). They would come to Noah (6:20).","Every kind of food, for the family and for the animals (6:21).","Noah did everything precisely as God had commanded him (6:22)."],n:"what food they took and how they stored it"},{k:"seven",p:1,t:"Seven days to go",a:"7:1",b:"7:5",q:"7:4",w:"7 days before the flood",d:["Seven pairs of every clean animal, and one pair of every unclean animal (7:2). You see seven pairs of sheep and one pair of camels.","Seven pairs of every kind of bird (7:3).","The Hebrew says \u201Cseven, seven\u201D. Most Bibles read it as seven pairs. The KJV has \u201Cby sevens\u201D, and the NET Bible reads it as seven animals.","God found Noah righteous in this generation (7:1), and Noah did all that the LORD commanded (7:5)."],n:"which animals were clean. This ark goes by Leviticus 11 and Deuteronomy 14"},{k:"come",p:1,t:"Two by two",a:"7:6",b:"7:10",q:"7:8-7:9",w:"Noah is 600 years old",d:["Noah entered with his wife, his sons and their wives, to escape the flood (7:7).","After the seven days, the floodwaters came (7:10).","Genesis tells the entry twice, here and in 7:13\u201316. These stops follow the order of the verses."],n:"which animals came, their order, and the ramp"},{k:"rain",p:2,t:"The flood begins",a:"7:11",b:"7:12",q:"7:11",w:"Noah\u2019s year 600, month 2, day 17",d:["The water came from two places: the fountains of the great deep, and the floodgates of the heavens (7:11).","The rain fell for forty days and forty nights (7:12)."],n:"how the fountains looked. Here you see only the rain"},{k:"day",p:2,t:"On that very day",a:"7:13",b:"7:15",q:"7:13-7:14",d:["Eight people: Noah, Shem, Ham, Japheth, Noah\u2019s wife, and the three wives of his sons (7:13).","Every creature with the breath of life came two by two (7:15).","This is the second time Genesis tells the entry. The first is 7:7\u20139.","<b>New Testament:</b> Peter also counts eight people saved through water (1 Peter 3:20)."],w:"The same day",i:1,n:"the names of the four wives"},{k:"shut",p:2,t:"The LORD shuts the door",a:"7:16",q:"7:16",w:"The same day",d:["The animals came in male and female, as God had commanded.","Genesis says the LORD shut him in, not that Noah closed the door."],n:"what the door looked like and how it closed"},{k:"lift",p:2,t:"The ark is lifted",a:"7:17",b:"7:18",q:"7:17",w:"The first 40 days",d:["The waters kept rising, and the ark floated on the surface (7:18)."],n:"how deep the ark sat in the water. Here it is half its height"},{k:"cover",p:2,t:"The mountains are covered",a:"7:19",b:"7:20",q:"7:19",d:["The waters covered the mountaintops to a depth of fifteen cubits (7:20). That is about 7 meters, half the height of the ark."],n:"the size of the waves"},{k:"left",p:2,t:"Only those in the ark remain",a:"7:21",b:"7:24",q:"7:24",w:"150 days",d:["Birds, livestock, animals, every creature that swarms on the earth, and all mankind died (7:21).","This was everything on dry land that had the breath of life (7:22).","Only Noah and those with him in the ark remained (7:23)."],n:"what these days were like inside the ark"},{k:"wind",p:3,t:"God remembers Noah",a:"8:1",b:"8:3",q:"8:1",w:"After 150 days",d:["The springs of the deep and the floodgates of the heavens were closed, and the rain was held back (8:2).","The waters went down steadily (8:3)."],n:"how soon the sky cleared"},{k:"rest",p:3,t:"The ark comes to rest",a:"8:4",q:"8:4",w:"Month 7, day 17",d:["This is five months to the day after the flood began (7:11).","The mountaintops were not visible yet. They appear in the next verse.","Ararat is a mountain region, not one peak."],n:"which mountain it was, and how the ark drifted there"},{k:"tops",p:3,t:"The mountaintops appear",a:"8:5",q:"8:5",w:"Month 10, day 1",d:["The waters kept going down until the tenth month.","This is about two and a half months after the ark came to rest."],n:"how the mountains looked. These peaks are made up"},{k:"raven",p:3,t:"Noah sends out a raven",a:"8:6",b:"8:7",q:"8:6-8:7",w:"40 days later",d:["Noah opened the window he had made in the ark (8:6).","The raven kept flying back and forth until the waters had dried up (8:7)."],n:"where the window was and how big it was"},{k:"dove1",p:3,t:"The dove finds no resting place",a:"8:8",b:"8:9",q:"8:9",d:["Noah sent her to see if the waters had receded (8:8).","He reached out his hand and brought her back inside the ark (8:9)."],n:"how long after the raven this was"},{k:"dove",p:3,t:"The olive leaf",a:"8:10",b:"8:11",q:"8:11",w:"7 days later",d:["This is the dove\u2019s second trip (8:10).","She came back in the evening, which is why the light is low here.","The leaf was freshly plucked, so Noah knew that the waters had receded."],n:"where the olive tree stood"},{k:"dove3",p:3,t:"The dove does not return",a:"8:12",q:"8:12",w:"7 days later",d:["This is the dove\u2019s third trip."],n:"where she went"},{k:"dry",p:3,t:"Noah removes the covering",a:"8:13",q:"8:13",w:"Noah\u2019s year 601, month 1, day 1",d:["The waters had dried up from the earth.","Noah saw that the surface of the ground was dry, but he stayed in the ark until God spoke (8:15).","The Hebrew word for covering is not the word for roof in 6:16."],n:"what the covering was. Here it is the roof"},{k:"call",p:4,t:"God says to come out",a:"8:14",b:"8:17",q:"8:15-8:16",w:"Month 2, day 27",d:["The earth was fully dry (8:14).","This is one year and ten days after the flood began (7:11).","Noah was to bring out all the living creatures, so they could spread out and multiply (8:17)."],n:"how God spoke to Noah"},{k:"out",p:4,t:"Out of the ark",a:"8:18",b:"8:19",q:"8:18-8:19",d:["All eight people came out (8:18).","The animals came out kind by kind (8:19)."],n:"how they got down from the door"},{k:"altar",p:4,t:"Noah builds an altar",a:"8:20",b:"8:22",q:"8:20",d:["He offered some of every kind of clean animal and clean bird. Seven pairs of each had come aboard (7:2\u20133).","The LORD said He would never again curse the ground because of man, or destroy all living creatures as He had done (8:21).","Seedtime and harvest, cold and heat, summer and winter, day and night shall never cease (8:22)."],n:"where the altar stood and what it looked like"},{k:"bless",p:4,t:"God blesses Noah and his sons",a:"9:1",b:"9:7",q:"9:1",d:["Every living creature will fear them (9:2).","Everything that lives and moves is now given for food, as the green plants were (9:3). They must not eat meat with its lifeblood still in it (9:4).","Human life is protected, because God made mankind in His own image (9:5\u20136).","They are told again to be fruitful and multiply (9:7)."],n:"where they were when God said this"},{k:"bow",p:4,t:"The covenant and the rainbow",a:"9:8",b:"9:17",q:"9:13",d:["The covenant is with Noah, his descendants, and every living creature that came out of the ark (9:9\u201310).","Never again will a flood destroy the earth (9:11).","It is for all generations to come (9:12).","When the rainbow appears in the clouds, God will see it and remember the everlasting covenant (9:14\u201316)."],n:"when they first saw it"}],ep=(s,e)=>Pn.findIndex(t=>{let[n,i]=t.a.split(":").map(Number);return n===s&&e>=i&&e<=+(t.b||t.a).split(":")[1]});var $c=[{k:"rizal",t:"Rizal Monument",p:"Manila, Philippines",h:12.7,w:7,s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Rizal_Monument",d:"Just under the height of the ark."},{k:"quezon",t:"Quezon Memorial Shrine",p:"Quezon City, Philippines",h:66,w:53,s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Quezon_Memorial_Shrine",d:"About half the length of the ark."},{k:"liberty",t:"Statue of Liberty",p:"New York, United States",h:93,w:97,s:"National Park Service",u:"https://www.nps.gov/stli/historyculture/statue-statistics.htm",d:"From the ground to the torch. Shorter than the ark on its end."},{k:"pyramid",t:"Great Pyramid",p:"Giza, Egypt",h:146.6,w:230,s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza",d:"Its height when it was built, a little more than the ark is long."},{k:"eiffel",t:"Eiffel Tower",p:"Paris, France",h:330,w:125,s:"toureiffel.paris",u:"https://www.toureiffel.paris/en/the-monument/key-figures",d:"More than twice the length of the ark."}],Zc=[{k:"bball",t:"Basketball court",p:"Full size",g:[15,28],n:["15 m wide","28 m long"],s:"FIBA",u:"https://venueguide.fiba.basketball/vanue-design",d:"The ark is one and a half courts wide and five courts long."},{k:"pitch",t:"Football field",p:"Soccer, FIFA size",g:[68,105],n:["68 m wide","105 m long"],s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Football_pitch",d:"Three arks side by side almost fill its width. The ark is longer."},{k:"jeep",t:"Jeepneys",p:"A 22-seat one, by the recommended size",g:[6.75,135],n:["12 across","20 end to end"],one:"1.85 m",s:"Transportation Science Society of the Philippines",u:"https://tssp.tripod.com/documents/17th_tssp/bacero.pdf",d:"Twelve fit side by side across the ark, and twenty end to end."},{k:"agustin",t:"San Agustin Church",p:"Manila, Philippines",g:[24.93,67.15],n:["24.9 m wide","67 m long"],s:"Wikipedia",u:"https://en.wikipedia.org/wiki/San_Agustin_Church_(Manila)",d:"A little wider than the ark, and about half as long."},{k:"rizal",t:"Rizal Monument",p:"Manila, Philippines",g:[7,7],n:["About 7 m wide"],s:"our measurement on OpenStreetMap",u:"https://www.openstreetmap.org/copyright",d:"Its base is about a third of the ark\u2019s width."},{k:"quezon",t:"Quezon Memorial Shrine",p:"Quezon City, Philippines",g:[53,45.9],n:["About 53 m a side"],s:"our measurement on OpenStreetMap",u:"https://www.openstreetmap.org/copyright",d:"Each side of its base is a little over twice the ark\u2019s width."},{k:"liberty",t:"Statue of Liberty",p:"New York, United States",g:[97,95],n:["Base about 97 m wide"],s:"our measurement on OpenStreetMap",u:"https://www.openstreetmap.org/copyright",d:"Its star-shaped base is about four arks wide."},{k:"pyramid",t:"Great Pyramid",p:"Giza, Egypt",g:[230.3,230.3],n:["230 m a side"],s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza",d:"About ten arks side by side."},{k:"eiffel",t:"Eiffel Tower",p:"Paris, France",g:[125,125],n:["125 m a side"],s:"toureiffel.paris",u:"https://www.toureiffel.paris/en/the-monument/key-figures",d:"Five and a half arks side by side."}],Yc=22.86,tp=137.16,np=8,ey=`uniform vec3 L,fogC,col; uniform float fogD,course; varying vec3 vP,vN,vC; float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
void main(){ vec3 n=normalize(vN),V=cameraPosition-vP; float ds=length(V); V/=ds; if(dot(n,V)<0.)n=-n; vec3 a=vC*col; if(course>0.){ float y=vP.y/course, r=floor(y); float x=(abs(n.x)>abs(n.z)?vP.z:vP.x)/course/1.7+r*.5; a*=.80+.30*hs(vec2(floor(x),r)); a*=1.-.35*smoothstep(.12,.0,fract(y))*smoothstep(900.*course/3.,60.*course,ds); }
  vec3 c=a*(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.25+mix(vec3(.30,.25,.19),vec3(.42,.52,.66),n.y*.5+.5)*.72); c=mix(c,fogC,1.-exp(-pow(ds*fogD,1.6))); gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Jc=class{constructor(e){this.V=e,this.g={},e.x.push(this)}mat(e,t=0,n=0){return new xt({side:Tt,uniforms:{...this.V.u,col:{value:new ze(...e)},course:{value:t}},vertexShader:`${n?"attribute vec4 color;":""} varying vec3 vP,vN,vC; void main(){ vC=${n?"color.rgb*color.rgb":"vec3(1.)"}; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:ey})}box(e,t,n,i,r,a,o,c,l=0){let h=new Ze(new qt(n,i,r),t);return h.position.set(a,o+i/2,c),h.rotation.y=l,e.add(h),h}taper(e,t,n,i,r,a,o=4,c=0,l=0,h=Math.PI/4){let d=new Ze(new On(i/Math.SQRT2,n/Math.SQRT2,r,o,1).toNonIndexed(),t);return d.geometry.computeVertexNormals(),d.position.set(c,a+r/2,l),d.rotation.y=h,e.add(d),d}async stat(e){if(!this.S){let i=new Ti;i.setMeshoptDecoder(await xr());let r=await i.parseAsync(await this.V.o.marks(),"");this.S={},r.scene.traverse(a=>{a.isMesh&&(this.S[a.name]=a)})}let t=this.S[e].clone(),n=new pt;return n.add(t),[n,t]}merge(e){let t=0;e=e.map(([c,l])=>[c.index?c.toNonIndexed():c,l]);for(let[c]of e)t+=c.attributes.position.count;let n=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*4),a=0;for(let[c,l]of e){let h=c.attributes.position.count;n.set(c.attributes.position.array,a*3),i.set(c.attributes.normal.array,a*3);for(let d=a;d<a+h;d++)r.set([Math.sqrt(l[0]),Math.sqrt(l[1]),Math.sqrt(l[2]),1],d*4);a+=h}let o=new ct;return o.setAttribute("position",new lt(n,3)),o.setAttribute("normal",new lt(i,3)),o.setAttribute("color",new lt(r,4)),new Ze(o,this.mat([1,1,1],0,1))}lens(e){let t=this.V,n=t.cam;n.zoom!==e&&(t.orb.r*=e/n.zoom,n.zoom=e,n.near=e>1?40:this.near,t.phm=e>1?.02:void 0,t.minr=void 0,n.updateProjectionMatrix())}async wide(e){let t=this.V,n=Zc.find(V=>V.k===e),i=await this.make(e);for(let V in this.g)this.g[V].visible=V===e;this.near??=t.cam.near,this.m=n,this.w=1,this.end=0,this.shape=t.shape;let r=t.m.root,[a,o]=n.g,c=tp/2,l=e==="jeep",h=t.m.ground;h.parent!==t.scene&&t.scene.add(h),h.matrixAutoUpdate=!0,h.position.set(0,-.9,0),h.quaternion.identity(),h.scale.setScalar(3),h.updateMatrixWorld(!0),r.rotation.set(0,0,0),r.position.set(0,0,0),r.updateMatrixWorld(!0);let d=t.cv.clientWidth,f=t.cv.clientHeight,[u,g,x,m]=t.o.room?.()||[110,180,46,46],p=l?c+9:c,b=Math.max(tp+(l?9:0),o),M=l?1.85:a,v=4,S;for(let V=0;V<4;V++)S=Math.min((d-x-m)/(M+v+Yc),(f-u-g)/b),v=l?2:16/S;let T=Yc/2+v;i.rotation.y=l?0:Math.PI/2,i.position.set(l?0:c-o/2,-.9,T+M/2),e==="quezon"&&(i.position.x=c-30.6),i.updateMatrixWorld(!0),this.x=i.position.x,this.lens(np);let y=Math.max(1,1.25/Math.max(t.asp,.3)*.62),w=f/S/(2*Math.tan(21*Math.PI/180))*np/y;t.minr=420/y,t.far=w*2.2,t.cam.far=w*y*3+1500,t.cam.updateProjectionMatrix(),t.fog=1e-7,Object.assign(t.orbT,{th:Math.PI/2,ph:.02,r:w});let P=(T+M-Yc/2)/2,R=x+(d-x-m)/2,k=u+(f-u-g)/2;t.orbT.t.set(p-b/2-(k-f/2)/S,3,P+(R-d/2)/S),Math.abs(Math.sin(t.orb.th)-1)>.02&&(t.orb.th=Math.PI/2+(t.orb.th-Math.PI/2)%(Math.PI*2));let U=Yc/2,B=l?p:c,L=9/S;if(this.dim=[{a:[c+(l?9:0)+L,U],b:[c+(l?9:0)+L,-U],t:"Ark",n:"22.9 m \xB7 50 cubits",at:"b"},{a:[-c,-U-L],b:[c,-U-L],n:"137 m \xB7 300 cubits",at:"r"}],l)this.dim.push({a:[c-135,T+M+L],b:[c,T+M+L],t:"Jeepneys",n:"12 across, 20 end to end",at:"l"});else{let V=c-(e==="quezon"?45.9:o);this.dim.push({a:[V-L,T+a],b:[V-L,T],t:n.t,n:n.n[0],at:"t"}),n.n[1]&&this.dim.push({a:[V,T+a+L],b:[c,T+a+L],n:n.n[1],at:"l"})}t.hills.forEach(V=>V.visible=!1),t.u.flat_.value=0,t.vis(),t.dirty=1}async make(e){if(this.g[e])return this.g[e];let t=new pt,n=i=>this.mat(i);if(this.g[e]=t,e==="rizal"){let i=this.mat([.5,.47,.43],.62),r=this.mat([1.5,1.5,1.5],0,1),a=n([.36,.33,.3]);for(let[c,l]of[[7,0],[6.4,.36],[5.8,.72]])this.taper(t,i,c*1.5307,c*1.5307,.38,l,8,0,0,Math.PI/8);this.taper(t,i,3.5,3.2,2.7,1.1),this.box(t,a,3.9,.25,3.9,0,3.8,0),this.taper(t,i,2.5,1.55,7.85,4.05),this.taper(t,i,1.55,.02,.8,11.9);for(let[c,l,h,d,f]of[[0,4.05,1.62,1.72,-Math.PI/2],[2.1,1.1,.6,.95,0],[2.15,1.1,-.6,.8,.2],[-2.1,1.1,.5,.85,Math.PI],[-2.15,1.1,-.5,.8,3.3]]){let[u,g]=await this.stat("rizal");g.material=r,u.scale.setScalar(d),u.position.set(c,l,h),u.rotation.y=f,t.add(u)}let o=n([.75,.62,.3]);for(let c=0;c<3;c++){let l=new Ze(new oa(.16),o);l.position.set(0,9.3+c*.55,1.02-c*.06),t.add(l)}}if(e==="quezon"){let i=this.mat([.66,.63,.57],2.2),r=n([.34,.33,.31]),a=this.mat([1.2,1.2,1.2],0,1);for(let l=0;l<4;l++){let h=new Ze(new On(30.6-l*.9,30.6-l*.9,.5,3),i);h.position.y=.25+l*.5,t.add(h)}let o=new Ze(new On(22.5,23.5,6.4,3).toNonIndexed(),i);o.geometry.computeVertexNormals(),o.position.y=5.2,t.add(o);for(let l=0;l<3;l++){let h=l*2.0944,d=new pt;d.rotation.y=h,this.box(d,i,4.6,54,1.7,0,2,6.6),this.box(d,i,1.2,55,3.4,-1.9,2,5.6),this.box(d,i,1.2,55,3.4,1.9,2,5.6);for(let g=0;g<9;g++)this.box(d,r,2.4,2.6,.12,0,8+g*5,7.48);t.add(d);let[f,u]=await this.stat("angel");u.material=a,f.scale.setScalar(9/2.37),f.position.set(Math.sin(h)*5.2,57,Math.cos(h)*5.2),f.rotation.y=h-Math.PI/2,t.add(f)}let c=new Ze(new ha(5,.5,8,40),r);c.rotation.x=Math.PI/2,c.position.y=55,t.add(c)}if(e==="liberty"){let i=this.mat([.56,.5,.43],1.5),r=this.mat([1.25,1.25,1.25],0,1),a=new Jn;for(let d=0;d<22;d++){let f=d/22*6.2832,u=d&1?21:30;a[d?"lineTo":"moveTo"](Math.cos(f)*u,Math.sin(f)*u)}let o=new Ze(new nr(a,{depth:9.5,bevelEnabled:!1}),i);o.rotation.x=-Math.PI/2,o.scale.set(1.632,1.632,1),t.add(o),this.taper(t,i,26,24,10,9.5),this.taper(t,i,19.5,13.8,23.5,19.5),this.box(t,i,15.6,1.2,15.6,0,30.6,0),this.box(t,i,15.4,1.6,15.4,0,43,0),this.taper(t,i,13.2,12.8,2.4,44.6);let c=n([.2,.18,.16]);for(let d=0;d<4;d++){let f=new pt;f.rotation.y=d*Math.PI/2;for(let u of[-3.4,0,3.4])this.box(f,c,1.8,6.6,.4,u,33.6,7.05);t.add(f)}let[l,h]=await this.stat("liberty");h.material=r,l.scale.setScalar(46.05/2.17),l.position.y=46.94,l.rotation.y=-Math.PI/2+.35,t.add(l)}if(e==="pyramid"){let i=this.mat([.66,.57,.43],3.2);this.taper(t,i,230.3,.1,146.6,0)}if(e==="eiffel"){let i=[],r=(x,m,p)=>{let b=new F().subVectors(m,x),M=b.length(),v=new qt(p,M,p),S=new nn().setFromUnitVectors(new F(0,1,0),b.normalize());v.applyQuaternion(S),v.translate((x.x+m.x)/2,(x.y+m.y)/2,(x.z+m.z)/2),i.push(v)},a=(x,m,p)=>new F(x,m,p),o=[0,14,28,42,57,72,87,101,115,135,155,176,197,218,239,258,276],c=x=>62.5*Math.exp(-x/86)+2.2*(1-x/330),l=x=>x<115?25-x*.135:c(x)*2;for(let x=0;x<o.length-1;x++){let m=o[x],p=o[x+1];if(m<115)for(let M of[-1,1])for(let v of[-1,1]){let S=(y,w,P)=>a(M*(c(y)-w*l(y)),y,v*(c(y)-P*l(y))),T=[[0,0],[1,0],[1,1],[0,1]];for(let y=0;y<4;y++){let[w,P]=T[y],[R,k]=T[(y+1)%4];r(S(m,w,P),S(p,w,P),1.7),r(S(m,w,P),S(p,R,k),.9),r(S(m,R,k),S(p,w,P),.9),r(S(p,w,P),S(p,R,k),.9)}}else{let M=(S,T,y)=>a(T*c(S),S,y*c(S)),v=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let S=0;S<4;S++){let[T,y]=v[S],[w,P]=v[(S+1)%4];r(M(m,T,y),M(p,T,y),1.5),r(M(m,T,y),M(p,w,P),.75),r(M(m,w,P),M(p,T,y),.75),r(M(p,T,y),M(p,w,P),.8)}}}for(let[x,m,p]of[[55,5,4],[113,4.5,3],[274,5,3.2]]){let b=(c(x)+p)*2,M=new qt(b,m,b);M.translate(0,x+m/2,0),i.push(M)}for(let x=0;x<4;x++)for(let m=0;m<14;m++){let p=m/14*Math.PI,b=(m+1)/14*Math.PI,M=37,v=S=>a(Math.cos(S)*M,12+Math.sin(S)*40,0).add(a(0,0,c(12+Math.sin(S)*40)-1)).applyAxisAngle(a(0,1,0),x*Math.PI/2);r(v(p),v(b),1.8)}r(a(0,279,0),a(0,300,0),5),r(a(0,300,0),a(0,330,0),1.5);let h=0;for(let x of i)h+=x.index.count;let d=new Float32Array(h*3),f=new Float32Array(h*3),u=0;for(let x of i){let m=x.toNonIndexed();d.set(m.attributes.position.array,u),f.set(m.attributes.normal.array,u),u+=m.attributes.position.array.length}let g=new ct;g.setAttribute("position",new lt(d,3)),g.setAttribute("normal",new lt(f,3)),t.add(new Ze(g,n([.3,.205,.14])))}if(e==="bball"||e==="pitch"){let i=[],r=e==="bball",[a,o]=r?[15,28]:[68,105],c=r?.12:.5,l=[.95,.95,.92],h=(u,g,x,m,p,b=.3)=>{let M=new qt(g,.1,x);M.translate(m,b,p),i.push([M,u])},d=(u,g,x,m,p)=>{let b=new us(u-c/2,u+c/2,48,1,g,x-g);b.rotateX(-Math.PI/2),b.translate(m,.36,p),i.push([b,l])},f=(u,g,x,m)=>{for(let p of[-1,1])h(l,u+c,c,x,m+p*g/2),h(l,c,g+c,x+p*u/2,m)};if(r){h([.22,.12,.06],a+2,o+2,0,0,.1),h([.46,.24,.1],a,o,0,0,.2);for(let u of[-1,1]){h([.34,.08,.05],4.9,5.8,0,u*(o/2-2.9),.24),f(4.9,5.8,0,u*(o/2-2.9)),d(1.8,0,Math.PI*2,0,u*(o/2-5.8)),d(6.75,u>0?.21:Math.PI+.21,u>0?Math.PI-.21:Math.PI*2-.21,0,u*(o/2-1.575));for(let g of[-6.6,6.6])h(l,c,3,g,u*(o/2-1.5));h([.95,.95,.95],1.8,.1,0,u*(o/2-1.2),3.2)}}else{for(let u=0;u<10;u++)h(u&1?[.075,.17,.045]:[.1,.215,.06],a+2,11.5,0,-51.75+u*11.5,.2);for(let u of[-1,1]){f(40.32,16.5,0,u*(o/2-8.25)),f(18.32,5.5,0,u*(o/2-2.75)),d(.35,0,Math.PI*2,0,u*(o/2-11));let g=Math.acos(5.5/9.15);d(9.15,u>0?Math.PI/2-g:Math.PI*1.5-g,u>0?Math.PI/2+g:Math.PI*1.5+g,0,u*(o/2-11))}}f(a,o,0,0),h(l,a,c,0,0),d(r?1.8:9.15,0,Math.PI*2,0,0),t.add(this.merge(i))}if(e==="jeep"){let i=[],r=[[.72,.12,.1],[.1,.28,.6],[.85,.62,.1],[.1,.45,.28],[.75,.75,.74],[.62,.28,.08]],a=(o,c,l,h)=>{let d=r[h%6],f=r[(h+2)%6],u=(g,x,m,p,b,M)=>{let v=new qt(x,m,p);v.translate(b,M+m/2,0),v.rotateY(l),v.translate(o,0,c),i.push([v,g])};u(d,6.6,.75,1.75,0,.4),u([.09,.1,.11],4.6,.55,1.68,-.9,1.15),u(d,5,.2,1.78,-.85,1.7),u(f,4.7,.06,.5,-.85,1.9),u([.82,.82,.8],4.9,.1,.1,-.85,1.92),u(f,1.25,.22,1.1,2.55,1.15),u([.8,.8,.8],.15,.5,1.6,3.28,.45),u([.12,.13,.15],.12,.5,1.6,1.42,1.15);for(let[g]of[[-2.2],[2.3]])u([.05,.05,.05],.72,.72,1.8,g,0)};for(let o=0;o<20;o++)a(-64.125+o*6.75,0,0,o);for(let o=0;o<12;o++)a(68.58+2.2+3.375,-14.36-10.175+o*1.85,Math.PI,o+1);t.add(this.merge(i))}if(e==="agustin"){let i=[],r=[.42,.34,.25],a=[.27,.1,.06],o=24.93,c=67.15,l=(d,f,u,g,x,m,p)=>{let b=new qt(f,u,g);b.translate(x,m+u/2,p),i.push([b,d])},h=(d,f,u,g,x)=>{let m=new Jn;m.moveTo(-d,0),m.lineTo(d,0),m.lineTo(0,f);let p=new nr(m,{depth:u,bevelEnabled:!1}).toNonIndexed();p.translate(0,g,x-u/2),i.push([p,a])};l(r,o,9,c,0,0,0),l(r,14,15,c-1,0,0,0),h(7.6,4.5,c-6,15,-2);for(let d of[-1,1])l(a,5,.3,c-5,d*9.6,9,-2);l(r,o,17,3.2,0,0,c/2-1.6),l(r,6.6,24,6.6,o/2-3.3,0,c/2-3.3),l(a,5.2,1.6,5.2,o/2-3.3,24,c/2-3.3),t.add(this.merge(i))}return t.traverse(i=>{i.frustumCulled=!1}),this.V.scene.add(t),t}async on(e,t){let n=this.V,i=$c.find(w=>w.k===e),r=await this.make(e);for(let w in this.g)this.g[w].visible=w===e;this.near??=n.cam.near,this.lens(1),this.w=0,this.info=[],this.m=i,this.end=t,this.shape=n.shape;let a=n.m.nav,o=68.58,c=Math.max(4,i.w*.06),l=n.m.root,h=n.m.ground;h.parent!==n.scene&&n.scene.add(h),h.matrixAutoUpdate=!0,h.position.set(0,-.9,0),h.quaternion.identity(),h.scale.setScalar(3),h.updateMatrixWorld(!0),n.cam.far=5e3,n.cam.updateProjectionMatrix(),l.rotation.set(0,0,t?Math.PI/2:0),l.position.set(0,t?o-.9:0,0),l.updateMatrixWorld(!0);let d=t?-(14.2+c+i.w/2):-(o+c+i.w/2);r.rotation.y=0,r.position.set(d,-.9,0),r.updateMatrixWorld(!0),this.x=d;let f=t?o*2:a.H+.9,u=t?-13.7:-o,g=t?.9:o,x=Math.max(f,i.h),m=!t&&i.h<30,p=d-i.w/2,b=m?d+i.w/2+30:g,M=b-p,v=Math.tan(21*Math.PI/180),S=n.asp<.8?n.cv.clientHeight<700?.42:.47:.62,T=Math.max(1,1.25/Math.max(n.asp,.3)*.62),y=Math.max(x/2/v/S,M/2/(v*n.asp)/.9)/T;n.far=1600,n.fog=Math.min(.0011,.1/(y*T)),Object.assign(n.orbT,{th:0,ph:1.545,r:y}),n.orbT.t.set((p+b)/2,x*.5-.9-x*(n.asp<.8?n.cv.clientHeight<700?.22:.16:0),0),this.info=[[i.h,d,i.t,i.h],[f-.9*(t?0:1),t?-6.4:m?b-12:0,"Ark",t?o*2:13.7]],n.hills.forEach((w,P)=>{w.visible=y*T<300||P===2&&y*T<700}),n.u.flat_.value=t?1:0,n.vis(),n.dirty=1}off(){let e=this.V;if(this.m){this.m=null,this.lens(1),this.w=0,e.minr=void 0,e.u.flat_.value=0,e.cam.far=1500,e.cam.updateProjectionMatrix();for(let t in this.g)this.g[t].visible=!1;e.far=e.fog=void 0;for(let t of Object.values(e.models))t.root.rotation.set(0,0,0),t.root.position.set(0,0,0),t.root.updateMatrixWorld(!0),t.root.add(t.ground),t.ground.scale.setScalar(1),t.ground.position.set(0,-.9,0),t.ground.quaternion.identity(),t.ground.updateMatrixWorld(!0);e.hills.forEach(t=>t.visible=!0),e.vis(),e.dirty=1}}vis(){let e=this.V;if(this.m){for(let t of Object.values(e.models))t.ground.visible=t===e.m;for(let t of e.m.list)["ramp","ground","scale"].includes(t.userData.part)&&t.userData.grp==="ext"&&(t.visible=!1);for(let t of e.m.life||[])t.visible=!1}}place(){if(!this.m)return;let e=this.V;if(this.w){let r=new F,a=e.cv.clientWidth,o=e.cv.clientHeight,c=l=>(r.set(l[0],-.6,l[1]).project(e.cam),[(r.x+1)/2*a,(1-r.y)/2*o]);return e.cam.updateMatrixWorld(),e.o.dims?.(this.dim.map(l=>({...l,a:c(l.a),b:c(l.b)})))}let t=new F,n=e.cv.clientWidth,i=e.cv.clientHeight;e.cam.updateMatrixWorld(),this.lab=this.info.map(([r,a,o,c])=>(t.set(a,r-.9,0).project(e.cam),[(t.x+1)/2*n,(1-t.y)/2*i,o,c])),this.edge=1e4,this.end&&(t.set(-13.7,40,0).project(e.cam),this.edge=(t.x+1)/2*n),e.o.labels?.(this.lab,this.edge)}};var Qc=class{constructor(e){this.V=e,this.is=!1,this.last=0,e.x.push(this)}async set(e){if(this.is=e,!e){this.c?.suspend();return}if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}this.c=new t,this.build(this.c),this.hide=()=>{document.hidden?this.c.suspend():this.is&&this.c.resume()},document.addEventListener("visibilitychange",this.hide)}await this.c.resume(),this.next=this.c.currentTime+1.5}dispose(){this.is=!1,this.hide&&document.removeEventListener("visibilitychange",this.hide),this.c?.close()}build(e){let t=e.sampleRate,n=this.out=e.createDynamicsCompressor();n.threshold.value=-14,n.connect(e.destination);let i=this.N=e.createBuffer(2,t*5,t);for(let l=0;l<2;l++){let h=i.getChannelData(l);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;for(let d=0;d<2e3;d++){let f=d/2e3;h[d]=h[d]*f+h[h.length-2e3+d]*(1-f)}}let r=(l,h,d=.7)=>{let f=e.createBiquadFilter();return f.type=l,f.frequency.value=h,f.Q.value=d,f},a=(l,h=1)=>{let d=e.createBufferSource();d.buffer=i,d.loop=!0,d.loopEnd=i.duration-.05,d.playbackRate.value=h;let f=e.createGain();f.gain.value=0;let u=d;for(let g of l)u.connect(g),u=g;return u.connect(f),f.connect(n),d.start(0,Math.random()*3),f};this.F=r,this.b={hiss:a([r("highpass",1300),r("lowpass",7800)]),pour:a([r("bandpass",520,.5)],.8),sea:a([r("lowpass",420),r("highpass",60)],.55),wind:a([r("bandpass",340,1.1)],.6),hold:a([r("lowpass",150)],.5)},this.cr=[0,1,2,3].map(l=>{let h=1.1+l*.35,d=e.createBuffer(1,t*(h+.3),t),f=d.getChannelData(0),u=.02,g=[310+l*46,545+l*71,930+l*60,1480];for(;u<h;){let x=u/h,m=Math.sin(Math.PI*x)**.7*(.55+.45*Math.random()),p=u*t|0,b=1+.16*Math.sin(x*5+l);for(let M=0;M<t*.045&&p+M<f.length;M++){let v=M/t,S=0;g.forEach((T,y)=>{S+=Math.sin(6.283*T*b*v)*Math.exp(-v*(70+y*55))/(1+y*.8)}),f[p+M]+=S*m*.35}u+=.009+.016*(.5+.5*Math.sin(x*7+l*2))*(.85+.3*Math.random())}return d});let o=(l,h)=>[0,1,2,3].map(d=>{let f=e.createBuffer(1,t*l,t),u=f.getChannelData(0),g=0,x=0;for(let m=0;m<u.length;m++){let p=m/t,b=Math.random()*2-1;g+=(b-g)*.22,x+=(b-x)*.05,u[m]=h(p,b,g,x,d)}return f}),c={};this.st={wood:o(.26,(l,h,d,f,u)=>{let g=1+u*.05,x=(m,p)=>m<0?0:(Math.sin(6.283*98*g*m)*Math.exp(-m*26)*.6+Math.sin(6.283*205*g*m)*Math.exp(-m*34)*.55+Math.sin(6.283*430*g*m)*Math.exp(-m*48)*.42+Math.sin(6.283*690*g*m)*Math.exp(-m*70)*.2)*p+d*Math.exp(-m*80)*1.1*p;return x(l,.8)+x(l-.072,.42)}),straw:o(.3,(l,h,d,f,u)=>{let g=Math.min(1,l*40)*Math.exp(-l*13),x=c[u]=Math.random()<.012?1:(c[u]||0)*.985;return(h-d)*g*(.1+.34*x)+f*Math.exp(-l*22)*.7}),earth:o(.24,(l,h,d,f,u)=>{let g=Math.min(1,l*120)*Math.exp(-l*24),x=c[u+4]=Math.random()<.02?1:(c[u+4]||0)*.96;return f*g*2.2+(d-f)*g*(.22+.5*x)+Math.sin(6.283*74*l)*Math.exp(-l*40)*.35})}}play(e,t,n=1,i=0,r){let a=this.c,o=a.createBufferSource(),c=a.createGain();o.buffer=e,o.playbackRate.value=n,c.gain.value=t,o.connect(c);let l=c;if(a.createStereoPanner&&i){let h=a.createStereoPanner();h.pan.value=i,c.connect(h),l=h}l.connect(r||this.out),o.start()}fx(e,t=.2,n=0){let i=this.c,r=i.sampleRate;if(!i)return;let a=(this.fxb||={})[e]||=(()=>{let o={sheep:.75,goat:.6,ox:1.7,donkey:.9,dove:1.3,step:.26,slam:2.2,burst:3.6}[e],c=i.createBuffer(1,r*o|0,r),l=c.getChannelData(0),h=0,d=0,f=0,u=0,g=0,x=0,m=0,p=v=>(h+=v/r,h-=Math.floor(h),h*2-1),b=(v,S,T,y)=>{let w=Math.exp(-Math.PI*S/T/r),P=2*w*Math.cos(6.283*S/r);if(y){let k=v+P*u-w*w*g;return g=u,u=k,k*(1-w)}let R=v+P*d-w*w*f;return f=d,d=R,R*(1-w)},M=0;for(let v=0;v<l.length;v++){let S=v/r,T=S/o,y=Math.random()*2-1;x+=(y-x)*.05,m+=(x-m)*.02;let w=0;if(e==="sheep"||e==="goat"){let P=(e==="sheep"?330:440)*(1-.12*T+.03*Math.sin(S*6.283*7.5)),R=Math.min(1,S*22)*Math.min(1,(o-S)*7)*(.62+.38*Math.sin(S*6.283*(e==="sheep"?8.5:11))),k=p(P)+y*.06;w=(b(k,760,5)+.6*b(k,1750,7,1))*R}else if(e==="ox"){let P=98+34*Math.sin(Math.PI*Math.min(1,T*1.15)),R=Math.min(1,S*6)*Math.min(1,(o-S)*3),k=p(P)+y*.03;w=(b(k,300,4)+.4*b(k,720,6,1))*R}else if(e==="donkey"){let P=T<.45,R=P?520-120*T:250-40*T,k=Math.min(1,S*25)*Math.min(1,(o-S)*8)*(P?.55:1),U=p(R)+y*.2;w=(b(U,900,4)+.5*b(U,1500,6,1))*k}else if(e==="dove"){let P=Math.exp(-(((S-.22)/.09)**2))*.7+Math.exp(-(((S-.7)/.2)**2)),R=430+26*Math.sin(S*6.283*1.1);h+=R/r,w=Math.sin(h*6.283)*P*(.85+.15*Math.sin(S*6.283*24))}else if(e==="step")w=Math.sin(6.283*98*S)*Math.exp(-S*26)*.7+Math.sin(6.283*205*S)*Math.exp(-S*34)*.5+x*3*Math.exp(-S*60);else if(e==="slam")w=Math.sin(6.283*(52-8*Math.min(1,S))*S)*Math.exp(-S*3.2)+(Math.sin(6.283*121*S)*.5+Math.sin(6.283*233*S)*.28)*Math.exp(-S*9)+x*4*Math.exp(-S*14)+m*5*Math.exp(-S*2.4);else{let P=Math.min(1,S*1.6)*Math.min(1,(o-S)*.7);w=(m*9+(x-m)*1.3)*P}l[v]=w,M=Math.max(M,Math.abs(w))}for(let v=0;v<l.length;v++)l[v]*=.9/M;return c})();this.play(a,t,/slam|burst|step/.test(e)?.95+Math.random()*.1:.88+Math.random()*.24,n)}floor(){let e=this.V,t=e.w,n=e.m.nav;if(e.outside)return t.z>n.GR+.06?"wood":"earth";let i=Math.abs(t.y),r=e.m.more?.rooms[t.d];return i>3.75&&r?.some(a=>(a[3]==="s"||a[3]==="p")&&a[2]===Math.sign(t.y)&&t.x>a[0]&&t.x<a[1])?"straw":"wood"}step(){let e=this.V;if(!this.is||!this.c||!e.m)return;let t=this.c,n=t.currentTime;if(this.film){for(let c in this.film)this.b[c].gain.setTargetAtTime(Math.max(0,this.film[c]*(c==="sea"||c==="wind"?.78+.22*Math.sin(n*(c==="sea"?.75:.43)):1)),n,.35);this.next=n+2;return}let i=e.story?.s,r=e.mode==="walk",a=r&&!e.outside,o=i?{hiss:(i.rain||0)*.3,pour:(i.rain||0)*.34,sea:i.sea?.1+.34*Math.min(1,i.sea):i.rain?.1:0,wind:i.mount?.16:i.storm>.4?.12:.05,hold:0}:{hiss:0,pour:0,sea:0,wind:a?0:.07,hold:a?.2:0};for(let c in o){let l=o[c];(c==="sea"||c==="wind")&&(l*=.72+.28*Math.sin(n*(c==="sea"?.75:.43))+.12*Math.sin(n*1.9)),this.b[c].gain.setTargetAtTime(Math.max(0,l),n,.5)}if(n>this.next){let c=i?.sea&&!i.mount;(a||c)&&this.play(this.cr[Math.random()*4|0],c?.3:.2+Math.random()*.1,.72+Math.random()*.4,Math.random()*1.4-.7),this.next=n+(c?1.6+Math.random()*3:4+Math.random()*7)}if(r&&e.pv!=="top"){let c=Math.floor((e.moved||0)*4.4/Math.PI),l=Math.min(1,Math.hypot(e.vf||0,e.vs||0));if(c!==this.last&&(this.last=c,l>.08)){let h=this.floor(),d=this.st[h];this.foot=h,this.play(d[Math.random()*4|0],{wood:.5,straw:1.5,earth:1.05}[h]*(.45+.55*l),.93+Math.random()*.14,c&1?.12:-.12)}}}};var ip={1:[4.16,5.64],11:[83.28,85.97,88.95,92.29,94.65],12:[95.32,97.48,99.89],13:[100.8,104.02,107.47,110.77],14:[111.43,115.05,118.18],15:[119.2,121.42,124.42],16:[125.36,129.4,131.97,134.21],17:[135.56,139.12,142.48],18:[143.49,148.33,151.04],19:[151.99,155.83,159.51],20:[160.97,163.78,165.75],21:[166.6,170.56,172.62,177.23],22:[177.94,180.34,184.12],23:[184.82,188.8,193.02,195.52,199.25],24:[200.22,204.38]},sp={1:[4.09,5.55,8.21,11.54],2:[12.12,16.56,18.23,22.11],3:[22.45,26.56,29.31],4:[30.02,32.99,34.77,36.92,38.6]};var rp={1:"Then the LORD said to Noah,|\u201CGo into the ark, you and all your family,|because I have found you righteous in this generation.",2:"You are to take with you seven pairs of every kind of clean animal,|a male and its mate;|a pair of every kind of unclean animal, a male and its mate;",3:"and seven pairs of every kind of bird of the air, male and female,|to preserve their offspring on the face of all the earth.",4:"For seven days from now I will send rain on the earth|for forty days and forty nights,|and I will wipe from the face of the earth|every living thing I have made.\u201D",11:"In the six hundredth year of Noah\u2019s life,|on the seventeenth day of the second month,|all the fountains of the great deep burst forth,|and the floodgates of the heavens were opened.",12:"And the rain fell upon the earth|for forty days and forty nights.",13:"On that very day Noah entered the ark,|along with his sons Shem, Ham, and Japheth,|and his wife, and the three wives of his sons\u2014",14:"they and every kind of wild animal, livestock,|crawling creature, bird, and winged creature.",15:"They came to Noah to enter the ark,|two by two of every creature with the breath of life.",16:"And they entered, the male and female of every living thing,|as God had commanded Noah.|Then the LORD shut him in.",17:"For forty days the flood kept coming on the earth,|and the waters rose and lifted the ark high above the earth.",18:"So the waters continued to surge and rise greatly on the earth,|and the ark floated on the surface of the waters.",19:"Finally, the waters completely inundated the earth,|so that all the high mountains under all the heavens were covered.",20:"The waters rose and covered the mountaintops|to a depth of fifteen cubits.",21:"And every living thing that moved upon the earth perished\u2014|birds, livestock, animals,|every creature that swarms upon the earth, and all mankind.",22:"Of all that was on dry land,|everything that had the breath of life in its nostrils died.",23:"And every living thing on the face of the earth was destroyed\u2014|man and livestock, crawling creatures and birds of the air;|they were blotted out from the earth,|and only Noah and those with him in the ark remained.",24:"And the waters prevailed upon the earth for 150 days."},bd=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),Ai=(s,e,t)=>s+(e-s)*t,Ei=(s,e,t)=>bd((s-e)/(t-e)),ap=s=>s<.12?s*s/(2*.12)/(1-.12):s>1-.12?1-(1-s)**2/(2*.12)/(1-.12):(s-.12/2)/(1-.12),ty=[{n:"God speaks to Noah",gap:3.7,k:"seven",v:[1],a:[.25,1.5,8.9,8.2,.72,31.2],b:[.12,1.53,6.6,7.9,.75,31.8],noah:1,d:{storm:[.1,.16]},m:{wind:.1},an:.2},{k:"seven",v:[2,3],a:[.5,1.26,21,2.6,.1,33.5],b:[.3,1.33,17,9.4,.1,31.6],d:{storm:[.16,.26]},m:{wind:.1},an:1},{k:"build",v:[4],a:[.92,1.45,118,4,3,0],b:[.8,1.47,104,4,4,0],d:{storm:[.22,.62]},m:{wind:.2}},{n:"The flood begins",gap:2.6,k:"rain",v:[11],a:[1.12,1.45,132,3,6,0],b:[.98,1.46,112,3,6,0],jets:[.5,.66],d:{storm:[.62,1],rain:s=>Ei(s,.74,.95)},m:{wind:.26}},{k:"rain",v:[12],a:[.46,1.42,52,1,3,16],b:[.4,1.44,44,1,3.4,15],jets:[-1,0],d:{storm:[1,1],rain:[1,1]},m:{wind:.2}},{n:"On that very day",gap:1,k:"day",v:[13],a:[.36,1.36,27,-.4,2.4,20],b:[.26,1.42,19,-.1,4.2,16],fam:1,d:{storm:[.9,.9],rain:[.8,.8]},m:{wind:.14},an:.2},{k:"come",v:[14,15],a:[.42,1.33,44,-2,1,22],b:[.24,1.39,31,-.8,2.8,18],d:{storm:[.9,.92],rain:[.8,.85]},m:{wind:.14},an:1},{n:"The LORD shuts the door",gap:1,k:"shut",v:[16],a:[.34,1.42,29,0,4.4,11],b:[.12,1.5,17,0,6.2,11.6],door:[.66,.9],d:{storm:[.92,.95],rain:[.85,.9],water:[-.86,-.7]},m:{wind:.14}},{n:"The ark is lifted",gap:1,k:"lift",v:[17],a:[.92,1.44,122,4,4,0],b:[1.08,1.41,138,4,3,0],d:{storm:[1,1],rain:[1,1],water:s=>Ai(-.7,6.2,Ei(s,0,.62)),land:s=>14*Ei(s,.5,1),sea:s=>.25+.75*Ei(s,.3,1)},m:{wind:.18}},{k:"lift",v:[18],a:[.36,1.53,60,12,7,6],b:[.6,1.5,74,8,7,4],d:{storm:[1,1],rain:[1,.9],water:[6.2,6.2],land:[18,26],sea:[1.15,1.25]},m:{wind:.22}},{n:"The mountains are covered",gap:1,k:"cover",v:[19,20],a:[.62,1.45,176,0,10,0],b:[.86,1.4,206,0,4,0],d:{storm:[.42,.66],rain:[.42,.5],water:[6.2,6.2],land:s=>Ai(16,124,Ei(s,.02,.84)),sea:[1.1,1]},m:{wind:.24}},{n:"Only those in the ark remain",gap:1.2,k:"left",v:[21,22],a:[-1.05,1.24,230,0,0,0],b:[-.86,1.14,330,0,0,0],d:{storm:[.8,.74],rain:[.5,.3],water:[6.2,6.2],land:[150,150],sea:[1,.8]},m:{wind:.2}},{k:"left",v:["23a"],a:[2.32,1.5,60,0,9,210],b:[2.1,1.47,60,0,11,210],d:{storm:[.78,.72],rain:[.32,.15],water:[6.2,6.2],land:[150,150],sea:[.8,.7]},m:{wind:.18}},{in:[2,[-9.6,.5,3.2,-.05],[-12.6,.1,3.12,-.06]],v:["23b"],m:{hold:.22},d:{},an:.35},{k:"left",v:[24],tail:4,a:[.94,1.42,150,2,6,0],b:[1.02,1.34,215,2,4,0],d:{storm:[.55,.42],rain:[0,0],water:[6.2,6.2],land:[150,150],sea:[.7,.5]},m:{wind:.14}}],Vn=[],si=[],ny=[],qi=.6;{let s=null;for(let e of ty){let t={...e,t0:qi},n=1;e.n&&(qi+=e.gap??1.2,s=null);for(let i of e.v){let r=parseInt(i),a=String(i).slice(String(r).length),o=rp[r].split("|"),c=null;o.forEach((l,h)=>{if(a==="a"&&h>2||a==="b"&&h<3)return;let d=r<=4&&!(r===1&&!h)?"G":"N",f=(d==="G"?sp:ip)[r],u=f[h],g=f[h+1];s?.who!==d&&(s&&(qi=s.t1+.12),s={who:d,a0:u-.12,t0:qi},ny.push(s));let x=s.t0+u-s.a0;n&&!e.n&&(t.t0=Math.max(si.at(-1).c1+.05,x-.3),si.at(-1).t1=t.t0),n=0,c?.who!==d&&(c={v:r,who:d,t0:x,c:[]},Vn.push(c)),c.c.push({t:x,s:l}),c.t1=x+g-u,t.c1=c.t1,s.a1=g+.2,s.t1=s.t0+s.a1-s.a0,qi=s.t1})}qi+=e.tail??0,t.t1=qi,si.push(t)}}var dn=qi,Xi=si.map((s,e)=>s.n?{n:s.n,t:s.t0}:0).filter(Boolean);var xd=class{constructor(e,t){this.url=e,this.ctx=t,this.want=null}load(){if(this.buf||this.busy)return;this.err=null;let e=performance.now(),t=this.n=(this.n||0)+1;this.busy=1,fetch(this.url).then(n=>{if(!n.ok)throw new Error("site");return n.arrayBuffer()}).then(n=>{t===this.n&&(this.buf=n,this.took=performance.now()-e,this.src=URL.createObjectURL(new Blob([n],{type:"audio/mpeg"})))},n=>{t===this.n&&(this.err=n.message==="site"?"site":"net")}).then(()=>{t===this.n&&(this.busy=0,this.want!==null&&this.src&&this.begin())})}play(e){if(this.stop(),this.want=e,this.dead=0,this.w0=performance.now(),this.err&&this.load(),this.a||=new Audio,this.web){this.dec&&this.other();return}this.src?this.begin():(this.a.src=iy,this.a.loop=!0,this.a.play().catch(()=>{})),this.load()}begin(){if(this.web){this.other();return}let e=this.a;this.t0=performance.now(),e.src!==this.src&&(e.loop=!1,e.src=this.src),e.muted=!1,e.volume=1,this.at0(),e.play().then(()=>{this.no=0},t=>{t?.name==="NotAllowedError"&&(this.no=1)})}at0(){let e=this.a;if(Math.abs(e.currentTime-this.want)>.05)try{e.currentTime=this.want}catch{}}other(){let e=this.ctx();if(this.web=1,this.a?.pause(),!e){this.dead=1;return}if(e.state!=="running"){let n=this.wk=(this.wk||0)+1;e.resume().then(()=>{n===this.wk&&this.want!==null&&(e.state==="running"?this.other():this.dead=1)},()=>{this.dead=1});return}if(!this.dec){this.decing||(this.decing=1,e.decodeAudioData(this.buf.slice(0),n=>{this.dec=n,this.want!==null&&this.other()},()=>{this.dead=1}));return}this.node?.stop();let t=this.node=e.createBufferSource();t.buffer=this.dec,t.connect(e.destination),this.c0=e.currentTime-this.want,t.start(0,Math.max(0,this.want)),this.want=null,this.on=1,this.heard??=performance.now()-this.w0}at(){let e=this.a,t=performance.now();if(this.err||this.dead)return-1;if(this.web)return this.on?this.ctx().state==="running"?this.ctx().currentTime-this.c0:-2:null;if(!this.on&&this.want===null||!this.src||e.src!==this.src)return null;if(this.on)return e.ended?1e6:e.paused?-2:e.currentTime;if(e.error||this.no||t-this.t0>2e3)return this.why=e.error?"file":this.no?"tap":"still",this.other(),null;if(e.readyState>=1&&!e.seeking){if(Math.abs(e.currentTime-this.want)>1.5)this.at0();else if(!e.paused&&e.currentTime>this.want+.02)return this.on=1,this.want=null,this.heard??=t-this.w0,e.currentTime}return null}get here(){return!!this.src}stop(){this.a?.pause();try{this.node?.stop()}catch{}this.node=null,this.want=null,this.on=0}tell(){let e=n=>(n/1e3).toFixed(1).replace(".0","")+" seconds",t=[];return this.err?this.err==="site"?"The site didn\u2019t give the file.":"The file didn\u2019t come: no connection, or it broke off.":(t.push(this.src?`The file came in ${e(this.took)}.`:"The file hadn\u2019t come yet."),this.why&&t.push({file:"The player couldn\u2019t play it.",tap:"The phone didn\u2019t let the player start.",still:"The player didn\u2019t move."}[this.why]+(this.dead?" The second way failed too.":this.heard?" The second way did.":"")),this.heard&&t.push(`The voice was playing after ${e(this.heard)}.`),t.join(" "))}drop(){this.stop(),this.heard=this.why=void 0,this.a&&(this.a.removeAttribute("src"),this.a.load(),this.a=null),this.no=this.dead=this.web=0}},iy="data:audio/wav;base64,"+btoa("RIFFD\0\0WAVEfmt \0\0\0\0\0@\0\0@\0\0\0\b\0data \0\0"+"\x80".repeat(800)),el=class{constructor(e,t,n){this.V=e,this.h=t,this.T=0,this.on=0,this.play=0,this.voice=n?1:0,this.rd=n?new xd(n,()=>e.sound.c):null,this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,e.x.push(this)}open(e=0){this.keep={mode:this.V.mode},this.on=1,this.T=e,this.i=-1,this.l=-1,this.V.pv="first",this.shot(1),this.V.dirty=1}close(){if(this.on){this.pause(),this.on=0,this.rd?.drop(),this.day();for(let e of this.V.story.fams||[])e.visible=!1;this.V.vis(),this.V.lift=0,this.V.sound.film=null,this.jets&&(this.jets.visible=!1),this.l=-1}}start(){this.T>=dn-.1&&(this.T=0),this.play=1,this.now=0,this.fresh(),this.V.dirty=1}pause(){this.play=0,this.rd&&(this.notes(),this.rd.stop()),this.h.wait?.(0)}fresh(){this.late=0,this.wt=0,this.play&&this.voice&&this.rd.play(this.T)}notes(){this.rd?.a&&(this.said=this.rd.tell())}seek(e){let t=this.play,n=0;Vn.forEach((r,a)=>{Math.abs(r.t0-e)<Math.abs(Vn[n].t0-e)&&(n=a)});let i=si.find(r=>Math.abs(r.t0-e)<1.5);this.T=e<2?0:i?i.t0:Vn[n].t0-.1,this.fresh(),this.l=-1,this.shot(1),this.h.time(this.T),this.V.dirty=1,t||this.words()}skip(e){let t=e>0?Vn.find(n=>n.t0>this.T+.3):[...Vn].reverse().find(n=>n.t0<this.T-1.2);this.seek(t?t.t0:e>0?dn-1:0)}setVoice(e){this.voice=e&&this.rd?1:0,this.rd?.stop(),this.h.wait?.(0),this.fresh()}shot(e){let t=si.findIndex(r=>this.T<r.t1),n=si[t<0?si.length-1:t];if(n===this.s&&!e)return n;let i=this.V;return this.s=n,this.i=t,i.eo=i.ei=void 0,this.day(),n.in?(i.story.off(),i.pv="first",i.go(n.in[0],...n.in[1]),i.ex=1,this.home()):(i.mode!=="story"&&i.setMode("story"),i.story.on(n.k,1),i.far=500),i.ex=1,n}words(){let e=Vn.find(n=>this.T>=n.t0-.06&&this.T<n.t1+.3);if(!e)return this.h.caption("",null);let t=e.c[0];for(let n of e.c)this.T>=n.t-.06&&(t=n);this.h.caption(t.s,e)}step(e){if(!this.on)return;let t=this.V,n=performance.now();this.fake||(e=Math.min(.5,(n-(this.now||n))/1e3),this.now=n),this.play&&(this.voice?this.speak(e):this.T+=e,this.T>=dn&&(this.T=dn,this.play=0,this.notes(),this.rd?.stop(),this.h.end()));let i=this.shot(),r=Math.max(0,Math.min(1,(this.T-i.t0)/(i.t1-i.t0))),a=this.still?.55:ap(r);this.h.time(this.T),this.words(),t.dirty=1;let o=Math.min((this.T-i.t0)/(i.n?.9:.35),(i.t1-this.T)/(i.tail?2.6:.4));if(this.h.fade(1-bd(o)),this.h.part(i.n&&this.T-i.t0<Math.min(4,(i.gap??1.2)+1.6)?i.n:""),i.in){let[,c,l]=i.in,h=t.w;h.x=Ai(c[0],l[0],a),h.y=Ai(c[1],l[1],a),h.yaw=Ai(c[2],l[2],a),h.pit=Ai(c[3],l[3],a),t.lift=t.cv.clientHeight*.05}else{let c=t.orb,l=i.a.map((f,u)=>Ai(f,i.b[u],a)),h=t.asp>1.1?.8:1;c.th=l[0],c.ph=l[1],c.r=l[2]*h,c.t.set(l[3],l[4],l[5]),Object.assign(t.orbT,{th:c.th,ph:c.ph,r:c.r}),t.orbT.t.copy(c.t),t.lift=t.cv.clientHeight*.1;let d=t.story.v;for(let f in i.d){let u=i.d[f];d[f]=typeof u=="function"?u(r):Ai(u[0],u[1],r)}d.door=i.door?Ei(r,...i.door):t.story.s.door,i.fam&&this.walk(r*(i.t1-i.t0)),t.story.herd?.forEach(f=>f.visible=!!t.story.s.herd&&!i.noah),i.noah&&this.stand(r),this.water(i,r),t.story.apply()}this.mixer(i,r,e)}speak(e){let t=this.rd,n=t.at();if(this.late){if(this.T+=e,n===-1)return this.lose();let i=Vn.find(r=>this.T>=r.t0-.15&&this.T<r.t0+.1);t.here&&i&&this.late!==i&&(this.late=0,this.wt=0,t.play(this.T),this.h.late?.(0));return}n===null?(this.wt+=e,this.wt>.8&&this.h.wait?.(1),this.wt>5&&(t.stop(),this.notes(),this.late=Vn.find(i=>this.T<i.t0+.1&&this.T>i.t0-.2)||1,this.wt=0,this.h.wait?.(0),this.h.late?.(1))):n===-1?this.lose():n===-2?(this.pause(),this.h.stopped?.()):(this.wt=0,this.h.wait?.(0),this.T+=e,n<dn&&(this.T+=Math.abs(n-this.T)>.4?n-this.T:(n-this.T)*Math.min(1,e*5)))}lose(){this.notes(),this.rd.stop(),this.voice=0,this.late=0,this.h.wait?.(0),this.h.novoice?.()}day(){for(let e of this.V.story.fams||[]){let t=e.geometry.attributes.iD;for(let n=0;n<e.count;n++)t.array.set([1,1,0,0],n*4);t.needsUpdate=!0}}home(){let e=this.V,t=e.story,n=e.m.nav.F[2],i={noah:[[-18.6,.15,.05]],nwife:[[-18.9,-.75,.2]],shem:[[-19.5,1.25,-.25]],swife:[[-20.3,1.95,-.35]],ham:[[-19.9,-1.75,.3]],hwife:[[-20.7,-2.3,.4]],japheth:[[-20.6,.55,-.1]],jwife:[[-20.9,-.55,.1]]};for(let r of e.m.life||[])r.userData.who&&(r.visible=!1);for(let r of t.fams||[]){let a=r.geometry.attributes.iD;for(let o=0;o<r.count;o++)a.array.set([.17,0,0,0],o*4);a.needsUpdate=!0,t.L.set(r,r.userData.n,ii[r.userData.n].map(o=>[i[o][0][0],i[o][0][1],n,i[o][0][2],1,1])),r.visible=!0}}stand(e){let t=this.V.story;for(let n of t.fams||[])n.userData.n==="noah"&&t.L.set(n,"noah",[[7.9,-32.4,-.88,-1.32+.1*Math.sin(e*3),1,1,0,0]])}walk(e){let t=this.V,n=t.story,i=t.m.nav.out,r=t.m.nav.HB;if(!n.fams)return;let a={noah:[[0,-1]],nwife:[[0,1]],shem:[[1,-1]],swife:[[1,1]],ham:[[2,-1]],hwife:[[2,1]],japheth:[[3,-1]],jwife:[[3,1]]};n.L.t.value=this.still?0:e;for(let o of n.fams){let c=o.userData.n,l=o.geometry.attributes.iD,h=ii[c].map((d,f)=>{let[u,g]=a[d][0],x=8.6+u*2.5+(g>0?.5:0)-e*.92,m=-r+1-x,p=m>i.y0,b=p?Math.min(i.z1,i.z0+(m-i.y0)/(i.y1-i.y0)*(i.z1-i.z0)):i.z0,M=this.still?0:Math.abs(Math.sin(e*2.6+u*1.7+g))*.035;return l.array[f*4+2]=.5,l.array[f*4+3]=5.2,[g*.72,m,b+M,Math.PI/2+Math.sin(e*1.3+u*2+g)*.06,x<.4?.001:1,1]});l.needsUpdate=!0,n.L.set(o,c,h)}}water(e,t){if(!e.jets){this.jets&&(this.jets.visible=!1);return}let n=this.V;if(!this.jets){let r=this.jets=new pt,a=this.ju={t:{value:0},a:{value:0},amb:n.u.amb};for(let[o,c,l]of[[-40,34,1],[26,46,1.25],[58,26,.9],[-14,62,1.1],[74,60,1.3],[8,30,.6],[46,27,.8],[-22,27,.7],[90,24,1],[6,80,1.2]]){let h=new Ze(new En(9,15).translate(0,7.5,0),new xt({transparent:!0,depthWrite:!1,side:Tt,uniforms:{...a,sd:{value:o}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,a,sd;uniform vec3 amb;varying vec2 u;float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
 void main(){float x=u.x*2.-1.,y=u.y/max(a,.02);if(y>1.)discard;float w=.10+.55*y*y,core=smoothstep(w,w*.2,abs(x)),n=vn(vec2(x*7.+sd,y*7.-t*5.))*.55+vn(vec2(x*19.+sd,y*21.-t*9.))*.45;float foot=smoothstep(.95,.1,abs(x))*smoothstep(.13,0.,y);float al=(core*smoothstep(.18+.45*y,.75,n+.2)*(1.-y*y)+foot*n*.8)*min(a*3.,1.)*.9;gl_FragColor=vec4(vec3(.80,.86,.90)*amb*(.75+.35*n),al);}`}));h.position.set(o,-.9,c),h.scale.setScalar(l),h.frustumCulled=!1,h.renderOrder=4,h.userData.u=h.material.uniforms,r.add(h)}n.scene.add(r)}this.jets.visible=!0;let i=e.jets[0]<0?1:Ei(t,...e.jets);this.ju.t.value+=this.play&&!this.still?.016:0;for(let r of this.jets.children)r.userData.u.t.value=this.ju.t.value,r.userData.u.a.value=i,r.rotation.y=n.orb.th}mixer(e,t,n){let i=this.V.sound,r=this.V.story.v,a=Vn.find(f=>this.T>=f.t0&&this.T<f.t1),o=this.voice&&a?a.who==="G"?.26:.34:1,c=e.in?0:e.d.rain?r.rain:0,l=e.in?0:e.d.sea?.12+.3*Math.min(1,r.sea):0,h=this.play?o:0;if(i.film={hiss:(c*.17+(e.in?.035:0))*h,pour:(c*.19+(e.jets?(e.jets[0]<0?1:Ei(t,...e.jets))*.15:0)+(e.in?.05:0))*h,sea:l*h,wind:(e.m.wind||0)*h,hold:(e.m.hold||0)*h},!this.play||!i.is||!i.c)return;let d=(f,u,g)=>{let x=si.indexOf(e)+f;t>=u&&(this.done||={})[x]!==this.run&&(this.done[x]=this.run,t<u+.12&&g())};if(this.run??=1,e.door&&(d("d",e.door[0],()=>i.play(i.cr[3],.34*o,.62)),d("e",e.door[1]-.02,()=>i.fx("slam",.6))),e.jets&&e.jets[0]>0&&d("j",e.jets[0],()=>i.fx("burst",.34*o)),e.an&&(this.nx=(this.nx??1)-n,this.nx<=0)){let f=e.fam?["step"]:e.in?["sheep","dove"]:["sheep","ox","goat","dove","donkey"];i.fx(f[Math.random()*f.length|0],(e.in?.1:.16)*o*(e.fam?1.6:1),Math.random()*1.4-.7),this.nx=e.fam?.42:(1.4+Math.random()*2.6)/e.an**.5}(e.in||e.d.sea&&r.land>8)&&(this.ck=(this.ck??1.2)-n,this.ck<=0&&(i.play(i.cr[Math.random()*4|0],(e.in?.26:.18)*o,.7+Math.random()*.35,Math.random()-.5),this.ck=2+Math.random()*3))}};var sy={s:"Stall",p:"Pen",f:"Food stores",h:"Hay",c:"Cages",b:"Birds",m:"Noah\u2019s family",w:"Window"},ry={s:"st",p:"st",f:"fo",h:"fo",c:"ca",b:"ca",m:"fa",w:"fa"},op={ox:"Oxen",elephant:"Elephants",camel:"Camels",lion:"Lions",donkey:"Donkeys",sheep:"Sheep",goat:"Goats",stag:"Deer",dove:"Doves",raven:"Ravens"};function tl(s,e){if((s.pl||=[])[e])return s.pl[e];let t=s.more.rooms[e].map(i=>{let r=sy[i[3]];for(let a in op)if((s.more.put[a]||[]).some(o=>o[6]===e&&o[0]>i[0]&&o[0]<i[1]&&Math.sign(o[1])===i[2]&&Math.abs(o[1])>3.2)){r=op[a];break}return[...i,r]}).sort((i,r)=>i[2]-r[2]||i[0]-r[0]),n=[];for(let i of t){let r=n[n.length-1];r&&r[2]===i[2]&&r[4]===i[4]&&Math.abs(r[1]-i[0])<.3&&(i[3]==="m"&&r[1]-r[0]<8)?r[1]=i[1]:n.push([...i])}return s.pl[e]=n}var ay=(s,e,t)=>{let n=s.hb[e],i=(t+s.HL)/(2*s.HL)*120,r=Math.max(0,Math.min(119,Math.floor(i)));return n[r]+(n[r+1]-n[r])*Math.max(0,Math.min(1,i-r))};function vd(s,e,t,n,i){let r=s.nav,a=r.HX[e],o=11.4*2*t,c=(a*2+1.2)*n,l=p=>o/2-p*t,h=p=>c/2-p*n,d=p=>p.toFixed(1),f="",u="";for(let p=0;p<=60;p++){let b=-a+p/60*a*2,M=ay(r,e,b);f+=(p?"L":"M")+d(l(M))+" "+d(h(b)),u="L"+d(l(-M))+" "+d(h(b))+u}let g=`<path class="hl" d="${f}${u}Z"/>`,x="c"+e+(i?"b":"s");g=`<clipPath id="${x}"><path d="${f}${u}Z"/></clipPath>`+g+`<g clip-path="url(#${x})">`,tl(s,e).forEach((p,b)=>{let M=p[2]<0?l(-3.2):l(11.4),v=(11.4-3.2)*t,S=h(p[1]),T=(p[1]-p[0])*n;g+=`<g class="rm ${ry[p[3]]}" ${i?`data-i="${b}" role="button" tabindex="0" aria-label="${p[4]}, go there"`:""}><rect x="${d(M)}" y="${d(S)}" width="${d(v)}" height="${d(T)}"/>${i?`<text x="${d(p[2]<0?l(-3.2)+8:l(3.2)-8)}" y="${d(S+T/2+4.5)}" text-anchor="${p[2]<0?"start":"end"}">${p[4]}</text>`:""}</g>`});let m=(p,b,M)=>{let v=l(p.y1),S=(p.y1-p.y0)*t,T=h(p.x1),y=(p.x1-p.x0)*n;g+=`<g class="rp" ${i?`data-r="${M?1:-1}" role="button" tabindex="0" aria-label="${b}"`:""}><rect x="${d(v)}" y="${d(T)}" width="${d(S)}" height="${d(y)}"/>`;for(let w=1;w<y/(i?13:4);w++)g+=`<path d="M${d(v)} ${d(T+w*(i?13:4))}h${d(S)}"/>`;if(i){let w=v+S/2,P=Math.max(62,w);g+=`<rect class="lb" x="${d(P-58)}" y="${d(T+y/2-21)}" width="116" height="42" rx="10"/><text x="${d(P)}" y="${d(T+y/2-4)}" text-anchor="middle">${b.split(",")[0]}</text><text x="${d(P)}" y="${d(T+y/2+14)}" text-anchor="middle">${b.split(", ")[1]}</text>`}g+="</g>"};return r.ramps.forEach((p,b)=>{b===e&&m(p,"Ramp up, to "+["middle deck","upper deck"][b],1),b===e-1&&m(p,"Ramp down, to "+["lower deck","middle deck"][b],0)}),g+="</g>",e===1&&(g+=`<g class="dr" ${i?'data-door="1" role="button" tabindex="0" aria-label="Door, go there"':""}><rect x="${d(l(-10.6))}" y="${d(h(2.2))}" width="${d(t*.9)}" height="${d(4.4*n)}"/>${i?`<rect x="${d(l(-3.2))}" y="${d(h(4.5))}" width="${d(7.2*t)}" height="${d(9*n)}" fill="transparent" stroke="none"/><text x="${d(l(-3.2)+8)}" y="${d(h(0)+5)}">Door</text>`:""}</g>`),i&&(g+=`<text class="ai" x="${d(o/2)}" y="${d(h(a-4))}" text-anchor="middle">Walkway</text>`),{s:g,W:o,H:c,X:l,Y:h}}var yd='<circle r="9" class="m0"/><path class="m1" d="M0-6.4 4.4 5 0 2.4-4.4 5Z"/>';var oy=s=>{let e=document.createElement("template");return e.innerHTML=s.trim(),e.content.firstChild},un=s=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,an={film:un('<path d="M8 5.500v13l11-6.500Z" fill="currentColor"/>'),pause:un('<path d="M8.500 6v12M15.500 6v12" stroke-width="3.4"/>'),cc:un('<rect x="3" y="5.500" width="18" height="13" rx="3"/><path d="M10.500 10.500c-.6-.6-3-.8-3 1.500s2.400 2.100 3 1.500M16.500 10.500c-.6-.6-3-.8-3 1.500s2.400 2.100 3 1.500"/>'),out:un('<path d="M3 9.5 14 6l7 2.5v8L10 19l-7-2.5Z"/><path d="M3 9.5 10 12v7M10 12l11-3.500"/>'),cut:un('<path d="M3 5.500h18v13H3ZM3 10h18M3 14.300h18M9 5.500V10M15 10v4.300M9 14.300v4.200"/>'),walk:un('<circle cx="12.500" cy="4.500" r="2"/><path d="m8 21 2.500-6 .5-6 4 2.500 3 .5M13.500 14.500 15.500 21M7.500 12l.8-2.500L11 9"/>'),story:un('<path d="M12 6.500C10 5 7 4.500 3.500 4.500v13.500c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500ZM12 6.500V20"/>'),first:un('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>'),third:un('<circle cx="12" cy="6" r="3"/><path d="M6.5 20.5c0-5 2.2-8 5.5-8s5.5 3 5.5 8Z"/>'),top:un('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M6.5 9h4M17.5 9h-3M6.5 15h3M17.5 15h-4"/>'),on:un('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'),off:un('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>'),cmp:un('<path d="M3 20.5h18M5.5 20.5v-8h4v8M14.5 20.5v-14l2-3 2 3v14"/>'),reset:un('<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4.5V9h4.5"/>')},cy=[["first","First person"],["third","Third person"],["top","Top view"]],ly=[["out","Outside"],["cut","Cutaway"],["walk","Walk"],["story","Story"]],wr=["Lower deck","Middle deck","Upper deck"],cp='<svg class="ak-ar" viewBox="0 0 112 112" aria-hidden="true"><path d="m50 13 6-6 6 6M50 99l6 6 6-6M13 50l-6 6 6 6M99 50l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';function lp(s,e){let t=oy(`<div class="ak"><canvas class="ak-c" tabindex="0" aria-label="3D model of Noah\u2019s ark"></canvas>
   <div class="ak-pad" data-p="walk" aria-hidden="true">${cp}<i>Walk</i></div><div class="ak-pad ak-look" data-p="look" aria-hidden="true">${cp}<i>Look</i></div>
   ${e.switch?'<div class="ak-seg ak-sw" role="group" aria-label="Shape of the ark"><button type="button" data-s="box">Box</button><button type="button" data-s="ship">Ship</button></div>':""}
   <div class="ak-side"><button type="button" class="ak-rb ak-md" aria-haspopup="menu" aria-expanded="false" aria-label="Story. Change the view"><b>${an.story}</b>Story</button><button type="button" class="ak-rb ak-vb" aria-haspopup="menu" aria-expanded="false"><b>${an.first}</b>View</button><button type="button" class="ak-rb ak-rs"><b>${an.reset}</b>Reset</button><button type="button" class="ak-rb ak-snd" aria-pressed="false"><b>${an.off}</b>Sound</button><button type="button" class="ak-rb ak-fb" hidden><b>${an.film}</b>Film</button><button type="button" class="ak-rb ak-cp"><b>${an.cmp}</b>Size</button>
    <div class="ak-pop" role="menu" aria-label="View" hidden>${cy.map(C=>`<button type="button" role="menuitemradio" data-pv="${C[0]}">${an[C[0]]}${C[1]}</button>`).join("")}</div></div>
   <div class="ak-pop ak-mp" role="menu" aria-label="Change the view" hidden>${ly.map(C=>`<button type="button" role="menuitemradio" data-md="${C[0]}">${an[C[0]]}${C[1]}</button>`).join("")}</div>
   <button type="button" class="ak-mm" aria-label="Map of this deck"><svg viewBox="0 0 72 104" aria-hidden="true"></svg><span>Map</span></button>
   <div class="ak-tb" aria-hidden="true" hidden></div><section class="ak-st" aria-label="The flood, stop by stop" hidden><span class="ak-g"></span><div class="ak-sth"><button type="button" class="ak-pv" aria-label="Stop before">\u2039</button><button type="button" class="ak-all" aria-haspopup="dialog"><h3></h3><small></small></button><button type="button" class="ak-nx" aria-label="Next stop">\u203A</button></div><div class="ak-tl"><div class="ak-dots" aria-hidden="true"></div><input type="range" min="1" step="1" aria-label="Timeline of the flood"></div><span class="ak-sr" aria-live="polite"></span></section>
   <div class="ak-lb" aria-hidden="true"></div><div class="ak-cb" hidden><div class="ak-seg ak-hw" role="group" aria-label="Compare"><button type="button" data-w="0">Height</button><button type="button" data-w="1">Width</button></div><button type="button" class="ak-ch ak-cn"></button><button type="button" class="ak-ch ak-ce" aria-pressed="false">On its end</button><button type="button" class="ak-ch ak-cx" aria-label="Stop comparing">\xD7</button></div>
   <div class="ak-tip${e.switch?" lo":""}" role="status" hidden></div>
   <div class="ak-b"><div class="ak-row" role="group" aria-label="Go to"></div><div class="ak-seg" role="group" aria-label="Mode"><button type="button" data-m="out">Outside</button><button type="button" data-m="cut">Cutaway</button><button type="button" data-m="walk">Walk</button><button type="button" data-m="story">Story</button></div></div>
   <div class="ak-fm" role="region" aria-label="The flood, a short film" hidden><div class="fm-fade"></div><p class="fm-part"></p><p class="fm-cc" hidden></p><div class="fm-top"><button type="button" class="ak-ch fm-x" aria-label="Leave the film">\xD7</button><span></span><button type="button" class="ak-ch fm-c" aria-pressed="true">Captions</button><button type="button" class="ak-ch fm-v" aria-pressed="true">Voice</button></div><p class="fm-wt" role="status"></p><div class="fm-end" hidden><h3>The flood</h3><p>Genesis 7:1\u20134 and 7:11\u201324</p><p class="fm-cr"></p><button type="button" class="ak-ch fm-ag">Play again</button><button type="button" class="ak-ch fm-bk">Back to the story</button></div><div class="fm-ctl"><button type="button" class="fm-p" aria-label="Play">${an.film}</button><div class="fm-bar"><div class="fm-tr" aria-hidden="true"></div><input type="range" min="0" step="1" aria-label="Place in the film"></div><span class="fm-t"></span></div></div>
   <div class="ak-ld"><span role="status">Loading the ark</span><div><i></i></div><button type="button" class="ak-ch" hidden>Try again</button></div><section class="ak-sh" hidden aria-label="Part of the ark"><span class="ak-g"></span><div class="ak-in"></div></section></div>`);s.appendChild(t);let n=C=>t.querySelector(C),i=(C,_)=>t.querySelectorAll(C).forEach(_),r=n(".ak-tip"),a=n(".ak-row"),o=n(".ak-sh"),c=n(".ak-ld"),l=n(".ak-vb"),h=n(".ak-lb"),d=n(".ak-pop"),f,u=(C,_=3800)=>{r.textContent=C,r.hidden=!1,clearTimeout(f),_&&(f=setTimeout(()=>r.hidden=!0,_))},g=async(C,_)=>{let A=await fetch(e.file?e.file(C):e.base+"out/"+C+".glb");if(!A.ok)throw new Error("file "+A.status);let H=e.sizes?.[C]||5e6;if(!A.body)return A.arrayBuffer();let D=A.body.getReader(),O=[],ae=0;for(;;){let{done:me,value:be}=await D.read();if(me)break;O.push(be),ae+=be.length,n(".ak-ld i").style.width=Math.min(100,ae/H*100)+"%"}let ue=new Uint8Array(ae),re=0;for(let me of O)ue.set(me,re),re+=me.length;if(ue[0]!==31||ue[1]!==139)return ue.buffer;if(typeof DecompressionStream>"u")throw new Error("old browser");return new Response(new Blob([ue]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},x={"-1":[0,-40.5,Math.PI/2,.06],0:[-11,0,0,-.03],1:[0,-8.6,Math.PI/2,-.03],2:[-20,0,Math.PI,-.02]};a.innerHTML=[["Door",-1],["Lower",0],["Middle",1],["Upper",2]].map(([C,_])=>`<button type="button" class="ak-ch" data-d="${_}">${C}</button>`).join("");let m=C=>a.querySelectorAll("button").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.d===C)),p=n(".ak-fm"),b=p.querySelector(".fm-c"),M=p.querySelector(".fm-v"),v=p.querySelector(".fm-p"),S=p.querySelector("input"),T=p.querySelector(".fm-t"),y=p.querySelector(".fm-cc"),w=C=>Math.floor(C/60)+":"+String(Math.floor(C%60)).padStart(2,"0"),P,R=1,k=e.voice?1:0,U,B=0,L="";S.max=Math.floor(dn),p.querySelector(".fm-tr").innerHTML=Xi.map((C,_)=>`<i style="flex:${((Xi[_+1]?.t??dn)-C.t).toFixed(1)}"><b></b></i>`).join("");function V(C,_){let A=R&&C?_.v+C:"";A!==L&&(L=A,y.hidden=!A,A&&(y.innerHTML=`<small>Genesis 7:${_.v}${_.who==="G"?" \xB7 God":""}</small>${C}`))}function j(C){et||(S.value=C);let _=w(C)+" / "+w(dn);T.textContent!==_&&(T.textContent=_,S.setAttribute("aria-valuetext",`${w(C)} of ${w(dn)}. ${[...Xi].reverse().find(A=>C>=A.t)?.n||Xi[0].n}`)),p.querySelectorAll(".fm-tr b").forEach((A,H)=>{let D=Xi[H].t,O=Xi[H+1]?.t??dn;A.style.width=Math.max(0,Math.min(1,(C-(H?D:0))/(O-(H?D:0))))*100+"%"})}let q="";function se(C){if(C===q)return;let _=p.querySelector(".fm-part");q=C,C&&(_.textContent=C),_.classList.toggle("on",!!C)}let X=()=>{p.classList.remove("hush"),clearTimeout(U),P.play&&(U=setTimeout(()=>{p.querySelector(".fm-ctl :focus-visible,.fm-top :focus-visible")||p.classList.add("hush")},3200))},$=()=>{v.innerHTML=P.play?an.pause:an.film,v.setAttribute("aria-label",P.play?"Pause":"Play"),X()},te=0,Re;function Ae(C,_,A){te=_?1:0,clearTimeout(Re);let H=p.querySelector(".fm-wt");C&&H.textContent!==C&&(H.textContent=C),p.classList.toggle("wait",!!C),A&&(Re=setTimeout(()=>Ae(""),A))}function K(C){if(C&&e.hush?.(),p.querySelector(".fm-end").hidden=!0,C){P.run=(P.run||0)+1,G.sound.set(!0);try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Ae(""),P.start()}else P.pause();$()}function ge(){G.sound.film=null,G.sound.set(!1),p.querySelector(".fm-end").hidden=!1,V("",null),$()}function we(C){ce(),We(),B=G.sound.is,r.hidden=!0,p.hidden=!1,t.classList.add("fmo"),P.said=null,P.open(+C||0),p.querySelector(".fm-cr").textContent=e.voice?Me:"",K(1),setTimeout(()=>v.focus({preventScroll:!0}),60)}function De(){if(!p.hidden){P.close(),clearTimeout(U),p.hidden=!0,t.classList.remove("fmo");try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}G.sound.set(B),ie="story",G.eo=G.ei=void 0,tt(),de(Le,1)}}let Me="BSB audio recordings, public domain, from openbible.com, joined for this film. Read by Barry Hays, with God\u2019s words read by Bob Souer.";function Oe(){P.rd?.load(),Z(`<div class="ak-hd"><h3>The flood, a short film</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><p>Genesis 7:11\u201324, every word of the Berean Standard Bible, in ${Math.round(dn/60)} minutes. It opens with God speaking to Noah in 7:1\u20134.</p><p class="ak-bt fm-go"><button type="button" class="ak-rd fm-st">${an.film} Play the film</button></p><p>The voice is one small file, 1.4 MB. Once it is on this phone, the film also plays with no signal. Captions and voice can be turned off.</p>${e.tune?'<div class="fm-tune"></div>':""}<p class="ak-no"><b>Not in the text:</b> how the fountains of the great deep looked, how the family walked, the order they went in, and every sound but the reading.</p><p class="ak-no fm-crd">${e.voice?Me:""}</p>`),o.classList.remove("map"),n(".fm-st").onclick=()=>we(0),e.tune&&Qe()}let ht=null;function Ge(C,_){if(ht)return ht();let A=new Audio,H=performance.now(),D=ue=>{clearInterval(ae),A.pause(),A.removeAttribute("src"),A.load(),ht=null,ue&&(_.textContent=ue),C.textContent="Try the voice"},O=0;ht=()=>D(),C.textContent="Stop",_.textContent="Starting\u2026";try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}A.onerror=()=>D("The player couldn\u2019t play the file."),A.src=P.rd.src||e.voice,A.play().catch(ue=>{ue?.name==="NotAllowedError"&&D("The phone didn\u2019t let the sound start.")});let ae=setInterval(()=>{if(!o.contains(_)||o.hidden)return D();!O&&A.currentTime>.1&&(O=1,_.textContent="It is playing now. If you hear nothing, check the volume and the silent switch."),A.currentTime>14?D():!O&&performance.now()-H>2e4&&D("No sound after 20 seconds.")},100)}function Qe(){let C=n(".fm-tune");ht?.(),C.innerHTML=`${P.said?`<h4>What happened last time</h4><p>${P.said}</p>`:"<h4>For testing</h4>"}<div class="fm-rw"><button type="button" class="ak-ch fm-1v">Try the voice</button><p class="fm-1o" role="status"></p></div>`;let _=C.querySelector(".fm-1v");_.onclick=()=>Ge(_,C.querySelector(".fm-1o"))}let et=0;S.addEventListener("input",()=>{et=1,T.textContent=w(+S.value)+" / "+w(dn),X()}),S.addEventListener("change",()=>{et=0,p.querySelector(".fm-end").hidden=!0,P.run=(P.run||0)+1,P.seek(+S.value),$()}),S.addEventListener("keydown",C=>{let _={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[C.key];_&&(C.preventDefault(),p.querySelector(".fm-end").hidden=!0,P.run=(P.run||0)+1,P.skip(_),$())}),v.onclick=()=>K(!P.play),b.onclick=()=>{R=R?0:1,b.setAttribute("aria-pressed",!!R),L="?",X()},M.onclick=()=>{k=k?0:1,M.textContent="Voice",k&&!e.voice&&(k=0),P.setVoice(k),M.setAttribute("aria-pressed",!!k),X()},p.querySelector(".fm-x").onclick=p.querySelector(".fm-bk").onclick=De,p.querySelector(".fm-ag").onclick=()=>{P.T=0,P.shot(1),K(1)},p.addEventListener("click",C=>{C.target.closest("button,input,.fm-ctl")||(p.classList.contains("hush")?X():P.play&&(clearTimeout(U),p.classList.add("hush")))}),p.addEventListener("focusin",()=>P&&X()),p.addEventListener("keydown",C=>{C.key===" "&&C.target!==S&&!C.target.closest("button")&&(C.preventDefault(),K(!P.play)),C.key==="Escape"&&De()});let ne=()=>{document.hidden&&!p.hidden&&P.play&&K(0)};document.addEventListener("visibilitychange",ne);let G,ie="out",Te="first";try{G=new qc(n("canvas"),e.base,{keep:e.keep,dpr:e.dpr||2,get:g,ground:e.ground,home:()=>z(),onTouch:()=>We(),life:e.life,more:e.more,onDeck:C=>{m(C),In(1),u(C<0?"Outside":wr[C],1800)},onTap:C=>C?st(C.part):ce(),onSpot:C=>{if(!C)return u("Tap a spot inside the ark.");G.go(G.w.d,C.x,C.y,G.w.yaw,0),G.back3=Te==="third",G.face(),Ki(Te),u(wr[G.w.d],1800)}}),G.life=new Xc(G),G.story=new Kc(G,G.life),G.sound=new Qc(G),G.marks=new Jc(G),G.o.marks=e.marks,G.o.folk=e.folk,G.o.room=()=>{let C=t.getBoundingClientRect(),_=n(".ak-cb").getBoundingClientRect(),A=n(".ak-sw")?.getBoundingClientRect();return[(e.switch?A.bottom-C.top:12)+58,C.bottom-_.top+68,44,86]},G.o.dims=Sr,G.o.labels=(C,_)=>{h.innerHTML=C.map((A,H)=>`<span style="left:${(D=>Math.max(D,Math.min(t.clientWidth-D-(A[1]<178?76:0),H?1e4:_-D-6,A[0])))(16+A[2].length*3.7).toFixed(0)}px;top:${(H&&Math.abs(A[1]-C[0][1])<30&&Math.abs(A[0]-C[0][0])<110?C[0][1]+34:A[1]).toFixed(0)}px"><b>${A[2]}</b>${A[3]>=100?Math.round(A[3]):+A[3].toFixed(1)} m</span>`).join("")},G.x.push({place:()=>In()}),P=new el(G,{caption:V,time:j,part:se,fade:C=>{p.querySelector(".fm-fade").style.opacity=C.toFixed(3)},end:ge,wait:C=>{C?Ae("Loading the voice\u2026",1):te&&Ae("")},late:C=>Ae(C?"The voice is slow to load, so the captions go on. It will join in.":"",0,5e3),stopped:()=>$(),novoice:()=>{k=0,M.setAttribute("aria-pressed","false"),M.textContent=navigator.onLine===!1?"No signal":"No voice",Ae(navigator.onLine===!1?"There is no signal, so the captions go on.":"The voice didn\u2019t load, so the captions go on.",0,5e3),X()}},e.voice)}catch(C){return c.innerHTML="<span>This phone or browser can\u2019t show the 3D view.</span>",{back:()=>!1,dispose(){},ready:Promise.reject(C)}}let ce=()=>{o.hidden=!0,o.classList.remove("map"),delete o.dataset.v,G.lift=0,G.dirty=1,ie==="story"&&J()},Ve=n(".ak-md"),ke=n(".ak-mp"),We=()=>{ke.hidden=!0,Ve.setAttribute("aria-expanded","false"),d.hidden=!0,l.setAttribute("aria-expanded","false"),d.parentNode.style.zIndex=""};function st(C){let _=yr[C];if(!_)return ce();let A=_(G.shape);r.hidden=!0,n(".ak-in").innerHTML=`<div class="ak-hd"><h3>${A.t}</h3><span class="ak-pill${A.v.length?"":" no"}">${A.v.length?"In the text":"Not in the text"}</span><button type="button" class="ak-x" aria-label="Close">\xD7</button></div>`+A.v.map(D=>`<div class="ak-v"><b>Genesis ${D}</b><span>${vr[D]}</span></div>`).join("")+(A.d?`<p>${A.d}</p>`:"")+(A.v.length?`<p class="ak-no"><b>Not in the text:</b> ${A.n[0].toLowerCase()+A.n.slice(1)}</p>`:"")+(e.read&&A.v.length?`<button type="button" class="ak-rd">Read Genesis ${A.v[0].split(":")[0]}</button>`:""),o.hidden=!1,delete o.dataset.v,G.lift=o.offsetHeight*.42,G.dirty=1,n(".ak-x").onclick=ce;let H=n(".ak-rd");H&&(H.onclick=()=>e.read(A.v[0]))}function tt(){let C=ie==="walk",_=C&&G.pv!=="top";i(".ak-pad",A=>A.style.display=_?"":"none"),a.style.display=C?"":"none",l.style.display=C?"":"none",n(".ak-cp").style.display=ie==="out"&&!G.marks.m?"":"none",n(".ak-cb").hidden=!G.marks.m,n(".ak-rs").disabled=!1,n(".ak-mm").style.display=_?"":"none",n(".ak-st").hidden=ie!=="story",n(".ak-rs").style.display=ie==="story"?"none":"",r.classList.toggle("mm",_),r.style.transition=ie==="story"?"none":"",n(".ak-b").style.display=Ve.style.display="",n(".ak-b").hidden=ie==="story",Ve.hidden=n(".ak-fb").hidden=ie!=="story",i(".ak-mp button",A=>A.setAttribute("aria-checked",A.dataset.md===ie)),ie==="story"&&(r.hidden=!0),We(),i(".ak-b .ak-seg button",A=>A.setAttribute("aria-pressed",A.dataset.m===ie)),l.firstChild.innerHTML=an[G.pv],i(".ak-side .ak-pop button",A=>A.setAttribute("aria-checked",A.dataset.pv===G.pv)),i(".ak-row button",A=>A.style.display=A.dataset.d==="-1"&&G.pv==="top"?"none":"")}function z(){if(ie==="story")return;if(G.marks.m){Ft?G.marks.wide(kn):G.marks.on(kn,Wn);return}let C=G.asp<.8;Object.assign(G.orbT,ie==="cut"?C?{th:.78,ph:1.36,r:74}:{th:.3,ph:1.4,r:104}:C?{th:1.13,ph:1.44,r:126}:{th:.55,ph:1.475,r:128}),G.orbT.t.set(C&&ie==="cut"?10:C?6:2,C?3:8,0)}function _t(C){if(ce(),ie=C,Tr(),C==="story"){tt(),de(Le,1);return}G.story.off(),G.setMode(C),C==="walk"?ri(-1):(z(),u(C==="cut"?"One side is cut away to show all three decks.":"Drag to turn. Pinch to zoom. Tap a part to see its verse.")),tt()}let Le=0,ft=C=>`Genesis ${C.a}${C.b?"\u2013"+C.b.split(":")[1]:""}`,fe=Pn.length-1,mt=n(".ak-tl"),Fe=mt.querySelector("input"),He=n(".ak-tb");Fe.max=fe+1;let I=Pn.map((C,_)=>_+C.p*.55),E=I[fe],W=C=>I[C]/E*100;n(".ak-dots").innerHTML=Mr.map((C,_)=>{let A=Pn.map((H,D)=>H.p===_?D:-1).filter(H=>H>=0);return`<i class="ln" data-p="${_}" style="left:${W(A[0])}%;width:${W(A[A.length-1])-W(A[0])}%"></i>`}).join("")+Pn.map((C,_)=>`<i class="dt" style="left:${W(_)}%"></i>`).join("");let le=C=>`${C.a}${C.b?"\u2013"+C.b.split(":")[1]:""}`;function ee(C){let _=Pn[C];n(".ak-sth h3").textContent=_.t,n(".ak-sth small").innerHTML=`<span>Genesis ${le(_)}${_.w&&_.w.length<26?" \xB7":""}</span>`+(_.w?` <span>${_.w}</span>`:""),n(".ak-all").setAttribute("aria-label",`${_.t}. ${ft(_)}. ${_.w?_.w+". ":""}Open the verse`),i(".ak-dots .dt",(A,H)=>{A.className="dt"+(H<C?" on":H===C?" me":"")}),i(".ak-dots .ln",A=>A.classList.toggle("on",+A.dataset.p<=_.p)),Fe.value=C+1,Fe.setAttribute("aria-valuetext",`${C+1} of ${fe+1}. ${_.t}. ${_.w?_.w+". ":""}${Mr[_.p]}`),n(".ak-pv").disabled=!C,n(".ak-nx").disabled=C===fe}let xe=0;function de(C,_){Le=Math.max(0,Math.min(fe,C));let A=Pn[Le];G.story.on(A.k,_),ee(Le),J(),!o.hidden&&o.dataset.v&&ve(1),!xe&&ie==="story"&&o.hidden&&(xe=1,u("Tap the title for the verse. Slide along the dots to move through the story.",5200))}function J(){let C=t.getBoundingClientRect().bottom-n(".ak-st").getBoundingClientRect().top;G.lift=o.hidden?C*.5:o.offsetHeight*.5,G.dirty=1}let Z=C=>{n(".ak-in").innerHTML=C,o.hidden=!1,o.classList.add("map"),delete o.dataset.v,o.scrollTop=0,n(".ak-in").scrollTop=0,n(".ak-x").onclick=ce};function ve(){let C=Pn[Le];r.hidden=!0,Z(`<div class="ak-hd ak-vh"><button type="button" class="ak-pv2" aria-label="Stop before"${Le?"":" disabled"}>\u2039</button><div><h3>${C.t}</h3><small>${Mr[C.p]} \xB7 ${Le+1} of ${fe+1}</small></div><button type="button" class="ak-nx2" aria-label="Next stop"${Le<fe?"":" disabled"}>\u203A</button><button type="button" class="ak-x" aria-label="Close">\xD7</button></div>${C.w||C.i?`<p class="ak-w">${[C.w,C.i&&"Tap a person to see who it is"].filter(Boolean).join(". ")}</p>`:""}<p class="ak-v ak-fv"><b>${ft(C)}</b><span>${jf(C.a,C.b).map(A=>`<sup>${A.split(":")[1]}</sup>${vr[A]}`).join(" ")}</span></p><p class="ak-no"><b>Not in the text:</b> ${C.n}.</p><p class="ak-dh"><b>Details to notice</b></p><ul class="ak-ul">${C.d.map(A=>`<li>${A}</li>`).join("")}</ul><div class="ak-bt">${e.read?`<button type="button" class="ak-rd ak-r1">Read ${ft(C)}</button>`:""}${e.where&&C.k==="rest"?'<button type="button" class="ak-rd ak-wh">See the map</button>':""}<button type="button" class="ak-rd ak-als">All stops</button></div>`),o.dataset.v=1,o.classList.remove("map"),J();let _=(A,H)=>{let D=n(".ak-in "+A);D&&(D.onclick=H)};_(".ak-pv2",()=>de(Le-1)),_(".ak-nx2",()=>de(Le+1)),_(".ak-r1",()=>e.read(C.a)),_(".ak-als",N),_(".ak-wh",Se)}n(".ak-all").onclick=ve;function N(){Z(`<div class="ak-hd"><h3>The flood, Genesis 6:5 to 9:17</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div>${Mr.map((A,H)=>`<p class="ak-dh"><b>${A}</b></p><div class="ak-ls ak-sl">${Pn.map((D,O)=>D.p===H?`<button type="button" data-n="${O}" aria-pressed="${O===Le}"><i>${O+1}</i><span><b>${D.t}</b><small>${ft(D)}${D.w?" \xB7 "+D.w:""}</small></span></button>`:"").join("")}</div>`).join("")}`),i(".ak-sl button",A=>A.onclick=()=>{ce(),de(+A.dataset.n)});let C=n(".ak-sl [aria-pressed=true]"),_=n(".ak-in");_.scrollTop=Math.max(0,C.getBoundingClientRect().top-_.getBoundingClientRect().top-_.clientHeight*.4)}let Q=null,Y=0,ye,pe=C=>{let _=n(".ak-dots").getBoundingClientRect(),A=Math.max(0,Math.min(1,(C-_.left)/_.width))*E,H=0;for(let D=1;D<=fe;D++)Math.abs(I[D]-A)<Math.abs(I[H]-A)&&(H=D);return H},_e=C=>{let _=Pn[C],A=n(".ak-dots").getBoundingClientRect(),H=t.getBoundingClientRect();He.innerHTML=`<small>${Mr[_.p]} \xB7 ${C+1} of ${fe+1}</small><b>${_.t}</b>${_.w?`<span>${_.w}</span>`:""}`,He.hidden=!1;let D=He.offsetWidth/2,O=A.left-H.left+A.width*W(C)/100;He.style.left=Math.max(D+10,Math.min(H.width-D-10,O))+"px",He.style.bottom=H.bottom-n(".ak-st").getBoundingClientRect().top+10+"px",He.style.setProperty("--x",O+"px")},Ie=-1;mt.addEventListener("pointerdown",C=>{C.button||(Q=C.clientX,Y=0,Ie=Le,mt.setPointerCapture(C.pointerId),C.preventDefault())}),mt.addEventListener("pointermove",C=>{if(Q===null||!Y&&Math.abs(C.clientX-Q)<7)return;Y=1,r.hidden=!0;let _=pe(C.clientX);_e(_),_!==Ie&&(Ie=_,ee(_),mt.classList.add("dr"),navigator.vibrate?.(4),clearTimeout(ye),ye=setTimeout(()=>{Le!==Ie&&de(Ie)},220))});let $e=C=>{if(Q!==null){if(Q=null,mt.classList.remove("dr"),He.hidden=!0,clearTimeout(ye),C.type==="pointercancel"){ee(Le);return}Y?Le!==Ie&&de(Ie):N()}};mt.addEventListener("pointerup",$e),mt.addEventListener("pointercancel",$e),Fe.addEventListener("input",()=>de(+Fe.value-1)),Fe.addEventListener("keydown",C=>{(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),N())});let he=null;n(".ak-st").addEventListener("pointerdown",C=>{he=C.target.closest(".ak-tl")?null:C.clientY}),n(".ak-st").addEventListener("pointermove",C=>{he!==null&&he-C.clientY>26&&(he=null,Be=1,setTimeout(()=>Be=0,350),ve())});let Be=0;n(".ak-st").addEventListener("click",C=>{Be&&(C.stopPropagation(),C.preventDefault())},!0);let Je=()=>{let C=Pn[Le];n(".ak-sr").textContent=`${Le+1} of ${fe+1}. ${C.t}. ${C.w||""}`};n(".ak-pv").onclick=()=>{de(Le-1),Je()},n(".ak-nx").onclick=()=>{de(Le+1),Je()};async function Se(){let C=Le,_=await e.where();ie!=="story"||Le!==C||(n(".ak-in").innerHTML=`<div class="ak-hd"><h3>The mountains of Ararat</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><div class="ak-am">${_}</div><p class="ak-v"><b>Genesis 8:4</b><span>On the seventeenth day of the seventh month, the ark came to rest on the mountains of Ararat.</span></p><p>The verse names a mountain region, not one peak. Ararat is the same name as Urartu, a kingdom around Lake Van.</p><p class="ak-no"><b>Not in the text:</b> which mountain, and the way the ark drifted, so no route is drawn. Linking it to today\u2019s Mount Ararat is a later tradition. The shaded edge is approximate.</p>${e.credit?`<p class="ak-cr">${e.credit}</p>`:""}`,o.hidden=!1,delete o.dataset.v,o.scrollTop=0,n(".ak-in").scrollTop=0,n(".ak-x").onclick=ce)}let dt=-9,At;function In(C){if(ie!=="walk"||!G?.m?.more||G.pv==="top")return;let _=G.w,A=n(".ak-mm svg"),H=G.shape+(G.outside?1:_.d);(H!==dt||C)&&(dt=H,At=vd(G.m,G.outside?1:_.d,2.7,2.7),A.innerHTML=`<g class="mv">${At.s}</g><g class="me">${yd}</g>`),A.querySelector(".mv").setAttribute("transform",`translate(${(36-At.W/2).toFixed(1)} ${(52-At.Y(_.x)).toFixed(1)})`);let D=Math.max(8,Math.min(64,36-_.y*2.7));A.querySelector(".me").setAttribute("transform",`translate(${D.toFixed(1)} 52) rotate(${(-_.yaw*57.2958).toFixed(1)}) scale(.82)`)}function Ss(C){if(!G.m.more)return;let _=G.w,A=G.outside?-1:_.d;C??=Math.max(0,A<0?1:A),We(),r.hidden=!0;let H=Math.min(t.clientWidth,640)-40,D=vd(G.m,C,H/22.8,9.9,1),O=A===C?`<g class="me" transform="translate(${D.X(_.y).toFixed(1)} ${D.Y(_.x).toFixed(1)}) rotate(${(-_.yaw*57.2958).toFixed(1)}) scale(1.45)">${yd}</g>`:"",ae=()=>{if(A<0)return"You are outside, by the ramp to the door.";let be=tl(G.m,_.d).map(Ce=>[Ce,Math.max(0,Ce[0]-_.x,_.x-Ce[1])+(Math.sign(_.y||1)===Ce[2]?0:1)]).sort((Ce,qe)=>Ce[1]-qe[1])[0];return`You are on the ${wr[_.d].toLowerCase()}${_.d===1&&Math.abs(_.x)<4?", by the door":be?", by "+({Stall:"an empty stall",Pen:"an empty pen",Window:"the window"}[be[0][4]]||(/^Noah/.test(be[0][4])?be[0][4]:"the "+be[0][4].toLowerCase())):""}.`};n(".ak-in").innerHTML=`<div class="ak-mh"><div class="ak-hd"><h3>Map of the ark</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><p class="ak-you">${ae()} Tap a place to go there.</p><div class="ak-seg ak-dk" role="group" aria-label="Deck">${["Lower","Middle","Upper"].map((be,Ce)=>`<button type="button" data-k="${Ce}" aria-pressed="${Ce===C}">${be}</button>`).join("")}</div></div><svg class="ak-plan" width="${D.W.toFixed(0)}" height="${D.H.toFixed(0)}" viewBox="0 0 ${D.W.toFixed(1)} ${D.H.toFixed(1)}">${D.s}${O}</svg><p class="ak-no"><b>Not in the text:</b> this layout. Genesis 6:14 and 6:16 mention rooms and three decks, not where each room was.</p>`,o.hidden=!1,o.classList.add("map"),G.lift=0,n(".ak-x").onclick=ce;let ue=n(".ak-in");ue.scrollTop=A===C?Math.max(0,n(".ak-plan").getBoundingClientRect().top-ue.getBoundingClientRect().top+D.Y(_.x)-ue.clientHeight*.58):C===1?Math.max(0,D.H/2-ue.clientHeight*.3):0,i(".ak-dk button",be=>be.onclick=()=>Ss(+be.dataset.k));let re=(be,Ce,qe)=>{ce(),G.pv==="top"&&(G.pv=Te),G.go(C,be,Ce,qe,G.pv==="third"?-.12:-.05),m(C),tt(),u(wr[C],1800)},me=be=>{let Ce=be.target.closest("[data-i],[data-r],[data-door]");if(!Ce)return;if(Ce.dataset.door)return re(0,-8.6,-Math.PI/2);if(Ce.dataset.r){let yt=G.m.nav.ramps[Ce.dataset.r==="1"?C:C-1];return Ce.dataset.r==="1"?re(yt.x0-1.6,5,0):re(yt.x1+1.6,5,Math.PI)}let qe=tl(G.m,C)[+Ce.dataset.i],Pe=(qe[0]+qe[1])/2,ot=qe[1]-qe[0]>6,Et=qe[3]==="m";re(ot&&!Et?Pe-1.15:Et?Pe-.7:Pe,Et?-qe[2]*1.9:qe[2]*1.5,qe[2]*Math.PI/2-(Et?qe[2]*.16:0))};n(".ak-plan").onclick=me,n(".ak-plan").onkeydown=be=>{(be.key==="Enter"||be.key===" ")&&(be.preventDefault(),me(be))}}function Sr(C){let _=t.clientWidth,A=C.map(D=>{let[O,ae]=D.a,[ue,re]=D.b,me=Math.hypot(ue-O,re-ae)||1,be=-(re-ae)/me*6,Ce=(ue-O)/me*6;return`<path d="M${O} ${ae}L${ue} ${re}M${O-be} ${ae-Ce}l${be*2} ${Ce*2}M${ue-be} ${re-Ce}l${be*2} ${Ce*2}"/>`}).join("").replace(/\d+\.\d+/g,D=>(+D).toFixed(1)),H=Math.min(C[0].a[0],C[0].b[0]);h.innerHTML=`<svg width="100%" height="100%"><g class="h">${A}</g><g>${A}</g></svg>`+C.map(D=>{let O=(D.a[0]+D.b[0])/2,ae=(D.a[1]+D.b[1])/2,ue=`${D.t?`<b>${D.t}</b>`:""}${D.n}`,re=Math.max((D.t||"").length*3.9,D.n.length*3.5)+12;if(D.at==="r"||D.at==="l")return`<span class="v" style="left:${(D.at==="r"?Math.min(_-18,O+20):Math.max(D.t?26:18,O-(D.t?28:20))).toFixed(0)}px;top:${ae.toFixed(0)}px">${ue}</span>`;let me=D.at==="t"?Math.max(re+6,Math.min(H-re-6,O)):Math.max(re+6,Math.min(_-re-6,O));return`<span class="${D.at}" style="left:${me.toFixed(0)}px;top:${(ae+(D.at==="t"?-8:8)).toFixed(0)}px">${ue}</span>`}).join("")}let kn,Wn=0,Ft=0;async function Zt(C,_){ce(),Ft&&!Zc.some(A=>A.k===C)&&(C="bball"),!Ft&&!$c.some(A=>A.k===C)&&(C="rizal"),kn=C,Wn=_,h.innerHTML="",n(".ak-cb").hidden=!1,n(".ak-ce").hidden=!!Ft,await(Ft?G.marks.wide(C):G.marks.on(C,_)),r.hidden=!0,n(".ak-cn").textContent="Change",n(".ak-ce").setAttribute("aria-pressed",!!_),i(".ak-hw button",A=>A.setAttribute("aria-pressed",+A.dataset.w===Ft)),tt()}let Tr=()=>{G.marks.off(),h.innerHTML=""};function ji(){We(),r.hidden=!0;let C=Ft?Zc:$c,_={};for(let A of C)(_[A.s+"|"+A.u]||=[]).push(A.t);n(".ak-in").innerHTML=`<div class="ak-hd"><h3>Compare the size</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><div class="ak-seg ak-dk ak-wh2" role="group" aria-label="Compare"><button type="button" data-w="0" aria-pressed="${!Ft}">Height</button><button type="button" data-w="1" aria-pressed="${!!Ft}">Width</button></div><p class="ak-you">${Ft?"Genesis 6:15 makes the ark 300 cubits long and 50 wide. With an 18-inch cubit, that is about 137 m by 22.9 m.":"With an 18-inch cubit, the ark is about 137 m long and 14 m high. Pick a landmark to stand beside it."}</p><div class="ak-ls">${C.map(A=>`<button type="button" data-l="${A.k}" aria-pressed="${kn===A.k&&!!G.marks.m}"><span><b>${A.t}</b><small>${A.p}. ${A.d}</small></span><i>${Ft?(/^About|^Base/.test(A.n[0])?"About ":"")+(A.one||(A.g[0]===24.93?"24.9 m":A.g[0]===230.3?"230 m":A.g[0]+" m")):A.h+" m"}</i></button>`).join("")}</div><p class="ak-no"><b>${Ft?"Widths":"Heights"}:</b> ${Object.entries(_).map(([A,H])=>{let[D,O]=A.split("|");return`${H.join(", ")}: <a href="${O}" target="_blank" rel="noopener">${D}</a>`}).join("; ")}. ${Ft?"\u201CAbout\u201D means we measured it on a map, because we found no published width. ":""}The shapes here are simple.</p>`,o.hidden=!1,n(".ak-in").scrollTop=0,n(".ak-x").onclick=ce,i(".ak-ls button",A=>A.onclick=()=>Zt(A.dataset.l,Wn)),i(".ak-wh2 button",A=>A.onclick=()=>{Ft=+A.dataset.w,!!G.marks.m?Zt(kn,Wn).then(ji):ji()})}i(".ak-hw button",C=>C.onclick=()=>{Ft=+C.dataset.w,Zt(kn,Wn)});let Da=(C,_)=>(Ft=C,Zt(_||kn,0));n(".ak-cp").onclick=n(".ak-cn").onclick=ji,n(".ak-ce").onclick=()=>Zt(kn,Wn?0:1),n(".ak-cx").onclick=()=>_t("out"),n(".ak-mm").onclick=()=>Ss(),n(".ak-snd").onclick=async()=>{let C=!G.sound.is,_=n(".ak-snd");We(),await G.sound.set(C),_.setAttribute("aria-pressed",C),_.querySelector("b").innerHTML=C?an.on:an.off,ie!=="story"&&u(C?"Sound on. You hear each step, and the wood creaking.":"Sound off",2600)};function ri(C){let _=x[C];C<0&&G.pv==="top"&&(G.pv=Te),G.go(C,_[0],_[1],_[2],G.pv==="third"?-.12:_[3]),m(C),tt(),u(G.pv==="top"?wr[C]+" from above. Tap a spot to go there.":C<0?"Left pad walks. Right pad looks around, up and down.":["Lower deck","Middle deck, by the door","Upper deck"][C]+". Tap anything to see its verse.")}function Ki(C){ce(),G.pv!=="top"&&(Te=G.pv),G.setView(C),C!=="top"&&(Te=C),m(G.outside?-1:G.w.d),tt(),u({first:"First person",third:"Third person",top:wr[G.w.d]+" from above. Tap a spot to go there."}[C],C==="top"?3800:1600)}n(".ak-fb").onclick=()=>{We(),Oe()},Ve.onclick=()=>{let C=ke.hidden;ce(),We(),ke.hidden=!C,Ve.setAttribute("aria-expanded",C),C&&(ke.style.top=Ve.offsetTop+Ve.parentNode.offsetTop+"px")},i(".ak-mp button",C=>C.onclick=()=>{We(),G.m&&_t(C.dataset.md)}),i(".ak-b .ak-seg button",C=>C.onclick=()=>{G.m&&_t(C.dataset.m)}),a.onclick=C=>{let _=C.target.closest("button");_&&(ce(),ri(+_.dataset.d))},l.onclick=()=>{let C=d.hidden;ce(),d.hidden=!C,d.parentNode.style.zIndex=C?6:"",l.setAttribute("aria-expanded",C)},i(".ak-side .ak-pop button",C=>C.onclick=()=>Ki(C.dataset.pv)),n(".ak-rs").onclick=()=>{We(),G.m&&G.reset()},i(".ak-pad",C=>{let _=C.querySelector("i"),A=C.dataset.p==="look",H=(O,ae)=>{A?G.look={x:O,y:-ae}:G.mv={f:-ae,s:O},_.style.transform=O||ae?`translate(${O*32}px,${ae*32}px)`:""},D=O=>{let ae=C.getBoundingClientRect(),ue=(O.clientX-ae.left-56)/40,re=(O.clientY-ae.top-56)/40,me=Math.hypot(ue,re);me>1&&(ue/=me,re/=me),Math.abs(ue)<.12&&(ue=0),Math.abs(re)<.12&&(re=0),H(ue,re)};C.addEventListener("pointerdown",O=>{C.setPointerCapture(O.pointerId),ce(),We(),D(O),O.preventDefault()}),C.addEventListener("pointermove",O=>{C.hasPointerCapture(O.pointerId)&&D(O)});for(let O of["pointerup","pointercancel","lostpointercapture"])C.addEventListener(O,()=>H(0,0))});let Na=C=>i(".ak-sw button",_=>_.setAttribute("aria-pressed",_.dataset.s===C)),Ri=C=>{c.hidden=!1,c.firstChild.textContent=C||"Loading the ark",n(".ak-ld div").style.display=C?"none":"",n(".ak-ld button").hidden=!C},Ts=0;async function Fa(C){let _=++Ts;Na(C),ce(),G.models[C]||(Ri(""),n(".ak-ld i").style.width="0");try{if(await G.load(C),_!==Ts||G.dead||(await G.show(C),await G.life.add(C),_!==Ts||G.dead))return;dt=-9,c.hidden=!0,e.onShape?.(C)}catch(A){if(_!==Ts||G.dead)return;throw n(".ak-ld button").onclick=()=>Yi(C),Ri(navigator.onLine===!1?"This shape isn\u2019t saved on this phone yet. Connect to the internet, then try again.":"The ark didn\u2019t load."),console.error(A),A}}async function Yi(C){De();let _=!G.m,A={...G.w},H=G.outside;try{await Fa(C)}catch{return}if(G.shape===C){if(_)return _t("out");if(ie==="story")return de(Le,1);if(G.marks.m)return Zt(kn,Wn);if(G.setMode(ie),ie==="walk"){G.w=A,G.outside=H;let D=G.m.nav.F;!H&&G.floor(A.x,A.y,D[A.d])===null?ri(A.d):H||(G.w.z=D[A.d]),G.vis()}}}i(".ak-sw button",C=>C.onclick=()=>{(C.dataset.s!==G.shape||!c.hidden)&&Yi(C.dataset.s)});let Ci=null;o.addEventListener("pointerdown",C=>{C.target.closest(".ak-g,.ak-hd")&&!C.target.closest("button")&&(Ci=C.clientY,o.setPointerCapture(C.pointerId))}),o.addEventListener("pointermove",C=>{Ci!==null&&(o.style.transform=`translateY(${Math.max(0,C.clientY-Ci)}px)`)});let Ua=C=>{if(Ci===null)return;let _=C.clientY-Ci;Ci=null,o.style.transform="",_>60&&ce()};o.addEventListener("pointerup",Ua),o.addEventListener("pointercancel",Ua),tt();let il=Yi(e.shape||"box");return{V:G,R:t,mode:_t,deck:ri,part:st,view:Ki,stop:de,story:(C,_)=>{let A=ep(C,_);Le=A<0?0:A,ie==="story"?de(Le):_t("story")},map:Ss,size:Zt,sizes:ji,width:Da,shape:Yi,close:ce,ready:il,say:u,film:we,card:()=>{We(),Oe()},get reel(){return P},leave:De,back:()=>p.hidden?!d.hidden||!ke.hidden?(We(),!0):o.hidden?ie==="walk"&&G.pv==="top"?(Ki(Te),!0):!1:(ce(),!0):(De(),!0),dispose:()=>{P?.close(),document.removeEventListener("visibilitychange",ne),clearTimeout(f),G.dispose(),t.remove()}}}var hp=`.ak{position:relative;flex:1 1 0;min-height:0;overflow:hidden;background:#9db4c8;font-family:Inter,system-ui,sans-serif;color:var(--ink,#1C1D1A);-webkit-user-select:none;user-select:none}
.ak *{box-sizing:border-box}
.ak canvas{position:absolute;inset:0;width:100%;height:100%;display:block;outline:0}
.ak button{font:inherit;color:inherit;cursor:pointer}
.ak-b{position:absolute;left:0;right:0;bottom:0;padding:12px 12px calc(14px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px;pointer-events:none}
.ak-b>*{pointer-events:auto}
.ak-seg{display:flex;background:var(--chip,#CACCC6);border-radius:999px;padding:4px;gap:4px;box-shadow:0 2px 14px rgba(0,0,0,.22);max-width:520px;width:100%;margin:0 auto}
.ak-seg button{flex:1 1 0;min-height:44px;border:0;border-radius:999px;font-size:calc(14px*var(--ts,1));font-weight:600;background:transparent;padding:0 6px;white-space:nowrap}
.ak .ak-seg button[aria-pressed=true]{background:var(--surface,#EFF1EA);box-shadow:inset 0 0 0 1.5px var(--ink,#1C1D1A)}
.ak-row{display:flex;gap:8px;justify-content:center;align-items:flex-end}
.ak-ch{min-height:44px;padding:0 15px;border-radius:999px;border:1px solid var(--line,#B4B6B0);background:var(--surface,#EFF1EA);font-size:calc(14px*var(--ts,1));font-weight:500;white-space:nowrap}
.ak .ak-ch[aria-pressed=true]{background:var(--primary,#262823);color:var(--on-primary,#EFF1EA);border-color:transparent;font-weight:600}
.ak-pad{position:absolute;left:16px;bottom:calc(140px + env(safe-area-inset-bottom));width:112px;height:112px;border-radius:50%;background:rgba(239,241,234,.20);border:1.5px solid rgba(239,241,234,.55);touch-action:none}
.ak-pad i{position:absolute;left:32px;top:32px;width:48px;height:48px;border-radius:50%;background:rgba(239,241,234,.88);box-shadow:0 2px 8px rgba(0,0,0,.35)}
.ak-tip{position:absolute;left:50%;top:14px;transform:translateX(-50%);max-width:calc(100% - 28px);background:rgba(28,29,26,.80);color:#F2F3EE;border-radius:14px;padding:9px 14px;font-size:calc(14px*var(--ts,1));line-height:1.4;text-align:center;width:max-content;transition:opacity .3s;pointer-events:none}
.ak-tip[hidden]{display:block;opacity:0}
.ak-sh{position:absolute;left:0;right:0;bottom:0;max-width:640px;margin:0 auto;background:var(--surface,#EFF1EA);border-radius:24px 24px 0 0;box-shadow:0 -14px 40px rgba(0,0,0,.28);z-index:5;max-height:66%;display:flex;flex-direction:column;animation:akup .22s ease-out}
@keyframes akup{from{transform:translateY(100%)}}
@media(prefers-reduced-motion:reduce){.ak-sh{animation:none}}
.ak-sh[hidden]{display:none}
.ak-g{width:44px;height:5px;border-radius:3px;background:#777;opacity:.4;margin:9px auto 2px;flex:none}
.ak-in{padding:8px 20px calc(20px + env(safe-area-inset-bottom));overflow:auto;font-size:calc(15px*var(--ts,1));line-height:1.6}
.ak-hd{display:flex;align-items:center;gap:10px;min-height:44px}
.ak-hd h3{font:600 calc(17px*var(--ts,1))/1.3 Inter,system-ui,sans-serif;margin:0;flex:1}
.ak-x{width:44px;height:44px;border:0;background:none;font-size:calc(22px*var(--ts,1))!important;margin-right:-10px;border-radius:50%}
.ak-pill{font-size:calc(13px*var(--ts,1));font-weight:600;border-radius:999px;padding:4px 11px;background:var(--chip,#CACCC6)}
.ak-pill.no{background:transparent;border:1px dashed currentColor;opacity:.85}
.ak-v{margin:8px 0 0}.ak-v b{display:block;font-weight:600;font-size:calc(15px*var(--ts,1))}.ak-v span{font:400 calc(16px*var(--ts,1))/1.55 Literata,Georgia,serif;-webkit-user-select:text;user-select:text}
.ak-in p{margin:10px 0 0}.ak-no{border-top:1px solid var(--line,#B4B6B0);padding-top:10px;margin-top:14px!important}.ak-no b{font-weight:600}
.ak-rd{min-height:44px;margin-top:14px;padding:0 18px;border-radius:999px;border:1.5px solid var(--ink,#1C1D1A);background:none;font-weight:600!important;font-size:calc(14px*var(--ts,1))!important}
.ak-ld{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#cfd6da;color:#1C1D1A;font-size:calc(15px*var(--ts,1));z-index:4}
.ak-ld[hidden]{display:none}.ak-ld div{width:190px;height:6px;border-radius:3px;background:rgba(0,0,0,.14);overflow:hidden}.ak-ld i{display:block;height:100%;width:0;background:#262823}
:focus-visible{outline:2px solid var(--ink,#1C1D1A);outline-offset:2px}
.ak .ak-sw{z-index:5;position:absolute;top:12px;left:50%;transform:translateX(-50%);width:auto}.ak .ak-sw button{padding:0 22px}
.ak-tip.lo{top:76px}
.ak-ld button[hidden]{display:none}.ak-ld span{padding:0 30px;text-align:center;line-height:1.5}
.ak-g{touch-action:none}.ak-hd{touch-action:none}
.ak-pad i{display:flex;align-items:center;justify-content:center;font:600 calc(13px*var(--ts,1)) Inter,system-ui,sans-serif;color:#1C1D1A;left:30px;top:30px;width:52px;height:52px}
.ak-pad.ak-look{left:auto;right:16px}.ak-ar{position:absolute;inset:-1.5px;width:112px;height:112px;color:rgba(239,241,234,.9)}
.ak-side{position:absolute;right:12px;top:12px;display:flex;flex-direction:column;gap:8px;z-index:3}
.ak .ak-rb{width:54px;min-height:54px;padding:5px 0 6px;border:0;border-radius:16px;background:var(--surface,#EFF1EA);color:var(--ink,#1C1D1A);box-shadow:0 2px 12px rgba(0,0,0,.25);display:flex;flex-direction:column;align-items:center;gap:1px;font:600 calc(13px*var(--ts,1))/1.2 Inter,system-ui,sans-serif}
.ak-rb b{height:22px;display:block}.ak-rb[aria-expanded=true]{outline:2px solid var(--ink,#1C1D1A)}
.ak-pop{position:absolute;right:62px;top:0;background:var(--surface,#EFF1EA);border-radius:18px;padding:6px;box-shadow:0 8px 30px rgba(0,0,0,.35);width:188px}.ak-pop[hidden]{display:none}
.ak .ak-pop button{display:flex;align-items:center;gap:12px;width:100%;min-height:46px;border:0;border-radius:13px;background:none;padding:0 12px;font:500 calc(15px*var(--ts,1)) Inter,system-ui,sans-serif;text-align:left}
.ak .ak-pop button[aria-checked=true]{background:var(--chip,#CACCC6);font-weight:600}
.ak-tip{left:14px;transform:none;max-width:calc(100% - 94px);text-align:left}.ak-tip.lo{top:76px}
.ak .ak-pop button[aria-checked=true]{box-shadow:inset 0 0 0 1.5px var(--ink,#1C1D1A)}

.ak-tip.mm{top:134px;left:14px}.ak-tip.lo.mm{top:134px}
.ak .ak-mm{position:absolute;left:12px;top:12px;width:76px;padding:2px 2px 0;border:0;border-radius:16px;background:var(--surface,#EFF1EA);color:var(--ink,#1C1D1A);box-shadow:0 2px 12px rgba(0,0,0,.25);z-index:3;font:600 calc(13px*var(--ts,1))/1 Inter,system-ui,sans-serif;display:block}
.ak-mm svg{display:block;width:72px;height:88px;border-radius:14px 14px 4px 4px;background:var(--chip,#CACCC6)}.ak-mm span{display:block;padding:5px 0 8px}
.ak svg .hl{fill:var(--surface,#EFF1EA);stroke:var(--ink,#1C1D1A);stroke-width:1.6}.ak svg .rm rect{stroke:var(--ink,#1C1D1A);stroke-width:.7;stroke-opacity:.55}
.ak{--st:#E9D9A8;--fo:#D7B48C;--ca:#BCD0C6;--fa:#E3B5AE;--pt:#1C1D1A}.ak svg .st rect{fill:var(--st)}.ak svg .fo rect{fill:var(--fo)}.ak svg .ca rect{fill:var(--ca)}.ak svg .fa rect{fill:var(--fa)}
.ak svg text{font:500 calc(14px*var(--ts,1)) Inter,system-ui,sans-serif;fill:var(--pt)}.ak svg text.ai,.ak svg .dr text{fill:var(--ink,#1C1D1A)}.ak svg .rp rect{fill:#8C6A45;stroke:var(--ink,#1C1D1A);stroke-width:.7}.ak svg .rp path{stroke:#fff;stroke-opacity:.35;fill:none}.ak svg .rp .lb{fill:var(--surface,#EFF1EA);stroke:var(--ink,#1C1D1A);stroke-width:1.2}.ak svg .rp text{fill:var(--ink,#1C1D1A);font-weight:600}.ak svg .dr rect:first-child{fill:#B3203F}.ak svg .dr text{font-weight:600}
.ak svg .m0{fill:#B3203F;stroke:#fff;stroke-width:2}.ak svg .m1{fill:#fff}.ak-plan{display:block;margin:10px 0 14px;max-width:100%}.ak-plan [role=button]{cursor:pointer}.ak-plan [role=button]:focus-visible rect{stroke-width:3;stroke-opacity:1}
.ak-sh.map{max-height:82%}.ak-mh{position:sticky;top:-8px;margin-top:-8px;padding-top:8px;background:inherit;z-index:2;padding-bottom:8px;background:var(--surface,#EFF1EA)}.ak-you{margin:2px 0 10px!important}.ak .ak-dk{box-shadow:none;width:100%}
.ak-st{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:616px;margin:0 auto;background:var(--surface,#EFF1EA);color:var(--ink,#1C1D1A);border-radius:22px;box-shadow:0 4px 24px rgba(0,0,0,.3);z-index:3;padding:0 8px;touch-action:none}.ak-st[hidden]{display:none}
.ak-st .ak-g{display:block;width:36px;height:4px;margin:0 auto;position:absolute;left:50%;margin-left:-18px;top:6px}
.ak-sth{display:flex;align-items:center;gap:4px;text-align:center;padding-top:11px}.ak .ak-sth .ak-all{flex:1;min-width:0;width:auto;height:auto;min-height:44px;padding:0 2px;border-radius:14px;background:none;font:inherit}.ak-sth h3{font:600 calc(17px*var(--ts,1))/1.2 Literata,Georgia,serif;margin:0;text-wrap:balance}.ak-sth small{display:block;font:500 calc(13px*var(--ts,1))/1.3 Inter,system-ui,sans-serif;opacity:.78;margin-top:2px}.ak-sth small span{display:inline-block}
.ak .ak-sth button{width:44px;height:44px;border:0;border-radius:50%;background:var(--chip,#CACCC6);color:inherit;font:400 calc(27px*var(--ts,1))/1 Inter,system-ui,sans-serif;padding:0 0 4px;flex:none}.ak .ak-sth button:disabled{opacity:.35}
.ak-tl{position:relative;height:36px;margin:0 2px;padding:0 10px;cursor:pointer;touch-action:none}.ak-tl::after{content:"";position:absolute;inset:-2px -6px -8px}.ak-tl input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;pointer-events:none}.ak-tl:focus-within{border-radius:12px}.ak-tl:has(input:focus-visible){outline:2px solid var(--ink,#1C1D1A);outline-offset:-4px}
.ak-dots{position:relative;height:100%;margin:0 4px}.ak-dots i{position:absolute;top:50%}.ak-dots .ln{height:2px;margin-top:-1px;background:var(--ink,#1C1D1A);opacity:.28}.ak-dots .ln.on{opacity:.7}
.ak-dots .dt{width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:var(--surface,#EFF1EA);box-shadow:0 0 0 1.5px var(--ink,#1C1D1A)}.ak-dots .dt.on{background:var(--ink,#1C1D1A)}.ak-dots .dt.me{width:16px;height:16px;margin:-8px 0 0 -8px;background:var(--primary,#262823);box-shadow:0 0 0 3px var(--surface,#EFF1EA),0 0 0 4.5px var(--ink,#1C1D1A);z-index:1}.ak-tl.dr .dt.me{width:20px;height:20px;margin:-10px 0 0 -10px}
.ak-tb{position:absolute;transform:translateX(-50%);max-width:280px;width:max-content;background:var(--ink,#1C1D1A);color:var(--surface,#EFF1EA);border-radius:14px;padding:8px 14px 9px;text-align:center;z-index:4;pointer-events:none;box-shadow:0 4px 18px rgba(0,0,0,.35)}.ak-tb[hidden]{display:none}.ak-tb small,.ak-tb span{display:block;font:500 calc(13px*var(--ts,1))/1.35 Inter,system-ui,sans-serif;opacity:.88}.ak-tb b{display:block;font:600 calc(16px*var(--ts,1))/1.3 Literata,Georgia,serif}
.ak-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.ak-vh{gap:2px;text-align:center}.ak-vh>div{flex:1;min-width:0}.ak-vh small{display:block;white-space:nowrap;font:500 calc(13px*var(--ts,1))/1.35 Inter,system-ui,sans-serif;opacity:.78}.ak .ak-vh .ak-pv2,.ak .ak-vh .ak-nx2{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:var(--chip,#CACCC6);font:400 calc(27px*var(--ts,1))/1 Inter,system-ui,sans-serif;padding:0 0 4px}.ak .ak-vh button:disabled{opacity:.35}.ak-vh .ak-x{width:40px;margin-right:-14px;flex:none}@media(max-width:374px){.ak-vh h3{font-size:calc(16px*var(--ts,1))}.ak-vh{margin:0 -8px}}
.ak-sh[data-v]{max-height:56%}@media(max-height:680px){.ak-sh[data-v]{max-height:64%}}.ak-sh[data-v] .ak-hd{position:sticky;top:-8px;background:var(--surface,#EFF1EA);z-index:1;padding-bottom:6px}.ak-bt{display:flex;flex-wrap:wrap;gap:8px}
.ak-b[hidden],.ak .ak-md[hidden]{display:none}.ak-mp{top:12px;right:74px;z-index:6}.ak-mp svg{flex:none}
.ak .ak-b .ak-seg button{padding:0 6px;flex:1 1 0}

.ak-lb{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2}.ak-lb span{position:absolute;transform:translate(-50%,-112%);background:var(--surface,#EFF1EA);color:var(--ink,#1C1D1A);border-radius:12px;padding:4px 10px 5px;font:500 calc(13px*var(--ts,1))/1.3 Inter,system-ui,sans-serif;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,.25);white-space:nowrap}.ak-lb b{display:block;font-weight:600}
.ak-cb{position:absolute;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));display:flex;gap:8px;justify-content:center;z-index:3}.ak-cb[hidden]{display:none}
.ak-ls{display:flex;flex-direction:column;margin:8px -8px 0}.ak .ak-ls button{display:flex;align-items:center;gap:12px;text-align:left;border:0;border-radius:14px;background:none;color:inherit;padding:9px 10px;min-height:52px;font:400 calc(15px*var(--ts,1))/1.4 Inter,system-ui,sans-serif}.ak .ak-ls button[aria-pressed=true]{background:var(--chip,#CACCC6)}.ak-ls span{flex:1}.ak-ls b{display:block;font-weight:600}.ak-ls small{font-size:calc(14px*var(--ts,1));opacity:.8;display:block}.ak-ls i{font-style:normal;font-weight:600;white-space:nowrap}.ak-no a{color:inherit}

.ak-am{margin:8px 0 0;aspect-ratio:7/6;background:var(--chip,#CACCC6);border-radius:16px;overflow:hidden;border:1px solid var(--line,#B4B6B0)}.ak-am img,.ak-am svg{display:block;width:100%;height:auto}.ak-cr{font-size:calc(13px*var(--ts,1));line-height:1.5;opacity:.8}

.ak-w{font:600 calc(14px*var(--ts,1))/1.4 Inter,system-ui,sans-serif;color:var(--primary,#262823)}.ak-in .ak-w{margin:4px 0 0}
.ak-fv span{display:block;margin-top:4px}.ak-fv sup{font:600 max(11px,calc(11px*var(--ts,1)))/1 Inter,system-ui,sans-serif;margin-right:3px;opacity:.75;vertical-align:.45em}
.ak-dh{margin-top:16px!important}.ak-dh b{font-weight:600}.ak-ul{margin:6px 0 0;padding-left:20px}.ak-ul li{margin:0 0 7px}
.ak-sl button i{width:24px;text-align:right;opacity:.75;font-weight:500;flex:none}

.ak-cb{flex-wrap:wrap}.ak .ak-cb .ak-hw{flex:0 0 auto;width:calc(100% - 40px);max-width:240px;margin:0 20%}
.ak-lb svg{position:absolute;inset:0;fill:none;stroke-linecap:round}.ak-lb g{stroke:#fff;stroke-width:2.4}.ak-lb g.h{stroke:rgba(20,20,18,.75);stroke-width:5}
.ak-lb span.b{transform:translate(-50%,0)}.ak-lb span.t{transform:translate(-50%,-100%)}.ak-lb span.v{transform:translate(-50%,-50%) rotate(-90deg)}
/* App text size: the drawer follows it, the buttons over the picture keep their size */
.ak{--ts:1}.ak .ak-sh{--ts:var(--ts0,1)}
.ak .ak-sh :is(.ak-pv2,.ak-nx2,.ak-x),.ak .ak-sh svg{--ts:1}[data-ts=xl] .ak-vh small{white-space:normal}[data-ts=xl] .ak-sh,[data-ts=xl] .ak-sh[data-v]{max-height:74%}

.ak .ak-fb[hidden]{display:none}.ak .fm-st{display:inline-flex;align-items:center;gap:8px;background:var(--primary,#262823);color:var(--on-primary,#EFF1EA);border-color:transparent;margin-top:4px;padding:0 20px 0 14px}
.ak.fmo>*:not(canvas):not(.ak-fm):not(.ak-ld){display:none!important}
.ak-fm{position:absolute;inset:0;z-index:8;color:#fff;touch-action:manipulation;overflow:hidden}.ak-fm[hidden],.fm-cc[hidden],.ak .fm-end[hidden]{display:none}
.fm-fade{position:absolute;inset:0;background:#0b0c0b;opacity:0;pointer-events:none}
.fm-cc{position:absolute;left:50%;bottom:calc(92px + env(safe-area-inset-bottom));transform:translateX(-50%);width:max-content;max-width:min(560px,calc(100% - 28px));margin:0;background:rgba(14,15,13,.80);border-radius:14px;padding:8px 16px 10px;text-align:center;font:400 calc(18px*var(--ts,1))/1.4 Literata,Georgia,serif;text-wrap:balance;transition:bottom .25s}.fm-cc small{display:block;font:500 calc(13px*var(--ts,1))/1.4 Inter,system-ui,sans-serif;opacity:.86}
.fm-part{position:absolute;left:20px;right:20px;top:30%;margin:0;text-align:center;font:600 calc(26px*var(--ts,1))/1.25 Literata,Georgia,serif;text-shadow:0 2px 16px rgba(0,0,0,.75),0 0 3px rgba(0,0,0,.6);opacity:0;transition:opacity .7s;text-wrap:balance;pointer-events:none}.fm-part.on{opacity:1}
.fm-top{position:absolute;left:12px;right:12px;top:12px;display:flex;gap:8px;transition:opacity .3s}.fm-top span{flex:1}.ak .fm-top .ak-ch{background:rgba(14,15,13,.62);color:#fff;border-color:rgba(255,255,255,.35)}.ak .fm-top .ak-ch[aria-pressed=true]{background:#fff;color:#1C1D1A}.ak .fm-top .ak-ch[aria-pressed=false]{text-decoration:line-through}.ak .fm-x{width:44px;padding:0;font-size:calc(22px*var(--ts,1))}
.fm-ctl{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:616px;margin:0 auto;display:flex;align-items:center;gap:10px;background:rgba(14,15,13,.74);border-radius:22px;padding:8px 16px 8px 8px;transition:opacity .3s}
.ak .fm-p{width:48px;height:48px;border:0;border-radius:50%;background:#fff;color:#1C1D1A;display:grid;place-items:center;flex:none}.fm-t{font:500 calc(13px*var(--ts,1))/1 Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap}
.fm-bar{position:relative;flex:1;height:44px}.fm-bar input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;font-size:16px}.fm-tr{position:absolute;left:0;right:0;top:50%;height:6px;margin-top:-3px;display:flex;gap:3px}.fm-tr i{display:block;background:rgba(255,255,255,.34);border-radius:3px;overflow:hidden}.fm-tr b{display:block;height:100%;background:#fff;width:0}.fm-bar:has(input:focus-visible){outline:2px solid #fff;outline-offset:2px;border-radius:8px}.ak-fm button:focus-visible{outline-color:#fff}
.ak-fm.hush .fm-top,.ak-fm.hush .fm-ctl{opacity:0;pointer-events:none}.ak-fm.hush .fm-cc{bottom:calc(26px + env(safe-area-inset-bottom))}
.fm-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(11,12,11,.72)}.fm-end h3{font:600 calc(28px*var(--ts,1))/1.2 Literata,Georgia,serif;margin:0}.fm-end p{margin:0 0 10px;font-size:calc(15px*var(--ts,1))}.ak .fm-end .ak-ch{min-width:200px;color:#fff;background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.45)}.fm-ctl,.fm-top{z-index:1}
@media(prefers-reduced-motion:reduce){.fm-part,.fm-cc,.fm-top,.fm-ctl{transition:none}}
.fm-cc,.fm-part{--ts:min(var(--ts0,1),1.5)}.fm-cr{max-width:300px;text-align:center;line-height:1.45;opacity:.86;padding:0 16px}
.fm-wt{position:absolute;left:50%;top:44%;transform:translateX(-50%);margin:0;background:rgba(14,15,13,.74);border-radius:22px;padding:10px 18px;font:500 calc(15px*var(--ts,1))/1.3 Inter,system-ui,sans-serif;visibility:hidden;width:max-content;max-width:calc(100% - 40px);text-align:center}.ak-fm.wait .fm-wt{visibility:visible}
.fm-tune{background:var(--chip,#CACCC6);border-radius:16px;padding:12px 14px;margin:12px 0}.fm-tune h4{font:600 calc(15px*var(--ts,1))/1.3 Inter,system-ui,sans-serif;margin:0 0 8px}.fm-tune p{margin:8px 0}.fm-rw{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px}.ak .fm-rw .ak-ch{min-width:44px;background:var(--surface,#EFF1EA)}
.fm-tune .fm-1o{margin:0;flex:1 1 140px}.ak .fm-tune .fm-1v{padding:0 16px}
`;async function nl(s){let e=await fetch(s);if(!e.ok)throw new Error("file "+e.status);let t=new Uint8Array(await e.arrayBuffer());if(t[0]!==31||t[1]!==139)return t.buffer;if(typeof DecompressionStream>"u")throw new Error("old browser");return new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function WM(s,e){if(!document.getElementById("ak-css")){let t=document.createElement("style");t.id="ak-css",t.textContent=hp,document.head.append(t)}return lp(s,{life:()=>nl(e.base+"life1.gz"),folk:()=>nl(e.base+"folk1.gz"),marks:()=>nl(e.base+"marks1.gz"),more:async t=>JSON.parse(new TextDecoder().decode(await nl(e.base+t+"1-more.gz"))),...e})}export{WM as mount};
