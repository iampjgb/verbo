/* Verbo 3D ark viewer, built from tools/ark. Includes three.js 0.187.0 and meshoptimizer 1.3.0, both MIT, see licences.txt. */
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bu=0,Jc=1,xu=2;var vr=1,vu=2,ca=3,bn=0,Xt=1,Tt=2,ms=0,ha=1,gs=2,Yc=3,$c=4,yu=5;var bs=100,_u=101,Mu=102,wu=103,Su=104,Tu=200,Eu=201,Au=202,Ru=203,Zc=204,Qc=205,Cu=206,Pu=207,Iu=208,ku=209,Lu=210,Du=211,Nu=212,Fu=213,Uu=214,go=0,bo=1,xo=2,Hs=3,vo=4,yo=5,_o=6,Mo=7,eh=0,Ou=1,Bu=2,Zn=0,th=1,nh=2,ih=3,yr=4,sh=5,ah=6,rh=7,kc="attached",zu="detached",oh=300,xs=301,da=302,jo=303,Ko=304,jn=1e3,Mn=1001,Vs=1002,kt=1003,Jo=1004;var vs=1005;var Ot=1006,ua=1007;var En=1008;var hn=1009,lh=1010,ch=1011,fa=1012,Yo=1013,Bn=1014,xn=1015,zn=1016,$o=1017,Zo=1018,ys=1020,hh=35902,dh=35899,uh=1021,fh=1022,An=1023,ui=1026,_i=1027,Qo=1028,el=1029,zi=1030,tl=1031;var nl=1033,_r=33776,Mr=33777,wr=33778,Sr=33779,il=35840,sl=35841,al=35842,rl=35843,ol=36196,ll=37492,cl=37496,hl=37488,dl=37489,Tr=37490,ul=37491,fl=37808,pl=37809,ml=37810,gl=37811,bl=37812,xl=37813,vl=37814,yl=37815,_l=37816,Ml=37817,wl=37818,Sl=37819,Tl=37820,El=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Il=36284,Er=36285,kl=36286;var is=2300,ss=2301,po=2302,Lc=2303,Dc=2400,Nc=2401,Fc=2402,Gu=2500;var ph=0,Ar=1,pa=2,Hu=3200;var Ll=0,Vu=1,Mi="",It="srgb",tn="srgb-linear",Ga="linear",vt="srgb";var mo=7680;var Wu=519,qu=512,Xu=513,ju=514,mh=515,Ku=516,Ju=517,gh=518,bh=519,xh=35044;var vh="300 es",wn=2e3,Ws=2001;function cp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yu(){let s=qs("canvas");return s.style.display="block",s}var wd={},Xs=null;function Ha(...s){let e="THREE."+s.shift();Xs?Xs("log",e,...s):console.log(e,...s)}function $u(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ue(...s){s=$u(s);let e="THREE."+s.shift();if(Xs)Xs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Xe(...s){s=$u(s);let e="THREE."+s.shift();if(Xs)Xs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ns(...s){let e=s.join(" ");e in wd||(wd[e]=!0,Ue(...s))}function Zu(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var Qu={[go]:go,[xo]:_o,[vo]:vo,[Hs]:yo,[bo]:bo,[_o]:xo,[Mo]:Mo,[yo]:Hs},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=1234567,Ua=Math.PI/180,as=180/Math.PI;function Gn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function nt(s,e,t){return Math.max(e,Math.min(t,s))}function yh(s,e){return(s%e+e)%e}function dp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function up(s,e,t){return s!==e?(t-s)/(e-s):0}function Oa(s,e,t){return(1-t)*s+t*e}function fp(s,e,t,n){return Oa(s,e,1-Math.exp(-t*n))}function pp(s,e=1){return e-Math.abs(yh(s,e*2)-e)}function mp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function bp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function xp(s,e){return s+Math.random()*(e-s)}function vp(s){return s*(.5-Math.random())}function yp(s){s!==void 0&&(Sd=s);let e=Sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _p(s){return s*Ua}function Mp(s){return s*as}function wp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Sp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _h(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tp(s,e,t,n,i){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+n)/2),h=r((e+n)/2),d=a((e-n)/2),f=r((e-n)/2),u=a((n-e)/2),g=r((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*u,o*c);break;case"YXY":s.set(l*u,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*u,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mh(s,e){if(e.constructor===Float32Array)return s;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function wh(s,e){if(e.constructor===Float32Array)return s;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Nl={DEG2RAD:Ua,RAD2DEG:as,generateUUID:Gn,clamp:nt,euclideanModulo:yh,mapLinear:dp,inverseLerp:up,lerp:Oa,damp:fp,pingpong:pp,smoothstep:mp,smootherstep:gp,randInt:bp,randFloat:xp,randFloatSpread:vp,seededRandom:yp,degToRad:_p,radToDeg:Mp,isPowerOfTwo:wp,ceilPowerOfTwo:Sp,floorPowerOfTwo:_h,setQuaternionFromProperEuler:Tp,normalize:wh,denormalize:Mh},oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=a[r+0],u=a[r+1],g=a[r+2],x=a[r+3];if(d!==x||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*x;m<0&&(f=-f,u=-u,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),M=Math.sin(b);p=Math.sin(p*b)/M,o=Math.sin(o*b)/M,l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+x*o}else{l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,a,r){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=a[r],f=a[r+1],u=a[r+2],g=a[r+3];return e[t]=o*g+h*d+l*u-c*f,e[t+1]=l*g+h*f+c*d-o*u,e[t+2]=c*g+h*u+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(a/2),f=l(n/2),u=l(i/2),g=l(a/2);switch(r){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(a-c)*u,this._z=(r-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(a+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(a-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(r-i)/u,this._x=(a+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*i-o*n),h=2*(o*t-a*i),d=2*(a*n-r*t);return this.x=t+l*c+r*d-o*h,this.y=n+l*h+o*c-a*d,this.z=i+l*d+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new U,Td=new nn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c)}set(e,t,n,i,a,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=i[0],m=i[3],p=i[6],b=i[1],M=i[4],v=i[7],S=i[2],T=i[5],y=i[8];return a[0]=r*x+o*b+l*S,a[3]=r*m+o*M+l*T,a[6]=r*p+o*v+l*y,a[1]=c*x+h*b+d*S,a[4]=c*m+h*M+d*T,a[7]=c*p+h*v+d*y,a[2]=f*x+u*b+g*S,a[5]=f*m+u*M+g*T,a[8]=f*p+u*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*r-o*c,f=o*l-h*a,u=c*a-r*l,g=t*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*r)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*a-o*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-i*c,i*l,-i*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rc.makeScale(e,t)),this}rotate(e){return ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Je,Ed=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let s={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===vt&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===vt&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Ga:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[tn]:{primaries:e,whitePoint:n,transfer:Ga,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}var at=Ep();function di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var As,wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=qs("canvas")),As.width=e.width,As.height=e.height;let i=As.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=di(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ap=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(oc(i[r].image)):a.push(oc(i[r]))}else a=oc(i);n.url=a}return t||(e.images[this.uuid]=n),n}};function oc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Rp=0,lc=new U,Bt=class s extends Kn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Mn,i=Mn,a=Ot,r=En,o=An,l=hn,c=s.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Gn(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=oh;Bt.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(u+1)/2,S=(p+1)/2,T=(h+f)/4,y=(d+x)/4,w=(g+m)/4;return M>v&&M>S?M<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(M),i=T/n,a=y/n):v>S?v<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(v),n=T/i,a=w/i):S<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(S),n=y/a,i=w/a),this.set(n,i,a,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let i=n.count;for(let a=0;a<i;a++)this.textures[a]=new Bt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new js(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends So{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Va=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,a,r,o,l,c,h,d,f,u,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,c,h,d,f,u,g,x,m)}set(e,t,n,i,a,r,o,l,c,h,d,f,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Rs.setFromMatrixColumn(e,0).length(),a=1/Rs.setFromMatrixColumn(e,1).length(),r=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let f=r*h,u=r*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+u*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,g=c*h,x=c*d;t[0]=f+x*o,t[4]=g*o-u,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-o,t[2]=u*o-g,t[6]=x+f*o,t[10]=r*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,g=c*h,x=c*d;t[0]=f-x*o,t[4]=-r*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=r*h,t[9]=x-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let f=r*h,u=r*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,u=r*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*d,t[8]=g*d+u,t[1]=d,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=r*l,u=r*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=r*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cp,e,Pp)}lookAt(e,t,n){let i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Ri.crossVectors(n,un),Ri.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ri.crossVectors(n,un)),Ri.normalize(),zr.crossVectors(un,Ri),i[0]=Ri.x,i[4]=zr.x,i[8]=un.x,i[1]=Ri.y,i[5]=zr.y,i[9]=un.y,i[2]=Ri.z,i[6]=zr.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],M=n[7],v=n[11],S=n[15],T=i[0],y=i[4],w=i[8],P=i[12],C=i[1],k=i[5],N=i[9],B=i[13],L=i[2],H=i[6],X=i[10],q=i[14],se=i[3],j=i[7],$=i[11],ee=i[15];return a[0]=r*T+o*C+l*L+c*se,a[4]=r*y+o*k+l*H+c*j,a[8]=r*w+o*N+l*X+c*$,a[12]=r*P+o*B+l*q+c*ee,a[1]=h*T+d*C+f*L+u*se,a[5]=h*y+d*k+f*H+u*j,a[9]=h*w+d*N+f*X+u*$,a[13]=h*P+d*B+f*q+u*ee,a[2]=g*T+x*C+m*L+p*se,a[6]=g*y+x*k+m*H+p*j,a[10]=g*w+x*N+m*X+p*$,a[14]=g*P+x*B+m*q+p*ee,a[3]=b*T+M*C+v*L+S*se,a[7]=b*y+M*k+v*H+S*j,a[11]=b*w+M*N+v*X+S*$,a[15]=b*P+M*B+v*q+S*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15],b=l*u-c*f,M=o*u-c*d,v=o*f-l*d,S=r*u-c*h,T=r*f-l*h,y=r*d-o*h;return t*(x*b-m*M+p*v)-n*(g*b-m*S+p*T)+i*(g*M-x*S+p*y)-a*(g*v-x*T+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(a*h-o*l)+i*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=t*o-n*r,M=t*l-i*r,v=t*c-a*r,S=n*l-i*o,T=n*c-a*o,y=i*c-a*l,w=h*x-d*g,P=h*m-f*g,C=h*p-u*g,k=d*m-f*x,N=d*p-u*x,B=f*p-u*m,L=b*B-M*N+v*k+S*C-T*P+y*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/L;return e[0]=(o*B-l*N+c*k)*H,e[1]=(i*N-n*B-a*k)*H,e[2]=(x*y-m*T+p*S)*H,e[3]=(f*T-d*y-u*S)*H,e[4]=(l*C-r*B-c*P)*H,e[5]=(t*B-i*C+a*P)*H,e[6]=(m*v-g*y-p*M)*H,e[7]=(h*y-f*v+u*M)*H,e[8]=(r*N-o*C+c*w)*H,e[9]=(n*C-t*N-a*w)*H,e[10]=(g*T-x*v+p*b)*H,e[11]=(d*v-h*T-u*b)*H,e[12]=(o*P-r*k-l*w)*H,e[13]=(t*k-n*P+i*w)*H,e[14]=(x*M-g*S-m*b)*H,e[15]=(h*S-d*M+f*b)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,d=o+o,f=a*c,u=a*h,g=a*d,x=r*h,m=r*d,p=o*d,b=l*c,M=l*h,v=l*d,S=n.x,T=n.y,y=n.z;return i[0]=(1-(x+p))*S,i[1]=(u+v)*S,i[2]=(g-M)*S,i[3]=0,i[4]=(u-v)*T,i[5]=(1-(f+p))*T,i[6]=(m+b)*T,i[7]=0,i[8]=(g+M)*y,i[9]=(m-b)*y,i[10]=(1-(f+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Rs.set(i[0],i[1],i[2]).length(),o=Rs.set(i[4],i[5],i[6]).length(),l=Rs.set(i[8],i[9],i[10]).length();a<0&&(r=-r),Dn.copy(this);let c=1/r,h=1/o,d=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,t.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,i,a,r,o=wn,l=!1){let c=this.elements,h=2*a/(t-e),d=2*a/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),g,x;if(l)g=a/(r-a),x=r*a/(r-a);else if(o===wn)g=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Ws)g=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=wn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),g,x;if(l)g=1/(r-a),x=r/(r-a);else if(o===wn)g=-2/(r-a),x=-(r+a)/(r-a);else if(o===Ws)g=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rs=new U,Dn=new Ke,Cp=new U(0,0,0),Pp=new U(1,1,1),Ri=new U,zr=new U,un=new U,Rd=new Ke,Cd=new nn,fi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-nt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ip=0,Pd=new U,Cs=new nn,ai=new Ke,Gr=new U,Aa=new U,kp=new U,Lp=new nn,Id=new U(1,0,0),kd=new U(0,1,0),Ld=new U(0,0,1),Dd={type:"added"},Dp={type:"removed"},Ps={type:"childadded",child:null},cc={type:"childremoved",child:null},St=class s extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new fi,n=new nn,i=new U(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Aa,Gr,this.up):ai.lookAt(Gr,Aa,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(ai),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dp),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*i,a[13]+=n-a[1]*t-a[5]*n-a[9]*i,a[14]+=i-a[2]*t-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),f=r(e.skeletons),u=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};St.DEFAULT_UP=new U(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function hc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=yh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=hc(r,a,e+1/3),this.g=hc(r,a,e),this.b=hc(r,a,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(a){a!==void 0&&parseFloat(a)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return at.workingToColorSpace(Yt.copy(this),e),Math.round(nt(Yt.r*255,0,255))*65536+Math.round(nt(Yt.g*255,0,255))*256+Math.round(nt(Yt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,i=Yt.g,a=Yt.b,r=Math.max(n,i,a),o=Math.min(n,i,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=It){at.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,i=Yt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Hr);let n=Oa(Ci.h,Hr.h,t),i=Oa(Ci.s,Hr.s,t),a=Oa(Ci.l,Hr.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new ze;ze.NAMES=ef;var Wa=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new U,ri=new U,dc=new U,oi=new U,Is=new U,ks=new U,Nd=new U,uc=new U,fc=new U,pc=new U,mc=new bt,gc=new bt,bc=new bt,Di=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Nn.subVectors(e,t),i.cross(Nn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Nn.subVectors(i,t),ri.subVectors(n,t),dc.subVectors(e,t);let r=Nn.dot(Nn),o=Nn.dot(ri),l=Nn.dot(dc),c=ri.dot(ri),h=ri.dot(dc),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(r*h-o*l)*f;return a.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,i,a,r,o,l){return this.getBarycoord(e,t,n,i,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,oi.x),l.addScaledVector(r,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,n,i,a,r){return mc.setScalar(0),gc.setScalar(0),bc.setScalar(0),mc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(mc,a.x),r.addScaledVector(gc,a.y),r.addScaledVector(bc,a.z),r}static isFrontFacing(e,t,n,i){return Nn.subVectors(n,t),ri.subVectors(e,t),Nn.cross(ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Nn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,a=this.c,r,o;Is.subVectors(i,n),ks.subVectors(a,n),uc.subVectors(e,n);let l=Is.dot(uc),c=ks.dot(uc);if(l<=0&&c<=0)return t.copy(n);fc.subVectors(e,i);let h=Is.dot(fc),d=ks.dot(fc);if(h>=0&&d<=h)return t.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(Is,r);pc.subVectors(e,a);let u=Is.dot(pc),g=ks.dot(pc);if(g>=0&&u<=g)return t.copy(a);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ks,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Nd.subVectors(a,i),o=(d-h)/(d-h+(u-g)),t.copy(i).addScaledVector(Nd,o);let p=1/(m+x+f);return r=x*p,o=f*p,t.copy(n).addScaledVector(Is,r).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Fn):Fn.fromBufferAttribute(a,r),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}let i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),Wr.subVectors(this.max,Ra),Ls.subVectors(e.a,Ra),Ds.subVectors(e.b,Ra),Ns.subVectors(e.c,Ra),Pi.subVectors(Ds,Ls),Ii.subVectors(Ns,Ds),Zi.subVectors(Ls,Ns);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Zi.z,Zi.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Zi.z,0,-Zi.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Zi.y,Zi.x,0];return!xc(t,Ls,Ds,Ns,Wr)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Ls,Ds,Ns,Wr))?!1:(qr.crossVectors(Pi,Ii),t=[qr.x,qr.y,qr.z],xc(t,Ls,Ds,Ns,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new U,new U,new U,new U,new U,new U,new U,new U],Fn=new U,Vr=new mn,Ls=new U,Ds=new U,Ns=new U,Pi=new U,Ii=new U,Zi=new U,Ra=new U,Wr=new U,qr=new U,Qi=new U;function xc(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Qi.fromArray(s,a);let o=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Lt=new U,Xr=new oe,Fp=0,ht=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?Dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wh(e,this.array)}};var qa=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xa=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Up=new mn,Ca=new U,vc=new U,on=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ca,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(vc)),this.expandByPoint(Ca.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Op=0,_n=new Ke,yc=new St,Fs=new U,fn=new mn,Pa=new mn,Vt=new U,lt=class s extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?Xa:qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Je().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let a=t[n];fn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(fn.min,Pa.min),fn.expandByPoint(Vt),Vt.addVectors(fn.max,Pa.max),fn.expandByPoint(Vt)):(fn.expandByPoint(Pa.min),fn.expandByPoint(Pa.max))}fn.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)Vt.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Vt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vt.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(e,c),Vt.add(Fs)),i=Math.max(i,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let h=new U,d=new U,f=new U,u=new oe,g=new oe,x=new oe,m=new U,p=new U;function b(P,C,k){c[P]=c[C]=c[k]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,k),u.fromBufferAttribute(a,P),g.fromBufferAttribute(a,C),x.fromBufferAttribute(a,k),d.sub(h),f.sub(h),g.sub(u),x.sub(u);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(N),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(N),o[P].add(m),o[C].add(m),o[k].add(m),l[P].add(p),l[C].add(p),l[k].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,C=M.length;P<C;++P){let k=M[P],N=k.start,B=k.count;for(let L=N,H=N+B;L<H;L+=3)b(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new U,S=new U,T=new U,y=new U;function w(P){T.fromBufferAttribute(i,P),y.copy(T);let C=o[P];v.copy(C),v.sub(T.multiplyScalar(T.dot(C))).normalize(),S.crossVectors(y,C);let N=S.dot(l[P])<0?-1:1;r.setXYZW(P,v.x,v.y,v.z,N)}for(let P=0,C=n.count;P<C;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new U,a=new U,r=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,a),d.subVectors(i,a),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new ht(f,h,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],d=a[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Gn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var en=new U,$s=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Dl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wh(e,this.data.array)}},_c=new U,Bp=new U,zp=new Je,Un=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_c.subVectors(n,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(_c),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zp.getNormalMatrix(e),i=this.coplanarPoint(_c).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gp=0,ln=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=ha,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Qc,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new U,Mc=new U,jr=new U,Kr=new U,Ni=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Mc.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(Mc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(jr),o=Kr.dot(this.direction),l=-Kr.dot(jr),c=Kr.lengthSq(),h=Math.abs(1-r*r),d,f,u,g;if(h>0)if(d=r*l-o,f=r*o-l,g=a*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,u=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),u=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-a,-l),a),u=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),u=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Mc).addScaledVector(jr,f),u}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,a=e.radius*e.radius;if(i>a)return null;let r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(a=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(a=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,i,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-r.x,f=e.y-r.y,u=e.z-r.z,g=t.x-r.x,x=t.y-r.y,m=t.z-r.z,p=n.x-r.x,b=n.y-r.y,M=n.z-r.z,v=Math.abs(l),S=Math.abs(c),T=Math.abs(h),y,w,P,C,k,N,B,L,H,X,q,se;if(v>=S&&v>=T?(P=l,N=d,H=g,se=p,l>=0?(y=c,w=h,C=f,k=u,B=x,L=m,X=b,q=M):(y=h,w=c,C=u,k=f,B=m,L=x,X=M,q=b)):S>=T?(P=c,N=f,H=x,se=b,c>=0?(y=h,w=l,C=u,k=d,B=m,L=g,X=M,q=p):(y=l,w=h,C=d,k=u,B=g,L=m,X=p,q=M)):(P=h,N=u,H=m,se=M,h>=0?(y=l,w=c,C=d,k=f,B=g,L=x,X=p,q=b):(y=c,w=l,C=f,k=d,B=x,L=g,X=b,q=p)),P===0)return null;let j=y/P,$=w/P,ee=1/P,Ae=C-j*N,Ce=k-$*N,K=B-j*H,ue=L-$*H,we=X-j*se,Ne=q-$*se,Me=we*ue-Ne*K,Be=Ae*Ne-Ce*we,ct=K*Ce-ue*Ae;if(i){if(Me<0||Be<0||ct<0)return null}else if((Me<0||Be<0||ct<0)&&(Me>0||Be>0||ct>0))return null;let Ge=Me+Be+ct;if(Ge===0)return null;let Qe=ee*(Me*N+Be*H+ct*se);return(Ge>0?Qe<0:Qe>0)?null:this.at(Qe/Ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ud=new Ke,es=new Ni,Jr=new on,Od=new U,Yr=new U,$r=new U,Zr=new U,wc=new U,Qr=new U,Bd=new U,eo=new U,Ze=class extends St{constructor(e=new lt,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(a&&o){Qr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(wc.fromBufferAttribute(d,e),r?Qr.addScaledVector(wc,h):Qr.addScaledVector(wc.sub(t),h))}t.add(Qr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(a),es.copy(e.ray).recast(e.near),!(Jr.containsPoint(es.origin)===!1&&(es.intersectSphere(Jr,Od)===null||es.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Ud.copy(a).invert(),es.copy(e.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let i,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,f=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=r[m.materialIndex],b=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,S=M;v<S;v+=3){let T=o.getX(v),y=o.getX(v+1),w=o.getX(v+2);i=to(this,p,e,n,c,h,d,T,y,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);i=to(this,r,e,n,c,h,d,b,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=r[m.materialIndex],b=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,S=M;v<S;v+=3){let T=v,y=v+1,w=v+2;i=to(this,p,e,n,c,h,d,T,y,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=m,M=m+1,v=m+2;i=to(this,r,e,n,c,h,d,b,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Hp(s,e,t,n,i,a,r,o){let l;if(e.side===Xt?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,e.side===bn,o),l===null)return null;eo.copy(o),eo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(eo);return c<t.near||c>t.far?null:{distance:c,point:eo.clone(),object:s}}function to(s,e,t,n,i,a,r,o,l,c){s.getVertexPosition(o,Yr),s.getVertexPosition(l,$r),s.getVertexPosition(c,Zr);let h=Hp(s,e,t,n,Yr,$r,Zr,Bd);if(h){let d=new U;Di.getBarycoord(Bd,Yr,$r,Zr,d),i&&(h.uv=Di.getInterpolatedAttribute(i,o,l,c,d,new oe)),a&&(h.uv1=Di.getInterpolatedAttribute(a,o,l,c,d,new oe)),r&&(h.normal=Di.getInterpolatedAttribute(r,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Di.getNormal(Yr,$r,Zr,f.normal),h.face=f,h.barycoord=d}return h}var Ia=new bt,zd=new bt,Gd=new bt,Vp=new bt,Hd=new Ke,no=new U,Sc=new on,Vd=new Ke,Tc=new Ni,ja=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kc,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,no),this.boundingBox.expandByPoint(no)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,no),this.boundingSphere.expandByPoint(no)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(i),e.ray.intersectsSphere(Sc)!==!1&&(Vd.copy(i).invert(),Tc.copy(e.ray).applyMatrix4(Vd),!(this.boundingBox!==null&&Tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Tc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;zd.fromBufferAttribute(i.attributes.skinIndex,e),Gd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ia.copy(t),t.set(0,0,0,0)):(Ia.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=Gd.getComponent(a);if(r!==0){let o=zd.getComponent(a);Hd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Vp.copy(Ia).applyMatrix4(Hd),r)}}return t.isVector4&&(t.w=Ia.w),t.applyMatrix4(this.bindMatrixInverse)}},Zs=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qs=class extends Bt{constructor(e=null,t=1,n=1,i,a,r,o,l,c=kt,h=kt,d,f){super(null,r,o,l,c,h,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wd=new Ke,Wp=new Ke,Ka=class s{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,r=e.length;a<r;a++){let o=e[a]?e[a].matrixWorld:Wp;Wd.multiplyMatrices(o,t[a]),Wd.toArray(n,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qs(t,e,e,An,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let a=e.bones[n],r=t[a];r===void 0&&(Ue("Skeleton: No bone found with UUID:",a),r=new Zs),this.bones.push(r),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,a=t.length;i<a;i++){let r=t[i];e.bones.push(r.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Sn=class extends ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new Ke,qd=new Ke,io=[],Xd=new mn,qp=new Ke,ka=new Ze,La=new on,pi=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,qp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Xd.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),La.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(La)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(n),e.ray.intersectsSphere(La)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Us),qd.multiplyMatrices(n,Us),ka.matrixWorld=qd,ka.raycast(e,io);for(let r=0,o=io.length;r<o;r++){let l=io[r];l.instanceId=a,l.object=this,t.push(l)}io.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(i*this.count),i,this.count,Qo,xn));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new on,Xp=new oe(.5,.5),so=new U,Fi=class{constructor(e=new Un,t=new Un,n=new Un,i=new Un,a=new Un,r=new Un){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],f=a[6],u=a[7],g=a[8],x=a[9],m=a[10],p=a[11],b=a[12],M=a[13],v=a[14],S=a[15];if(i[0].setComponents(c-r,u-h,p-g,S-b).normalize(),i[1].setComponents(c+r,u+h,p+g,S+b).normalize(),i[2].setComponents(c+o,u+d,p+x,S+M).normalize(),i[3].setComponents(c-o,u-d,p-x,S-M).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,u-f,p-m,S-v).normalize();else if(i[4].setComponents(c-l,u-f,p-m,S-v).normalize(),t===wn)i[5].setComponents(c+l,u+f,p+m,S+v).normalize();else if(t===Ws)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=Xp.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(so.x=i.normal.x>0?e.max.x:e.min.x,so.y=i.normal.y>0?e.max.y:e.min.y,so.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jd=new Ke,Eo=class s{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let a=t[i];jd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new Fi),n[i].setFromProjectionMatrix(jd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Fi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var ea=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ao=new U,Ro=new U,Kd=new Ke,Da=new Ni,ao=new on,Ec=new U,Jd=new U,rs=class extends St{constructor(e=new lt,t=new ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)Ao.fromBufferAttribute(t,i-1),Ro.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ao.distanceTo(Ro);e.setAttribute("lineDistance",new je(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(i),ao.radius+=a,e.ray.intersectsSphere(ao)===!1)return;Kd.copy(i).invert(),Da.copy(e.ray).applyMatrix4(Kd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=u,m=g-1;x<m;x+=c){let p=h.getX(x),b=h.getX(x+1),M=ro(this,e,Da,l,p,b,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=ro(this,e,Da,l,x,m,g-1);p&&t.push(p)}}else{let u=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let x=u,m=g-1;x<m;x+=c){let p=ro(this,e,Da,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ro(this,e,Da,l,g-1,u,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function ro(s,e,t,n,i,a,r){let o=s.geometry.attributes.position;if(Ao.fromBufferAttribute(o,i),Ro.fromBufferAttribute(o,a),t.distanceSqToSegment(Ao,Ro,Ec,Jd)>n)return;Ec.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ec);if(!(c<e.near||c>e.far))return{distance:c,point:Jd.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}var Yd=new U,$d=new U,os=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)Yd.fromBufferAttribute(t,i),$d.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yd.distanceTo($d);e.setAttribute("lineDistance",new je(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ja=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ui=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zd=new Ke,Uc=new Ni,oo=new on,lo=new U,ls=class extends St{constructor(e=new lt,t=new Ui){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=a,e.ray.intersectsSphere(oo)===!1)return;Zd.copy(i).invert(),Uc.copy(e.ray).applyMatrix4(Zd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let g=f,x=u;g<x;g++){let m=c.getX(g);lo.fromBufferAttribute(d,m),Qd(lo,m,l,i,e,t,this)}}else{let f=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let g=f,x=u;g<x;g++)lo.fromBufferAttribute(d,g),Qd(lo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Qd(s,e,t,n,i,a,r){let o=Uc.distanceSqToPoint(s);if(o<t){let l=new U;Uc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Ya=class extends Bt{constructor(e=[],t=xs,n,i,a,r,o,l,c,h){super(e,t,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$a=class extends Bt{constructor(e,t,n,i,a,r,o,l,c){super(e,t,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Bt{constructor(e,t,n=Bn,i,a,r,o=kt,l=kt,c,h=ui,d=1){if(h!==ui&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Za=class extends mi{constructor(e,t=Bn,n=xs,i,a,r=kt,o=kt,l,c=ui){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qt=class s extends lt{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};let o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,a,4),g("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function g(x,m,p,b,M,v,S,T,y,w,P){let C=v/y,k=S/w,N=v/2,B=S/2,L=T/2,H=y+1,X=w+1,q=0,se=0,j=new U;for(let $=0;$<X;$++){let ee=$*k-B;for(let Ae=0;Ae<H;Ae++){let Ce=Ae*C-N;j[x]=Ce*b,j[m]=ee*M,j[p]=L,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=T>0?1:-1,h.push(j.x,j.y,j.z),d.push(Ae/y),d.push(1-$/w),q+=1}}for(let $=0;$<w;$++)for(let ee=0;ee<y;ee++){let Ae=f+ee+H*$,Ce=f+ee+H*($+1),K=f+(ee+1)+H*($+1),ue=f+(ee+1)+H*$;l.push(Ae,Ce,ue),l.push(Ce,K,ue),se+=6}o.addGroup(u,se,P),u+=se,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cs=class s extends lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let a=[],r=[],o=[],l=[],c=new U,h=new oe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*i;c.x=e*Math.cos(u),c.y=e*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},On=class s extends lt{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),a=Math.floor(a);let h=[],d=[],f=[],u=[],g=0,x=[],m=n/2,p=0;b(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(u,2));function b(){let v=new U,S=new U,T=0,y=(t-e)/n;for(let w=0;w<=a;w++){let P=[],C=w/a,k=C*(t-e)+e;for(let N=0;N<=i;N++){let B=N/i,L=B*l+o,H=Math.sin(L),X=Math.cos(L);S.x=k*H,S.y=-C*n+m,S.z=k*X,d.push(S.x,S.y,S.z),v.set(H,y,X).normalize(),f.push(v.x,v.y,v.z),u.push(B,1-C),P.push(g++)}x.push(P)}for(let w=0;w<i;w++)for(let P=0;P<a;P++){let C=x[P][w],k=x[P+1][w],N=x[P+1][w+1],B=x[P][w+1];(e>0||P!==0)&&(h.push(C,k,B),T+=3),(t>0||P!==a-1)&&(h.push(k,N,B),T+=3)}c.addGroup(p,T,0),p+=T}function M(v){let S=g,T=new oe,y=new U,w=0,P=v===!0?e:t,C=v===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,m*C,0),f.push(0,C,0),u.push(.5,.5),g++;let k=g;for(let N=0;N<=i;N++){let L=N/i*l+o,H=Math.cos(L),X=Math.sin(L);y.x=P*X,y.y=m*C,y.z=P*H,d.push(y.x,y.y,y.z),f.push(0,C,0),T.x=H*.5+.5,T.y=X*.5*C+.5,u.push(T.x,T.y),g++}for(let N=0;N<i;N++){let B=S+N,L=k+N;v===!0?h.push(L,L+1,B):h.push(L+1,L,B),w+=3}c.addGroup(p,w,v===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Co=class s extends lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let a=[],r=[];o(i),c(n),h(),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(a.slice(),3)),this.setAttribute("uv",new je(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new U,v=new U,S=new U;for(let T=0;T<t.length;T+=3)u(t[T+0],M),u(t[T+1],v),u(t[T+2],S),l(M,v,S,b)}function l(b,M,v,S){let T=S+1,y=[];for(let w=0;w<=T;w++){y[w]=[];let P=b.clone().lerp(v,w/T),C=M.clone().lerp(v,w/T),k=T-w;for(let N=0;N<=k;N++)N===0&&w===T?y[w][N]=P:y[w][N]=P.clone().lerp(C,N/k)}for(let w=0;w<T;w++)for(let P=0;P<2*(T-w)-1;P++){let C=Math.floor(P/2);P%2===0?(f(y[w][C+1]),f(y[w+1][C]),f(y[w][C])):(f(y[w][C+1]),f(y[w+1][C+1]),f(y[w+1][C]))}}function c(b){let M=new U;for(let v=0;v<a.length;v+=3)M.x=a[v+0],M.y=a[v+1],M.z=a[v+2],M.normalize().multiplyScalar(b),a[v+0]=M.x,a[v+1]=M.y,a[v+2]=M.z}function h(){let b=new U;for(let M=0;M<a.length;M+=3){b.x=a[M+0],b.y=a[M+1],b.z=a[M+2];let v=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;r.push(v,1-S)}g(),d()}function d(){for(let b=0;b<r.length;b+=6){let M=r[b+0],v=r[b+2],S=r[b+4],T=Math.max(M,v,S),y=Math.min(M,v,S);T>.9&&y<.1&&(M<.2&&(r[b+0]+=1),v<.2&&(r[b+2]+=1),S<.2&&(r[b+4]+=1))}}function f(b){a.push(b.x,b.y,b.z)}function u(b,M){let v=b*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let b=new U,M=new U,v=new U,S=new U,T=new oe,y=new oe,w=new oe;for(let P=0,C=0;P<a.length;P+=9,C+=6){b.set(a[P+0],a[P+1],a[P+2]),M.set(a[P+3],a[P+4],a[P+5]),v.set(a[P+6],a[P+7],a[P+8]),T.set(r[C+0],r[C+1]),y.set(r[C+2],r[C+3]),w.set(r[C+4],r[C+5]),S.copy(b).add(M).add(v).divideScalar(3);let k=m(S);x(T,C+0,b,k),x(y,C+2,M,k),x(w,C+4,v,k)}}function x(b,M,v,S){S<0&&b.x===1&&(r[M]=b.x-1),v.x===0&&v.z===0&&(r[M]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,a=n.length,r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-r,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);let h=n[i],f=n[i+1]-h,u=(r-h)/f;return(i+u)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);let r=this.getPoint(i),o=this.getPoint(a),l=t||(r.isVector2?new oe:new U);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],a=[],r=[],o=new U,l=new Ke;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new U)}a[0]=new U,r[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nt(i[u-1].dot(i[u]),-1,1));a[u].applyMatrix4(l.makeRotationAxis(o,g))}r[u].crossVectors(i[u],a[u])}if(t===!0){let u=Math.acos(nt(a[0].dot(a[e]),-1,1));u/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(u=-u);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],a[g])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends gn{constructor(e=0,t=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new oe){let n=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Po=class extends ta{constructor(e,t,n,i,a,r){super(e,t,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let s=0,e=0,t=0,n=0;function i(a,r,o,l){s=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){i(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,d){let f=(r-a)/c-(o-a)/(c+h)+(o-r)/h,u=(o-r)/h-(l-r)/(h+d)+(l-o)/d;f*=h,u*=h,i(r,o,f,u)},calc:function(a){let r=a*a,o=r*a;return s+e*a+t*r+n*o}}}var eu=new U,tu=new U,Ac=new Sh,Rc=new Sh,Cc=new Sh,Io=class extends gn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,a=i.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(tu.subVectors(i[0],i[1]).add(i[0]),c=tu);let d=i[o%a],f=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(eu.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=eu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ac.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,x,m),Rc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,x,m),Cc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Rc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Cc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Ac.calc(l),Rc.calc(l),Cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nu(s,e,t,n,i){let a=(n-e)*.5,r=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*s+t}function jp(s,e){let t=1-s;return t*t*e}function Kp(s,e){return 2*(1-s)*s*e}function Jp(s,e){return s*s*e}function Ba(s,e,t,n){return jp(s,e)+Kp(s,t)+Jp(s,n)}function Yp(s,e){let t=1-s;return t*t*t*e}function $p(s,e){let t=1-s;return 3*t*t*s*e}function Zp(s,e){return 3*(1-s)*s*s*e}function Qp(s,e){return s*s*s*e}function za(s,e,t,n,i){return Yp(s,e)+$p(s,t)+Zp(s,n)+Qp(s,i)}var er=class extends gn{constructor(e=new oe,t=new oe,n=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new oe){let n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(za(e,i.x,a.x,r.x,o.x),za(e,i.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends gn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(za(e,i.x,a.x,r.x,o.x),za(e,i.y,a.y,r.y,o.y),za(e,i.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tr=class extends gn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends gn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends gn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Ba(e,i.x,a.x,r.x),Ba(e,i.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends gn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Ba(e,i.x,a.x,r.x),Ba(e,i.y,a.y,r.y),Ba(e,i.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ir=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,i=this.points,a=(i.length-1)*e,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(nu(o,l.x,c.x,h.x,d.x),nu(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new oe().fromArray(i))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Io,CubicBezierCurve:er,CubicBezierCurve3:ko,EllipseCurve:ta,LineCurve:tr,LineCurve3:Lo,QuadraticBezierCurve:nr,QuadraticBezierCurve3:Do,SplineCurve:ir}),No=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=n){let r=i[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,a=this.curves;i<a.length;i++){let r=a[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Oc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},sr=class extends No{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tr(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let a=new nr(this.currentPoint.clone(),new oe(e,t),new oe(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,r){let o=new er(this.currentPoint.clone(),new oe(e,t),new oe(n,i),new oe(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ir(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,a,r),this}absarc(e,t,n,i,a,r){return this.absellipse(e,t,n,n,i,a,r),this}ellipse(e,t,n,i,a,r,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,a,r,o,l),this}absellipse(e,t,n,i,a,r,o,l){let c=new ta(e,t,n,i,a,r,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jn=class extends sr{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new sr().fromJSON(i))}return this}};function em(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,a=tf(s,0,i,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(n&&(a=am(s,e,a,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let f=t;f<i;f+=t){let u=s[f],g=s[f+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ar(a,r,t,o,l,c,0),r}function tf(s,e,t,n,i){let a;if(i===gm(s,e,t,n)>0)for(let r=e;r<t;r+=n)a=iu(r/n|0,s[r],s[r+1],a);else for(let r=t-n;r>=e;r-=n)a=iu(r/n|0,s[r],s[r+1],a);return a&&na(a,a.next)&&(or(a),a=a.next),a}function hs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(na(t,t.next)||Ct(t.prev,t,t.next)===0)){if(or(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ar(s,e,t,n,i,a,r){if(!s)return;!r&&a&&hm(s,n,i,a);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(a?nm(s,n,i,a):tm(s)){e.push(l.i,s.i,c.i),or(s),s=c.next,o=c.next;continue}if(s=c,s===o){r?r===1?(s=im(hs(s),e),ar(s,e,t,n,i,a,2)):r===2&&sm(s,e,t,n,i,a):ar(hs(s),e,t,n,i,a,1);break}}}function tm(s){let e=s.prev,t=s,n=s.next;if(Ct(e,t,n)>=0)return!1;let i=e.x,a=t.x,r=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,a,r),d=Math.min(o,l,c),f=Math.max(i,a,r),u=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Na(i,o,a,l,r,c,g.x,g.y)&&Ct(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nm(s,e,t,n){let i=s.prev,a=s,r=s.next;if(Ct(i,a,r)>=0)return!1;let o=i.x,l=a.x,c=r.x,h=i.y,d=a.y,f=r.y,u=Math.min(o,l,c),g=Math.min(h,d,f),x=Math.max(o,l,c),m=Math.max(h,d,f),p=Bc(u,g,e,t,n),b=Bc(x,m,e,t,n),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&Na(o,h,l,d,c,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&Na(o,h,l,d,c,f,v.x,v.y)&&Ct(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==r&&Na(o,h,l,d,c,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==r&&Na(o,h,l,d,c,f,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function im(s,e){let t=s;do{let n=t.prev,i=t.next.next;!na(n,i)&&sf(n,t,t.next,i)&&rr(n,i)&&rr(i,n)&&(e.push(n.i,t.i,i.i),or(t),or(t.next),t=s=i),t=t.next}while(t!==s);return hs(t)}function sm(s,e,t,n,i,a){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&fm(r,o)){let l=af(r,o);r=hs(r,r.next),l=hs(l,l.next),ar(r,e,t,n,i,a,0),ar(l,e,t,n,i,a,0);return}o=o.next}r=r.next}while(r!==s)}function am(s,e,t,n){let i=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*n,l=a<r-1?e[a+1]*n:s.length,c=tf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(um(c))}i.sort(rm);for(let a=0;a<i.length;a++)t=om(i[a],t);return t}function rm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function om(s,e){let t=lm(s,e);if(!t)return e;let n=af(t,s);return hs(n,n.next),hs(t,t.next)}function lm(s,e){let t=e,n=s.x,i=s.y,a=-1/0,r;if(na(s,t))return t;do{if(na(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>a&&(a=d,r=t.x<t.next.x?t:t.next,d===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&nf(i<c?n:a,i,l,c,i<c?a:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);rr(t,s)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&cm(r,t)))&&(r=t,h=d)}t=t.next}while(t!==o);return r}function cm(s,e){return Ct(s.prev,s,e.prev)<0&&Ct(e.next,s,s.next)<0}function hm(s,e,t,n){let i=s;do i.z===0&&(i.z=Bc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,dm(i)}function dm(s){let e,t=1;do{let n=s,i;s=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,l--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;n=r}a.nextZ=null,t*=2}while(e>1);return s}function Bc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function um(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function nf(s,e,t,n,i,a,r,o){return(i-r)*(e-o)>=(s-r)*(a-o)&&(s-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(i-r)*(n-o)}function Na(s,e,t,n,i,a,r,o){return!(s===r&&e===o)&&nf(s,e,t,n,i,a,r,o)}function fm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!pm(s,e)&&(rr(s,e)&&rr(e,s)&&mm(s,e)&&(Ct(s.prev,s,e.prev)||Ct(s,e.prev,e))||na(s,e)&&Ct(s.prev,s,s.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function na(s,e){return s.x===e.x&&s.y===e.y}function sf(s,e,t,n){let i=ho(Ct(s,e,t)),a=ho(Ct(s,e,n)),r=ho(Ct(t,n,s)),o=ho(Ct(t,n,e));return!!(i!==a&&r!==o||i===0&&co(s,t,e)||a===0&&co(s,n,e)||r===0&&co(t,s,n)||o===0&&co(t,e,n))}function co(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ho(s){return s>0?1:s<0?-1:0}function pm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&sf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function rr(s,e){return Ct(s.prev,s,s.next)<0?Ct(s,e,s.next)>=0&&Ct(s,s.prev,e)>=0:Ct(s,e,s.prev)<0||Ct(s,s.next,e)<0}function mm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&i<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function af(s,e){let t=zc(s.i,s.x,s.y),n=zc(e.i,e.x,e.y),i=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function iu(s,e,t,n){let i=zc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function or(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function zc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gm(s,e,t,n){let i=0;for(let a=e,r=t-n;a<t;a+=n)i+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return i}var Gc=class{static triangulate(e,t,n=2){return em(e,t,n)}},qn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],a=[];su(e),au(n,e);let r=e.length;t.forEach(su);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,au(n,t[l]);let o=Gc.triangulate(n,i);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function su(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function au(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ia=class s extends lt{constructor(e=new Jn([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new je(i,3)),this.setAttribute("uv",new je(a,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:bm,M,v=!1,S,T,y,w;if(p){M=p.getSpacedPoints(h),v=!0,f=!1;let ne=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,ne),T=new U,y=new U,w=new U}f||(m=0,u=0,g=0,x=0);let P=o.extractPoints(c),C=P.shape,k=P.holes;if(!qn.isClockWise(C)){C=C.reverse();for(let ne=0,G=k.length;ne<G;ne++){let ie=k[ne];qn.isClockWise(ie)&&(k[ne]=ie.reverse())}}function B(ne){let ie=10000000000000001e-36,Te=ne[0];for(let le=1;le<=ne.length;le++){let Ve=le%ne.length,ke=ne[Ve],We=ke.x-Te.x,st=ke.y-Te.y,tt=We*We+st*st,z=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Te.x),Math.abs(Te.y)),_t=ie*z*z;if(tt<=_t){ne.splice(Ve,1),le--;continue}Te=ke}}B(C),k.forEach(B);let L=k.length,H=C;for(let ne=0;ne<L;ne++){let G=k[ne];C=C.concat(G)}function X(ne,G,ie){return G||Xe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(G,ie)}let q=C.length;function se(ne,G,ie){let Te,le,Ve,ke=ne.x-G.x,We=ne.y-G.y,st=ie.x-ne.x,tt=ie.y-ne.y,z=ke*ke+We*We,_t=ke*tt-We*st;if(Math.abs(_t)>Number.EPSILON){let Le=Math.sqrt(z),ft=Math.sqrt(st*st+tt*tt),fe=G.x-We/Le,mt=G.y+ke/Le,Fe=ie.x-tt/ft,He=ie.y+st/ft,I=((Fe-fe)*tt-(He-mt)*st)/(ke*tt-We*st);Te=fe+ke*I-ne.x,le=mt+We*I-ne.y;let E=Te*Te+le*le;if(E<=2)return new oe(Te,le);Ve=Math.sqrt(E/2)}else{let Le=!1;ke>Number.EPSILON?st>Number.EPSILON&&(Le=!0):ke<-Number.EPSILON?st<-Number.EPSILON&&(Le=!0):Math.sign(We)===Math.sign(tt)&&(Le=!0),Le?(Te=-We,le=ke,Ve=Math.sqrt(z)):(Te=ke,le=We,Ve=Math.sqrt(z/2))}return new oe(Te/Ve,le/Ve)}let j=[];for(let ne=0,G=H.length,ie=G-1,Te=ne+1;ne<G;ne++,ie++,Te++)ie===G&&(ie=0),Te===G&&(Te=0),j[ne]=se(H[ne],H[ie],H[Te]);let $=[],ee,Ae=j.concat();for(let ne=0,G=L;ne<G;ne++){let ie=k[ne];ee=[];for(let Te=0,le=ie.length,Ve=le-1,ke=Te+1;Te<le;Te++,Ve++,ke++)Ve===le&&(Ve=0),ke===le&&(ke=0),ee[Te]=se(ie[Te],ie[Ve],ie[ke]);$.push(ee),Ae=Ae.concat(ee)}let Ce;if(m===0)Ce=qn.triangulateShape(H,k);else{let ne=[],G=[];for(let ie=0;ie<m;ie++){let Te=ie/m,le=u*Math.cos(Te*Math.PI/2),Ve=g*Math.sin(Te*Math.PI/2)+x;for(let ke=0,We=H.length;ke<We;ke++){let st=X(H[ke],j[ke],Ve);Be(st.x,st.y,-le),Te===0&&ne.push(st)}for(let ke=0,We=L;ke<We;ke++){let st=k[ke];ee=$[ke];let tt=[];for(let z=0,_t=st.length;z<_t;z++){let Le=X(st[z],ee[z],Ve);Be(Le.x,Le.y,-le),Te===0&&tt.push(Le)}Te===0&&G.push(tt)}}Ce=qn.triangulateShape(ne,G)}let K=Ce.length,ue=g+x;for(let ne=0;ne<q;ne++){let G=f?X(C[ne],Ae[ne],ue):C[ne];v?(y.copy(S.normals[0]).multiplyScalar(G.x),T.copy(S.binormals[0]).multiplyScalar(G.y),w.copy(M[0]).add(y).add(T),Be(w.x,w.y,w.z)):Be(G.x,G.y,0)}for(let ne=1;ne<=h;ne++)for(let G=0;G<q;G++){let ie=f?X(C[G],Ae[G],ue):C[G];v?(y.copy(S.normals[ne]).multiplyScalar(ie.x),T.copy(S.binormals[ne]).multiplyScalar(ie.y),w.copy(M[ne]).add(y).add(T),Be(w.x,w.y,w.z)):Be(ie.x,ie.y,d/h*ne)}for(let ne=m-1;ne>=0;ne--){let G=ne/m,ie=u*Math.cos(G*Math.PI/2),Te=g*Math.sin(G*Math.PI/2)+x;for(let le=0,Ve=H.length;le<Ve;le++){let ke=X(H[le],j[le],Te);Be(ke.x,ke.y,d+ie)}for(let le=0,Ve=k.length;le<Ve;le++){let ke=k[le];ee=$[le];for(let We=0,st=ke.length;We<st;We++){let tt=X(ke[We],ee[We],Te);v?Be(tt.x,tt.y+M[h-1].y,M[h-1].x+ie):Be(tt.x,tt.y,d+ie)}}}we(),Ne();function we(){let ne=i.length/3;if(f){let G=0,ie=q*G;for(let Te=0;Te<K;Te++){let le=Ce[Te];ct(le[2]+ie,le[1]+ie,le[0]+ie)}G=h+m*2,ie=q*G;for(let Te=0;Te<K;Te++){let le=Ce[Te];ct(le[0]+ie,le[1]+ie,le[2]+ie)}}else{for(let G=0;G<K;G++){let ie=Ce[G];ct(ie[2],ie[1],ie[0])}for(let G=0;G<K;G++){let ie=Ce[G];ct(ie[0]+q*h,ie[1]+q*h,ie[2]+q*h)}}n.addGroup(ne,i.length/3-ne,0)}function Ne(){let ne=i.length/3,G=0;Me(H,G),G+=H.length;for(let ie=0,Te=k.length;ie<Te;ie++){let le=k[ie];Me(le,G),G+=le.length}n.addGroup(ne,i.length/3-ne,1)}function Me(ne,G){let ie=ne.length;for(;--ie>=0;){let Te=ie,le=ie-1;le<0&&(le=ne.length-1);for(let Ve=0,ke=h+m*2;Ve<ke;Ve++){let We=q*Ve,st=q*(Ve+1),tt=G+Te+We,z=G+le+We,_t=G+le+st,Le=G+Te+st;Ge(tt,z,_t,Le)}}}function Be(ne,G,ie){l.push(ne),l.push(G),l.push(ie)}function ct(ne,G,ie){Qe(ne),Qe(G),Qe(ie);let Te=i.length/3,le=b.generateTopUV(n,i,Te-3,Te-2,Te-1);et(le[0]),et(le[1]),et(le[2])}function Ge(ne,G,ie,Te){Qe(ne),Qe(G),Qe(Te),Qe(G),Qe(ie),Qe(Te);let le=i.length/3,Ve=b.generateSideWallUV(n,i,le-6,le-3,le-2,le-1);et(Ve[0]),et(Ve[1]),et(Ve[3]),et(Ve[1]),et(Ve[2]),et(Ve[3])}function Qe(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function et(ne){a.push(ne.x),a.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xm(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,r=e.shapes.length;a<r;a++){let o=t[e.shapes[a]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Oc[i.type]().fromJSON(i)),new s(n,e.options)}},bm={generateTopUV:function(s,e,t,n,i){let a=e[t*3],r=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new oe(a,r),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(s,e,t,n,i,a){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[i*3],u=e[i*3+1],g=e[i*3+2],x=e[a*3],m=e[a*3+1],p=e[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new oe(r,1-l),new oe(c,1-d),new oe(f,1-g),new oe(x,1-p)]:[new oe(o,1-l),new oe(h,1-d),new oe(u,1-g),new oe(m,1-p)]}};function xm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let a=s[n];t.shapes.push(a.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ds=class s extends lt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=nt(i,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],h=1/t,d=new U,f=new oe,u=new U,g=new U,x=new U,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let b=0;b<=t;b++){let M=n+b*h*i,v=Math.sin(M),S=Math.cos(M);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*v,d.y=e[T].y,d.z=e[T].x*S,r.push(d.x,d.y,d.z),f.x=b/t,f.y=T/(e.length-1),o.push(f.x,f.y);let y=l[3*T+0]*v,w=l[3*T+1],P=l[3*T+0]*S;c.push(y,w,P)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let v=M+b*e.length,S=v,T=v+e.length,y=v+e.length+1,w=v+1;a.push(S,T,w),a.push(y,w,T)}this.setIndex(a),this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},lr=class s extends Co{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Tn=class s extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,f=t/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*f-r;for(let M=0;M<c;M++){let v=M*d-a;g.push(v,-b,0),x.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let M=b+c*p,v=b+c*(p+1),S=b+1+c*(p+1),T=b+1+c*p;u.push(M,v,T),u.push(v,S,T)}this.setIndex(u),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},us=class s extends lt{constructor(e=.5,t=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,f=(t-e)/i,u=new U,g=new oe;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=a+m/n*r;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,M=b,v=b+n+1,S=b+n+2,T=b+1;o.push(M,v,T),o.push(v,S,T)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},cr=class s extends lt{constructor(e=new Jn([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],a=[],r=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new je(i,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(r,2));function c(h){let d=i.length/3,f=h.extractPoints(t),u=f.shape,g=f.holes;qn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];qn.isClockWise(b)===!0&&(g[m]=b.reverse())}let x=qn.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];u=u.concat(b)}for(let m=0,p=u.length;m<p;m++){let b=u[m];i.push(b.x,b.y,0),a.push(0,0,1),r.push(b.x,b.y)}for(let m=0,p=x.length;m<p;m++){let b=x[m],M=b[0]+d,v=b[1]+d,S=b[2]+d;n.push(M,v,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return vm(t,e)}static fromJSON(e,t){let n=[];for(let i=0,a=e.shapes.length;i<a;i++){let r=t[e.shapes[i]];n.push(r)}return new s(n,e.curveSegments)}};function vm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var hr=class s extends lt{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,h=[],d=new U,f=new U,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,v=r+M*o,S=e*Math.cos(v),T=Math.sqrt(e*e-S*S),y=0;p===0&&r===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let P=w/t,C=i+P*a;d.x=-T*Math.cos(C),d.y=S,d.z=T*Math.sin(C),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(P+y,1-M),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let M=h[p][b+1],v=h[p][b],S=h[p+1][b],T=h[p+1][b+1];(p!==0||r>0)&&u.push(M,v,T),(p!==n-1||l<Math.PI)&&u.push(v,S,T)}this.setIndex(u),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dr=class s extends lt{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],f=new U,u=new U,g=new U;for(let x=0;x<=n;x++){let m=r+x/n*o;for(let p=0;p<=i;p++){let b=p/i*a;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(p/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let p=(i+1)*x+m-1,b=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,v=(i+1)*x+m;l.push(p,b,v),l.push(b,M,v)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function _s(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(ru(i))i.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(ru(i[0])){let a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();e[t][n]=a}else e[t][n]=i.slice();else e[t][n]=i}}return e}function $t(s){let e={};for(let t=0;t<s.length;t++){let n=_s(s[t]);for(let i in n)e[i]=n[i]}return e}function ru(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ym(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Th(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var rf={clone:_s,merge:$t},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(i.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fo=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fs=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uo=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oo=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Li(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function wm(s){function e(i,a){return s[i]-s[a]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ou(s,e,t){let n=s.length,i=new s.constructor(n);for(let a=0,r=0;r!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)i[r++]=s[o+l]}return i}function Sm(s,e,t,n){let i=1,a=s[0];for(;a!==void 0&&a[n]===void 0;)a=s[i++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(e.push(a.time),t.push(...r)),a=s[i++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=s[i++];while(a!==void 0);else do r=a[n],r!==void 0&&(e.push(a.time),t.push(r)),a=s[i++];while(a!==void 0)}var Yn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let r=0;r!==i;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends Yn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,n){let i=this.parameterPositions,a=e-2,r=e+1,o=i[a],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:a=e,o=2*t-n;break;case Fc:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:r=e,l=2*n-t;break;case Fc:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-u)*m+(1.5+u)*x+.5*g,v=u*m-u*x;for(let S=0;S!==o;++S)a[S]=p*r[h+S]+b*r[c+S]+M*r[l+S]+v*r[d+S];return a}},zo=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*h;return a}},Go=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Yn{interpolate_(e,t,n,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(i-t),x=1-g;for(let m=0;m!==o;++m)a[m]=r[c+m]*x+r[l+m]*g;return a}let f=o*2,u=e-1;for(let g=0;g!==o;++g){let x=r[c+g],m=r[l+g],p=u*f+g*2,b=d[p],M=d[p+1],v=e*f+g*2,S=h[v],T=h[v+1],y=Em(n,t,b,S,i);a[g]=of(y,x,M,T,m)}return a}};function of(s,e,t,n,i){let a=1-s;return a*a*a*e+3*a*a*s*t+3*a*s*s*n+s*s*s*i}function Tm(s,e,t,n,i){let a=1-s;return 3*a*a*(t-e)+6*a*s*(n-t)+3*s*s*(i-n)}function Em(s,e,t,n,i){let a=(s-e)/(i-e);for(let r=0;r<8;r++){let o=of(a,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Tm(a,e,t,n,i);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var cn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(t,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Fa(e.settings)&&(n.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case is:t=this.InterpolantFactoryMethodDiscrete;break;case ss:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case Lc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return ss;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Fa(this.settings)&&(lu(this.settings.inTangents,e),lu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Fa(this.settings)&&(cu(this.settings.inTangents,e),cu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,a=0,r=i-1;for(;a!==i&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,a=n.length;a===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&hp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===po,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[u+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*n,f=r*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function lu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function cu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=ss;var gi=class extends cn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=is;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};ur.prototype.ValueTypeName="color";var bi=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};bi.prototype.ValueTypeName="number";var Vo=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(a,0,r,c-o,r,c,l);return a}},xi=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends cn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=is;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};Oi.prototype.ValueTypeName="vector";var fr=class{constructor(e="",t=-1,n=[],i=Gu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Rm(n[r]).scale(i));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=n.length;a!==r;++a)t.push(cn.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let a=t.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=wm(l);l=ou(l,1,h),c=ou(c,1,h),!i&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new bi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let d=h[1],f=i[d];f||(i[d]=f=[]),f.push(c)}}let r=[];for(let o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Am(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return ur;case"quaternion":return xi;case"bool":case"boolean":return gi;case"string":return vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Am(s.type);if(s.times===void 0){let n=[],i=[];Sm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Fa(s.settings)&&(t.settings={inTangents:Li(s.settings.inTangents,Float32Array),outTangents:Li(s.settings.outTangents,Float32Array)}),t}var Xn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(hu(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!hu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function hu(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wo=class{constructor(e,t,n){let i=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lf=new Wo,$n=class{constructor(e){this.manager=e!==void 0?e:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$n.DEFAULT_MATERIAL_NAME="__DEFAULT";var hi={},Hc=class extends Error{constructor(e,t){super(e),this.response=t}},sa=class extends $n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Xn.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(hi[e]!==void 0){hi[e].push({onLoad:t,onProgress:n,onError:i});return}hi[e]=[],hi[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=hi[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,g=u!==0,x=0,m=new ReadableStream({start(p){b();function b(){d.read().then(({done:M,value:v})=>{if(M)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:u});for(let T=0,y=h.length;T<y;T++){let w=h[T];w.onProgress&&w.onProgress(S)}p.enqueue(v),b()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Hc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(g=>u.decode(g))}}}).then(c=>{Xn.add(`file:${e}`,c);let h=hi[e];delete hi[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete hi[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Os=new WeakMap,qo=class extends $n{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=Xn.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let d=Os.get(r);d===void 0&&(d=[],Os.set(r,d)),d.push({onLoad:t,onError:i})}return r}let o=qs("img");function l(){h(),t&&t(this);let d=Os.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Os.delete(this),a.manager.itemEnd(e)}function c(d){h(),i&&i(d),Xn.remove(`image:${e}`);let f=Os.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(d)}Os.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xn.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Bi=class extends $n{constructor(e){super(e)}load(e,t,n,i){let a=new Bt,r=new qo(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,i),a}},aa=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Pc=new Ke,du=new U,uu=new U,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pc,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=i?i.z/a.x:1,o=i?i.w/a.y:1,l=i?i.x/a.x:0,c=i?i.y/a.y:0;e.coordinateSystem===Ws||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uo=new U,fo=new nn,Wn=new U,pr=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,fo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(uo,fo,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new U,fu=new oe,pu=new oe,Ut=class extends pr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,fu,pu),t.subVectors(pu,fu)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vc=class extends ra{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=as*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mr=class extends aa{constructor(e,t,n=0,i=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wc=class extends ra{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}},gr=class extends aa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ps=class extends pr{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends ra{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ic=new WeakMap,xr=class extends $n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=Xn.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(c=>{Ic.has(r)===!0?(i&&i(Ic.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xn.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ic.set(l,c),Xn.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Xn.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Bs=-90,zs=1,oa=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ut(Bs,zs,e,t);i.layers=this.layers,this.add(i);let a=new Ut(Bs,zs,e,t);a.layers=this.layers,this.add(a);let r=new Ut(Bs,zs,e,t);r.layers=this.layers,this.add(r);let o=new Ut(Bs,zs,e,t);o.layers=this.layers,this.add(o);let l=new Ut(Bs,zs,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Bs,zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Eh="\\[\\]\\.:\\/",Cm=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",Pm="[^"+Eh.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",Ah),km=/(WCOD+)?/.source.replace("WCOD",Pm),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),Dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),Nm=new RegExp("^"+Im+km+Lm+Dm+"$"),Fm=["material","materials","bones","map"],Xc=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(e){let t=Nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);Fm.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Xc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);var mu=new Ke,la=class{constructor(e,t,n=0,i=1/0){this.ray=new Ni(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(e,t=!0,n=[]){return jc(e,this,n,t),n.sort(gu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)jc(e[i],this,n,t);return n.sort(gu),n}};function gu(s,e){return s.distance-e.distance}function jc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let a=s.children;for(let r=0,o=a.length;r<o;r++)jc(a[r],e,t,!0)}}var Kc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=i,this}};function Rh(s,e,t,n){let i=Um(n);switch(t){case uh:return s*e;case Qo:return s*e/i.components*i.byteLength;case el:return s*e/i.components*i.byteLength;case zi:return s*e*2/i.components*i.byteLength;case tl:return s*e*2/i.components*i.byteLength;case fh:return s*e*3/i.components*i.byteLength;case An:return s*e*4/i.components*i.byteLength;case nl:return s*e*4/i.components*i.byteLength;case _r:case Mr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wr:case Sr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sl:case rl:return Math.max(s,16)*Math.max(e,8)/4;case il:case al:return Math.max(s,8)*Math.max(e,8)/2;case ol:case ll:case hl:case dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cl:case Tr:case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case vl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pl:case Il:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Er:case kl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Um(s){switch(s){case hn:case lh:return{byteLength:1,components:1};case fa:case ch:case zn:return{byteLength:2,components:1};case $o:case Zo:return{byteLength:2,components:4};case Bn:case Yo:case xn:return{byteLength:4,components:1};case hh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pf(){let s=null,e=!1,t=null,n=null;function i(a,r){n=s.requestAnimationFrame(i),t(a,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function Bm(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let x=d[u];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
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
}`,Og=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform float backgroundBlurriness;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,j0=`#define DISTANCE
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
}`,K0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,eb=`uniform vec3 diffuse;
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
}`,tb=`#define LAMBERT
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
}`,nb=`#define LAMBERT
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
}`,ib=`#define MATCAP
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
}`,sb=`#define MATCAP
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
}`,ab=`#define NORMAL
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
}`,rb=`#define NORMAL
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
}`,ob=`#define PHONG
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
}`,lb=`#define PHONG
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
}`,cb=`#define STANDARD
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
}`,hb=`#define STANDARD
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
}`,db=`#define TOON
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
}`,ub=`#define TOON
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
}`,fb=`uniform float size;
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#include <common>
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
}`,gb=`uniform vec3 color;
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
}`,bb=`uniform float rotation;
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
}`,xb=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:zm,alphahash_pars_fragment:Gm,alphamap_fragment:Hm,alphamap_pars_fragment:Vm,alphatest_fragment:Wm,alphatest_pars_fragment:qm,aomap_fragment:Xm,aomap_pars_fragment:jm,batching_pars_vertex:Km,batching_vertex:Jm,begin_vertex:Ym,beginnormal_vertex:$m,bsdfs:Zm,iridescence_fragment:Qm,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:ag,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:lg,common:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:dg,displacementmap_vertex:ug,emissivemap_fragment:fg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:bg,envmap_common_pars_fragment:xg,envmap_pars_fragment:vg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ig,envmap_vertex:_g,fog_vertex:Mg,fog_pars_vertex:wg,fog_fragment:Sg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Pg,lights_toon_fragment:kg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Fg,lights_physical_pars_fragment:Ug,lights_fragment_begin:Og,lights_fragment_maps:Bg,lights_fragment_end:zg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:qg,map_fragment:Xg,map_pars_fragment:jg,map_particle_fragment:Kg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Zg,morphcolor_vertex:Qg,morphnormal_vertex:e0,morphtarget_pars_vertex:t0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:a0,normal_pars_vertex:r0,normal_vertex:o0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:u0,opaque_fragment:f0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:b0,dithering_pars_fragment:x0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:M0,shadowmap_vertex:w0,shadowmask_pars_fragment:S0,skinbase_vertex:T0,skinning_pars_vertex:E0,skinning_vertex:A0,skinnormal_vertex:R0,specularmap_fragment:C0,specularmap_pars_fragment:P0,tonemapping_fragment:I0,tonemapping_pars_fragment:k0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:N0,uv_pars_vertex:F0,uv_vertex:U0,worldpos_vertex:O0,background_vert:B0,background_frag:z0,backgroundCube_vert:G0,backgroundCube_frag:H0,cube_vert:V0,cube_frag:W0,depth_vert:q0,depth_frag:X0,distance_vert:j0,distance_frag:K0,equirect_vert:J0,equirect_frag:Y0,linedashed_vert:$0,linedashed_frag:Z0,meshbasic_vert:Q0,meshbasic_frag:eb,meshlambert_vert:tb,meshlambert_frag:nb,meshmatcap_vert:ib,meshmatcap_frag:sb,meshnormal_vert:ab,meshnormal_frag:rb,meshphong_vert:ob,meshphong_frag:lb,meshphysical_vert:cb,meshphysical_frag:hb,meshtoon_vert:db,meshtoon_frag:ub,points_vert:fb,points_frag:pb,shadow_vert:mb,shadow_frag:gb,sprite_vert:bb,sprite_frag:xb},Ee={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ei={basic:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:$t([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:$t([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:$t([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:$t([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:$t([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:$t([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:$t([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:$t([Ee.lights,Ee.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ei.physical={uniforms:$t([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Fl={r:0,b:0,g:0},vb=new Ke,If=new Je;If.set(-1,0,0,0,1,0,0,0,1);function yb(s,e,t,n,i,a){let r=new ze(0),o=i===!0?0:1,l,c,h=null,d=0,f=null;function u(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let v=b.backgroundBlurriness>0;M=e.get(M,v)}return M}function g(b){let M=!1,v=u(b);v===null?m(r,o):v&&v.isColor&&(m(v,1),M=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,M){let v=u(M);v&&v.isCubeTexture?(c===void 0&&(c=new Ze(new qt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:_s(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vb.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(If),c.material.toneMapped=at.getTransfer(v.colorSpace)!==vt,(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ze(new Tn(2,2),new xt({name:"BackgroundMaterial",uniforms:_s(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=at.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,M){b.getRGB(Fl,Th(s)),t.buffers.color.setClear(Fl.r,Fl.g,Fl.b,M,a)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,M=1){r.set(b),o=M,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(r,o)},render:g,addToRenderList:x,dispose:p}}function _b(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),a=i,r=!1;function o(k,N,B,L,H){let X=!1,q=d(k,L,B,N);a!==q&&(a=q,c(a.object)),X=u(k,L,B,H),X&&g(k,L,B,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,v(k,N,B,L),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function h(k){return s.deleteVertexArray(k)}function d(k,N,B,L){let H=L.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let q=k.isInstancedMesh===!0?k.id:0,se=X[q];se===void 0&&(se={},X[q]=se);let j=se[B.id];j===void 0&&(j={},se[B.id]=j);let $=j[H];return $===void 0&&($=f(l()),j[H]=$),$}function f(k){let N=[],B=[],L=[];for(let H=0;H<t;H++)N[H]=0,B[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:L,object:k,attributes:{},index:null}}function u(k,N,B,L){let H=a.attributes,X=N.attributes,q=0,se=B.getAttributes();for(let j in se)if(se[j].location>=0){let ee=H[j],Ae=X[j];if(Ae===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(Ae=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(Ae=k.instanceColor)),ee===void 0||ee.attribute!==Ae||Ae&&ee.data!==Ae.data)return!0;q++}return a.attributesNum!==q||a.index!==L}function g(k,N,B,L){let H={},X=N.attributes,q=0,se=B.getAttributes();for(let j in se)if(se[j].location>=0){let ee=X[j];ee===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(ee=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(ee=k.instanceColor));let Ae={};Ae.attribute=ee,ee&&ee.data&&(Ae.data=ee.data),H[j]=Ae,q++}a.attributes=H,a.attributesNum=q,a.index=L}function x(){let k=a.newAttributes;for(let N=0,B=k.length;N<B;N++)k[N]=0}function m(k){p(k,0)}function p(k,N){let B=a.newAttributes,L=a.enabledAttributes,H=a.attributeDivisors;B[k]=1,L[k]===0&&(s.enableVertexAttribArray(k),L[k]=1),H[k]!==N&&(s.vertexAttribDivisor(k,N),H[k]=N)}function b(){let k=a.newAttributes,N=a.enabledAttributes;for(let B=0,L=N.length;B<L;B++)N[B]!==k[B]&&(s.disableVertexAttribArray(B),N[B]=0)}function M(k,N,B,L,H,X,q){q===!0?s.vertexAttribIPointer(k,N,B,H,X):s.vertexAttribPointer(k,N,B,L,H,X)}function v(k,N,B,L){x();let H=L.attributes,X=B.getAttributes(),q=N.defaultAttributeValues;for(let se in X){let j=X[se];if(j.location>=0){let $=H[se];if($===void 0&&(se==="instanceMatrix"&&k.instanceMatrix&&($=k.instanceMatrix),se==="instanceColor"&&k.instanceColor&&($=k.instanceColor)),$!==void 0){let ee=$.normalized,Ae=$.itemSize,Ce=e.get($);if(Ce===void 0)continue;let K=Ce.buffer,ue=Ce.type,we=Ce.bytesPerElement,Ne=ue===s.INT||ue===s.UNSIGNED_INT||$.gpuType===Yo;if($.isInterleavedBufferAttribute){let Me=$.data,Be=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ct=$.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ge=0;Ge<j.locationSize;Ge++)p(j.location+Ge,Me.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ge=0;Ge<j.locationSize;Ge++)m(j.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ge=0;Ge<j.locationSize;Ge++)M(j.location+Ge,Ae/j.locationSize,ue,ee,Be*we,(ct+Ae/j.locationSize*Ge)*we,Ne)}else{if($.isInstancedBufferAttribute){for(let Me=0;Me<j.locationSize;Me++)p(j.location+Me,$.meshPerAttribute);k.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<j.locationSize;Me++)m(j.location+Me);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Me=0;Me<j.locationSize;Me++)M(j.location+Me,Ae/j.locationSize,ue,ee,Ae*we,Ae/j.locationSize*Me*we,Ne)}}else if(q!==void 0){let ee=q[se];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(j.location,ee);break;case 3:s.vertexAttrib3fv(j.location,ee);break;case 4:s.vertexAttrib4fv(j.location,ee);break;default:s.vertexAttrib1fv(j.location,ee)}}}}b()}function S(){P();for(let k in n){let N=n[k];for(let B in N){let L=N[B];for(let H in L){let X=L[H];for(let q in X)h(X[q].object),delete X[q];delete L[H]}}delete n[k]}}function T(k){if(n[k.id]===void 0)return;let N=n[k.id];for(let B in N){let L=N[B];for(let H in L){let X=L[H];for(let q in X)h(X[q].object),delete X[q];delete L[H]}}delete n[k.id]}function y(k){for(let N in n){let B=n[N];for(let L in B){let H=B[L];if(H[k.id]===void 0)continue;let X=H[k.id];for(let q in X)h(X[q].object),delete X[q];delete H[k.id]}}}function w(k){for(let N in n){let B=n[N],L=k.isInstancedMesh===!0?k.id:0,H=B[L];if(H!==void 0){for(let X in H){let q=H[X];for(let se in q)h(q[se].object),delete q[se];delete H[X]}delete B[L],Object.keys(B).length===0&&delete n[N]}}}function P(){C(),r=!0,a!==i&&(a=i,c(a.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Mb(s,e,t){let n;function i(l){n=l}function a(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function wb(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(y){return!(y!==An&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==hn&&y!==xn&&!w&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:T}}function Sb(s){let e=this,t=null,n=0,i=!1,a=!1,r=new Un,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||a&&!m)a?h(null):c();else{let b=a?0:n,M=b*4,v=p.clippingState||null;l.value=v,v=h(g,f,M,u);for(let S=0;S!==M;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=u;M!==x;++M,v+=4)r.copy(d[M]).applyMatrix4(b,o),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Pr=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ya(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qt(5,5,5),a=new xt({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:ms});a.uniforms.tEquirect.value=t;let r=new Ze(i,a),o=t.minFilter;return t.minFilter===En&&(t.minFilter=Ot),new oa(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}},cf=256,Tb=3,Eb=20,kf=256,Lf=16,Ab=3,Rb=new U,Cb=new ze,Ol=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oa(1,10,null),this._boxMesh=new Ze(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,a={}){let{size:r=256,position:o=Rb}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Cb));let m=new oa(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,_h(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===da?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hf(e,!1,!1),n=Math.log2(e)-Tb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xs||e.mapping===da?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pb(),this._integrationMaterial=Ib());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Lf);for(let r=0;r<=n;r++){let o=s.lodToRoughness(r,n);if(r>n-Ab)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kb());let n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(a,0,n)}};function hf(s,e,t){return new Pr(s,{minFilter:En,generateMipmaps:e,type:zn,colorSpace:tn,depthBuffer:t})}function Ir(s,e,t){return new xt({name:s,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Xt,blending:ms,depthTest:!1,depthWrite:!1})}function Pb(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function Ib(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lf}},`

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
	`)}function kb(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eb}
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
	`)}function df(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uf(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?r(f):a(f)}function a(f){if(f&&f.isTexture){let u=f.mapping;if(u===jo||u===Ko)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new Pr(g.height);return x.fromEquirectangularTexture(s,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===jo||u===Ko,x=u===xs||u===da;if(g||x){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ol(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return g&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Ol(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===jo?f.mapping=xs:u===Ko&&(f.mapping=da),f}function l(f){let u=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Db(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ns("WebGLRenderer: "+n+" extension not supported."),i}}}function Nb(s,e,t,n){let i={},a=new WeakMap,r=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],r.unregister(g);let x=a.get(g);x&&(e.remove(x),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Xa:qa,v=new M(Math.ceil(b/3)*6,1),S=v.array;if(x!==null){let y=x.array;p=x.version;for(let w=0,P=0;w<b;w+=3){let C=y[w+0],k=y[w+1],N=y[w+2];S[P++]=C,S[P++]=k,S[P++]=k,S[P++]=N,S[P++]=N,S[P++]=C}}else{p=m.version;for(let y=0,w=0;y<b;y+=3){let P=y+0,C=y+1,k=y+2;S[w++]=P,S[w++]=C,S[w++]=C,S[w++]=k,S[w++]=k,S[w++]=P}}v.version=p;let T=a.get(g);T&&e.remove(T),a.set(g,v)}function f(g){let x=a.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return a.get(g)}function u(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Fb(s,e,t){let n;function i(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,f){s.drawElements(n,f,a,d*r),t.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,a,d*r,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ub(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:Xe("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ob(s,e,t){let n=new WeakMap,i=new bt;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*S*4*d),y=new Va(T,v,S,d);y.type=xn,y.needsUpdate=!0;let w=M*4;for(let C=0;C<d;C++){let k=m[C],N=p[C],B=b[C],L=v*S*4*C;for(let H=0;H<k.count;H++){let X=H*w;u===!0&&(i.fromBufferAttribute(k,H),T[L+X+0]=i.x,T[L+X+1]=i.y,T[L+X+2]=i.z,T[L+X+3]=0),g===!0&&(i.fromBufferAttribute(N,H),T[L+X+4]=i.x,T[L+X+5]=i.y,T[L+X+6]=i.z,T[L+X+7]=0),x===!0&&(i.fromBufferAttribute(B,H),T[L+X+8]=i.x,T[L+X+9]=i.y,T[L+X+10]=i.z,T[L+X+11]=B.itemSize===4?i.w:1)}}f={count:d,texture:y,size:new oe(v,S)},n.set(o,f),o.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function Bb(s,e,t,n,i){let a=new WeakMap;function r(c){let h=i.render.frame,d=c.geometry,f=e.get(c,d);if(a.get(f)!==h&&(e.update(f),a.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;a.get(u)!==h&&(u.update(),a.set(u,h))}return f}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var zb={[th]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[yr]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function Gb(s,e,t,n,i,a){let r=new pn(e,t,{type:s,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new lt;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let d=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ze(h,d),u=new ps(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,b=null,M=[],v=!1;this.setSize=function(S,T){r.setSize(S,T),o!==null&&o.setSize(S,T),l!==null&&l.setSize(S,T);for(let y=0;y<M.length;y++){let w=M[y];w.setSize&&w.setSize(S,T)}},this.setEffects=function(S){M=S,v=M.length>0&&M[0].isRenderPass===!0;let T=r.width,y=r.height;M.length>0&&o===null&&(o=new pn(T,y,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(T,y,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&M.some(P=>P.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&c===null&&(c=new mi(T,y),a===!0&&(c.format=_i,c.type=ys)),r.dispose(),r.depthTexture=w?c:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let P=0;P<M.length;P++){let C=M[P];C.setSize&&C.setSize(T,y),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,T){if(m||S.toneMapping===Zn&&M.length===0)return!1;if(b=T,T!==null){let y=T.width,w=T.height;(r.width!==y||r.height!==w)&&this.setSize(y,w)}return v===!1&&S.setRenderTarget(r),p=S.toneMapping,S.toneMapping=Zn,!0},this.hasRenderPass=function(){return v},this.end=function(S,T){S.toneMapping=p,m=!0;let y=r,w=o;for(let P=0;P<M.length;P++){let C=M[P];C.enabled!==!1&&(C.render(S,w,y,T),C.needsSwap!==!1&&(y=w,w=w===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,d.defines={},at.getTransfer(g)===vt&&(d.defines.SRGB_TRANSFER="");let P=zb[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(b),S.render(f,u),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Df=new Bt,Nf=new mi(1,1),Ff=new Za(1),Uf=new Va,Of=new To,Bf=new Ya,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),bf=new Float32Array(4);function ga(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,a=ff[i];if(a===void 0&&(a=new Float32Array(i),ff[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function zl(s,e){let t=pf[e];t===void 0&&(t=new Int32Array(e),pf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Hb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function Wb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function qb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function Xb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;bf.set(n),s.uniformMatrix2fv(this.addr,!1,bf),Gt(t,n)}}function jb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;gf.set(n),s.uniformMatrix3fv(this.addr,!1,gf),Gt(t,n)}}function Kb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;mf.set(n),s.uniformMatrix4fv(this.addr,!1,mf),Gt(t,n)}}function Jb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function $b(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function Zb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function Qb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function Gl(s){return s.version===0&&(s.compareFunction=bh,s.needsUpdate=!0),s}function ix(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?a=Gl(Nf):a=Df,t.setTexture2D(e||a,i)}function sx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Of,i)}function ax(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Gl(Ff):a=Bf,t.setTextureCube(e||a,i)}function rx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Uf,i)}function ox(s){switch(s){case 5126:return Hb;case 35664:return Vb;case 35665:return Wb;case 35666:return qb;case 35674:return Xb;case 35675:return jb;case 35676:return Kb;case 5124:case 35670:return Jb;case 35667:case 35671:return Yb;case 35668:case 35672:return $b;case 35669:case 35673:return Zb;case 5125:return Qb;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return rx}}function lx(s,e){s.uniform1fv(this.addr,e)}function cx(s,e){let t=ga(e,this.size,2);s.uniform2fv(this.addr,t)}function hx(s,e){let t=ga(e,this.size,3);s.uniform3fv(this.addr,t)}function dx(s,e){let t=ga(e,this.size,4);s.uniform4fv(this.addr,t)}function ux(s,e){let t=ga(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function fx(s,e){let t=ga(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function px(s,e){let t=ga(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function mx(s,e){s.uniform1iv(this.addr,e)}function gx(s,e){s.uniform2iv(this.addr,e)}function bx(s,e){s.uniform3iv(this.addr,e)}function xx(s,e){s.uniform4iv(this.addr,e)}function vx(s,e){s.uniform1uiv(this.addr,e)}function yx(s,e){s.uniform2uiv(this.addr,e)}function _x(s,e){s.uniform3uiv(this.addr,e)}function Mx(s,e){s.uniform4uiv(this.addr,e)}function wx(s,e,t){let n=this.cache,i=e.length,a=zl(t,i);zt(n,a)||(s.uniform1iv(this.addr,a),Gt(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Gl(Nf):r=Df;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,a[o])}function Sx(s,e,t){let n=this.cache,i=e.length,a=zl(t,i);zt(n,a)||(s.uniform1iv(this.addr,a),Gt(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Of,a[r])}function Tx(s,e,t){let n=this.cache,i=e.length,a=zl(t,i);zt(n,a)||(s.uniform1iv(this.addr,a),Gt(n,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Gl(Ff):r=Bf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||r,a[o])}function Ex(s,e,t){let n=this.cache,i=e.length,a=zl(t,i);zt(n,a)||(s.uniform1iv(this.addr,a),Gt(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Uf,a[r])}function Ax(s){switch(s){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return dx;case 35674:return ux;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return bx;case 35669:case 35673:return xx;case 5125:return vx;case 36294:return yx;case 36295:return _x;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ex}}var Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let a=0,r=i.length;a!==r;++a){let o=i[a];o.setValue(e,t[o.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function xf(s,e){s.seq.push(e),s.map[e.id]=e}function Rx(s,e,t){let n=s.name,i=n.length;for(Ch.lastIndex=0;;){let a=Ch.exec(n),r=Ch.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){xf(t,c===void 0?new Ih(o,s,e):new kh(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Lh(o),xf(t,d)),t=d}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Rx(o,l,this)}let i=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,n,i){let a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,a=e.length;i!==a;++i){let r=e[i];r.id in t&&n.push(r)}return n}};function vf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Cx=37297,Px=0;function Ix(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var yf=new Je;function kx(s){at._getMatrix(yf,at.workingColorSpace,s);let e=`mat3( ${yf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case Ga:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _f(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Ix(s.getShaderSource(e),o)}else return a}function Lx(s,e){let t=kx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dx={[th]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[yr]:"ACESFilmic",[ah]:"AgX",[rh]:"Neutral",[sh]:"Custom"};function Nx(s,e){let t=Dx[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ul=new U;function Fx(){at.getLuminanceCoefficients(Ul);let s=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function Ox(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let a=s.getActiveAttrib(e,i),r=a.name,o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Cr(s){return s!==""}function Mf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(s){return s.replace(zx,Gx)}function Gx(s,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dh(t)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(s){return s.replace(Hx,Vx)}function Vx(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Tf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Wx={[vr]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function qx(s){return Wx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xx={[da]:"ENVMAP_MODE_REFRACTION"};function jx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Xx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kx={[eh]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[Bu]:"ENVMAP_BLENDING_ADD"};function Jx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[s.combine]||"ENVMAP_BLENDING_NONE"}function Yx(s,e,t,n){let i=s.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=qx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jx(t),d=Jx(t),f=Ux(t),u=Ox(a),g=i.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Cr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Cr).join(`
`),m.length>0&&(m+=`
`)):(x=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),m=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?it.tonemapping_pars_fragment:"",t.toneMapping!==Zn?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),r=Dh(r),r=Mf(r,t),r=wf(r,t),o=Dh(o),o=Mf(o,t),o=wf(o,t),r=Sf(r),o=Sf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+x+r,M=p+m+o,v=vf(i,i.VERTEX_SHADER,b),S=vf(i,i.FRAGMENT_SHADER,M);i.attachShader(g,v),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(C){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(v)||"",B=i.getShaderInfoLog(S)||"",L=k.trim(),H=N.trim(),X=B.trim(),q=!0,se=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,v,S);else{let j=_f(i,v,"vertex"),$=_f(i,S,"fragment");Xe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+j+`
`+$)}else L!==""?Ue("WebGLProgram: Program Info Log:",L):(H===""||X==="")&&(se=!1);se&&(C.diagnostics={runnable:q,programLog:L,vertexShader:{log:H,prefix:x},fragmentShader:{log:X,prefix:m}})}i.deleteShader(v),i.deleteShader(S),y=new ma(i,g),w=Bx(i,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(g,Cx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=S,this}var $x=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fh(e),t.set(e,n)),n}},Fh=class{constructor(e){this.id=$x++,this.code=e,this.usedTimes=0}};function Zx(s){return s===zi||s===Tr||s===Er}function Qx(s,e,t,n,i,a){let r=new Ks,o=new Nh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,P,C,k,N){let B=C.fog,L=k.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=e.get(y.envMap||H,X),se=f[y.type],j=n.precision;y.precision!==null&&(j=n.getMaxPrecision(y.precision),j!==y.precision&&Ue("WebGLProgram.getParameters:",y.precision,"not supported, using",j,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=$!==void 0?$.length:0,Ae=0;L.morphAttributes.position!==void 0&&(Ae=1),L.morphAttributes.normal!==void 0&&(Ae=2),L.morphAttributes.color!==void 0&&(Ae=3);let Ce,K,ue,we;if(se){let Se=ei[se];Ce=Se.vertexShader,K=Se.fragmentShader}else{Ce=y.vertexShader,K=y.fragmentShader;let Se=o.getVertexShaderStage(y),dt=o.getFragmentShaderStage(y);o.update(y,Se,dt),ue=Se.id,we=dt.id}let Ne=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),Be=k.isInstancedMesh===!0,ct=k.isBatchedMesh===!0,Ge=!!y.map,Qe=!!y.matcap,et=!!q,ne=et&&q.isPMREMTexture===!0,G=!!y.aoMap,ie=!!y.lightMap,Te=!!y.bumpMap&&y.wireframe===!1,le=!!y.normalMap,Ve=!!y.displacementMap,ke=!!y.emissiveMap,We=!!y.metalnessMap,st=!!y.roughnessMap,tt=y.anisotropy>0,z=y.clearcoat>0,_t=y.diffuseRoughness>0,Le=y.dispersion>0,ft=y.retroreflectivity>0,fe=y.iridescence>0,mt=y.sheen>0,Fe=y.transmission>0,He=tt&&!!y.anisotropyMap,I=z&&!!y.clearcoatMap,E=z&&!!y.clearcoatNormalMap,W=z&&!!y.clearcoatRoughnessMap,ce=_t&&!!y.diffuseRoughnessMap,te=fe&&!!y.iridescenceMap,xe=fe&&!!y.iridescenceThicknessMap,de=mt&&!!y.sheenColorMap,Y=mt&&!!y.sheenRoughnessMap,Z=!!y.specularMap,ve=!!y.specularColorMap,F=!!y.specularIntensityMap,Q=Fe&&!!y.transmissionMap,J=Fe&&!!y.thicknessMap,ye=!!y.gradientMap,pe=!!y.alphaMap,_e=y.alphaTest>0,Ie=!!y.alphaHash,$e=!!y.extensions,he=Zn;y.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(he=s.toneMapping);let Oe=ne?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ye={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:Ce,fragmentShader:K,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:j,batching:ct,batchingColor:ct&&k._colorsTexture!==null,instancing:Be,instancingColor:Be&&k.instanceColor!==null,instancingMorph:Be&&k.morphTexture!==null,outputColorSpace:Ne===null?s.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ge,matcap:Qe,envMap:et,envMapMode:et&&q.mapping,envMapPMREM:ne,envMapMaxLod:ne?Oe.length-1:null,envMapSize:ne?Oe[0].width:null,aoMap:G,lightMap:ie,bumpMap:Te,normalMap:le,displacementMap:Ve,emissiveMap:ke,normalMapObjectSpace:le&&y.normalMapType===Vu,normalMapTangentSpace:le&&y.normalMapType===Ll,packedNormalMap:le&&y.normalMapType===Ll&&Zx(y.normalMap.format),metalnessMap:We,roughnessMap:st,anisotropy:tt,anisotropyMap:He,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:_t,diffuseRoughnessMap:ce,dispersion:Le,retroreflection:ft,iridescence:fe,iridescenceMap:te,iridescenceThicknessMap:xe,sheen:mt,sheenColorMap:de,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:ve,specularIntensityMap:F,transmission:Fe,transmissionMap:Q,thicknessMap:J,gradientMap:ye,opaque:y.transparent===!1&&y.blending===ha&&y.alphaToCoverage===!1,alphaMap:pe,alphaTest:_e,alphaHash:Ie,combine:y.combine,mapUv:Ge&&u(y.map.channel),aoMapUv:G&&u(y.aoMap.channel),lightMapUv:ie&&u(y.lightMap.channel),bumpMapUv:Te&&u(y.bumpMap.channel),normalMapUv:le&&u(y.normalMap.channel),displacementMapUv:Ve&&u(y.displacementMap.channel),emissiveMapUv:ke&&u(y.emissiveMap.channel),metalnessMapUv:We&&u(y.metalnessMap.channel),roughnessMapUv:st&&u(y.roughnessMap.channel),anisotropyMapUv:He&&u(y.anisotropyMap.channel),clearcoatMapUv:I&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&u(y.sheenRoughnessMap.channel),specularMapUv:Z&&u(y.specularMap.channel),specularColorMapUv:ve&&u(y.specularColorMap.channel),specularIntensityMapUv:F&&u(y.specularIntensityMap.channel),transmissionMapUv:Q&&u(y.transmissionMap.channel),thicknessMapUv:J&&u(y.thicknessMap.channel),alphaMapUv:pe&&u(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(le||tt),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(Ge||pe),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&le===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Se=>Se.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:Ge&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:ke&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tt,flipSided:y.side===Xt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)w.push(P),w.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(w,y),p(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function p(y,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function b(y){let w=f[y.type],P;if(w){let C=ei[w];P=rf.clone(C.uniforms)}else P=y.uniforms;return P}function M(y,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new Yx(s,w,y,i),c.push(P),h.set(w,P)),P}function v(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:T}}function ev(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function tv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ef(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Af(){let s=[],e=0,t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,x,m,p){let b=s[e];return b===void 0?(b={id:f.id,object:f,geometry:u,material:g,materialVariant:r(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},s[e]=b):(b.id=f.id,b.object=f,b.geometry=u,b.material=g,b.materialVariant=r(f),b.groupOrder=x,b.renderOrder=f.renderOrder,b.z=m,b.group=p),e++,b}function l(f,u,g,x,m,p,b){b.reversedDepth===!0&&(m=-m);let M=o(f,u,g,x,m,p);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function c(f,u,g,x,m,p){let b=o(f,u,g,x,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?i.unshift(b):t.unshift(b)}function h(f,u){t.length>1&&t.sort(f||tv),n.length>1&&n.sort(u||Ef),i.length>1&&i.sort(u||Ef)}function d(){for(let f=e,u=s.length;f<u;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:l,unshift:c,finish:d,sort:h}}function nv(){let s=new WeakMap;function e(n,i){let a=s.get(n),r;return a===void 0?(r=new Af,s.set(n,[r])):i>=a.length?(r=new Af,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function iv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ze};break;case"SpotLight":t={position:new U,direction:new U,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function sv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var av=0;function rv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ov(s){let e=new iv,t=sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,a=new Ke,r=new Ke;function o(c){let h=0,d=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,b=0,M=0,v=0,S=0,T=0,y=0,w=0,P=0,C=0;c.sort(rv);for(let N=0,B=c.length;N<B;N++){let L=c[N],H=L.color,X=L.intensity,q=L.distance,se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zi?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=H.r*X,d+=H.g*X,f+=H.b*X;else if(L.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(L.sh.coefficients[j],X);C++}else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,ee=t.get(L);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=se;let Ae=$.getViewportCount();for(let Ce=0;Ce<Ae;Ce++)n.sunShadowMatrix[x+Ce]=$.getMatrix(Ce),n.sunShadowCascade[x+Ce]=$._cascadeData[Ce];x+=Ae,g++}n.sun[u]=j,u++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,ee=t.get(L);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=j,m++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(H).multiplyScalar(X),j.distance=q,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[b]=j;let $=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,$.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[b]=$.matrix,L.castShadow){let ee=t.get(L);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,n.spotShadow[b]=ee,n.spotShadowMap[b]=se,y++}b++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(H).multiplyScalar(X),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=j,M++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let $=L.shadow,ee=t.get(L);ee.shadowIntensity=$.intensity,ee.shadowBias=$.bias,ee.shadowNormalBias=$.normalBias,ee.shadowRadius=$.radius,ee.shadowMapSize=$.mapSize,ee.shadowCameraNear=$.camera.near,ee.shadowCameraFar=$.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=se,n.pointShadowMatrix[p]=L.shadow.matrix,T++}n.point[p]=j,p++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(X),j.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[v]=j,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let k=n.hash;(k.sunLength!==u||k.directionalLength!==m||k.pointLength!==p||k.spotLength!==b||k.rectAreaLength!==M||k.hemiLength!==v||k.numSunShadows!==g||k.numDirectionalShadows!==S||k.numPointShadows!==T||k.numSpotShadows!==y||k.numSpotMaps!==w||k.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=m,n.spot.length=b,n.rectArea.length=M,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,k.sunLength=u,k.directionalLength=m,k.pointLength=p,k.spotLength=b,k.rectAreaLength=M,k.hemiLength=v,k.numSunShadows=g,k.numDirectionalShadows=S,k.numPointShadows=T,k.numSpotShadows=y,k.numSpotMaps=w,k.numLightProbes=C,n.version=av++)}function l(c,h){let d=0,f=0,u=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let v=c[b];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),f++}else if(v.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),r.identity(),a.copy(v.matrixWorld),a.premultiply(p),r.extractRotation(a),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Rf(s){let e=new ov(s),t=[],n=[],i=[];function a(d){h.camera=d,t.length=0,n.length=0,i.length=0}function r(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function lv(s){let e=new WeakMap;function t(i,a=0){let r=e.get(i),o;return r===void 0?(o=new Rf(s),e.set(i,[o])):a>=r.length?(o=new Rf(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`,dv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],uv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Cf=new Ke,Rr=new U,Ph=new U;function fv(s,e,t){let n=new Fi,i=new oe,a=new oe,r=new bt,o=new Uo,l=new Oo,c={},h=t.maxTextureSize,d={[bn]:Xt,[Xt]:bn,[Tt]:Tt},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let p=this.type;this.render=function(T,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===vu&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ms),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==this.type;B&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=T.length;L<H;L++){let X=T[L],q=X.shadow;if(q===void 0){Ue("WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let se=q.getFrameExtents();i.multiply(se),a.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/se.x),i.x=a.x*se.x,q.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/se.y),i.y=a.y*se.y,q.mapSize.y=a.y));let j=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=j,q.map===null||B===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ca){if(X.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new pn(i.x,i.y,{format:zi,type:zn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),q.map.texture.name=X.name+".shadowMap",q.map.depthTexture=new mi(i.x,i.y,xn),q.map.depthTexture.name=X.name+".shadowMapDepth",q.map.depthTexture.format=ui,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=kt,q.map.depthTexture.magFilter=kt}else X.isPointLight?(q.map=new Pr(i.x),q.map.depthTexture=new Za(i.x,Bn)):(q.map=new pn(i.x,i.y),q.map.depthTexture=new mi(i.x,i.y,Bn)),q.map.depthTexture.name=X.name+".shadowMap",q.map.depthTexture.format=ui,this.type===vr?(q.map.depthTexture.compareFunction=j?gh:mh,q.map.depthTexture.minFilter=Ot,q.map.depthTexture.magFilter=Ot):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=kt,q.map.depthTexture.magFilter=kt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let $=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();X.isPointLight!==!0&&q.updateMatrices(X,w);let ee=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let Ae=0;Ae<$;Ae++){let Ce=q.getCamera(Ae);if(X.isPointLight){let K=q.camera,ue=q.matrix,we=X.distance||K.far;we!==K.far&&(K.far=we,K.updateProjectionMatrix()),Rr.setFromMatrixPosition(X.matrixWorld),K.position.copy(Rr),Ph.copy(K.position),Ph.add(dv[Ae]),K.up.copy(uv[Ae]),K.lookAt(Ph),K.updateMatrixWorld(),ue.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Cf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Cf,K.coordinateSystem,K.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,Ae),s.clear();else{Ae===0&&(s.setRenderTarget(q.map),s.clear());let K=q.getViewport(Ae);r.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),N.viewport(r)}n=q.getFrustum(Ae),v(y,w,Ce,X,ee,this.type)}q.isPointLightShadow!==!0&&this.type===ca&&b(q,w),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(P,C,k)};function b(T,y){let w=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new pn(i.x,i.y,{format:zi,type:zn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(y,null,w,f,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(y,null,w,u,x,null)}function M(T,y,w,P){let C=null,k=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)C=k;else if(C=w.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=C.uuid,B=y.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let H=L[B];H===void 0&&(H=C.clone(),L[B]=H,y.addEventListener("dispose",S)),C=H}if(C.visible=y.visible,C.wireframe=y.wireframe,P===ca?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=s.properties.get(C);N.light=w}return C}function v(T,y,w,P,C,k){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===ca)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let L=e.update(T),H=T.material;if(Array.isArray(H)){let X=L.groups;for(let q=0,se=X.length;q<se;q++){let j=X[q],$=H[j.materialIndex];if($&&$.visible){let ee=M(T,$,P,k);T.onBeforeShadow(s,T,y,w,L,ee,j),s.renderBufferDirect(w,null,L,ee,T,j),T.onAfterShadow(s,T,y,w,L,ee,j)}}}else if(H.visible){let X=M(T,H,P,k);T.onBeforeShadow(s,T,y,w,L,X,null),s.renderBufferDirect(w,null,L,X,T,null),T.onAfterShadow(s,T,y,w,L,X,null)}}let B=T.children;for(let L=0,H=B.length;L<H;L++)v(B[L],y,w,P,C,k)}function S(T){T.target.removeEventListener("dispose",S);for(let w in c){let P=c[w],C=T.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function pv(s,e){function t(){let F=!1,Q=new bt,J=null,ye=new bt(0,0,0,0);return{setMask:function(pe){J!==pe&&!F&&(s.colorMask(pe,pe,pe,pe),J=pe)},setLocked:function(pe){F=pe},setClear:function(pe,_e,Ie,$e,he){he===!0&&(pe*=$e,_e*=$e,Ie*=$e),Q.set(pe,_e,Ie,$e),ye.equals(Q)===!1&&(s.clearColor(pe,_e,Ie,$e),ye.copy(Q))},reset:function(){F=!1,J=null,ye.set(-1,0,0,0)}}}function n(){let F=!1,Q=!1,J=null,ye=null,pe=null;return{setReversed:function(_e){if(Q!==_e){let Ie=e.get("EXT_clip_control");_e?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Q=_e;let $e=pe;pe=null,this.setClear($e)}},getReversed:function(){return Q},setTest:function(_e){_e?Me(s.DEPTH_TEST):Be(s.DEPTH_TEST)},setMask:function(_e){J!==_e&&!F&&(s.depthMask(_e),J=_e)},setFunc:function(_e){if(Q&&(_e=Qu[_e]),ye!==_e){switch(_e){case go:s.depthFunc(s.NEVER);break;case bo:s.depthFunc(s.ALWAYS);break;case xo:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case vo:s.depthFunc(s.EQUAL);break;case yo:s.depthFunc(s.GEQUAL);break;case _o:s.depthFunc(s.GREATER);break;case Mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=_e}},setLocked:function(_e){F=_e},setClear:function(_e){pe!==_e&&(pe=_e,Q&&(_e=1-_e),s.clearDepth(_e))},reset:function(){F=!1,J=null,ye=null,pe=null,Q=!1}}}function i(){let F=!1,Q=null,J=null,ye=null,pe=null,_e=null,Ie=null,$e=null,he=null;return{setTest:function(Oe){F||(Oe?Me(s.STENCIL_TEST):Be(s.STENCIL_TEST))},setMask:function(Oe){Q!==Oe&&!F&&(s.stencilMask(Oe),Q=Oe)},setFunc:function(Oe,Ye,Se){(J!==Oe||ye!==Ye||pe!==Se)&&(s.stencilFunc(Oe,Ye,Se),J=Oe,ye=Ye,pe=Se)},setOp:function(Oe,Ye,Se){(_e!==Oe||Ie!==Ye||$e!==Se)&&(s.stencilOp(Oe,Ye,Se),_e=Oe,Ie=Ye,$e=Se)},setLocked:function(Oe){F=Oe},setClear:function(Oe){he!==Oe&&(s.clearStencil(Oe),he=Oe)},reset:function(){F=!1,Q=null,J=null,ye=null,pe=null,_e=null,Ie=null,$e=null,he=null}}}let a=new t,r=new n,o=new i,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],x=null,m=!1,p=null,b=null,M=null,v=null,S=null,T=null,y=null,w=new ze(0,0,0),P=0,C=!1,k=null,N=null,B=null,L=null,H=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,se=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=se>=1):j.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=se>=2);let $=null,ee={},Ae=s.getParameter(s.SCISSOR_BOX),Ce=s.getParameter(s.VIEWPORT),K=new bt().fromArray(Ae),ue=new bt().fromArray(Ce);function we(F,Q,J,ye){let pe=new Uint8Array(4),_e=s.createTexture();s.bindTexture(F,_e),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<J;Ie++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(Q+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return _e}let Ne={};Ne[s.TEXTURE_2D]=we(s.TEXTURE_2D,s.TEXTURE_2D,1),Ne[s.TEXTURE_CUBE_MAP]=we(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[s.TEXTURE_2D_ARRAY]=we(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ne[s.TEXTURE_3D]=we(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Me(s.DEPTH_TEST),r.setFunc(Hs),Te(!1),le(Jc),Me(s.CULL_FACE),G(ms);function Me(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Be(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function ct(F,Q){return f[F]!==Q?(s.bindFramebuffer(F,Q),f[F]=Q,F===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Q),F===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ge(F,Q){let J=g,ye=!1;if(F){J=u.get(Q),J===void 0&&(J=[],u.set(Q,J));let pe=F.textures;if(J.length!==pe.length||J[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,Ie=pe.length;_e<Ie;_e++)J[_e]=s.COLOR_ATTACHMENT0+_e;J.length=pe.length,ye=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,ye=!0);ye&&s.drawBuffers(J)}function Qe(F){return x!==F?(s.useProgram(F),x=F,!0):!1}let et={[bs]:s.FUNC_ADD,[_u]:s.FUNC_SUBTRACT,[Mu]:s.FUNC_REVERSE_SUBTRACT};et[wu]=s.MIN,et[Su]=s.MAX;let ne={[Tu]:s.ZERO,[Eu]:s.ONE,[Au]:s.SRC_COLOR,[Zc]:s.SRC_ALPHA,[Lu]:s.SRC_ALPHA_SATURATE,[Iu]:s.DST_COLOR,[Cu]:s.DST_ALPHA,[Ru]:s.ONE_MINUS_SRC_COLOR,[Qc]:s.ONE_MINUS_SRC_ALPHA,[ku]:s.ONE_MINUS_DST_COLOR,[Pu]:s.ONE_MINUS_DST_ALPHA,[Du]:s.CONSTANT_COLOR,[Nu]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[Uu]:s.ONE_MINUS_CONSTANT_ALPHA};function G(F,Q,J,ye,pe,_e,Ie,$e,he,Oe){if(F===ms){m===!0&&(Be(s.BLEND),m=!1);return}if(m===!1&&(Me(s.BLEND),m=!0),F!==yu){if(F!==p||Oe!==C){if((b!==bs||S!==bs)&&(s.blendEquation(s.FUNC_ADD),b=bs,S=bs),Oe)switch(F){case ha:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gs:s.blendFunc(s.ONE,s.ONE);break;case Yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xe("WebGLState: Invalid blending: ",F);break}else switch(F){case ha:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",F);break}M=null,v=null,T=null,y=null,w.set(0,0,0),P=0,p=F,C=Oe}return}pe=pe||Q,_e=_e||J,Ie=Ie||ye,(Q!==b||pe!==S)&&(s.blendEquationSeparate(et[Q],et[pe]),b=Q,S=pe),(J!==M||ye!==v||_e!==T||Ie!==y)&&(s.blendFuncSeparate(ne[J],ne[ye],ne[_e],ne[Ie]),M=J,v=ye,T=_e,y=Ie),($e.equals(w)===!1||he!==P)&&(s.blendColor($e.r,$e.g,$e.b,he),w.copy($e),P=he),p=F,C=!1}function ie(F,Q){F.side===Tt?Be(s.CULL_FACE):Me(s.CULL_FACE);let J=F.side===Xt;Q&&(J=!J),Te(J),F.blending===ha&&F.transparent===!1?G(ms):G(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);let ye=F.stencilWrite;o.setTest(ye),ye&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ke(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Me(s.SAMPLE_ALPHA_TO_COVERAGE):Be(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(F){k!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),k=F)}function le(F){F!==bu?(Me(s.CULL_FACE),F!==N&&(F===Jc?s.cullFace(s.BACK):F===xu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Be(s.CULL_FACE),N=F}function Ve(F){F!==B&&(q&&s.lineWidth(F),B=F)}function ke(F,Q,J){F?(Me(s.POLYGON_OFFSET_FILL),(L!==Q||H!==J)&&(L=Q,H=J,r.getReversed()&&(Q=-Q,J=-J),s.polygonOffset(Q,J))):Be(s.POLYGON_OFFSET_FILL)}function We(F){F?Me(s.SCISSOR_TEST):Be(s.SCISSOR_TEST)}function st(F){F===void 0&&(F=s.TEXTURE0+X-1),$!==F&&(s.activeTexture(F),$=F)}function tt(F,Q,J){J===void 0&&($===null?J=s.TEXTURE0+X-1:J=$);let ye=ee[J];ye===void 0&&(ye={type:void 0,texture:void 0},ee[J]=ye),(ye.type!==F||ye.texture!==Q)&&($!==J&&(s.activeTexture(J),$=J),s.bindTexture(F,Q||Ne[F]),ye.type=F,ye.texture=Q)}function z(){let F=ee[$];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function _t(){try{s.compressedTexImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function Le(){try{s.compressedTexImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function ft(){try{s.texSubImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function fe(){try{s.texSubImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function mt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function He(){try{s.texStorage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function I(){try{s.texStorage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function E(){try{s.texImage2D(...arguments)}catch(F){Xe("WebGLState:",F)}}function W(){try{s.texImage3D(...arguments)}catch(F){Xe("WebGLState:",F)}}function ce(F){return d[F]!==void 0?d[F]:s.getParameter(F)}function te(F,Q){d[F]!==Q&&(s.pixelStorei(F,Q),d[F]=Q)}function xe(F){K.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function de(F){ue.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),ue.copy(F))}function Y(F,Q){let J=c.get(Q);J===void 0&&(J=new WeakMap,c.set(Q,J));let ye=J.get(F);ye===void 0&&(ye=s.getUniformBlockIndex(Q,F.name),s.uniformBlockBinding(Q,ye,ye),J.set(F,ye))}function Z(F,Q,J){let pe=c.get(Q).get(F);l[pe]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,pe,J),l[pe]=J)}function ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,ee={},f={},l={},u=new WeakMap,g=[],x=null,m=!1,p=null,b=null,M=null,v=null,S=null,T=null,y=null,w=new ze(0,0,0),P=0,C=!1,k=null,N=null,B=null,L=null,H=null,K.set(0,0,s.canvas.width,s.canvas.height),ue.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Me,disable:Be,bindFramebuffer:ct,drawBuffers:Ge,useProgram:Qe,setBlending:G,setMaterial:ie,setFlipSided:Te,setCullFace:le,setLineWidth:Ve,setPolygonOffset:ke,setScissorTest:We,activeTexture:st,bindTexture:tt,unbindTexture:z,compressedTexImage2D:_t,compressedTexImage3D:Le,texImage2D:E,texImage3D:W,pixelStorei:te,getParameter:ce,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:He,texStorage3D:I,texSubImage2D:ft,texSubImage3D:fe,compressedTexSubImage2D:mt,compressedTexSubImage3D:Fe,scissor:xe,viewport:de,reset:ve}}function mv(s,e,t,n,i,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return m?new OffscreenCanvas(I,E):qs("canvas")}function b(I,E,W){let ce=1,te=He(I);if((te.width>W||te.height>W)&&(ce=W/Math.max(te.width,te.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let xe=Math.floor(ce*te.width),de=Math.floor(ce*te.height);f===void 0&&(f=p(xe,de));let Y=E?p(xe,de):f;return Y.width=xe,Y.height=de,Y.getContext("2d").drawImage(I,0,0,xe,de),Ue("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+xe+"x"+de+")."),Y}else return"data"in I&&Ue("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(I,E,W,ce,te,xe=!1){if(I!==null){if(s[I]!==void 0)return s[I];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;ce&&(de=e.get("EXT_texture_norm16"),de||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===s.RED&&(W===s.FLOAT&&(Y=s.R32F),W===s.HALF_FLOAT&&(Y=s.R16F),W===s.UNSIGNED_BYTE&&(Y=s.R8),W===s.UNSIGNED_SHORT&&de&&(Y=de.R16_EXT),W===s.SHORT&&de&&(Y=de.R16_SNORM_EXT)),E===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.R8UI),W===s.UNSIGNED_SHORT&&(Y=s.R16UI),W===s.UNSIGNED_INT&&(Y=s.R32UI),W===s.BYTE&&(Y=s.R8I),W===s.SHORT&&(Y=s.R16I),W===s.INT&&(Y=s.R32I)),E===s.RG&&(W===s.FLOAT&&(Y=s.RG32F),W===s.HALF_FLOAT&&(Y=s.RG16F),W===s.UNSIGNED_BYTE&&(Y=s.RG8),W===s.UNSIGNED_SHORT&&de&&(Y=de.RG16_EXT),W===s.SHORT&&de&&(Y=de.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.RG8UI),W===s.UNSIGNED_SHORT&&(Y=s.RG16UI),W===s.UNSIGNED_INT&&(Y=s.RG32UI),W===s.BYTE&&(Y=s.RG8I),W===s.SHORT&&(Y=s.RG16I),W===s.INT&&(Y=s.RG32I)),E===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),W===s.UNSIGNED_INT&&(Y=s.RGB32UI),W===s.BYTE&&(Y=s.RGB8I),W===s.SHORT&&(Y=s.RGB16I),W===s.INT&&(Y=s.RGB32I)),E===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),W===s.UNSIGNED_INT&&(Y=s.RGBA32UI),W===s.BYTE&&(Y=s.RGBA8I),W===s.SHORT&&(Y=s.RGBA16I),W===s.INT&&(Y=s.RGBA32I)),E===s.RGB&&(W===s.UNSIGNED_SHORT&&de&&(Y=de.RGB16_EXT),W===s.SHORT&&de&&(Y=de.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),E===s.RGBA){let Z=xe?Ga:at.getTransfer(te);W===s.FLOAT&&(Y=s.RGBA32F),W===s.HALF_FLOAT&&(Y=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Y=Z===vt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&de&&(Y=de.RGBA16_EXT),W===s.SHORT&&de&&(Y=de.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(I,E){let W;return I?E===null||E===Bn||E===ys?W=s.DEPTH24_STENCIL8:E===xn?W=s.DEPTH32F_STENCIL8:E===fa&&(W=s.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bn||E===ys?W=s.DEPTH_COMPONENT24:E===xn?W=s.DEPTH_COMPONENT32F:E===fa&&(W=s.DEPTH_COMPONENT16),W}function w(I,E){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==kt&&I.minFilter!==Ot?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function P(I){let E=new WeakRef(I);n.get(I).__ref=E,g.add(E),x.register(I,E,E)}function C(I){let E=n.get(I).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function k(I){B(I.target)}function N(I){L(I.target)}function B(I){I.removeEventListener("dispose",k),C(I),X(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function L(I){I.removeEventListener("dispose",N),C(I),se(I)}function H(){for(let I of g){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):B(E))}g.clear(),d.clear()}function X(I){let E=n.get(I);if(E.__webglInit===void 0)return;let W=I.source,ce=u.get(W);if(ce){let te=ce[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&q(I),Object.keys(ce).length===0&&u.delete(W)}n.remove(I)}function q(I){let E=n.get(I);s.deleteTexture(E.__webglTexture);let W=I.source,ce=u.get(W);delete ce[E.__cacheKey],r.memory.textures--}function se(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&B(W),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let xe=0;xe<E.__webglFramebuffer[te].length;xe++)s.deleteFramebuffer(E.__webglFramebuffer[te][xe]);else s.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)s.deleteFramebuffer(E.__webglFramebuffer[te]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ce=I.textures;for(let te=0,xe=ce.length;te<xe;te++){let de=n.get(ce[te]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),r.memory.textures--),n.remove(ce[te])}n.remove(I)}let j=0;function $(){j=0}function ee(){return j}function Ae(I){j=I}function Ce(){let I=j;return I>=i.maxTextures&&Ue("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),j+=1,I}function K(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ue(I,E){let W=n.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ce=I.image;if(ce===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+E)}function we(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ie(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+E)}function Ne(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ie(W,I,E);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+E)}function Me(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Te(W,I,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+E)}let Be={[jn]:s.REPEAT,[Mn]:s.CLAMP_TO_EDGE,[Vs]:s.MIRRORED_REPEAT},ct={[kt]:s.NEAREST,[Jo]:s.NEAREST_MIPMAP_NEAREST,[vs]:s.NEAREST_MIPMAP_LINEAR,[Ot]:s.LINEAR,[ua]:s.LINEAR_MIPMAP_NEAREST,[En]:s.LINEAR_MIPMAP_LINEAR},Ge={[qu]:s.NEVER,[bh]:s.ALWAYS,[Xu]:s.LESS,[mh]:s.LEQUAL,[ju]:s.EQUAL,[gh]:s.GEQUAL,[Ku]:s.GREATER,[Ju]:s.NOTEQUAL};function Qe(I,E){if(E.type===xn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ot||E.magFilter===ua||E.magFilter===vs||E.magFilter===En||E.minFilter===Ot||E.minFilter===ua||E.minFilter===vs||E.minFilter===En)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Be[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Be[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Be[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ct[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Ge[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kt||E.minFilter!==vs&&E.minFilter!==En||E.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function et(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",k),P(E));let ce=E.source,te=u.get(ce);te===void 0&&(te={},u.set(ce,te));let xe=K(E);if(xe!==I.__cacheKey){te[xe]===void 0&&(te[xe]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,W=!0),te[xe].usedTimes++;let de=te[I.__cacheKey];de!==void 0&&(te[I.__cacheKey].usedTimes--,de.usedTimes===0&&q(E)),I.__cacheKey=xe,I.__webglTexture=te[xe].texture}return W}function ne(I,E,W){return Math.floor(Math.floor(I/W)/E)}function G(I,E,W,ce){let xe=I.updateRanges;if(xe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,W,ce,E.data);else{xe.sort((F,Q)=>F.start-Q.start);let de=0;for(let F=1;F<xe.length;F++){let Q=xe[de],J=xe[F],ye=Q.start+Q.count,pe=ne(J.start,E.width,4),_e=ne(Q.start,E.width,4);J.start<=ye+1&&pe===_e&&ne(J.start+J.count-1,E.width,4)===pe?Q.count=Math.max(Q.count,J.start+J.count-Q.start):(++de,xe[de]=J)}xe.length=de+1;let Y=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),ve=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let F=0,Q=xe.length;F<Q;F++){let J=xe[F],ye=Math.floor(J.start/4),pe=Math.ceil(J.count/4),_e=ye%E.width,Ie=Math.floor(ye/E.width),$e=pe,he=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,_e,Ie,$e,he,W,ce,E.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Y),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,ve)}}function ie(I,E,W){let ce=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=s.TEXTURE_3D);let te=et(I,E),xe=E.source;t.bindTexture(ce,I.__webglTexture,s.TEXTURE0+W);let de=n.get(xe);if(xe.version!==de.__version||te===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let he=at.getPrimaries(at.workingColorSpace),Oe=E.colorSpace===Mi?null:at.getPrimaries(E.colorSpace),Ye=E.colorSpace===Mi||he===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=b(E.image,!1,i.maxTextureSize);Z=Fe(E,Z);let ve=a.convert(E.format,E.colorSpace),F=a.convert(E.type),Q=T(E.internalFormat,ve,F,E.normalized,E.colorSpace,E.isVideoTexture);Qe(ce,E);let J,ye=E.mipmaps,pe=E.isVideoTexture!==!0,_e=de.__version===void 0||te===!0,Ie=xe.dataReady,$e=w(E,Z);if(E.isDepthTexture)Q=y(E.format===_i,E.type),_e&&(pe?t.texStorage2D(s.TEXTURE_2D,1,Q,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,ve,F,null));else if(E.isDataTexture)if(ye.length>0){pe&&_e&&t.texStorage2D(s.TEXTURE_2D,$e,Q,ye[0].width,ye[0].height);for(let he=0,Oe=ye.length;he<Oe;he++)J=ye[he],pe?Ie&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,J.width,J.height,ve,F,J.data):t.texImage2D(s.TEXTURE_2D,he,Q,J.width,J.height,0,ve,F,J.data);E.generateMipmaps=!1}else pe?(_e&&t.texStorage2D(s.TEXTURE_2D,$e,Q,Z.width,Z.height),Ie&&G(E,Z,ve,F)):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,ve,F,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pe&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,Q,ye[0].width,ye[0].height,Z.depth);for(let he=0,Oe=ye.length;he<Oe;he++)if(J=ye[he],E.format!==An)if(ve!==null)if(pe){if(Ie)if(E.layerUpdates.size>0){let Ye=Rh(J.width,J.height,E.format,E.type);for(let Se of E.layerUpdates){let dt=J.data.subarray(Se*Ye/J.data.BYTES_PER_ELEMENT,(Se+1)*Ye/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Se,J.width,J.height,1,ve,dt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,Z.depth,ve,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,Q,J.width,J.height,Z.depth,0,J.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,Z.depth,ve,F,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,Q,J.width,J.height,Z.depth,0,ve,F,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pe&&_e&&t.texStorage2D(s.TEXTURE_2D,$e,Q,ye[0].width,ye[0].height);for(let he=0,Oe=ye.length;he<Oe;he++)J=ye[he],E.format!==An?ve!==null?pe?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,J.width,J.height,ve,J.data):t.compressedTexImage2D(s.TEXTURE_2D,he,Q,J.width,J.height,0,J.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ie&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,J.width,J.height,ve,F,J.data):t.texImage2D(s.TEXTURE_2D,he,Q,J.width,J.height,0,ve,F,J.data)}else if(E.isDataArrayTexture)if(pe){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,Q,Z.width,Z.height,Z.depth),Ie)if(E.layerUpdates.size>0){let he=Rh(Z.width,Z.height,E.format,E.type);for(let Oe of E.layerUpdates){let Ye=Z.data.subarray(Oe*he/Z.data.BYTES_PER_ELEMENT,(Oe+1)*he/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Oe,Z.width,Z.height,1,ve,F,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ve,F,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,Z.width,Z.height,Z.depth,0,ve,F,Z.data);else if(E.isData3DTexture)pe?(_e&&t.texStorage3D(s.TEXTURE_3D,$e,Q,Z.width,Z.height,Z.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ve,F,Z.data)):t.texImage3D(s.TEXTURE_3D,0,Q,Z.width,Z.height,Z.depth,0,ve,F,Z.data);else if(E.isFramebufferTexture){if(_e)if(pe)t.texStorage2D(s.TEXTURE_2D,$e,Q,Z.width,Z.height);else{let he=Z.width,Oe=Z.height;for(let Ye=0;Ye<$e;Ye++)t.texImage2D(s.TEXTURE_2D,Ye,Q,he,Oe,0,ve,F,null),he>>=1,Oe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let he=s.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),Z.parentNode!==he){he.appendChild(Z),d.add(E),he.onpaint=Oe=>{let Ye=Oe.changedElements;for(let Se of d)Ye.includes(Se.image)&&(Se.needsUpdate=!0)},he.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let Ye=s.RGBA,Se=s.RGBA,dt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ye,Se,dt,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ye.length>0){if(pe&&_e){let he=He(ye[0]);t.texStorage2D(s.TEXTURE_2D,$e,Q,he.width,he.height)}for(let he=0,Oe=ye.length;he<Oe;he++)J=ye[he],pe?Ie&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ve,F,J):t.texImage2D(s.TEXTURE_2D,he,Q,ve,F,J);E.generateMipmaps=!1}else if(pe){if(_e){let he=He(Z);t.texStorage2D(s.TEXTURE_2D,$e,Q,he.width,he.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,F,Z)}else t.texImage2D(s.TEXTURE_2D,0,Q,ve,F,Z);M(E)&&E.mipmapsAutoUpdate===!0&&v(ce),de.__version=xe.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Te(I,E,W){if(E.image.length!==6)return;let ce=et(I,E),te=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);let xe=n.get(te);if(te.version!==xe.__version||ce===!0){t.activeTexture(s.TEXTURE0+W);let de=at.getPrimaries(at.workingColorSpace),Y=E.colorSpace===Mi?null:at.getPrimaries(E.colorSpace),Z=E.colorSpace===Mi||de===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let Se=0;Se<6;Se++)!ve&&!F?Q[Se]=b(E.image[Se],!0,i.maxCubemapSize):Q[Se]=F?E.image[Se].image:E.image[Se],Q[Se]=Fe(E,Q[Se]);let J=Q[0],ye=a.convert(E.format,E.colorSpace),pe=a.convert(E.type),_e=T(E.internalFormat,ye,pe,E.normalized,E.colorSpace),Ie=E.isVideoTexture!==!0,$e=xe.__version===void 0||ce===!0,he=te.dataReady,Oe=w(E,J);Qe(s.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(_e=y(E.format===_i,E.type),$e)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,_e,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,J.width,J.height,0,ye,pe,null)}else if(ve){Ie&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,_e,J.width,J.height);for(let Se=0;Se<6;Se++){Ye=Q[Se].mipmaps;for(let dt=0;dt<Ye.length;dt++){let At=Ye[dt];E.format!==An?ye!==null?Ie?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,At.width,At.height,ye,At.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,_e,At.width,At.height,0,At.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,At.width,At.height,ye,pe,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,_e,At.width,At.height,0,ye,pe,At.data)}}}else{if(Ye=E.mipmaps,Ie&&$e){Ye.length>0&&Oe++;let Se=He(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(F){Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Q[Se].width,Q[Se].height,ye,pe,Q[Se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,Q[Se].width,Q[Se].height,0,ye,pe,Q[Se].data);for(let dt=0;dt<Ye.length;dt++){let In=Ye[dt].image[Se].image;Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,In.width,In.height,ye,pe,In.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,_e,In.width,In.height,0,ye,pe,In.data)}}else{Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ye,pe,Q[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,ye,pe,Q[Se]);for(let dt=0;dt<Ye.length;dt++){let At=Ye[dt];Ie?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,ye,pe,At.image[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,_e,ye,pe,At.image[Se])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),xe.__version=te.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function le(I,E,W,ce,te,xe){let de=a.convert(W.format,W.colorSpace),Y=a.convert(W.type),Z=T(W.internalFormat,de,Y,W.normalized,W.colorSpace),ve=n.get(E),F=n.get(W);if(F.__renderTarget=E,!ve.__hasExternalTextures){let Q=Math.max(1,E.width>>xe),J=Math.max(1,E.height>>xe);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,xe,Z,Q,J,E.depth,0,de,Y,null):t.texImage2D(te,xe,Z,Q,J,0,de,Y,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),fe(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,te,F.__webglTexture,0,ft(E)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,te,F.__webglTexture,xe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(I,E,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let ce=E.depthTexture,te=ce&&ce.isDepthTexture?ce.type:null,xe=y(E.stencilBuffer,te),de=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft(E),xe,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft(E),xe,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,xe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,I)}else{let ce=E.textures;for(let te=0;te<ce.length;te++){let xe=ce[te],de=a.convert(xe.format,xe.colorSpace),Y=a.convert(xe.type),Z=T(xe.internalFormat,de,Y,xe.normalized,xe.colorSpace);fe(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft(E),Z,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft(E),Z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Z,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(I,E,W){let ce=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(E.depthTexture);te.__renderTarget=E;let xe=ce?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||xe.width!==E.width||xe.height!==E.height)&&(xe.width=E.width,xe.height=E.height,E.depthTexture.needsUpdate=!0),ce?Me(E.depthTexture,0):ue(E.depthTexture,0);let de=te.__webglTexture,Y=ft(E),Z=ce?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ve=E.depthTexture.format===_i?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===ui)fe(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,Z,de,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ve,Z,de,0);else if(E.depthTexture.format===_i)fe(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,Z,de,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ve,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(I){let E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ce=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",te)};ce.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ce}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)ke(E.__webglFramebuffer[ce],I,ce);else I.texture.mipmaps.length>0?ke(E.__webglFramebuffer[0],I,0):ke(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=s.createRenderbuffer(),Ve(E.__webglDepthbuffer[ce],I,!1);else{let te=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,xe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ve(E.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function st(I,E,W){let ce=n.get(I);E!==void 0&&le(ce.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&We(I)}function tt(I){let E=I.texture,W=n.get(I),ce=n.get(E);I.addEventListener("dispose",N),P(I);let te=I.textures,xe=I.isWebGLCubeRenderTarget===!0,de=te.length>1;if(de||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=E.version,r.memory.textures++),xe){W.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){W.__webglFramebuffer[Y]=[];for(let Z=0;Z<E.mipmaps.length;Z++)W.__webglFramebuffer[Y][Z]=s.createFramebuffer()}else W.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)W.__webglFramebuffer[Y]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(de)for(let Y=0,Z=te.length;Y<Z;Y++){let ve=n.get(te[Y]);ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture(),r.memory.textures++)}if(I.samples>0&&fe(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Y=0;Y<te.length;Y++){let Z=te[Y];W.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Y]);let ve=a.convert(Z.format,Z.colorSpace),F=a.convert(Z.type),Q=T(Z.internalFormat,ve,F,Z.normalized,Z.colorSpace,I.isXRRenderTarget===!0),J=ft(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,Q,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,W.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ve(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xe){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)le(W.__webglFramebuffer[Y][Z],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else le(W.__webglFramebuffer[Y],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(E)?v(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Y=0,Z=te.length;Y<Z;Y++){let ve=te[Y],F=n.get(ve),Q=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,F.__webglTexture),Qe(Q,ve),le(W.__webglFramebuffer,I,ve,s.COLOR_ATTACHMENT0+Y,Q,0),M(ve)&&v(Q)}t.unbindTexture()}else{let Y=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Y=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Y,ce.__webglTexture),Qe(Y,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)le(W.__webglFramebuffer[Z],I,E,s.COLOR_ATTACHMENT0,Y,Z);else le(W.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,Y,0);M(E)?v(Y):E.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&We(I)}function z(I){let E=I.textures;for(let W=0,ce=E.length;W<ce;W++){let te=E[W];if(M(te)&&te.mipmapsAutoUpdate===!0){let xe=S(I),de=n.get(te).__webglTexture;t.bindTexture(xe,de),v(xe),t.unbindTexture()}}}let _t=[];function Le(I){if(I.samples>0){if(fe(I)===!1){let E=I.textures,W=I.width,ce=I.height,te=s.COLOR_BUFFER_BIT,xe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=n.get(I),Y=E.length>1;if(Y)for(let ve=0;ve<E.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ve=0;ve<E.length;ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[ve]);let F=n.get(E[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,W,ce,0,0,W,ce,te,s.NEAREST),l===!0&&(_t.length=0,_t.push(s.COLOR_ATTACHMENT0+ve),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_t.push(xe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ve=0;ve<E.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,de.__webglColorRenderbuffer[ve]);let F=n.get(E[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,F,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ft(I){return Math.min(i.maxSamples,I.samples)}function fe(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(I){let E=r.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Fe(I,E){let W=I.colorSpace,ce=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==tn&&W!==Mi&&(at.getTransfer(W)===vt?(ce!==An||te!==hn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",W)),E}function He(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=$,this.getTextureUnits=ee,this.setTextureUnits=Ae,this.setTexture2D=ue,this.setTexture2DArray=we,this.setTexture3D=Ne,this.setTextureCube=Me,this.rebindTextures=st,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=le,this.useMultisampledRTT=fe,this.dispose=H}function gv(s,e){function t(n,i=Mi){let a,r=at.getTransfer(i);if(n===hn)return s.UNSIGNED_BYTE;if(n===$o)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===lh)return s.BYTE;if(n===ch)return s.SHORT;if(n===fa)return s.UNSIGNED_SHORT;if(n===Yo)return s.INT;if(n===Bn)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===zn)return s.HALF_FLOAT;if(n===uh)return s.ALPHA;if(n===fh)return s.RGB;if(n===An)return s.RGBA;if(n===ui)return s.DEPTH_COMPONENT;if(n===_i)return s.DEPTH_STENCIL;if(n===Qo)return s.RED;if(n===el)return s.RED_INTEGER;if(n===zi)return s.RG;if(n===tl)return s.RG_INTEGER;if(n===nl)return s.RGBA_INTEGER;if(n===_r||n===Mr||n===wr||n===Sr)if(r===vt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===_r)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===_r)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===al||n===rl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===il)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl||n===hl||n===dl||n===Tr||n===ul)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ol||n===ll)return r===vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===cl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return a.COMPRESSED_R11_EAC;if(n===dl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Tr)return a.COMPRESSED_RG11_EAC;if(n===ul)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===bl||n===xl||n===vl||n===yl||n===_l||n===Ml||n===wl||n===Sl||n===Tl||n===El)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===fl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return r===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Al)return r===vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===Er||n===kl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Pl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:bv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Kn{constructor(e,t){super();let n=this,i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Uh,p={},b=t.getContextAttributes(),M=null,v=null,S=[],T=[],y=new oe,w=null,P=null,C=new Ut;C.viewport=new bt;let k=new Ut;k.viewport=new bt;let N=[C,k],B=new Xo,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=S[K];return ue===void 0&&(ue=new Js,S[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=S[K];return ue===void 0&&(ue=new Js,S[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=S[K];return ue===void 0&&(ue=new Js,S[K]=ue),ue.getHandSpace()};function X(K){let ue=T.indexOf(K.inputSource);if(ue===-1)return;let we=S[ue];we!==void 0&&(we.update(K.inputSource,K.frame,c||r),we.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",se);for(let K=0;K<S.length;K++){let ue=T[K];ue!==null&&(T[K]=null,S[K].disconnect(ue))}L=null,H=null,m.reset();for(let K in p)delete p[K];if(e.setRenderTarget(M),u=null,f=null,d=null,i=null,v=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",q),i.addEventListener("inputsourceschange",se),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=b.stencil?_i:ui,Ne=b.stencil?ys:Bn);let Be={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Be),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new pn(f.textureWidth,f.textureHeight,{format:An,type:hn,depthTexture:new mi(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new pn(u.framebufferWidth,u.framebufferHeight,{format:An,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Ce.setContext(i),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(K){for(let ue=0;ue<K.removed.length;ue++){let we=K.removed[ue],Ne=T.indexOf(we);Ne>=0&&(T[Ne]=null,S[Ne].disconnect(we))}for(let ue=0;ue<K.added.length;ue++){let we=K.added[ue],Ne=T.indexOf(we);if(Ne===-1){for(let Be=0;Be<S.length;Be++)if(Be>=T.length){T.push(we),Ne=Be;break}else if(T[Be]===null){T[Be]=we,Ne=Be;break}if(Ne===-1)break}let Me=S[Ne];Me&&Me.connect(we)}}function j(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ue=K.near,we=K.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(we=m.depthFar)),B.near=k.near=C.near=ue,B.far=k.far=C.far=we,(L!==B.near||H!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,H=B.far),B.layers.mask=K.layers.mask|6,C.layers.mask=B.layers.mask&-5,k.layers.mask=B.layers.mask&-3;let Ne=K.parent,Me=B.cameras;j(B,Ne);for(let Be=0;Be<Me.length;Be++)j(Me[Be],Ne);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),$(K,B,Ne)};function $(K,ue,we){we===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=as*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(K){return p[K]};let ee=null;function Ae(K,ue){if(h=ue.getViewerPose(c||r),g=ue,h!==null){let we=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let Ne=!1;we.length!==B.cameras.length&&(B.cameras.length=0,Ne=!0);for(let Ge=0;Ge<we.length;Ge++){let Qe=we[Ge],et=null;if(u!==null)et=u.getViewport(Qe);else{let G=d.getViewSubImage(f,Qe);et=G.viewport,Ge===0&&(e.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(v))}let ne=N[Ge];ne===void 0&&(ne=new Ut,ne.layers.enable(Ge),ne.viewport=new bt,N[Ge]=ne),ne.matrix.fromArray(Qe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Qe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(et.x,et.y,et.width,et.height),Ge===0&&(B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ne===!0&&B.cameras.push(ne)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ge=d.getDepthInformation(we[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,i.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ge=0;Ge<we.length;Ge++){let Qe=we[Ge].camera;if(Qe){let et=p[Qe];et||(et=new Qa,p[Qe]=et);let ne=d.getCameraImage(Qe);et.sourceTexture=ne}}}}for(let we=0;we<S.length;we++){let Ne=T[we],Me=S[we];Ne!==null&&Me!==void 0&&Me.update(Ne,ue,c||r)}ee&&ee(K,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let Ce=new Pf;Ce.setAnimationLoop(Ae),this.setAnimationLoop=function(K){ee=K},this.dispose=function(){}}},vv=new Ke,zf=new Je;zf.set(-1,0,0,0,1,0,0,0,1);function yv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Th(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),d(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),x(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,v=b.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _v(s,e,t,n){let i={},a={};function r(b,M){let v=M.program;n.uniformBlockBinding(b,v,i[b.id])}function o(b,M){let v=i[b.id];v===void 0&&(g(b),v=l(b),i[b.id]=v,b.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(b,S);let T=e.render.frame;a[b.id]!==T&&(c(b),a[b.id]=T)}function l(b){let M=s.createBuffer(),v=b.__size,S=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,v,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(b){let M=i[b.id],v=b.uniforms,S=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,y=v.length;T<y;T++){let w=v[T];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)h(w[P],T,P,S);else h(w,T,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,M,v,S){if(f(b,M,v,S)===!0){let T=b.__offset,y=b.value;if(Array.isArray(y)){let w=0;for(let P=0;P<y.length;P++){let C=y[P],k=x(C,!0);d(C,b.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,b.__data)}}function d(b,M,v){typeof b=="number"||typeof b=="boolean"?M[v]=b:b.isMatrix3?(M[v]=b.elements[0],M[v+1]=b.elements[1],M[v+2]=b.elements[2],M[v+3]=0,M[v+4]=b.elements[3],M[v+5]=b.elements[4],M[v+6]=b.elements[5],M[v+7]=0,M[v+8]=b.elements[6],M[v+9]=b.elements[7],M[v+10]=b.elements[8],M[v+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-v),v):b.toArray(M,v)}function f(b,M,v,S){let T=b.value,y=M+"_"+v;if(Array.isArray(T)){S[y]===void 0&&(S[y]=[]);let w=S[y],P=!1;for(let C=0;C<T.length;C++)u(T[C],w,C)===!0&&(P=!0);return P}return u(T,S,y)}function u(b,M,v){if(M[v]===void 0)return typeof b=="number"||typeof b=="boolean"?M[v]=b:ArrayBuffer.isView(b)?M[v]=b.slice():M[v]=b.clone(),!0;{let S=M[v];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return M[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function g(b){let M=b.uniforms,v=0,S=16;for(let y=0,w=M.length;y<w;y++){let P=Array.isArray(M[y])?M[y]:[M[y]];for(let C=0,k=P.length;C<k;C++){let N=P[C],B=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(M[y])||Array.isArray(N.value),H=v;for(let q=0,se=B.length;q<se;q++){let j=B[q],$=x(j,L),ee=v%S,Ae=ee%$.boundary,Ce=ee+Ae;v+=Ae,Ce!==0&&S-Ce<$.storage&&(v+=S-Ce),q===0&&(H=v),v+=$.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((v-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let T=v%S;return T>0&&(v+=S-T),b.__size=v,b.__cache={},this}function x(b,M){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let M=b.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete a[M.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);i={},a={}}return{bind:r,update:o,dispose:p}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function wv(){return Qn===null&&(Qn=new Qs(Mv,16,16,zi,zn),Qn.name="DFG_LUT",Qn.minFilter=Ot,Qn.magFilter=Ot,Qn.wrapS=Mn,Qn.wrapT=Mn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Bl=class{constructor(e={}){let{canvas:t=Yu(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=hn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let x=u,m=new Set([nl,tl,el]),p=new Set([hn,Bn,fa,ys,$o,Zo]),b=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,T=null,y=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,N=null,B=null,L=null,H=null;this._outputColorSpace=It;let X=0,q=0,se=null,j=-1,$=null,ee=new bt,Ae=new bt,Ce=null,K=new ze(0),ue=0,we=t.width,Ne=t.height,Me=1,Be=null,ct=null,Ge=new bt(0,0,we,Ne),Qe=new bt(0,0,we,Ne),et=!1,ne=new Fi,G=new Eo,ie=!1,Te=!1,le=new Ke,Ve=new U,ke=new bt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function tt(){return se===null?Me:1}let z=n;function _t(_,A){return t.getContext(_,A)}let Le,ft,fe,mt,Fe,He,I,E,W,ce,te,xe,de,Y,Z,ve,F,Q,J,ye,pe,_e,Ie;try{let _={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Se,!1),z===null){let A="webgl2";if(z=_t(A,_),z===null)throw _t(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(_){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Xe("WebGLRenderer: "+_.message),_}function $e(){Le=new Db(z),Le.init(),pe=new gv(z,Le),ft=new wb(z,Le,e,pe),fe=new pv(z,Le),ft.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),B=z.createFramebuffer(),L=z.createFramebuffer(),H=z.createFramebuffer(),mt=new Ub(z),Fe=new ev,He=new mv(z,Le,fe,Fe,ft,pe,mt),I=new Lb(C),E=new Bm(z),_e=new _b(z,E),W=new Nb(z,E,mt,_e),ce=new Bb(z,W,E,_e,mt),Q=new Ob(z,ft,He),Z=new Sb(Fe),te=new Qx(C,I,Le,ft,_e,Z),xe=new yv(C,Fe),de=new nv,Y=new lv(Le),F=new yb(C,I,fe,ce,g,l),ve=new fv(C,ce,ft),Ie=new _v(z,mt,ft,fe),J=new Mb(z,Le,mt),ye=new Fb(z,Le,mt),mt.programs=te.programs,C.capabilities=ft,C.extensions=Le,C.properties=Fe,C.renderLists=de,C.shadowMap=ve,C.state=fe,C.info=mt}x!==hn&&(P=new Gb(x,t.width,t.height,o,i,a));let he=new Oh(C,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=Le.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Le.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(_){_!==void 0&&(Me=_,this.setSize(we,Ne,!1))},this.getSize=function(_){return _.set(we,Ne)},this.setSize=function(_,A,V=!0){if(he.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}we=_,Ne=A,t.width=Math.floor(_*Me),t.height=Math.floor(A*Me),V===!0&&(t.style.width=_+"px",t.style.height=A+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,_,A)},this.getDrawingBufferSize=function(_){return _.set(we*Me,Ne*Me).floor()},this.setDrawingBufferSize=function(_,A,V){we=_,Ne=A,Me=V,t.width=Math.floor(_*V),t.height=Math.floor(A*V),this.setViewport(0,0,_,A)},this.setEffects=function(_){if(x===hn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let A=0;A<_.length;A++)if(_[A].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ee)},this.getViewport=function(_){return _.copy(Ge)},this.setViewport=function(_,A,V,D){_.isVector4?Ge.set(_.x,_.y,_.z,_.w):Ge.set(_,A,V,D),fe.viewport(ee.copy(Ge).multiplyScalar(tt()).round())},this.getScissor=function(_){return _.copy(Qe)},this.setScissor=function(_,A,V,D){_.isVector4?Qe.set(_.x,_.y,_.z,_.w):Qe.set(_,A,V,D),fe.scissor(Ae.copy(Qe).multiplyScalar(tt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(_){fe.setScissorTest(et=_)},this.setOpaqueSort=function(_){Be=_},this.setTransparentSort=function(_){ct=_},this.getClearColor=function(_){return _.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(_=!0,A=!0,V=!0){let D=0;if(_){let O=!1;if(se!==null){let ae=se.texture.format;O=m.has(ae)}if(O){let ae=se.texture.type,ge=p.has(ae),re=F.getClearColor(),me=F.getClearAlpha(),be=re.r,Re=re.g,qe=re.b;ge?(b[0]=be,b[1]=Re,b[2]=qe,b[3]=me,z.clearBufferuiv(z.COLOR,0,b)):(M[0]=be,M[1]=Re,M[2]=qe,M[3]=me,z.clearBufferiv(z.COLOR,0,M))}else D|=z.COLOR_BUFFER_BIT}A&&(D|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(D|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&z.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),N=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),F.dispose(),de.dispose(),Y.dispose(),He.dispose(),Fe.dispose(),I.dispose(),ce.dispose(),W.dispose(),_e.dispose(),Ie.dispose(),te.dispose(),he.dispose(),he.removeEventListener("sessionstart",Vn),he.removeEventListener("sessionend",Ft),Zt.stop()};function Oe(_){_.preventDefault(),Ha("WebGLRenderer: Context Lost."),k=!0}function Ye(){Ha("WebGLRenderer: Context Restored."),k=!1;let _=mt.autoReset,A=ve.enabled,V=ve.autoUpdate,D=ve.needsUpdate,O=ve.type;$e(),mt.autoReset=_,ve.enabled=A,ve.autoUpdate=V,ve.needsUpdate=D,ve.type=O}function Se(_){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function dt(_){let A=_.target;A.removeEventListener("dispose",dt),At(A)}function At(_){In(_),Fe.remove(_)}function In(_){let A=Fe.get(_).programs;A!==void 0&&(A.forEach(function(V){te.releaseProgram(V)}),_.isShaderMaterial&&te.releaseShaderCache(_))}this.renderBufferDirect=function(_,A,V,D,O,ae){A===null&&(A=We);let ge=O.isMesh&&O.matrixWorld.determinantAffine()<0,re=Ei(_,A,V,D,O);fe.setMaterial(D,ge);let me=V.index,be=1;if(D.wireframe===!0){if(me=W.getWireframeAttribute(V),me===void 0)return;be=2}let Re=V.drawRange,qe=V.attributes.position,Pe=Re.start*be,ot=(Re.start+Re.count)*be;ae!==null&&(Pe=Math.max(Pe,ae.start*be),ot=Math.min(ot,(ae.start+ae.count)*be)),me!==null?(Pe=Math.max(Pe,0),ot=Math.min(ot,me.count)):qe!=null&&(Pe=Math.max(Pe,0),ot=Math.min(ot,qe.count));let Et=ot-Pe;if(Et<0||Et===1/0)return;_e.setup(O,D,re,V,me);let yt,Mt=J;if(me!==null&&(yt=E.get(me),Mt=ye,Mt.setIndex(yt)),O.isMesh)D.wireframe===!0?(fe.setLineWidth(D.wireframeLinewidth*tt()),Mt.setMode(z.LINES)):Mt.setMode(z.TRIANGLES);else if(O.isLine){let jt=D.linewidth;jt===void 0&&(jt=1),fe.setLineWidth(jt*tt()),O.isLineSegments?Mt.setMode(z.LINES):O.isLineLoop?Mt.setMode(z.LINE_LOOP):Mt.setMode(z.LINE_STRIP)}else O.isPoints?Mt.setMode(z.POINTS):O.isSprite&&Mt.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Mt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let jt=O._multiDrawStarts,De=O._multiDrawCounts,Qt=O._multiDrawCount,gt=me?E.get(me).bytesPerElement:1,Yi=Fe.get(D).currentProgram.getUniforms();for(let Kt=0;Kt<Qt;Kt++)Yi.setValue(z,"_gl_DrawID",Kt),Mt.render(jt[Kt]/gt,De[Kt])}else if(O.isInstancedMesh)Mt.renderInstances(Pe,Et,O.count);else if(V.isInstancedBufferGeometry){let jt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,De=Math.min(V.instanceCount,jt);Mt.renderInstances(Pe,Et,De)}else Mt.render(Pe,Et)};function Ts(_,A,V,D){N!==null&&_.isNodeMaterial&&N.setObject(D,_),ie===!0&&Z.setState(_,V,!1),_.transparent===!0&&_.side===Tt&&_.forceSinglePass===!1?(_.side=Xt,_.needsUpdate=!0,Ti(_,A,D),_.side=bn,_.needsUpdate=!0,Ti(_,A,D),_.side=Tt):Ti(_,A,D)}this.compile=function(_,A,V=null){V===null&&(V=_),N!==null&&N.renderStart(_,A,V),T=Y.get(V),T.init(A),w.push(T),V.traverseVisible(function(O){O.isLight&&O.layers.test(A.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),_!==V&&_.traverseVisible(function(O){O.isLight&&O.layers.test(A.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,ie=Z.init(this.clippingPlanes,Te),ie===!0&&Z.setGlobalState(this.clippingPlanes,A),N!==null&&ve.render(T.state.shadowsArray,V,A);let D=new Set;return _.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ae=O.material;if(ae)if(Array.isArray(ae))for(let ge=0;ge<ae.length;ge++){let re=ae[ge];Ts(re,V,A,O),D.add(re)}else Ts(ae,V,A,O),D.add(ae)}),T=w.pop(),N!==null&&N.renderEnd(),D},this.compileAsync=function(_,A,V=null){let D=this.compile(_,A,V);return new Promise(O=>{function ae(){if(D.forEach(function(ge){let me=Fe.get(ge).currentProgram;(me===void 0||me.isReady())&&D.delete(ge)}),D.size===0){O(_);return}setTimeout(ae,10)}Le.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Ta=null;function kn(_){Ta&&Ta(_)}function Vn(){Zt.stop()}function Ft(){Zt.start()}let Zt=new Pf;Zt.setAnimationLoop(kn),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(_){Ta=_,he.setAnimationLoop(_),_===null?Zt.stop():Zt.start()},he.addEventListener("sessionstart",Vn),he.addEventListener("sessionend",Ft),this.render=function(_,A){if(A!==void 0&&A.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;N!==null&&N.renderStart(_,A);let V=he.enabled===!0&&he.isPresenting===!0,D=P!==null&&(se===null||V)&&P.begin(C,se);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(A),A=he.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,A,se),T=Y.get(_,w.length),T.init(A),T.state.textureUnits=He.getTextureUnits(),w.push(T),le.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?G.setFromArrayCamera(A):ne.setFromProjectionMatrix(le,wn,A.reversedDepth),Te=this.localClippingEnabled,ie=Z.init(this.clippingPlanes,Te),S=de.get(_,y.length),S.init(),y.push(S),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let ge=C.xr.getDepthSensingMesh();ge!==null&&Ea(ge,A,-1/0,C.sortObjects)}Ea(_,A,0,C.sortObjects),S.finish(),N!==null&&N.updateLights(T.state.lightsArray),C.sortObjects===!0&&S.sort(Be,ct),st=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,st&&F.addToRenderList(S,_),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Z.beginShadows();let O=T.state.shadowsArray;if(ve.render(O,_,A),ie===!0&&Z.endShadows(),(D&&P.hasRenderPass())===!1){let ge=S.opaque,re=S.transmissive;if(T.setupLights(),A.isArrayCamera){let me=A.cameras;if(re.length>0)for(let be=0,Re=me.length;be<Re;be++){let qe=me[be];Nr(ge,re,_,qe)}st&&F.render(_);for(let be=0,Re=me.length;be<Re;be++){let qe=me[be];ji(S,_,qe,qe.viewport)}}else re.length>0&&Nr(ge,re,_,A),st&&F.render(_),ji(S,_,A)}se!==null&&q===0&&(He.updateMultisampleRenderTarget(se),He.updateRenderTargetMipmap(se)),D&&P.end(C),_.isScene===!0&&_.onAfterRender(C,_,A),_e.resetDefaultState(),j=-1,$=null,w.pop(),w.length>0?(T=w[w.length-1],He.setTextureUnits(T.state.textureUnits),ie===!0&&Z.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,N!==null&&N.renderEnd()};function Ea(_,A,V,D){if(_.visible===!1)return;if(_.layers.test(A.layers)){if(_.isGroup)V=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(A);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let ge=A.isArrayCamera?G:ne;if(!_.frustumCulled||_.intersectsFrustum(ge)){D&&ke.setFromMatrixPosition(_.matrixWorld).applyMatrix4(le);let re=ce.update(_),me=_.material;me.visible&&S.push(_,re,me,V,ke.z,null,A)}}else if(_.isMesh||_.isLine||_.isPoints){let ge=A.isArrayCamera?G:ne;if(!_.frustumCulled||_.intersectsFrustum(ge)){let re=ce.update(_),me=_.material;if(D&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ke.copy(_.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),ke.copy(re.boundingSphere.center)),ke.applyMatrix4(_.matrixWorld).applyMatrix4(le)),Array.isArray(me)){let be=re.groups;for(let Re=0,qe=be.length;Re<qe;Re++){let Pe=be[Re],ot=me[Pe.materialIndex];ot&&ot.visible&&S.push(_,re,ot,V,ke.z,Pe,A)}}else me.visible&&S.push(_,re,me,V,ke.z,null,A)}}}let ae=_.children;for(let ge=0,re=ae.length;ge<re;ge++)Ea(ae[ge],A,V,D)}function ji(_,A,V,D){let{opaque:O,transmissive:ae,transparent:ge}=_;T.setupLightsView(V),ie===!0&&Z.setGlobalState(C.clippingPlanes,V),D&&fe.viewport(ee.copy(D)),O.length>0&&ii(O,A,V),ae.length>0&&ii(ae,A,V),ge.length>0&&ii(ge,A,V),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Nr(_,A,V,D){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[D.id]===void 0){let Pe=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[D.id]=new pn(1,1,{generateMipmaps:!0,type:Pe?zn:hn,minFilter:En,samples:Math.max(4,ft.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ae=T.state.transmissionRenderTarget[D.id],ge=D.viewport||ee;ae.setSize(ge.z*C.transmissionResolutionScale,ge.w*C.transmissionResolutionScale);let re=C.getRenderTarget(),me=C.getActiveCubeFace(),be=C.getActiveMipmapLevel();C.setRenderTarget(ae),C.getClearColor(K),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),st&&F.render(V);let Re=C.toneMapping;C.toneMapping=Zn;let qe=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),T.setupLightsView(D),ie===!0&&Z.setGlobalState(C.clippingPlanes,D),ii(_,V,D),He.updateMultisampleRenderTarget(ae),He.updateRenderTargetMipmap(ae),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ot=0,Et=A.length;ot<Et;ot++){let yt=A[ot],{object:Mt,geometry:jt,material:De,group:Qt}=yt;if(De.side===Tt&&Mt.layers.test(D.layers)){let gt=De.side;De.side=Xt,De.needsUpdate=!0,Ki(Mt,V,D,jt,De,Qt),De.side=gt,De.needsUpdate=!0,Pe=!0}}Pe===!0&&(He.updateMultisampleRenderTarget(ae),He.updateRenderTargetMipmap(ae))}C.setRenderTarget(re,me,be),C.setClearColor(K,ue),qe!==void 0&&(D.viewport=qe),C.toneMapping=Re}function ii(_,A,V){let D=A.isScene===!0?A.overrideMaterial:null;for(let O=0,ae=_.length;O<ae;O++){let ge=_[O],{object:re,geometry:me,group:be}=ge,Re=ge.material;Re.allowOverride===!0&&D!==null&&(Re=D),re.layers.test(V.layers)&&Ki(re,A,V,me,Re,be)}}function Ki(_,A,V,D,O,ae){N!==null&&O.isNodeMaterial&&N.setObject(_,O),_.onBeforeRender(C,A,V,D,O,ae),_.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),O.onBeforeRender(C,A,V,D,_,ae),O.transparent===!0&&O.side===Tt&&O.forceSinglePass===!1?(O.side=Xt,O.needsUpdate=!0,C.renderBufferDirect(V,A,D,O,_,ae),O.side=bn,O.needsUpdate=!0,C.renderBufferDirect(V,A,D,O,_,ae),O.side=Tt):C.renderBufferDirect(V,A,D,O,_,ae),_.onAfterRender(C,A,V,D,O,ae)}function Fr(_){let A=0;for(let V of _)V.texture!==null&&A++;return A}function Ti(_,A,V){A.isScene!==!0&&(A=We);let D=Fe.get(_),O=T.state.lights,ae=T.state.shadowsArray,ge=O.state.version,re=te.getParameters(_,O.state,ae,A,V,T.state.lightProbeGridArray),me=te.getProgramCacheKey(re),be=D.programs;D.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,D.fog=A.fog;let Re=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;D.envMap=I.get(_.envMap||D.environment,Re),D.envMapRotation=D.environment!==null&&_.envMap===null?A.environmentRotation:_.envMapRotation,be===void 0&&(_.addEventListener("dispose",dt),be=new Map,D.programs=be,D.programVariants=new Map);let qe=be.get(me);if(qe!==void 0){if(D.currentProgram===qe&&D.lightsStateVersion===ge)return Ji(_,re),qe}else re.uniforms=te.getUniforms(_),N!==null&&_.isNodeMaterial&&N.build(_,V,re),_.onBeforeCompile(re,C),qe=te.acquireProgram(re,me),be.set(me,qe),D.uniforms=re.uniforms;let Pe=D.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Pe.clippingPlanes=Z.uniform),Ji(_,re),D.needsLights=sc(_),D.lightsStateVersion=ge,D.needsLights&&(Pe.ambientLightColor.value=O.state.ambient,Pe.lightProbe.value=O.state.probe,Pe.sunLights.value=O.state.sun,Pe.sunLightShadows.value=O.state.sunShadow,Pe.directionalLights.value=O.state.directional,Pe.directionalLightShadows.value=O.state.directionalShadow,Pe.spotLights.value=O.state.spot,Pe.spotLightShadows.value=O.state.spotShadow,Pe.rectAreaLights.value=O.state.rectArea,Pe.ltc_1.value=O.state.rectAreaLTC1,Pe.ltc_2.value=O.state.rectAreaLTC2,Pe.pointLights.value=O.state.point,Pe.pointLightShadows.value=O.state.pointShadow,Pe.hemisphereLights.value=O.state.hemi,Pe.sunShadowMatrix.value=O.state.sunShadowMatrix,Pe.sunShadowCascade.value=O.state.sunShadowCascade,Pe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pe.spotLightMatrix.value=O.state.spotLightMatrix,Pe.spotLightMap.value=O.state.spotLightMap,Pe.pointShadowMatrix.value=O.state.pointShadowMatrix),D.numLightProbeGrids=Fr(T.state.lightProbeGridArray),D.currentProgram=qe,D.uniformsList=null,qe}function Es(_,A,V,D,O){let ae=Fe.get(_),ge=ae.currentProgram.id+","+D+","+O,re=ae.programVariants.get(ge);return re===void 0?(re=Ti(_,A,V),ae.programVariants.set(ge,re)):(ae.currentProgram=re,ae.uniformsList=null,ae.outputColorSpace=D,ae.toneMapping=O),re}function Ur(_){if(_.uniformsList===null){let A=_.currentProgram.getUniforms();_.uniformsList=ma.seqWithValue(A.seq,_.uniforms)}return _.uniformsList}function Ji(_,A){let V=Fe.get(_);V.outputColorSpace=A.outputColorSpace,V.batching=A.batching,V.batchingColor=A.batchingColor,V.instancing=A.instancing,V.instancingColor=A.instancingColor,V.instancingMorph=A.instancingMorph,V.skinning=A.skinning,V.morphTargets=A.morphTargets,V.morphNormals=A.morphNormals,V.morphColors=A.morphColors,V.morphTargetsCount=A.morphTargetsCount,V.numClippingPlanes=A.numClippingPlanes,V.numIntersection=A.numClipIntersection,V.vertexAlphas=A.vertexAlphas,V.vertexTangents=A.vertexTangents,V.toneMapping=A.toneMapping}function Ei(_,A,V,D,O){A.isScene!==!0&&(A=We),He.resetTextureUnits();let ae=A.fog,ge=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?A.environment:null,re=se===null?C.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:at.workingColorSpace,me=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,be=I.get(D.envMap||ge,me),Re=D.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qe=!!V.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Pe=!!V.morphAttributes.position,ot=!!V.morphAttributes.normal,Et=!!V.morphAttributes.color,yt=Zn;D.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(yt=C.toneMapping);let Mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,jt=Mt!==void 0?Mt.length:0,De=Fe.get(D),Qt=T.state.lights;if(ie===!0&&(Te===!0||_!==$)){let Rt=_===$&&D.id===j;Z.setState(D,_,Rt)}let gt=!1,Yi=!1;D.version===De.__version?De.needsLights&&De.lightsStateVersion!==Qt.state.version||O.isBatchedMesh&&De.batching===!1||!O.isBatchedMesh&&De.batching===!0||O.isBatchedMesh&&De.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&De.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&De.instancing===!1||!O.isInstancedMesh&&De.instancing===!0||O.isSkinnedMesh&&De.skinning===!1||!O.isSkinnedMesh&&De.skinning===!0||O.isInstancedMesh&&De.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&De.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&De.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&De.instancingMorph===!1&&O.morphTexture!==null||De.envMap!==be||D.fog===!0&&De.fog!==ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Z.numPlanes||De.numIntersection!==Z.numIntersection)||De.vertexAlphas!==Re||De.vertexTangents!==qe||De.morphTargets!==Pe||De.morphNormals!==ot||De.morphColors!==Et||De.morphTargetsCount!==jt||De.numLightProbeGrids!==Fr(T.state.lightProbeGridArray)?gt=!0:(De.outputColorSpace!==re||De.toneMapping!==yt)&&(Yi=!0):(gt=!0,De.__version=D.version);let Kt=De.currentProgram;(gt===!0||Yi===!0)&&(Kt=Yi===!0?Es(D,A,O,re,yt):Ti(D,A,O),N&&D.isNodeMaterial&&N.onUpdateProgram(D,Kt,De));let Br=!1,Ai=!1,$i=!1,ut=Kt.getUniforms(),Wt=De.uniforms;if(fe.useProgram(Kt.program)&&(Br=!0,Ai=!0,$i=!0),D.id!==j&&(j=D.id,Ai=!0),Br||$!==_){fe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ut.setValue(z,"projectionMatrix",_.projectionMatrix),ut.setValue(z,"viewMatrix",_.matrixWorldInverse);let Ht=ut.map.cameraPosition;Ht!==void 0&&Ht.setValue(z,Ve.setFromMatrixPosition(_.matrixWorld)),ft.logarithmicDepthBuffer&&ut.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&ut.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),$!==_&&($=_,Ai=!0,$i=!0)}if(De.needsLights&&(Qt.state.sunShadowMap.length>0&&ut.setValue(z,"sunShadowMap",Qt.state.sunShadowMap,He),Qt.state.directionalShadowMap.length>0&&ut.setValue(z,"directionalShadowMap",Qt.state.directionalShadowMap,He),Qt.state.spotShadowMap.length>0&&ut.setValue(z,"spotShadowMap",Qt.state.spotShadowMap,He),Qt.state.pointShadowMap.length>0&&ut.setValue(z,"pointShadowMap",Qt.state.pointShadowMap,He)),O.isSkinnedMesh){ut.setOptional(z,O,"bindMatrix"),ut.setOptional(z,O,"bindMatrixInverse");let Rt=O.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ut.setValue(z,"boneTexture",Rt.boneTexture,He))}O.isBatchedMesh&&(ut.setOptional(z,O,"batchingTexture"),ut.setValue(z,"batchingTexture",O._matricesTexture,He),ut.setOptional(z,O,"batchingIdTexture"),ut.setValue(z,"batchingIdTexture",O._indirectTexture,He),ut.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&ut.setValue(z,"batchingColorTexture",O._colorsTexture,He));let Ln=V.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Q.update(O,V,Kt),(Ai||De.receiveShadow!==O.receiveShadow)&&(De.receiveShadow=O.receiveShadow,ut.setValue(z,"receiveShadow",O.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&A.environment!==null&&(Wt.envMapIntensity.value=A.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=wv()),Ai){if(ut.setValue(z,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&Or(Wt,$i),ae&&D.fog===!0&&xe.refreshFogUniforms(Wt,ae),xe.refreshMaterialUniforms(Wt,D,Me,Ne,T.state.transmissionRenderTarget[_.id]),De.needsLights&&De.numLightProbeGrids>0){let Rt=v,Ht=0;for(let si of T.state.lightProbeGridArray)si.texture!==null&&(Rt.textures[Ht]=si.texture,Rt.min[Ht]=si.boundingBox.min,Rt.max[Ht]=si.boundingBox.max,Rt.resolution[Ht]=si.resolution,Ht++);for(let si in Rt)Rt[si].length=Ht;Wt.probesSH.value=Rt.textures,Wt.probesMin.value=Rt.min,Wt.probesMax.value=Rt.max,Wt.probesResolution.value=Rt.resolution}ma.upload(z,Ur(De),Wt,He)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(ma.upload(z,Ur(De),Wt,He),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&ut.setValue(z,"center",O.center),ut.setValue(z,"modelViewMatrix",O.modelViewMatrix),ut.setValue(z,"normalMatrix",O.normalMatrix),ut.setValue(z,"modelMatrix",O.matrixWorld),D.uniformsGroups!==void 0){let Rt=D.uniformsGroups;for(let Ht=0,si=Rt.length;Ht<si;Ht++){let Md=Rt[Ht];Ie.update(Md,Kt),Ie.bind(Md,Kt)}}return Kt}function Or(_,A){_.ambientLightColor.needsUpdate=A,_.lightProbe.needsUpdate=A,_.sunLights.needsUpdate=A,_.sunLightShadows.needsUpdate=A,_.directionalLights.needsUpdate=A,_.directionalLightShadows.needsUpdate=A,_.pointLights.needsUpdate=A,_.pointLightShadows.needsUpdate=A,_.spotLights.needsUpdate=A,_.spotLightShadows.needsUpdate=A,_.rectAreaLights.needsUpdate=A,_.hemisphereLights.needsUpdate=A}function sc(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(_,A,V){let D=Fe.get(_);D.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),Fe.get(_.texture).__webglTexture=A,Fe.get(_.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:V,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,A){let V=Fe.get(_);V.__webglFramebuffer=A,V.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(_,A=0,V=0){se=_,X=A,q=V;let D=null,O=!1,ae=!1;if(_){let re=Fe.get(_);if(re.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(z.FRAMEBUFFER,re.__webglFramebuffer),ee.copy(_.viewport),Ae.copy(_.scissor),Ce=_.scissorTest,fe.viewport(ee),fe.scissor(Ae),fe.setScissorTest(Ce),j=-1;return}else if(re.__webglFramebuffer===void 0)He.setupRenderTarget(_);else if(re.__hasExternalTextures)He.rebindTextures(_,Fe.get(_.texture).__webglTexture,Fe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Re=_.depthTexture;if(re.__boundDepthTexture!==Re){if(Re!==null&&Fe.has(Re)&&(_.width!==Re.image.width||_.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(_)}}let me=_.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(ae=!0);let be=Fe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(be[A])?D=be[A][V]:D=be[A],O=!0):_.samples>0&&He.useMultisampledRTT(_)===!1?D=Fe.get(_).__webglMultisampledFramebuffer:Array.isArray(be)?D=be[V]:D=be,ee.copy(_.viewport),Ae.copy(_.scissor),Ce=_.scissorTest}else ee.copy(Ge).multiplyScalar(Me).floor(),Ae.copy(Qe).multiplyScalar(Me).floor(),Ce=et;if(V!==0&&(D=B),fe.bindFramebuffer(z.FRAMEBUFFER,D)&&fe.drawBuffers(_,D),fe.viewport(ee),fe.scissor(Ae),fe.setScissorTest(Ce),O){let re=Fe.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+A,re.__webglTexture,V)}else if(ae){let re=A;for(let me=0;me<_.textures.length;me++){let be=Fe.get(_.textures[me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+me,be.__webglTexture,V,re)}}else if(_!==null&&V!==0){let re=Fe.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,re.__webglTexture,V)}j=-1};function R(_){let A=Fe.get(_);return(A.__readFormat!==_.format||A.__readType!==_.type)&&(A.__readFormat=_.format,A.__readType=_.type,A.__formatReadable=ft.textureFormatReadable(_.format),A.__typeReadable=ft.textureTypeReadable(_.type)),A}this.readRenderTargetPixels=function(_,A,V,D,O,ae,ge,re=0){if(!(_&&_.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Fe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ge!==void 0&&(me=me[ge],Array.isArray(me)&&(me=me[0])),me){fe.bindFramebuffer(z.FRAMEBUFFER,me);try{let be=_.textures[re],Re=be.format,qe=be.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+re);let Pe=R(be);if(Pe.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=_.width-D&&V>=0&&V<=_.height-O&&z.readPixels(A,V,D,O,pe.convert(Re),pe.convert(qe),ae)}finally{let be=se!==null?Fe.get(se).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(_,A,V,D,O,ae,ge,re=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Fe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ge!==void 0&&(me=me[ge],Array.isArray(me)&&(me=me[0])),me)if(A>=0&&A<=_.width-D&&V>=0&&V<=_.height-O){fe.bindFramebuffer(z.FRAMEBUFFER,me);let be=_.textures[re],Re=be.format,qe=be.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+re);let Pe=R(be);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ot),z.bufferData(z.PIXEL_PACK_BUFFER,ae.byteLength,z.STREAM_READ),z.readPixels(A,V,D,O,pe.convert(Re),pe.convert(qe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Et=se!==null?Fe.get(se).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,Et);let yt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Zu(z,yt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ot),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ot),z.deleteSync(yt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,A=null,V=0){let D=Math.pow(2,-V),O=Math.floor(_.image.width*D),ae=Math.floor(_.image.height*D),ge=A!==null?A.x:0,re=A!==null?A.y:0;He.setTexture2D(_,0),z.copyTexSubImage2D(z.TEXTURE_2D,V,0,0,ge,re,O,ae),fe.unbindTexture()},this.copyTextureToTexture=function(_,A,V=null,D=null,O=0,ae=0){let ge,re,me,be,Re,qe,Pe,ot,Et,yt=_.isCompressedTexture?_.mipmaps[ae]:_.image;if(V!==null)ge=V.max.x-V.min.x,re=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,be=V.min.x,Re=V.min.y,qe=V.isBox3?V.min.z:0;else{let ut=Math.pow(2,-O);ge=Math.floor(yt.width*ut),re=Math.floor(yt.height*ut),_.isDataArrayTexture?me=yt.depth:_.isData3DTexture?me=Math.floor(yt.depth*ut):me=1,be=0,Re=0,qe=0}D!==null?(Pe=D.x,ot=D.y,Et=D.z):(Pe=0,ot=0,Et=0);let Mt=pe.convert(A.format),jt=pe.convert(A.type),De;A.isData3DTexture?(He.setTexture3D(A,0),De=z.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(He.setTexture2DArray(A,0),De=z.TEXTURE_2D_ARRAY):(He.setTexture2D(A,0),De=z.TEXTURE_2D),fe.activeTexture(z.TEXTURE0),fe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,A.flipY),fe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),fe.pixelStorei(z.UNPACK_ALIGNMENT,A.unpackAlignment);let Qt=fe.getParameter(z.UNPACK_ROW_LENGTH),gt=fe.getParameter(z.UNPACK_IMAGE_HEIGHT),Yi=fe.getParameter(z.UNPACK_SKIP_PIXELS),Kt=fe.getParameter(z.UNPACK_SKIP_ROWS),Br=fe.getParameter(z.UNPACK_SKIP_IMAGES);fe.pixelStorei(z.UNPACK_ROW_LENGTH,yt.width),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt.height),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,be),fe.pixelStorei(z.UNPACK_SKIP_ROWS,Re),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,qe);let Ai=_.isDataArrayTexture||_.isData3DTexture,$i=A.isDataArrayTexture||A.isData3DTexture;if(_.isDepthTexture){let ut=Fe.get(_),Wt=Fe.get(A),Ln=Fe.get(ut.__renderTarget),Rt=Fe.get(Wt.__renderTarget);fe.bindFramebuffer(z.READ_FRAMEBUFFER,Ln.__webglFramebuffer),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ht=0;Ht<me;Ht++)Ai&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(_).__webglTexture,O,qe+Ht),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,ae,Et+Ht)),z.blitFramebuffer(be,Re,be+ge,Re+re,Pe,ot,Pe+ge,ot+re,z.DEPTH_BUFFER_BIT,z.NEAREST);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(O!==0||_.isRenderTargetTexture||Fe.has(_)){let ut=Fe.get(_),Wt=Fe.get(A);fe.bindFramebuffer(z.READ_FRAMEBUFFER,L),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Ln=0;Ln<me;Ln++)Ai?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ut.__webglTexture,O,qe+Ln):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ut.__webglTexture,O),$i?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.__webglTexture,ae,Et+Ln):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wt.__webglTexture,ae),O!==0?z.blitFramebuffer(be,Re,be+ge,Re+re,Pe,ot,Pe+ge,ot+re,z.COLOR_BUFFER_BIT,z.NEAREST):$i?z.copyTexSubImage3D(De,ae,Pe,ot,Et+Ln,be,Re,ge,re):z.copyTexSubImage2D(De,ae,Pe,ot,be,Re,ge,re);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $i?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(De,ae,Pe,ot,Et,ge,re,me,Mt,jt,yt.data):A.isCompressedArrayTexture?z.compressedTexSubImage3D(De,ae,Pe,ot,Et,ge,re,me,Mt,yt.data):z.texSubImage3D(De,ae,Pe,ot,Et,ge,re,me,Mt,jt,yt):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ae,Pe,ot,ge,re,Mt,jt,yt.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ae,Pe,ot,yt.width,yt.height,Mt,yt.data):z.texSubImage2D(z.TEXTURE_2D,ae,Pe,ot,ge,re,Mt,jt,yt);fe.pixelStorei(z.UNPACK_ROW_LENGTH,Qt),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,Yi),fe.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,Br),ae===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&z.generateMipmap(De),fe.unbindTexture()},this.initRenderTarget=function(_){Fe.get(_).__webglFramebuffer===void 0&&He.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?He.setTextureCube(_,0):_.isData3DTexture?He.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?He.setTexture2DArray(_,0):He.setTexture2D(_,0),fe.unbindTexture()},this.resetState=function(){X=0,q=0,se=null,fe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function Bh(s,e){if(e===ph)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===pa||e===Ar){let t=s.getIndex();if(t===null){let a=[],r=s.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)a.push(o);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===pa)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Gf(s){let e=new Map,t=new Map,n=s.clone();return Hf(s,n,function(i,a){e.set(a,i),t.set(i,a)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let a=i,r=e.get(i),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Hf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Hf(s.children[n],e.children[n],t)}var wi=class extends $n{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hl(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hl(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new rd(t)})}load(e,t,n,i){let a=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let c=yi.extractUrlBase(e);r=yi.resolveURL(c,this.path)}else r=yi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new sa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,r,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let a,r={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jf){try{r[rt.KHR_BINARY_GLTF]=new od(e)}catch(d){i&&i(d);return}a=JSON.parse(r[rt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new pd(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,r[d.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let d=a.extensionsUsed[h],f=a.extensionsRequired||[];switch(d){case rt.KHR_MATERIALS_UNLIT:r[d]=new Wh;break;case rt.KHR_DRACO_MESH_COMPRESSION:r[d]=new ld(a,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:r[d]=new cd;break;case rt.KHR_MESH_QUANTIZATION:r[d]=new hd;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,a){n.parse(e,t,i,a)})}};function Sv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Pt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vh=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new ze(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],tn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new br(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new gr(h),c.distance=d;break;case"spot":c=new mr(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Wh=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){let i=[];e.color=new ze(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],tn),e.opacity=r[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",a.baseColorTexture,It))}return Promise.all(i)}},qh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(a,a)}return Promise.all(i)}},jh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Kh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Yh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},$h=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Zh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(a[0],a[1],a[2],tn),Promise.all(i)}},Qh=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ed=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(a[0],a[1],a[2],tn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(i)}},td=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},nd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?an:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},id=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let a=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}},sd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;let r=a.extensions[t],o=i.images[r.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}},ad=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;let r=a.extensions[t],o=i.images[r.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,r.source,l)}},Hl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,f=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,f,i.mode,i.filter).then(function(u){return u.buffer}):r.ready.then(function(){let u=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(u),h,d,f,i.mode,i.filter),u})})}else return null}},rd=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Rn.TRIANGLES&&c.mode!==Rn.TRIANGLE_STRIP&&c.mode!==Rn.TRIANGLE_FAN&&c.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],l={};for(let c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,u=[];for(let g of d){let x=new Ke,m=new U,p=new nn,b=new U(1,1,1),M=new pi(g.geometry,g.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,S),l.SCALE&&b.fromBufferAttribute(l.SCALE,S),M.setMatrixAt(S,x.compose(m,p,b));let v=null;for(let S in l)if(S==="_COLOR_0"){let T=l[S];M.instanceColor=new Sn(T.array,T.itemSize,T.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let y=M.geometry;v=new lt,v.name=y.name;for(let w in y.attributes)v.setAttribute(w,y.attributes[w]);for(let w in y.morphAttributes)v.morphAttributes[w]=y.morphAttributes[w];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let w of y.groups)v.addGroup(w.start,w.count,w.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),M.geometry=v}let T=l[S];v.setAttribute(S,new Sn(T.array,T.itemSize,T.normalized))}St.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),u.push(M)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},jf="glTF",kr=12,Vf={JSON:1313821514,BIN:5130562},od=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-kr,a=new DataView(e,kr),r=0;for(;r<i;){let o=a.getUint32(r,!0);r+=4;let l=a.getUint32(r,!0);if(r+=4,l===Vf.JSON){let c=new Uint8Array(e,kr+r,o);this.content=n.decode(c)}else if(l===Vf.BIN){let c=kr+r;this.body=e.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ld=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},c={};for(let h in r){let d=ud[h]||h.toLowerCase();o[d]=r[h]}for(let h in e.attributes){let d=ud[h]||h.toLowerCase();if(r[h]!==void 0){let f=n.accessors[e.attributes[h]],u=xa[f.componentType];c[d]=u.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(d,f){i.decodeDracoFile(h,function(u){for(let g in u.attributes){let x=u.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}d(u)},o,c,tn,f)})})}},cd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},hd=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Vl=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[a+r];return t}interpolate_(e,t,n,i){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,f=d*d,u=f*d,g=e*c,x=g-c,m=-2*u+3*f,p=u-f,b=1-m,M=p-f+d;for(let v=0;v!==o;v++){let S=r[x+v+o],T=r[x+v+l]*h,y=r[g+v+o],w=r[g+v]*h;a[v]=b*S+M*T+m*y+p*w}return a}},Tv=new nn,dd=class extends Vl{interpolate_(e,t,n,i){let a=super.interpolate_(e,t,n,i);return Tv.fromArray(a).normalize().toArray(a),a}},Rn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wf={9728:kt,9729:Ot,9984:Jo,9985:ua,9986:vs,9987:En},qf={33071:Mn,33648:Vs,10497:jn},zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ud={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ev={CUBICSPLINE:void 0,LINEAR:ss,STEP:is},Gh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Av(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new fs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bn})),s.DefaultMaterial}function Ms(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ti(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rv(s,e,t){let n=!1,i=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(s);let r=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;r.push(f)}if(i){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(f)}if(a){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),a&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Cv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pv(s){let e,t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hh(t.attributes):e=s.indices+":"+Hh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Hh(s.targets[n]);return e}function Hh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function fd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Iv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var kv=new Ke,pd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||a&&r<98?(this.textureLoader=new Bi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Ms(a,o,i),ti(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){let r=t[i].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let i=0,a=e.length;i<a;i++){let r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),a=(r,o)=>{let l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(let[c,h]of r.children.entries())a(h,o.children[c])};return a(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let a=e(t[i]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(a,r){n.load(yi.resolveURL(t.uri,i.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=zh[i.type],o=xa[i.componentType],l=i.normalized===!0,c=new o(i.count*r);return Promise.resolve(new ht(c,r,l))}let a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(r){let o=r[0],l=zh[i.type],c=xa[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(u&&u!==d){let p=Math.floor(f/u),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=t.cache.get(b);M||(x=new c(o,p*u,i.count*u/h),M=new Ys(x,u/h),t.cache.add(b,M)),m=new $s(M,l,f%u/h,g)}else o===null?x=new c(i.count*l):x=new c(o,f,i.count*l),m=new ht(x,l,g);if(i.sparse!==void 0){let p=zh.SCALAR,b=xa[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new b(r[1],M,i.sparse.count*p),T=new c(r[2],v,i.sparse.count*l);o!==null&&(m=new ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,w=S.length;y<w;y++){let P=S[y];if(m.setX(P,T[y*l]),l>=2&&m.setY(P,T[y*l+1]),l>=3&&m.setZ(P,T[y*l+2]),l>=4&&m.setW(P,T[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,r=t.images[a],o=this.textureLoader;if(r.uri){let l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let i=this,a=this.json,r=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(a.samplers||{})[r.sampler]||{};return h.magFilter=Wf[f.magFilter]||Ot,h.minFilter=Wf[f.minFilter]||En,h.wrapS=qf[f.wrapS]||jn,h.wrapT=qf[f.wrapT]||jn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==Ot,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let r=i.images[e],o=self.URL||self.webkitURL,l=r.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=n.getDependency("bufferView",r.bufferView).then(function(f){return new Promise(function(u,g){t.parse(f,u,g)})});else{if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(f){c=!0;let u=new Blob([f],{type:r.mimeType});return l=o.createObjectURL(u),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(u,g){let x=u;t.isImageBitmapLoader===!0&&(x=function(m){let p=new Bt(m);p.needsUpdate=!0,u(p)}),t.load(yi.resolveURL(f,a.path),x,void 0,g)})})}let d=h.then(function(f){return c===!0&&o.revokeObjectURL(l),ti(f,r),f.userData.mimeType=r.mimeType||Iv(r.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let a=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),a.extensions[rt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(r);r=a.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ui,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ea,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||a||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return fs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,a=n.materials[e],r,o={},l=a.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let d=i[rt.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),c.push(d.extendParams(o,a,t))}else{let d=a.pbrMetallicRoughness||{};if(o.color=new ze(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],tn),o.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,It)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=Tt);let h=a.alphaMode||Gh.OPAQUE;if(h===Gh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Gh.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==sn&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new oe(1,1),a.normalTexture.scale!==void 0)){let d=a.normalTexture.scale;o.normalScale.set(d,d)}if(a.occlusionTexture!==void 0&&r!==sn&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==sn){let d=a.emissiveFactor;o.emissive=new ze().setRGB(d[0],d[1],d[2],tn)}return a.emissiveTexture!==void 0&&r!==sn&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,It)),Promise.all(c).then(function(){let d=new r(o);return a.name&&(d.name=a.name),ti(d,a),t.associations.set(d,{materials:e}),a.extensions&&Ms(i,d,a),d})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function a(o){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Xf(l,o,t)})}let r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Pv(c),d=i[h];if(d)r.push(d.promise);else{let f;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=Xf(new lt,c,t),c.mode===Rn.TRIANGLE_STRIP?f=f.then(u=>Bh(u,Ar)):c.mode===Rn.TRIANGLE_FAN&&(f=f.then(u=>Bh(u,pa))),i[h]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,a=n.meshes[e],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){let h=r[l].material===void 0?Av(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let u=0,g=h.length;u<g;u++){let x=h[u],m=r[u],p,b=c[u];if(m.mode===Rn.TRIANGLES||m.mode===Rn.TRIANGLE_STRIP||m.mode===Rn.TRIANGLE_FAN||m.mode===void 0){let M=a.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&v?new ja(x,b):new Ze(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Rn.LINES)p=new os(x,b);else if(m.mode===Rn.LINE_STRIP)p=new rs(x,b);else if(m.mode===Rn.LINE_LOOP)p=new Ja(x,b);else if(m.mode===Rn.POINTS)p=new ls(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Cv(p,a),p.name=t.createUniqueName(a.name||"mesh_"+e),ti(p,a),m.extensions&&Ms(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let u=0,g=d.length;u<g;u++)t.associations.set(d[u],{meshes:e,primitives:u});if(d.length===1)return a.extensions&&Ms(i,d[0],a),d[0];let f=new pt;a.extensions&&Ms(i,f,a),t.associations.set(f,{meshes:e});for(let u=0,g=d.length;u<g;u++)f.add(d[u]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(Nl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ps(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,a=t.joints.length;i<a;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let a=i.pop(),r=i,o=[],l=[];for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d){o.push(d);let f=new Ke;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ka(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,r=[],o=[],l=[],c=[],h=[];for(let d=0,f=i.channels.length;d<f;d++){let u=i.channels[d],g=i.samplers[u.sampler],x=u.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(x))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let f=d[0],u=d[1],g=d[2],x=d[3],m=d[4],p=[];for(let M=0,v=f.length;M<v;M++){let S=f[M],T=u[M],y=g[M],w=x[M],P=m[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,T,y,w,P);if(C)for(let k=0;k<C.length;k++)p.push(C[k])}let b=new fr(a,void 0,p);return ti(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){let r=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],a=n._loadNodeShallow(e),r=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)r.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){let h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(f,kv)});for(let u=0,g=d.length;u<g;u++)h.add(d[u]);if(h.userData.pivot!==void 0&&d.length>0){let u=h.userData.pivot,g=d[0];h.pivot=new U().fromArray(u),h.position.x-=u[0],h.position.y-=u[1],h.position.z-=u[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],r=a.name?i.createUniqueName(a.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(i.getDependency("camera",a.camera).then(function(c){return i._getNodeRef(i.cameraCache,a.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Zs:c.length>1?h=new pt:c.length===1?h=c[0]:h=new St,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(a.name&&(h.userData.name=a.name,h.name=r),ti(h,a),a.extensions&&Ms(n,h,a),a.matrix!==void 0){let d=new Ke;d.fromArray(a.matrix),h.applyMatrix4(d)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(a.mesh!==void 0&&i.meshCache.refs[a.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,a=new pt;n.name&&(a.name=i.createUniqueName(n.name)),ti(a,n),n.extensions&&Ms(t,a,n);let r=n.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(i.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){let f=l[h];f.parent!==null?a.add(Gf(f)):a.add(f)}let c=h=>{let d=new Map;for(let[f,u]of i.associations)(f instanceof ln||f instanceof Bt)&&d.set(f,u);return h.traverse(f=>{let u=i.associations.get(f);u!=null&&d.set(f,u)}),d};return i.associations=c(a),a})}_createAnimationTracks(e,t,n,i,a){let r=[],o=e.name?e.name:e.uuid,l=[];function c(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}Gi[a.path]===Gi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Gi[a.path]){case Gi.weights:h=bi;break;case Gi.rotation:h=xi;break;case Gi.translation:case Gi.scale:h=Oi;break;default:n.itemSize===1?h=bi:h=Oi;break}let d=i.interpolation!==void 0?Ev[i.interpolation]:ss,f=this._getArrayFromAccessor(n);for(let u=0,g=l.length;u<g;u++){let x=new h(l[u]+"."+Gi[a.path],t.array,f,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),r.push(x)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=fd(t.constructor),i=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)i[a]=t[a]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xi?dd:Vl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Lv(s,e,t){let n=e.attributes,i=new mn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=fd(xa[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new U,l=new U;for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],u=f.min,g=f.max;if(u!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(g[2]))),f.normalized){let x=fd(xa[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let r=new on;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function Xf(s,e,t){let n=e.attributes,i=[];function a(r,o){return t.getDependency("accessor",r).then(function(l){s.setAttribute(o,l)})}for(let r in n){let o=ud[r]||r.toLowerCase();o in s.attributes||i.push(a(n[r],o))}if(e.indices!==void 0&&!s.index){let r=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(r)}return at.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),ti(s,e),Lv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Rv(s,e.targets,t):s})}var md=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),a,r=WebAssembly.instantiate(i,{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),M=0;M<p.length;++M){var v=p.charCodeAt(M);b[M]=v>96?v-97:v>64?v-39:v+4}for(var S=0,M=0;M<p.length;++M)b[S++]=b[M]<60?n[b[M]]:(b[M]-60)*64+b[++M];return b.buffer.slice(0,S)}function l(p,b,M,v,S,T,y){var w=p.exports.sbrk,P=v+3&-4,C=w(P*S),k=w(T.length),N=new Uint8Array(p.exports.memory.buffer);N.set(T,k);var B=b(C,v,S,k,T.length);if(B==0&&y&&y(C,P,S),M.set(N.subarray(C,C+v*S)),w(C-w(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function u(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(M){var v=M.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),M=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(M),S=d.length;S<p;++S)d[S]=u(v);for(var S=p;S<d.length;++S)d[S].object.postMessage({});d.length=p,URL.revokeObjectURL(v)}function x(p,b,M,v,S){for(var T=d[0],y=1;y<d.length;++y)d[y].pending<T.pending&&(T=d[y]);return new Promise(function(w,P){var C=new Uint8Array(M),k=++f;T.pending+=p,T.requests[k]={resolve:w,reject:P},T.object.postMessage({id:k,count:p,size:b,source:C,mode:v,filter:S},[C.buffer])})}function m(p){var b=p.data;self.ready.then(function(M){if(!b.id)return self.close();try{var v=new Uint8Array(b.count*b.size);l(M,M.exports[b.mode],v,b.count,b.size,b.source,M.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:r,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,M,v,S){l(a,a.exports.meshopt_decodeVertexBuffer,p,b,M,v,a.exports[c[S]])},decodeIndexBuffer:function(p,b,M,v){l(a,a.exports.meshopt_decodeIndexBuffer,p,b,M,v)},decodeIndexSequence:function(p,b,M,v){l(a,a.exports.meshopt_decodeIndexSequence,p,b,M,v)},decodeGltfBuffer:function(p,b,M,v,S,T){l(a,a.exports[h[S]],p,b,M,v,a.exports[c[T]])},decodeGltfBufferAsync:function(p,b,M,v,S){return d.length>0?x(p,b,M,h[v],c[S]):r.then(function(){var T=new Uint8Array(p*b);return l(a,a.exports[h[v]],T,p,b,M,a.exports[c[S]]),T})}}})();var yn={};yn.supported=!0;yn.ready=Promise.resolve();function vn(s){if(!s)throw new Error("Assertion failed")}function Wl(s){return s>>>1^-(s&1)}yn.decodeVertexBuffer=(s,e,t,n,i)=>{vn(n[0]===160||n[0]===161);let a=n[0]&15,r=Math.min(8192/t&-16,256),o=new Uint8Array(r*t),l=a===0?t:t+t/4,c=n.length-l,h=n.slice(c,c+t),d=a===0?null:n.slice(c+t,c+l),f=1,u=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<e;x+=r){let m=Math.min(e-x,r),p=(m+15&-16)>>>4,b=(p+3&-4)>>>2,M=f;f+=a===0?0:t/4,o.fill(0);for(let v=0;v<t;v++){let S=v*m,T=a===0?0:n[M+(v>>>2)]>>>((v&3)<<1)&3;if(T===2)continue;if(T===3){o.set(n.subarray(f,f+m),S),f+=m;continue}let y=f;f+=b;for(let w=0;w<p;w++){let P=n[y+(w>>>2)]>>>((w&3)<<1)&3,C=u[a===0?0:T+1][P],k=S+(w<<4);if(C!==0)if(C===1){let N=f;f+=2;for(let B=0;B<16;B++){let L=B&7,H=n[N+(B>>>3)]>>>L&1;H===1&&(H=n[f++]),o[k+B]=H}}else if(C===2){let N=f;f+=4;for(let B=0;B<16;B++){let L=6-((B&3)<<1),H=n[N+(B>>>2)]>>>L&3;H===3&&(H=n[f++]),o[k+B]=H}}else if(C===4){let N=f;f+=8;for(let B=0;B<16;B++){let L=4-((B&1)<<2),H=n[N+(B>>>1)]>>>L&15;H===15&&(H=n[f++]),o[k+B]=H}}else o.set(n.subarray(f,f+16),k),f+=16}}for(let v=0;v<m;v++){let S=x+v;for(let T=0;T<t;T+=4){let y=a===0?0:d[T>>>2]&3;if(vn(y!==3),y===0)for(let w=T;w<T+4;w++){let P=Wl(o[w*m+v]),C=h[w]+P&255,k=S*t+w;s[k]=h[w]=C}else if(y===1)for(let w=T;w<T+4;w+=2){let P=Wl(o[w*m+v]+(o[(w+1)*m+v]<<8)),C=h[w]+(h[w+1]<<8);C=C+P&65535;let k=S*t+w;s[k]=h[w]=C&255,s[k+1]=h[w+1]=C>>>8}else if(y===2){let w=T,P=o[w*m+v]+(o[(w+1)*m+v]<<8)+(o[(w+2)*m+v]<<16)+(o[(w+3)*m+v]<<24),C=h[w]+(h[w+1]<<8)+(h[w+2]<<16)+(h[w+3]<<24),k=d[T>>>2]>>>4;C=C^(P>>>k|P<<32-k);let N=S*t+w;s[N]=h[w]=C&255,s[N+1]=h[w+1]=C>>>8&255,s[N+2]=h[w+2]=C>>>16&255,s[N+3]=h[w+3]=C>>>24}}}}let g=Math.max(l,a===0?32:24);if(vn(f==n.length-g),i==="OCTAHEDRAL"){vn(t===4||t===8);let x=new(t===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,e*4),m=t===4?127:32767;for(let p=0;p<e*4;p+=4){let b=x[p+0],M=x[p+1],v=x[p+2];b/=v,M/=v;let S=1-Math.abs(b)-Math.abs(M),T=Math.max(-S,0);b-=b>=0?T:-T,M-=M>=0?T:-T;let y=m/Math.sqrt(b*b+M*M+S*S);x[p+0]=Math.round(b*y),x[p+1]=Math.round(M*y),x[p+2]=Math.round(S*y)}}else if(i==="QUATERNION"){vn(t===8);let x=new Int16Array(s.buffer,s.byteOffset,e*4);for(let m=0;m<e*4;m+=4){let p=x[m+3],b=p&3,M=Math.SQRT1_2/(p|3),v=x[m+0]*M,S=x[m+1]*M,T=x[m+2]*M,y=Math.sqrt(Math.max(0,1-v*v-S*S-T*T));x[m+(b+1)%4]=Math.round(v*32767),x[m+(b+2)%4]=Math.round(S*32767),x[m+(b+3)%4]=Math.round(T*32767),x[m+(b+0)%4]=Math.round(y*32767)}}else if(i==="EXPONENTIAL"){vn((t&3)===0);let x=new Uint32Array(1),m=new Float32Array(x.buffer),p=new Int32Array(s.buffer,s.byteOffset,e*(t/4)),b=new Float32Array(s.buffer,s.byteOffset,e*(t/4));for(let M=0;M<e*(t/4);M++){let v=p[M],S=v>>24,T=v<<8>>8;x[0]=S+127<<23,b[M]=m[0]*T}}else if(i==="COLOR"){vn(t===4||t===8);let x=(1<<t*2)-1,m=new(t===4?Uint8Array:Uint16Array)(s.buffer,s.byteOffset,e*4),p=new(t===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,e*4);for(let b=0;b<e*4;b+=4){let M=m[b+0],v=p[b+1],S=p[b+2],T=m[b+3],w=(1<<31-Math.clz32(T)+1)-1,P=M+v-S,C=M+S,k=M-v-S,N=T&w>>1;N=N<<1|N&1;let B=x/w;m[b+0]=Math.round(P*B),m[b+1]=Math.round(C*B),m[b+2]=Math.round(k*B),m[b+3]=Math.round(N*B)}}};function ws(s,e){return s[s.offset-1-e&s.length-1]}function Dt(s,e){let t=s.offset;s[t]=e,s.offset=t+1&s.length-1}yn.decodeIndexBuffer=(s,e,t,n)=>{vn(n[0]===225),vn(e%3===0),vn(t===2||t===4);let i;t===2?i=new Uint16Array(s.buffer):i=new Uint32Array(s.buffer);let a=e/3,r=1,o=r+a,l=n.length-16;function c(){let m=0;for(let p=0;;p+=7){let b=n[o++];if(m|=(b&127)<<p,b<128)return m}}let h=0,d=0,f=new Uint32Array(32),u=new Uint32Array(16);f.offset=0,u.offset=0;function g(m){return d+=Wl(m)}let x=0;for(let m=0;m<a;m++){let p=n[r++],b=p>>>4,M=p&15;if(b<15){let v=ws(f,(b<<1)+0),S=ws(f,(b<<1)+1),T=-1;if(M===0)T=h++,Dt(u,T);else if(M<13)T=ws(u,M);else if(M===13)T=--d,Dt(u,T);else if(M===14)T=++d,Dt(u,T);else if(M===15){let y=c();T=g(y),Dt(u,T)}Dt(f,S),Dt(f,T),Dt(f,T),Dt(f,v),i[x++]=v,i[x++]=S,i[x++]=T}else{let v=-1,S=-1,T=-1;if(M<14){let y=n[l+M],w=y>>>4,P=y&15;v=h++,w===0?S=h++:S=ws(u,w-1),P===0?T=h++:T=ws(u,P-1),Dt(u,v),w===0&&Dt(u,S),P===0&&Dt(u,T)}else{let y=n[o++];y===0&&(h=0);let w=y>>>4,P=y&15;M===14?v=h++:v=g(c()),w===0?S=h++:w===15?S=g(c()):S=ws(u,w-1),P===0?T=h++:P===15?T=g(c()):T=ws(u,P-1),Dt(u,v),(w===0||w===15)&&Dt(u,S),(P===0||P===15)&&Dt(u,T)}Dt(f,v),Dt(f,S),Dt(f,S),Dt(f,T),Dt(f,T),Dt(f,v),i[x++]=v,i[x++]=S,i[x++]=T}}};yn.decodeIndexSequence=(s,e,t,n)=>{vn(n[0]===209),vn(t===2||t===4);let i;t===2?i=new Uint16Array(s.buffer):i=new Uint32Array(s.buffer);let a=1;function r(){let l=0;for(let c=0;;c+=7){let h=n[a++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=r(),h=c&1,d=Wl(c>>>1);i[l]=o[h]+=d}};yn.decodeGltfBuffer=(s,e,t,n,i,a)=>{let r={ATTRIBUTES:yn.decodeVertexBuffer,TRIANGLES:yn.decodeIndexBuffer,INDICES:yn.decodeIndexSequence};vn(r[i]!==void 0),r[i](s,e,t,n,a)};yn.decodeGltfBufferAsync=(s,e,t,n,i)=>{let a=new Uint8Array(s*e);return yn.decodeGltfBuffer(a,s,e,t,n,i),Promise.resolve(a)};var Dv={planks:{t:"planks",d:.75,s:.1,c:1,k:[.98,.86,.74]},pitch:{t:"planks",d:.95,s:.55,c:.85,k:[.19,.155,.132]},weather:{t:"planks",d:.85,s:.1,c:.9,k:[.6,.56,.5]},beam:{t:"beam",d:.75,s:.1,c:1,k:[.95,.82,.68]},pbeam:{t:"beam",d:.85,s:.5,c:.9,k:[.18,.148,.125]},straw:{t:"straw",d:.8,s:.05,c:1,k:[1,.95,.85]},misc:{t:"misc",d:.5,s:.12,c:1,k:[1,1,1]}},Nv=`
#ifdef USE_CLIP
#endif
attribute vec4 color; uniform vec4 uvm; uniform float gain;
varying vec3 vC; varying vec2 vU; varying vec3 vP; varying vec3 vN;
void main(){ vC=color.rgb; vU=uv*uvm.zw+uvm.xy; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,Fv=`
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
}`,va=async()=>{try{if(typeof WebAssembly!="object")throw 0;return await md.ready,md}catch{return yn}},ql=new U(.52,.6,.62).normalize();var Xl=class{constructor(e,t,n={}){this.base=t,this.o=n,this.cv=e;let i=this.r=new Bl({canvas:e,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!n.keep});i.setPixelRatio(Math.min(devicePixelRatio||1,n.dpr||2)),i.toneMapping=yr,i.toneMappingExposure=1,this.scene=new Wa,this.cam=new Ut(42,1,.08,1500),this.u={L:{value:ql.clone()},sunC:{value:new ze(1,.92,.8)},spec:{value:new ze(.7,.85,1)},fogC:{value:new ze(.5,.62,.76)},fogD:{value:.0011},expo:{value:1},expoI:{value:3},fill:{value:1},cutG:{value:0},lampP:{value:new U},lampI:{value:0},clipZ:{value:1e6},nearC:{value:0},clipY:{value:1e6},one:{value:1},amb:{value:new ze(1,1,1)},storm:{value:0},flat_:{value:0}},this.x=[],this.mode="out",this.orb={th:.55,ph:1.475,r:122,t:new U(0,9,0)},this.orbT={...this.orb,t:this.orb.t.clone()},this.w={x:0,y:-8,z:4.6,yaw:0,pit:0,d:1},this.mv={f:0,s:0},this.look={x:0,y:0},this.pv="first",this.cd=3,this.tp={x:0,y:0,s:46},this.keys={},this.models={},this.tex={},this.ab=new AbortController,this.bind(),this.size(),this.ro=new ResizeObserver(()=>this.size()),this.ro.observe(e),this.sky();let a=performance.now(),r=o=>{if(this.dead)return;if(!e.isConnected&&this.seen)return this.dispose();this.seen=this.seen||e.isConnected,this.raf=requestAnimationFrame(r);let l=Math.min(.05,(o-a)/1e3);a=o,this.paused||(this.step(l),this.draw())};this.raf=requestAnimationFrame(r)}dispose(){if(!this.dead){this.dead=1,cancelAnimationFrame(this.raf),this.ab.abort(),this.ro.disconnect(),this.scene.traverse(e=>{e.geometry?.dispose(),[].concat(e.material||[]).forEach(t=>t.dispose())});for(let e in this.tex)this.tex[e].dispose();this.r.dispose(),this.r.forceContextLoss(),this.models={},this.m=null;for(let e of this.x)e.dispose?.()}}size(){if(this.dead)return;let e=this.cv.clientWidth||1,t=this.cv.clientHeight||1;this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.asp=e/t,this.dirty=1}t(e,t){if(this.tex[e])return this.tex[e];let n=new Bi().load(this.base+"tex/"+e+".webp",()=>{this.dirty=1});return n.wrapS=n.wrapT=jn,n.anisotropy=4,t&&(n.colorSpace=It),this.tex[e]=n}mat(e,t,n,i){let a=Dv[e];return new xt({vertexShader:Nv,fragmentShader:Fv,side:bn,uniforms:{...this.u,map:{value:this.t(a.t,!0)},nmap:{value:this.t(a.t+"_n")},xp:i==="ext"?this.u.expo:this.u.expoI,ins:{value:i==="ext"?0:1},tint:{value:new U(...a.k).multiplyScalar(e==="planks"||e==="beam"?i==="ext"?1.25:1.8:e==="straw"&&i!=="ext"?1.25:1)},relief:{value:a.d},shine:{value:a.s},cont:{value:a.c*(i==="ext"?1:.74)},gain:{value:t},uvm:{value:new bt(...n)}}})}sky(){let e=new hr(900,40,20),t=new xt({side:Xt,depthWrite:!1,uniforms:{...this.u,map:{value:this.t("sky")}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map;uniform vec3 L,fogC,amb;uniform float expo,storm;varying vec3 d;void main(){vec3 v=normalize(d);float e=max(v.y,0.);vec3 c=mix(vec3(.36,.56,.80),vec3(.055,.17,.46),pow(clamp(e*1.3,0.,1.),.6));c=mix(fogC,c,smoothstep(-.01,.10,e));
      float a=atan(v.z,v.x)/6.28318+.5;float cl=textureLod(map,vec2(a,1.-asin(clamp(v.y,0.,1.))/1.5708),0.).r;cl=1.-(1.-cl);c=mix(c,vec3(1.,.97,.93),cl*.62*smoothstep(.03,.2,e));
      float s=max(dot(v,L),0.);c+=vec3(1.,.8,.55)*(pow(s,8.)*.12+pow(s,600.)*3.);
      vec3 g=mix(vec3(.30,.34,.38),vec3(.10,.12,.145),clamp(e*1.6,0.,1.))*(.62+1.0*cl);c=mix(c*amb,mix(fogC,g,smoothstep(-.02,.22,e)),storm);
      gl_FragColor=vec4(c*min(expo,3.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),n=(i,a)=>Math.sin(i*3+a)*.5+Math.sin(i*7+a*2.3)*.3+Math.sin(i*17+a*4.1)*.16+Math.sin(i*41+a*7.7)*.07+Math.sin(i*97+a*3.1)*.025;[[430,20,1.3,.42],[590,46,4.2,.62],[760,86,2.6,.78]].forEach(([i,a,r,o])=>{let l=[],c=[];for(let u=0;u<=420;u++){let g=u/420*Math.PI*2,x=Math.max(1,a*(.62+.62*n(g,r)));if(l.push(Math.cos(g)*i,-8,Math.sin(g)*i,Math.cos(g)*i,x,Math.sin(g)*i),u<420){let m=u*2;c.push(m,m+1,m+2,m+1,m+3,m+2)}}let d=new lt;d.setAttribute("position",new je(l,3)),d.setIndex(c);let f=new Ze(d,new xt({side:Tt,uniforms:{...this.u,hz:{value:o},H:{value:a}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 fogC,amb;uniform float hz,H,expo,storm;varying vec3 p;void main(){vec3 c=mix(vec3(.33,.29,.20),vec3(.25,.27,.20),clamp(p.y/H,0.,1.))*amb;c=mix(c,fogC,clamp(hz+.25*(1.-clamp(p.y/H*1.4,0.,1.))+storm*.3,0.,1.));gl_FragColor=vec4(c*min(expo,3.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));f.frustumCulled=!1,(this.hills||=[]).push(f),this.scene.add(f)}),this.skyM=new Ze(e,t),this.skyM.frustumCulled=!1,this.skyM.renderOrder=-1,this.scene.add(this.skyM)}async load(e,t){if(this.models[e])return this.models[e];let n=new wi;n.setMeshoptDecoder(await va());let i=this.o.get?await this.o.get(e,t):await(await fetch(this.base+"out/"+e+".glb")).arrayBuffer(),a=await n.parseAsync(i,""),r=a.scene.userData.nav||a.parser.json.scenes[0].extras.nav,o=new pt,l={root:o,nav:r,list:[]};a.scene.updateMatrixWorld(!0),a.scene.traverse(u=>{u.isMesh&&l.list.push(u)});for(let u of l.list){let g=u.userData.name||u.name,[x,m,p,b]=(a.parser.json.nodes[a.parser.associations.get(u)?.nodes]?.name||g).split("|"),M=u.userData.uv||[0,0,1,1];Object.assign(u.userData,{grp:x,part:m,mat:p,zone:+b}),u.material=p==="flame"?new sn({color:new ze(5,2.6,.8)}):this.mat(p,r.scale[x],M,x),u.geometry.computeBoundingSphere();let v=u.matrixWorld.clone();u.parent.remove(u),v.decompose(u.position,u.quaternion,u.scale),o.add(u),u.updateMatrixWorld(!0),u.matrixAutoUpdate=!1}let c=document.createElement("canvas");c.width=c.height=64;let h=c.getContext("2d"),d=h.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"rgba(255,214,150,1)"),d.addColorStop(.12,"rgba(255,180,96,.62)"),d.addColorStop(.4,"rgba(255,140,60,.16)"),d.addColorStop(1,"rgba(255,120,40,0)"),h.fillStyle=d,h.fillRect(0,0,64,64);let f=new $a(c);return[0,1,2].forEach(u=>{let g=r.lamps.filter(p=>p[3]===u),x=new lt;x.setAttribute("position",new je(g.flatMap(p=>[p[0],p[2]-.02,-p[1]]),3));let m=new ls(x,new Ui({map:f,size:1.25,transparent:!0,depthWrite:!1,blending:gs,toneMapped:!1}));m.userData={grp:"d"+(u+1),part:"glow",zone:0,glow:1},m.raycast=()=>{},(l.glow||=[]).push(m),o.add(m)}),l.ground=this.ground(e),o.add(l.ground),o.visible=!1,this.scene.add(o),this.models[e]=l}ground(e){let t=new Bi().load(this.o.ground?this.o.ground(e):this.base+"out/"+e+"-ground.webp",()=>{this.dirty=1});t.flipY=!1;let n=new cs(850,64);n.rotateX(-Math.PI/2);let i=new xt({uniforms:{...this.u,map:{value:this.t("ground",!0)},nmap:{value:this.t("ground_n")},lm:{value:t},gk:{value:1.46}},vertexShader:"varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D map,nmap,lm;uniform vec3 L,fogC,amb;uniform float fogD,gk,expo,cutG,flat_;varying vec3 vP;void main(){vec2 u=vP.xz/9.;vec3 a=texture2D(map,u).rgb;mat2 r1=mat2(.8,.6,-.6,.8),r2=mat2(.36,.93,-.93,.36);vec3 b=texture2D(map,r1*u*.173+.3).rgb;vec3 c=texture2D(map,r2*u*.037+.1).rgb;float ds=length(cameraPosition-vP);a=mix(a,vec3(.235,.165,.092),smoothstep(25.,110.,ds)*.85);b=mix(b,vec3(.235,.165,.092),smoothstep(90.,330.,ds)*.8);float gm=dot(a*(.35+b*.75+c*.95),vec3(.33));a=mix(vec3(gm),a*(.35+b*.75+c*.95),.72)*vec3(1.0,.97,.95);a=mix(a,a*vec3(.80,.90,.62),smoothstep(.36,.50,c.g+b.g*.25-.12)*.75);
        vec2 q=vec2((vP.x+140.)/280.,(-vP.z+70.)/140.);float l=texture2D(lm,clamp(q,.003,.997)).r;l=l*l*gk;vec2 e=smoothstep(vec2(.5),vec2(.46),abs(q-.5));l=mix(1.42,l,e.x*e.y*(1.-cutG*smoothstep(-6.,1.,vP.z))*(1.-flat_));
        float dist=length(cameraPosition-vP);vec3 n=normalize(vec3((texture2D(nmap,u).xy*2.-1.)*.9*smoothstep(70.,5.,dist),1.));n=vec3(n.x,n.z,-n.y);float d=dot(n,L)/L.y;
        vec3 col=a*l*expo*mix(vec3(.72,.82,1.),vec3(1.,.95,.86),smoothstep(.2,1.,l))*mix(1.,d,smoothstep(.25,1.,l)*.85)*amb;col=mix(col,fogC*min(expo,3.),1.-exp(-pow(dist*fogD*1.35,1.7)));gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),a=new Ze(n,i);return a.position.y=-.9,a.updateMatrixWorld(),a.userData={grp:"ext",part:"ground",mat:"g",zone:0},a}async show(e,t){let n=await this.load(e,t);for(let i in this.models)this.models[i].root.visible=!1;return n.root.visible=!0,this.m=n,this.shape=e,this.vis(),this.dirty=1,n}vis(){let e=this.m;if(!e)return;let t=this.mode==="story"?"out":this.mode,n=this.w.d,i=this.w.x;for(let a of e.list){let r=a.userData.grp,o=a.userData.zone,l=!0;if(t==="out")l=r==="ext"||r==="d2"&&Math.abs(o)<=1&&this.doorSide||r==="d3"&&["roof","posts","hullin","opening"].includes(a.userData.part);else if(t==="cut")l=a.userData.part!=="ramp"&&!(r==="ext"&&a.userData.part==="door");else if(this.pv==="top")l=r==="d"+(n+1)||r==="ext"&&["hull","door","ramp","window","ground","scale"].includes(a.userData.part);else{let c=this.outside;l=r==="ext"?!0:c?r==="d2"&&Math.abs(o)<=1||r==="d3"&&["roof","hullin"].includes(a.userData.part):r==="d"+(n+1)||Math.abs(o*27.43-i)<42&&r!=="ext",r==="ext"&&!c&&(l=n>0&&Math.abs(o*27.43-i)<62&&a.userData.part!=="ground"||n===1&&Math.abs(i)<20&&o===0)}a.visible=l}e.glow.forEach((a,r)=>a.visible=t==="cut"||t==="walk"&&this.pv!=="top"&&!this.outside&&r===n),e.ground.visible=t!=="walk"||this.outside||n>0||this.pv==="top";for(let a of this.x)a.vis?.(t,n)}setMode(e){this.mode=e;let t=e==="walk"&&this.pv==="top",n=e==="cut"||t;if(this.u.clipZ.value=e==="cut"?3.1:1e6,this.u.cutG.value=e==="cut"?1:0,this.u.clipY.value=t?this.m.nav.F[this.w.d]+2.15:1e6,this.ds!==n||this.dsm!==this.m){this.ds=n,this.dsm=this.m;for(let i of this.m.list)i.material.side=n?Tt:bn,i.material.needsUpdate=!0}this.cam.fov=e!=="walk"?42:this.pv==="top"?28:this.pv==="third"?60:66,this.cam.updateProjectionMatrix(),this.vis(),this.dirty=1}setView(e){e==="top"&&this.pv!=="top"&&(this.tp={x:Math.max(-46,Math.min(46,this.w.x)),y:0,s:46},this.outside&&this.go(1,0,-8.6,Math.PI/2)),this.pv=e,this.cd=.5,this.w.pit=e==="third"?-.12:-.02,this.setMode("walk")}reset(){if(this.dirty=1,this.mode!=="walk"){this.o.home?.();return}if(this.pv==="top"){this.tp={x:Math.max(-46,Math.min(46,this.w.x)),y:0,s:46};return}this.to={yaw:Math.round(this.w.yaw/(Math.PI/2))*Math.PI/2,pit:this.pv==="third"?-.12:0}}person(){let e=[[[.25,.02],[.235,.35],[.19,.85],[.18,1.02],[.215,1.28],[.2,1.4],[.09,1.47],[.06,1.52]],[[.188,.96],[.195,1],[.19,1.05]],[[.055,1.46],[.055,1.52],[.082,1.56],[.095,1.63],[.088,1.7],[.05,1.745],[0,1.75]],[[.14,1.42],[.115,1.52],[.108,1.64],[.1,1.715],[.055,1.765],[0,1.77]]],t=[[1.1,.92,.7],[.6,.32,.25],[.95,.66,.5],[.62,.34,.27]],n=new pt,i=this.mat("misc",1,[0,0,2,2],"fig");i.uniforms.xp=this.fe={value:.5},i.uniforms.ins={value:0},i.uniforms.L={value:new U(.2,.8,.4).normalize()};let a=(r,o,l=0,c=1)=>{let h=r.attributes.position.count,d=new Float32Array(h*4);for(let u=0;u<h;u++)d[u*4]=Math.sqrt(o[0]),d[u*4+1]=Math.sqrt(o[1]),d[u*4+2]=Math.sqrt(o[2]),d[u*4+3]=1;r.setAttribute("color",new ht(d,4));let f=new Ze(r,i);return f.position.x=l,f.scale.x=c,f.frustumCulled=!1,n.add(f),f};return e.forEach((r,o)=>a(new ds(r.map(l=>new oe(...l)),18),t[o],o===3?-.02:0,o<2?.7:1)),this.arm=[-1,1].map(r=>{let o=new On(.045,.062,.52,8);o.translate(0,-.24,0);let l=a(o,t[0]);return l.position.set(0,1.36,r*.215),l.rotation.x=-r*.09,l}),n.visible=!1,this.scene.add(n),n}mark(){let e=new pt,t=(i,a,r)=>{let o=new Ze(i,new sn({color:a,depthTest:!1,transparent:!0,toneMapped:!1}));o.renderOrder=r,o.rotation.x=-Math.PI/2,o.frustumCulled=!1,e.add(o)};t(new cs(1.15,32),1842458,20),t(new cs(1,32),16777215,21);let n=new Jn;return n.moveTo(.72,0),n.lineTo(-.45,.5),n.lineTo(-.2,0),n.lineTo(-.45,-.5),t(new cr(n),11739199,22),e.visible=!1,this.scene.add(e),e}room(e,t,n){let i=this.m.nav,a=this.w;return this.outside?!(Math.abs(t)<this.hbAt(i.hull,e)+.5&&Math.abs(e)<i.HL+.5)||t<-i.HB:t<-i.HB+.8&&a.d===1&&Math.abs(e)<i.door.x?!0:Math.abs(e)>i.HX[a.d]-.3||Math.abs(t)>this.hbAt(i.hb[a.d],e)-.3?!1:!i.obst[a.d].some(r=>e>r[0]-.08&&e<r[2]+.08&&t>r[1]-.08&&t<r[3]+.08&&(r[2]-r[0]>.5||r[3]-r[1]>.5)&&(a.d>0||n<i.F[0]+1.9))}face(){let e=this.w,t=e.z+1.6,n=r=>{let o=.3;for(;o<9&&this.room(e.x+Math.cos(r)*o,e.y+Math.sin(r)*o,t);)o+=.3;return o},i=-1,a=e.yaw;for(let r=0;r<8;r++){let o=e.yaw+(r%2?1:-1)*Math.ceil(r/2)*Math.PI/4,l=Math.min(n(o),8)+Math.min(n(o+Math.PI),4)*(this.back3?1.5:.2)-r*.25;l>i&&(i=l,a=o)}e.yaw=a,this.dirty=1}spot(e,t){let n=this.cv.getBoundingClientRect(),i=new la;i.setFromCamera(new oe((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.cam);let a=this.m.nav.F[this.w.d],r=(a-i.ray.origin.y)/i.ray.direction.y,o=i.ray.origin.x+i.ray.direction.x*r,l=-(i.ray.origin.z+i.ray.direction.z*r);for(let c=0;c<=1.8;c+=.3)for(let h=0;h<(c?12:1);h++){let d=o+c*Math.cos(h*Math.PI/6),f=l+c*Math.sin(h*Math.PI/6),u=this.floor(d,f,a);if(u!==null&&Math.abs(u-a)<.05)return{x:d,y:f}}return null}go(e,t=-2,n=0,i=0,a=-.03){let r=this.m.nav.F;this.outside=e<0,this.to=null,this.w={x:t,y:n,z:e<0?this.m.nav.GR:r[e],yaw:i,pit:a,d:Math.max(e,0)},e<0&&this.pv==="top"&&(this.pv="first"),this.setMode("walk"),this.pv==="top"&&(this.tp.x=Math.max(-46,Math.min(46,t))),this.ex=1,this.fl=void 0,this.vis(),this.dirty=1}hbAt(e,t){let n=this.m.nav.HL,i=(t+n)/(2*n)*120,a=Math.max(0,Math.min(119,Math.floor(i)));return e[a]+(e[a+1]-e[a])*Math.max(0,Math.min(1,i-a))}floor(e,t,n){let i=this.m.nav,a=.3,r=null,o=c=>{c!==null&&Math.abs(c-n)<.75&&(r===null||Math.abs(c-n)<Math.abs(r-n))&&(r=c)},l=i.out;e>l.x0&&e<l.x1&&t>=l.y0&&t<=l.y1&&o(l.z0+(t-l.y0)/(l.y1-l.y0)*(l.z1-l.z0)),Math.abs(e)<i.door.x&&t>i.door.y0&&t<i.door.y1&&o(i.F[1]);for(let c of i.ramps)e>=c.x0&&e<=c.x1&&t>c.y0+.1&&t<c.y1-.1&&o(c.z0+(e-c.x0)/(c.x1-c.x0)*(c.z1-c.z0));for(let c=0;c<3;c++)Math.abs(i.F[c]-n)>.75||Math.abs(e)>i.HX[c]-.5||Math.abs(t)>this.hbAt(i.hb[c],e)-.45||i.holes[c].some(d=>e>d[0]&&e<d[2]&&t>d[1]&&t<d[3])||i.ramps.some(d=>Math.abs(d.z0-i.F[c])<.1&&e>d.x0+.1&&e<d.x1&&t>d.y0-.1&&t<d.y1+.1)||i.obst[c].some(d=>e>d[0]-a&&e<d[2]+a&&t>d[1]-a&&t<d[3]+a)||o(i.F[c]);return n<.5&&!(Math.abs(t)<this.hbAt(i.hull,e)+.8&&Math.abs(e)<i.HL+.8)&&Math.hypot(e/125,t/95)<1&&!(Math.abs(e)<2.9&&t>l.y0+.3&&t<-10)&&o(i.GR),r}step(e){for(let l of this.x)l.step?.(e);let t=this.keys,n=this.w;if(this.mode==="walk"&&this.m){let l=this.mv.f+(t.ArrowUp||t.w?1:0)-(t.ArrowDown||t.s?1:0),c=this.mv.s+(t.d?1:0)-(t.a?1:0);n.yaw+=((t.ArrowLeft?1:0)-(t.ArrowRight?1:0))*e*1.6;let h=this.look;if((h.x||h.y)&&(this.to=null,n.yaw-=h.x*Math.abs(h.x)**.4*e*1.9,n.pit=Math.max(-1.5,Math.min(1.5,n.pit+h.y*Math.abs(h.y)**.4*e*1.35)),this.dirty=1),this.to){let p=Math.min(1,e*9);n.yaw+=(this.to.yaw-n.yaw)*p,n.pit+=(this.to.pit-n.pit)*p,this.dirty=1,Math.abs(this.to.yaw-n.yaw)+Math.abs(this.to.pit-n.pit)<.002&&(this.to=null)}if(this.pv==="top"&&(l=c=0),this.pv==="third"){let p=4.3,b=Math.cos(n.pit);for(let v=.3;v<4.3;v+=.15)if(!this.room(n.x-Math.cos(n.yaw)*b*v,n.y-Math.sin(n.yaw)*b*v,n.z+1.75-Math.sin(n.pit)*v)){p=Math.max(.35,v-.25);break}let M=this.cd;this.cd+=(p-M)*Math.min(1,e*(p<M?16:3.5)),Math.abs(this.cd-M)>.002&&(this.dirty=1)}let d=Math.hypot(l,c);d>1&&(l/=d,c/=d),this.vf=(this.vf||0)+(l-(this.vf||0))*Math.min(1,e*9),this.vs=(this.vs||0)+(c-(this.vs||0))*Math.min(1,e*9);let f=(this.outside?6.5:3.4)*e,u=Math.cos(n.yaw),g=Math.sin(n.yaw),x=(this.vf*u+this.vs*g)*f,m=(this.vf*g-this.vs*u)*f;if(Math.abs(x)+Math.abs(m)>1e-5){this.dirty=1,this.moved=(this.moved||0)+Math.hypot(x,m)*(this.outside?.36:.56);let p=n.x,b=n.y;for(let[T,y]of[[x,m],[x,0],[0,m]]){let w=this.floor(n.x+T,n.y+y,n.z);if(w!==null){n.x+=T,n.y+=y,n.z+=(w-n.z)*Math.min(1,e*14+0),Math.abs(w-n.z)<.004&&(n.z=w),this.fl=w;break}}let M=this.m.nav.F,v=n.z<(M[0]+M[1])/2?0:n.z<(M[1]+M[2])/2?1:2,S=n.y<-this.m.nav.HB-.2||n.z<.2;if(v!==n.d||S!==this.outside||Math.abs(n.x-(this.lx??1e9))>5){let T=v!==n.d||S!==this.outside;n.d=v,this.outside=S,this.lx=n.x,this.vis(),T&&this.o.onDeck?.(S?-1:v)}}else this.fl!==void 0&&Math.abs(this.fl-n.z)>.003&&Math.abs(this.fl-n.z)<.8&&(n.z+=(this.fl-n.z)*Math.min(1,e*10),this.dirty=1)}else{let l=this.orb,c=this.orbT,h=0;for(let d of["th","ph","r"]){let f=c[d]-l[d];l[d]+=f*Math.min(1,e*9),h+=Math.abs(f)}h+=l.t.distanceTo(c.t),l.t.lerp(c.t,Math.min(1,e*9)),h>1e-4&&(this.dirty=1)}let i=this.mode==="walk"&&!this.outside,a=this.m?.nav,r=1,o=1;i?(r=this.pv==="top"?4.4:[2.9,2.9,4.4][n.d],o=this.pv==="top"?1:1.5):r=this.mode==="cut"?4.2:2.4,this.eo&&(o=this.eo),this.ei&&(r=this.ei);for(let[l,c]of[[this.u.expo,o],[this.u.expoI,r]]){let h=l.value,d=this.ex?c:h+(c-h)*Math.min(1,e*2.2);Math.abs(d-h)>.001&&(l.value=d,this.dirty=1)}this.ex=0,this.u.lampI.value=i&&this.pv!=="top"?1.5:0,this.u.fogD.value=this.mode==="walk"&&!this.outside?6e-4:this.fog||.0011}place(){let e=this.cam;this.u.nearC.value=0;let t=this.fig||=this.person(),n=this.mk||=this.mark(),i=this.mode==="walk";if(t.visible=i&&this.pv==="third"&&this.cd>.8,this.walker&&this.walker.pose(t),n.visible=i&&this.pv==="top",i&&this.pv==="top"){let l=this.tp,c=this.asp<1,h=this.m.nav.F[this.w.d],d=c?l.s:l.s*.62,f=d/2/Math.tan(14*Math.PI/180),u=this.w;e.up.set(c?1:0,0,c?0:-1),e.position.set(l.x,h+f,-l.y),e.lookAt(l.x,h,-l.y),this.u.L.value.set(.3,.8,.4).normalize();let g=d/(this.cv.clientHeight||600)*13;n.scale.setScalar(g),n.position.set(u.x,h+3,-u.y),n.rotation.y=u.yaw}else if(i&&this.pv==="third"){let l=this.w,c=Math.cos(l.pit),h=Math.sin(l.pit),d=this.cd,f=l.x,u=l.z+1.55,g=-l.y,x=Math.min(1,Math.abs(this.vf||0)+Math.abs(this.vs||0)),m=(this.moved||0)*4.4;e.up.set(0,1,0);let p=this.outside?1e3:this.m.nav.F[l.d]+(l.d===2?2.75:3.2)+Math.max(0,l.z-this.m.nav.F[l.d]);e.position.set(f-Math.cos(l.yaw)*c*d,Math.max(l.z+.3,Math.min(p,u+.35-h*d)),g+Math.sin(l.yaw)*c*d),e.lookAt(f+Math.cos(l.yaw)*c*2.2,u+h*2.2,g-Math.sin(l.yaw)*c*2.2),t.position.set(f,l.z+Math.abs(Math.sin(m))*.025*x,g),t.rotation.set(0,l.yaw,Math.sin(m)*.02*x),this.arm.forEach((b,M)=>{b.rotation.z=Math.sin(m)*(M?.42:-.42)*x}),this.st=Math.sin(m)*x,this.fe.value=this.outside?1.25:.62,this.u.nearC.value=this.outside?0:this.m.nav.F[l.d]+1,this.u.lampP.value.set(f+Math.cos(l.yaw)*.5,l.z+1.7,g-Math.sin(l.yaw)*.5),this.outside?this.u.L.value.copy(ql):this.u.L.value.set(.25,.8,.35).normalize()}else if(i){let l=this.w,c=Math.sin((this.moved||0)*4.4)*.022*Math.min(1,Math.abs(this.vf||0)+Math.abs(this.vs||0));e.position.set(l.x,l.z+1.62+c,-l.y);let h=Math.cos(l.pit);e.up.set(0,1,0),e.lookAt(e.position.x+Math.cos(l.yaw)*h,e.position.y+Math.sin(l.pit),e.position.z-Math.sin(l.yaw)*h),this.u.lampP.value.copy(e.position).add(new U(0,-.25,0)),this.u.L.value.set(.25,.8,.35).normalize(),this.outside&&this.u.L.value.copy(ql)}else{e.up.set(0,1,0);let l=this.orb,c=Math.max(1,1.25/Math.max(this.asp,.3)*.62),h=l.r*c;e.position.set(l.t.x+h*Math.sin(l.ph)*Math.sin(l.th),Math.max(this.low??-.2,l.t.y+h*Math.cos(l.ph)),l.t.z+h*Math.sin(l.ph)*Math.cos(l.th)),e.lookAt(l.t),this.u.L.value.copy(ql);let d=Math.cos(l.th)>0;d!==this.doorSide&&(this.doorSide=d,this.vis())}for(let l of this.x)l.place?.();this.skyM.position.copy(e.position);let a=this.cv.clientWidth,r=this.cv.clientHeight,o=(this.lift||0)+(this.mode==="walk"&&this.pv==="third"?r*.09:0);o?e.setViewOffset(a,r,0,o,a,r):e.view?.enabled&&e.clearViewOffset()}draw(e){!this.m||!this.dirty&&!e||(this.dirty=0,this.place(),this.r.render(this.scene,this.cam),this.fc=(this.fc||0)+1)}pick(e,t){let n=this.cv.getBoundingClientRect(),i=new la;i.setFromCamera(new oe((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.cam);let a=this.x.flatMap(h=>h.taps?.()||[]),r=this.m.list.concat(this.m.life||[],a).filter(h=>h.visible),o=(h,d,f)=>(i.setFromCamera(new oe((e+h-n.left)/n.width*2-1,1-(t+d-n.top)/n.height*2),this.cam),i.intersectObjects(f,!1).filter(u=>u.point.z<=this.u.clipZ.value)[0]),l=o(0,0,r);if(!l?.object.userData.who){let h=r.filter(f=>f.userData.who),d=l?.distance??1e9;for(let f=0;f<12;f++){let u=f<6?9:17,g=f*Math.PI/3+(f<6?0:.5),x=o(Math.cos(g)*u,Math.sin(g)*u,h);if(x&&x.distance<d+1.5){l=x;break}}}let c=l?.object.userData;return l?{id:l.instanceId,part:c.who?"a:"+c.who[l.instanceId]:c.part,grp:c.grp,p:l.point,d:l.distance}:null}bind(){let e={signal:this.ab.signal},t=this.cv,n=new Map,i=0,a=0,r=0;t.style.touchAction="none",t.addEventListener("pointerdown",l=>{t.setPointerCapture?.(l.pointerId),n.set(l.pointerId,[l.clientX,l.clientY]),n.size===1&&(i=0,r=performance.now()),a=0,this.o.onTouch?.()}),t.addEventListener("pointermove",l=>{let c=n.get(l.pointerId);if(!c)return;let h=l.clientX-c[0],d=l.clientY-c[1];if(c[0]=l.clientX,c[1]=l.clientY,i+=Math.abs(h)+Math.abs(d),this.dirty=1,this.mode==="walk"&&this.pv!=="top"){this.to=null,this.w.yaw+=h*.0052,this.w.pit=Math.max(-1.5,Math.min(1.5,this.w.pit+d*.0045));return}if(n.size===2){let[f,u]=[...n.values()],g=Math.hypot(f[0]-u[0],f[1]-u[1]);a&&this.zoom(a/g),a=g;return}if(this.mode==="walk"){let f=this.tp,u=(this.asp<1?f.s:f.s*.62)/this.cv.clientHeight;this.asp<1?(f.x+=d*u,f.y+=h*u):(f.x-=h*u,f.y+=d*u),f.x=Math.max(-66,Math.min(66,f.x)),f.y=Math.max(-16,Math.min(16,f.y));return}this.orbT.th-=h*.006,this.orbT.ph=Math.max(this.phm??.35,Math.min(1.56,this.orbT.ph-d*.005))});let o=l=>{n.delete(l.pointerId)&&i<9&&performance.now()-r<500&&l.type==="pointerup"&&!n.size&&(this.mode==="walk"&&this.pv==="top"?this.o.onSpot?.(this.spot(l.clientX,l.clientY)):this.o.onTap?.(this.pick(l.clientX,l.clientY)))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("wheel",l=>{l.preventDefault(),(this.mode!=="walk"||this.pv==="top")&&this.zoom(1+Math.sign(l.deltaY)*.09)},{passive:!1}),addEventListener("keydown",l=>{!/INPUT|TEXTAREA/.test(l.target.tagName)&&this.mode==="walk"&&(this.keys[l.key.length===1?l.key.toLowerCase():l.key]=1,/^Arrow/.test(l.key)&&l.preventDefault())},e),addEventListener("keyup",l=>{this.keys[l.key.length===1?l.key.toLowerCase():l.key]=0},e),addEventListener("blur",()=>{this.keys={}},e)}zoom(e){if(this.mode==="walk"){this.tp.s=Math.max(12,Math.min(160,this.tp.s*e)),this.dirty=1;return}this.orbT.r=Math.max(this.minr||22,Math.min(this.far||260,this.orbT.r*e)),this.dirty=1}};var ya={"5:32":"After Noah was 500 years old, he became the father of Shem, Ham, and Japheth.","6:5":"Then the LORD saw that the wickedness of man was great upon the earth, and that every inclination of the thoughts of his heart was altogether evil all the time.","6:6":"And the LORD regretted that He had made man on the earth, and He was grieved in His heart.","6:7":"So the LORD said, \u201CI will blot out man, whom I have created, from the face of the earth\u2014every man and beast and crawling creature and bird of the air\u2014for I am grieved that I have made them.\u201D","6:8":"Noah, however, found favor in the eyes of the LORD.","6:9":"This is the account of Noah. Noah was a righteous man, blameless in his generation; Noah walked with God.","6:10":"And Noah had three sons: Shem, Ham, and Japheth.","6:11":"Now the earth was corrupt in the sight of God, and full of violence.","6:12":"And God looked upon the earth and saw that it was corrupt; for all living creatures on the earth had corrupted their ways.","6:13":"Then God said to Noah, \u201CThe end of all living creatures has come before Me, because through them the earth is full of violence. Now behold, I will destroy both them and the earth.","6:14":"Make for yourself an ark of gopher wood; make rooms in the ark and coat it with pitch inside and out.","6:15":"And this is how you are to build it: The ark is to be 300 cubits long, 50 cubits wide, and 30 cubits high.","6:16":"You are to make a roof for the ark, finish its walls a cubit from the top, place a door in the side of the ark, and build lower, middle, and upper decks.","6:17":"And behold, I will bring floodwaters upon the earth to destroy every creature under the heavens that has the breath of life. Everything on the earth will perish.","6:18":"But I will establish My covenant with you, and you will enter the ark\u2014you and your sons and your wife and your sons\u2019 wives with you.","6:19":"And you are to bring two of every living creature into the ark\u2014male and female\u2014to keep them alive with you.","6:20":"Two of every kind of bird and animal and crawling creature will come to you to be kept alive.","6:21":"You are also to take for yourself every kind of food that is eaten and gather it as food for yourselves and for the animals.\u201D","6:22":"So Noah did everything precisely as God had commanded him.","7:1":"Then the LORD said to Noah, \u201CGo into the ark, you and all your family, because I have found you righteous in this generation.","7:2":"You are to take with you seven pairs of every kind of clean animal, a male and its mate; a pair of every kind of unclean animal, a male and its mate;","7:3":"and seven pairs of every kind of bird of the air, male and female, to preserve their offspring on the face of all the earth.","7:4":"For seven days from now I will send rain on the earth for forty days and forty nights, and I will wipe from the face of the earth every living thing I have made.\u201D","7:5":"And Noah did all that the LORD had commanded him.","7:6":"Now Noah was 600 years old when the floodwaters came upon the earth.","7:7":"And Noah and his wife, with his sons and their wives, entered the ark to escape the waters of the flood.","7:8":"The clean and unclean animals, the birds, and everything that crawls along the ground","7:9":"came to Noah to enter the ark, two by two, male and female, as God had commanded Noah.","7:10":"And after seven days the floodwaters came upon the earth.","7:11":"In the six hundredth year of Noah\u2019s life, on the seventeenth day of the second month, all the fountains of the great deep burst forth, and the floodgates of the heavens were opened.","7:12":"And the rain fell upon the earth for forty days and forty nights.","7:13":"On that very day Noah entered the ark, along with his sons Shem, Ham, and Japheth, and his wife, and the three wives of his sons\u2014","7:14":"they and every kind of wild animal, livestock, crawling creature, bird, and winged creature.","7:15":"They came to Noah to enter the ark, two by two of every creature with the breath of life.","7:16":"And they entered, the male and female of every living thing, as God had commanded Noah. Then the LORD shut him in.","7:17":"For forty days the flood kept coming on the earth, and the waters rose and lifted the ark high above the earth.","7:18":"So the waters continued to surge and rise greatly on the earth, and the ark floated on the surface of the waters.","7:19":"Finally, the waters completely inundated the earth, so that all the high mountains under all the heavens were covered.","7:20":"The waters rose and covered the mountaintops to a depth of fifteen cubits.","7:21":"And every living thing that moved upon the earth perished\u2014birds, livestock, animals, every creature that swarms upon the earth, and all mankind.","7:22":"Of all that was on dry land, everything that had the breath of life in its nostrils died.","7:23":"And every living thing on the face of the earth was destroyed\u2014man and livestock, crawling creatures and birds of the air; they were blotted out from the earth, and only Noah and those with him in the ark remained.","7:24":"And the waters prevailed upon the earth for 150 days.","8:1":"But God remembered Noah and all the animals and livestock that were with him in the ark. And God sent a wind over the earth, and the waters began to subside.","8:2":"The springs of the deep and the floodgates of the heavens were closed, and the rain from the sky was restrained.","8:3":"The waters receded steadily from the earth, and after 150 days the waters had gone down.","8:4":"On the seventeenth day of the seventh month, the ark came to rest on the mountains of Ararat.","8:5":"And the waters continued to recede until the tenth month, and on the first day of the tenth month the tops of the mountains became visible.","8:6":"After forty days Noah opened the window he had made in the ark","8:7":"and sent out a raven. It kept flying back and forth until the waters had dried up from the earth.","8:8":"Then Noah sent out a dove to see if the waters had receded from the surface of the ground.","8:9":"But the dove found no place to rest her foot, and she returned to him in the ark, because the waters were still covering the surface of all the earth. So he reached out his hand and brought her back inside the ark.","8:10":"Noah waited seven more days and again sent out the dove from the ark.","8:11":"And behold, the dove returned to him in the evening with a freshly plucked olive leaf in her beak. So Noah knew that the waters had receded from the earth.","8:12":"And Noah waited seven more days and sent out the dove again, but this time she did not return to him.","8:13":"In Noah\u2019s six hundred and first year, on the first day of the first month, the waters had dried up from the earth. So Noah removed the covering from the ark and saw that the surface of the ground was dry.","8:14":"By the twenty-seventh day of the second month, the earth was fully dry.","8:15":"Then God said to Noah,","8:16":"\u201CCome out of the ark, you and your wife, along with your sons and their wives.","8:17":"Bring out all the living creatures that are with you\u2014birds, livestock, and everything that crawls upon the ground\u2014so that they can spread out over the earth and be fruitful and multiply upon it.\u201D","8:18":"So Noah came out, along with his sons and his wife and his sons\u2019 wives.","8:19":"Every living creature, every creeping thing, and every bird\u2014everything that moves upon the earth\u2014came out of the ark, kind by kind.","8:20":"Then Noah built an altar to the LORD. And taking from every kind of clean animal and clean bird, he offered burnt offerings on the altar.","8:21":"When the LORD smelled the pleasing aroma, He said in His heart, \u201CNever again will I curse the ground because of man, even though every inclination of his heart is evil from his youth. And never again will I destroy all living creatures as I have done.","8:22":"As long as the earth endures, seedtime and harvest, cold and heat, summer and winter, day and night shall never cease.\u201D","9:1":"And God blessed Noah and his sons and said to them, \u201CBe fruitful and multiply and fill the earth.","9:2":"The fear and dread of you will fall on every living creature on the earth, every bird of the air, every creature that crawls on the ground, and all the fish of the sea. They are delivered into your hand.","9:3":"Everything that lives and moves will be food for you; just as I gave you the green plants, I now give you all things.","9:4":"But you must not eat meat with its lifeblood still in it.","9:5":"And surely I will require the life of any man or beast by whose hand your lifeblood is shed. I will demand an accounting from anyone who takes the life of his fellow man:","9:6":"Whoever sheds the blood of man, by man his blood will be shed; for in His own image God has made mankind.","9:7":"But as for you, be fruitful and multiply; spread out across the earth and multiply upon it.\u201D","9:8":"Then God said to Noah and his sons with him,","9:9":"\u201CBehold, I now establish My covenant with you and your descendants after you,","9:10":"and with every living creature that was with you\u2014the birds, the livestock, and every beast of the earth\u2014every living thing that came out of the ark.","9:11":"And I establish My covenant with you: Never again will all life be cut off by the waters of a flood; never again will there be a flood to destroy the earth.\u201D","9:12":"And God said, \u201CThis is the sign of the covenant I am making between Me and you and every living creature with you, a covenant for all generations to come:","9:13":"I have set My rainbow in the clouds, and it will be a sign of the covenant between Me and the earth.","9:14":"Whenever I form clouds over the earth and the rainbow appears in the clouds,","9:15":"I will remember My covenant between Me and you and every living creature of every kind. Never again will the waters become a flood to destroy all life.","9:16":"And whenever the rainbow appears in the clouds, I will see it and remember the everlasting covenant between God and every living creature of every kind that is on the earth.\u201D","9:17":"So God said to Noah, \u201CThis is the sign of the covenant that I have established between Me and every creature on the earth.\u201D"},Kf=(s,e)=>{let[t,n]=s.split(":").map(Number),i=e?+e.split(":")[1]:n;return Array.from({length:i-n+1},(a,r)=>t+":"+(n+r))};var Uv={box:"The shape. This model is a plain box.",ship:"The shape. This model has a curved ship hull."},_a={hull:s=>({t:"Hull",v:["6:14","6:15"],d:"With an 18-inch cubit, that is about 137 by 23 by 14 meters (450 by 75 by 45 feet). The word gopher is used only here in the Bible, and no one is sure which tree it was.",n:Uv[s]}),hullin:()=>({t:"Pitch on the walls",v:["6:14"],d:"The dark coating is the pitch, on the inside of the walls as well as the outside.",n:"The ribs and the way the boards are joined."}),roof:()=>({t:"Roof",v:["6:16","8:13"],d:"The Hebrew word is hard to translate. Some Bibles read it as a roof, others as a window. Genesis 8:13 uses another word for the covering that Noah removed after the flood.",n:"The low slope and the roof boards."}),opening:()=>({t:"Opening under the roof",v:["6:16"],d:"This model reads \u201Ca cubit from the top\u201D as a gap one cubit high (46 cm) all the way round. The Hebrew is hard to translate, so other readings are possible.",n:"The posts that hold up the roof."}),door:()=>({t:"Door",v:["6:16","7:16"],d:"One door, in the side. Genesis says the LORD shut Noah in, not that Noah closed the door.",n:"Its size, which side it was on and which deck it opened to."}),window:()=>({t:"Window",v:["8:6","8:7","8:9"],d:"Noah opened it forty days after the mountaintops appeared. He sent out a raven once and a dove three times. The Hebrew word is not the one in 6:16.",n:"Its size and where it was."}),decks:()=>({t:"Deck",v:["6:16"],d:"Three decks: lower, middle and upper.",n:"The height of each deck. Here it is about 4 meters."}),rooms:()=>({t:"Rooms",v:["6:14"],d:"The Hebrew word for rooms is literally \u201Cnests\u201D.",n:"How many rooms there were, and the rails and gates."}),pens:()=>({t:"Straw and feed",v:["6:20","6:21"],d:"God told Noah to take food for the animals too.",n:"Straw, hay and how the animals were kept."}),cages:()=>({t:"Cages",v:["6:20","7:3"],d:"Birds came in seven pairs of every kind.",n:"The cages. Genesis says birds came, not how they were kept."}),stores:()=>({t:"Food stores",v:["6:21","6:22"],d:"It had to last for more than a year. They entered in month 2 of Noah\u2019s year 600 and came out in month 2 of the next year (7:11, 8:14).",n:"The jars, sacks, baskets and troughs."}),family:()=>({t:"Family room",v:["7:13","6:18"],d:"Eight people were on board: Noah, Shem, Ham, Japheth and their four wives.",n:"Where they stayed, and the furniture."}),posts:()=>({t:"Posts and beams",v:[],d:"Genesis doesn\u2019t describe the frame. These posts hold up the decks.",n:"The frame that holds up the decks."}),rampin:()=>({t:"Ramp between decks",v:[],d:"Genesis doesn\u2019t say how they moved from one deck to another.",n:"How they moved from one deck to another."}),ramp:()=>({t:"Ramp to the door",v:[],d:"Genesis doesn\u2019t say how the animals reached the door.",n:"How the animals reached the door."}),lamps:()=>({t:"Oil lamp",v:[],d:"Genesis doesn\u2019t say how the inside was lit.",n:"How it was lit inside."}),scale:()=>({t:"People for scale",v:[],d:"Each figure is about 1.77 meters (5 ft 10 in) tall, to show how big the ark is.",n:"These figures. They only show the size."}),ground:()=>({t:"Building yard",v:[],d:"The logs, jars, stones and land are there to set the scene.",n:"The logs, jars, stones and land around the ark."})},Lr="Leviticus 11 calls this kind clean, so this ark carries seven pairs. Some Bibles read the verse as seven animals, not seven pairs. After the flood, Noah offered some of every clean kind on the altar (8:20).",Ov="Leviticus 11 counts this kind as unclean, so this ark carries one pair.",Bv="That this animal was on board by name. Genesis names only the raven and the dove.",Jf="Genesis names Noah, Shem, Ham and Japheth. The four wives are not named.",Nt=(s,e,t,n,i=Bv)=>_a["a:"+s]=()=>({t:e,v:t,d:n,n:i});Nt("sheep","Sheep",["7:2"],Lr);Nt("goat","Goats",["7:2"],Lr);Nt("ox","Oxen",["7:2"],Lr);Nt("stag","Deer",["7:2"],Lr.replace("Leviticus 11 calls","Deuteronomy 14 calls"));Nt("doe","Deer",["7:2"],Lr.replace("Leviticus 11 calls","Deuteronomy 14 calls"));Nt("camel","Camels",["7:2"],Ov);Nt("donkey","Donkeys",["7:2"],"A donkey doesn\u2019t have a split hoof, which Leviticus 11 asks of clean animals, so this ark carries one pair.");Nt("elephant","Elephants",["7:2"],"An elephant doesn\u2019t have a split hoof, which Leviticus 11 asks of clean animals, so this ark carries one pair.");Nt("lion","Lions",["7:2"],"Leviticus 11 counts animals that walk on paws as unclean, so this ark carries one pair.");_a["a:lioness"]=_a["a:lion"];Nt("dove","Doves",["7:3","8:9","8:11","8:12"],"Noah sent a dove out three times. First she found no place to rest, then she brought an olive leaf, and then she did not come back.","The cages, and where the birds were kept.");Nt("raven","Ravens",["7:3","8:6","8:7"],"Noah sent out the raven first, before the dove.","Where the birds were kept, and how many ravens there were.");Nt("noah","Noah",["6:8","6:9","7:6"],"He did everything precisely as God had commanded him (6:22).","What he looked like and wore.");Nt("son","One of Noah\u2019s sons",["6:10","7:13"],Jf+" Noah was over 500 years old when he became their father (5:32).","What they looked like and wore.");for(let s of["wife","wife2"])Nt(s,"One of the wives",["6:18","7:13"],Jf,"What they looked like and wore.");var gd="What he looked like and wore, and which figure here is which.",Yf="Her name, what she looked like and wore, and which figure here is which.";Nt("shem","Shem",["6:10","7:13"],"A son of Noah. Abraham came from his family line (11:10\u201326).",gd);Nt("ham","Ham",["6:10","7:13"],"A son of Noah, and the father of Canaan (9:18).",gd);Nt("japheth","Japheth",["6:10","7:13"],"A son of Noah. Genesis 10:2\u20135 lists the peoples who came from him.",gd);Nt("nwife","Noah\u2019s wife",["6:18","7:13"],"Genesis doesn\u2019t give her name.",Yf);for(let[s,e]of[["swife","Shem\u2019s wife"],["hwife","Ham\u2019s wife"],["jwife","Japheth\u2019s wife"]])Nt(s,e,["6:18","7:13"],"Genesis doesn\u2019t give her name. It says Noah\u2019s three sons had three wives on the ark (7:13).",Yf);Nt("folk","People before the flood",["6:5","6:11","6:12"],"Genesis says their thoughts were evil all the time, and that they filled the earth with violence.","Which acts they did, what they looked like and wore, and where they lived.");_a["a:town"]=()=>({t:"Houses",v:[],d:"Genesis doesn\u2019t describe where these people lived.",n:"The houses, the jars and the land."});var zv=`attribute vec4 color; attribute vec4 iD; attribute vec3 iT; uniform float clipZ, clipY, t; varying vec3 vC,vN,vP,vO; varying vec2 vI;
void main(){ vC=color.rgb*color.rgb; if(iT.x>0.) vC*=mix(vec3(1.),iT,smoothstep(.07,.16,distance(vC,vec3(.56,.34,.22)))); vec4 o=instanceMatrix*vec4(position,1.); vI=iD.xy; vec3 l=OBJ; vO=l;
  if(iD.z>0.){ float hip=iD.z, k=clamp((hip-l.y)/hip,0.,1.); if(l.x<hip*1.5){ float ph=t*iD.w+(l.x>0.?0.:3.14)+(l.z>0.?0.:3.14); float a=pow(k,1.15)*hip*.36*sin(ph); vec3 f=normalize((instanceMatrix*vec4(1.,0.,0.,0.)).xyz); o.xyz+=f*a; o.y+=max(cos(ph),0.)*pow(k,3.)*hip*.13; } }
  if(iD.z<0.){ o.y+=abs(l.z)*sin(t*iD.w)*.75-abs(l.z)*.1; }
  vec4 w=modelMatrix*o; vP=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w; if((modelMatrix*vec4(instanceMatrix[3].xyz,1.)).z>clipZ-.6) gl_Position=vec4(2.,2.,2.,1.); }`,Gv=`uniform vec3 L,fogC,lampP,amb; uniform float expo,expoI,fogD,lampI,clipY,fill; varying vec3 vC,vN,vP,vO; varying vec2 vI;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){ if(vP.y>clipY) discard; vec3 n=normalize(vN),V=cameraPosition-vP; float ds=length(V); V/=ds; vec3 al=vC*(.80+.40*ns(vO*vec3(38.,90.,90.))*smoothstep(9.,2.,ds)+.0); vec3 E;
  if(vI.y>.5){ E=(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.15+mix(vec3(.26,.20,.14),vec3(.42,.52,.66),n.y*.5+.5)*.75)*expo*amb*1.05; }
  else { E=vec3(1.,.80,.58)*vI.x*(.46+.40*n.y+.32*max(dot(n,L),0.))*expoI*1.25+vec3(.06,.055,.05)*fill; E=E/(1.+.22*E); }
  vec3 c=al*E*1.12; if(lampI>0.){ vec3 l=lampP-vP; float d=length(l); c+=al*max(dot(n,l/d)*.8+.2,0.)*vec3(1.,.66,.36)*lampI/(1.+d*d*.55); }
  c+=al*E*pow(1.-max(dot(n,V),0.),3.)*.30; c=mix(c,fogC,1.-exp(-pow(ds*fogD,1.6))); gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Hv={sheep:.5,goat:.52,ox:.9,donkey:.75,camel:1.2,elephant:1.25,lion:.62,lioness:.62,stag:.78,doe:.78,dovefly:-1,noah:.5,son:.5,wife:.5,wife2:.5},ni={noah:["noah"],son:["shem","ham","japheth"],wife:["nwife","hwife"],wife2:["swife","jwife"]},Vv={noah:null,shem:null,ham:[.72,1.15,.62],japheth:[1.35,.8,.55],nwife:null,hwife:[.62,.95,1.35],swife:null,jwife:[1.25,1,.55]},$f={noah:[[-4.6,-33.6,1.9]],wife:[[-3.5,-33,2.4],[6.9,-15.4,2.9]],son:[[-6,-32.6,.3],[5.5,-15,2.2],[9.6,-26.6,1.2]],wife2:[[-6.7,-31.6,-.3],[10.6,-26,2.1]]},Wv=(s,e)=>Vv[ni[s]?.[e]],jl=class{constructor(e){this.V=e,this.t={value:0},e.x.push(this)}fam(e,t){return t.map((n,i)=>{let a=[...n];return a[7]??=0,a[8]=Wv(e,i),a})}async shapes(){if(this.G)return this.G;let e=new wi;e.setMeshoptDecoder(await va());let t=await e.parseAsync(await this.V.o.life(),""),n={};return t.scene.updateMatrixWorld(!0),t.scene.traverse(i=>{i.isMesh&&(i.geometry.computeBoundingSphere(),n[i.name]={g:i.geometry,m:i.matrixWorld.clone()})}),this.G=n}async more(e){let t=new wi;t.setMeshoptDecoder(await va());let n=await t.parseAsync(await e(),"");await this.shapes(),n.scene.updateMatrixWorld(!0),n.scene.traverse(i=>{i.isMesh&&(i.geometry.computeBoundingSphere(),this.G[i.name]={g:i.geometry,m:i.matrixWorld.clone()})})}mat(e){let t=e.m.elements;return new xt({vertexShader:zv.replace("OBJ",`position*vec3(${[t[0],t[5],t[10]].map(n=>n.toFixed(8))})+vec3(${[t[12],t[13],t[14]].map(n=>n.toFixed(6))})`),fragmentShader:Gv,uniforms:{...this.V.u,t:this.t}})}inst(e,t,n=0,i=0){let a=this.G[e],r=a.g.clone(),o=new Float32Array(t.length*4),l=new pi(r,(this.mats||={})[e]||=this.mat(a),t.length);return t.forEach((c,h)=>{o[h*4]=c[5]??1,o[h*4+1]=n,o[h*4+2]=i&&Hv[e]||0,o[h*4+3]=i}),r.setAttribute("iD",new Sn(o,4)),t.some(c=>c[8])&&r.setAttribute("iT",new Sn(new Float32Array(t.flatMap(c=>c[8]||[0,0,0])),3)),l.frustumCulled=!1,this.set(l,e,t),l}set(e,t,n){let i=this.o||=new St,a=this.G[t];n.forEach((r,o)=>{i.position.set(r[0],r[2],-r[1]),i.rotation.set(0,r[3],r[7]||0,"YXZ"),i.scale.setScalar(r[4]),i.updateMatrix(),e.setMatrixAt(o,i.matrix.multiply(a.m))}),e.instanceMatrix.needsUpdate=!0,e.boundingSphere=null}async add(e){let t=this.V,n=t.models[e];if(n.life)return;await this.shapes();let i=n.more||=await t.o.more(e);n.life=[];for(let a in i.put)for(let r=0;r<3;r++){let o=ni[a]?this.fam(a,i.put[a]):i.put[a],l=o.filter(h=>h[6]===r);if(!l.length)continue;let c=this.inst(a,l);c.userData={who:ni[a]&&l.map(h=>ni[a][o.indexOf(h)]),grp:"d"+(r+1),deck:r,part:"a:"+a,zone:0},n.life.push(c),n.root.add(c)}for(let a in $f){let r=this.inst(a,this.fam(a,$f[a].map(o=>[o[0],o[1],i.ext[0][2],o[2],1,1])),1);r.userData={who:ni[a],grp:"ext",deck:-1,part:"a:"+a,zone:0},n.life.push(r),n.root.add(r)}n.solid||(n.solid=1,i.box.forEach((a,r)=>n.nav.obst[r].push(...a))),this.walker(),t.vis(),t.dirty=1}walker(){let e=this.V;if(e.walker)return;let t=new pt,n={};for(let[i,a,r,o,l,c]of[["b","walker",0,0,0,1],["a0","arm",0,1.34,-.19,-1],["a1","arm",0,1.34,.19,1],["f0","foot",-.02,.4,-.085,1],["f1","foot",-.02,.4,.085,1]]){let h=this.inst(a,[[0,0,0,0,1,1]]),d=new pt;d.position.set(r,o,l),d.scale.z=c===-1&&a==="arm"?1:a==="arm"?-1:1,d.add(h),t.add(d),n[i]=d,h.material=h.material.clone(),h.material.uniforms={...e.u,t:this.t},h.material.side=Tt,h.raycast=()=>{},(n.all||=[]).push(h)}t.visible=!1,e.scene.add(t),e.walker={G:t,pose:i=>{t.visible=i.visible,i.visible&&(i.visible=!1)}},this.after=()=>{let i=e.fig,a=e.st||0,r=Math.abs(e.vf||0)+Math.abs(e.vs||0);if(t.visible){t.position.copy(i.position),t.rotation.copy(i.rotation),n.a0.rotation.z=a*.5,n.a1.rotation.z=-a*.5,n.f0.rotation.z=-a*.55,n.f1.rotation.z=a*.55;for(let o of n.all){let l=o.geometry.attributes.iD;l.array[0]=.32,l.array[1]=e.outside?1:0,l.needsUpdate=!0}}}}place(){this.after?.()}vis(e,t){let n=this.V,i=n.m;for(let a of i.list)a.userData.part==="scale"&&i.life&&(a.visible=!1);for(let a of i.life||[]){let r=a.userData.deck;a.visible=n.mode==="story"?!1:e==="cut"?r>=0:e==="out"?r<0:r<0?n.outside:n.outside?r===1&&!a.userData.who:r===t}}};var Hn=-.88,Ma=[.52,.6,.62];var qv={a:null,b:[1.5,.95,.55],c:[.62,1.1,.6],d:[1.9,.75,.5],e:[.75,.7,.62],f:[1.55,1.35,.95]},Zf={1:{point:[[-3.4,-24.6,-.25,1,"d"],[4.7,-18.6,2.5,.98,"f"],[.6,-21.4,-.75,1,"e"]],cower:[[-1.75,-24.95,2.95,1,"b"]],grab:[[2.2,-24.2,.1,1,"c"],[3.55,-24.05,3.24,1.02,"a"]],carry:[[6.6,-20.2,-.7,1,"e"],[-6.4,-20.6,3.5,1.02,"b"]],ward:[[-4.6,-19.5,3.6,.97,"f"]]},2:{strike:[[-3.5,-24.4,-.1,1.02,"d"],[3.6,-22.2,2.9,1,"e"]],ward:[[-2.1,-24.5,3.05,1,"b"],[2.1,-21.9,-.25,1,"f"]],grab:[[-6.2,-20.6,.35,1,"a"],[-4.95,-21.1,3.5,1,"c"]],carry:[[5.6,-24.9,-.75,1,"c"],[.2,-19.2,-2.4,.98,"b"]],cower:[[6.3,-18.9,-1.2,1,"a"]],point:[[.7,-25.2,-.2,1,"e"]]}};function Qf(s,e){let t=[],n=[];for(let i in Zf[e]){let a=Zf[e][i],r=s.inst(i,a.map(o=>[o[0],o[1],Hn,o[2],o[3],1,0,0,qv[o[4]]]),1);r.userData={who:a.map(()=>"folk")},t.push(r),n.push(...a)}return{I:t,sh:Xv(n.map(i=>[i[0],i[1],a=>1]))}}function Xv(s){let e=new Tn(1,1).rotateX(-Math.PI/2),t=new pi(e,new xt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float a=smoothstep(1.,.15,length(u));gl_FragColor=vec4(.05,.035,.02,a*.62);}"}),s.length),n=new St,i=Math.atan2(-Ma[2],-Ma[0]);return s.forEach(([a,r],o)=>{n.position.set(a+Math.cos(i)*.55,Hn+.02,-r+Math.sin(i)*.55),n.rotation.y=-i,n.scale.set(2.1,1,.95),n.updateMatrix(),t.setMatrixAt(o,n.matrix)}),t.frustumCulled=!1,t.renderOrder=1,t}function ep(s){let e=s.V,t=new pt,n=[],i=[],a=7,r=()=>(a=Math.sin(a*91.7+1.3)*4375.85,a-=Math.floor(a)),o=[.36,.245,.15],l=[.035,.025,.018],c=[.17,.105,.06],h=[.4,.19,.1],d=(C,k,N,B,L,H=0,X=1)=>{C.rotateY(H),C.translate(N,B,L),n.push([C.index?C.toNonIndexed():C,k.map(q=>q*X)])},f=(C,k,N,B=0)=>{let L=new qt(C,k,N,B?6:1,B?4:1,B?6:1),H=L.attributes.position;if(B)for(let X=0;X<H.count;X++){let q=H.getX(X),se=H.getY(X),j=H.getZ(X),$=se/k+.5,ee=1-.045*$;H.setXYZ(X,q*ee+Math.sin(se*2.1+j*1.7)*B,se+($>.9?Math.sin(q*1.3+j*2.2)*B*1.3:0),j*ee+Math.sin(se*1.9+q*1.4)*B)}return L.computeVertexNormals(),L},u=[[-8.6,13.5,6.4,3.1,5,.18],[-1.2,11.2,5.6,2.8,4.6,-.06],[7.4,13.2,6.8,3.3,5.2,-.22],[-16,7,7.2,3.4,5.6,.3],[15.5,7.5,6.2,2.9,5.2,-.35],[3.2,2.6,7.6,4.6,5.4,.1],[-7.2,3.2,6,3,5,-.1]];for(let[C,k,N,B,L,H]of u){let X=Math.cos(H),q=Math.sin(H),se=(Ce,K)=>[C+Ce*X+K*q,k-Ce*q+K*X],j=.88+r()*.3;d(f(N,B,L,.05),o,C,Hn+B/2,k,H,j);for(let[Ce,K,ue,we]of[[0,L/2-.16,N-.1,.3],[0,-L/2+.16,N-.1,.3],[N/2-.18,0,.3,L-.2],[-N/2+.18,0,.3,L-.2]]){let[Ne,Me]=se(Ce*.955,K*.955);d(f(ue*.955,.36,we),o,Ne,Hn+B+.14,Me,H,j*1.05)}let $=(r()-.5)*N*.4,ee=(Ce,K,ue,we,Ne,Me,Be=.1)=>{let[ct,Ge]=se(Ce,K);d(f(ue,we,Be),Me,ct,Ne,Ge,H)};ee($,L/2+0,.98,1.85,Hn+.92,l,.14),ee($,L/2+.05,1.3,.16,Hn+1.92,c,.18),ee($+($>0?-1.9:1.9),L/2-.02,.55,.5,Hn+B*.62,l,.12);for(let Ce=0;Ce<7;Ce++){let[K,ue]=se((Ce/6-.5)*N*.82,L/2+.08),we=new On(.075,.085,.62,7);we.rotateX(Math.PI/2),d(we,c,K,Hn+B-.32,ue,H)}let Ae=[];for(let[Ce,K]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[ue,we]=se(Ce*N/2,K*L/2);Ae.push([ue,we],[ue-Ma[0]/Ma[1]*B,we-Ma[2]/Ma[1]*B])}i.push(jv(Ae))}let g=(C,k,N,B)=>{let L=new ds([[0,0],[.15,.01],[.25,.16],[.29,.34],[.23,.52],[.12,.62],[.11,.7],[.15,.74],[.1,.74]].map(H=>new oe(H[0]*N,H[1]*N)),14);B&&(L.rotateZ(1.5),L.translate(.3*N,.24*N,0)),d(L,h,C,Hn,k,B||0,.8+r()*.5)};for(let C of[[-5.1,16.6,1],[-5.7,16.9,1.2],[1.9,14.3,1.1],[2.5,14,.9],[4.6,23.2,1,2.4],[-.6,22.7,.9,.7],[-7.4,22.6,1.1,4],[10.4,16.6,1.2]])g(...C);for(let C=0;C<26;C++){let k=-11.5+r()*23,N=15.8+r()*11,B=.12+r()*.3;(r()>.55||Math.abs(k)>7)&&d(f(B*1.5,B,B),[.22,.185,.145],k,Hn+B*.3,N,r()*6)}let x=0;for(let[C]of n)x+=C.attributes.position.count;let m=new Float32Array(x*3),p=new Float32Array(x*3),b=new Float32Array(x*3),M=0;for(let[C,k]of n){let N=C.attributes.position.count;m.set(C.attributes.position.array,M*3),p.set(C.attributes.normal.array,M*3);for(let B=M;B<M+N;B++)b.set(k,B*3);M+=N}let v=new lt;v.setAttribute("position",new ht(m,3)),v.setAttribute("normal",new ht(p,3)),v.setAttribute("c",new ht(b,3)),v.computeBoundingSphere();let S=new Ze(v,new xt({uniforms:e.u,vertexShader:"attribute vec3 c;varying vec3 vP,vN,vC;void main(){vC=c;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 L,amb,fogC;uniform float fogD;varying vec3 vP,vN,vC;float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 n=normalize(vN);float ds=length(cameraPosition-vP);vec2 q=abs(n.y)>.6?vP.xz:vec2(vP.x+vP.z*.7,vP.y);float t=vn(q*vec2(1.3,1.7))*.5+vn(q*vec2(6.,9.))*.3+vn(q*vec2(26.,34.))*.2;float br=smoothstep(.0,.10,fract(vP.y*4.2+vn(q*2.)*.35))*.10;vec3 a=vC*(.62+.72*t+br);a*=mix(.62,1.,smoothstep(-.9,.1,vP.y));vec3 c=a*(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.75+mix(vec3(.25,.21,.17),vec3(.42,.52,.66),n.y*.5+.5)*.85)*amb;c=mix(c,fogC,1.-exp(-pow(ds*fogD*1.2,1.6)));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));S.userData={part:"a:town"},t.add(S);let T=i.flat(),y=new lt;y.setAttribute("position",new je(T,3));let w=new Ze(y,new sn({color:854278,transparent:!0,opacity:.5,depthWrite:!1,side:Tt,toneMapped:!1,stencilWrite:!1}));w.renderOrder=1,t.add(w);let P=new pt;for(let[C,k,N,B]of[[7,.3,13.6,1.8],[5.4,.8,14,1.25],[8.9,.5,13,1.5]]){let L=new pt,H=s.fire(L,1);B<1.8?H.visible=!1:H.scale.set(1.5,.8,1),L.position.set(C,k,N),L.scale.set(B,B*1.1,B),P.add(L)}return t.add(P),{G:t,fire:P,tap:[S]}}function jv(s){s=s.slice().sort((a,r)=>a[0]-r[0]||a[1]-r[1]);let e=(a,r,o)=>(r[0]-a[0])*(o[1]-a[1])-(r[1]-a[1])*(o[0]-a[0]),t=a=>{let r=[];for(let o of a){for(;r.length>1&&e(r[r.length-2],r[r.length-1],o)<=0;)r.pop();r.push(o)}return r.pop(),r},n=t(s).concat(t(s.slice().reverse())),i=[];for(let a=1;a<n.length-1;a++)for(let r of[n[0],n[a],n[a+1]])i.push(r[0],Hn+.012,r[1]);return i}var Kv=`vec3 wv(vec2 p,float t,float a){ float h=0.,x=0.,z=0.; vec2 d; float f,q,s;
  #define W(D,F,A,S) d=normalize(D);f=F;q=A*a;s=dot(d,p)*f+t*S;h+=q*sin(s);x+=q*f*d.x*cos(s);z+=q*f*d.y*cos(s);
  W(vec2(1.,.25),.055,.85,.62) W(vec2(.7,-.6),.10,.42,.9) W(vec2(-.35,1.),.21,.20,1.3) W(vec2(.9,.8),.42,.09,1.9) return vec3(h,x,z); }`,Kl="float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}",bd=[.5,.62,.76],Dr=-.88,Jv={why:{none:1,land:0,water:-9,storm:.3,sun:[.98,.92,.86],cam:[.34,1.38,22,0,-.1,22],tall:[.26,1.31,18.5,.3,-.5,22],door:0,town:1},noah:{none:1,land:0,water:-9,storm:.1,sun:[1,.97,.92],cam:[.1,1.5,14,.2,1.2,24],tall:[.08,1.47,14.5,.25,.4,24],door:0,fam:"all"},viol:{none:1,land:0,water:-9,storm:.62,sun:[.92,.82,.74],cam:[-.2,1.4,23,.4,.2,21],tall:[-.06,1.35,23,1.9,1.3,21],door:0,town:2},build:{land:0,water:-9,storm:0,sun:[1,1,1],cam:[.62,1.44,104,0,7,0],tall:[1.12,1.38,158,2,-4,0],door:0,people:1},food:{land:0,water:-9,storm:.05,sun:[1,.98,.94],cam:[-.3,1.46,26,-6,2,32],tall:[-.42,1.44,26,-6,2.6,33],door:0,fam:"food"},seven:{land:0,water:-9,storm:.1,sun:[1,.98,.95],cam:[.42,1.3,40,2,1,32],tall:[.5,1.18,34,5.4,-.4,33],door:0,herd:1,fam:"seven"},come:{land:0,water:-9,storm:.12,sun:[1,.98,.95],cam:[.5,1.44,48,0,4,22],tall:[.36,1.36,47,-2.5,1.5,21],door:0,walk:1},rain:{land:0,water:-9,storm:1,sun:[.62,.7,.8],cam:[.62,1.45,96,0,7,0],tall:[1.05,1.36,150,4,-4,0],door:0,rain:1},day:{land:0,water:-9,storm:.9,sun:[.7,.77,.86],cam:[.4,1.42,30,0,4,20],tall:[.34,1.36,32,-.6,2.2,20],door:0,rain:.8,fam:"ramp"},shut:{land:0,water:-.72,storm:.9,sun:[.72,.78,.86],cam:[.42,1.46,25,0,6,11],tall:[.3,1.45,27,0,4.6,11],door:1,rain:.8},lift:{land:14,water:6.2,storm:1,sun:[.6,.68,.79],cam:[.55,1.5,104,0,8,0],tall:[.98,1.42,150,4,-2,0],door:1,rain:1,sea:1},cover:{land:150,water:6.2,storm:.95,sun:[.6,.69,.8],cam:[.9,1.36,190,0,4,0],tall:[1.1,1.33,190,0,-6,0],door:1,rain:.55,sea:1.25},left:{land:150,water:6.2,storm:.72,sun:[.7,.76,.84],cam:[-1.1,1.22,300,0,0,0],tall:[-1.05,1.16,320,0,-20,0],door:1,sea:.9},wind:{land:150,water:6.2,storm:.18,sun:[.98,.98,1],cam:[-.5,1.46,120,0,7,0],tall:[1.14,1.41,156,3,-2,0],door:1,sea:.8},rest:{mount:1,pk:0,water:-.35,storm:.15,sun:[1,.98,.95],cam:[.75,1.4,130,0,4,0],tall:[1,1.36,165,0,-6,0],door:1,sea:.42},tops:{mount:1,water:-4,storm:.1,sun:[1,.97,.93],cam:[.4,1.44,210,0,18,0],tall:[.42,1.45,215,0,14,0],door:1,sea:.3},raven:{mount:1,water:-11,storm:.1,sun:[1,.98,.95],cam:[.4,1.56,15,28.6,11.6,12],tall:[.3,1.56,15,29.6,11.7,12],door:1,sea:.3,win:1,bird:"raven"},dove1:{mount:1,water:-13,storm:.1,sun:[1,.97,.93],cam:[.18,1.52,10,30,10.4,12],tall:[.16,1.52,11,29.9,9.9,12],door:1,sea:.3,win:1,bird:"dove1"},dove:{mount:1,water:-34,storm:.05,sun:[1.12,.84,.62],fog:[.74,.56,.42],cam:[.3,1.5,14,28,10.4,12],tall:[.22,1.52,13.5,29,9.9,12],door:1,sea:.2,win:1,bird:"dove",gn:.55},dove3:{mount:1,water:-60,storm:0,sun:[1.02,1,.97],cam:[.8,1.42,40,26,8,12],tall:[.98,1.42,38,27,6,12],door:1,win:1,gn:.8},dry:{mount:1,water:-80,storm:0,sun:[1.03,1,.96],cam:[.34,.9,52,16,7,0],tall:[.62,.8,50,16,4,0],door:1,gn:.85,open:1,fam:"deck"},call:{mount:1,water:-80,storm:0,sun:[1,1,.98],cam:[.62,1.42,84,0,5,4],tall:[.95,1.36,118,2,-4,4],door:1,gn:1,ramp:1},out:{mount:1,water:-80,storm:0,sun:[1,1,1],cam:[.5,1.4,58,0,3,18],tall:[.42,1.36,57,1.6,4,18],door:0,walk:-1,gn:1,fam:"off"},altar:{mount:1,water:-80,storm:.06,sun:[1.02,.98,.92],cam:[.34,1.42,24,10,2.4,28],tall:[.3,1.38,25,10,1.4,28],door:0,gn:1,ramp:1,fam:"altar",altar:1},bless:{mount:1,water:-80,storm:0,sun:[1.03,1,.95],cam:[.72,1.44,26,12,2,27],tall:[.8,1.4,27,12,.8,27],door:0,gn:1,ramp:1,fam:"group"},bow:{mount:1,water:-80,storm:.42,sun:[1,.98,.94],cam:[.42,1.49,42,17,9,24],tall:[.4,1.5,43,18.5,7.4,24],door:0,gn:1,ramp:1,fam:"bow",bow:1}},Yv={all:{wife2:[[-3.25,-23,-1.15],[3.7,-22.9,-2.05]],son:[[-2.35,-23.4,-1.25],[.95,-24,-1.72],[2.8,-23.3,-1.95]],noah:[[-1,-24.3,-1.45]],wife:[[-.05,-24.2,-1.55],[1.85,-23.7,-1.85]]},food:{noah:[[-6.6,-34.7,-2.24]],wife:[[-7.5,-33.4,-1.74],[-4,-35.7,-2.24]],son:[[-9.1,-33.5,-1.74],[-4.9,-34.5,-2.24],[-2.5,-35.4,-2.24]],wife2:[[-9.8,-32,-1.74],[-1.7,-36.7,-2.24]]},seven:{noah:[[3.9,-29.4,-1.3]],wife:[[4.9,-28.8,-1.4],[10.4,-28.7,-1.7]],son:[[6.6,-29.2,-1.5],[9.4,-29.1,-1.5],[12.4,-29.3,-1.8]],wife2:[[7.5,-28.5,-1.6],[13.4,-28.8,-1.9]]},deck:{noah:[[21.6,-.9,-1.4]],wife:[[20.6,-.4,-1.2],[15.2,-.2,-1.9]],son:[[18.3,-.9,-1.5],[14.3,-.8,-1.4],[10.6,-.7,-1.1]],wife2:[[17.4,-.2,-1.2],[11.6,-.1,-1.8]]},ramp:{noah:[[-.7,-14.4,1.57]],wife:[[.7,-15.2,1.57],[.75,-24.6,1.57]],son:[[-.7,-18.4,1.5],[-.75,-21.6,1.6],[-.7,-24.9,1.55]],wife2:[[.7,-18.7,1.6],[.7,-21.9,1.5]]},off:{noah:[[9.5,-29.1,-1.4]],wife:[[10.8,-28.1,-1.4],[15.9,-25.6,-1.4]],son:[[12.4,-28,-1.4],[14.8,-26.7,-1.4],[17.4,-25.7,-1.4]],wife2:[[13.4,-26.8,-1.4],[18.4,-24.7,-1.4]]},altar:{noah:[[10.7,-30.8,1.87]],wife:[[7.7,-30.3,.62],[13.7,-27.4,-2.84]],wife2:[[6.2,-29.9,.32],[15.2,-27.9,-3.01]],son:[[5.2,-31.1,.49],[12.7,-28.5,-3.1],[16.1,-26.8,-2.86]]},bow:{noah:[[23.6,-38.2,1.9]],wife:[[25,-37.9,2],[28.3,-36.6,2.2]],son:[[21.6,-37.6,1.7],[26.8,-37.6,2.1],[19.8,-36.4,1.6]],wife2:[[18,-35.4,1.5],[30.4,-36,2.2]]},group:{noah:[[12.4,-27.4,-1.02]],wife:[[13,-26,-1.02],[14.9,-23.8,-1.02]],son:[[11,-28.1,-.52],[14.4,-25.3,-1.02],[10.3,-29.5,-.52]],wife2:[[8.9,-30.1,-.52],[16.3,-23.2,-1.02]]}},$v=[["sheep",0],["sheep",3.2],["camel",7.5],["goat",11.6],["ox",15],["ox",19],["elephant",25],["donkey",31],["lion",35],["stag",39],["goat",42.4]],Jl=class{constructor(e,t){this.V=e,this.L=t,this.t=0,this.v={land:0,water:-9,storm:0,sun:[1,1,1],door:0,rain:0,sea:0,pk:1,fog:[...bd]},e.x.push(this)}on(e,t){let n=this.V,i=Jv[e];if(!i)return;this.sea||this.make(),n.mode!=="story"&&(n.setMode("story"),t=1,this.fresh=1),this.k=e,this.s=i,n.far=420,this.low=void 0,this.split();let a=!!i.mount;(a!==!!this.mt||t)&&(this.mt=a,t=1);let r=n.asp<.8?i.tall:i.cam;if(Object.assign(n.orbT,{th:r[0],ph:r[1],r:r[2]}),n.orbT.t.set(r[3],r[4],r[5]),(this.fresh||a&&t)&&(Object.assign(n.orb,{th:r[0]+.18,ph:r[1],r:r[2]*1.12}),n.orb.t.copy(n.orbT.t)),this.fresh=0,t){let o=this.v;o.land=i.land||0,o.water=i.water,o.storm=i.storm,o.sun=[...i.sun],o.door=i.door,o.rain=i.rain||0,o.sea=i.sea||0,o.pk=i.pk??1,o.fog=[...i.fog||bd]}this.groups(),n.vis(),this.apply(),n.dirty=1}off(){let e=this.V;if(!this.s)return;this.s=null,e.eo=e.ei=e.fog=e.far=e.low=void 0,e.u.flat_.value=0,e.u.storm.value=0,e.u.amb.value.setRGB(1,1,1),e.u.fogC.value.setRGB(.5,.62,.76);for(let n of[this.sea,this.rainM,this.mtn,this.dove,this.raven,this.altar,this.bow,...this.par||[],...this.herd||[],...this.fams||[],...this.set_||[]])n&&(n.visible=!1);e.hills.forEach(n=>{n.visible=!0,n.position.y=0,n.updateMatrix()});let t=e.m;for(let n of Object.values(e.models))n.root.position.set(0,0,0),n.root.rotation.set(0,0,0),n.root.updateMatrixWorld(!0),n.ground.position.set(0,-.9,0),n.ground.quaternion.identity(),n.ground.updateMatrixWorld(!0),n.leaf?.forEach(i=>{i.p.rotation.y=0,i.p.updateMatrixWorld(!0)});e.vis(),e.dirty=1}split(){let e=this.V.m;if(!e.leaf){e.leaf=[-1,1].map(t=>{let n=new pt;return n.position.set(t*2.41,0,11.6),e.root.add(n),{p:n,s:t}});for(let t of e.list)if(t.userData.part==="hull"&&Math.abs(t.userData.zone)<1){let n=t.geometry.attributes.position,i=t.geometry.attributes.color,a=new U,r=[],o=[];for(let c=0;c<n.count;c++){a.fromBufferAttribute(n,c).applyMatrix4(t.matrix);let h=Math.abs(a.x);a.z<10.9||a.y<3.9||a.y>8.9||(h>2.3&&h<5.4?r.push(c):h>=5.6&&h<9&&o.push(i.getX(c)))}if(!o.length)continue;o.sort((c,h)=>c-h);let l=o[o.length>>1];for(let c of r)l/Math.max(i.getX(c),.02)>1&&i.setXYZ(c,l,l*.97,l*.94);i.needsUpdate=!0}for(let t of[...e.list]){if(t.userData.part!=="door"||t.userData.grp!=="ext")continue;let n=t.geometry,i=n.index.array,a=n.attributes.position,r=new U,o=new Float32Array(a.count),l=new Float32Array(a.count);for(let h=0;h<a.count;h++)r.fromBufferAttribute(a,h).applyMatrix4(t.matrix),o[h]=r.x,l[h]=r.z;let c=[[],[],[]];for(let h=0;h<i.length;h+=3){let d=(o[i[h]]+o[i[h+1]]+o[i[h+2]])/3,f=(l[i[h]]+l[i[h+1]]+l[i[h+2]])/3,u=Math.abs(d)>2.55&&f>11.5?d<0?0:1:2;c[u].push(i[h],i[h+1],i[h+2])}n.setIndex(c[2]),[0,1].forEach(h=>{if(!c[h].length)return;let d=new lt;for(let x in n.attributes)d.setAttribute(x,n.attributes[x]);let f=new Float32Array(a.count*4).fill(this.lit||=.66);d.setAttribute("color",new ht(f,4)),d.setIndex(c[h]);let u=new Ze(d,t.material.clone());u.material.uniforms=t.material.uniforms,u.material.side=Tt,d.computeBoundingSphere(),u.userData={...t.userData,part:"door"};let g=e.leaf[h].p;u.applyMatrix4(new Ke().makeTranslation(-g.position.x,0,-g.position.z).multiply(t.matrix)),g.add(u),e.list.push(u)})}e.root.updateMatrixWorld(!0)}}make(){let e=this.V,t=e.u,n=this.T={t:{value:0},sea:{value:0},rain:{value:0},hull:{value:new oe(69,11.6)},near:{value:1}},i=this.disc(96,90,890);this.sea=new Ze(i,new xt({transparent:!0,uniforms:{...t,...n,nmap:{value:e.t("ground_n")}},vertexShader:`uniform float t,sea; varying vec3 vP; varying vec2 vS; ${Kv} void main(){ vec4 w=modelMatrix*vec4(position,1.); float f=smoothstep(330.,50.,length(w.xz)); vec3 q=wv(w.xz,t,sea*f); w.y+=q.x; vP=w.xyz; vS=q.yz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform vec3 L,fogC,amb; uniform vec2 hull; uniform float t,sea,storm,fogD,rain,near; uniform sampler2D nmap; varying vec3 vP; varying vec2 vS; ${Kl}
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
      }`})),this.sea.frustumCulled=!1;let a=5200,r=new Float32Array(a*6),o=new Float32Array(a*2);for(let c=0;c<a;c++){let h=Math.random(),d=Math.random(),f=Math.random();r.set([h,d,f,h,d,f],c*6),o[c*2+1]=1}let l=new lt;l.setAttribute("position",new ht(r,3)),l.setAttribute("e",new ht(o,1)),this.rainM=new os(l,new xt({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:"attribute float e; uniform float t; varying float a; void main(){ float k=position.x>.55?1.:3.4; vec3 B=vec3(34.,26.,34.)*k; vec3 p=position*B; p.y-=t*(24.+8.*position.z); p.x+=t*3.2; vec3 c=cameraPosition; p=mod(p-c+B*.5,B)-B*.5+c; p+=e*vec3(-.13,1.,0.)*.95*k*.8; vec4 v=viewMatrix*vec4(p,1.); a=(.30-.18*e)*smoothstep(1.2,5.,-v.z)*(k>2.?.95:1.); gl_Position=projectionMatrix*v; }",fragmentShader:"uniform float rain; varying float a; void main(){ gl_FragColor=vec4(.80,.86,.92,a*rain); }"})),this.rainM.frustumCulled=!1,this.rainM.renderOrder=5,e.scene.add(this.sea,this.rainM)}disc(e,t,n){let i=[],a=[];for(let o=0;o<=t;o++){let l=n*Math.pow(o/t,2.1);for(let c=0;c<=e;c++){let h=c/e*Math.PI*2;i.push(Math.cos(h)*l,0,Math.sin(h)*l)}}for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=o*(e+1)+l;a.push(c,c+1,c+e+1,c+1,c+e+2,c+e+1)}let r=new lt;return r.setAttribute("position",new je(i,3)),r.setIndex(a),r}mountain(){if(this.mtn)return;let e=this.V,t=(h,d)=>{let f=Math.sin(h*127.1+d*311.7)*43758.5453;return f-Math.floor(f)},n=(h,d)=>{let f=Math.floor(h),u=Math.floor(d),g=h-f,x=d-u,m=g*g*(3-2*g),p=x*x*(3-2*x);return(t(f,u)*(1-m)+t(f+1,u)*m)*(1-p)+(t(f,u+1)*(1-m)+t(f+1,u+1)*m)*p},i=(h,d)=>{let f=0,u=.5,g=1,x=1;for(let m=0;m<6;m++){let p=1-Math.abs(n(h*g+7.3*m,d*g+3.1*m)*2-1);p*=p*x,x=Math.min(1,p*1.8),f+=p*u,u*=.5,g*=2.07}return f},a=(h,d)=>{let f=Math.max(Math.abs(h)/82,Math.abs(d-6)/38),u=Math.min(1,Math.max(0,(f-.92)/1.5)),g=u*u*(3-2*u),x=Math.hypot(h,d),m=-Math.max(0,x-70)*.3+(i(h/170+3.1,d/170+8.4)-.5)*(44+x*.1),p=(b,M,v,S)=>S*Math.exp(-((h-b)**2+(d-M)**2)/(v*v));return m+=p(-150,-330,190,175)+p(270,-420,170,150)+p(420,80,150,80)+p(-430,60,170,95),(-.95+(n(h/6,d/6)-.5)*.35*Math.min(1,Math.max(0,(Math.abs(d)-13)/6+(Math.abs(h)>72?1:0))))*(1-g)+m*g},r=190,o=620,l=new Tn(2,2,r,r);l.rotateX(-Math.PI/2);let c=l.attributes.position;for(let h=0;h<c.count;h++){let d=g=>Math.sign(g)*(Math.abs(g)*.22+Math.abs(g)**2.2*.78)*o,f=d(c.getX(h)),u=d(c.getZ(h));c.setXYZ(h,f,a(f,u),u)}l.computeVertexNormals(),this.H=a,this.mtn=new Ze(l,new xt({uniforms:{...e.u,map:{value:e.t("ground",!0)},nmap:{value:e.t("ground_n")},wet:this.T.wet={value:-99},gn:this.T.gn={value:0},pk:this.T.pk={value:1}},vertexShader:"uniform float pk;varying vec3 vP,vN;void main(){vP=position;vP.y=mix(min(vP.y,-1.),vP.y,pk);vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`uniform sampler2D map,nmap; uniform vec3 L,fogC,amb; uniform float fogD,wet,gn; varying vec3 vP,vN; ${Kl} void main(){ vec3 g=normalize(vN),V=cameraPosition-vP; float ds=length(V); vec3 w=pow(abs(g),vec3(4.)); w/=w.x+w.y+w.z; vec3 q=vP/11.; vec3 a=texture2D(map,q.xz).rgb*w.y+texture2D(map,q.zy).rgb*w.x+texture2D(map,q.xy).rgb*w.z; q=vP/71.; vec3 b=texture2D(map,q.xz).rgb*w.y+texture2D(map,q.zy).rgb*w.x+texture2D(map,q.xy).rgb*w.z; vec3 r=(texture2D(nmap,vP.xz/11.).xyz*w.y+texture2D(nmap,vP.zy/11.).xyz*w.x+texture2D(nmap,vP.xy/11.).xyz*w.z)*2.-1.; vec3 n=normalize(g+vec3(r.x,0.,-r.y)*.9*smoothstep(400.,10.,ds));
        float s=smoothstep(.62,.88,g.y); float lum=dot(a,vec3(.33))*(.80+.85*dot(b,vec3(.33))); vec3 c=mix(vec3(.62,.56,.50),vec3(.70,.60,.44),s)*lum*1.35; float gr=smoothstep(.70,.92,g.y)*smoothstep(.42,.62,vn(vP.xz*.05)+.25*vn(vP.xz*.4)); c=mix(c,vec3(.27,.31,.15)*lum*2.1,gr*.6*gn*smoothstep(-30.,-5.,vP.y)); float band=.5+.5*sin(vP.y*.55+vn(vP.xz*.03)*6.); c*=mix(1.,.82+.3*band,1.-s); c=mix(c,c*vec3(.50,.47,.45),smoothstep(wet+3.5,wet,vP.y)); c=mix(c,vec3(.86,.89,.93),smoothstep(88.,112.,vP.y+26.*vn(vP.xz*.045))*smoothstep(.45,.75,g.y));
        vec2 e=abs(vP.xz)-vec2(66.,9.5); float dh=length(max(e,0.))+min(max(e.x,e.y),0.); float ao=mix(.28,1.,smoothstep(-1.,7.,dh)); vec2 sh=vP.xz+L.xz/L.y*7.; e=abs(sh)-vec2(66.,10.); float d2=length(max(e,0.))+min(max(e.x,e.y),0.); float sd=smoothstep(-2.,3.5,d2); if(vP.y<-6.) sd=1.;
        c*=(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.9*sd+mix(vec3(.25,.21,.17),vec3(.42,.52,.66),n.y*.5+.5)*.8*ao)*amb; c=mix(c,fogC,1.-exp(-pow(ds*fogD*.95,1.7))); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.mtn.frustumCulled=!1,e.scene.add(this.mtn)}taps(){return this.s?[...this.fams||[],...this.folk||[],...this.s.town&&this.town||[]]:[]}groups(){let e=this.s,t=this.L,n=this.V;if(e.mount&&this.mountain(),!!t?.G){if((e.walk||e.bird)&&!this.par){this.par=[];let i={};$v.forEach(([o,l])=>{for(let c of[-1,1]){let h=c>0&&o==="lion"?"lioness":c>0&&o==="stag"?"doe":o;(i[h]||=[]).push([l,c])}});for(let o in i){let l=t.inst(o,i[o].map(()=>[0,0,-50,0,1,1]),1,{elephant:3,camel:3.8,ox:4.4}[o]||6.2);l.userData={rows:i[o],n:o},this.par.push(l),this.V.scene.add(l)}let a=this.dove=t.inst("dovefly",[[0,0,0,0,1,1]],1,11);a.geometry.attributes.iD.array[2]=-1,a.visible=!1,this.V.scene.add(a);let r=this.fly=t.inst("dovefly",Array.from({length:6},()=>[0,0,0,0,1,1]),1,13);for(let o=0;o<6;o++)r.geometry.attributes.iD.array[o*4+2]=-1;this.V.scene.add(r)}if(this.par?.forEach(i=>i.visible=!!e.walk),this.fly&&(this.fly.visible=!1),this.dove&&(this.dove.visible=e.bird==="dove"||e.bird==="dove1"),e.bird==="raven"&&!this.raven){let i=this.raven=t.inst("dovefly",[[0,0,-50,0,1.35,1]],1,9),a=i.geometry;a.attributes.iD.array[2]=-1;let r=a.attributes.position.count,o=new Float32Array(r*4).fill(.17);for(let l=3;l<o.length;l+=4)o[l]=1;a.setAttribute("color",new ht(o,4)),n.scene.add(i)}if(this.raven&&(this.raven.visible=e.bird==="raven"),e.herd&&!this.herd){let i=Array.from({length:7},(a,r)=>[[-1.6+r*2.5,-31.2,Dr,.1+.06*(r%3),1,1],[-1.4+r*2.5,-32.7,Dr,.05-.05*(r%2),.94,1]]).flat();this.herd=[t.inst("sheep",i,1),t.inst("camel",[[3,-38,Dr,.06,1,1],[7.4,-38.4,Dr,.02,.95,1]],1)],n.scene.add(...this.herd)}if(this.herd?.forEach(i=>i.visible=!!e.herd),e.fam){this.fams||(this.fams=[["noah",1],["wife",2],["son",3],["wife2",2]].map(([r,o])=>{let l=t.inst(r,t.fam(r,Array.from({length:o},()=>[0,0,-50,0,1,1])),1);return l.userData={n:r,who:ni[r]},n.scene.add(l),l}));let i=n.m.nav.out,a=(r,o)=>e.fam==="deck"?n.m.nav.F[2]:e.fam==="ramp"?i.z0+Math.max(0,o-i.y0)/(i.y1-i.y0)*(i.z1-i.z0):e.mount?this.H(r,-o):Dr;for(let r of this.fams){let o=Yv[e.fam][r.userData.n]||[],l=Array.from({length:r.count},(c,h)=>o[h]?[o[h][0],o[h][1],a(o[h][0],o[h][1]),o[h][2],1,1]:[0,0,-60,0,.001,1]);t.set(r,r.userData.n,l)}}if(this.fams?.forEach(i=>i.visible=!!e.fam),e.town)this.people(e.town);else for(let i of this.set_||[])i.visible=!1;e.altar&&!this.altar&&this.mkAltar(),this.altar&&(this.altar.visible=!!e.altar),e.bow&&!this.bow&&this.mkBow(),this.bow&&(this.bow.visible=!!e.bow)}}async people(e){let t=this.V,n=this.L;if(!this.set_){this.set_=[];let a=ep(this);this.town=a.tap,this.set_.push(a.G),this.fireG=a.fire,t.scene.add(a.G),a.G.visible=!1}this.set_[0].visible=!0,this.fireG.visible=e===2,this.set_.forEach(a=>{a.userData.k&&(a.visible=a.userData.k===e)}),this.fk||(this.fk=n.more(t.o.folk).then(()=>{if(!t.dead){this.folk=[];for(let a of[1,2]){let r=Qf(n,a);this.folk.push(...r.I);for(let o of[...r.I,r.sh])o.userData.k=a,o.visible=!1,this.set_.push(o),t.scene.add(o)}}}).catch(a=>{console.error(a),this.fk=0})),await this.fk;let i=this.s?.town;for(let a of this.set_)a.userData.k&&(a.visible=a.userData.k===i);t.dirty=1}mkAltar(){let e=this.V,t=this.altar=new pt,n=(r=>()=>(r=Math.sin(r*91.7+1.3)*4375.85,r-=Math.floor(r)))(3),i=[],a=new xt({uniforms:e.u,vertexShader:"attribute float k;varying vec3 vP,vN;varying float vk;void main(){vk=k;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 L,amb;varying vec3 vP,vN;varying float vk;${Kl}void main(){vec3 n=normalize(vN);vec3 a=vec3(.33,.29,.24)*vk*(.78+.4*vn(vP.xz*9.+vP.y*7.));vec3 c=a*(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.4+mix(vec3(.25,.21,.17),vec3(.42,.52,.66),n.y*.5+.5)*.7)*amb;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});for(let r=0;r<3;r++)for(let o=0;o<4;o++)for(let l=0;l<3;l++){let c=.62+n()*.12,h=.4,d=.62+n()*.14,f=new qt(c,h,d,2,2,2),u=f.attributes.position,g=n()*9;for(let p=0;p<u.count;p++){let b=new U().fromBufferAttribute(u,p),M=1-.1*(Math.abs(b.x)/c*2+Math.abs(b.y)/h*2+Math.abs(b.z)/d*2-1);b.multiplyScalar(M),b.x+=Math.sin(b.y*9+g)*.02,u.setXYZ(p,b.x,b.y,b.z)}let x=f.toNonIndexed();x.rotateY((n()-.5)*.22),x.translate((o-1.5)*.64+(r&1?.08:-.05),.18+r*.37,(l-1)*.64),x.computeVertexNormals(),x.setAttribute("k",new ht(new Float32Array(x.attributes.position.count).fill(.78+n()*.4),1));let m=new Ze(x,a);i.push(m)}t.add(...i),this.smoke=this.fire(t),t.position.set(10,this.H(10,29)-.06,28.6),t.rotation.y=.1,e.scene.add(t)}fire(e,t=0){let n=this.V,i=this.T,a=(o,l,c,h)=>{let d=new Ze(new Tn(o,l).translate(0,l/2,0),new xt({transparent:!0,depthWrite:!1,side:Tt,uniforms:{t:i.t,amb:n.u.amb,dark:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,dark;uniform vec3 amb;varying vec2 u;${Kl}${c}`,...h}));return e.add(d),d};for(let o of[0,1.05,2.1]){let l=a(1.7,1.7,"void main(){vec2 p=vec2(u.x*2.-1.,u.y);float n=vn(vec2(p.x*3.2,p.y*3.-t*2.6))*.6+vn(vec2(p.x*7.,p.y*6.-t*4.4))*.4;float a=smoothstep(.0,.35,1.-abs(p.x)*1.25-p.y*1.05+(n-.5)*.9);vec3 c=mix(vec3(1.,.28,.03),vec3(1.,.82,.38),a*(1.-p.y));gl_FragColor=vec4(c*1.25,a*.62*smoothstep(1.,.75,p.y));}",{blending:gs});l.position.y=1.05,l.rotation.y=o}let r=a(6,26,"void main(){float y=u.y,w=.13+.42*y,x=u.x*2.-1.+sin(y*5.-t*.35)*.10*y-y*.28;float n=vn(vec2(x*3.4,y*8.-t*.75))*.6+vn(vec2(x*8.,y*19.-t*1.3))*.4;float a=smoothstep(w,w*.15,abs(x))*smoothstep(.22,.78,n+.22)*smoothstep(0.,.05,y)*pow(1.-y,1.2)*mix(.85,1.,dark);gl_FragColor=vec4(mix(vec3(.74,.73,.72),vec3(.13,.115,.105),dark)*amb,a);}",{});return r.position.y=1.5,r.renderOrder=4,r}mkBow(){let e=this.V,t=this.bow=new Ze(new us(235,300,160,1,0,Math.PI),new xt({transparent:!0,depthWrite:!1,side:Tt,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){float r=(length(p)-246.)/30.;vec3 c=clamp(vec3(abs(r*4.2-3.6)<1.6?1.-abs(r*4.2-3.6)/1.6:0.,1.-abs(r*4.2-2.2)/1.35,1.-abs(r*4.2-.95)/1.25),0.,1.);c+=vec3(.55,.0,.65)*max(0.,1.-abs(r*4.2-.1)/.7);float a=smoothstep(0.,.16,r)*smoothstep(1.12,.86,r);float in_=smoothstep(-.25,.0,r)*step(r,.02)*.04;gl_FragColor=vec4(mix(vec3(dot(c,vec3(.33))),c,.72)*1.05+.06,a*.46*smoothstep(-5.,60.,p.y)+in_);}"}));t.frustumCulled=!1,t.renderOrder=3,t.scale.setScalar(.2),e.scene.add(t)}vis(){let e=this.V,t=e.m,n=this.s;if(!n||e.mode!=="story")return;let i=n.sea&&!n.mount||n.mount&&!n.walk&&!n.ramp;for(let a of t.list){let r=a.userData;r.part==="ramp"&&(a.visible=!i),r.part==="ground"&&r.grp==="ext"&&(a.visible=!n.mount&&!n.none&&(n.land||0)<100),r.part==="scale"&&(a.visible=!1),n.win&&r.grp==="d3"&&Math.abs(r.zone)<=2&&(a.visible=!0),n.open&&(r.grp==="d3"&&(a.visible=!0),(r.part==="roof"||r.part==="opening")&&(a.visible=!1)),n.none&&r.part!=="ground"&&(a.visible=!1)}for(let a of t.life||[]){let r=a.userData;a.visible=r.deck<0&&n.people&&!n.mount||!!n.win&&r.part==="a:noah"&&r.deck===2||!!n.open&&r.deck===2&&!r.who}}step(e){let t=this.s,n=this.V,i=this.v;if(!t||n.mode!=="story"){t&&n.mode!=="story"&&this.off();return}this.t+=e;let a=Math.min(1,e*1.5),r=(c,h,d=a)=>{i[c]+=(h-i[c])*d},o=Math.min(1,e*.9);r("land",t.land||0,t.land>100?e*.7:o),r("water",t.water,o),r("storm",t.storm),r("rain",t.rain||0),r("sea",t.sea||0,o),r("pk",t.pk??1,e*.55),i.door+=Math.sign(t.door-i.door)*Math.min(Math.abs(t.door-i.door),e*.42);let l=t.fog||bd;for(let c=0;c<3;c++)i.sun[c]+=(t.sun[c]-i.sun[c])*a,i.fog[c]+=(l[c]-i.fog[c])*a;(t.sea||t.rain||t.walk||t.bird||t.altar||t.town===2||Math.abs(i.pk-(t.pk??1))>.002||Math.abs(i.door-t.door)>.001||Math.abs(i.storm-t.storm)>.002||Math.abs(i.water-t.water)>.01)&&(n.dirty=1),this.apply()}apply(){let e=this.V,t=this.v,n=this.s,i=e.m,a=e.u,r=this.T,o=this.t;r.t.value=o,r.sea.value=t.sea,r.rain.value=t.rain,r.hull.value.set(i.nav.HL+.2,i.nav.HB+.3),r.near.value=n.mount||t.water<-.3?0:1,a.storm.value=t.storm,a.amb.value.setRGB(...t.sun);let l=[.215,.25,.285];a.fogC.value.setRGB(...t.fog.map((u,g)=>u+(l[g]-u)*t.storm)),e.eo=1,e.ei=n.open?3.4:void 0,a.flat_.value=n.none?1:0,e.fog=.0011+t.storm*.0012+(t.rain>.3?4e-4:0);let c=n.sea&&!n.mount?Math.min(1,Math.max(0,t.land/12)):0,h=i.root;h.position.y=c*(Math.sin(o*.62)*.55+Math.sin(o*.37)*.3)*t.sea,h.rotation.set(c*Math.sin(o*.47)*.018*t.sea,0,c*Math.sin(o*.39+1)*.01*t.sea),h.updateMatrixWorld(!0);let d=i.ground;d.visible=!n.mount&&t.land<60,d.matrixAutoUpdate=!0,d.position.set(0,-.9-t.land-h.position.y,0),d.rotation.set(-h.rotation.x,0,-h.rotation.z),d.updateMatrixWorld(!0);for(let u of e.hills)u.visible=!n.mount&&t.land<140,u.position.y=-t.land,u.updateMatrixWorld(!0);for(let u of i.list)u.userData.part==="ground"&&t.land>.05&&(u.visible=!1);this.sea.visible=t.water>-8.9&&t.water>-79,this.sea.position.y=t.water,this.sea.updateMatrixWorld(!0),this.rainM.visible=t.rain>.02,this.mtn&&(this.mtn.visible=!!n.mount,r.gn.value=n.gn||0,r.pk.value=t.pk,r.wet.value=Math.max(-34,t.water+1));let f=t.door*t.door*(3-2*t.door);if(i.leaf||this.split(),i.leaf.forEach(u=>{u.p.rotation.y=-u.s*f*Math.PI,u.p.updateMatrixWorld(!0)}),n.walk&&this.par){let u=i.nav.out,g=48,x=[0,0,-u.y0,0];this.L.t.value=o;for(let m of this.par){let p=m.userData.rows.map(([b,M])=>{let v=m.userData.n==="elephant",S=((n.walk>0?-b:b)+o*1.15*1)%g;S<0&&(S+=g);let T=n.walk>0?g-S:S,y=-i.nav.HB+1-T,w=y>u.y0,P=w?Math.min(u.z1,u.z0+(y-u.y0)/(u.y1-u.y0)*(u.z1-u.z0)):u.z0;return[M*(v?1.05:.8)+(w?0:Math.max(0,u.y0-y)*.32+0),y,P,(n.walk>0?1:-1)*Math.PI/2+(w?0:(n.walk>0,.3)),(m.userData.n==="elephant"&&M>0?.9:1)*(T<1.2?.001:1),1,0,w&&y>-i.nav.HB-0?0:w?n.walk>0?.208:-.208:0]});this.L.set(m,m.userData.n,p)}}if(n.bird){this.L.t.value=o;let u=i.nav.win,g=i.nav.HB,x=(u[1][0]+u[1][1])/2;if(n.bird==="dove"){let m=o*.16%1*2*Math.PI,p=29.7+Math.sin(m)*1.5,b=-g-5.2+Math.cos(m)*1.7,M=Math.atan2(-Math.sin(m)*1.7,Math.cos(m)*2.2);this.L.set(this.dove,"dovefly",[[p,b,x+.15+Math.sin(m*2)*.35,M,1.5,1]])}if(n.bird==="raven"){let m=v=>[(e.asp<.8?29.7:27)+Math.sin(v)*1.5,-g-5-Math.cos(v)*1.1,x+3.1+Math.sin(v*2)*.35],p=o*.62,b=m(p),M=m(p+.05);this.L.set(this.raven,"dovefly",[[...b,Math.atan2(M[1]-b[1],M[0]-b[0]),1.7,1]])}if(n.bird==="dove1"){let m=Math.min(1,o*.13%1.25),p=m*m*(3-2*m),b=27.9,M=-g-8.4,v=30.9,S=-g-.75;this.L.set(this.dove,"dovefly",[[b+(v-b)*p,M+(S-M)*p,x-1.6*(1-p)+.1,Math.atan2(S-M,v-b),1.4,1]])}}if(n.bow&&this.bow){let u=e.orb.th,g=e.asp<.8?9:0;this.bow.position.set(-Math.sin(u)*150-Math.cos(u)*g+e.orb.t.x,e.asp<.8?-19:-29,-Math.cos(u)*150+Math.sin(u)*g+e.orb.t.z),this.bow.rotation.set(0,u,0)}n.altar&&this.smoke&&(this.smoke.rotation.y=e.orb.th-this.altar.rotation.y)}},wa=["Before the flood","Into the ark","The flood","The waters go down","After the flood"],Cn=[{k:"why",p:0,t:"Why the flood came",a:"6:5",b:"6:8",q:"6:5",d:["The LORD regretted that He had made man, and He was grieved in His heart (6:6).","He said He would blot out man, beast, crawling creature and bird (6:7).","Noah found favor in the eyes of the LORD (6:8).","<b>New Testament:</b> Jesus said that people were eating and drinking, marrying and giving in marriage, up to the day Noah entered the ark (Matthew 24:38)."],n:"what each person did, what they looked like and where they lived. This place is made up"},{k:"noah",p:0,t:"Noah and his family",a:"6:9",b:"6:10",q:"6:9-6:10",i:1,d:["Noah was righteous and blameless in his generation, and he walked with God (6:9).","His three sons were Shem, Ham and Japheth (6:10). He became their father after he was 500 years old (5:32).","The family was eight people. Genesis brings in the four wives at 6:18 and counts them at 7:13. It doesn\u2019t give their names.","<b>New Testament:</b> Peter calls Noah a preacher of righteousness (2 Peter 2:5)."],n:"the names of the four wives, and what the eight looked like and wore"},{k:"viol",p:0,t:"The earth is full of violence",a:"6:11",b:"6:13",q:"6:11",d:["All living creatures on the earth had corrupted their ways (6:12).","God told Noah that the earth was full of violence because of them, and that He would destroy both them and the earth (6:13).","Genesis says it twice, in 6:11 and 6:13: full of violence."],n:"which acts of violence. Genesis doesn\u2019t list them"},{k:"build",p:0,t:"Build an ark",a:"6:14",b:"6:16",q:"6:14",d:["300 cubits long, 50 wide and 30 high (6:15). With an 18-inch cubit, that is about 137 by 23 by 14 meters.","A roof, walls finished a cubit from the top, a door in the side, and lower, middle and upper decks (6:16).","The word gopher is used only here in the Bible, and no one is sure which tree it was.","The Hebrew word for roof in 6:16 is hard to translate. Some Bibles read it as a window.","<b>New Testament:</b> By faith Noah built an ark to save his family (Hebrews 11:7)."],n:"where Noah built it and how long it took"},{k:"food",p:0,t:"A covenant, the animals and the food",a:"6:17",b:"6:22",q:"6:18",d:["This is the first time the Bible uses the word covenant.","Two of every living creature, male and female, to keep them alive (6:19). They would come to Noah (6:20).","Every kind of food, for the family and for the animals (6:21).","Noah did everything precisely as God had commanded him (6:22)."],n:"what food they took and how they stored it"},{k:"seven",p:1,t:"Seven days to go",a:"7:1",b:"7:5",q:"7:4",w:"7 days before the flood",d:["Seven pairs of every clean animal, and one pair of every unclean animal (7:2). You see seven pairs of sheep and one pair of camels.","Seven pairs of every kind of bird (7:3).","The Hebrew says \u201Cseven, seven\u201D. Most Bibles read it as seven pairs. The KJV has \u201Cby sevens\u201D, and the NET Bible reads it as seven animals.","God found Noah righteous in this generation (7:1), and Noah did all that the LORD commanded (7:5)."],n:"which animals were clean. This ark goes by Leviticus 11 and Deuteronomy 14"},{k:"come",p:1,t:"Two by two",a:"7:6",b:"7:10",q:"7:8-7:9",w:"Noah is 600 years old",d:["Noah entered with his wife, his sons and their wives, to escape the flood (7:7).","After the seven days, the floodwaters came (7:10).","Genesis tells the entry twice, here and in 7:13\u201316. These stops follow the order of the verses."],n:"which animals came, their order, and the ramp"},{k:"rain",p:2,t:"The flood begins",a:"7:11",b:"7:12",q:"7:11",w:"Noah\u2019s year 600, month 2, day 17",d:["The water came from two places: the fountains of the great deep, and the floodgates of the heavens (7:11).","The rain fell for forty days and forty nights (7:12)."],n:"how the fountains looked. Here you see only the rain"},{k:"day",p:2,t:"On that very day",a:"7:13",b:"7:15",q:"7:13-7:14",d:["Eight people: Noah, Shem, Ham, Japheth, Noah\u2019s wife, and the three wives of his sons (7:13).","Every creature with the breath of life came two by two (7:15).","This is the second time Genesis tells the entry. The first is 7:7\u20139.","<b>New Testament:</b> Peter also counts eight people saved through water (1 Peter 3:20)."],w:"The same day",i:1,n:"the names of the four wives"},{k:"shut",p:2,t:"The LORD shuts the door",a:"7:16",q:"7:16",w:"The same day",d:["The animals came in male and female, as God had commanded.","Genesis says the LORD shut him in, not that Noah closed the door."],n:"what the door looked like and how it closed"},{k:"lift",p:2,t:"The ark is lifted",a:"7:17",b:"7:18",q:"7:17",w:"The first 40 days",d:["The waters kept rising, and the ark floated on the surface (7:18)."],n:"how deep the ark sat in the water. Here it is half its height"},{k:"cover",p:2,t:"The mountains are covered",a:"7:19",b:"7:20",q:"7:19",d:["The waters covered the mountaintops to a depth of fifteen cubits (7:20). That is about 7 meters, half the height of the ark."],n:"the size of the waves"},{k:"left",p:2,t:"Only those in the ark remain",a:"7:21",b:"7:24",q:"7:24",w:"150 days",d:["Birds, livestock, animals, every creature that swarms on the earth, and all mankind died (7:21).","This was everything on dry land that had the breath of life (7:22).","Only Noah and those with him in the ark remained (7:23)."],n:"what these days were like inside the ark"},{k:"wind",p:3,t:"God remembers Noah",a:"8:1",b:"8:3",q:"8:1",w:"After 150 days",d:["The springs of the deep and the floodgates of the heavens were closed, and the rain was held back (8:2).","The waters went down steadily (8:3)."],n:"how soon the sky cleared"},{k:"rest",p:3,t:"The ark comes to rest",a:"8:4",q:"8:4",w:"Month 7, day 17",d:["This is five months to the day after the flood began (7:11).","The mountaintops were not visible yet. They appear in the next verse.","Ararat is a mountain region, not one peak."],n:"which mountain it was, and how the ark drifted there"},{k:"tops",p:3,t:"The mountaintops appear",a:"8:5",q:"8:5",w:"Month 10, day 1",d:["The waters kept going down until the tenth month.","This is about two and a half months after the ark came to rest."],n:"how the mountains looked. These peaks are made up"},{k:"raven",p:3,t:"Noah sends out a raven",a:"8:6",b:"8:7",q:"8:6-8:7",w:"40 days later",d:["Noah opened the window he had made in the ark (8:6).","The raven kept flying back and forth until the waters had dried up (8:7)."],n:"where the window was and how big it was"},{k:"dove1",p:3,t:"The dove finds no resting place",a:"8:8",b:"8:9",q:"8:9",d:["Noah sent her to see if the waters had receded (8:8).","He reached out his hand and brought her back inside the ark (8:9)."],n:"how long after the raven this was"},{k:"dove",p:3,t:"The olive leaf",a:"8:10",b:"8:11",q:"8:11",w:"7 days later",d:["This is the dove\u2019s second trip (8:10).","She came back in the evening, which is why the light is low here.","The leaf was freshly plucked, so Noah knew that the waters had receded."],n:"where the olive tree stood"},{k:"dove3",p:3,t:"The dove does not return",a:"8:12",q:"8:12",w:"7 days later",d:["This is the dove\u2019s third trip."],n:"where she went"},{k:"dry",p:3,t:"Noah removes the covering",a:"8:13",q:"8:13",w:"Noah\u2019s year 601, month 1, day 1",d:["The waters had dried up from the earth.","Noah saw that the surface of the ground was dry, but he stayed in the ark until God spoke (8:15).","The Hebrew word for covering is not the word for roof in 6:16."],n:"what the covering was. Here it is the roof"},{k:"call",p:4,t:"God says to come out",a:"8:14",b:"8:17",q:"8:15-8:16",w:"Month 2, day 27",d:["The earth was fully dry (8:14).","This is one year and ten days after the flood began (7:11).","Noah was to bring out all the living creatures, so they could spread out and multiply (8:17)."],n:"how God spoke to Noah"},{k:"out",p:4,t:"Out of the ark",a:"8:18",b:"8:19",q:"8:18-8:19",d:["All eight people came out (8:18).","The animals came out kind by kind (8:19)."],n:"how they got down from the door"},{k:"altar",p:4,t:"Noah builds an altar",a:"8:20",b:"8:22",q:"8:20",d:["He offered some of every kind of clean animal and clean bird. Seven pairs of each had come aboard (7:2\u20133).","The LORD said He would never again curse the ground because of man, or destroy all living creatures as He had done (8:21).","Seedtime and harvest, cold and heat, summer and winter, day and night shall never cease (8:22)."],n:"where the altar stood and what it looked like"},{k:"bless",p:4,t:"God blesses Noah and his sons",a:"9:1",b:"9:7",q:"9:1",d:["Every living creature will fear them (9:2).","Everything that lives and moves is now given for food, as the green plants were (9:3). They must not eat meat with its lifeblood still in it (9:4).","Human life is protected, because God made mankind in His own image (9:5\u20136).","They are told again to be fruitful and multiply (9:7)."],n:"where they were when God said this"},{k:"bow",p:4,t:"The covenant and the rainbow",a:"9:8",b:"9:17",q:"9:13",d:["The covenant is with Noah, his descendants, and every living creature that came out of the ark (9:9\u201310).","Never again will a flood destroy the earth (9:11).","It is for all generations to come (9:12).","When the rainbow appears in the clouds, God will see it and remember the everlasting covenant (9:14\u201316)."],n:"when they first saw it"}],tp=(s,e)=>Cn.findIndex(t=>{let[n,i]=t.a.split(":").map(Number);return n===s&&e>=i&&e<=+(t.b||t.a).split(":")[1]});var Zl=[{k:"rizal",t:"Rizal Monument",p:"Manila, Philippines",h:12.7,w:7,s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Rizal_Monument",d:"Just under the height of the ark."},{k:"quezon",t:"Quezon Memorial Shrine",p:"Quezon City, Philippines",h:66,w:53,s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Quezon_Memorial_Shrine",d:"About half the length of the ark."},{k:"liberty",t:"Statue of Liberty",p:"New York, United States",h:93,w:97,s:"National Park Service",u:"https://www.nps.gov/stli/historyculture/statue-statistics.htm",d:"From the ground to the torch. Shorter than the ark on its end."},{k:"pyramid",t:"Great Pyramid",p:"Giza, Egypt",h:146.6,w:230,s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza",d:"Its height when it was built, a little more than the ark is long."},{k:"eiffel",t:"Eiffel Tower",p:"Paris, France",h:330,w:125,s:"toureiffel.paris",u:"https://www.toureiffel.paris/en/the-monument/key-figures",d:"More than twice the length of the ark."}],Ql=[{k:"bball",t:"Basketball court",p:"Full size",g:[15,28],n:["15 m wide","28 m long"],s:"FIBA",u:"https://venueguide.fiba.basketball/vanue-design",d:"The ark is one and a half courts wide and five courts long."},{k:"pitch",t:"Football field",p:"Soccer, FIFA size",g:[68,105],n:["68 m wide","105 m long"],s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Football_pitch",d:"Three arks side by side almost fill its width. The ark is longer."},{k:"jeep",t:"Jeepneys",p:"A 22-seat one, by the recommended size",g:[6.75,135],n:["12 across","20 end to end"],one:"1.85 m",s:"Transportation Science Society of the Philippines",u:"https://tssp.tripod.com/documents/17th_tssp/bacero.pdf",d:"Twelve fit side by side across the ark, and twenty end to end."},{k:"agustin",t:"San Agustin Church",p:"Manila, Philippines",g:[24.93,67.15],n:["24.9 m wide","67 m long"],s:"Wikipedia",u:"https://en.wikipedia.org/wiki/San_Agustin_Church_(Manila)",d:"A little wider than the ark, and about half as long."},{k:"rizal",t:"Rizal Monument",p:"Manila, Philippines",g:[7,7],n:["About 7 m wide"],s:"our measurement on OpenStreetMap",u:"https://www.openstreetmap.org/copyright",d:"Its base is about a third of the ark\u2019s width."},{k:"quezon",t:"Quezon Memorial Shrine",p:"Quezon City, Philippines",g:[53,45.9],n:["About 53 m a side"],s:"our measurement on OpenStreetMap",u:"https://www.openstreetmap.org/copyright",d:"Each side of its base is a little over twice the ark\u2019s width."},{k:"liberty",t:"Statue of Liberty",p:"New York, United States",g:[97,95],n:["Base about 97 m wide"],s:"our measurement on OpenStreetMap",u:"https://www.openstreetmap.org/copyright",d:"Its star-shaped base is about four arks wide."},{k:"pyramid",t:"Great Pyramid",p:"Giza, Egypt",g:[230.3,230.3],n:["230 m a side"],s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza",d:"About ten arks side by side."},{k:"eiffel",t:"Eiffel Tower",p:"Paris, France",g:[125,125],n:["125 m a side"],s:"toureiffel.paris",u:"https://www.toureiffel.paris/en/the-monument/key-figures",d:"Five and a half arks side by side."}],Yl=22.86,np=137.16,ip=8,Zv=`uniform vec3 L,fogC,col; uniform float fogD,course; varying vec3 vP,vN,vC; float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
void main(){ vec3 n=normalize(vN),V=cameraPosition-vP; float ds=length(V); V/=ds; if(dot(n,V)<0.)n=-n; vec3 a=vC*col; if(course>0.){ float y=vP.y/course, r=floor(y); float x=(abs(n.x)>abs(n.z)?vP.z:vP.x)/course/1.7+r*.5; a*=.80+.30*hs(vec2(floor(x),r)); a*=1.-.35*smoothstep(.12,.0,fract(y))*smoothstep(900.*course/3.,60.*course,ds); }
  vec3 c=a*(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.25+mix(vec3(.30,.25,.19),vec3(.42,.52,.66),n.y*.5+.5)*.72); c=mix(c,fogC,1.-exp(-pow(ds*fogD,1.6))); gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,$l=class{constructor(e){this.V=e,this.g={},e.x.push(this)}mat(e,t=0,n=0){return new xt({side:Tt,uniforms:{...this.V.u,col:{value:new ze(...e)},course:{value:t}},vertexShader:`${n?"attribute vec4 color;":""} varying vec3 vP,vN,vC; void main(){ vC=${n?"color.rgb*color.rgb":"vec3(1.)"}; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Zv})}box(e,t,n,i,a,r,o,l,c=0){let h=new Ze(new qt(n,i,a),t);return h.position.set(r,o+i/2,l),h.rotation.y=c,e.add(h),h}taper(e,t,n,i,a,r,o=4,l=0,c=0,h=Math.PI/4){let d=new Ze(new On(i/Math.SQRT2,n/Math.SQRT2,a,o,1).toNonIndexed(),t);return d.geometry.computeVertexNormals(),d.position.set(l,r+a/2,c),d.rotation.y=h,e.add(d),d}async stat(e){if(!this.S){let i=new wi;i.setMeshoptDecoder(await va());let a=await i.parseAsync(await this.V.o.marks(),"");this.S={},a.scene.traverse(r=>{r.isMesh&&(this.S[r.name]=r)})}let t=this.S[e].clone(),n=new pt;return n.add(t),[n,t]}merge(e){let t=0;e=e.map(([l,c])=>[l.index?l.toNonIndexed():l,c]);for(let[l]of e)t+=l.attributes.position.count;let n=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*4),r=0;for(let[l,c]of e){let h=l.attributes.position.count;n.set(l.attributes.position.array,r*3),i.set(l.attributes.normal.array,r*3);for(let d=r;d<r+h;d++)a.set([Math.sqrt(c[0]),Math.sqrt(c[1]),Math.sqrt(c[2]),1],d*4);r+=h}let o=new lt;return o.setAttribute("position",new ht(n,3)),o.setAttribute("normal",new ht(i,3)),o.setAttribute("color",new ht(a,4)),new Ze(o,this.mat([1,1,1],0,1))}lens(e){let t=this.V,n=t.cam;n.zoom!==e&&(t.orb.r*=e/n.zoom,n.zoom=e,n.near=e>1?40:this.near,t.phm=e>1?.02:void 0,t.minr=void 0,n.updateProjectionMatrix())}async wide(e){let t=this.V,n=Ql.find(H=>H.k===e),i=await this.make(e);for(let H in this.g)this.g[H].visible=H===e;this.near??=t.cam.near,this.m=n,this.w=1,this.end=0,this.shape=t.shape;let a=t.m.root,[r,o]=n.g,l=np/2,c=e==="jeep",h=t.m.ground;h.parent!==t.scene&&t.scene.add(h),h.matrixAutoUpdate=!0,h.position.set(0,-.9,0),h.quaternion.identity(),h.scale.setScalar(3),h.updateMatrixWorld(!0),a.rotation.set(0,0,0),a.position.set(0,0,0),a.updateMatrixWorld(!0);let d=t.cv.clientWidth,f=t.cv.clientHeight,[u,g,x,m]=t.o.room?.()||[110,180,46,46],p=c?l+9:l,b=Math.max(np+(c?9:0),o),M=c?1.85:r,v=4,S;for(let H=0;H<4;H++)S=Math.min((d-x-m)/(M+v+Yl),(f-u-g)/b),v=c?2:16/S;let T=Yl/2+v;i.rotation.y=c?0:Math.PI/2,i.position.set(c?0:l-o/2,-.9,T+M/2),e==="quezon"&&(i.position.x=l-30.6),i.updateMatrixWorld(!0),this.x=i.position.x,this.lens(ip);let y=Math.max(1,1.25/Math.max(t.asp,.3)*.62),w=f/S/(2*Math.tan(21*Math.PI/180))*ip/y;t.minr=420/y,t.far=w*2.2,t.cam.far=w*y*3+1500,t.cam.updateProjectionMatrix(),t.fog=1e-7,Object.assign(t.orbT,{th:Math.PI/2,ph:.02,r:w});let P=(T+M-Yl/2)/2,C=x+(d-x-m)/2,k=u+(f-u-g)/2;t.orbT.t.set(p-b/2-(k-f/2)/S,3,P+(C-d/2)/S),Math.abs(Math.sin(t.orb.th)-1)>.02&&(t.orb.th=Math.PI/2+(t.orb.th-Math.PI/2)%(Math.PI*2));let N=Yl/2,B=c?p:l,L=9/S;if(this.dim=[{a:[l+(c?9:0)+L,N],b:[l+(c?9:0)+L,-N],t:"Ark",n:"22.9 m \xB7 50 cubits",at:"b"},{a:[-l,-N-L],b:[l,-N-L],n:"137 m \xB7 300 cubits",at:"r"}],c)this.dim.push({a:[l-135,T+M+L],b:[l,T+M+L],t:"Jeepneys",n:"12 across, 20 end to end",at:"l"});else{let H=l-(e==="quezon"?45.9:o);this.dim.push({a:[H-L,T+r],b:[H-L,T],t:n.t,n:n.n[0],at:"t"}),n.n[1]&&this.dim.push({a:[H,T+r+L],b:[l,T+r+L],n:n.n[1],at:"l"})}t.hills.forEach(H=>H.visible=!1),t.u.flat_.value=0,t.vis(),t.dirty=1}async make(e){if(this.g[e])return this.g[e];let t=new pt,n=i=>this.mat(i);if(this.g[e]=t,e==="rizal"){let i=this.mat([.5,.47,.43],.62),a=this.mat([1.5,1.5,1.5],0,1),r=n([.36,.33,.3]);for(let[l,c]of[[7,0],[6.4,.36],[5.8,.72]])this.taper(t,i,l*1.5307,l*1.5307,.38,c,8,0,0,Math.PI/8);this.taper(t,i,3.5,3.2,2.7,1.1),this.box(t,r,3.9,.25,3.9,0,3.8,0),this.taper(t,i,2.5,1.55,7.85,4.05),this.taper(t,i,1.55,.02,.8,11.9);for(let[l,c,h,d,f]of[[0,4.05,1.62,1.72,-Math.PI/2],[2.1,1.1,.6,.95,0],[2.15,1.1,-.6,.8,.2],[-2.1,1.1,.5,.85,Math.PI],[-2.15,1.1,-.5,.8,3.3]]){let[u,g]=await this.stat("rizal");g.material=a,u.scale.setScalar(d),u.position.set(l,c,h),u.rotation.y=f,t.add(u)}let o=n([.75,.62,.3]);for(let l=0;l<3;l++){let c=new Ze(new lr(.16),o);c.position.set(0,9.3+l*.55,1.02-l*.06),t.add(c)}}if(e==="quezon"){let i=this.mat([.66,.63,.57],2.2),a=n([.34,.33,.31]),r=this.mat([1.2,1.2,1.2],0,1);for(let c=0;c<4;c++){let h=new Ze(new On(30.6-c*.9,30.6-c*.9,.5,3),i);h.position.y=.25+c*.5,t.add(h)}let o=new Ze(new On(22.5,23.5,6.4,3).toNonIndexed(),i);o.geometry.computeVertexNormals(),o.position.y=5.2,t.add(o);for(let c=0;c<3;c++){let h=c*2.0944,d=new pt;d.rotation.y=h,this.box(d,i,4.6,54,1.7,0,2,6.6),this.box(d,i,1.2,55,3.4,-1.9,2,5.6),this.box(d,i,1.2,55,3.4,1.9,2,5.6);for(let g=0;g<9;g++)this.box(d,a,2.4,2.6,.12,0,8+g*5,7.48);t.add(d);let[f,u]=await this.stat("angel");u.material=r,f.scale.setScalar(9/2.37),f.position.set(Math.sin(h)*5.2,57,Math.cos(h)*5.2),f.rotation.y=h-Math.PI/2,t.add(f)}let l=new Ze(new dr(5,.5,8,40),a);l.rotation.x=Math.PI/2,l.position.y=55,t.add(l)}if(e==="liberty"){let i=this.mat([.56,.5,.43],1.5),a=this.mat([1.25,1.25,1.25],0,1),r=new Jn;for(let d=0;d<22;d++){let f=d/22*6.2832,u=d&1?21:30;r[d?"lineTo":"moveTo"](Math.cos(f)*u,Math.sin(f)*u)}let o=new Ze(new ia(r,{depth:9.5,bevelEnabled:!1}),i);o.rotation.x=-Math.PI/2,o.scale.set(1.632,1.632,1),t.add(o),this.taper(t,i,26,24,10,9.5),this.taper(t,i,19.5,13.8,23.5,19.5),this.box(t,i,15.6,1.2,15.6,0,30.6,0),this.box(t,i,15.4,1.6,15.4,0,43,0),this.taper(t,i,13.2,12.8,2.4,44.6);let l=n([.2,.18,.16]);for(let d=0;d<4;d++){let f=new pt;f.rotation.y=d*Math.PI/2;for(let u of[-3.4,0,3.4])this.box(f,l,1.8,6.6,.4,u,33.6,7.05);t.add(f)}let[c,h]=await this.stat("liberty");h.material=a,c.scale.setScalar(46.05/2.17),c.position.y=46.94,c.rotation.y=-Math.PI/2+.35,t.add(c)}if(e==="pyramid"){let i=this.mat([.66,.57,.43],3.2);this.taper(t,i,230.3,.1,146.6,0)}if(e==="eiffel"){let i=[],a=(x,m,p)=>{let b=new U().subVectors(m,x),M=b.length(),v=new qt(p,M,p),S=new nn().setFromUnitVectors(new U(0,1,0),b.normalize());v.applyQuaternion(S),v.translate((x.x+m.x)/2,(x.y+m.y)/2,(x.z+m.z)/2),i.push(v)},r=(x,m,p)=>new U(x,m,p),o=[0,14,28,42,57,72,87,101,115,135,155,176,197,218,239,258,276],l=x=>62.5*Math.exp(-x/86)+2.2*(1-x/330),c=x=>x<115?25-x*.135:l(x)*2;for(let x=0;x<o.length-1;x++){let m=o[x],p=o[x+1];if(m<115)for(let M of[-1,1])for(let v of[-1,1]){let S=(y,w,P)=>r(M*(l(y)-w*c(y)),y,v*(l(y)-P*c(y))),T=[[0,0],[1,0],[1,1],[0,1]];for(let y=0;y<4;y++){let[w,P]=T[y],[C,k]=T[(y+1)%4];a(S(m,w,P),S(p,w,P),1.7),a(S(m,w,P),S(p,C,k),.9),a(S(m,C,k),S(p,w,P),.9),a(S(p,w,P),S(p,C,k),.9)}}else{let M=(S,T,y)=>r(T*l(S),S,y*l(S)),v=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let S=0;S<4;S++){let[T,y]=v[S],[w,P]=v[(S+1)%4];a(M(m,T,y),M(p,T,y),1.5),a(M(m,T,y),M(p,w,P),.75),a(M(m,w,P),M(p,T,y),.75),a(M(p,T,y),M(p,w,P),.8)}}}for(let[x,m,p]of[[55,5,4],[113,4.5,3],[274,5,3.2]]){let b=(l(x)+p)*2,M=new qt(b,m,b);M.translate(0,x+m/2,0),i.push(M)}for(let x=0;x<4;x++)for(let m=0;m<14;m++){let p=m/14*Math.PI,b=(m+1)/14*Math.PI,M=37,v=S=>r(Math.cos(S)*M,12+Math.sin(S)*40,0).add(r(0,0,l(12+Math.sin(S)*40)-1)).applyAxisAngle(r(0,1,0),x*Math.PI/2);a(v(p),v(b),1.8)}a(r(0,279,0),r(0,300,0),5),a(r(0,300,0),r(0,330,0),1.5);let h=0;for(let x of i)h+=x.index.count;let d=new Float32Array(h*3),f=new Float32Array(h*3),u=0;for(let x of i){let m=x.toNonIndexed();d.set(m.attributes.position.array,u),f.set(m.attributes.normal.array,u),u+=m.attributes.position.array.length}let g=new lt;g.setAttribute("position",new ht(d,3)),g.setAttribute("normal",new ht(f,3)),t.add(new Ze(g,n([.3,.205,.14])))}if(e==="bball"||e==="pitch"){let i=[],a=e==="bball",[r,o]=a?[15,28]:[68,105],l=a?.12:.5,c=[.95,.95,.92],h=(u,g,x,m,p,b=.3)=>{let M=new qt(g,.1,x);M.translate(m,b,p),i.push([M,u])},d=(u,g,x,m,p)=>{let b=new us(u-l/2,u+l/2,48,1,g,x-g);b.rotateX(-Math.PI/2),b.translate(m,.36,p),i.push([b,c])},f=(u,g,x,m)=>{for(let p of[-1,1])h(c,u+l,l,x,m+p*g/2),h(c,l,g+l,x+p*u/2,m)};if(a){h([.22,.12,.06],r+2,o+2,0,0,.1),h([.46,.24,.1],r,o,0,0,.2);for(let u of[-1,1]){h([.34,.08,.05],4.9,5.8,0,u*(o/2-2.9),.24),f(4.9,5.8,0,u*(o/2-2.9)),d(1.8,0,Math.PI*2,0,u*(o/2-5.8)),d(6.75,u>0?.21:Math.PI+.21,u>0?Math.PI-.21:Math.PI*2-.21,0,u*(o/2-1.575));for(let g of[-6.6,6.6])h(c,l,3,g,u*(o/2-1.5));h([.95,.95,.95],1.8,.1,0,u*(o/2-1.2),3.2)}}else{for(let u=0;u<10;u++)h(u&1?[.075,.17,.045]:[.1,.215,.06],r+2,11.5,0,-51.75+u*11.5,.2);for(let u of[-1,1]){f(40.32,16.5,0,u*(o/2-8.25)),f(18.32,5.5,0,u*(o/2-2.75)),d(.35,0,Math.PI*2,0,u*(o/2-11));let g=Math.acos(5.5/9.15);d(9.15,u>0?Math.PI/2-g:Math.PI*1.5-g,u>0?Math.PI/2+g:Math.PI*1.5+g,0,u*(o/2-11))}}f(r,o,0,0),h(c,r,l,0,0),d(a?1.8:9.15,0,Math.PI*2,0,0),t.add(this.merge(i))}if(e==="jeep"){let i=[],a=[[.72,.12,.1],[.1,.28,.6],[.85,.62,.1],[.1,.45,.28],[.75,.75,.74],[.62,.28,.08]],r=(o,l,c,h)=>{let d=a[h%6],f=a[(h+2)%6],u=(g,x,m,p,b,M)=>{let v=new qt(x,m,p);v.translate(b,M+m/2,0),v.rotateY(c),v.translate(o,0,l),i.push([v,g])};u(d,6.6,.75,1.75,0,.4),u([.09,.1,.11],4.6,.55,1.68,-.9,1.15),u(d,5,.2,1.78,-.85,1.7),u(f,4.7,.06,.5,-.85,1.9),u([.82,.82,.8],4.9,.1,.1,-.85,1.92),u(f,1.25,.22,1.1,2.55,1.15),u([.8,.8,.8],.15,.5,1.6,3.28,.45),u([.12,.13,.15],.12,.5,1.6,1.42,1.15);for(let[g]of[[-2.2],[2.3]])u([.05,.05,.05],.72,.72,1.8,g,0)};for(let o=0;o<20;o++)r(-64.125+o*6.75,0,0,o);for(let o=0;o<12;o++)r(68.58+2.2+3.375,-14.36-10.175+o*1.85,Math.PI,o+1);t.add(this.merge(i))}if(e==="agustin"){let i=[],a=[.42,.34,.25],r=[.27,.1,.06],o=24.93,l=67.15,c=(d,f,u,g,x,m,p)=>{let b=new qt(f,u,g);b.translate(x,m+u/2,p),i.push([b,d])},h=(d,f,u,g,x)=>{let m=new Jn;m.moveTo(-d,0),m.lineTo(d,0),m.lineTo(0,f);let p=new ia(m,{depth:u,bevelEnabled:!1}).toNonIndexed();p.translate(0,g,x-u/2),i.push([p,r])};c(a,o,9,l,0,0,0),c(a,14,15,l-1,0,0,0),h(7.6,4.5,l-6,15,-2);for(let d of[-1,1])c(r,5,.3,l-5,d*9.6,9,-2);c(a,o,17,3.2,0,0,l/2-1.6),c(a,6.6,24,6.6,o/2-3.3,0,l/2-3.3),c(r,5.2,1.6,5.2,o/2-3.3,24,l/2-3.3),t.add(this.merge(i))}return t.traverse(i=>{i.frustumCulled=!1}),this.V.scene.add(t),t}async on(e,t){let n=this.V,i=Zl.find(w=>w.k===e),a=await this.make(e);for(let w in this.g)this.g[w].visible=w===e;this.near??=n.cam.near,this.lens(1),this.w=0,this.info=[],this.m=i,this.end=t,this.shape=n.shape;let r=n.m.nav,o=68.58,l=Math.max(4,i.w*.06),c=n.m.root,h=n.m.ground;h.parent!==n.scene&&n.scene.add(h),h.matrixAutoUpdate=!0,h.position.set(0,-.9,0),h.quaternion.identity(),h.scale.setScalar(3),h.updateMatrixWorld(!0),n.cam.far=5e3,n.cam.updateProjectionMatrix(),c.rotation.set(0,0,t?Math.PI/2:0),c.position.set(0,t?o-.9:0,0),c.updateMatrixWorld(!0);let d=t?-(14.2+l+i.w/2):-(o+l+i.w/2);a.rotation.y=0,a.position.set(d,-.9,0),a.updateMatrixWorld(!0),this.x=d;let f=t?o*2:r.H+.9,u=t?-13.7:-o,g=t?.9:o,x=Math.max(f,i.h),m=!t&&i.h<30,p=d-i.w/2,b=m?d+i.w/2+30:g,M=b-p,v=Math.tan(21*Math.PI/180),S=n.asp<.8?n.cv.clientHeight<700?.42:.47:.62,T=Math.max(1,1.25/Math.max(n.asp,.3)*.62),y=Math.max(x/2/v/S,M/2/(v*n.asp)/.9)/T;n.far=1600,n.fog=Math.min(.0011,.1/(y*T)),Object.assign(n.orbT,{th:0,ph:1.545,r:y}),n.orbT.t.set((p+b)/2,x*.5-.9-x*(n.asp<.8?n.cv.clientHeight<700?.22:.16:0),0),this.info=[[i.h,d,i.t,i.h],[f-.9*(t?0:1),t?-6.4:m?b-12:0,"Ark",t?o*2:13.7]],n.hills.forEach((w,P)=>{w.visible=y*T<300||P===2&&y*T<700}),n.u.flat_.value=t?1:0,n.vis(),n.dirty=1}off(){let e=this.V;if(this.m){this.m=null,this.lens(1),this.w=0,e.minr=void 0,e.u.flat_.value=0,e.cam.far=1500,e.cam.updateProjectionMatrix();for(let t in this.g)this.g[t].visible=!1;e.far=e.fog=void 0;for(let t of Object.values(e.models))t.root.rotation.set(0,0,0),t.root.position.set(0,0,0),t.root.updateMatrixWorld(!0),t.root.add(t.ground),t.ground.scale.setScalar(1),t.ground.position.set(0,-.9,0),t.ground.quaternion.identity(),t.ground.updateMatrixWorld(!0);e.hills.forEach(t=>t.visible=!0),e.vis(),e.dirty=1}}vis(){let e=this.V;if(this.m){for(let t of Object.values(e.models))t.ground.visible=t===e.m;for(let t of e.m.list)["ramp","ground","scale"].includes(t.userData.part)&&t.userData.grp==="ext"&&(t.visible=!1);for(let t of e.m.life||[])t.visible=!1}}place(){if(!this.m)return;let e=this.V;if(this.w){let a=new U,r=e.cv.clientWidth,o=e.cv.clientHeight,l=c=>(a.set(c[0],-.6,c[1]).project(e.cam),[(a.x+1)/2*r,(1-a.y)/2*o]);return e.cam.updateMatrixWorld(),e.o.dims?.(this.dim.map(c=>({...c,a:l(c.a),b:l(c.b)})))}let t=new U,n=e.cv.clientWidth,i=e.cv.clientHeight;e.cam.updateMatrixWorld(),this.lab=this.info.map(([a,r,o,l])=>(t.set(r,a-.9,0).project(e.cam),[(t.x+1)/2*n,(1-t.y)/2*i,o,l])),this.edge=1e4,this.end&&(t.set(-13.7,40,0).project(e.cam),this.edge=(t.x+1)/2*n),e.o.labels?.(this.lab,this.edge)}};var ec=class{constructor(e){this.V=e,this.is=!1,this.last=0,e.x.push(this)}async set(e){if(this.is=e,!e){this.c?.suspend();return}if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}this.c=new t,this.build(this.c),this.hide=()=>{document.hidden?this.c.suspend():this.is&&this.c.resume()},document.addEventListener("visibilitychange",this.hide)}await this.c.resume(),this.next=this.c.currentTime+1.5}dispose(){this.is=!1,this.hide&&document.removeEventListener("visibilitychange",this.hide),this.c?.close()}build(e){let t=e.sampleRate,n=this.out=e.createDynamicsCompressor();n.threshold.value=-14,n.connect(e.destination);let i=this.N=e.createBuffer(2,t*5,t);for(let c=0;c<2;c++){let h=i.getChannelData(c);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;for(let d=0;d<2e3;d++){let f=d/2e3;h[d]=h[d]*f+h[h.length-2e3+d]*(1-f)}}let a=(c,h,d=.7)=>{let f=e.createBiquadFilter();return f.type=c,f.frequency.value=h,f.Q.value=d,f},r=(c,h=1)=>{let d=e.createBufferSource();d.buffer=i,d.loop=!0,d.loopEnd=i.duration-.05,d.playbackRate.value=h;let f=e.createGain();f.gain.value=0;let u=d;for(let g of c)u.connect(g),u=g;return u.connect(f),f.connect(n),d.start(0,Math.random()*3),f};this.F=a,this.b={hiss:r([a("highpass",1300),a("lowpass",7800)]),pour:r([a("bandpass",520,.5)],.8),sea:r([a("lowpass",420),a("highpass",60)],.55),wind:r([a("bandpass",340,1.1)],.6),hold:r([a("lowpass",150)],.5)},this.cr=[0,1,2,3].map(c=>{let h=1.1+c*.35,d=e.createBuffer(1,t*(h+.3),t),f=d.getChannelData(0),u=.02,g=[310+c*46,545+c*71,930+c*60,1480];for(;u<h;){let x=u/h,m=Math.sin(Math.PI*x)**.7*(.55+.45*Math.random()),p=u*t|0,b=1+.16*Math.sin(x*5+c);for(let M=0;M<t*.045&&p+M<f.length;M++){let v=M/t,S=0;g.forEach((T,y)=>{S+=Math.sin(6.283*T*b*v)*Math.exp(-v*(70+y*55))/(1+y*.8)}),f[p+M]+=S*m*.35}u+=.009+.016*(.5+.5*Math.sin(x*7+c*2))*(.85+.3*Math.random())}return d});let o=(c,h)=>[0,1,2,3].map(d=>{let f=e.createBuffer(1,t*c,t),u=f.getChannelData(0),g=0,x=0;for(let m=0;m<u.length;m++){let p=m/t,b=Math.random()*2-1;g+=(b-g)*.22,x+=(b-x)*.05,u[m]=h(p,b,g,x,d)}return f}),l={};this.st={wood:o(.26,(c,h,d,f,u)=>{let g=1+u*.05,x=(m,p)=>m<0?0:(Math.sin(6.283*98*g*m)*Math.exp(-m*26)*.6+Math.sin(6.283*205*g*m)*Math.exp(-m*34)*.55+Math.sin(6.283*430*g*m)*Math.exp(-m*48)*.42+Math.sin(6.283*690*g*m)*Math.exp(-m*70)*.2)*p+d*Math.exp(-m*80)*1.1*p;return x(c,.8)+x(c-.072,.42)}),straw:o(.3,(c,h,d,f,u)=>{let g=Math.min(1,c*40)*Math.exp(-c*13),x=l[u]=Math.random()<.012?1:(l[u]||0)*.985;return(h-d)*g*(.1+.34*x)+f*Math.exp(-c*22)*.7}),earth:o(.24,(c,h,d,f,u)=>{let g=Math.min(1,c*120)*Math.exp(-c*24),x=l[u+4]=Math.random()<.02?1:(l[u+4]||0)*.96;return f*g*2.2+(d-f)*g*(.22+.5*x)+Math.sin(6.283*74*c)*Math.exp(-c*40)*.35})}}play(e,t,n=1,i=0,a){let r=this.c,o=r.createBufferSource(),l=r.createGain();o.buffer=e,o.playbackRate.value=n,l.gain.value=t,o.connect(l);let c=l;if(r.createStereoPanner&&i){let h=r.createStereoPanner();h.pan.value=i,l.connect(h),c=h}c.connect(a||this.out),o.start()}fx(e,t=.2,n=0){let i=this.c,a=i.sampleRate;if(!i)return;let r=(this.fxb||={})[e]||=(()=>{let o={sheep:.75,goat:.6,ox:1.7,donkey:.9,dove:1.3,step:.26,slam:2.2,burst:3.6}[e],l=i.createBuffer(1,a*o|0,a),c=l.getChannelData(0),h=0,d=0,f=0,u=0,g=0,x=0,m=0,p=v=>(h+=v/a,h-=Math.floor(h),h*2-1),b=(v,S,T,y)=>{let w=Math.exp(-Math.PI*S/T/a),P=2*w*Math.cos(6.283*S/a);if(y){let k=v+P*u-w*w*g;return g=u,u=k,k*(1-w)}let C=v+P*d-w*w*f;return f=d,d=C,C*(1-w)},M=0;for(let v=0;v<c.length;v++){let S=v/a,T=S/o,y=Math.random()*2-1;x+=(y-x)*.05,m+=(x-m)*.02;let w=0;if(e==="sheep"||e==="goat"){let P=(e==="sheep"?330:440)*(1-.12*T+.03*Math.sin(S*6.283*7.5)),C=Math.min(1,S*22)*Math.min(1,(o-S)*7)*(.62+.38*Math.sin(S*6.283*(e==="sheep"?8.5:11))),k=p(P)+y*.06;w=(b(k,760,5)+.6*b(k,1750,7,1))*C}else if(e==="ox"){let P=98+34*Math.sin(Math.PI*Math.min(1,T*1.15)),C=Math.min(1,S*6)*Math.min(1,(o-S)*3),k=p(P)+y*.03;w=(b(k,300,4)+.4*b(k,720,6,1))*C}else if(e==="donkey"){let P=T<.45,C=P?520-120*T:250-40*T,k=Math.min(1,S*25)*Math.min(1,(o-S)*8)*(P?.55:1),N=p(C)+y*.2;w=(b(N,900,4)+.5*b(N,1500,6,1))*k}else if(e==="dove"){let P=Math.exp(-(((S-.22)/.09)**2))*.7+Math.exp(-(((S-.7)/.2)**2)),C=430+26*Math.sin(S*6.283*1.1);h+=C/a,w=Math.sin(h*6.283)*P*(.85+.15*Math.sin(S*6.283*24))}else if(e==="step")w=Math.sin(6.283*98*S)*Math.exp(-S*26)*.7+Math.sin(6.283*205*S)*Math.exp(-S*34)*.5+x*3*Math.exp(-S*60);else if(e==="slam")w=Math.sin(6.283*(52-8*Math.min(1,S))*S)*Math.exp(-S*3.2)+(Math.sin(6.283*121*S)*.5+Math.sin(6.283*233*S)*.28)*Math.exp(-S*9)+x*4*Math.exp(-S*14)+m*5*Math.exp(-S*2.4);else{let P=Math.min(1,S*1.6)*Math.min(1,(o-S)*.7);w=(m*9+(x-m)*1.3)*P}c[v]=w,M=Math.max(M,Math.abs(w))}for(let v=0;v<c.length;v++)c[v]*=.9/M;return l})();this.play(r,t,/slam|burst|step/.test(e)?.95+Math.random()*.1:.88+Math.random()*.24,n)}floor(){let e=this.V,t=e.w,n=e.m.nav;if(e.outside)return t.z>n.GR+.06?"wood":"earth";let i=Math.abs(t.y),a=e.m.more?.rooms[t.d];return i>3.75&&a?.some(r=>(r[3]==="s"||r[3]==="p")&&r[2]===Math.sign(t.y)&&t.x>r[0]&&t.x<r[1])?"straw":"wood"}step(){let e=this.V;if(!this.is||!this.c||!e.m)return;let t=this.c,n=t.currentTime;if(this.film){for(let l in this.film)this.b[l].gain.setTargetAtTime(Math.max(0,this.film[l]*(l==="sea"||l==="wind"?.78+.22*Math.sin(n*(l==="sea"?.75:.43)):1)),n,.35);this.next=n+2;return}let i=e.story?.s,a=e.mode==="walk",r=a&&!e.outside,o=i?{hiss:(i.rain||0)*.3,pour:(i.rain||0)*.34,sea:i.sea?.1+.34*Math.min(1,i.sea):i.rain?.1:0,wind:i.mount?.16:i.storm>.4?.12:.05,hold:0}:{hiss:0,pour:0,sea:0,wind:r?0:.07,hold:r?.2:0};for(let l in o){let c=o[l];(l==="sea"||l==="wind")&&(c*=.72+.28*Math.sin(n*(l==="sea"?.75:.43))+.12*Math.sin(n*1.9)),this.b[l].gain.setTargetAtTime(Math.max(0,c),n,.5)}if(n>this.next){let l=i?.sea&&!i.mount;(r||l)&&this.play(this.cr[Math.random()*4|0],l?.3:.2+Math.random()*.1,.72+Math.random()*.4,Math.random()*1.4-.7),this.next=n+(l?1.6+Math.random()*3:4+Math.random()*7)}if(a&&e.pv!=="top"){let l=Math.floor((e.moved||0)*4.4/Math.PI),c=Math.min(1,Math.hypot(e.vf||0,e.vs||0));if(l!==this.last&&(this.last=l,c>.08)){let h=this.floor(),d=this.st[h];this.foot=h,this.play(d[Math.random()*4|0],{wood:.5,straw:1.5,earth:1.05}[h]*(.45+.55*c),.93+Math.random()*.14,l&1?.12:-.12)}}}};var Qv={1:[[4.22,6.22,9.42,12.68],"Then the LORD said to Noah,|\u201CGo into the ark, you and all your family,|because I have found you righteous in this generation."],2:[[13.54,18.35,20.3,25.16],"You are to take with you seven pairs of every kind of clean animal,|a male and its mate;|a pair of every kind of unclean animal, a male and its mate;"],3:[[25.72,31.16,34.28],"and seven pairs of every kind of bird of the air, male and female,|to preserve their offspring on the face of all the earth."],4:[[35.34,39,41.84,44.28,46.48],"For seven days from now I will send rain on the earth|for forty days and forty nights,|and I will wipe from the face of the earth|every living thing I have made.\u201D"],11:[[83.39,86.01,89.03,92.35,94.57],"In the six hundredth year of Noah\u2019s life,|on the seventeenth day of the second month,|all the fountains of the great deep burst forth,|and the floodgates of the heavens were opened."],12:[[95.41,97.47,99.79],"And the rain fell upon the earth|for forty days and forty nights."],13:[[100.93,104.05,107.49,110.63],"On that very day Noah entered the ark,|along with his sons Shem, Ham, and Japheth,|and his wife, and the three wives of his sons\u2014"],14:[[111.43,115.05,118.09],"they and every kind of wild animal, livestock,|crawling creature, bird, and winged creature."],15:[[119.23,121.43,125.02],"They came to Noah to enter the ark,|two by two of every creature with the breath of life."],16:[[125.41,129.45,132.05,134.03],"And they entered, the male and female of every living thing,|as God had commanded Noah.|Then the LORD shut him in."],17:[[135.63,139.13,142.53],"For forty days the flood kept coming on the earth,|and the waters rose and lifted the ark high above the earth."],18:[[143.61,148.33,150.91],"So the waters continued to surge and rise greatly on the earth,|and the ark floated on the surface of the waters."],19:[[152.13,155.89,159.43],"Finally, the waters completely inundated the earth,|so that all the high mountains under all the heavens were covered."],20:[[160.99,163.77,165.63],"The waters rose and covered the mountaintops|to a depth of fifteen cubits."],21:[[166.71,170.59,172.73,177.13],"And every living thing that moved upon the earth perished\u2014|birds, livestock, animals,|every creature that swarms upon the earth, and all mankind."],22:[[178.09,180.39,183.97],"Of all that was on dry land,|everything that had the breath of life in its nostrils died."],23:[[184.95,188.85,193.17,195.57,199.23],"And every living thing on the face of the earth was destroyed\u2014|man and livestock, crawling creatures and birds of the air;|they were blotted out from the earth,|and only Noah and those with him in the ark remained."],24:[[200.31,204.27],"And the waters prevailed upon the earth for 150 days."]};var sp=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),Wi=(s,e,t)=>s+(e-s)*t,qi=(s,e,t)=>sp((s-e)/(t-e)),ey=s=>s<.12?s*s/(2*.12)/(1-.12):s>1-.12?1-(1-s)**2/(2*.12)/(1-.12):(s-.12/2)/(1-.12),ty=[{n:"God speaks to Noah",k:"seven",v:[1],a:[.3,1.5,10.5,8.6,.7,31],b:[.12,1.53,6.6,7.9,.75,31.8],noah:1,d:{storm:[.1,.16]},m:{wind:.1},an:.2},{k:"seven",v:[2,3],a:[.5,1.26,21,2.6,.1,33.5],b:[.3,1.33,17,9.4,.1,31.6],d:{storm:[.16,.26]},m:{wind:.1},an:1},{k:"build",v:[4],a:[.92,1.45,118,4,3,0],b:[.8,1.47,104,4,4,0],d:{storm:[.22,.62]},m:{wind:.2}},{n:"The flood begins",gap:2.6,k:"rain",v:[11],a:[1.12,1.45,132,3,6,0],b:[.98,1.46,112,3,6,0],jets:[.5,.66],d:{storm:[.62,1],rain:s=>qi(s,.74,.95)},m:{wind:.26}},{k:"rain",v:[12],a:[.46,1.42,52,1,3,16],b:[.4,1.44,44,1,3.4,15],jets:[-1,0],d:{storm:[1,1],rain:[1,1]},m:{wind:.2}},{n:"On that very day",gap:1,k:"day",v:[13],a:[.36,1.36,27,-.4,2.4,20],b:[.26,1.42,19,-.1,4.2,16],fam:1,d:{storm:[.9,.9],rain:[.8,.8]},m:{wind:.14},an:.2},{k:"come",v:[14,15],a:[.42,1.33,44,-2,1,22],b:[.24,1.39,31,-.8,2.8,18],d:{storm:[.9,.92],rain:[.8,.85]},m:{wind:.14},an:1},{n:"The LORD shuts the door",gap:1,k:"shut",v:[16],a:[.34,1.42,29,0,4.4,11],b:[.12,1.5,17,0,6.2,11.6],door:[.66,.9],d:{storm:[.92,.95],rain:[.85,.9],water:[-.86,-.7]},m:{wind:.14}},{n:"The ark is lifted",gap:1,k:"lift",v:[17],a:[.92,1.44,122,4,4,0],b:[1.08,1.41,138,4,3,0],d:{storm:[1,1],rain:[1,1],water:s=>Wi(-.7,6.2,qi(s,0,.62)),land:s=>14*qi(s,.5,1),sea:s=>.25+.75*qi(s,.3,1)},m:{wind:.18}},{k:"lift",v:[18],a:[.36,1.53,60,12,7,6],b:[.6,1.5,74,8,7,4],d:{storm:[1,1],rain:[1,.9],water:[6.2,6.2],land:[18,26],sea:[1.15,1.25]},m:{wind:.22}},{n:"The mountains are covered",gap:1,k:"cover",v:[19,20],a:[.62,1.45,176,0,10,0],b:[.86,1.4,206,0,4,0],d:{storm:[.42,.66],rain:[.42,.5],water:[6.2,6.2],land:s=>Wi(16,124,qi(s,.02,.84)),sea:[1.1,1]},m:{wind:.24}},{n:"Only those in the ark remain",gap:1.2,k:"left",v:[21,22],a:[-1.05,1.24,230,0,0,0],b:[-.86,1.14,330,0,0,0],d:{storm:[.8,.74],rain:[.5,.3],water:[6.2,6.2],land:[150,150],sea:[1,.8]},m:{wind:.2}},{k:"left",v:["23a"],a:[2.32,1.5,60,0,9,210],b:[2.1,1.47,60,0,11,210],d:{storm:[.78,.72],rain:[.32,.15],water:[6.2,6.2],land:[150,150],sea:[.8,.7]},m:{wind:.18}},{in:[2,[-9.6,.5,3.2,-.05],[-12.6,.1,3.12,-.06]],v:["23b"],m:{hold:.22},d:{},an:.35},{k:"left",v:[24],tail:4,a:[.94,1.42,150,2,6,0],b:[1.02,1.34,215,2,4,0],d:{storm:[.55,.42],rain:[0,0],water:[6.2,6.2],land:[150,150],sea:[.7,.5]},m:{wind:.14}}],xd={from:6.22,to:46.48,nudge:{S:[0,0],G:[0,0]}},ny="S",Hi=[],Si=[],Xi=[],Vi=.6;{let s=null;for(let e of ty){let t={...e,t0:Vi},n=1;e.n&&(Vi+=e.gap??1.2,s=null);for(let i of e.v){let a=parseInt(i),r=String(i).slice(String(a).length),[o,l]=Qv[a],c=l.split("|"),h=null;c.forEach((d,f)=>{if(r==="a"&&f>2||r==="b"&&f<3)return;let u=a<=4&&!(a===1&&!f)?"G":"N",g=o[f],x=a===1&&!f?5.56:o[f+1];s?.who!==u&&(s&&(Vi=s.t1+.12),s={who:u,a0:g-.12,t0:Vi},Xi.push(s));let m=s.t0+g-s.a0;n&&!e.n&&(t.t0=Math.max(Si.at(-1).c1+.05,m-.3),Si.at(-1).t1=t.t0),n=0,h?.who!==u&&(h={v:a,who:u,t0:m,c:[]},Hi.push(h)),h.c.push({t:m,s:d}),h.t1=m+x-g,t.c1=h.t1,s.a1=x+.2,s.t1=s.t0+s.a1-s.a0,Vi=s.t1})}Vi+=e.tail??0,t.t1=Vi,Si.push(t)}}var Pn=Vi,Ss=Si.map((s,e)=>s.n?{n:s.n,t:s.t0}:0).filter(Boolean);var vd=class{constructor(e){this.url=e,this.el={},this.now=null}wake(e){for(let t of new Set(e)){let n=this.el[t];(!n||n.error)&&(n=this.el[t]=new Audio,n.preload="auto",n.src=this.url(t)),!(this.now?.a===n||!n.paused)&&(n.muted=!0,n.play().then(()=>{this.now?.a!==n&&n.pause()},()=>{}))}}len(e){let t=this.el[e]?.duration;return t>0&&t<1e5?t:0}ready(e,t){let n=this.el[e];if(!(!n||this.now?.a===n||n.readyState<1||Math.abs(n.currentTime-t)<.3))try{n.currentTime=t}catch{}}to(e,t){this.now&&this.now.a!==this.el[e]&&this.now.a.pause();let n=this.el[e],i=n.readyState>1&&Math.abs(n.currentTime-t)<.45;this.now={a:n,t,near:i,w:performance.now(),h:0,l:-1},i||this.hop(),n.muted=!i,n.play().catch(a=>{a?.name==="NotAllowedError"&&this.now?.a===n&&(this.now.no=1)})}hop(){let e=this.now;if(e.h=performance.now(),e.l=-1,e.a.muted=!0,e.a.readyState>=1)try{e.a.currentTime=Math.max(0,e.t-.1)}catch{}e.a.paused&&e.a.play().catch(()=>{})}at(){let e=this.now,t=performance.now();if(!e)return null;let n=e.a,i=n.currentTime;if(n.error||e.no)return-1;if(!e.on){if(!n.seeking&&n.readyState>1&&i>e.t-.5&&i<e.t+1.6?e.l>=0&&i>e.l+.02?(e.on=1,e.m=t,n.muted=!1,n.paused&&n.play().catch(()=>{})):e.l<0&&(e.l=i):t-e.h>(n.seeking?5e3:700)&&n.readyState>=1&&this.hop(),t-e.w>12e3)return-1;if(!e.on)return null}if(n.paused&&!n.ended&&t-e.m>400)return-2;if(i!==e.p)e.p=i,e.m=t;else{if(t-e.m>9e3)return-1;if(t-e.m>700)return null}return n.ended?1e6:i}stop(){this.now&&(this.now.a.pause(),this.now=null)}drop(){this.stop();for(let e in this.el)this.el[e].pause(),this.el[e].removeAttribute("src"),this.el[e].load();this.el={}}},tc=class{constructor(e,t,n){this.V=e,this.h=t,this.T=0,this.on=0,this.play=0,this.voice=n?1:0,this.rd=n?new vd(n):null,this.god=ny,this.nudge=JSON.parse(JSON.stringify(xd.nudge)),this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,e.x.push(this)}open(e=0){this.keep={mode:this.V.mode},this.on=1,this.T=e,this.i=-1,this.l=-1,this.V.pv="first",this.shot(1),this.V.dirty=1}close(){if(this.on){this.pause(),this.on=0,this.rd?.drop(),this.day();for(let e of this.V.story.fams||[])e.visible=!1;this.V.vis(),this.V.lift=0,this.V.sound.film=null,this.jets&&(this.jets.visible=!1),this.l=-1}}start(){this.T>=Pn-.1&&(this.T=0),this.voice&&this.rd.wake(["H",this.god]),this.play=1,this.now=0,this.bk=null,this.wt=0,this.V.dirty=1}pause(){this.play=0,this.rd?.stop(),this.bk=null,this.h.wait?.(0)}sized(e){return e.who==="N"||this.god==="H"||this.rd.len(this.god)&&this.rd.len("H")||this.rd.el[this.god]?.error}src(e){if(e.who==="N"||this.god==="H")return["H",e.a0,e.a1,1];let t=this.god,n=this.rd.len(t)&&this.rd.len("H")?this.rd.len(t)/this.rd.len("H"):1,i=this.nudge[t],a=xd.from*n+i[0]-.12,r=xd.to*n+i[1]+.25;return[t,a,r,(r-a)/(e.a1-e.a0)]}seek(e){let t=this.play;this.rd?.stop(),this.bk=null,t&&this.voice&&this.rd.wake(["H",this.god]);let n=0;Hi.forEach((a,r)=>{Math.abs(a.t0-e)<Math.abs(Hi[n].t0-e)&&(n=r)});let i=Si.find(a=>Math.abs(a.t0-e)<1.5);this.T=e<2?0:i?i.t0:Hi[n].t0-.05,this.l=-1,this.shot(1),this.h.time(this.T),this.V.dirty=1,t||this.words()}skip(e){let t=e>0?Hi.find(n=>n.t0>this.T+.3):[...Hi].reverse().find(n=>n.t0<this.T-1.2);this.seek(t?t.t0:e>0?Pn-1:0)}setVoice(e){this.voice=e&&this.rd?1:0,this.bk=null,this.rd?.stop(),this.h.wait?.(0),e&&this.play&&this.rd&&this.rd.wake(["H",this.god])}shot(e){let t=Si.findIndex(a=>this.T<a.t1),n=Si[t<0?Si.length-1:t];if(n===this.s&&!e)return n;let i=this.V;return this.s=n,this.i=t,i.eo=i.ei=void 0,this.day(),n.in?(i.story.off(),i.pv="first",i.go(n.in[0],...n.in[1]),i.ex=1,this.home()):(i.mode!=="story"&&i.setMode("story"),i.story.on(n.k,1),i.far=500),i.ex=1,n}words(){let e=Hi.find(n=>this.T>=n.t0-.06&&this.T<n.t1+.3);if(!e)return this.h.caption("",null);let t=e.c[0];for(let n of e.c)this.T>=n.t-.06&&(t=n);this.h.caption(t.s,e)}step(e){if(!this.on)return;let t=this.V,n=performance.now();if(this.fake||(e=Math.min(.5,(n-(this.now||n))/1e3),this.now=n),this.play){let l=this.voice?Xi.find(c=>this.T>=c.t0-.001&&this.T<c.t1-.001):null;if(l){let[c,h,d,f]=this.src(l);this.bk!==l&&(this.sized(l)||this.wt>8)&&(this.bk=l,this.rd.to(c,h+(this.T-l.t0)*f));let u=this.bk===l?this.rd.at():null;if(u===null)this.wt=(this.wt||0)+e,this.wt>1&&this.h.wait?.(1);else if(u===-2)this.pause(),this.h.stopped?.();else if(u<0)this.bk=null,this.h.wait?.(0),this.wt=0,l.who==="G"&&this.god!=="H"?this.god="H":(this.rd.stop(),this.voice=0,this.h.novoice?.());else if(this.wt=0,this.h.wait?.(0),u>=d){this.T=l.t1;let g=Xi.indexOf(l),x=Xi[g+1];(!x||x.t0-l.t1>.02||x.who!==l.who)&&this.rd.stop();let m=Xi.slice(g+1).find(p=>p.who===l.who);if(m&&this.sized(m)){let[p,b]=this.src(m);this.rd.ready(p,b)}this.bk=null}else{let g=l.t0+(u-h)/f;this.T+=e,this.T+=Math.abs(g-this.T)>.4?g-this.T:(g-this.T)*Math.min(1,e*5),this.T=Math.max(l.t0,Math.min(l.t1-.002,this.T))}}else{let c=this.voice?Xi.find(h=>h.t0>this.T):null;if(this.T=c?Math.min(c.t0,this.T+e):this.T+e,c&&this.sized(c)){let[h,d]=this.src(c);this.rd.ready(h,d)}}this.T>=Pn&&(this.T=Pn,this.play=0,this.rd?.stop(),this.h.end())}let i=this.shot(),a=Math.max(0,Math.min(1,(this.T-i.t0)/(i.t1-i.t0))),r=this.still?.55:ey(a);this.h.time(this.T),this.words(),t.dirty=1;let o=Math.min((this.T-i.t0)/(i.n?.9:.35),(i.t1-this.T)/(i.tail?2.6:.4));if(this.h.fade(1-sp(o)),this.h.part(i.n&&this.T-i.t0<(i.gap??1.2)+1.6?i.n:""),i.in){let[,l,c]=i.in,h=t.w;h.x=Wi(l[0],c[0],r),h.y=Wi(l[1],c[1],r),h.yaw=Wi(l[2],c[2],r),h.pit=Wi(l[3],c[3],r),t.lift=t.cv.clientHeight*.05}else{let l=t.orb,c=i.a.map((f,u)=>Wi(f,i.b[u],r)),h=t.asp>1.1?.8:1;l.th=c[0],l.ph=c[1],l.r=c[2]*h,l.t.set(c[3],c[4],c[5]),Object.assign(t.orbT,{th:l.th,ph:l.ph,r:l.r}),t.orbT.t.copy(l.t),t.lift=t.cv.clientHeight*.1;let d=t.story.v;for(let f in i.d){let u=i.d[f];d[f]=typeof u=="function"?u(a):Wi(u[0],u[1],a)}d.door=i.door?qi(a,...i.door):t.story.s.door,i.fam&&this.walk(a*(i.t1-i.t0)),t.story.herd?.forEach(f=>f.visible=!!t.story.s.herd&&!i.noah),i.noah&&this.stand(a),this.water(i,a),t.story.apply()}this.mixer(i,a,e)}day(){for(let e of this.V.story.fams||[]){let t=e.geometry.attributes.iD;for(let n=0;n<e.count;n++)t.array.set([1,1,0,0],n*4);t.needsUpdate=!0}}home(){let e=this.V,t=e.story,n=e.m.nav.F[2],i={noah:[[-18.6,.15,.05]],nwife:[[-18.9,-.75,.2]],shem:[[-19.5,1.25,-.25]],swife:[[-20.3,1.95,-.35]],ham:[[-19.9,-1.75,.3]],hwife:[[-20.7,-2.3,.4]],japheth:[[-20.6,.55,-.1]],jwife:[[-20.9,-.55,.1]]};for(let a of e.m.life||[])a.userData.who&&(a.visible=!1);for(let a of t.fams||[]){let r=a.geometry.attributes.iD;for(let o=0;o<a.count;o++)r.array.set([.17,0,0,0],o*4);r.needsUpdate=!0,t.L.set(a,a.userData.n,ni[a.userData.n].map(o=>[i[o][0][0],i[o][0][1],n,i[o][0][2],1,1])),a.visible=!0}}stand(e){let t=this.V.story;for(let n of t.fams||[])n.userData.n==="noah"&&t.L.set(n,"noah",[[7.9,-32.4,-.88,-1.32+.1*Math.sin(e*3),1,1,0,0]])}walk(e){let t=this.V,n=t.story,i=t.m.nav.out,a=t.m.nav.HB;if(!n.fams)return;let r={noah:[[0,-1]],nwife:[[0,1]],shem:[[1,-1]],swife:[[1,1]],ham:[[2,-1]],hwife:[[2,1]],japheth:[[3,-1]],jwife:[[3,1]]};n.L.t.value=this.still?0:e;for(let o of n.fams){let l=o.userData.n,c=o.geometry.attributes.iD,h=ni[l].map((d,f)=>{let[u,g]=r[d][0],x=8.6+u*2.5+(g>0?.5:0)-e*.92,m=-a+1-x,p=m>i.y0,b=p?Math.min(i.z1,i.z0+(m-i.y0)/(i.y1-i.y0)*(i.z1-i.z0)):i.z0,M=this.still?0:Math.abs(Math.sin(e*2.6+u*1.7+g))*.035;return c.array[f*4+2]=.5,c.array[f*4+3]=5.2,[g*.72,m,b+M,Math.PI/2+Math.sin(e*1.3+u*2+g)*.06,x<.4?.001:1,1]});c.needsUpdate=!0,n.L.set(o,l,h)}}water(e,t){if(!e.jets){this.jets&&(this.jets.visible=!1);return}let n=this.V;if(!this.jets){let a=this.jets=new pt,r=this.ju={t:{value:0},a:{value:0},amb:n.u.amb};for(let[o,l,c]of[[-40,34,1],[26,46,1.25],[58,26,.9],[-14,62,1.1],[74,60,1.3],[8,30,.6],[46,27,.8],[-22,27,.7],[90,24,1],[6,80,1.2]]){let h=new Ze(new Tn(9,15).translate(0,7.5,0),new xt({transparent:!0,depthWrite:!1,side:Tt,uniforms:{...r,sd:{value:o}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,a,sd;uniform vec3 amb;varying vec2 u;float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
 void main(){float x=u.x*2.-1.,y=u.y/max(a,.02);if(y>1.)discard;float w=.10+.55*y*y,core=smoothstep(w,w*.2,abs(x)),n=vn(vec2(x*7.+sd,y*7.-t*5.))*.55+vn(vec2(x*19.+sd,y*21.-t*9.))*.45;float foot=smoothstep(.95,.1,abs(x))*smoothstep(.13,0.,y);float al=(core*smoothstep(.18+.45*y,.75,n+.2)*(1.-y*y)+foot*n*.8)*min(a*3.,1.)*.9;gl_FragColor=vec4(vec3(.80,.86,.90)*amb*(.75+.35*n),al);}`}));h.position.set(o,-.9,l),h.scale.setScalar(c),h.frustumCulled=!1,h.renderOrder=4,h.userData.u=h.material.uniforms,a.add(h)}n.scene.add(a)}this.jets.visible=!0;let i=e.jets[0]<0?1:qi(t,...e.jets);this.ju.t.value+=this.play&&!this.still?.016:0;for(let a of this.jets.children)a.userData.u.t.value=this.ju.t.value,a.userData.u.a.value=i,a.rotation.y=n.orb.th}mixer(e,t,n){let i=this.V.sound,a=this.V.story.v,r=Hi.find(f=>this.T>=f.t0&&this.T<f.t1),o=this.voice&&r?r.who==="G"?.26:.34:1,l=e.in?0:e.d.rain?a.rain:0,c=e.in?0:e.d.sea?.12+.3*Math.min(1,a.sea):0,h=this.play?o:0;if(i.film={hiss:(l*.17+(e.in?.035:0))*h,pour:(l*.19+(e.jets?(e.jets[0]<0?1:qi(t,...e.jets))*.15:0)+(e.in?.05:0))*h,sea:c*h,wind:(e.m.wind||0)*h,hold:(e.m.hold||0)*h},!this.play||!i.is||!i.c)return;let d=(f,u,g)=>{let x=Si.indexOf(e)+f;t>=u&&(this.done||={})[x]!==this.run&&(this.done[x]=this.run,t<u+.12&&g())};if(this.run??=1,e.door&&(d("d",e.door[0],()=>i.play(i.cr[3],.34*o,.62)),d("e",e.door[1]-.02,()=>i.fx("slam",.6))),e.jets&&e.jets[0]>0&&d("j",e.jets[0],()=>i.fx("burst",.34*o)),e.an&&(this.nx=(this.nx??1)-n,this.nx<=0)){let f=e.fam?["step"]:e.in?["sheep","dove"]:["sheep","ox","goat","dove","donkey"];i.fx(f[Math.random()*f.length|0],(e.in?.1:.16)*o*(e.fam?1.6:1),Math.random()*1.4-.7),this.nx=e.fam?.42:(1.4+Math.random()*2.6)/e.an**.5}(e.in||e.d.sea&&a.land>8)&&(this.ck=(this.ck??1.2)-n,this.ck<=0&&(i.play(i.cr[Math.random()*4|0],(e.in?.26:.18)*o,.7+Math.random()*.35,Math.random()-.5),this.ck=2+Math.random()*3))}};var iy={s:"Stall",p:"Pen",f:"Food stores",h:"Hay",c:"Cages",b:"Birds",m:"Noah\u2019s family",w:"Window"},sy={s:"st",p:"st",f:"fo",h:"fo",c:"ca",b:"ca",m:"fa",w:"fa"},ap={ox:"Oxen",elephant:"Elephants",camel:"Camels",lion:"Lions",donkey:"Donkeys",sheep:"Sheep",goat:"Goats",stag:"Deer",dove:"Doves",raven:"Ravens"};function nc(s,e){if((s.pl||=[])[e])return s.pl[e];let t=s.more.rooms[e].map(i=>{let a=iy[i[3]];for(let r in ap)if((s.more.put[r]||[]).some(o=>o[6]===e&&o[0]>i[0]&&o[0]<i[1]&&Math.sign(o[1])===i[2]&&Math.abs(o[1])>3.2)){a=ap[r];break}return[...i,a]}).sort((i,a)=>i[2]-a[2]||i[0]-a[0]),n=[];for(let i of t){let a=n[n.length-1];a&&a[2]===i[2]&&a[4]===i[4]&&Math.abs(a[1]-i[0])<.3&&(i[3]==="m"&&a[1]-a[0]<8)?a[1]=i[1]:n.push([...i])}return s.pl[e]=n}var ay=(s,e,t)=>{let n=s.hb[e],i=(t+s.HL)/(2*s.HL)*120,a=Math.max(0,Math.min(119,Math.floor(i)));return n[a]+(n[a+1]-n[a])*Math.max(0,Math.min(1,i-a))};function yd(s,e,t,n,i){let a=s.nav,r=a.HX[e],o=11.4*2*t,l=(r*2+1.2)*n,c=p=>o/2-p*t,h=p=>l/2-p*n,d=p=>p.toFixed(1),f="",u="";for(let p=0;p<=60;p++){let b=-r+p/60*r*2,M=ay(a,e,b);f+=(p?"L":"M")+d(c(M))+" "+d(h(b)),u="L"+d(c(-M))+" "+d(h(b))+u}let g=`<path class="hl" d="${f}${u}Z"/>`,x="c"+e+(i?"b":"s");g=`<clipPath id="${x}"><path d="${f}${u}Z"/></clipPath>`+g+`<g clip-path="url(#${x})">`,nc(s,e).forEach((p,b)=>{let M=p[2]<0?c(-3.2):c(11.4),v=(11.4-3.2)*t,S=h(p[1]),T=(p[1]-p[0])*n;g+=`<g class="rm ${sy[p[3]]}" ${i?`data-i="${b}" role="button" tabindex="0" aria-label="${p[4]}, go there"`:""}><rect x="${d(M)}" y="${d(S)}" width="${d(v)}" height="${d(T)}"/>${i?`<text x="${d(p[2]<0?c(-3.2)+8:c(3.2)-8)}" y="${d(S+T/2+4.5)}" text-anchor="${p[2]<0?"start":"end"}">${p[4]}</text>`:""}</g>`});let m=(p,b,M)=>{let v=c(p.y1),S=(p.y1-p.y0)*t,T=h(p.x1),y=(p.x1-p.x0)*n;g+=`<g class="rp" ${i?`data-r="${M?1:-1}" role="button" tabindex="0" aria-label="${b}"`:""}><rect x="${d(v)}" y="${d(T)}" width="${d(S)}" height="${d(y)}"/>`;for(let w=1;w<y/(i?13:4);w++)g+=`<path d="M${d(v)} ${d(T+w*(i?13:4))}h${d(S)}"/>`;if(i){let w=v+S/2,P=Math.max(62,w);g+=`<rect class="lb" x="${d(P-58)}" y="${d(T+y/2-21)}" width="116" height="42" rx="10"/><text x="${d(P)}" y="${d(T+y/2-4)}" text-anchor="middle">${b.split(",")[0]}</text><text x="${d(P)}" y="${d(T+y/2+14)}" text-anchor="middle">${b.split(", ")[1]}</text>`}g+="</g>"};return a.ramps.forEach((p,b)=>{b===e&&m(p,"Ramp up, to "+["middle deck","upper deck"][b],1),b===e-1&&m(p,"Ramp down, to "+["lower deck","middle deck"][b],0)}),g+="</g>",e===1&&(g+=`<g class="dr" ${i?'data-door="1" role="button" tabindex="0" aria-label="Door, go there"':""}><rect x="${d(c(-10.6))}" y="${d(h(2.2))}" width="${d(t*.9)}" height="${d(4.4*n)}"/>${i?`<rect x="${d(c(-3.2))}" y="${d(h(4.5))}" width="${d(7.2*t)}" height="${d(9*n)}" fill="transparent" stroke="none"/><text x="${d(c(-3.2)+8)}" y="${d(h(0)+5)}">Door</text>`:""}</g>`),i&&(g+=`<text class="ai" x="${d(o/2)}" y="${d(h(r-4))}" text-anchor="middle">Walkway</text>`),{s:g,W:o,H:l,X:c,Y:h}}var _d='<circle r="9" class="m0"/><path class="m1" d="M0-6.4 4.4 5 0 2.4-4.4 5Z"/>';var ry=s=>{let e=document.createElement("template");return e.innerHTML=s.trim(),e.content.firstChild},dn=s=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,rn={film:dn('<path d="M8 5.500v13l11-6.500Z" fill="currentColor"/>'),pause:dn('<path d="M8.500 6v12M15.500 6v12" stroke-width="3.4"/>'),cc:dn('<rect x="3" y="5.500" width="18" height="13" rx="3"/><path d="M10.500 10.500c-.6-.6-3-.8-3 1.500s2.400 2.100 3 1.500M16.500 10.500c-.6-.6-3-.8-3 1.500s2.400 2.100 3 1.500"/>'),out:dn('<path d="M3 9.5 14 6l7 2.5v8L10 19l-7-2.5Z"/><path d="M3 9.5 10 12v7M10 12l11-3.500"/>'),cut:dn('<path d="M3 5.500h18v13H3ZM3 10h18M3 14.300h18M9 5.500V10M15 10v4.300M9 14.300v4.200"/>'),walk:dn('<circle cx="12.500" cy="4.500" r="2"/><path d="m8 21 2.500-6 .5-6 4 2.500 3 .5M13.500 14.500 15.500 21M7.500 12l.8-2.500L11 9"/>'),story:dn('<path d="M12 6.500C10 5 7 4.500 3.500 4.500v13.500c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500ZM12 6.500V20"/>'),first:dn('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>'),third:dn('<circle cx="12" cy="6" r="3"/><path d="M6.5 20.5c0-5 2.2-8 5.5-8s5.5 3 5.5 8Z"/>'),top:dn('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M6.5 9h4M17.5 9h-3M6.5 15h3M17.5 15h-4"/>'),on:dn('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'),off:dn('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>'),cmp:dn('<path d="M3 20.5h18M5.5 20.5v-8h4v8M14.5 20.5v-14l2-3 2 3v14"/>'),reset:dn('<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4.5V9h4.5"/>')},oy=[["first","First person"],["third","Third person"],["top","Top view"]],ly=[["out","Outside"],["cut","Cutaway"],["walk","Walk"],["story","Story"]],Sa=["Lower deck","Middle deck","Upper deck"],rp='<svg class="ak-ar" viewBox="0 0 112 112" aria-hidden="true"><path d="m50 13 6-6 6 6M50 99l6 6 6-6M13 50l-6 6 6 6M99 50l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';function op(s,e){let t=ry(`<div class="ak"><canvas class="ak-c" tabindex="0" aria-label="3D model of Noah\u2019s ark"></canvas>
   <div class="ak-pad" data-p="walk" aria-hidden="true">${rp}<i>Walk</i></div><div class="ak-pad ak-look" data-p="look" aria-hidden="true">${rp}<i>Look</i></div>
   ${e.switch?'<div class="ak-seg ak-sw" role="group" aria-label="Shape of the ark"><button type="button" data-s="box">Box</button><button type="button" data-s="ship">Ship</button></div>':""}
   <div class="ak-side"><button type="button" class="ak-rb ak-md" aria-haspopup="menu" aria-expanded="false" aria-label="Story. Change the view"><b>${rn.story}</b>Story</button><button type="button" class="ak-rb ak-vb" aria-haspopup="menu" aria-expanded="false"><b>${rn.first}</b>View</button><button type="button" class="ak-rb ak-rs"><b>${rn.reset}</b>Reset</button><button type="button" class="ak-rb ak-snd" aria-pressed="false"><b>${rn.off}</b>Sound</button><button type="button" class="ak-rb ak-fb" hidden><b>${rn.film}</b>Film</button><button type="button" class="ak-rb ak-cp"><b>${rn.cmp}</b>Size</button>
    <div class="ak-pop" role="menu" aria-label="View" hidden>${oy.map(R=>`<button type="button" role="menuitemradio" data-pv="${R[0]}">${rn[R[0]]}${R[1]}</button>`).join("")}</div></div>
   <div class="ak-pop ak-mp" role="menu" aria-label="Change the view" hidden>${ly.map(R=>`<button type="button" role="menuitemradio" data-md="${R[0]}">${rn[R[0]]}${R[1]}</button>`).join("")}</div>
   <button type="button" class="ak-mm" aria-label="Map of this deck"><svg viewBox="0 0 72 104" aria-hidden="true"></svg><span>Map</span></button>
   <div class="ak-tb" aria-hidden="true" hidden></div><section class="ak-st" aria-label="The flood, stop by stop" hidden><span class="ak-g"></span><div class="ak-sth"><button type="button" class="ak-pv" aria-label="Stop before">\u2039</button><button type="button" class="ak-all" aria-haspopup="dialog"><h3></h3><small></small></button><button type="button" class="ak-nx" aria-label="Next stop">\u203A</button></div><div class="ak-tl"><div class="ak-dots" aria-hidden="true"></div><input type="range" min="1" step="1" aria-label="Timeline of the flood"></div><span class="ak-sr" aria-live="polite"></span></section>
   <div class="ak-lb" aria-hidden="true"></div><div class="ak-cb" hidden><div class="ak-seg ak-hw" role="group" aria-label="Compare"><button type="button" data-w="0">Height</button><button type="button" data-w="1">Width</button></div><button type="button" class="ak-ch ak-cn"></button><button type="button" class="ak-ch ak-ce" aria-pressed="false">On its end</button><button type="button" class="ak-ch ak-cx" aria-label="Stop comparing">\xD7</button></div>
   <div class="ak-tip${e.switch?" lo":""}" role="status" hidden></div>
   <div class="ak-b"><div class="ak-row" role="group" aria-label="Go to"></div><div class="ak-seg" role="group" aria-label="Mode"><button type="button" data-m="out">Outside</button><button type="button" data-m="cut">Cutaway</button><button type="button" data-m="walk">Walk</button><button type="button" data-m="story">Story</button></div></div>
   <div class="ak-fm" role="region" aria-label="The flood, a short film" hidden><div class="fm-fade"></div><p class="fm-part"></p><p class="fm-cc"></p><div class="fm-top"><button type="button" class="ak-ch fm-x" aria-label="Leave the film">\xD7</button><span></span><button type="button" class="ak-ch fm-c" aria-pressed="true">Captions</button><button type="button" class="ak-ch fm-v" aria-pressed="true">Voice</button></div><p class="fm-wt" role="status">Loading the reading\u2026</p><div class="fm-end" hidden><h3>The flood</h3><p>Genesis 7:1\u20134 and 7:11\u201324</p><p class="fm-cr"></p><button type="button" class="ak-ch fm-ag">Play again</button><button type="button" class="ak-ch fm-bk">Back to the story</button></div><div class="fm-ctl"><button type="button" class="fm-p" aria-label="Play">${rn.film}</button><div class="fm-bar"><div class="fm-tr" aria-hidden="true"></div><input type="range" min="0" step="1" aria-label="Place in the film"></div><span class="fm-t"></span></div></div>
   <div class="ak-ld"><span role="status">Loading the ark</span><div><i></i></div><button type="button" class="ak-ch" hidden>Try again</button></div><section class="ak-sh" hidden aria-label="Part of the ark"><span class="ak-g"></span><div class="ak-in"></div></section></div>`);s.appendChild(t);let n=R=>t.querySelector(R),i=(R,_)=>t.querySelectorAll(R).forEach(_),a=n(".ak-tip"),r=n(".ak-row"),o=n(".ak-sh"),l=n(".ak-ld"),c=n(".ak-vb"),h=n(".ak-lb"),d=n(".ak-pop"),f,u=(R,_=3800)=>{a.textContent=R,a.hidden=!1,clearTimeout(f),_&&(f=setTimeout(()=>a.hidden=!0,_))},g=async(R,_)=>{let A=await fetch(e.file?e.file(R):e.base+"out/"+R+".glb");if(!A.ok)throw new Error("file "+A.status);let V=e.sizes?.[R]||5e6;if(!A.body)return A.arrayBuffer();let D=A.body.getReader(),O=[],ae=0;for(;;){let{done:me,value:be}=await D.read();if(me)break;O.push(be),ae+=be.length,n(".ak-ld i").style.width=Math.min(100,ae/V*100)+"%"}let ge=new Uint8Array(ae),re=0;for(let me of O)ge.set(me,re),re+=me.length;if(ge[0]!==31||ge[1]!==139)return ge.buffer;if(typeof DecompressionStream>"u")throw new Error("old browser");return new Response(new Blob([ge]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},x={"-1":[0,-40.5,Math.PI/2,.06],0:[-11,0,0,-.03],1:[0,-8.6,Math.PI/2,-.03],2:[-20,0,Math.PI,-.02]};r.innerHTML=[["Door",-1],["Lower",0],["Middle",1],["Upper",2]].map(([R,_])=>`<button type="button" class="ak-ch" data-d="${_}">${R}</button>`).join("");let m=R=>r.querySelectorAll("button").forEach(_=>_.setAttribute("aria-pressed",+_.dataset.d===R)),p=n(".ak-fm"),b=p.querySelector(".fm-c"),M=p.querySelector(".fm-v"),v=p.querySelector(".fm-p"),S=p.querySelector("input"),T=p.querySelector(".fm-t"),y=p.querySelector(".fm-cc"),w=R=>Math.floor(R/60)+":"+String(Math.floor(R%60)).padStart(2,"0"),P,C=0,k=1,N=e.reading?1:0,B,L=0,H="";S.max=Math.floor(Pn),p.querySelector(".fm-tr").innerHTML=Ss.map((R,_)=>`<i style="flex:${((Ss[_+1]?.t??Pn)-R.t).toFixed(1)}"><b></b></i>`).join("");function X(R,_){let A=k&&R?_.v+R:"";A!==H&&(H=A,y.hidden=!A,A&&(y.innerHTML=`<small>Genesis 7:${_.v}${_.who==="G"?" \xB7 God":""}</small>${R}`))}function q(R){et||(S.value=R);let _=w(R)+" / "+w(Pn);T.textContent!==_&&(T.textContent=_,S.setAttribute("aria-valuetext",`${w(R)} of ${w(Pn)}. ${[...Ss].reverse().find(A=>R>=A.t)?.n||Ss[0].n}`)),p.querySelectorAll(".fm-tr b").forEach((A,V)=>{let D=Ss[V].t,O=Ss[V+1]?.t??Pn;A.style.width=Math.max(0,Math.min(1,(R-(V?D:0))/(O-(V?D:0))))*100+"%"})}let se="";function j(R){if(R===se)return;let _=p.querySelector(".fm-part");se=R,R&&(_.textContent=R),_.classList.toggle("on",!!R)}let $=()=>{p.classList.remove("hush"),clearTimeout(B),P.play&&(B=setTimeout(()=>{p.querySelector(".fm-ctl :focus-visible,.fm-top :focus-visible")||p.classList.add("hush")},3200))},ee=()=>{v.innerHTML=P.play?rn.pause:rn.film,v.setAttribute("aria-label",P.play?"Pause":"Play"),$()};function Ae(R){if(R&&(e.hush?.(),N&&P.voice&&navigator.onLine===!1&&!C&&(P.voice=0,N=0,M.setAttribute("aria-pressed","false"),M.textContent="No signal")),p.querySelector(".fm-end").hidden=!0,R){P.run=(P.run||0)+1;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}G.sound.set(!0),P.start()}else P.pause();ee()}function Ce(){G.sound.film=null,G.sound.set(!1),p.querySelector(".fm-end").hidden=!1,X("",null),ee()}function K(R){le(),We(),L=G.sound.is,a.hidden=!0,p.hidden=!1,t.classList.add("fmo"),P.god=ct,P.open(+R||0),p.querySelector(".fm-cr").textContent=e.reading?Ne():"",Ae(1),setTimeout(()=>v.focus({preventScroll:!0}),60)}function ue(){if(!p.hidden){P.close(),clearTimeout(B),p.hidden=!0,t.classList.remove("fmo");try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}G.sound.set(L),ie="story",G.eo=G.ei=void 0,tt(),de(Le,1)}}let we={H:"Barry Hays",S:"Bob Souer",G:"Jordan Gilbert"},Ne=()=>`BSB audio recordings, public domain, from openbible.com. Read by ${we.H}${P.god!=="H"?`, with God\u2019s words read by ${we[P.god]}`:""}.`;function Me(){e.reading&&e.saved?.().then(R=>{C=R},()=>{}),Z(`<div class="ak-hd"><h3>The flood, a short film</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><p>Genesis 7:11\u201324, every word of the Berean Standard Bible, in ${Math.round(Pn/60)} minutes. It opens with God speaking to Noah in 7:1\u20134.</p><p class="ak-bt fm-go"><button type="button" class="ak-rd fm-st">${rn.film} Play the film</button></p><p>The reading comes over the internet. With no signal, the film plays with captions and sounds. Captions and voice can be turned off.</p>${e.tune?'<div class="fm-tune"></div>':""}<p class="ak-no"><b>Not in the text:</b> how the fountains of the great deep looked, how the family walked, the order they went in, and every sound but the reading.</p><p class="ak-no fm-crd">${e.reading?Ne():""}</p>`),o.classList.remove("map"),n(".fm-st").onclick=()=>K(0),e.tune&&Qe()}function Be(){try{let R=JSON.parse(localStorage.getItem("verbo-film-ear")||"null");if(R){we[R.god]&&(P.god=R.god);for(let _ of["S","G"])Array.isArray(R[_])&&(P.nudge[_]=R[_].map(A=>+A||0))}}catch{}ct=P.god}let ct="S",Ge=R=>(R>0?"+":R<0?"\u2212":"")+Math.abs(R).toFixed(2)+" s";function Qe(){let R=n(".fm-tune");if(!R)return;P.god=ct;let _=ct,A=P.nudge[_];R.innerHTML=`<h4>For testing: God\u2019s voice</h4><div class="ak-seg fm-rd" role="group" aria-label="Who reads God\u2019s words">${["S","G","H"].map(D=>`<button type="button" data-g="${D}" aria-pressed="${D===_}">${we[D].split(" ")[1]}</button>`).join("")}</div>${_==="H"?"<p>One reader for everything. These times are measured, so there is nothing to set.</p>":`<p>These two moments are estimates. If one sounds off, move it, then tell Claude the numbers.</p>${[["Starts","at \u201CGo into the ark\u201D"],["Stops","after \u201CI have made\u201D"]].map(([D,O],ae)=>`<div class="fm-rw"><span><b>${D}</b> ${O}</span><button type="button" class="ak-ch" data-i="${ae}" data-x="-.25" aria-label="${D} earlier">\u2212</button><output>${Ge(A[ae])}</output><button type="button" class="ak-ch" data-i="${ae}" data-x=".25" aria-label="${D} later">+</button><button type="button" class="ak-ch fm-hr" data-h="${ae}" aria-label="Hear where it ${D.toLowerCase()}">Hear</button></div>`).join("")}`}`;let V=()=>{try{localStorage.setItem("verbo-film-ear",JSON.stringify({god:ct,...P.nudge}))}catch{}n(".fm-crd").textContent=Ne()};R.querySelectorAll("[data-g]").forEach(D=>D.onclick=()=>{ct=D.dataset.g,Qe(),V(),R.querySelector(`[data-g=${ct}]`).focus()}),R.querySelectorAll("[data-x]").forEach(D=>D.onclick=()=>{let O=+D.dataset.i;A[O]=Math.max(-12,Math.min(12,A[O]+ +D.dataset.x)),R.querySelectorAll("output")[O].textContent=Ge(A[O]),V()}),R.querySelectorAll("[data-h]").forEach(D=>D.onclick=()=>K(+D.dataset.h?Xi[1].t1-7:0))}let et=0;S.addEventListener("input",()=>{et=1,T.textContent=w(+S.value)+" / "+w(Pn),$()}),S.addEventListener("change",()=>{et=0,p.querySelector(".fm-end").hidden=!0,P.run=(P.run||0)+1,P.seek(+S.value),ee()}),S.addEventListener("keydown",R=>{let _={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[R.key];_&&(R.preventDefault(),p.querySelector(".fm-end").hidden=!0,P.run=(P.run||0)+1,P.skip(_),ee())}),v.onclick=()=>Ae(!P.play),b.onclick=()=>{k=k?0:1,b.setAttribute("aria-pressed",!!k),H="?",$()},M.onclick=()=>{N=N?0:1,M.textContent="Voice",N&&!e.reading&&(N=0),P.setVoice(N),M.setAttribute("aria-pressed",!!N),$()},p.querySelector(".fm-x").onclick=p.querySelector(".fm-bk").onclick=ue,p.querySelector(".fm-ag").onclick=()=>{P.T=0,P.shot(1),Ae(1)},p.addEventListener("click",R=>{R.target.closest("button,input,.fm-ctl")||(p.classList.contains("hush")?$():P.play&&(clearTimeout(B),p.classList.add("hush")))}),p.addEventListener("focusin",()=>P&&$()),p.addEventListener("keydown",R=>{R.key===" "&&R.target!==S&&!R.target.closest("button")&&(R.preventDefault(),Ae(!P.play)),R.key==="Escape"&&ue()});let ne=()=>{document.hidden&&!p.hidden&&P.play&&Ae(0)};document.addEventListener("visibilitychange",ne);let G,ie="out",Te="first";try{G=new Xl(n("canvas"),e.base,{keep:e.keep,dpr:e.dpr||2,get:g,ground:e.ground,home:()=>z(),onTouch:()=>We(),life:e.life,more:e.more,onDeck:R=>{m(R),In(1),u(R<0?"Outside":Sa[R],1800)},onTap:R=>R?st(R.part):le(),onSpot:R=>{if(!R)return u("Tap a spot inside the ark.");G.go(G.w.d,R.x,R.y,G.w.yaw,0),G.back3=Te==="third",G.face(),Ki(Te),u(Sa[G.w.d],1800)}}),G.life=new jl(G),G.story=new Jl(G,G.life),G.sound=new ec(G),G.marks=new $l(G),G.o.marks=e.marks,G.o.folk=e.folk,G.o.room=()=>{let R=t.getBoundingClientRect(),_=n(".ak-cb").getBoundingClientRect(),A=n(".ak-sw")?.getBoundingClientRect();return[(e.switch?A.bottom-R.top:12)+58,R.bottom-_.top+68,44,86]},G.o.dims=Ta,G.o.labels=(R,_)=>{h.innerHTML=R.map((A,V)=>`<span style="left:${(D=>Math.max(D,Math.min(t.clientWidth-D-(A[1]<178?76:0),V?1e4:_-D-6,A[0])))(16+A[2].length*3.7).toFixed(0)}px;top:${(V&&Math.abs(A[1]-R[0][1])<30&&Math.abs(A[0]-R[0][0])<110?R[0][1]+34:A[1]).toFixed(0)}px"><b>${A[2]}</b>${A[3]>=100?Math.round(A[3]):+A[3].toFixed(1)} m</span>`).join("")},G.x.push({place:()=>In()}),P=new tc(G,{caption:X,time:q,part:j,fade:R=>{p.querySelector(".fm-fade").style.opacity=R.toFixed(3)},end:Ce,wait:R=>{p.classList.toggle("wait",!!R)},stopped:()=>ee(),novoice:()=>{N=0,M.setAttribute("aria-pressed","false"),M.textContent=navigator.onLine===!1?"No signal":"No reading",p.classList.remove("wait"),$()}},e.reading),e.tune&&Be()}catch(R){return l.innerHTML="<span>This phone or browser can\u2019t show the 3D view.</span>",{back:()=>!1,dispose(){},ready:Promise.reject(R)}}let le=()=>{o.hidden=!0,o.classList.remove("map"),delete o.dataset.v,G.lift=0,G.dirty=1,ie==="story"&&Y()},Ve=n(".ak-md"),ke=n(".ak-mp"),We=()=>{ke.hidden=!0,Ve.setAttribute("aria-expanded","false"),d.hidden=!0,c.setAttribute("aria-expanded","false"),d.parentNode.style.zIndex=""};function st(R){let _=_a[R];if(!_)return le();let A=_(G.shape);a.hidden=!0,n(".ak-in").innerHTML=`<div class="ak-hd"><h3>${A.t}</h3><span class="ak-pill${A.v.length?"":" no"}">${A.v.length?"In the text":"Not in the text"}</span><button type="button" class="ak-x" aria-label="Close">\xD7</button></div>`+A.v.map(D=>`<div class="ak-v"><b>Genesis ${D}</b><span>${ya[D]}</span></div>`).join("")+(A.d?`<p>${A.d}</p>`:"")+(A.v.length?`<p class="ak-no"><b>Not in the text:</b> ${A.n[0].toLowerCase()+A.n.slice(1)}</p>`:"")+(e.read&&A.v.length?`<button type="button" class="ak-rd">Read Genesis ${A.v[0].split(":")[0]}</button>`:""),o.hidden=!1,delete o.dataset.v,G.lift=o.offsetHeight*.42,G.dirty=1,n(".ak-x").onclick=le;let V=n(".ak-rd");V&&(V.onclick=()=>e.read(A.v[0]))}function tt(){let R=ie==="walk",_=R&&G.pv!=="top";i(".ak-pad",A=>A.style.display=_?"":"none"),r.style.display=R?"":"none",c.style.display=R?"":"none",n(".ak-cp").style.display=ie==="out"&&!G.marks.m?"":"none",n(".ak-cb").hidden=!G.marks.m,n(".ak-rs").disabled=!1,n(".ak-mm").style.display=_?"":"none",n(".ak-st").hidden=ie!=="story",n(".ak-rs").style.display=ie==="story"?"none":"",a.classList.toggle("mm",_),a.style.transition=ie==="story"?"none":"",n(".ak-b").style.display=Ve.style.display="",n(".ak-b").hidden=ie==="story",Ve.hidden=n(".ak-fb").hidden=ie!=="story",i(".ak-mp button",A=>A.setAttribute("aria-checked",A.dataset.md===ie)),ie==="story"&&(a.hidden=!0),We(),i(".ak-b .ak-seg button",A=>A.setAttribute("aria-pressed",A.dataset.m===ie)),c.firstChild.innerHTML=rn[G.pv],i(".ak-side .ak-pop button",A=>A.setAttribute("aria-checked",A.dataset.pv===G.pv)),i(".ak-row button",A=>A.style.display=A.dataset.d==="-1"&&G.pv==="top"?"none":"")}function z(){if(ie==="story")return;if(G.marks.m){Ft?G.marks.wide(kn):G.marks.on(kn,Vn);return}let R=G.asp<.8;Object.assign(G.orbT,ie==="cut"?R?{th:.78,ph:1.36,r:74}:{th:.3,ph:1.4,r:104}:R?{th:1.13,ph:1.44,r:126}:{th:.55,ph:1.475,r:128}),G.orbT.t.set(R&&ie==="cut"?10:R?6:2,R?3:8,0)}function _t(R){if(le(),ie=R,Ea(),R==="story"){tt(),de(Le,1);return}G.story.off(),G.setMode(R),R==="walk"?ii(-1):(z(),u(R==="cut"?"One side is cut away to show all three decks.":"Drag to turn. Pinch to zoom. Tap a part to see its verse.")),tt()}let Le=0,ft=R=>`Genesis ${R.a}${R.b?"\u2013"+R.b.split(":")[1]:""}`,fe=Cn.length-1,mt=n(".ak-tl"),Fe=mt.querySelector("input"),He=n(".ak-tb");Fe.max=fe+1;let I=Cn.map((R,_)=>_+R.p*.55),E=I[fe],W=R=>I[R]/E*100;n(".ak-dots").innerHTML=wa.map((R,_)=>{let A=Cn.map((V,D)=>V.p===_?D:-1).filter(V=>V>=0);return`<i class="ln" data-p="${_}" style="left:${W(A[0])}%;width:${W(A[A.length-1])-W(A[0])}%"></i>`}).join("")+Cn.map((R,_)=>`<i class="dt" style="left:${W(_)}%"></i>`).join("");let ce=R=>`${R.a}${R.b?"\u2013"+R.b.split(":")[1]:""}`;function te(R){let _=Cn[R];n(".ak-sth h3").textContent=_.t,n(".ak-sth small").innerHTML=`<span>Genesis ${ce(_)}${_.w&&_.w.length<26?" \xB7":""}</span>`+(_.w?` <span>${_.w}</span>`:""),n(".ak-all").setAttribute("aria-label",`${_.t}. ${ft(_)}. ${_.w?_.w+". ":""}Open the verse`),i(".ak-dots .dt",(A,V)=>{A.className="dt"+(V<R?" on":V===R?" me":"")}),i(".ak-dots .ln",A=>A.classList.toggle("on",+A.dataset.p<=_.p)),Fe.value=R+1,Fe.setAttribute("aria-valuetext",`${R+1} of ${fe+1}. ${_.t}. ${_.w?_.w+". ":""}${wa[_.p]}`),n(".ak-pv").disabled=!R,n(".ak-nx").disabled=R===fe}let xe=0;function de(R,_){Le=Math.max(0,Math.min(fe,R));let A=Cn[Le];G.story.on(A.k,_),te(Le),Y(),!o.hidden&&o.dataset.v&&ve(1),!xe&&ie==="story"&&o.hidden&&(xe=1,u("Tap the title for the verse. Slide along the dots to move through the story.",5200))}function Y(){let R=t.getBoundingClientRect().bottom-n(".ak-st").getBoundingClientRect().top;G.lift=o.hidden?R*.5:o.offsetHeight*.5,G.dirty=1}let Z=R=>{n(".ak-in").innerHTML=R,o.hidden=!1,o.classList.add("map"),delete o.dataset.v,o.scrollTop=0,n(".ak-in").scrollTop=0,n(".ak-x").onclick=le};function ve(){let R=Cn[Le];a.hidden=!0,Z(`<div class="ak-hd ak-vh"><button type="button" class="ak-pv2" aria-label="Stop before"${Le?"":" disabled"}>\u2039</button><div><h3>${R.t}</h3><small>${wa[R.p]} \xB7 ${Le+1} of ${fe+1}</small></div><button type="button" class="ak-nx2" aria-label="Next stop"${Le<fe?"":" disabled"}>\u203A</button><button type="button" class="ak-x" aria-label="Close">\xD7</button></div>${R.w||R.i?`<p class="ak-w">${[R.w,R.i&&"Tap a person to see who it is"].filter(Boolean).join(". ")}</p>`:""}<p class="ak-v ak-fv"><b>${ft(R)}</b><span>${Kf(R.a,R.b).map(A=>`<sup>${A.split(":")[1]}</sup>${ya[A]}`).join(" ")}</span></p><p class="ak-no"><b>Not in the text:</b> ${R.n}.</p><p class="ak-dh"><b>Details to notice</b></p><ul class="ak-ul">${R.d.map(A=>`<li>${A}</li>`).join("")}</ul><div class="ak-bt">${e.read?`<button type="button" class="ak-rd ak-r1">Read ${ft(R)}</button>`:""}${e.where&&R.k==="rest"?'<button type="button" class="ak-rd ak-wh">See the map</button>':""}<button type="button" class="ak-rd ak-als">All stops</button></div>`),o.dataset.v=1,o.classList.remove("map"),Y();let _=(A,V)=>{let D=n(".ak-in "+A);D&&(D.onclick=V)};_(".ak-pv2",()=>de(Le-1)),_(".ak-nx2",()=>de(Le+1)),_(".ak-r1",()=>e.read(R.a)),_(".ak-als",F),_(".ak-wh",Se)}n(".ak-all").onclick=ve;function F(){Z(`<div class="ak-hd"><h3>The flood, Genesis 6:5 to 9:17</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div>${wa.map((A,V)=>`<p class="ak-dh"><b>${A}</b></p><div class="ak-ls ak-sl">${Cn.map((D,O)=>D.p===V?`<button type="button" data-n="${O}" aria-pressed="${O===Le}"><i>${O+1}</i><span><b>${D.t}</b><small>${ft(D)}${D.w?" \xB7 "+D.w:""}</small></span></button>`:"").join("")}</div>`).join("")}`),i(".ak-sl button",A=>A.onclick=()=>{le(),de(+A.dataset.n)});let R=n(".ak-sl [aria-pressed=true]"),_=n(".ak-in");_.scrollTop=Math.max(0,R.getBoundingClientRect().top-_.getBoundingClientRect().top-_.clientHeight*.4)}let Q=null,J=0,ye,pe=R=>{let _=n(".ak-dots").getBoundingClientRect(),A=Math.max(0,Math.min(1,(R-_.left)/_.width))*E,V=0;for(let D=1;D<=fe;D++)Math.abs(I[D]-A)<Math.abs(I[V]-A)&&(V=D);return V},_e=R=>{let _=Cn[R],A=n(".ak-dots").getBoundingClientRect(),V=t.getBoundingClientRect();He.innerHTML=`<small>${wa[_.p]} \xB7 ${R+1} of ${fe+1}</small><b>${_.t}</b>${_.w?`<span>${_.w}</span>`:""}`,He.hidden=!1;let D=He.offsetWidth/2,O=A.left-V.left+A.width*W(R)/100;He.style.left=Math.max(D+10,Math.min(V.width-D-10,O))+"px",He.style.bottom=V.bottom-n(".ak-st").getBoundingClientRect().top+10+"px",He.style.setProperty("--x",O+"px")},Ie=-1;mt.addEventListener("pointerdown",R=>{R.button||(Q=R.clientX,J=0,Ie=Le,mt.setPointerCapture(R.pointerId),R.preventDefault())}),mt.addEventListener("pointermove",R=>{if(Q===null||!J&&Math.abs(R.clientX-Q)<7)return;J=1,a.hidden=!0;let _=pe(R.clientX);_e(_),_!==Ie&&(Ie=_,te(_),mt.classList.add("dr"),navigator.vibrate?.(4),clearTimeout(ye),ye=setTimeout(()=>{Le!==Ie&&de(Ie)},220))});let $e=R=>{if(Q!==null){if(Q=null,mt.classList.remove("dr"),He.hidden=!0,clearTimeout(ye),R.type==="pointercancel"){te(Le);return}J?Le!==Ie&&de(Ie):F()}};mt.addEventListener("pointerup",$e),mt.addEventListener("pointercancel",$e),Fe.addEventListener("input",()=>de(+Fe.value-1)),Fe.addEventListener("keydown",R=>{(R.key==="Enter"||R.key===" ")&&(R.preventDefault(),F())});let he=null;n(".ak-st").addEventListener("pointerdown",R=>{he=R.target.closest(".ak-tl")?null:R.clientY}),n(".ak-st").addEventListener("pointermove",R=>{he!==null&&he-R.clientY>26&&(he=null,Oe=1,setTimeout(()=>Oe=0,350),ve())});let Oe=0;n(".ak-st").addEventListener("click",R=>{Oe&&(R.stopPropagation(),R.preventDefault())},!0);let Ye=()=>{let R=Cn[Le];n(".ak-sr").textContent=`${Le+1} of ${fe+1}. ${R.t}. ${R.w||""}`};n(".ak-pv").onclick=()=>{de(Le-1),Ye()},n(".ak-nx").onclick=()=>{de(Le+1),Ye()};async function Se(){let R=Le,_=await e.where();ie!=="story"||Le!==R||(n(".ak-in").innerHTML=`<div class="ak-hd"><h3>The mountains of Ararat</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><div class="ak-am">${_}</div><p class="ak-v"><b>Genesis 8:4</b><span>On the seventeenth day of the seventh month, the ark came to rest on the mountains of Ararat.</span></p><p>The verse names a mountain region, not one peak. Ararat is the same name as Urartu, a kingdom around Lake Van.</p><p class="ak-no"><b>Not in the text:</b> which mountain, and the way the ark drifted, so no route is drawn. Linking it to today\u2019s Mount Ararat is a later tradition. The shaded edge is approximate.</p>${e.credit?`<p class="ak-cr">${e.credit}</p>`:""}`,o.hidden=!1,delete o.dataset.v,o.scrollTop=0,n(".ak-in").scrollTop=0,n(".ak-x").onclick=le)}let dt=-9,At;function In(R){if(ie!=="walk"||!G?.m?.more||G.pv==="top")return;let _=G.w,A=n(".ak-mm svg"),V=G.shape+(G.outside?1:_.d);(V!==dt||R)&&(dt=V,At=yd(G.m,G.outside?1:_.d,2.7,2.7),A.innerHTML=`<g class="mv">${At.s}</g><g class="me">${_d}</g>`),A.querySelector(".mv").setAttribute("transform",`translate(${(36-At.W/2).toFixed(1)} ${(52-At.Y(_.x)).toFixed(1)})`);let D=Math.max(8,Math.min(64,36-_.y*2.7));A.querySelector(".me").setAttribute("transform",`translate(${D.toFixed(1)} 52) rotate(${(-_.yaw*57.2958).toFixed(1)}) scale(.82)`)}function Ts(R){if(!G.m.more)return;let _=G.w,A=G.outside?-1:_.d;R??=Math.max(0,A<0?1:A),We(),a.hidden=!0;let V=Math.min(t.clientWidth,640)-40,D=yd(G.m,R,V/22.8,9.9,1),O=A===R?`<g class="me" transform="translate(${D.X(_.y).toFixed(1)} ${D.Y(_.x).toFixed(1)}) rotate(${(-_.yaw*57.2958).toFixed(1)}) scale(1.45)">${_d}</g>`:"",ae=()=>{if(A<0)return"You are outside, by the ramp to the door.";let be=nc(G.m,_.d).map(Re=>[Re,Math.max(0,Re[0]-_.x,_.x-Re[1])+(Math.sign(_.y||1)===Re[2]?0:1)]).sort((Re,qe)=>Re[1]-qe[1])[0];return`You are on the ${Sa[_.d].toLowerCase()}${_.d===1&&Math.abs(_.x)<4?", by the door":be?", by "+({Stall:"an empty stall",Pen:"an empty pen",Window:"the window"}[be[0][4]]||(/^Noah/.test(be[0][4])?be[0][4]:"the "+be[0][4].toLowerCase())):""}.`};n(".ak-in").innerHTML=`<div class="ak-mh"><div class="ak-hd"><h3>Map of the ark</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><p class="ak-you">${ae()} Tap a place to go there.</p><div class="ak-seg ak-dk" role="group" aria-label="Deck">${["Lower","Middle","Upper"].map((be,Re)=>`<button type="button" data-k="${Re}" aria-pressed="${Re===R}">${be}</button>`).join("")}</div></div><svg class="ak-plan" width="${D.W.toFixed(0)}" height="${D.H.toFixed(0)}" viewBox="0 0 ${D.W.toFixed(1)} ${D.H.toFixed(1)}">${D.s}${O}</svg><p class="ak-no"><b>Not in the text:</b> this layout. Genesis 6:14 and 6:16 mention rooms and three decks, not where each room was.</p>`,o.hidden=!1,o.classList.add("map"),G.lift=0,n(".ak-x").onclick=le;let ge=n(".ak-in");ge.scrollTop=A===R?Math.max(0,n(".ak-plan").getBoundingClientRect().top-ge.getBoundingClientRect().top+D.Y(_.x)-ge.clientHeight*.58):R===1?Math.max(0,D.H/2-ge.clientHeight*.3):0,i(".ak-dk button",be=>be.onclick=()=>Ts(+be.dataset.k));let re=(be,Re,qe)=>{le(),G.pv==="top"&&(G.pv=Te),G.go(R,be,Re,qe,G.pv==="third"?-.12:-.05),m(R),tt(),u(Sa[R],1800)},me=be=>{let Re=be.target.closest("[data-i],[data-r],[data-door]");if(!Re)return;if(Re.dataset.door)return re(0,-8.6,-Math.PI/2);if(Re.dataset.r){let yt=G.m.nav.ramps[Re.dataset.r==="1"?R:R-1];return Re.dataset.r==="1"?re(yt.x0-1.6,5,0):re(yt.x1+1.6,5,Math.PI)}let qe=nc(G.m,R)[+Re.dataset.i],Pe=(qe[0]+qe[1])/2,ot=qe[1]-qe[0]>6,Et=qe[3]==="m";re(ot&&!Et?Pe-1.15:Et?Pe-.7:Pe,Et?-qe[2]*1.9:qe[2]*1.5,qe[2]*Math.PI/2-(Et?qe[2]*.16:0))};n(".ak-plan").onclick=me,n(".ak-plan").onkeydown=be=>{(be.key==="Enter"||be.key===" ")&&(be.preventDefault(),me(be))}}function Ta(R){let _=t.clientWidth,A=R.map(D=>{let[O,ae]=D.a,[ge,re]=D.b,me=Math.hypot(ge-O,re-ae)||1,be=-(re-ae)/me*6,Re=(ge-O)/me*6;return`<path d="M${O} ${ae}L${ge} ${re}M${O-be} ${ae-Re}l${be*2} ${Re*2}M${ge-be} ${re-Re}l${be*2} ${Re*2}"/>`}).join("").replace(/\d+\.\d+/g,D=>(+D).toFixed(1)),V=Math.min(R[0].a[0],R[0].b[0]);h.innerHTML=`<svg width="100%" height="100%"><g class="h">${A}</g><g>${A}</g></svg>`+R.map(D=>{let O=(D.a[0]+D.b[0])/2,ae=(D.a[1]+D.b[1])/2,ge=`${D.t?`<b>${D.t}</b>`:""}${D.n}`,re=Math.max((D.t||"").length*3.9,D.n.length*3.5)+12;if(D.at==="r"||D.at==="l")return`<span class="v" style="left:${(D.at==="r"?Math.min(_-18,O+20):Math.max(D.t?26:18,O-(D.t?28:20))).toFixed(0)}px;top:${ae.toFixed(0)}px">${ge}</span>`;let me=D.at==="t"?Math.max(re+6,Math.min(V-re-6,O)):Math.max(re+6,Math.min(_-re-6,O));return`<span class="${D.at}" style="left:${me.toFixed(0)}px;top:${(ae+(D.at==="t"?-8:8)).toFixed(0)}px">${ge}</span>`}).join("")}let kn,Vn=0,Ft=0;async function Zt(R,_){le(),Ft&&!Ql.some(A=>A.k===R)&&(R="bball"),!Ft&&!Zl.some(A=>A.k===R)&&(R="rizal"),kn=R,Vn=_,h.innerHTML="",n(".ak-cb").hidden=!1,n(".ak-ce").hidden=!!Ft,await(Ft?G.marks.wide(R):G.marks.on(R,_)),a.hidden=!0,n(".ak-cn").textContent="Change",n(".ak-ce").setAttribute("aria-pressed",!!_),i(".ak-hw button",A=>A.setAttribute("aria-pressed",+A.dataset.w===Ft)),tt()}let Ea=()=>{G.marks.off(),h.innerHTML=""};function ji(){We(),a.hidden=!0;let R=Ft?Ql:Zl,_={};for(let A of R)(_[A.s+"|"+A.u]||=[]).push(A.t);n(".ak-in").innerHTML=`<div class="ak-hd"><h3>Compare the size</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><div class="ak-seg ak-dk ak-wh2" role="group" aria-label="Compare"><button type="button" data-w="0" aria-pressed="${!Ft}">Height</button><button type="button" data-w="1" aria-pressed="${!!Ft}">Width</button></div><p class="ak-you">${Ft?"Genesis 6:15 makes the ark 300 cubits long and 50 wide. With an 18-inch cubit, that is about 137 m by 22.9 m.":"With an 18-inch cubit, the ark is about 137 m long and 14 m high. Pick a landmark to stand beside it."}</p><div class="ak-ls">${R.map(A=>`<button type="button" data-l="${A.k}" aria-pressed="${kn===A.k&&!!G.marks.m}"><span><b>${A.t}</b><small>${A.p}. ${A.d}</small></span><i>${Ft?(/^About|^Base/.test(A.n[0])?"About ":"")+(A.one||(A.g[0]===24.93?"24.9 m":A.g[0]===230.3?"230 m":A.g[0]+" m")):A.h+" m"}</i></button>`).join("")}</div><p class="ak-no"><b>${Ft?"Widths":"Heights"}:</b> ${Object.entries(_).map(([A,V])=>{let[D,O]=A.split("|");return`${V.join(", ")}: <a href="${O}" target="_blank" rel="noopener">${D}</a>`}).join("; ")}. ${Ft?"\u201CAbout\u201D means we measured it on a map, because we found no published width. ":""}The shapes here are simple.</p>`,o.hidden=!1,n(".ak-in").scrollTop=0,n(".ak-x").onclick=le,i(".ak-ls button",A=>A.onclick=()=>Zt(A.dataset.l,Vn)),i(".ak-wh2 button",A=>A.onclick=()=>{Ft=+A.dataset.w,!!G.marks.m?Zt(kn,Vn).then(ji):ji()})}i(".ak-hw button",R=>R.onclick=()=>{Ft=+R.dataset.w,Zt(kn,Vn)});let Nr=(R,_)=>(Ft=R,Zt(_||kn,0));n(".ak-cp").onclick=n(".ak-cn").onclick=ji,n(".ak-ce").onclick=()=>Zt(kn,Vn?0:1),n(".ak-cx").onclick=()=>_t("out"),n(".ak-mm").onclick=()=>Ts(),n(".ak-snd").onclick=async()=>{let R=!G.sound.is,_=n(".ak-snd");We(),await G.sound.set(R),_.setAttribute("aria-pressed",R),_.querySelector("b").innerHTML=R?rn.on:rn.off,ie!=="story"&&u(R?"Sound on. You hear each step, and the wood creaking.":"Sound off",2600)};function ii(R){let _=x[R];R<0&&G.pv==="top"&&(G.pv=Te),G.go(R,_[0],_[1],_[2],G.pv==="third"?-.12:_[3]),m(R),tt(),u(G.pv==="top"?Sa[R]+" from above. Tap a spot to go there.":R<0?"Left pad walks. Right pad looks around, up and down.":["Lower deck","Middle deck, by the door","Upper deck"][R]+". Tap anything to see its verse.")}function Ki(R){le(),G.pv!=="top"&&(Te=G.pv),G.setView(R),R!=="top"&&(Te=R),m(G.outside?-1:G.w.d),tt(),u({first:"First person",third:"Third person",top:Sa[G.w.d]+" from above. Tap a spot to go there."}[R],R==="top"?3800:1600)}n(".ak-fb").onclick=()=>{We(),Me()},Ve.onclick=()=>{let R=ke.hidden;le(),We(),ke.hidden=!R,Ve.setAttribute("aria-expanded",R),R&&(ke.style.top=Ve.offsetTop+Ve.parentNode.offsetTop+"px")},i(".ak-mp button",R=>R.onclick=()=>{We(),G.m&&_t(R.dataset.md)}),i(".ak-b .ak-seg button",R=>R.onclick=()=>{G.m&&_t(R.dataset.m)}),r.onclick=R=>{let _=R.target.closest("button");_&&(le(),ii(+_.dataset.d))},c.onclick=()=>{let R=d.hidden;le(),d.hidden=!R,d.parentNode.style.zIndex=R?6:"",c.setAttribute("aria-expanded",R)},i(".ak-side .ak-pop button",R=>R.onclick=()=>Ki(R.dataset.pv)),n(".ak-rs").onclick=()=>{We(),G.m&&G.reset()},i(".ak-pad",R=>{let _=R.querySelector("i"),A=R.dataset.p==="look",V=(O,ae)=>{A?G.look={x:O,y:-ae}:G.mv={f:-ae,s:O},_.style.transform=O||ae?`translate(${O*32}px,${ae*32}px)`:""},D=O=>{let ae=R.getBoundingClientRect(),ge=(O.clientX-ae.left-56)/40,re=(O.clientY-ae.top-56)/40,me=Math.hypot(ge,re);me>1&&(ge/=me,re/=me),Math.abs(ge)<.12&&(ge=0),Math.abs(re)<.12&&(re=0),V(ge,re)};R.addEventListener("pointerdown",O=>{R.setPointerCapture(O.pointerId),le(),We(),D(O),O.preventDefault()}),R.addEventListener("pointermove",O=>{R.hasPointerCapture(O.pointerId)&&D(O)});for(let O of["pointerup","pointercancel","lostpointercapture"])R.addEventListener(O,()=>V(0,0))});let Fr=R=>i(".ak-sw button",_=>_.setAttribute("aria-pressed",_.dataset.s===R)),Ti=R=>{l.hidden=!1,l.firstChild.textContent=R||"Loading the ark",n(".ak-ld div").style.display=R?"none":"",n(".ak-ld button").hidden=!R},Es=0;async function Ur(R){let _=++Es;Fr(R),le(),G.models[R]||(Ti(""),n(".ak-ld i").style.width="0");try{if(await G.load(R),_!==Es||G.dead||(await G.show(R),await G.life.add(R),_!==Es||G.dead))return;dt=-9,l.hidden=!0,e.onShape?.(R)}catch(A){if(_!==Es||G.dead)return;throw n(".ak-ld button").onclick=()=>Ji(R),Ti(navigator.onLine===!1?"This shape isn\u2019t saved on this phone yet. Connect to the internet, then try again.":"The ark didn\u2019t load."),console.error(A),A}}async function Ji(R){ue();let _=!G.m,A={...G.w},V=G.outside;try{await Ur(R)}catch{return}if(G.shape===R){if(_)return _t("out");if(ie==="story")return de(Le,1);if(G.marks.m)return Zt(kn,Vn);if(G.setMode(ie),ie==="walk"){G.w=A,G.outside=V;let D=G.m.nav.F;!V&&G.floor(A.x,A.y,D[A.d])===null?ii(A.d):V||(G.w.z=D[A.d]),G.vis()}}}i(".ak-sw button",R=>R.onclick=()=>{(R.dataset.s!==G.shape||!l.hidden)&&Ji(R.dataset.s)});let Ei=null;o.addEventListener("pointerdown",R=>{R.target.closest(".ak-g,.ak-hd")&&!R.target.closest("button")&&(Ei=R.clientY,o.setPointerCapture(R.pointerId))}),o.addEventListener("pointermove",R=>{Ei!==null&&(o.style.transform=`translateY(${Math.max(0,R.clientY-Ei)}px)`)});let Or=R=>{if(Ei===null)return;let _=R.clientY-Ei;Ei=null,o.style.transform="",_>60&&le()};o.addEventListener("pointerup",Or),o.addEventListener("pointercancel",Or),tt();let sc=Ji(e.shape||"box");return{V:G,R:t,mode:_t,deck:ii,part:st,view:Ki,stop:de,story:(R,_)=>{let A=tp(R,_);Le=A<0?0:A,ie==="story"?de(Le):_t("story")},map:Ts,size:Zt,sizes:ji,width:Nr,shape:Ji,close:le,ready:sc,say:u,film:K,card:()=>{We(),Me()},get reel(){return P},leave:ue,back:()=>p.hidden?!d.hidden||!ke.hidden?(We(),!0):o.hidden?ie==="walk"&&G.pv==="top"?(Ki(Te),!0):!1:(le(),!0):(ue(),!0),dispose:()=>{P?.close(),document.removeEventListener("visibilitychange",ne),clearTimeout(f),G.dispose(),t.remove()}}}var lp=`.ak{position:relative;flex:1 1 0;min-height:0;overflow:hidden;background:#9db4c8;font-family:Inter,system-ui,sans-serif;color:var(--ink,#1C1D1A);-webkit-user-select:none;user-select:none}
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
.fm-wt{position:absolute;left:50%;top:44%;transform:translateX(-50%);margin:0;background:rgba(14,15,13,.74);border-radius:22px;padding:10px 18px;font:500 calc(15px*var(--ts,1))/1.3 Inter,system-ui,sans-serif;visibility:hidden}.ak-fm.wait .fm-wt{visibility:visible}
.fm-tune{background:var(--chip,#CACCC6);border-radius:16px;padding:12px 14px;margin:12px 0}.fm-tune h4{font:600 calc(15px*var(--ts,1))/1.3 Inter,system-ui,sans-serif;margin:0 0 8px}.fm-tune p{margin:8px 0}.fm-rd{width:100%}.fm-rd button{flex:1}.fm-rw{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px}.fm-rw span{flex:1 0 100%}.fm-rw output{min-width:76px;text-align:center;font-variant-numeric:tabular-nums}.ak .fm-rw .ak-ch{min-width:44px;background:var(--surface,#EFF1EA)}.ak .fm-hr{margin-left:auto}
`;async function ic(s){let e=await fetch(s);if(!e.ok)throw new Error("file "+e.status);let t=new Uint8Array(await e.arrayBuffer());if(t[0]!==31||t[1]!==139)return t.buffer;if(typeof DecompressionStream>"u")throw new Error("old browser");return new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function BM(s,e){if(!document.getElementById("ak-css")){let t=document.createElement("style");t.id="ak-css",t.textContent=lp,document.head.append(t)}return op(s,{life:()=>ic(e.base+"life1.gz"),folk:()=>ic(e.base+"folk1.gz"),marks:()=>ic(e.base+"marks1.gz"),more:async t=>JSON.parse(new TextDecoder().decode(await ic(e.base+t+"1-more.gz"))),...e})}export{BM as mount};
