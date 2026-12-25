/* Verbo 3D ark viewer, built from tools/ark. Includes three.js 0.187.0 and meshoptimizer 1.3.0, both MIT, see licences.txt. */
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bu=0,Jc=1,xu=2;var va=1,vu=2,ar=3,mn=0,jt=1,wt=2,fs=0,or=1,ps=2,Yc=3,$c=4,yu=5;var ms=100,_u=101,Mu=102,wu=103,Su=104,Tu=200,Eu=201,Au=202,Ru=203,Zc=204,Qc=205,Cu=206,Pu=207,Iu=208,ku=209,Lu=210,Du=211,Nu=212,Fu=213,Uu=214,mo=0,go=1,bo=2,Bs=3,xo=4,vo=5,yo=6,_o=7,eh=0,Ou=1,Bu=2,ei=0,th=1,nh=2,ih=3,ya=4,sh=5,rh=6,ah=7,kc="attached",zu="detached",oh=300,gs=301,lr=302,Xo=303,jo=304,Jn=1e3,Mn=1001,zs=1002,kt=1003,Ko=1004;var bs=1005;var Bt=1006,cr=1007;var En=1008;var ln=1009,lh=1010,ch=1011,hr=1012,Jo=1013,On=1014,gn=1015,Bn=1016,Yo=1017,$o=1018,xs=1020,hh=35902,dh=35899,uh=1021,fh=1022,An=1023,fi=1026,Mi=1027,Zo=1028,Qo=1029,zi=1030,el=1031;var tl=1033,_a=33776,Ma=33777,wa=33778,Sa=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,Ta=37490,dl=37491,ul=37808,fl=37809,pl=37810,ml=37811,gl=37812,bl=37813,xl=37814,vl=37815,yl=37816,_l=37817,Ml=37818,wl=37819,Sl=37820,Tl=37821,El=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,Ea=36285,Il=36286;var ts=2300,ns=2301,fo=2302,Lc=2303,Dc=2400,Nc=2401,Fc=2402,Gu=2500;var ph=0,Aa=1,dr=2,Hu=3200;var kl=0,Vu=1,wi="",It="srgb",Qt="srgb-linear",Gr="linear",yt="srgb";var po=7680;var Wu=519,qu=512,Xu=513,ju=514,mh=515,Ku=516,Ju=517,gh=518,bh=519,xh=35044;var vh="300 es",wn=2e3,Gs=2001;function cp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Hs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yu(){let s=Hs("canvas");return s.style.display="block",s}var wd={},Vs=null;function Hr(...s){let e="THREE."+s.shift();Vs?Vs("log",e,...s):console.log(e,...s)}function $u(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Be(...s){s=$u(s);let e="THREE."+s.shift();if(Vs)Vs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function je(...s){s=$u(s);let e="THREE."+s.shift();if(Vs)Vs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function es(...s){let e=s.join(" ");e in wd||(wd[e]=!0,Be(...s))}function Zu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qu={[mo]:mo,[bo]:yo,[xo]:xo,[Bs]:vo,[go]:go,[yo]:bo,[_o]:_o,[vo]:Bs},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=1234567,Ur=Math.PI/180,is=180/Math.PI;function zn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function yh(s,e){return(s%e+e)%e}function dp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function up(s,e,t){return s!==e?(t-s)/(e-s):0}function Or(s,e,t){return(1-t)*s+t*e}function fp(s,e,t,n){return Or(s,e,1-Math.exp(-t*n))}function pp(s,e=1){return e-Math.abs(yh(s,e*2)-e)}function mp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function bp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function xp(s,e){return s+Math.random()*(e-s)}function vp(s){return s*(.5-Math.random())}function yp(s){s!==void 0&&(Sd=s);let e=Sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _p(s){return s*Ur}function Mp(s){return s*is}function wp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Sp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _h(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*u,o*c);break;case"YXY":s.set(l*u,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*u,o*h,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ll(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mh(s,e){if(e.constructor===Float32Array)return s;let t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function wh(s,e){if(e.constructor===Float32Array)return s;let t=Ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Dl={DEG2RAD:Ur,RAD2DEG:is,generateUUID:zn,clamp:at,euclideanModulo:yh,mapLinear:dp,inverseLerp:up,lerp:Or,damp:fp,pingpong:pp,smoothstep:mp,smootherstep:gp,randInt:bp,randFloat:xp,randFloatSpread:vp,seededRandom:yp,degToRad:_p,radToDeg:Mp,isPowerOfTwo:wp,ceilPowerOfTwo:Sp,floorPowerOfTwo:_h,setQuaternionFromProperEuler:Tp,normalize:wh,denormalize:Mh},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*x;m<0&&(f=-f,u=-u,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);p=Math.sin(p*b)/_,o=Math.sin(o*b)/_,l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+x*o}else{l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*u-c*f,e[t+1]=l*g+h*f+c*d-o*u,e[t+2]=c*g+h*u+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),u=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new U,Td=new en,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=i[0],m=i[3],p=i[6],b=i[1],_=i[4],v=i[7],S=i[2],T=i[5],y=i[8];return r[0]=a*x+o*b+l*S,r[3]=a*m+o*_+l*T,r[6]=a*p+o*v+l*y,r[1]=c*x+h*b+d*S,r[4]=c*m+h*_+d*T,r[7]=c*p+h*v+d*y,r[2]=f*x+u*b+g*S,r[5]=f*m+u*_+g*T,r[8]=f*p+u*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=t*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new Qe,Ed=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ep(){let s={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?Gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qt]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}var lt=Ep();function ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ss,Mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=Hs("canvas")),Ss.width=e.width,Ss.height=e.height;let i=Ss.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ap=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(oc(i[a].image)):r.push(oc(i[a]))}else r=oc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function oc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Mo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Rp=0,lc=new U,zt=class s extends Yn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Mn,i=Mn,r=Bt,a=En,o=An,l=ln,c=s.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=zn(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jn:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jn:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=oh;zt.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(u+1)/2,S=(p+1)/2,T=(h+f)/4,y=(d+x)/4,w=(g+m)/4;return _>v&&_>S?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=T/n,r=y/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=y/r,i=w/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vr=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,d,f,u,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,f,u,g,x,m)}set(e,t,n,i,r,a,o,l,c,h,d,f,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,g=c*h,x=c*d;t[0]=f+x*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,g=c*h,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,u=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*d,t[8]=g*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=a*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cp,e,Pp)}lookAt(e,t,n){let i=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ri.crossVectors(n,hn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ri.crossVectors(n,hn)),Ri.normalize(),Ba.crossVectors(hn,Ri),i[0]=Ri.x,i[4]=Ba.x,i[8]=hn.x,i[1]=Ri.y,i[5]=Ba.y,i[9]=hn.y,i[2]=Ri.z,i[6]=Ba.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],_=n[7],v=n[11],S=n[15],T=i[0],y=i[4],w=i[8],C=i[12],R=i[1],I=i[5],D=i[9],z=i[13],k=i[2],G=i[6],j=i[10],X=i[14],oe=i[3],J=i[7],te=i[11],se=i[15];return r[0]=a*T+o*R+l*k+c*oe,r[4]=a*y+o*I+l*G+c*J,r[8]=a*w+o*D+l*j+c*te,r[12]=a*C+o*z+l*X+c*se,r[1]=h*T+d*R+f*k+u*oe,r[5]=h*y+d*I+f*G+u*J,r[9]=h*w+d*D+f*j+u*te,r[13]=h*C+d*z+f*X+u*se,r[2]=g*T+x*R+m*k+p*oe,r[6]=g*y+x*I+m*G+p*J,r[10]=g*w+x*D+m*j+p*te,r[14]=g*C+x*z+m*X+p*se,r[3]=b*T+_*R+v*k+S*oe,r[7]=b*y+_*I+v*G+S*J,r[11]=b*w+_*D+v*j+S*te,r[15]=b*C+_*z+v*X+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15],b=l*u-c*f,_=o*u-c*d,v=o*f-l*d,S=a*u-c*h,T=a*f-l*h,y=a*d-o*h;return t*(x*b-m*_+p*v)-n*(g*b-m*S+p*T)+i*(g*_-x*S+p*y)-r*(g*v-x*T+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=t*o-n*a,_=t*l-i*a,v=t*c-r*a,S=n*l-i*o,T=n*c-r*o,y=i*c-r*l,w=h*x-d*g,C=h*m-f*g,R=h*p-u*g,I=d*m-f*x,D=d*p-u*x,z=f*p-u*m,k=b*z-_*D+v*I+S*R-T*C+y*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*z-l*D+c*I)*G,e[1]=(i*D-n*z-r*I)*G,e[2]=(x*y-m*T+p*S)*G,e[3]=(f*T-d*y-u*S)*G,e[4]=(l*R-a*z-c*C)*G,e[5]=(t*z-i*R+r*C)*G,e[6]=(m*v-g*y-p*_)*G,e[7]=(h*y-f*v+u*_)*G,e[8]=(a*D-o*R+c*w)*G,e[9]=(n*R-t*D-r*w)*G,e[10]=(g*T-x*v+p*b)*G,e[11]=(d*v-h*T-u*b)*G,e[12]=(o*C-a*I-l*w)*G,e[13]=(t*I-n*C+i*w)*G,e[14]=(x*_-g*S-m*b)*G,e[15]=(h*S-d*_+f*b)*G,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,x=a*h,m=a*d,p=o*d,b=l*c,_=l*h,v=l*d,S=n.x,T=n.y,y=n.z;return i[0]=(1-(x+p))*S,i[1]=(u+v)*S,i[2]=(g-_)*S,i[3]=0,i[4]=(u-v)*T,i[5]=(1-(f+p))*T,i[6]=(m+b)*T,i[7]=0,i[8]=(g+_)*y,i[9]=(m-b)*y,i[10]=(1-(f+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ts.set(i[0],i[1],i[2]).length(),o=Ts.set(i[4],i[5],i[6]).length(),l=Ts.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,d=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,t.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Gs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=wn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===wn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Gs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new U,Ln=new Ye,Cp=new U(0,0,0),Pp=new U(1,1,1),Ri=new U,Ba=new U,hn=new U,Rd=new Ye,Cd=new en,pi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ip=0,Pd=new U,Es=new en,ai=new Ye,za=new U,Ar=new U,kp=new U,Lp=new en,Id=new U(1,0,0),kd=new U(0,1,0),Ld=new U(0,0,1),Dd={type:"added"},Dp={type:"removed"},As={type:"childadded",child:null},cc={type:"childremoved",child:null},Mt=class s extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new pi,n=new en,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ar,za,this.up):ai.lookAt(za,Ar,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(ai),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),As.child=e,this.dispatchEvent(As),As.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dp),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mt.DEFAULT_UP=new U(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mt=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function hc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=yh(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hc(a,r,e+1/3),this.g=hc(a,r,e),this.b=hc(a,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return lt.workingToColorSpace(Yt.copy(this),e),Math.round(at(Yt.r*255,0,255))*65536+Math.round(at(Yt.g*255,0,255))*256+Math.round(at(Yt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,i=Yt.g,r=Yt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=It){lt.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,i=Yt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Ga);let n=Or(Ci.h,Ga.h,t),i=Or(Ci.s,Ga.s,t),r=Or(Ci.l,Ga.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ge;Ge.NAMES=ef;var Wr=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new U,oi=new U,dc=new U,li=new U,Rs=new U,Cs=new U,Nd=new U,uc=new U,fc=new U,pc=new U,mc=new bt,gc=new bt,bc=new bt,Di=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Dn.subVectors(i,t),oi.subVectors(n,t),dc.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(oi),l=Dn.dot(dc),c=oi.dot(oi),h=oi.dot(dc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return mc.setScalar(0),gc.setScalar(0),bc.setScalar(0),mc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),oi.subVectors(e,t),Dn.cross(oi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Dn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Rs.subVectors(i,n),Cs.subVectors(r,n),uc.subVectors(e,n);let l=Rs.dot(uc),c=Cs.dot(uc);if(l<=0&&c<=0)return t.copy(n);fc.subVectors(e,i);let h=Rs.dot(fc),d=Cs.dot(fc);if(h>=0&&d<=h)return t.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Rs,a);pc.subVectors(e,r);let u=Rs.dot(pc),g=Cs.dot(pc);if(g>=0&&u<=g)return t.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Cs,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Nd.subVectors(r,i),o=(d-h)/(d-h+(u-g)),t.copy(i).addScaledVector(Nd,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),Va.subVectors(this.max,Rr),Ps.subVectors(e.a,Rr),Is.subVectors(e.b,Rr),ks.subVectors(e.c,Rr),Pi.subVectors(Is,Ps),Ii.subVectors(ks,Is),Yi.subVectors(Ps,ks);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Yi.z,Yi.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Yi.z,0,-Yi.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Yi.y,Yi.x,0];return!xc(t,Ps,Is,ks,Va)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Ps,Is,ks,Va))?!1:(Wa.crossVectors(Pi,Ii),t=[Wa.x,Wa.y,Wa.z],xc(t,Ps,Is,ks,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new U,new U,new U,new U,new U,new U,new U,new U],Nn=new U,Ha=new fn,Ps=new U,Is=new U,ks=new U,Pi=new U,Ii=new U,Yi=new U,Rr=new U,Va=new U,Wa=new U,$i=new U;function xc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){$i.fromArray(s,r);let o=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Nt=new U,qa=new ce,Fp=0,dt=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wh(e,this.array)}};var qr=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Up=new fn,Cr=new U,vc=new U,rn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(vc)),this.expandByPoint(Cr.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Op=0,_n=new Ye,yc=new Mt,Ls=new U,dn=new fn,Pr=new fn,Wt=new U,ht=class s extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?Xr:qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(dn.min,Pr.min),dn.expandByPoint(Wt),Wt.addVectors(dn.max,Pr.max),dn.expandByPoint(Wt)):(dn.expandByPoint(Pr.min),dn.expandByPoint(Pr.max))}dn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(e,c),Wt.add(Ls)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new U,l[C]=new U;let h=new U,d=new U,f=new U,u=new ce,g=new ce,x=new ce,m=new U,p=new U;function b(C,R,I){c[C]=c[R]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,I),u.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),d.sub(h),f.sub(h),g.sub(u),x.sub(u);let D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(D),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(D),o[C].add(m),o[R].add(m),o[I].add(m),l[C].add(p),l[R].add(p),l[I].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,R=_.length;C<R;++C){let I=_[C],D=I.start,z=I.count;for(let k=D,G=D+z;k<G;k+=3)b(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new U,S=new U,T=new U,y=new U;function w(C){T.fromBufferAttribute(i,C),y.copy(T);let R=o[C];v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),S.crossVectors(y,R);let D=S.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,R=n.count;C<R;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new dt(f,h,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Fd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=zn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Zt=new U,Ks=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wh(e,this.data.array)}},_c=new U,Bp=new U,zp=new Qe,Fn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=_c.subVectors(n,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(_c),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zp.getNormalMatrix(e),i=this.coplanarPoint(_c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gp=0,an=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=or,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Qc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new U,Mc=new U,Xa=new U,ja=new U,Ni=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Mc.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(Mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=ja.dot(this.direction),l=-ja.dot(Xa),c=ja.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Mc).addScaledVector(Xa,f),u}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,u=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,_=n.z-a.z,v=Math.abs(l),S=Math.abs(c),T=Math.abs(h),y,w,C,R,I,D,z,k,G,j,X,oe;if(v>=S&&v>=T?(C=l,D=d,G=g,oe=p,l>=0?(y=c,w=h,R=f,I=u,z=x,k=m,j=b,X=_):(y=h,w=c,R=u,I=f,z=m,k=x,j=_,X=b)):S>=T?(C=c,D=f,G=x,oe=b,c>=0?(y=h,w=l,R=u,I=d,z=m,k=g,j=_,X=p):(y=l,w=h,R=d,I=u,z=g,k=m,j=p,X=_)):(C=h,D=u,G=m,oe=_,h>=0?(y=l,w=c,R=d,I=f,z=g,k=x,j=p,X=b):(y=c,w=l,R=f,I=d,z=x,k=g,j=b,X=p)),C===0)return null;let J=y/C,te=w/C,se=1/C,Ce=R-J*D,Ie=I-te*D,Y=z-J*G,de=k-te*G,Te=j-J*oe,Ue=X-te*oe,ye=Te*de-Ue*Y,Fe=Ce*Ue-Ie*Te,gt=Y*Ie-de*Ce;if(i){if(ye<0||Fe<0||gt<0)return null}else if((ye<0||Fe<0||gt<0)&&(ye>0||Fe>0||gt>0))return null;let He=ye+Fe+gt;if(He===0)return null;let st=se*(ye*D+Fe*G+gt*oe);return(He>0?st<0:st>0)?null:this.at(st/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ud=new Ye,Zi=new Ni,Ka=new rn,Od=new U,Ja=new U,Ya=new U,$a=new U,wc=new U,Za=new U,Bd=new U,Qa=new U,it=class extends Mt{constructor(e=new ht,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(wc.fromBufferAttribute(d,e),a?Za.addScaledVector(wc,h):Za.addScaledVector(wc.sub(t),h))}t.add(Za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Ka.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Ka,Od)===null||Zi.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,u.start),_=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,S=_;v<S;v+=3){let T=o.getX(v),y=o.getX(v+1),w=o.getX(v+2);i=eo(this,p,e,n,c,h,d,T,y,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);i=eo(this,a,e,n,c,h,d,b,_,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,u.start),_=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=b,S=_;v<S;v+=3){let T=v,y=v+1,w=v+2;i=eo(this,p,e,n,c,h,d,T,y,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=m,_=m+1,v=m+2;i=eo(this,a,e,n,c,h,d,b,_,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Hp(s,e,t,n,i,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===mn,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Qa);return c<t.near||c>t.far?null:{distance:c,point:Qa.clone(),object:s}}function eo(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Ja),s.getVertexPosition(l,Ya),s.getVertexPosition(c,$a);let h=Hp(s,e,t,n,Ja,Ya,$a,Bd);if(h){let d=new U;Di.getBarycoord(Bd,Ja,Ya,$a,d),i&&(h.uv=Di.getInterpolatedAttribute(i,o,l,c,d,new ce)),r&&(h.uv1=Di.getInterpolatedAttribute(r,o,l,c,d,new ce)),a&&(h.normal=Di.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Di.getNormal(Ja,Ya,$a,f.normal),h.face=f,h.barycoord=d}return h}var Ir=new bt,zd=new bt,Gd=new bt,Vp=new bt,Hd=new Ye,to=new U,Sc=new rn,Vd=new Ye,Tc=new Ni,jr=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kc,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(i),e.ray.intersectsSphere(Sc)!==!1&&(Vd.copy(i).invert(),Tc.copy(e.ray).applyMatrix4(Vd),!(this.boundingBox!==null&&Tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Tc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;zd.fromBufferAttribute(i.attributes.skinIndex,e),Gd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ir.copy(t),t.set(0,0,0,0)):(Ir.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ir.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Gd.getComponent(r);if(a!==0){let o=zd.getComponent(r);Hd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Vp.copy(Ir).applyMatrix4(Hd),a)}}return t.isVector4&&(t.w=Ir.w),t.applyMatrix4(this.bindMatrixInverse)}},Js=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ys=class extends zt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=kt,h=kt,d,f){super(null,a,o,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wd=new Ye,Wp=new Ye,Kr=class s{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Wp;Wd.multiplyMatrices(o,t[r]),Wd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ys(t,e,e,An,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Be("Skeleton: No bone found with UUID:",r),a=new Js),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Sn=class extends dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ds=new Ye,qd=new Ye,no=[],Xd=new fn,qp=new Ye,kr=new it,Lr=new rn,mi=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,qp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),Xd.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),Lr.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),e.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ds),qd.multiplyMatrices(n,Ds),kr.matrixWorld=qd,kr.raycast(e,no);for(let a=0,o=no.length;a<o;a++){let l=no[a];l.instanceId=r,l.object=this,t.push(l)}no.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(i*this.count),i,this.count,Zo,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qi=new rn,Xp=new ce(.5,.5),io=new U,Fi=class{constructor(e=new Fn,t=new Fn,n=new Fn,i=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],_=r[13],v=r[14],S=r[15];if(i[0].setComponents(c-a,u-h,p-g,S-b).normalize(),i[1].setComponents(c+a,u+h,p+g,S+b).normalize(),i[2].setComponents(c+o,u+d,p+x,S+_).normalize(),i[3].setComponents(c-o,u-d,p-x,S-_).normalize(),n)i[4].setComponents(l,f,m,v).normalize(),i[5].setComponents(c-l,u-f,p-m,S-v).normalize();else if(i[4].setComponents(c-l,u-f,p-m,S-v).normalize(),t===wn)i[5].setComponents(c+l,u+f,p+m,S+v).normalize();else if(t===Gs)i[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=Xp.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(io.x=i.normal.x>0?e.max.x:e.min.x,io.y=i.normal.y>0?e.max.y:e.min.y,io.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jd=new Ye,To=class s{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Fi),n[i].setFromProjectionMatrix(jd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Fi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var $s=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eo=new U,Ao=new U,Kd=new Ye,Dr=new Ni,so=new rn,Ec=new U,Jd=new U,ss=class extends Mt{constructor(e=new ht,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Eo.fromBufferAttribute(t,i-1),Ao.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Eo.distanceTo(Ao);e.setAttribute("lineDistance",new Je(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;Kd.copy(i).invert(),Dr.copy(e.ray).applyMatrix4(Kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let p=h.getX(x),b=h.getX(x+1),_=ro(this,e,Dr,l,p,b,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=ro(this,e,Dr,l,x,m,g-1);p&&t.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let p=ro(this,e,Dr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ro(this,e,Dr,l,g-1,u,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ro(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Eo.fromBufferAttribute(o,i),Ao.fromBufferAttribute(o,r),t.distanceSqToSegment(Eo,Ao,Ec,Jd)>n)return;Ec.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ec);if(!(c<e.near||c>e.far))return{distance:c,point:Jd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Yd=new U,$d=new U,rs=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Yd.fromBufferAttribute(t,i),$d.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yd.distanceTo($d);e.setAttribute("lineDistance",new Je(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jr=class extends ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ui=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zd=new Ye,Uc=new Ni,ao=new rn,oo=new U,as=class extends Mt{constructor(e=new ht,t=new Ui){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(i),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Zd.copy(i).invert(),Uc.copy(e.ray).applyMatrix4(Zd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,x=u;g<x;g++){let m=c.getX(g);oo.fromBufferAttribute(d,m),Qd(oo,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,x=u;g<x;g++)oo.fromBufferAttribute(d,g),Qd(oo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qd(s,e,t,n,i,r,a){let o=Uc.distanceSqToPoint(s);if(o<t){let l=new U;Uc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yr=class extends zt{constructor(e=[],t=gs,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$r=class extends zt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends zt{constructor(e,t,n=On,i,r,a,o=kt,l=kt,c,h=fi,d=1){if(h!==fi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zr=class extends gi{constructor(e,t=On,n=gs,i,r,a=kt,o=kt,l,c=fi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xt=class s extends ht{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2));function g(x,m,p,b,_,v,S,T,y,w,C){let R=v/y,I=S/w,D=v/2,z=S/2,k=T/2,G=y+1,j=w+1,X=0,oe=0,J=new U;for(let te=0;te<j;te++){let se=te*I-z;for(let Ce=0;Ce<G;Ce++){let Ie=Ce*R-D;J[x]=Ie*b,J[m]=se*_,J[p]=k,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=T>0?1:-1,h.push(J.x,J.y,J.z),d.push(Ce/y),d.push(1-te/w),X+=1}}for(let te=0;te<w;te++)for(let se=0;se<y;se++){let Ce=f+se+G*te,Ie=f+se+G*(te+1),Y=f+(se+1)+G*(te+1),de=f+(se+1)+G*te;l.push(Ce,Ie,de),l.push(Ie,Y,de),oe+=6}o.addGroup(u,oe,C),u+=oe,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var os=class s extends ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*i;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Un=class s extends ht{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,x=[],m=n/2,p=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(u,2));function b(){let v=new U,S=new U,T=0,y=(t-e)/n;for(let w=0;w<=r;w++){let C=[],R=w/r,I=R*(t-e)+e;for(let D=0;D<=i;D++){let z=D/i,k=z*l+o,G=Math.sin(k),j=Math.cos(k);S.x=I*G,S.y=-R*n+m,S.z=I*j,d.push(S.x,S.y,S.z),v.set(G,y,j).normalize(),f.push(v.x,v.y,v.z),u.push(z,1-R),C.push(g++)}x.push(C)}for(let w=0;w<i;w++)for(let C=0;C<r;C++){let R=x[C][w],I=x[C+1][w],D=x[C+1][w+1],z=x[C][w+1];(e>0||C!==0)&&(h.push(R,I,z),T+=3),(t>0||C!==r-1)&&(h.push(I,D,z),T+=3)}c.addGroup(p,T,0),p+=T}function _(v){let S=g,T=new ce,y=new U,w=0,C=v===!0?e:t,R=v===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,m*R,0),f.push(0,R,0),u.push(.5,.5),g++;let I=g;for(let D=0;D<=i;D++){let k=D/i*l+o,G=Math.cos(k),j=Math.sin(k);y.x=C*j,y.y=m*R,y.z=C*G,d.push(y.x,y.y,y.z),f.push(0,R,0),T.x=G*.5+.5,T.y=j*.5*R+.5,u.push(T.x,T.y),g++}for(let D=0;D<i;D++){let z=S+D,k=I+D;v===!0?h.push(k,k+1,z):h.push(k+1,k,z),w+=3}c.addGroup(p,w,v===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ro=class s extends ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new U,v=new U,S=new U;for(let T=0;T<t.length;T+=3)u(t[T+0],_),u(t[T+1],v),u(t[T+2],S),l(_,v,S,b)}function l(b,_,v,S){let T=S+1,y=[];for(let w=0;w<=T;w++){y[w]=[];let C=b.clone().lerp(v,w/T),R=_.clone().lerp(v,w/T),I=T-w;for(let D=0;D<=I;D++)D===0&&w===T?y[w][D]=C:y[w][D]=C.clone().lerp(R,D/I)}for(let w=0;w<T;w++)for(let C=0;C<2*(T-w)-1;C++){let R=Math.floor(C/2);C%2===0?(f(y[w][R+1]),f(y[w+1][R]),f(y[w][R])):(f(y[w][R+1]),f(y[w+1][R+1]),f(y[w+1][R]))}}function c(b){let _=new U;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(b),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let b=new U;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let v=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;a.push(v,1-S)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let _=a[b+0],v=a[b+2],S=a[b+4],T=Math.max(_,v,S),y=Math.min(_,v,S);T>.9&&y<.1&&(_<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function u(b,_){let v=b*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let b=new U,_=new U,v=new U,S=new U,T=new ce,y=new ce,w=new ce;for(let C=0,R=0;C<r.length;C+=9,R+=6){b.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),T.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),S.copy(b).add(_).add(v).divideScalar(3);let I=m(S);x(T,R+0,b,I),x(y,R+2,_,I),x(w,R+4,v,I)}}function x(b,_,v,S){S<0&&b.x===1&&(a[_]=b.x-1),v.x===0&&v.z===0&&(a[_]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(a-h)/f;return(i+u)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ce:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new Ye;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(at(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(at(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends pn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Co=class extends Zs{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,i(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var eu=new U,tu=new U,Ac=new Sh,Rc=new Sh,Cc=new Sh,Po=class extends pn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(tu.subVectors(i[0],i[1]).add(i[0]),c=tu);let d=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(eu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=eu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ac.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,x,m),Rc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,x,m),Cc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Rc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Cc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Ac.calc(l),Rc.calc(l),Cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nu(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function jp(s,e){let t=1-s;return t*t*e}function Kp(s,e){return 2*(1-s)*s*e}function Jp(s,e){return s*s*e}function Br(s,e,t,n){return jp(s,e)+Kp(s,t)+Jp(s,n)}function Yp(s,e){let t=1-s;return t*t*t*e}function $p(s,e){let t=1-s;return 3*t*t*s*e}function Zp(s,e){return 3*(1-s)*s*s*e}function Qp(s,e){return s*s*s*e}function zr(s,e,t,n,i){return Yp(s,e)+$p(s,t)+Zp(s,n)+Qp(s,i)}var ea=class extends pn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(e,i.x,r.x,a.x,o.x),zr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends pn{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(e,i.x,r.x,a.x,o.x),zr(e,i.y,r.y,a.y,o.y),zr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends pn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends pn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends pn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Br(e,i.x,r.x,a.x),Br(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends pn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Br(e,i.x,r.x,a.x),Br(e,i.y,r.y,a.y),Br(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(nu(o,l.x,c.x,h.x,d.x),nu(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Po,CubicBezierCurve:ea,CubicBezierCurve3:Io,EllipseCurve:Zs,LineCurve:ta,LineCurve3:ko,QuadraticBezierCurve:na,QuadraticBezierCurve3:Lo,SplineCurve:ia}),Do=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Oc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},sa=class extends Do{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ta(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new na(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new ea(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Zs(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$n=class extends sa{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new sa().fromJSON(i))}return this}};function em(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=tf(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=rm(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let f=t;f<i;f+=t){let u=s[f],g=s[f+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ra(r,a,t,o,l,c,0),a}function tf(s,e,t,n,i){let r;if(i===gm(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=iu(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=iu(a/n|0,s[a],s[a+1],r);return r&&Qs(r,r.next)&&(oa(r),r=r.next),r}function ls(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Qs(t,t.next)||Rt(t.prev,t,t.next)===0)){if(oa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ra(s,e,t,n,i,r,a){if(!s)return;!a&&r&&hm(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?nm(s,n,i,r):tm(s)){e.push(l.i,s.i,c.i),oa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=im(ls(s),e),ra(s,e,t,n,i,r,2)):a===2&&sm(s,e,t,n,i,r):ra(ls(s),e,t,n,i,r,1);break}}}function tm(s){let e=s.prev,t=s,n=s.next;if(Rt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),f=Math.max(i,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Nr(i,o,r,l,a,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nm(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Rt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,f=a.y,u=Math.min(o,l,c),g=Math.min(h,d,f),x=Math.max(o,l,c),m=Math.max(h,d,f),p=Bc(u,g,e,t,n),b=Bc(x,m,e,t,n),_=s.prevZ,v=s.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Nr(o,h,l,d,c,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Nr(o,h,l,d,c,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Nr(o,h,l,d,c,f,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Nr(o,h,l,d,c,f,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function im(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Qs(n,i)&&sf(n,t,t.next,i)&&aa(n,i)&&aa(i,n)&&(e.push(n.i,t.i,i.i),oa(t),oa(t.next),t=s=i),t=t.next}while(t!==s);return ls(t)}function sm(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fm(a,o)){let l=rf(a,o);a=ls(a,a.next),l=ls(l,l.next),ra(a,e,t,n,i,r,0),ra(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function rm(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=tf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(um(c))}i.sort(am);for(let r=0;r<i.length;r++)t=om(i[r],t);return t}function am(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function om(s,e){let t=lm(s,e);if(!t)return e;let n=rf(t,s);return ls(n,n.next),ls(t,t.next)}function lm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Qs(s,t))return t;do{if(Qs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&nf(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);aa(t,s)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&cm(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function cm(s,e){return Rt(s.prev,s,e.prev)<0&&Rt(e.next,s,s.next)<0}function hm(s,e,t,n){let i=s;do i.z===0&&(i.z=Bc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,dm(i)}function dm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Bc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function um(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function nf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Nr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&nf(s,e,t,n,i,r,a,o)}function fm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!pm(s,e)&&(aa(s,e)&&aa(e,s)&&mm(s,e)&&(Rt(s.prev,s,e.prev)||Rt(s,e.prev,e))||Qs(s,e)&&Rt(s.prev,s,s.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Qs(s,e){return s.x===e.x&&s.y===e.y}function sf(s,e,t,n){let i=co(Rt(s,e,t)),r=co(Rt(s,e,n)),a=co(Rt(t,n,s)),o=co(Rt(t,n,e));return!!(i!==r&&a!==o||i===0&&lo(s,t,e)||r===0&&lo(s,n,e)||a===0&&lo(t,s,n)||o===0&&lo(t,e,n))}function lo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function co(s){return s>0?1:s<0?-1:0}function pm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&sf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function aa(s,e){return Rt(s.prev,s,s.next)<0?Rt(s,e,s.next)>=0&&Rt(s,s.prev,e)>=0:Rt(s,e,s.prev)<0||Rt(s,s.next,e)<0}function mm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function rf(s,e){let t=zc(s.i,s.x,s.y),n=zc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function iu(s,e,t,n){let i=zc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function oa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function zc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gm(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Gc=class{static triangulate(e,t,n=2){return em(e,t,n)}},jn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];su(e),ru(n,e);let a=e.length;t.forEach(su);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,ru(n,t[l]);let o=Gc.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function su(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ru(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var er=class s extends ht{constructor(e=new $n([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Je(i,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:bm,_,v=!1,S,T,y,w;if(p){_=p.getSpacedPoints(h),v=!0,f=!1;let ae=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,ae),T=new U,y=new U,w=new U}f||(m=0,u=0,g=0,x=0);let C=o.extractPoints(c),R=C.shape,I=C.holes;if(!jn.isClockWise(R)){R=R.reverse();for(let ae=0,pe=I.length;ae<pe;ae++){let _e=I[ae];jn.isClockWise(_e)&&(I[ae]=_e.reverse())}}function z(ae){let _e=10000000000000001e-36,Pe=ae[0];for(let we=1;we<=ae.length;we++){let Ze=we%ae.length,V=ae[Ze],De=V.x-Pe.x,tt=V.y-Pe.y,We=De*De+tt*tt,B=Math.max(Math.abs(V.x),Math.abs(V.y),Math.abs(Pe.x),Math.abs(Pe.y)),St=_e*B*B;if(We<=St){ae.splice(Ze,1),we--;continue}Pe=V}}z(R),I.forEach(z);let k=I.length,G=R;for(let ae=0;ae<k;ae++){let pe=I[ae];R=R.concat(pe)}function j(ae,pe,_e){return pe||je("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(pe,_e)}let X=R.length;function oe(ae,pe,_e){let Pe,we,Ze,V=ae.x-pe.x,De=ae.y-pe.y,tt=_e.x-ae.x,We=_e.y-ae.y,B=V*V+De*De,St=V*We-De*tt;if(Math.abs(St)>Number.EPSILON){let qe=Math.sqrt(B),vt=Math.sqrt(tt*tt+We*We),fe=pe.x-De/qe,Tt=pe.y+V/qe,Oe=_e.x-We/vt,Re=_e.y+tt/vt,P=((Oe-fe)*We-(Re-Tt)*tt)/(V*We-De*tt);Pe=fe+V*P-ae.x,we=Tt+De*P-ae.y;let E=Pe*Pe+we*we;if(E<=2)return new ce(Pe,we);Ze=Math.sqrt(E/2)}else{let qe=!1;V>Number.EPSILON?tt>Number.EPSILON&&(qe=!0):V<-Number.EPSILON?tt<-Number.EPSILON&&(qe=!0):Math.sign(De)===Math.sign(We)&&(qe=!0),qe?(Pe=-De,we=V,Ze=Math.sqrt(B)):(Pe=V,we=De,Ze=Math.sqrt(B/2))}return new ce(Pe/Ze,we/Ze)}let J=[];for(let ae=0,pe=G.length,_e=pe-1,Pe=ae+1;ae<pe;ae++,_e++,Pe++)_e===pe&&(_e=0),Pe===pe&&(Pe=0),J[ae]=oe(G[ae],G[_e],G[Pe]);let te=[],se,Ce=J.concat();for(let ae=0,pe=k;ae<pe;ae++){let _e=I[ae];se=[];for(let Pe=0,we=_e.length,Ze=we-1,V=Pe+1;Pe<we;Pe++,Ze++,V++)Ze===we&&(Ze=0),V===we&&(V=0),se[Pe]=oe(_e[Pe],_e[Ze],_e[V]);te.push(se),Ce=Ce.concat(se)}let Ie;if(m===0)Ie=jn.triangulateShape(G,I);else{let ae=[],pe=[];for(let _e=0;_e<m;_e++){let Pe=_e/m,we=u*Math.cos(Pe*Math.PI/2),Ze=g*Math.sin(Pe*Math.PI/2)+x;for(let V=0,De=G.length;V<De;V++){let tt=j(G[V],J[V],Ze);Fe(tt.x,tt.y,-we),Pe===0&&ae.push(tt)}for(let V=0,De=k;V<De;V++){let tt=I[V];se=te[V];let We=[];for(let B=0,St=tt.length;B<St;B++){let qe=j(tt[B],se[B],Ze);Fe(qe.x,qe.y,-we),Pe===0&&We.push(qe)}Pe===0&&pe.push(We)}}Ie=jn.triangulateShape(ae,pe)}let Y=Ie.length,de=g+x;for(let ae=0;ae<X;ae++){let pe=f?j(R[ae],Ce[ae],de):R[ae];v?(y.copy(S.normals[0]).multiplyScalar(pe.x),T.copy(S.binormals[0]).multiplyScalar(pe.y),w.copy(_[0]).add(y).add(T),Fe(w.x,w.y,w.z)):Fe(pe.x,pe.y,0)}for(let ae=1;ae<=h;ae++)for(let pe=0;pe<X;pe++){let _e=f?j(R[pe],Ce[pe],de):R[pe];v?(y.copy(S.normals[ae]).multiplyScalar(_e.x),T.copy(S.binormals[ae]).multiplyScalar(_e.y),w.copy(_[ae]).add(y).add(T),Fe(w.x,w.y,w.z)):Fe(_e.x,_e.y,d/h*ae)}for(let ae=m-1;ae>=0;ae--){let pe=ae/m,_e=u*Math.cos(pe*Math.PI/2),Pe=g*Math.sin(pe*Math.PI/2)+x;for(let we=0,Ze=G.length;we<Ze;we++){let V=j(G[we],J[we],Pe);Fe(V.x,V.y,d+_e)}for(let we=0,Ze=I.length;we<Ze;we++){let V=I[we];se=te[we];for(let De=0,tt=V.length;De<tt;De++){let We=j(V[De],se[De],Pe);v?Fe(We.x,We.y+_[h-1].y,_[h-1].x+_e):Fe(We.x,We.y,d+_e)}}}Te(),Ue();function Te(){let ae=i.length/3;if(f){let pe=0,_e=X*pe;for(let Pe=0;Pe<Y;Pe++){let we=Ie[Pe];gt(we[2]+_e,we[1]+_e,we[0]+_e)}pe=h+m*2,_e=X*pe;for(let Pe=0;Pe<Y;Pe++){let we=Ie[Pe];gt(we[0]+_e,we[1]+_e,we[2]+_e)}}else{for(let pe=0;pe<Y;pe++){let _e=Ie[pe];gt(_e[2],_e[1],_e[0])}for(let pe=0;pe<Y;pe++){let _e=Ie[pe];gt(_e[0]+X*h,_e[1]+X*h,_e[2]+X*h)}}n.addGroup(ae,i.length/3-ae,0)}function Ue(){let ae=i.length/3,pe=0;ye(G,pe),pe+=G.length;for(let _e=0,Pe=I.length;_e<Pe;_e++){let we=I[_e];ye(we,pe),pe+=we.length}n.addGroup(ae,i.length/3-ae,1)}function ye(ae,pe){let _e=ae.length;for(;--_e>=0;){let Pe=_e,we=_e-1;we<0&&(we=ae.length-1);for(let Ze=0,V=h+m*2;Ze<V;Ze++){let De=X*Ze,tt=X*(Ze+1),We=pe+Pe+De,B=pe+we+De,St=pe+we+tt,qe=pe+Pe+tt;He(We,B,St,qe)}}}function Fe(ae,pe,_e){l.push(ae),l.push(pe),l.push(_e)}function gt(ae,pe,_e){st(ae),st(pe),st(_e);let Pe=i.length/3,we=b.generateTopUV(n,i,Pe-3,Pe-2,Pe-1);$e(we[0]),$e(we[1]),$e(we[2])}function He(ae,pe,_e,Pe){st(ae),st(pe),st(Pe),st(pe),st(_e),st(Pe);let we=i.length/3,Ze=b.generateSideWallUV(n,i,we-6,we-3,we-2,we-1);$e(Ze[0]),$e(Ze[1]),$e(Ze[3]),$e(Ze[1]),$e(Ze[2]),$e(Ze[3])}function st(ae){i.push(l[ae*3+0]),i.push(l[ae*3+1]),i.push(l[ae*3+2])}function $e(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Oc[i.type]().fromJSON(i)),new s(n,e.options)}},bm={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[i*3],u=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-d),new ce(f,1-g),new ce(x,1-p)]:[new ce(o,1-l),new ce(h,1-d),new ce(u,1-g),new ce(m,1-p)]}};function xm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cs=class s extends ht{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new U,f=new ce,u=new U,g=new U,x=new U,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(g)}for(let b=0;b<=t;b++){let _=n+b*h*i,v=Math.sin(_),S=Math.cos(_);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*v,d.y=e[T].y,d.z=e[T].x*S,a.push(d.x,d.y,d.z),f.x=b/t,f.y=T/(e.length-1),o.push(f.x,f.y);let y=l[3*T+0]*v,w=l[3*T+1],C=l[3*T+0]*S;c.push(y,w,C)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let v=_+b*e.length,S=v,T=v+e.length,y=v+e.length+1,w=v+1;r.push(S,T,w),r.push(y,w,T)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},la=class s extends Ro{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Tn=class s extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,f=t/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*f-a;for(let _=0;_<c;_++){let v=_*d-r;g.push(v,-b,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let _=b+c*p,v=b+c*(p+1),S=b+1+c*(p+1),T=b+1+c*p;u.push(_,v,T),u.push(v,S,T)}this.setIndex(u),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},hs=class s extends ht{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=e,f=(t-e)/i,u=new U,g=new ce;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,_=b,v=b+n+1,S=b+n+2,T=b+1;o.push(_,v,T),o.push(v,S,T)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ca=class s extends ht{constructor(e=new $n([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Je(i,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(a,2));function c(h){let d=i.length/3,f=h.extractPoints(t),u=f.shape,g=f.holes;jn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];jn.isClockWise(b)===!0&&(g[m]=b.reverse())}let x=jn.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];u=u.concat(b)}for(let m=0,p=u.length;m<p;m++){let b=u[m];i.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=x.length;m<p;m++){let b=x[m],_=b[0]+d,v=b[1]+d,S=b[2]+d;n.push(_,v,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return vm(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function vm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var ha=class s extends ht{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,f=new U,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],_=p/n,v=a+_*o,S=e*Math.cos(v),T=Math.sqrt(e*e-S*S),y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let C=w/t,R=i+C*r;d.x=-T*Math.cos(R),d.y=S,d.z=T*Math.sin(R),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(C+y,1-_),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=h[p][b+1],v=h[p][b],S=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&u.push(_,v,T),(p!==n-1||l<Math.PI)&&u.push(v,S,T)}this.setIndex(u),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var da=class s extends ht{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],f=new U,u=new U,g=new U;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=i;p++){let b=p/i*r;u.x=(e+t*Math.cos(m))*Math.cos(b),u.y=(e+t*Math.cos(m))*Math.sin(b),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(p/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let p=(i+1)*x+m-1,b=(i+1)*(x-1)+m-1,_=(i+1)*(x-1)+m,v=(i+1)*x+m;l.push(p,b,v),l.push(b,_,v)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function vs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(au(i))i.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(au(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function $t(s){let e={};for(let t=0;t<s.length;t++){let n=vs(s[t]);for(let i in n)e[i]=n[i]}return e}function au(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function ym(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Th(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var af={clone:vs,merge:$t},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ds=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends ds{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fo=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uo=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Li(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Fr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function wm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ou(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Sm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Zn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Zn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=e,o=2*t-n;break;case Fc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:a=e,l=2*n-t;break;case Fc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-u)*m+(1.5+u)*x+.5*g,v=u*m-u*x;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+b*a[c+S]+_*a[l+S]+v*a[d+S];return r}},Bo=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},zo=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class extends Zn{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(i-t),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let f=o*2,u=e-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],p=u*f+g*2,b=d[p],_=d[p+1],v=e*f+g*2,S=h[v],T=h[v+1],y=Em(n,t,b,S,i);r[g]=of(y,x,_,T,m)}return r}};function of(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Tm(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Em(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=of(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Tm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var on=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(t,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Fr(e.settings)&&(n.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ts:t=this.InterpolantFactoryMethodDiscrete;break;case ns:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth;break;case Lc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ts;case this.InterpolantFactoryMethodLinear:return ns;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Fr(this.settings)&&(lu(this.settings.inTangents,e),lu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Fr(this.settings)&&(cu(this.settings.inTangents,e),cu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&hp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Fr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function lu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function cu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ns;var bi=class extends on{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=ts;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};ua.prototype.ValueTypeName="color";var xi=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};xi.prototype.ValueTypeName="number";var Ho=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},vi=class extends on{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};vi.prototype.ValueTypeName="quaternion";vi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends on{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=ts;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Oi.prototype.ValueTypeName="vector";var fa=class{constructor(e="",t=-1,n=[],i=Gu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Rm(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(on.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=wm(l);l=ou(l,1,h),c=ou(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new xi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],f=i[d];f||(i[d]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Am(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return ua;case"quaternion":return vi;case"bool":case"boolean":return bi;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Rm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Am(s.type);if(s.times===void 0){let n=[],i=[];Sm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Fr(s.settings)&&(t.settings={inTangents:Li(s.settings.inTangents,Float32Array),outTangents:Li(s.settings.outTangents,Float32Array)}),t}var Kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(hu(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!hu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function hu(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vo=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lf=new Vo,Qn=class{constructor(e){this.manager=e!==void 0?e:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var di={},Hc=class extends Error{constructor(e,t){super(e),this.response=t}},tr=class extends Qn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Kn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(di[e]!==void 0){di[e].push({onLoad:t,onProgress:n,onError:i});return}di[e]=[],di[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=di[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,g=u!==0,x=0,m=new ReadableStream({start(p){b();function b(){d.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:u});for(let T=0,y=h.length;T<y;T++){let w=h[T];w.onProgress&&w.onProgress(S)}p.enqueue(v),b()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Hc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(g=>u.decode(g))}}}).then(c=>{Kn.add(`file:${e}`,c);let h=di[e];delete di[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=di[e];if(h===void 0)throw this.manager.itemError(e),c;delete di[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ns=new WeakMap,Wo=class extends Qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Kn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Ns.get(a);d===void 0&&(d=[],Ns.set(a,d)),d.push({onLoad:t,onError:i})}return a}let o=Hs("img");function l(){h(),t&&t(this);let d=Ns.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Ns.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),Kn.remove(`image:${e}`);let f=Ns.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(d)}Ns.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Kn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Bi=class extends Qn{constructor(e){super(e)}load(e,t,n,i){let r=new zt,a=new Wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},nr=class extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Pc=new Ye,du=new U,uu=new U,ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ho=new U,uo=new en,Xn=new U,pa=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,uo,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ho,uo,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new U,fu=new ce,pu=new ce,Ot=class extends pa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,fu,pu),t.subVectors(pu,fu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vc=class extends ir{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=is*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ma=class extends nr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wc=class extends ir{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends nr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},us=class extends pa{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends ir{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ic=new WeakMap,xa=class extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Kn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Ic.has(a)===!0?(i&&i(Ic.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ic.set(l,c),Kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fs=-90,Us=1,sr=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(Fs,Us,e,t);i.layers=this.layers,this.add(i);let r=new Ot(Fs,Us,e,t);r.layers=this.layers,this.add(r);let a=new Ot(Fs,Us,e,t);a.layers=this.layers,this.add(a);let o=new Ot(Fs,Us,e,t);o.layers=this.layers,this.add(o);let l=new Ot(Fs,Us,e,t);l.layers=this.layers,this.add(l);let c=new Ot(Fs,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qo=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Eh="\\[\\]\\.:\\/",Cm=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",Pm="[^"+Eh.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",Ah),km=/(WCOD+)?/.source.replace("WCOD",Pm),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),Dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),Nm=new RegExp("^"+Im+km+Lm+Dm+"$"),Fm=["material","materials","bones","map"],Xc=class{constructor(e,t,n){let i=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(e){let t=Nm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Xc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);var mu=new Ye,rr=class{constructor(e,t,n=0,i=1/0){this.ray=new Ni(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(e,t=!0,n=[]){return jc(e,this,n,t),n.sort(gu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)jc(e[i],this,n,t);return n.sort(gu),n}};function gu(s,e){return s.distance-e.distance}function jc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)jc(r[a],e,t,!0)}}var Kc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Rh(s,e,t,n){let i=Um(n);switch(t){case uh:return s*e;case Zo:return s*e/i.components*i.byteLength;case Qo:return s*e/i.components*i.byteLength;case zi:return s*e*2/i.components*i.byteLength;case el:return s*e*2/i.components*i.byteLength;case fh:return s*e*3/i.components*i.byteLength;case An:return s*e*4/i.components*i.byteLength;case tl:return s*e*4/i.components*i.byteLength;case _a:case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wa:case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case il:case rl:return Math.max(s,16)*Math.max(e,8)/4;case nl:case sl:return Math.max(s,8)*Math.max(e,8)/2;case al:case ol:case cl:case hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ll:case Ta:case dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case _l:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case El:case Al:case Rl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cl:case Pl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ea:case Il:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Um(s){switch(s){case ln:case lh:return{byteLength:1,components:1};case hr:case ch:case Bn:return{byteLength:2,components:1};case Yo:case $o:return{byteLength:2,components:4};case On:case Jo:case gn:return{byteLength:4,components:1};case hh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Bm(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let x=d[u];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var zm=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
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
}`,rb=`#define NORMAL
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
}`,ab=`#define NORMAL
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
}`,ot={alphahash_fragment:zm,alphahash_pars_fragment:Gm,alphamap_fragment:Hm,alphamap_pars_fragment:Vm,alphatest_fragment:Wm,alphatest_pars_fragment:qm,aomap_fragment:Xm,aomap_pars_fragment:jm,batching_pars_vertex:Km,batching_vertex:Jm,begin_vertex:Ym,beginnormal_vertex:$m,bsdfs:Zm,iridescence_fragment:Qm,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:ag,color_pars_vertex:og,color_vertex:lg,common:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:dg,displacementmap_vertex:ug,emissivemap_fragment:fg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:bg,envmap_common_pars_fragment:xg,envmap_pars_fragment:vg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ig,envmap_vertex:_g,fog_vertex:Mg,fog_pars_vertex:wg,fog_fragment:Sg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Pg,lights_toon_fragment:kg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Fg,lights_physical_pars_fragment:Ug,lights_fragment_begin:Og,lights_fragment_maps:Bg,lights_fragment_end:zg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:qg,map_fragment:Xg,map_pars_fragment:jg,map_particle_fragment:Kg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Zg,morphcolor_vertex:Qg,morphnormal_vertex:e0,morphtarget_pars_vertex:t0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:a0,normal_vertex:o0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:u0,opaque_fragment:f0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:b0,dithering_pars_fragment:x0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:M0,shadowmap_vertex:w0,shadowmask_pars_fragment:S0,skinbase_vertex:T0,skinning_pars_vertex:E0,skinning_vertex:A0,skinnormal_vertex:R0,specularmap_fragment:C0,specularmap_pars_fragment:P0,tonemapping_fragment:I0,tonemapping_pars_fragment:k0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:N0,uv_pars_vertex:F0,uv_vertex:U0,worldpos_vertex:O0,background_vert:B0,background_frag:z0,backgroundCube_vert:G0,backgroundCube_frag:H0,cube_vert:V0,cube_frag:W0,depth_vert:q0,depth_frag:X0,distance_vert:j0,distance_frag:K0,equirect_vert:J0,equirect_frag:Y0,linedashed_vert:$0,linedashed_frag:Z0,meshbasic_vert:Q0,meshbasic_frag:eb,meshlambert_vert:tb,meshlambert_frag:nb,meshmatcap_vert:ib,meshmatcap_frag:sb,meshnormal_vert:rb,meshnormal_frag:ab,meshphong_vert:ob,meshphong_frag:lb,meshphysical_vert:cb,meshphysical_frag:hb,meshtoon_vert:db,meshtoon_frag:ub,points_vert:fb,points_frag:pb,shadow_vert:mb,shadow_frag:gb,sprite_vert:bb,sprite_frag:xb},Ee={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ni={basic:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:$t([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:$t([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:$t([Ee.points,Ee.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:$t([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:$t([Ee.common,Ee.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:$t([Ee.sprite,Ee.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:$t([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:$t([Ee.lights,Ee.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ni.physical={uniforms:$t([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Nl={r:0,b:0,g:0},vb=new Ye,If=new Qe;If.set(-1,0,0,0,1,0,0,0,1);function yb(s,e,t,n,i,r){let a=new Ge(0),o=i===!0?0:1,l,c,h=null,d=0,f=null;function u(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let v=b.backgroundBlurriness>0;_=e.get(_,v)}return _}function g(b){let _=!1,v=u(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),_=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,_){let v=u(_);v&&v.isCubeTexture?(c===void 0&&(c=new it(new Xt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:vs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vb.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(If),c.material.toneMapped=lt.getTransfer(v.colorSpace)!==yt,(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new it(new Tn(2,2),new xt({name:"BackgroundMaterial",uniforms:vs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=lt.getTransfer(v.colorSpace)!==yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,_){b.getRGB(Nl,Th(s)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,_,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:x,dispose:p}}function _b(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(I,D,z,k,G){let j=!1,X=d(I,k,z,D);r!==X&&(r=X,c(r.object)),j=u(I,k,z,G),j&&g(I,k,z,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(I,D,z,k),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,D,z,k){let G=k.wireframe===!0,j=n[D.id];j===void 0&&(j={},n[D.id]=j);let X=I.isInstancedMesh===!0?I.id:0,oe=j[X];oe===void 0&&(oe={},j[X]=oe);let J=oe[z.id];J===void 0&&(J={},oe[z.id]=J);let te=J[G];return te===void 0&&(te=f(l()),J[G]=te),te}function f(I){let D=[],z=[],k=[];for(let G=0;G<t;G++)D[G]=0,z[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:k,object:I,attributes:{},index:null}}function u(I,D,z,k){let G=r.attributes,j=D.attributes,X=0,oe=z.getAttributes();for(let J in oe)if(oe[J].location>=0){let se=G[J],Ce=j[J];if(Ce===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(Ce=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(Ce=I.instanceColor)),se===void 0||se.attribute!==Ce||Ce&&se.data!==Ce.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(I,D,z,k){let G={},j=D.attributes,X=0,oe=z.getAttributes();for(let J in oe)if(oe[J].location>=0){let se=j[J];se===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));let Ce={};Ce.attribute=se,se&&se.data&&(Ce.data=se.data),G[J]=Ce,X++}r.attributes=G,r.attributesNum=X,r.index=k}function x(){let I=r.newAttributes;for(let D=0,z=I.length;D<z;D++)I[D]=0}function m(I){p(I,0)}function p(I,D){let z=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;z[I]=1,k[I]===0&&(s.enableVertexAttribArray(I),k[I]=1),G[I]!==D&&(s.vertexAttribDivisor(I,D),G[I]=D)}function b(){let I=r.newAttributes,D=r.enabledAttributes;for(let z=0,k=D.length;z<k;z++)D[z]!==I[z]&&(s.disableVertexAttribArray(z),D[z]=0)}function _(I,D,z,k,G,j,X){X===!0?s.vertexAttribIPointer(I,D,z,G,j):s.vertexAttribPointer(I,D,z,k,G,j)}function v(I,D,z,k){x();let G=k.attributes,j=z.getAttributes(),X=D.defaultAttributeValues;for(let oe in j){let J=j[oe];if(J.location>=0){let te=G[oe];if(te===void 0&&(oe==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),oe==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){let se=te.normalized,Ce=te.itemSize,Ie=e.get(te);if(Ie===void 0)continue;let Y=Ie.buffer,de=Ie.type,Te=Ie.bytesPerElement,Ue=de===s.INT||de===s.UNSIGNED_INT||te.gpuType===Jo;if(te.isInterleavedBufferAttribute){let ye=te.data,Fe=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,gt=te.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let He=0;He<J.locationSize;He++)p(J.location+He,ye.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let He=0;He<J.locationSize;He++)m(J.location+He);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let He=0;He<J.locationSize;He++)_(J.location+He,Ce/J.locationSize,de,se,Fe*Te,(gt+Ce/J.locationSize*He)*Te,Ue)}else{if(te.isInstancedBufferAttribute){for(let ye=0;ye<J.locationSize;ye++)p(J.location+ye,te.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ye=0;ye<J.locationSize;ye++)m(J.location+ye);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ye=0;ye<J.locationSize;ye++)_(J.location+ye,Ce/J.locationSize,de,se,Ce*Te,Ce/J.locationSize*ye*Te,Ue)}}else if(X!==void 0){let se=X[oe];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(J.location,se);break;case 3:s.vertexAttrib3fv(J.location,se);break;case 4:s.vertexAttrib4fv(J.location,se);break;default:s.vertexAttrib1fv(J.location,se)}}}}b()}function S(){C();for(let I in n){let D=n[I];for(let z in D){let k=D[z];for(let G in k){let j=k[G];for(let X in j)h(j[X].object),delete j[X];delete k[G]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let z in D){let k=D[z];for(let G in k){let j=k[G];for(let X in j)h(j[X].object),delete j[X];delete k[G]}}delete n[I.id]}function y(I){for(let D in n){let z=n[D];for(let k in z){let G=z[k];if(G[I.id]===void 0)continue;let j=G[I.id];for(let X in j)h(j[X].object),delete j[X];delete G[I.id]}}}function w(I){for(let D in n){let z=n[D],k=I.isInstancedMesh===!0?I.id:0,G=z[k];if(G!==void 0){for(let j in G){let X=G[j];for(let oe in X)h(X[oe].object),delete X[oe];delete G[j]}delete z[k],Object.keys(z).length===0&&delete n[D]}}}function C(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Mb(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==An&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ln&&y!==gn&&!w&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,maxSamples:S,samples:T}}function Sb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Fn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,_=b*4,v=p.clippingState||null;l.value=v,v=h(g,f,_,u);for(let S=0;S!==_;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=u;_!==x;++_,v+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Pa=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xt(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:fs});r.uniforms.tEquirect.value=t;let a=new it(i,r),o=t.minFilter;return t.minFilter===En&&(t.minFilter=Bt),new sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},cf=256,Tb=3,Eb=20,kf=256,Lf=16,Ab=3,Rb=new U,Cb=new Ge,Ul=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sr(1,10,null),this._boxMesh=new it(new Xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Rb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Cb));let m=new sr(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,_h(e))}_fromTexture(e,t){e.mapping===gs||e.mapping===lr?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hf(e,!1,!1),n=Math.log2(e)-Tb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===gs||e.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pb(),this._integrationMaterial=Ib());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ab)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kb());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function hf(s,e,t){return new Pa(s,{minFilter:En,generateMipmaps:e,type:Bn,colorSpace:Qt,depthBuffer:t})}function Ia(s,e,t){return new xt({name:s,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:jt,blending:fs,depthTest:!1,depthWrite:!1})}function Pb(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Ib(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lf}},`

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
	`)}function kb(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function df(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uf(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Xo||u===jo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new Pa(g.height);return x.fromEquirectangularTexture(s,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Xo||u===jo,x=u===gs||u===lr;if(g||x){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ul(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return g&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Ul(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===Xo?f.mapping=gs:u===jo&&(f.mapping=lr),f}function l(f){let u=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Db(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&es("WebGLRenderer: "+n+" extension not supported."),i}}}function Nb(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=x!==null?x.array.length:m.array.length/3-1,_=m.count>=65535?Xr:qr,v=new _(Math.ceil(b/3)*6,1),S=v.array;if(x!==null){let y=x.array;p=x.version;for(let w=0,C=0;w<b;w+=3){let R=y[w+0],I=y[w+1],D=y[w+2];S[C++]=R,S[C++]=I,S[C++]=I,S[C++]=D,S[C++]=D,S[C++]=R}}else{p=m.version;for(let y=0,w=0;y<b;y+=3){let C=y+0,R=y+1,I=y+2;S[w++]=C,S[w++]=R,S[w++]=R,S[w++]=I,S[w++]=I,S[w++]=C}}v.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,v)}function f(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Fb(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*a,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ub(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ob(s,e,t){let n=new WeakMap,i=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let C=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;u===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*S*4*d),y=new Vr(T,v,S,d);y.type=gn,y.needsUpdate=!0;let w=_*4;for(let R=0;R<d;R++){let I=m[R],D=p[R],z=b[R],k=v*S*4*R;for(let G=0;G<I.count;G++){let j=G*w;u===!0&&(i.fromBufferAttribute(I,G),T[k+j+0]=i.x,T[k+j+1]=i.y,T[k+j+2]=i.z,T[k+j+3]=0),g===!0&&(i.fromBufferAttribute(D,G),T[k+j+4]=i.x,T[k+j+5]=i.y,T[k+j+6]=i.z,T[k+j+7]=0),x===!0&&(i.fromBufferAttribute(z,G),T[k+j+8]=i.x,T[k+j+9]=i.y,T[k+j+10]=i.z,T[k+j+11]=z.itemSize===4?i.w:1)}}f={count:d,texture:y,size:new ce(v,S)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Bb(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var zb={[th]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function Gb(s,e,t,n,i,r){let a=new un(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ht;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let d=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new it(h,d),u=new us(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,b=null,_=[],v=!1;this.setSize=function(S,T){a.setSize(S,T),o!==null&&o.setSize(S,T),l!==null&&l.setSize(S,T);for(let y=0;y<_.length;y++){let w=_[y];w.setSize&&w.setSize(S,T)}},this.setEffects=function(S){_=S,v=_.length>0&&_[0].isRenderPass===!0;let T=a.width,y=a.height;_.length>0&&o===null&&(o=new un(T,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new un(T,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&_.some(C=>C.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new gi(T,y),r===!0&&(c.format=Mi,c.type=xs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let C=0;C<_.length;C++){let R=_[C];R.setSize&&R.setSize(T,y),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,T){if(m||S.toneMapping===ei&&_.length===0)return!1;if(b=T,T!==null){let y=T.width,w=T.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return v===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ei,!0},this.hasRenderPass=function(){return v},this.end=function(S,T){S.toneMapping=p,m=!0;let y=a,w=o;for(let C=0;C<_.length;C++){let R=_[C];R.enabled!==!1&&(R.render(S,w,y,T),R.needsSwap!==!1&&(y=w,w=w===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,d.defines={},lt.getTransfer(g)===yt&&(d.defines.SRGB_TRANSFER="");let C=zb[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(b),S.render(f,u),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Df=new zt,Nf=new gi(1,1),Ff=new Zr(1),Uf=new Vr,Of=new So,Bf=new Yr,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),bf=new Float32Array(4);function fr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ff[i];if(r===void 0&&(r=new Float32Array(i),ff[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Bl(s,e){let t=pf[e];t===void 0&&(t=new Int32Array(e),pf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Hb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function Wb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function qb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function Xb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;bf.set(n),s.uniformMatrix2fv(this.addr,!1,bf),Ht(t,n)}}function jb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;gf.set(n),s.uniformMatrix3fv(this.addr,!1,gf),Ht(t,n)}}function Kb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;mf.set(n),s.uniformMatrix4fv(this.addr,!1,mf),Ht(t,n)}}function Jb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function $b(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function Zb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function Qb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function zl(s){return s.version===0&&(s.compareFunction=bh,s.needsUpdate=!0),s}function ix(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=zl(Nf):r=Df,t.setTexture2D(e||r,i)}function sx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Of,i)}function rx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=zl(Ff):r=Bf,t.setTextureCube(e||r,i)}function ax(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Uf,i)}function ox(s){switch(s){case 5126:return Hb;case 35664:return Vb;case 35665:return Wb;case 35666:return qb;case 35674:return Xb;case 35675:return jb;case 35676:return Kb;case 5124:case 35670:return Jb;case 35667:case 35671:return Yb;case 35668:case 35672:return $b;case 35669:case 35673:return Zb;case 5125:return Qb;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}function lx(s,e){s.uniform1fv(this.addr,e)}function cx(s,e){let t=fr(e,this.size,2);s.uniform2fv(this.addr,t)}function hx(s,e){let t=fr(e,this.size,3);s.uniform3fv(this.addr,t)}function dx(s,e){let t=fr(e,this.size,4);s.uniform4fv(this.addr,t)}function ux(s,e){let t=fr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function fx(s,e){let t=fr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function px(s,e){let t=fr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function mx(s,e){s.uniform1iv(this.addr,e)}function gx(s,e){s.uniform2iv(this.addr,e)}function bx(s,e){s.uniform3iv(this.addr,e)}function xx(s,e){s.uniform4iv(this.addr,e)}function vx(s,e){s.uniform1uiv(this.addr,e)}function yx(s,e){s.uniform2uiv(this.addr,e)}function _x(s,e){s.uniform3uiv(this.addr,e)}function Mx(s,e){s.uniform4uiv(this.addr,e)}function wx(s,e,t){let n=this.cache,i=e.length,r=Bl(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=zl(Nf):a=Df;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Sx(s,e,t){let n=this.cache,i=e.length,r=Bl(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Of,r[a])}function Tx(s,e,t){let n=this.cache,i=e.length,r=Bl(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=zl(Ff):a=Bf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Ex(s,e,t){let n=this.cache,i=e.length,r=Bl(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Uf,r[a])}function Ax(s){switch(s){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return dx;case 35674:return ux;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return bx;case 35669:case 35673:return xx;case 5125:return vx;case 36294:return yx;case 36295:return _x;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ex}}var Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function xf(s,e){s.seq.push(e),s.map[e.id]=e}function Rx(s,e,t){let n=s.name,i=n.length;for(Ch.lastIndex=0;;){let r=Ch.exec(n),a=Ch.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){xf(t,c===void 0?new Ih(o,s,e):new kh(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Lh(o),xf(t,d)),t=d}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Rx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function vf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Cx=37297,Px=0;function Ix(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yf=new Qe;function kx(s){lt._getMatrix(yf,lt.workingColorSpace,s);let e=`mat3( ${yf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case Gr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function _f(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ix(s.getShaderSource(e),o)}else return r}function Lx(s,e){let t=kx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dx={[th]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[ya]:"ACESFilmic",[rh]:"AgX",[ah]:"Neutral",[sh]:"Custom"};function Nx(s,e){let t=Dx[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new U;function Fx(){lt.getLuminanceCoefficients(Fl);let s=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function Ox(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ca(s){return s!==""}function Mf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(s){return s.replace(zx,Gx)}function Gx(s,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dh(t)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(s){return s.replace(Hx,Vx)}function Vx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Tf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Wx={[va]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function qx(s){return Wx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xx={[lr]:"ENVMAP_MODE_REFRACTION"};function jx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Xx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kx={[eh]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[Bu]:"ENVMAP_BLENDING_ADD"};function Jx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[s.combine]||"ENVMAP_BLENDING_NONE"}function Yx(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=qx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jx(t),d=Jx(t),f=Ux(t),u=Ox(r),g=i.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ca).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ca).join(`
`),m.length>0&&(m+=`
`)):(x=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),m=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?ot.tonemapping_pars_fragment:"",t.toneMapping!==ei?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),a=Dh(a),a=Mf(a,t),a=wf(a,t),o=Dh(o),o=Mf(o,t),o=wf(o,t),a=Sf(a),o=Sf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+x+a,_=p+m+o,v=vf(i,i.VERTEX_SHADER,b),S=vf(i,i.FRAGMENT_SHADER,_);i.attachShader(g,v),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(R){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(v)||"",z=i.getShaderInfoLog(S)||"",k=I.trim(),G=D.trim(),j=z.trim(),X=!0,oe=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,v,S);else{let J=_f(i,v,"vertex"),te=_f(i,S,"fragment");je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+J+`
`+te)}else k!==""?Be("WebGLProgram: Program Info Log:",k):(G===""||j==="")&&(oe=!1);oe&&(R.diagnostics={runnable:X,programLog:k,vertexShader:{log:G,prefix:x},fragmentShader:{log:j,prefix:m}})}i.deleteShader(v),i.deleteShader(S),y=new ur(i,g),w=Bx(i,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,Cx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=S,this}var $x=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fh(e),t.set(e,n)),n}},Fh=class{constructor(e){this.id=$x++,this.code=e,this.usedTimes=0}};function Zx(s){return s===zi||s===Ta||s===Ea}function Qx(s,e,t,n,i,r){let a=new qs,o=new Nh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,C,R,I,D){let z=R.fog,k=I.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||G,j),oe=f[y.type],J=n.precision;y.precision!==null&&(J=n.getMaxPrecision(y.precision),J!==y.precision&&Be("WebGLProgram.getParameters:",y.precision,"not supported, using",J,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,se=te!==void 0?te.length:0,Ce=0;k.morphAttributes.position!==void 0&&(Ce=1),k.morphAttributes.normal!==void 0&&(Ce=2),k.morphAttributes.color!==void 0&&(Ce=3);let Ie,Y,de,Te;if(oe){let Se=ni[oe];Ie=Se.vertexShader,Y=Se.fragmentShader}else{Ie=y.vertexShader,Y=y.fragmentShader;let Se=o.getVertexShaderStage(y),pt=o.getFragmentShaderStage(y);o.update(y,Se,pt),de=Se.id,Te=pt.id}let Ue=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,gt=I.isBatchedMesh===!0,He=!!y.map,st=!!y.matcap,$e=!!X,ae=$e&&X.isPMREMTexture===!0,pe=!!y.aoMap,_e=!!y.lightMap,Pe=!!y.bumpMap&&y.wireframe===!1,we=!!y.normalMap,Ze=!!y.displacementMap,V=!!y.emissiveMap,De=!!y.metalnessMap,tt=!!y.roughnessMap,We=y.anisotropy>0,B=y.clearcoat>0,St=y.diffuseRoughness>0,qe=y.dispersion>0,vt=y.retroreflectivity>0,fe=y.iridescence>0,Tt=y.sheen>0,Oe=y.transmission>0,Re=We&&!!y.anisotropyMap,P=B&&!!y.clearcoatMap,E=B&&!!y.clearcoatNormalMap,W=B&&!!y.clearcoatRoughnessMap,le=St&&!!y.diffuseRoughnessMap,ie=fe&&!!y.iridescenceMap,me=fe&&!!y.iridescenceThicknessMap,Me=Tt&&!!y.sheenColorMap,ee=Tt&&!!y.sheenRoughnessMap,ne=!!y.specularMap,xe=!!y.specularColorMap,N=!!y.specularIntensityMap,Q=Oe&&!!y.transmissionMap,Z=Oe&&!!y.thicknessMap,ve=!!y.gradientMap,ue=!!y.alphaMap,be=y.alphaTest>0,Ne=!!y.alphaHash,et=!!y.extensions,he=ei;y.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(he=s.toneMapping);let Ve=ae?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,nt={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:Ie,fragmentShader:Y,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:Te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:J,batching:gt,batchingColor:gt&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,outputColorSpace:Ue===null?s.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:He,matcap:st,envMap:$e,envMapMode:$e&&X.mapping,envMapPMREM:ae,envMapMaxLod:ae?Ve.length-1:null,envMapSize:ae?Ve[0].width:null,aoMap:pe,lightMap:_e,bumpMap:Pe,normalMap:we,displacementMap:Ze,emissiveMap:V,normalMapObjectSpace:we&&y.normalMapType===Vu,normalMapTangentSpace:we&&y.normalMapType===kl,packedNormalMap:we&&y.normalMapType===kl&&Zx(y.normalMap.format),metalnessMap:De,roughnessMap:tt,anisotropy:We,anisotropyMap:Re,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:St,diffuseRoughnessMap:le,dispersion:qe,retroreflection:vt,iridescence:fe,iridescenceMap:ie,iridescenceThicknessMap:me,sheen:Tt,sheenColorMap:Me,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:xe,specularIntensityMap:N,transmission:Oe,transmissionMap:Q,thicknessMap:Z,gradientMap:ve,opaque:y.transparent===!1&&y.blending===or&&y.alphaToCoverage===!1,alphaMap:ue,alphaTest:be,alphaHash:Ne,combine:y.combine,mapUv:He&&u(y.map.channel),aoMapUv:pe&&u(y.aoMap.channel),lightMapUv:_e&&u(y.lightMap.channel),bumpMapUv:Pe&&u(y.bumpMap.channel),normalMapUv:we&&u(y.normalMap.channel),displacementMapUv:Ze&&u(y.displacementMap.channel),emissiveMapUv:V&&u(y.emissiveMap.channel),metalnessMapUv:De&&u(y.metalnessMap.channel),roughnessMapUv:tt&&u(y.roughnessMap.channel),anisotropyMapUv:Re&&u(y.anisotropyMap.channel),clearcoatMapUv:P&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:me&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:ee&&u(y.sheenRoughnessMap.channel),specularMapUv:ne&&u(y.specularMap.channel),specularColorMapUv:xe&&u(y.specularColorMap.channel),specularIntensityMapUv:N&&u(y.specularIntensityMap.channel),transmissionMapUv:Q&&u(y.transmissionMap.channel),thicknessMapUv:Z&&u(y.thicknessMap.channel),alphaMapUv:ue&&u(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(we||We),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(He||ue),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&we===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:He&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:V&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===wt,flipSided:y.side===jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)w.push(C),w.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(w,y),p(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function p(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let w=f[y.type],C;if(w){let R=ni[w];C=af.clone(R.uniforms)}else C=y.uniforms;return C}function _(y,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Yx(s,w,y,i),c.push(C),h.set(w,C)),C}function v(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:_,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:T}}function ev(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function tv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ef(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Af(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,x,m,p){let b=s[e];return b===void 0?(b={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},s[e]=b):(b.id=f.id,b.object=f,b.geometry=u,b.material=g,b.materialVariant=a(f),b.groupOrder=x,b.renderOrder=f.renderOrder,b.z=m,b.group=p),e++,b}function l(f,u,g,x,m,p,b){b.reversedDepth===!0&&(m=-m);let _=o(f,u,g,x,m,p);g.transmission>0?n.push(_):g.transparent===!0?i.push(_):t.push(_)}function c(f,u,g,x,m,p){let b=o(f,u,g,x,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?i.unshift(b):t.unshift(b)}function h(f,u){t.length>1&&t.sort(f||tv),n.length>1&&n.sort(u||Ef),i.length>1&&i.sort(u||Ef)}function d(){for(let f=e,u=s.length;f<u;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function nv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Af,s.set(n,[a])):i>=r.length?(a=new Af,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function iv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ge};break;case"SpotLight":t={position:new U,direction:new U,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function sv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var rv=0;function av(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ov(s){let e=new iv,t=sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Ye,a=new Ye;function o(c){let h=0,d=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,b=0,_=0,v=0,S=0,T=0,y=0,w=0,C=0,R=0;c.sort(av);for(let D=0,z=c.length;D<z;D++){let k=c[D],G=k.color,j=k.intensity,X=k.distance,oe=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===zi?oe=k.shadow.map.texture:oe=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=G.r*j,d+=G.g*j,f+=G.b*j;else if(k.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(k.sh.coefficients[J],j);R++}else if(k.isSunLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let te=k.shadow,se=t.get(k);se.shadowIntensity=te.intensity,se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[g]=se,n.sunShadowMap[g]=oe;let Ce=te.getViewportCount();for(let Ie=0;Ie<Ce;Ie++)n.sunShadowMatrix[x+Ie]=te.getMatrix(Ie),n.sunShadowCascade[x+Ie]=te._cascadeData[Ie];x+=Ce,g++}n.sun[u]=J,u++}else if(k.isDirectionalLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let te=k.shadow,se=t.get(k);se.shadowIntensity=te.intensity,se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=oe,n.directionalShadowMatrix[m]=k.shadow.matrix,S++}n.directional[m]=J,m++}else if(k.isSpotLight){let J=e.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(G).multiplyScalar(j),J.distance=X,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,n.spot[b]=J;let te=k.shadow;if(k.map&&(n.spotLightMap[w]=k.map,w++,te.updateMatrices(k),k.castShadow&&C++),n.spotLightMatrix[b]=te.matrix,k.castShadow){let se=t.get(k);se.shadowIntensity=te.intensity,se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,n.spotShadow[b]=se,n.spotShadowMap[b]=oe,y++}b++}else if(k.isRectAreaLight){let J=e.get(k);J.color.copy(G).multiplyScalar(j),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),n.rectArea[_]=J,_++}else if(k.isPointLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),J.distance=k.distance,J.decay=k.decay,k.castShadow){let te=k.shadow,se=t.get(k);se.shadowIntensity=te.intensity,se.shadowBias=te.bias,se.shadowNormalBias=te.normalBias,se.shadowRadius=te.radius,se.shadowMapSize=te.mapSize,se.shadowCameraNear=te.camera.near,se.shadowCameraFar=te.camera.far,n.pointShadow[p]=se,n.pointShadowMap[p]=oe,n.pointShadowMatrix[p]=k.shadow.matrix,T++}n.point[p]=J,p++}else if(k.isHemisphereLight){let J=e.get(k);J.skyColor.copy(k.color).multiplyScalar(j),J.groundColor.copy(k.groundColor).multiplyScalar(j),n.hemi[v]=J,v++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.sunLength!==u||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==b||I.rectAreaLength!==_||I.hemiLength!==v||I.numSunShadows!==g||I.numDirectionalShadows!==S||I.numPointShadows!==T||I.numSpotShadows!==y||I.numSpotMaps!==w||I.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.sunLength=u,I.directionalLength=m,I.pointLength=p,I.spotLength=b,I.rectAreaLength=_,I.hemiLength=v,I.numSunShadows=g,I.numDirectionalShadows=S,I.numPointShadows=T,I.numSpotShadows=y,I.numSpotMaps=w,I.numLightProbes=R,n.version=rv++)}function l(c,h){let d=0,f=0,u=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let b=0,_=c.length;b<_;b++){let v=c[b];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),f++}else if(v.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Rf(s){let e=new ov(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lv(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Rf(s),e.set(i,[o])):r>=a.length?(o=new Rf(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cv=`void main() {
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
}`,dv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],uv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Cf=new Ye,Ra=new U,Ph=new U;function fv(s,e,t){let n=new Fi,i=new ce,r=new ce,a=new bt,o=new Fo,l=new Uo,c={},h=t.maxTextureSize,d={[mn]:jt,[jt]:mn,[wt]:wt},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new ht;g.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new it(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let p=this.type;this.render=function(T,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===vu&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(fs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=p!==this.type;z&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=T.length;k<G;k++){let j=T[k],X=j.shadow;if(X===void 0){Be("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let oe=X.getFrameExtents();i.multiply(oe),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/oe.x),i.x=r.x*oe.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/oe.y),i.y=r.y*oe.y,X.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ar){if(j.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new un(i.x,i.y,{format:zi,type:Bn,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new gi(i.x,i.y,gn),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=fi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=kt,X.map.depthTexture.magFilter=kt}else j.isPointLight?(X.map=new Pa(i.x),X.map.depthTexture=new Zr(i.x,On)):(X.map=new un(i.x,i.y),X.map.depthTexture=new gi(i.x,i.y,On)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=fi,this.type===va?(X.map.depthTexture.compareFunction=J?gh:mh,X.map.depthTexture.minFilter=Bt,X.map.depthTexture.magFilter=Bt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=kt,X.map.depthTexture.magFilter=kt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==i.x||X.map.height!==i.y)&&X.map.setSize(i.x,i.y);let te=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,w);let se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let Ce=0;Ce<te;Ce++){let Ie=X.getCamera(Ce);if(j.isPointLight){let Y=X.camera,de=X.matrix,Te=j.distance||Y.far;Te!==Y.far&&(Y.far=Te,Y.updateProjectionMatrix()),Ra.setFromMatrixPosition(j.matrixWorld),Y.position.copy(Ra),Ph.copy(Y.position),Ph.add(dv[Ce]),Y.up.copy(uv[Ce]),Y.lookAt(Ph),Y.updateMatrixWorld(),de.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Cf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Cf,Y.coordinateSystem,Y.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,Ce),s.clear();else{Ce===0&&(s.setRenderTarget(X.map),s.clear());let Y=X.getViewport(Ce);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}n=X.getFrustum(Ce),v(y,w,Ie,j,se,this.type)}X.isPointLightShadow!==!0&&this.type===ar&&b(X,w),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(C,R,I)};function b(T,y){let w=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new un(i.x,i.y,{format:zi,type:Bn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(y,null,w,f,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(y,null,w,u,x,null)}function _(T,y,w,C){let R=null,I=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)R=I;else if(R=w.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=R.uuid,z=y.uuid,k=c[D];k===void 0&&(k={},c[D]=k);let G=k[z];G===void 0&&(G=R.clone(),k[z]=G,y.addEventListener("dispose",S)),R=G}if(R.visible=y.visible,R.wireframe=y.wireframe,C===ar?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:d[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=s.properties.get(R);D.light=w}return R}function v(T,y,w,C,R,I){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===ar)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let k=e.update(T),G=T.material;if(Array.isArray(G)){let j=k.groups;for(let X=0,oe=j.length;X<oe;X++){let J=j[X],te=G[J.materialIndex];if(te&&te.visible){let se=_(T,te,C,I);T.onBeforeShadow(s,T,y,w,k,se,J),s.renderBufferDirect(w,null,k,se,T,J),T.onAfterShadow(s,T,y,w,k,se,J)}}}else if(G.visible){let j=_(T,G,C,I);T.onBeforeShadow(s,T,y,w,k,j,null),s.renderBufferDirect(w,null,k,j,T,null),T.onAfterShadow(s,T,y,w,k,j,null)}}let z=T.children;for(let k=0,G=z.length;k<G;k++)v(z[k],y,w,C,R,I)}function S(T){T.target.removeEventListener("dispose",S);for(let w in c){let C=c[w],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function pv(s,e){function t(){let N=!1,Q=new bt,Z=null,ve=new bt(0,0,0,0);return{setMask:function(ue){Z!==ue&&!N&&(s.colorMask(ue,ue,ue,ue),Z=ue)},setLocked:function(ue){N=ue},setClear:function(ue,be,Ne,et,he){he===!0&&(ue*=et,be*=et,Ne*=et),Q.set(ue,be,Ne,et),ve.equals(Q)===!1&&(s.clearColor(ue,be,Ne,et),ve.copy(Q))},reset:function(){N=!1,Z=null,ve.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,Z=null,ve=null,ue=null;return{setReversed:function(be){if(Q!==be){let Ne=e.get("EXT_clip_control");be?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Q=be;let et=ue;ue=null,this.setClear(et)}},getReversed:function(){return Q},setTest:function(be){be?ye(s.DEPTH_TEST):Fe(s.DEPTH_TEST)},setMask:function(be){Z!==be&&!N&&(s.depthMask(be),Z=be)},setFunc:function(be){if(Q&&(be=Qu[be]),ve!==be){switch(be){case mo:s.depthFunc(s.NEVER);break;case go:s.depthFunc(s.ALWAYS);break;case bo:s.depthFunc(s.LESS);break;case Bs:s.depthFunc(s.LEQUAL);break;case xo:s.depthFunc(s.EQUAL);break;case vo:s.depthFunc(s.GEQUAL);break;case yo:s.depthFunc(s.GREATER);break;case _o:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=be}},setLocked:function(be){N=be},setClear:function(be){ue!==be&&(ue=be,Q&&(be=1-be),s.clearDepth(be))},reset:function(){N=!1,Z=null,ve=null,ue=null,Q=!1}}}function i(){let N=!1,Q=null,Z=null,ve=null,ue=null,be=null,Ne=null,et=null,he=null;return{setTest:function(Ve){N||(Ve?ye(s.STENCIL_TEST):Fe(s.STENCIL_TEST))},setMask:function(Ve){Q!==Ve&&!N&&(s.stencilMask(Ve),Q=Ve)},setFunc:function(Ve,nt,Se){(Z!==Ve||ve!==nt||ue!==Se)&&(s.stencilFunc(Ve,nt,Se),Z=Ve,ve=nt,ue=Se)},setOp:function(Ve,nt,Se){(be!==Ve||Ne!==nt||et!==Se)&&(s.stencilOp(Ve,nt,Se),be=Ve,Ne=nt,et=Se)},setLocked:function(Ve){N=Ve},setClear:function(Ve){he!==Ve&&(s.clearStencil(Ve),he=Ve)},reset:function(){N=!1,Q=null,Z=null,ve=null,ue=null,be=null,Ne=null,et=null,he=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],x=null,m=!1,p=null,b=null,_=null,v=null,S=null,T=null,y=null,w=new Ge(0,0,0),C=0,R=!1,I=null,D=null,z=null,k=null,G=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,oe=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=oe>=1):J.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=oe>=2);let te=null,se={},Ce=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),Y=new bt().fromArray(Ce),de=new bt().fromArray(Ie);function Te(N,Q,Z,ve){let ue=new Uint8Array(4),be=s.createTexture();s.bindTexture(N,be),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<Z;Ne++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,ue):s.texImage2D(Q+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ue);return be}let Ue={};Ue[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),Ue[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ue[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(s.DEPTH_TEST),a.setFunc(Bs),Pe(!1),we(Jc),ye(s.CULL_FACE),pe(fs);function ye(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Fe(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function gt(N,Q){return f[N]!==Q?(s.bindFramebuffer(N,Q),f[N]=Q,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Q),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function He(N,Q){let Z=g,ve=!1;if(N){Z=u.get(Q),Z===void 0&&(Z=[],u.set(Q,Z));let ue=N.textures;if(Z.length!==ue.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let be=0,Ne=ue.length;be<Ne;be++)Z[be]=s.COLOR_ATTACHMENT0+be;Z.length=ue.length,ve=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,ve=!0);ve&&s.drawBuffers(Z)}function st(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let $e={[ms]:s.FUNC_ADD,[_u]:s.FUNC_SUBTRACT,[Mu]:s.FUNC_REVERSE_SUBTRACT};$e[wu]=s.MIN,$e[Su]=s.MAX;let ae={[Tu]:s.ZERO,[Eu]:s.ONE,[Au]:s.SRC_COLOR,[Zc]:s.SRC_ALPHA,[Lu]:s.SRC_ALPHA_SATURATE,[Iu]:s.DST_COLOR,[Cu]:s.DST_ALPHA,[Ru]:s.ONE_MINUS_SRC_COLOR,[Qc]:s.ONE_MINUS_SRC_ALPHA,[ku]:s.ONE_MINUS_DST_COLOR,[Pu]:s.ONE_MINUS_DST_ALPHA,[Du]:s.CONSTANT_COLOR,[Nu]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[Uu]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(N,Q,Z,ve,ue,be,Ne,et,he,Ve){if(N===fs){m===!0&&(Fe(s.BLEND),m=!1);return}if(m===!1&&(ye(s.BLEND),m=!0),N!==yu){if(N!==p||Ve!==R){if((b!==ms||S!==ms)&&(s.blendEquation(s.FUNC_ADD),b=ms,S=ms),Ve)switch(N){case or:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ps:s.blendFunc(s.ONE,s.ONE);break;case Yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:je("WebGLState: Invalid blending: ",N);break}else switch(N){case or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yc:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",N);break}_=null,v=null,T=null,y=null,w.set(0,0,0),C=0,p=N,R=Ve}return}ue=ue||Q,be=be||Z,Ne=Ne||ve,(Q!==b||ue!==S)&&(s.blendEquationSeparate($e[Q],$e[ue]),b=Q,S=ue),(Z!==_||ve!==v||be!==T||Ne!==y)&&(s.blendFuncSeparate(ae[Z],ae[ve],ae[be],ae[Ne]),_=Z,v=ve,T=be,y=Ne),(et.equals(w)===!1||he!==C)&&(s.blendColor(et.r,et.g,et.b,he),w.copy(et),C=he),p=N,R=!1}function _e(N,Q){N.side===wt?Fe(s.CULL_FACE):ye(s.CULL_FACE);let Z=N.side===jt;Q&&(Z=!Z),Pe(Z),N.blending===or&&N.transparent===!1?pe(fs):pe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ve=N.stencilWrite;o.setTest(ve),ve&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),V(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):Fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function we(N){N!==bu?(ye(s.CULL_FACE),N!==D&&(N===Jc?s.cullFace(s.BACK):N===xu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Fe(s.CULL_FACE),D=N}function Ze(N){N!==z&&(X&&s.lineWidth(N),z=N)}function V(N,Q,Z){N?(ye(s.POLYGON_OFFSET_FILL),(k!==Q||G!==Z)&&(k=Q,G=Z,a.getReversed()&&(Q=-Q,Z=-Z),s.polygonOffset(Q,Z))):Fe(s.POLYGON_OFFSET_FILL)}function De(N){N?ye(s.SCISSOR_TEST):Fe(s.SCISSOR_TEST)}function tt(N){N===void 0&&(N=s.TEXTURE0+j-1),te!==N&&(s.activeTexture(N),te=N)}function We(N,Q,Z){Z===void 0&&(te===null?Z=s.TEXTURE0+j-1:Z=te);let ve=se[Z];ve===void 0&&(ve={type:void 0,texture:void 0},se[Z]=ve),(ve.type!==N||ve.texture!==Q)&&(te!==Z&&(s.activeTexture(Z),te=Z),s.bindTexture(N,Q||Ue[N]),ve.type=N,ve.texture=Q)}function B(){let N=se[te];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function St(){try{s.compressedTexImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function qe(){try{s.compressedTexImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function vt(){try{s.texSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function fe(){try{s.texSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function Tt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function Oe(){try{s.compressedTexSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function Re(){try{s.texStorage2D(...arguments)}catch(N){je("WebGLState:",N)}}function P(){try{s.texStorage3D(...arguments)}catch(N){je("WebGLState:",N)}}function E(){try{s.texImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function W(){try{s.texImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function le(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function ie(N,Q){d[N]!==Q&&(s.pixelStorei(N,Q),d[N]=Q)}function me(N){Y.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function Me(N){de.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function ee(N,Q){let Z=c.get(Q);Z===void 0&&(Z=new WeakMap,c.set(Q,Z));let ve=Z.get(N);ve===void 0&&(ve=s.getUniformBlockIndex(Q,N.name),s.uniformBlockBinding(Q,ve,ve),Z.set(N,ve))}function ne(N,Q,Z){let ue=c.get(Q).get(N);l[ue]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,ue,Z),l[ue]=Z)}function xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},te=null,se={},f={},l={},u=new WeakMap,g=[],x=null,m=!1,p=null,b=null,_=null,v=null,S=null,T=null,y=null,w=new Ge(0,0,0),C=0,R=!1,I=null,D=null,z=null,k=null,G=null,Y.set(0,0,s.canvas.width,s.canvas.height),de.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:Fe,bindFramebuffer:gt,drawBuffers:He,useProgram:st,setBlending:pe,setMaterial:_e,setFlipSided:Pe,setCullFace:we,setLineWidth:Ze,setPolygonOffset:V,setScissorTest:De,activeTexture:tt,bindTexture:We,unbindTexture:B,compressedTexImage2D:St,compressedTexImage3D:qe,texImage2D:E,texImage3D:W,pixelStorei:ie,getParameter:le,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:Re,texStorage3D:P,texSubImage2D:vt,texSubImage3D:fe,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Oe,scissor:me,viewport:Me,reset:xe}}function mv(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return m?new OffscreenCanvas(P,E):Hs("canvas")}function b(P,E,W){let le=1,ie=Re(P);if((ie.width>W||ie.height>W)&&(le=W/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let me=Math.floor(le*ie.width),Me=Math.floor(le*ie.height);f===void 0&&(f=p(me,Me));let ee=E?p(me,Me):f;return ee.width=me,ee.height=Me,ee.getContext("2d").drawImage(P,0,0,me,Me),Be("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+me+"x"+Me+")."),ee}else return"data"in P&&Be("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function _(P){return P.generateMipmaps}function v(P){s.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(P,E,W,le,ie,me=!1){if(P!==null){if(s[P]!==void 0)return s[P];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Me;le&&(Me=e.get("EXT_texture_norm16"),Me||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=E;if(E===s.RED&&(W===s.FLOAT&&(ee=s.R32F),W===s.HALF_FLOAT&&(ee=s.R16F),W===s.UNSIGNED_BYTE&&(ee=s.R8),W===s.UNSIGNED_SHORT&&Me&&(ee=Me.R16_EXT),W===s.SHORT&&Me&&(ee=Me.R16_SNORM_EXT)),E===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(ee=s.R8UI),W===s.UNSIGNED_SHORT&&(ee=s.R16UI),W===s.UNSIGNED_INT&&(ee=s.R32UI),W===s.BYTE&&(ee=s.R8I),W===s.SHORT&&(ee=s.R16I),W===s.INT&&(ee=s.R32I)),E===s.RG&&(W===s.FLOAT&&(ee=s.RG32F),W===s.HALF_FLOAT&&(ee=s.RG16F),W===s.UNSIGNED_BYTE&&(ee=s.RG8),W===s.UNSIGNED_SHORT&&Me&&(ee=Me.RG16_EXT),W===s.SHORT&&Me&&(ee=Me.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(ee=s.RG8UI),W===s.UNSIGNED_SHORT&&(ee=s.RG16UI),W===s.UNSIGNED_INT&&(ee=s.RG32UI),W===s.BYTE&&(ee=s.RG8I),W===s.SHORT&&(ee=s.RG16I),W===s.INT&&(ee=s.RG32I)),E===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),W===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),W===s.UNSIGNED_INT&&(ee=s.RGB32UI),W===s.BYTE&&(ee=s.RGB8I),W===s.SHORT&&(ee=s.RGB16I),W===s.INT&&(ee=s.RGB32I)),E===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),W===s.UNSIGNED_INT&&(ee=s.RGBA32UI),W===s.BYTE&&(ee=s.RGBA8I),W===s.SHORT&&(ee=s.RGBA16I),W===s.INT&&(ee=s.RGBA32I)),E===s.RGB&&(W===s.UNSIGNED_SHORT&&Me&&(ee=Me.RGB16_EXT),W===s.SHORT&&Me&&(ee=Me.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),E===s.RGBA){let ne=me?Gr:lt.getTransfer(ie);W===s.FLOAT&&(ee=s.RGBA32F),W===s.HALF_FLOAT&&(ee=s.RGBA16F),W===s.UNSIGNED_BYTE&&(ee=ne===yt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&Me&&(ee=Me.RGBA16_EXT),W===s.SHORT&&Me&&(ee=Me.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(P,E){let W;return P?E===null||E===On||E===xs?W=s.DEPTH24_STENCIL8:E===gn?W=s.DEPTH32F_STENCIL8:E===hr&&(W=s.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===On||E===xs?W=s.DEPTH_COMPONENT24:E===gn?W=s.DEPTH_COMPONENT32F:E===hr&&(W=s.DEPTH_COMPONENT16),W}function w(P,E){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==kt&&P.minFilter!==Bt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);n.get(P).__ref=E,g.add(E),x.register(P,E,E)}function R(P){let E=n.get(P).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function I(P){z(P.target)}function D(P){k(P.target)}function z(P){P.removeEventListener("dispose",I),R(P),j(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function k(P){P.removeEventListener("dispose",D),R(P),oe(P)}function G(){for(let P of g){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?k(E):z(E))}g.clear(),d.clear()}function j(P){let E=n.get(P);if(E.__webglInit===void 0)return;let W=P.source,le=u.get(W);if(le){let ie=le[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(P),Object.keys(le).length===0&&u.delete(W)}n.remove(P)}function X(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let W=P.source,le=u.get(W);delete le[E.__cacheKey],a.memory.textures--}function oe(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&z(W),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let me=0;me<E.__webglFramebuffer[ie].length;me++)s.deleteFramebuffer(E.__webglFramebuffer[ie][me]);else s.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)s.deleteFramebuffer(E.__webglFramebuffer[ie]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let le=P.textures;for(let ie=0,me=le.length;ie<me;ie++){let Me=n.get(le[ie]);Me.__webglTexture&&(s.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(le[ie])}n.remove(P)}let J=0;function te(){J=0}function se(){return J}function Ce(P){J=P}function Ie(){let P=J;return P>=i.maxTextures&&Be("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,P}function Y(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function de(P,E){let W=n.get(P);if(P.isVideoTexture&&Tt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let le=P.image;if(le===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(W,P,E);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+E)}function Te(P,E){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){_e(W,P,E);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+E)}function Ue(P,E){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){_e(W,P,E);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+E)}function ye(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Pe(W,P,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+E)}let Fe={[Jn]:s.REPEAT,[Mn]:s.CLAMP_TO_EDGE,[zs]:s.MIRRORED_REPEAT},gt={[kt]:s.NEAREST,[Ko]:s.NEAREST_MIPMAP_NEAREST,[bs]:s.NEAREST_MIPMAP_LINEAR,[Bt]:s.LINEAR,[cr]:s.LINEAR_MIPMAP_NEAREST,[En]:s.LINEAR_MIPMAP_LINEAR},He={[qu]:s.NEVER,[bh]:s.ALWAYS,[Xu]:s.LESS,[mh]:s.LEQUAL,[ju]:s.EQUAL,[gh]:s.GEQUAL,[Ku]:s.GREATER,[Ju]:s.NOTEQUAL};function st(P,E){if(E.type===gn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Bt||E.magFilter===cr||E.magFilter===bs||E.magFilter===En||E.minFilter===Bt||E.minFilter===cr||E.minFilter===bs||E.minFilter===En)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Fe[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Fe[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Fe[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,gt[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,gt[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,He[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kt||E.minFilter!==bs&&E.minFilter!==En||E.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $e(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I),C(E));let le=E.source,ie=u.get(le);ie===void 0&&(ie={},u.set(le,ie));let me=Y(E);if(me!==P.__cacheKey){ie[me]===void 0&&(ie[me]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[me].usedTimes++;let Me=ie[P.__cacheKey];Me!==void 0&&(ie[P.__cacheKey].usedTimes--,Me.usedTimes===0&&X(E)),P.__cacheKey=me,P.__webglTexture=ie[me].texture}return W}function ae(P,E,W){return Math.floor(Math.floor(P/W)/E)}function pe(P,E,W,le){let me=P.updateRanges;if(me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,W,le,E.data);else{me.sort((N,Q)=>N.start-Q.start);let Me=0;for(let N=1;N<me.length;N++){let Q=me[Me],Z=me[N],ve=Q.start+Q.count,ue=ae(Z.start,E.width,4),be=ae(Q.start,E.width,4);Z.start<=ve+1&&ue===be&&ae(Z.start+Z.count-1,E.width,4)===ue?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++Me,me[Me]=Z)}me.length=Me+1;let ee=t.getParameter(s.UNPACK_ROW_LENGTH),ne=t.getParameter(s.UNPACK_SKIP_PIXELS),xe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let N=0,Q=me.length;N<Q;N++){let Z=me[N],ve=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),be=ve%E.width,Ne=Math.floor(ve/E.width),et=ue,he=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,be),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(s.TEXTURE_2D,0,be,Ne,et,he,W,le,E.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ee),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,xe)}}function _e(P,E,W){let le=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=s.TEXTURE_3D);let ie=$e(P,E),me=E.source;t.bindTexture(le,P.__webglTexture,s.TEXTURE0+W);let Me=n.get(me);if(me.version!==Me.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let he=lt.getPrimaries(lt.workingColorSpace),Ve=E.colorSpace===wi?null:lt.getPrimaries(E.colorSpace),nt=E.colorSpace===wi||he===Ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let ne=b(E.image,!1,i.maxTextureSize);ne=Oe(E,ne);let xe=r.convert(E.format,E.colorSpace),N=r.convert(E.type),Q=T(E.internalFormat,xe,N,E.normalized,E.colorSpace,E.isVideoTexture);st(le,E);let Z,ve=E.mipmaps,ue=E.isVideoTexture!==!0,be=Me.__version===void 0||ie===!0,Ne=me.dataReady,et=w(E,ne);if(E.isDepthTexture)Q=y(E.format===Mi,E.type),be&&(ue?t.texStorage2D(s.TEXTURE_2D,1,Q,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Q,ne.width,ne.height,0,xe,N,null));else if(E.isDataTexture)if(ve.length>0){ue&&be&&t.texStorage2D(s.TEXTURE_2D,et,Q,ve[0].width,ve[0].height);for(let he=0,Ve=ve.length;he<Ve;he++)Z=ve[he],ue?Ne&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Z.width,Z.height,xe,N,Z.data):t.texImage2D(s.TEXTURE_2D,he,Q,Z.width,Z.height,0,xe,N,Z.data);E.generateMipmaps=!1}else ue?(be&&t.texStorage2D(s.TEXTURE_2D,et,Q,ne.width,ne.height),Ne&&pe(E,ne,xe,N)):t.texImage2D(s.TEXTURE_2D,0,Q,ne.width,ne.height,0,xe,N,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ue&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,Q,ve[0].width,ve[0].height,ne.depth);for(let he=0,Ve=ve.length;he<Ve;he++)if(Z=ve[he],E.format!==An)if(xe!==null)if(ue){if(Ne)if(E.layerUpdates.size>0){let nt=Rh(Z.width,Z.height,E.format,E.type);for(let Se of E.layerUpdates){let pt=Z.data.subarray(Se*nt/Z.data.BYTES_PER_ELEMENT,(Se+1)*nt/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Se,Z.width,Z.height,1,xe,pt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Z.width,Z.height,ne.depth,xe,Z.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,Q,Z.width,Z.height,ne.depth,0,Z.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ne&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Z.width,Z.height,ne.depth,xe,N,Z.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,Q,Z.width,Z.height,ne.depth,0,xe,N,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ue&&be&&t.texStorage2D(s.TEXTURE_2D,et,Q,ve[0].width,ve[0].height);for(let he=0,Ve=ve.length;he<Ve;he++)Z=ve[he],E.format!==An?xe!==null?ue?Ne&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(s.TEXTURE_2D,he,Q,Z.width,Z.height,0,Z.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ne&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Z.width,Z.height,xe,N,Z.data):t.texImage2D(s.TEXTURE_2D,he,Q,Z.width,Z.height,0,xe,N,Z.data)}else if(E.isDataArrayTexture)if(ue){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,Q,ne.width,ne.height,ne.depth),Ne)if(E.layerUpdates.size>0){let he=Rh(ne.width,ne.height,E.format,E.type);for(let Ve of E.layerUpdates){let nt=ne.data.subarray(Ve*he/ne.data.BYTES_PER_ELEMENT,(Ve+1)*he/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ve,ne.width,ne.height,1,xe,N,nt)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,xe,N,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,ne.width,ne.height,ne.depth,0,xe,N,ne.data);else if(E.isData3DTexture)ue?(be&&t.texStorage3D(s.TEXTURE_3D,et,Q,ne.width,ne.height,ne.depth),Ne&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,xe,N,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Q,ne.width,ne.height,ne.depth,0,xe,N,ne.data);else if(E.isFramebufferTexture){if(be)if(ue)t.texStorage2D(s.TEXTURE_2D,et,Q,ne.width,ne.height);else{let he=ne.width,Ve=ne.height;for(let nt=0;nt<et;nt++)t.texImage2D(s.TEXTURE_2D,nt,Q,he,Ve,0,xe,N,null),he>>=1,Ve>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let he=s.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ne.parentNode!==he){he.appendChild(ne),d.add(E),he.onpaint=Ve=>{let nt=Ve.changedElements;for(let Se of d)nt.includes(Se.image)&&(Se.needsUpdate=!0)},he.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ne);else{let nt=s.RGBA,Se=s.RGBA,pt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,nt,Se,pt,ne)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(ue&&be){let he=Re(ve[0]);t.texStorage2D(s.TEXTURE_2D,et,Q,he.width,he.height)}for(let he=0,Ve=ve.length;he<Ve;he++)Z=ve[he],ue?Ne&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,xe,N,Z):t.texImage2D(s.TEXTURE_2D,he,Q,xe,N,Z);E.generateMipmaps=!1}else if(ue){if(be){let he=Re(ne);t.texStorage2D(s.TEXTURE_2D,et,Q,he.width,he.height)}Ne&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,N,ne)}else t.texImage2D(s.TEXTURE_2D,0,Q,xe,N,ne);_(E)&&E.mipmapsAutoUpdate===!0&&v(le),Me.__version=me.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Pe(P,E,W){if(E.image.length!==6)return;let le=$e(P,E),ie=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let me=n.get(ie);if(ie.version!==me.__version||le===!0){t.activeTexture(s.TEXTURE0+W);let Me=lt.getPrimaries(lt.workingColorSpace),ee=E.colorSpace===wi?null:lt.getPrimaries(E.colorSpace),ne=E.colorSpace===wi||Me===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let xe=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let Se=0;Se<6;Se++)!xe&&!N?Q[Se]=b(E.image[Se],!0,i.maxCubemapSize):Q[Se]=N?E.image[Se].image:E.image[Se],Q[Se]=Oe(E,Q[Se]);let Z=Q[0],ve=r.convert(E.format,E.colorSpace),ue=r.convert(E.type),be=T(E.internalFormat,ve,ue,E.normalized,E.colorSpace),Ne=E.isVideoTexture!==!0,et=me.__version===void 0||le===!0,he=ie.dataReady,Ve=w(E,Z);st(s.TEXTURE_CUBE_MAP,E);let nt;if(E.isDepthTexture){if(be=y(E.format===Mi,E.type),et)if(Ne)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,be,Z.width,Z.height);else for(let Se=0;Se<6;Se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,Z.width,Z.height,0,ve,ue,null)}else if(xe){Ne&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,be,Z.width,Z.height);for(let Se=0;Se<6;Se++){nt=Q[Se].mipmaps;for(let pt=0;pt<nt.length;pt++){let Et=nt[pt];E.format!==An?ve!==null?Ne?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,0,0,Et.width,Et.height,ve,Et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,be,Et.width,Et.height,0,Et.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,0,0,Et.width,Et.height,ve,ue,Et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,be,Et.width,Et.height,0,ve,ue,Et.data)}}}else{if(nt=E.mipmaps,Ne&&et){nt.length>0&&Ve++;let Se=Re(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,be,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(N){Ne?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Q[Se].width,Q[Se].height,ve,ue,Q[Se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,Q[Se].width,Q[Se].height,0,ve,ue,Q[Se].data);for(let pt=0;pt<nt.length;pt++){let vn=nt[pt].image[Se].image;Ne?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,0,0,vn.width,vn.height,ve,ue,vn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,be,vn.width,vn.height,0,ve,ue,vn.data)}}else{Ne?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ve,ue,Q[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,ve,ue,Q[Se]);for(let pt=0;pt<nt.length;pt++){let Et=nt[pt];Ne?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,0,0,ve,ue,Et.image[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,be,ve,ue,Et.image[Se])}}}_(E)&&E.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),me.__version=ie.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function we(P,E,W,le,ie,me){let Me=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),ne=T(W.internalFormat,Me,ee,W.normalized,W.colorSpace),xe=n.get(E),N=n.get(W);if(N.__renderTarget=E,!xe.__hasExternalTextures){let Q=Math.max(1,E.width>>me),Z=Math.max(1,E.height>>me);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,me,ne,Q,Z,E.depth,0,Me,ee,null):t.texImage2D(ie,me,ne,Q,Z,0,Me,ee,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),fe(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,ie,N.__webglTexture,0,vt(E)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,ie,N.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(P,E,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let le=E.depthTexture,ie=le&&le.isDepthTexture?le.type:null,me=y(E.stencilBuffer,ie),Me=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(E),me,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(E),me,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,me,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,P)}else{let le=E.textures;for(let ie=0;ie<le.length;ie++){let me=le[ie],Me=r.convert(me.format,me.colorSpace),ee=r.convert(me.type),ne=T(me.internalFormat,Me,ee,me.normalized,me.colorSpace);fe(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(E),ne,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(E),ne,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ne,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function V(P,E,W){let le=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(E.depthTexture);ie.__renderTarget=E;let me=le?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||me.width!==E.width||me.height!==E.height)&&(me.width=E.width,me.height=E.height,E.depthTexture.needsUpdate=!0),le?ye(E.depthTexture,0):de(E.depthTexture,0);let Me=ie.__webglTexture,ee=vt(E),ne=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,xe=E.depthTexture.format===Mi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===fi)fe(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,ne,Me,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,xe,ne,Me,0);else if(E.depthTexture.format===Mi)fe(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,ne,Me,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,xe,ne,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(P){let E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let le=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){let ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=le}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)V(E.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?V(E.__webglFramebuffer[0],P,0):V(E.__webglFramebuffer,P,0);else if(W){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=s.createRenderbuffer(),Ze(E.__webglDepthbuffer[le],P,!1);else{let ie=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ze(E.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function tt(P,E,W){let le=n.get(P);E!==void 0&&we(le.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&De(P)}function We(P){let E=P.texture,W=n.get(P),le=n.get(E);P.addEventListener("dispose",D),C(P);let ie=P.textures,me=P.isWebGLCubeRenderTarget===!0,Me=ie.length>1;if(Me||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=E.version,a.memory.textures++),me){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let ne=0;ne<E.mipmaps.length;ne++)W.__webglFramebuffer[ee][ne]=s.createFramebuffer()}else W.__webglFramebuffer[ee]=s.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[ee]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Me)for(let ee=0,ne=ie.length;ee<ne;ee++){let xe=n.get(ie[ee]);xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&fe(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let ne=ie[ee];W.__webglColorRenderbuffer[ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let xe=r.convert(ne.format,ne.colorSpace),N=r.convert(ne.type),Q=T(ne.internalFormat,xe,N,ne.normalized,ne.colorSpace,P.isXRRenderTarget===!0),Z=vt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,Q,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ze(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),st(s.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)we(W.__webglFramebuffer[ee][ne],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else we(W.__webglFramebuffer[ee],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);_(E)?v(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ee=0,ne=ie.length;ee<ne;ee++){let xe=ie[ee],N=n.get(xe),Q=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,N.__webglTexture),st(Q,xe),we(W.__webglFramebuffer,P,xe,s.COLOR_ATTACHMENT0+ee,Q,0),_(xe)&&v(Q)}t.unbindTexture()}else{let ee=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,le.__webglTexture),st(ee,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)we(W.__webglFramebuffer[ne],P,E,s.COLOR_ATTACHMENT0,ee,ne);else we(W.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,ee,0);_(E)?v(ee):E.mipmaps.length>0&&s.texParameteri(ee,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&De(P)}function B(P){let E=P.textures;for(let W=0,le=E.length;W<le;W++){let ie=E[W];if(_(ie)&&ie.mipmapsAutoUpdate===!0){let me=S(P),Me=n.get(ie).__webglTexture;t.bindTexture(me,Me),v(me),t.unbindTexture()}}}let St=[];function qe(P){if(P.samples>0){if(fe(P)===!1){let E=P.textures,W=P.width,le=P.height,ie=s.COLOR_BUFFER_BIT,me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(P),ee=E.length>1;if(ee)for(let xe=0;xe<E.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),ee){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[xe]);let N=n.get(E[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,W,le,0,0,W,le,ie,s.NEAREST),l===!0&&(St.length=0,St.push(s.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&St.push(me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ee)for(let xe=0;xe<E.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,Me.__webglColorRenderbuffer[xe]);let N=n.get(E[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,N,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function vt(P){return Math.min(i.maxSamples,P.samples)}function fe(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Tt(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Oe(P,E){let W=P.colorSpace,le=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Qt&&W!==wi&&(lt.getTransfer(W)===yt?(le!==An||ie!==ln)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),E}function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=te,this.getTextureUnits=se,this.setTextureUnits=Ce,this.setTexture2D=de,this.setTexture2DArray=Te,this.setTexture3D=Ue,this.setTextureCube=ye,this.rebindTextures=tt,this.setupRenderTarget=We,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=fe,this.dispose=G}function gv(s,e){function t(n,i=wi){let r,a=lt.getTransfer(i);if(n===ln)return s.UNSIGNED_BYTE;if(n===Yo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===lh)return s.BYTE;if(n===ch)return s.SHORT;if(n===hr)return s.UNSIGNED_SHORT;if(n===Jo)return s.INT;if(n===On)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===Bn)return s.HALF_FLOAT;if(n===uh)return s.ALPHA;if(n===fh)return s.RGB;if(n===An)return s.RGBA;if(n===fi)return s.DEPTH_COMPONENT;if(n===Mi)return s.DEPTH_STENCIL;if(n===Zo)return s.RED;if(n===Qo)return s.RED_INTEGER;if(n===zi)return s.RG;if(n===el)return s.RG_INTEGER;if(n===tl)return s.RGBA_INTEGER;if(n===_a||n===Ma||n===wa||n===Sa)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===Ta||n===dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===pl||n===ml||n===gl||n===bl||n===xl||n===vl||n===yl||n===_l||n===Ml||n===wl||n===Sl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Al||n===Rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pl||n===Ea||n===Il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var bv=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:bv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Yn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Uh,p={},b=t.getContextAttributes(),_=null,v=null,S=[],T=[],y=new ce,w=null,C=null,R=new Ot;R.viewport=new bt;let I=new Ot;I.viewport=new bt;let D=[R,I],z=new qo,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=S[Y];return de===void 0&&(de=new Xs,S[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=S[Y];return de===void 0&&(de=new Xs,S[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=S[Y];return de===void 0&&(de=new Xs,S[Y]=de),de.getHandSpace()};function j(Y){let de=T.indexOf(Y.inputSource);if(de===-1)return;let Te=S[de];Te!==void 0&&(Te.update(Y.inputSource,Y.frame,c||a),Te.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",oe);for(let Y=0;Y<S.length;Y++){let de=T[Y];de!==null&&(T[Y]=null,S[Y].disconnect(de))}k=null,G=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(_),u=null,f=null,d=null,i=null,v=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",X),i.addEventListener("inputsourceschange",oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ue=null,ye=null;b.depth&&(ye=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=b.stencil?Mi:fi,Ue=b.stencil?xs:On);let Fe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new un(f.textureWidth,f.textureHeight,{format:An,type:ln,depthTexture:new gi(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new un(u.framebufferWidth,u.framebufferHeight,{format:An,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ie.setContext(i),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(Y){for(let de=0;de<Y.removed.length;de++){let Te=Y.removed[de],Ue=T.indexOf(Te);Ue>=0&&(T[Ue]=null,S[Ue].disconnect(Te))}for(let de=0;de<Y.added.length;de++){let Te=Y.added[de],Ue=T.indexOf(Te);if(Ue===-1){for(let Fe=0;Fe<S.length;Fe++)if(Fe>=T.length){T.push(Te),Ue=Fe;break}else if(T[Fe]===null){T[Fe]=Te,Ue=Fe;break}if(Ue===-1)break}let ye=S[Ue];ye&&ye.connect(Te)}}function J(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let de=Y.near,Te=Y.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),z.near=I.near=R.near=de,z.far=I.far=R.far=Te,(k!==z.near||G!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,G=z.far),z.layers.mask=Y.layers.mask|6,R.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let Ue=Y.parent,ye=z.cameras;J(z,Ue);for(let Fe=0;Fe<ye.length;Fe++)J(ye[Fe],Ue);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),te(Y,z,Ue)};function te(Y,de,Te){Te===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(Te.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=is*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Y){return p[Y]};let se=null;function Ce(Y,de){if(h=de.getViewerPose(c||a),g=de,h!==null){let Te=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let Ue=!1;Te.length!==z.cameras.length&&(z.cameras.length=0,Ue=!0);for(let He=0;He<Te.length;He++){let st=Te[He],$e=null;if(u!==null)$e=u.getViewport(st);else{let pe=d.getViewSubImage(f,st);$e=pe.viewport,He===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let ae=D[He];ae===void 0&&(ae=new Ot,ae.layers.enable(He),ae.viewport=new bt,D[He]=ae),ae.matrix.fromArray(st.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(st.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set($e.x,$e.y,$e.width,$e.height),He===0&&(z.matrix.copy(ae.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ue===!0&&z.cameras.push(ae)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let He=d.getDepthInformation(Te[0]);He&&He.isValid&&He.texture&&m.init(He,i.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let He=0;He<Te.length;He++){let st=Te[He].camera;if(st){let $e=p[st];$e||($e=new Qr,p[st]=$e);let ae=d.getCameraImage(st);$e.sourceTexture=ae}}}}for(let Te=0;Te<S.length;Te++){let Ue=T[Te],ye=S[Te];Ue!==null&&ye!==void 0&&ye.update(Ue,de,c||a)}se&&se(Y,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let Ie=new Pf;Ie.setAnimationLoop(Ce),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}},vv=new Ye,zf=new Qe;zf.set(-1,0,0,0,1,0,0,0,1);function yv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Th(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,_,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _v(s,e,t,n){let i={},r={};function a(b,_){let v=_.program;n.uniformBlockBinding(b,v,i[b.id])}function o(b,_){let v=i[b.id];v===void 0&&(g(b),v=l(b),i[b.id]=v,b.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(b,S);let T=e.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let _=s.createBuffer(),v=b.__size,S=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,v,S),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(b){let _=i[b.id],v=b.uniforms,S=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,y=v.length;T<y;T++){let w=v[T];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)h(w[C],T,C,S);else h(w,T,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,_,v,S){if(f(b,_,v,S)===!0){let T=b.__offset,y=b.value;if(Array.isArray(y)){let w=0;for(let C=0;C<y.length;C++){let R=y[C],I=x(R,!0);d(R,b.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,b.__data)}}function d(b,_,v){typeof b=="number"||typeof b=="boolean"?_[v]=b:b.isMatrix3?(_[v]=b.elements[0],_[v+1]=b.elements[1],_[v+2]=b.elements[2],_[v+3]=0,_[v+4]=b.elements[3],_[v+5]=b.elements[4],_[v+6]=b.elements[5],_[v+7]=0,_[v+8]=b.elements[6],_[v+9]=b.elements[7],_[v+10]=b.elements[8],_[v+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-v),v):b.toArray(_,v)}function f(b,_,v,S){let T=b.value,y=_+"_"+v;if(Array.isArray(T)){S[y]===void 0&&(S[y]=[]);let w=S[y],C=!1;for(let R=0;R<T.length;R++)u(T[R],w,R)===!0&&(C=!0);return C}return u(T,S,y)}function u(b,_,v){if(_[v]===void 0)return typeof b=="number"||typeof b=="boolean"?_[v]=b:ArrayBuffer.isView(b)?_[v]=b.slice():_[v]=b.clone(),!0;{let S=_[v];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return _[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function g(b){let _=b.uniforms,v=0,S=16;for(let y=0,w=_.length;y<w;y++){let C=Array.isArray(_[y])?_[y]:[_[y]];for(let R=0,I=C.length;R<I;R++){let D=C[R],z=Array.isArray(D.value)?D.value:[D.value],k=Array.isArray(_[y])||Array.isArray(D.value),G=v;for(let X=0,oe=z.length;X<oe;X++){let J=z[X],te=x(J,k),se=v%S,Ce=se%te.boundary,Ie=se+Ce;v+=Ce,Ie!==0&&S-Ie<te.storage&&(v+=S-Ie),X===0&&(G=v),v+=te.storage}let j=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new j((v-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let T=v%S;return T>0&&(v+=S-T),b.__size=v,b.__cache={},this}function x(b,_){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(b){let _=b.target;_.removeEventListener("dispose",m),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:p}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function wv(){return ti===null&&(ti=new Ys(Mv,16,16,zi,Bn),ti.name="DFG_LUT",ti.minFilter=Bt,ti.magFilter=Bt,ti.wrapS=Mn,ti.wrapT=Mn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Ol=class{constructor(e={}){let{canvas:t=Yu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ln}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=u,m=new Set([tl,el,Qo]),p=new Set([ln,On,hr,xs,Yo,$o]),b=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,T=null,y=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,D=null,z=null,k=null,G=null;this._outputColorSpace=It;let j=0,X=0,oe=null,J=-1,te=null,se=new bt,Ce=new bt,Ie=null,Y=new Ge(0),de=0,Te=t.width,Ue=t.height,ye=1,Fe=null,gt=null,He=new bt(0,0,Te,Ue),st=new bt(0,0,Te,Ue),$e=!1,ae=new Fi,pe=new To,_e=!1,Pe=!1,we=new Ye,Ze=new U,V=new bt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function We(){return oe===null?ye:1}let B=n;function St(A,O){return t.getContext(A,O)}let qe,vt,fe,Tt,Oe,Re,P,E,W,le,ie,me,Me,ee,ne,xe,N,Q,Z,ve,ue,be,Ne;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let O="webgl2";if(B=St(O,A),B===null)throw St(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(A){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),je("WebGLRenderer: "+A.message),A}function et(){qe=new Db(B),qe.init(),ue=new gv(B,qe),vt=new wb(B,qe,e,ue),fe=new pv(B,qe),vt.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),z=B.createFramebuffer(),k=B.createFramebuffer(),G=B.createFramebuffer(),Tt=new Ub(B),Oe=new ev,Re=new mv(B,qe,fe,Oe,vt,ue,Tt),P=new Lb(R),E=new Bm(B),be=new _b(B,E),W=new Nb(B,E,Tt,be),le=new Bb(B,W,E,be,Tt),Q=new Ob(B,vt,Re),ne=new Sb(Oe),ie=new Qx(R,P,qe,vt,be,ne),me=new yv(R,Oe),Me=new nv,ee=new lv(qe),N=new yb(R,P,fe,le,g,l),xe=new fv(R,le,vt),Ne=new _v(B,Tt,vt,fe),Z=new Mb(B,qe,Tt),ve=new Fb(B,qe,Tt),Tt.programs=ie.programs,R.capabilities=vt,R.extensions=qe,R.properties=Oe,R.renderLists=Me,R.shadowMap=xe,R.state=fe,R.info=Tt}x!==ln&&(C=new Gb(x,t.width,t.height,o,i,r));let he=new Oh(R,B);this.xr=he,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(A){A!==void 0&&(ye=A,this.setSize(Te,Ue,!1))},this.getSize=function(A){return A.set(Te,Ue)},this.setSize=function(A,O,K=!0){if(he.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,Ue=O,t.width=Math.floor(A*ye),t.height=Math.floor(O*ye),K===!0&&(t.style.width=A+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Te*ye,Ue*ye).floor()},this.setDrawingBufferSize=function(A,O,K){Te=A,Ue=O,ye=K,t.width=Math.floor(A*K),t.height=Math.floor(O*K),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(x===ln){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(se)},this.getViewport=function(A){return A.copy(He)},this.setViewport=function(A,O,K,q){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,O,K,q),fe.viewport(se.copy(He).multiplyScalar(We()).round())},this.getScissor=function(A){return A.copy(st)},this.setScissor=function(A,O,K,q){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,O,K,q),fe.scissor(Ce.copy(st).multiplyScalar(We()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(A){fe.setScissorTest($e=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){gt=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,K=!0){let q=0;if(A){let M=!1;if(oe!==null){let L=oe.texture.format;M=m.has(L)}if(M){let L=oe.texture.type,F=p.has(L),$=N.getClearColor(),H=N.getClearAlpha(),re=$.r,Ae=$.g,ke=$.b;F?(b[0]=re,b[1]=Ae,b[2]=ke,b[3]=H,B.clearBufferuiv(B.COLOR,0,b)):(_[0]=re,_[1]=Ae,_[2]=ke,_[3]=H,B.clearBufferiv(B.COLOR,0,_))}else q|=B.COLOR_BUFFER_BIT}O&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),N.dispose(),Me.dispose(),ee.dispose(),Re.dispose(),Oe.dispose(),P.dispose(),le.dispose(),W.dispose(),be.dispose(),Ne.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",qi),he.removeEventListener("sessionend",Tr),In.stop()};function Ve(A){A.preventDefault(),Hr("WebGLRenderer: Context Lost."),I=!0}function nt(){Hr("WebGLRenderer: Context Restored."),I=!1;let A=Tt.autoReset,O=xe.enabled,K=xe.autoUpdate,q=xe.needsUpdate,M=xe.type;et(),Tt.autoReset=A,xe.enabled=O,xe.autoUpdate=K,xe.needsUpdate=q,xe.type=M}function Se(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pt(A){let O=A.target;O.removeEventListener("dispose",pt),Et(O)}function Et(A){vn(A),Oe.remove(A)}function vn(A){let O=Oe.get(A).programs;O!==void 0&&(O.forEach(function(K){ie.releaseProgram(K)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,K,q,M,L){O===null&&(O=De);let F=M.isMesh&&M.matrixWorld.determinantAffine()<0,$=sc(A,O,K,q,M);fe.setMaterial(q,F);let H=K.index,re=1;if(q.wireframe===!0){if(H=W.getWireframeAttribute(K),H===void 0)return;re=2}let Ae=K.drawRange,ke=K.attributes.position,ge=Ae.start*re,ze=(Ae.start+Ae.count)*re;L!==null&&(ge=Math.max(ge,L.start*re),ze=Math.min(ze,(L.start+L.count)*re)),H!==null?(ge=Math.max(ge,0),ze=Math.min(ze,H.count)):ke!=null&&(ge=Math.max(ge,0),ze=Math.min(ze,ke.count));let Ke=ze-ge;if(Ke<0||Ke===1/0)return;be.setup(M,q,$,K,H);let Xe,rt=Z;if(H!==null&&(Xe=E.get(H),rt=ve,rt.setIndex(Xe)),M.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*We()),rt.setMode(B.LINES)):rt.setMode(B.TRIANGLES);else if(M.isLine){let Lt=q.linewidth;Lt===void 0&&(Lt=1),fe.setLineWidth(Lt*We()),M.isLineSegments?rt.setMode(B.LINES):M.isLineLoop?rt.setMode(B.LINE_LOOP):rt.setMode(B.LINE_STRIP)}else M.isPoints?rt.setMode(B.POINTS):M.isSprite&&rt.setMode(B.TRIANGLES);if(M.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))rt.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{let Lt=M._multiDrawStarts,Le=M._multiDrawCounts,Dt=M._multiDrawCount,ut=H?E.get(H).bytesPerElement:1,Ki=Oe.get(q).currentProgram.getUniforms();for(let Kt=0;Kt<Dt;Kt++)Ki.setValue(B,"_gl_DrawID",Kt),rt.render(Lt[Kt]/ut,Le[Kt])}else if(M.isInstancedMesh)rt.renderInstances(ge,Ke,M.count);else if(K.isInstancedBufferGeometry){let Lt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Le=Math.min(K.instanceCount,Lt);rt.renderInstances(ge,Ke,Le)}else rt.render(ge,Ke)};function Mr(A,O,K,q){D!==null&&A.isNodeMaterial&&D.setObject(q,A),_e===!0&&ne.setState(A,K,!1),A.transparent===!0&&A.side===wt&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,qn(A,O,q),A.side=mn,A.needsUpdate=!0,qn(A,O,q),A.side=wt):qn(A,O,q)}this.compile=function(A,O,K=null){K===null&&(K=A),D!==null&&D.renderStart(A,O,K),T=ee.get(K),T.init(O),w.push(T),K.traverseVisible(function(M){M.isLight&&M.layers.test(O.layers)&&(T.pushLight(M),M.castShadow&&T.pushShadow(M))}),A!==K&&A.traverseVisible(function(M){M.isLight&&M.layers.test(O.layers)&&(T.pushLight(M),M.castShadow&&T.pushShadow(M))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Pe=this.localClippingEnabled,_e=ne.init(this.clippingPlanes,Pe),_e===!0&&ne.setGlobalState(this.clippingPlanes,O),D!==null&&xe.render(T.state.shadowsArray,K,O);let q=new Set;return A.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;let L=M.material;if(L)if(Array.isArray(L))for(let F=0;F<L.length;F++){let $=L[F];Mr($,K,O,M),q.add($)}else Mr(L,K,O,M),q.add(L)}),T=w.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(A,O,K=null){let q=this.compile(A,O,K);return new Promise(M=>{function L(){if(q.forEach(function(F){let H=Oe.get(F).currentProgram;(H===void 0||H.isReady())&&q.delete(F)}),q.size===0){M(A);return}setTimeout(L,10)}qe.get("KHR_parallel_shader_compile")!==null?L():setTimeout(L,10)})};let wr=null;function Sr(A){wr&&wr(A)}function qi(){In.stop()}function Tr(){In.start()}let In=new Pf;In.setAnimationLoop(Sr),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(A){wr=A,he.setAnimationLoop(A),A===null?In.stop():In.start()},he.addEventListener("sessionstart",qi),he.addEventListener("sessionend",Tr),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,O);let K=he.enabled===!0&&he.isPresenting===!0,q=C!==null&&(oe===null||K)&&C.begin(R,oe);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,oe),T=ee.get(A,w.length),T.init(O),T.state.textureUnits=Re.getTextureUnits(),w.push(T),we.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?pe.setFromArrayCamera(O):ae.setFromProjectionMatrix(we,wn,O.reversedDepth),Pe=this.localClippingEnabled,_e=ne.init(this.clippingPlanes,Pe),S=Me.get(A,y.length),S.init(),y.push(S),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let F=R.xr.getDepthSensingMesh();F!==null&&Er(F,O,-1/0,R.sortObjects)}Er(A,O,0,R.sortObjects),S.finish(),D!==null&&D.updateLights(T.state.lightsArray),R.sortObjects===!0&&S.sort(Fe,gt),tt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,tt&&N.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ne.beginShadows();let M=T.state.shadowsArray;if(xe.render(M,A,O),_e===!0&&ne.endShadows(),(q&&C.hasRenderPass())===!1){let F=S.opaque,$=S.transmissive;if(T.setupLights(),O.isArrayCamera){let H=O.cameras;if($.length>0)for(let re=0,Ae=H.length;re<Ae;re++){let ke=H[re];Vn(F,$,A,ke)}tt&&N.render(A);for(let re=0,Ae=H.length;re<Ae;re++){let ke=H[re];yn(S,A,ke,ke.viewport)}}else $.length>0&&Vn(F,$,A,O),tt&&N.render(A),yn(S,A,O)}oe!==null&&X===0&&(Re.updateMultisampleRenderTarget(oe),Re.updateRenderTargetMipmap(oe)),q&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),be.resetDefaultState(),J=-1,te=null,w.pop(),w.length>0?(T=w[w.length-1],Re.setTextureUnits(T.state.textureUnits),_e===!0&&ne.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,D!==null&&D.renderEnd()};function Er(A,O,K,q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let F=O.isArrayCamera?pe:ae;if(!A.frustumCulled||A.intersectsFrustum(F)){q&&V.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);let $=le.update(A),H=A.material;H.visible&&S.push(A,$,H,K,V.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let F=O.isArrayCamera?pe:ae;if(!A.frustumCulled||A.intersectsFrustum(F)){let $=le.update(A),H=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),V.copy(A.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),V.copy($.boundingSphere.center)),V.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(H)){let re=$.groups;for(let Ae=0,ke=re.length;Ae<ke;Ae++){let ge=re[Ae],ze=H[ge.materialIndex];ze&&ze.visible&&S.push(A,$,ze,K,V.z,ge,O)}}else H.visible&&S.push(A,$,H,K,V.z,null,O)}}}let L=A.children;for(let F=0,$=L.length;F<$;F++)Er(L[F],O,K,q)}function yn(A,O,K,q){let{opaque:M,transmissive:L,transparent:F}=A;T.setupLightsView(K),_e===!0&&ne.setGlobalState(R.clippingPlanes,K),q&&fe.viewport(se.copy(q)),M.length>0&&Pt(M,O,K),L.length>0&&Pt(L,O,K),F.length>0&&Pt(F,O,K),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Vn(A,O,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let ge=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new un(1,1,{generateMipmaps:!0,type:ge?Bn:ln,minFilter:En,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let L=T.state.transmissionRenderTarget[q.id],F=q.viewport||se;L.setSize(F.z*R.transmissionResolutionScale,F.w*R.transmissionResolutionScale);let $=R.getRenderTarget(),H=R.getActiveCubeFace(),re=R.getActiveMipmapLevel();R.setRenderTarget(L),R.getClearColor(Y),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),tt&&N.render(K);let Ae=R.toneMapping;R.toneMapping=ei;let ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),_e===!0&&ne.setGlobalState(R.clippingPlanes,q),Pt(A,K,q),Re.updateMultisampleRenderTarget(L),Re.updateRenderTargetMipmap(L),qe.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let ze=0,Ke=O.length;ze<Ke;ze++){let Xe=O[ze],{object:rt,geometry:Lt,material:Le,group:Dt}=Xe;if(Le.side===wt&&rt.layers.test(q.layers)){let ut=Le.side;Le.side=jt,Le.needsUpdate=!0,Wn(rt,K,q,Lt,Le,Dt),Le.side=ut,Le.needsUpdate=!0,ge=!0}}ge===!0&&(Re.updateMultisampleRenderTarget(L),Re.updateRenderTargetMipmap(L))}R.setRenderTarget($,H,re),R.setClearColor(Y,de),ke!==void 0&&(q.viewport=ke),R.toneMapping=Ae}function Pt(A,O,K){let q=O.isScene===!0?O.overrideMaterial:null;for(let M=0,L=A.length;M<L;M++){let F=A[M],{object:$,geometry:H,group:re}=F,Ae=F.material;Ae.allowOverride===!0&&q!==null&&(Ae=q),$.layers.test(K.layers)&&Wn($,O,K,H,Ae,re)}}function Wn(A,O,K,q,M,L){D!==null&&M.isNodeMaterial&&D.setObject(A,M),A.onBeforeRender(R,O,K,q,M,L),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),M.onBeforeRender(R,O,K,q,A,L),M.transparent===!0&&M.side===wt&&M.forceSinglePass===!1?(M.side=jt,M.needsUpdate=!0,R.renderBufferDirect(K,O,q,M,A,L),M.side=mn,M.needsUpdate=!0,R.renderBufferDirect(K,O,q,M,A,L),M.side=wt):R.renderBufferDirect(K,O,q,M,A,L),A.onAfterRender(R,O,K,q,M,L)}function Na(A){let O=0;for(let K of A)K.texture!==null&&O++;return O}function qn(A,O,K){O.isScene!==!0&&(O=De);let q=Oe.get(A),M=T.state.lights,L=T.state.shadowsArray,F=M.state.version,$=ie.getParameters(A,M.state,L,O,K,T.state.lightProbeGridArray),H=ie.getProgramCacheKey($),re=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Ae=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=P.get(A.envMap||q.environment,Ae),q.envMapRotation=q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",pt),re=new Map,q.programs=re,q.programVariants=new Map);let ke=re.get(H);if(ke!==void 0){if(q.currentProgram===ke&&q.lightsStateVersion===F)return ji(A,$),ke}else $.uniforms=ie.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,K,$),A.onBeforeCompile($,R),ke=ie.acquireProgram($,H),re.set(H,ke),q.uniforms=$.uniforms;let ge=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ge.clippingPlanes=ne.uniform),ji(A,$),q.needsLights=ws(A),q.lightsStateVersion=F,q.needsLights&&(ge.ambientLightColor.value=M.state.ambient,ge.lightProbe.value=M.state.probe,ge.sunLights.value=M.state.sun,ge.sunLightShadows.value=M.state.sunShadow,ge.directionalLights.value=M.state.directional,ge.directionalLightShadows.value=M.state.directionalShadow,ge.spotLights.value=M.state.spot,ge.spotLightShadows.value=M.state.spotShadow,ge.rectAreaLights.value=M.state.rectArea,ge.ltc_1.value=M.state.rectAreaLTC1,ge.ltc_2.value=M.state.rectAreaLTC2,ge.pointLights.value=M.state.point,ge.pointLightShadows.value=M.state.pointShadow,ge.hemisphereLights.value=M.state.hemi,ge.sunShadowMatrix.value=M.state.sunShadowMatrix,ge.sunShadowCascade.value=M.state.sunShadowCascade,ge.directionalShadowMatrix.value=M.state.directionalShadowMatrix,ge.spotLightMatrix.value=M.state.spotLightMatrix,ge.spotLightMap.value=M.state.spotLightMap,ge.pointShadowMatrix.value=M.state.pointShadowMatrix),q.numLightProbeGrids=Na(T.state.lightProbeGridArray),q.currentProgram=ke,q.uniformsList=null,ke}function ic(A,O,K,q,M){let L=Oe.get(A),F=L.currentProgram.id+","+q+","+M,$=L.programVariants.get(F);return $===void 0?($=qn(A,O,K),L.programVariants.set(F,$)):(L.currentProgram=$,L.uniformsList=null,L.outputColorSpace=q,L.toneMapping=M),$}function Xi(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=ur.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function ji(A,O){let K=Oe.get(A);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function sc(A,O,K,q,M){O.isScene!==!0&&(O=De),Re.resetTextureUnits();let L=O.fog,F=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,$=oe===null?R.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:lt.workingColorSpace,H=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,re=P.get(q.envMap||F,H),Ae=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ke=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ge=!!K.morphAttributes.position,ze=!!K.morphAttributes.normal,Ke=!!K.morphAttributes.color,Xe=ei;q.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Xe=R.toneMapping);let rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Lt=rt!==void 0?rt.length:0,Le=Oe.get(q),Dt=T.state.lights;if(_e===!0&&(Pe===!0||A!==te)){let At=A===te&&q.id===J;ne.setState(q,A,At)}let ut=!1,Ki=!1;q.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Dt.state.version||M.isBatchedMesh&&Le.batching===!1||!M.isBatchedMesh&&Le.batching===!0||M.isBatchedMesh&&Le.batchingColor===!0&&M._colorsTexture===null||M.isBatchedMesh&&Le.batchingColor===!1&&M._colorsTexture!==null||M.isInstancedMesh&&Le.instancing===!1||!M.isInstancedMesh&&Le.instancing===!0||M.isSkinnedMesh&&Le.skinning===!1||!M.isSkinnedMesh&&Le.skinning===!0||M.isInstancedMesh&&Le.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&Le.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&Le.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&Le.instancingMorph===!1&&M.morphTexture!==null||Le.envMap!==re||q.fog===!0&&Le.fog!==L||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ne.numPlanes||Le.numIntersection!==ne.numIntersection)||Le.vertexAlphas!==Ae||Le.vertexTangents!==ke||Le.morphTargets!==ge||Le.morphNormals!==ze||Le.morphColors!==Ke||Le.morphTargetsCount!==Lt||Le.numLightProbeGrids!==Na(T.state.lightProbeGridArray)?ut=!0:(Le.outputColorSpace!==$||Le.toneMapping!==Xe)&&(Ki=!0):(ut=!0,Le.__version=q.version);let Kt=Le.currentProgram;(ut===!0||Ki===!0)&&(Kt=Ki===!0?ic(q,O,M,$,Xe):qn(q,O,M),D&&q.isNodeMaterial&&D.onUpdateProgram(q,Kt,Le));let Oa=!1,Ai=!1,Ji=!1,ft=Kt.getUniforms(),qt=Le.uniforms;if(fe.useProgram(Kt.program)&&(Oa=!0,Ai=!0,Ji=!0),q.id!==J&&(J=q.id,Ai=!0),Oa||te!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ft.setValue(B,"projectionMatrix",A.projectionMatrix),ft.setValue(B,"viewMatrix",A.matrixWorldInverse);let Vt=ft.map.cameraPosition;Vt!==void 0&&Vt.setValue(B,Ze.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&ft.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ft.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,Ai=!0,Ji=!0)}if(Le.needsLights&&(Dt.state.sunShadowMap.length>0&&ft.setValue(B,"sunShadowMap",Dt.state.sunShadowMap,Re),Dt.state.directionalShadowMap.length>0&&ft.setValue(B,"directionalShadowMap",Dt.state.directionalShadowMap,Re),Dt.state.spotShadowMap.length>0&&ft.setValue(B,"spotShadowMap",Dt.state.spotShadowMap,Re),Dt.state.pointShadowMap.length>0&&ft.setValue(B,"pointShadowMap",Dt.state.pointShadowMap,Re)),M.isSkinnedMesh){ft.setOptional(B,M,"bindMatrix"),ft.setOptional(B,M,"bindMatrixInverse");let At=M.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ft.setValue(B,"boneTexture",At.boneTexture,Re))}M.isBatchedMesh&&(ft.setOptional(B,M,"batchingTexture"),ft.setValue(B,"batchingTexture",M._matricesTexture,Re),ft.setOptional(B,M,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",M._indirectTexture,Re),ft.setOptional(B,M,"batchingColorTexture"),M._colorsTexture!==null&&ft.setValue(B,"batchingColorTexture",M._colorsTexture,Re));let kn=K.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Q.update(M,K,Kt),(Ai||Le.receiveShadow!==M.receiveShadow)&&(Le.receiveShadow=M.receiveShadow,ft.setValue(B,"receiveShadow",M.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(qt.envMapIntensity.value=O.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=wv()),Ai){if(ft.setValue(B,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&Fa(qt,Ji),L&&q.fog===!0&&me.refreshFogUniforms(qt,L),me.refreshMaterialUniforms(qt,q,ye,Ue,T.state.transmissionRenderTarget[A.id]),Le.needsLights&&Le.numLightProbeGrids>0){let At=v,Vt=0;for(let ri of T.state.lightProbeGridArray)ri.texture!==null&&(At.textures[Vt]=ri.texture,At.min[Vt]=ri.boundingBox.min,At.max[Vt]=ri.boundingBox.max,At.resolution[Vt]=ri.resolution,Vt++);for(let ri in At)At[ri].length=Vt;qt.probesSH.value=At.textures,qt.probesMin.value=At.min,qt.probesMax.value=At.max,qt.probesResolution.value=At.resolution}ur.upload(B,Xi(Le),qt,Re)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ur.upload(B,Xi(Le),qt,Re),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ft.setValue(B,"center",M.center),ft.setValue(B,"modelViewMatrix",M.modelViewMatrix),ft.setValue(B,"normalMatrix",M.normalMatrix),ft.setValue(B,"modelMatrix",M.matrixWorld),q.uniformsGroups!==void 0){let At=q.uniformsGroups;for(let Vt=0,ri=At.length;Vt<ri;Vt++){let Md=At[Vt];Ne.update(Md,Kt),Ne.bind(Md,Kt)}}return Kt}function Fa(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function ws(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(A,O,K){let q=Oe.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Oe.get(A.texture).__webglTexture=O,Oe.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let K=Oe.get(A);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,K=0){oe=A,j=O,X=K;let q=null,M=!1,L=!1;if(A){let $=Oe.get(A);if($.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(B.FRAMEBUFFER,$.__webglFramebuffer),se.copy(A.viewport),Ce.copy(A.scissor),Ie=A.scissorTest,fe.viewport(se),fe.scissor(Ce),fe.setScissorTest(Ie),J=-1;return}else if($.__webglFramebuffer===void 0)Re.setupRenderTarget(A);else if($.__hasExternalTextures)Re.rebindTextures(A,Oe.get(A.texture).__webglTexture,Oe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ae=A.depthTexture;if($.__boundDepthTexture!==Ae){if(Ae!==null&&Oe.has(Ae)&&(A.width!==Ae.image.width||A.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(A)}}let H=A.texture;(H.isData3DTexture||H.isDataArrayTexture||H.isCompressedArrayTexture)&&(L=!0);let re=Oe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(re[O])?q=re[O][K]:q=re[O],M=!0):A.samples>0&&Re.useMultisampledRTT(A)===!1?q=Oe.get(A).__webglMultisampledFramebuffer:Array.isArray(re)?q=re[K]:q=re,se.copy(A.viewport),Ce.copy(A.scissor),Ie=A.scissorTest}else se.copy(He).multiplyScalar(ye).floor(),Ce.copy(st).multiplyScalar(ye).floor(),Ie=$e;if(K!==0&&(q=z),fe.bindFramebuffer(B.FRAMEBUFFER,q)&&fe.drawBuffers(A,q),fe.viewport(se),fe.scissor(Ce),fe.setScissorTest(Ie),M){let $=Oe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,$.__webglTexture,K)}else if(L){let $=O;for(let H=0;H<A.textures.length;H++){let re=Oe.get(A.textures[H]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+H,re.__webglTexture,K,$)}}else if(A!==null&&K!==0){let $=Oe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,$.__webglTexture,K)}J=-1};function Ua(A){let O=Oe.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=vt.textureFormatReadable(A.format),O.__typeReadable=vt.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,K,q,M,L,F,$=0){if(!(A&&A.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&F!==void 0&&(H=H[F],Array.isArray(H)&&(H=H[0])),H){fe.bindFramebuffer(B.FRAMEBUFFER,H);try{let re=A.textures[$],Ae=re.format,ke=re.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+$);let ge=Ua(re);if(ge.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-q&&K>=0&&K<=A.height-M&&B.readPixels(O,K,q,M,ue.convert(Ae),ue.convert(ke),L)}finally{let re=oe!==null?Oe.get(oe).__webglFramebuffer:null;fe.bindFramebuffer(B.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(A,O,K,q,M,L,F,$=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=Oe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&F!==void 0&&(H=H[F],Array.isArray(H)&&(H=H[0])),H)if(O>=0&&O<=A.width-q&&K>=0&&K<=A.height-M){fe.bindFramebuffer(B.FRAMEBUFFER,H);let re=A.textures[$],Ae=re.format,ke=re.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+$);let ge=Ua(re);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.bufferData(B.PIXEL_PACK_BUFFER,L.byteLength,B.STREAM_READ),B.readPixels(O,K,q,M,ue.convert(Ae),ue.convert(ke),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ke=oe!==null?Oe.get(oe).__webglFramebuffer:null;fe.bindFramebuffer(B.FRAMEBUFFER,Ke);let Xe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zu(B,Xe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,L),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ze),B.deleteSync(Xe),L}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,K=0){let q=Math.pow(2,-K),M=Math.floor(A.image.width*q),L=Math.floor(A.image.height*q),F=O!==null?O.x:0,$=O!==null?O.y:0;Re.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,F,$,M,L),fe.unbindTexture()},this.copyTextureToTexture=function(A,O,K=null,q=null,M=0,L=0){let F,$,H,re,Ae,ke,ge,ze,Ke,Xe=A.isCompressedTexture?A.mipmaps[L]:A.image;if(K!==null)F=K.max.x-K.min.x,$=K.max.y-K.min.y,H=K.isBox3?K.max.z-K.min.z:1,re=K.min.x,Ae=K.min.y,ke=K.isBox3?K.min.z:0;else{let ft=Math.pow(2,-M);F=Math.floor(Xe.width*ft),$=Math.floor(Xe.height*ft),A.isDataArrayTexture?H=Xe.depth:A.isData3DTexture?H=Math.floor(Xe.depth*ft):H=1,re=0,Ae=0,ke=0}q!==null?(ge=q.x,ze=q.y,Ke=q.z):(ge=0,ze=0,Ke=0);let rt=ue.convert(O.format),Lt=ue.convert(O.type),Le;O.isData3DTexture?(Re.setTexture3D(O,0),Le=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Re.setTexture2DArray(O,0),Le=B.TEXTURE_2D_ARRAY):(Re.setTexture2D(O,0),Le=B.TEXTURE_2D),fe.activeTexture(B.TEXTURE0),fe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),fe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),fe.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Dt=fe.getParameter(B.UNPACK_ROW_LENGTH),ut=fe.getParameter(B.UNPACK_IMAGE_HEIGHT),Ki=fe.getParameter(B.UNPACK_SKIP_PIXELS),Kt=fe.getParameter(B.UNPACK_SKIP_ROWS),Oa=fe.getParameter(B.UNPACK_SKIP_IMAGES);fe.pixelStorei(B.UNPACK_ROW_LENGTH,Xe.width),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xe.height),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,re),fe.pixelStorei(B.UNPACK_SKIP_ROWS,Ae),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,ke);let Ai=A.isDataArrayTexture||A.isData3DTexture,Ji=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let ft=Oe.get(A),qt=Oe.get(O),kn=Oe.get(ft.__renderTarget),At=Oe.get(qt.__renderTarget);fe.bindFramebuffer(B.READ_FRAMEBUFFER,kn.__webglFramebuffer),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Vt=0;Vt<H;Vt++)Ai&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(A).__webglTexture,M,ke+Vt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.get(O).__webglTexture,L,Ke+Vt)),B.blitFramebuffer(re,Ae,re+F,Ae+$,ge,ze,ge+F,ze+$,B.DEPTH_BUFFER_BIT,B.NEAREST);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(M!==0||A.isRenderTargetTexture||Oe.has(A)){let ft=Oe.get(A),qt=Oe.get(O);fe.bindFramebuffer(B.READ_FRAMEBUFFER,k),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let kn=0;kn<H;kn++)Ai?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.__webglTexture,M,ke+kn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,M),Ji?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.__webglTexture,L,Ke+kn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qt.__webglTexture,L),M!==0?B.blitFramebuffer(re,Ae,re+F,Ae+$,ge,ze,ge+F,ze+$,B.COLOR_BUFFER_BIT,B.NEAREST):Ji?B.copyTexSubImage3D(Le,L,ge,ze,Ke+kn,re,Ae,F,$):B.copyTexSubImage2D(Le,L,ge,ze,re,Ae,F,$);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ji?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Le,L,ge,ze,Ke,F,$,H,rt,Lt,Xe.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,L,ge,ze,Ke,F,$,H,rt,Xe.data):B.texSubImage3D(Le,L,ge,ze,Ke,F,$,H,rt,Lt,Xe):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,L,ge,ze,F,$,rt,Lt,Xe.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,L,ge,ze,Xe.width,Xe.height,rt,Xe.data):B.texSubImage2D(B.TEXTURE_2D,L,ge,ze,F,$,rt,Lt,Xe);fe.pixelStorei(B.UNPACK_ROW_LENGTH,Dt),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ut),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ki),fe.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,Oa),L===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),fe.unbindTexture()},this.initRenderTarget=function(A){Oe.get(A).__webglFramebuffer===void 0&&Re.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Re.setTextureCube(A,0):A.isData3DTexture?Re.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Re.setTexture2DArray(A,0):Re.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){j=0,X=0,oe=null,fe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function Bh(s,e){if(e===ph)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===dr||e===Aa){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===dr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Gf(s){let e=new Map,t=new Map,n=s.clone();return Hf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Hf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Hf(s.children[n],e.children[n],t)}var Si=class extends Qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gl(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gl(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ad(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=_i.extractUrlBase(e);a=_i.resolveURL(c,this.path)}else a=_i.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new tr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jf){try{a[ct.KHR_BINARY_GLTF]=new od(e)}catch(d){i&&i(d);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new pd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case ct.KHR_MATERIALS_UNLIT:a[d]=new Wh;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[d]=new ld(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[d]=new cd;break;case ct.KHR_MESH_QUANTIZATION:a[d]=new hd;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Sv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Ct(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vh=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Qt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ba(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ga(h),c.distance=d;break;case"spot":c=new ma(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Wh=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let i=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(i)}},qh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ce(r,r)}return Promise.all(i)}},jh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Kh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Yh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},$h=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Zh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(r[0],r[1],r[2],Qt),Promise.all(i)}},Qh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ed=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(i)}},td=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},nd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},id=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},sd=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},rd=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Gl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,f,i.mode,i.filter).then(function(u){return u.buffer}):a.ready.then(function(){let u=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(u),h,d,f,i.mode,i.filter),u})})}else return null}},ad=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Rn.TRIANGLES&&c.mode!==Rn.TRIANGLE_STRIP&&c.mode!==Rn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,u=[];for(let g of d){let x=new Ye,m=new U,p=new en,b=new U(1,1,1),_=new mi(g.geometry,g.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,S),l.SCALE&&b.fromBufferAttribute(l.SCALE,S),_.setMatrixAt(S,x.compose(m,p,b));let v=null;for(let S in l)if(S==="_COLOR_0"){let T=l[S];_.instanceColor=new Sn(T.array,T.itemSize,T.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let y=_.geometry;v=new ht,v.name=y.name;for(let w in y.attributes)v.setAttribute(w,y.attributes[w]);for(let w in y.morphAttributes)v.morphAttributes[w]=y.morphAttributes[w];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let w of y.groups)v.addGroup(w.start,w.count,w.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),_.geometry=v}let T=l[S];v.setAttribute(S,new Sn(T.array,T.itemSize,T.normalized))}Mt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),u.push(_)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},jf="glTF",ka=12,Vf={JSON:1313821514,BIN:5130562},od=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ka,r=new DataView(e,ka),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Vf.JSON){let c=new Uint8Array(e,ka+a,o);this.content=n.decode(c)}else if(l===Vf.BIN){let c=ka+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ld=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=ud[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=ud[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],u=mr[f.componentType];c[d]=u.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){i.decodeDracoFile(h,function(u){for(let g in u.attributes){let x=u.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}d(u)},o,c,Qt,f)})})}},cd=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},hd=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Hl=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,f=d*d,u=f*d,g=e*c,x=g-c,m=-2*u+3*f,p=u-f,b=1-m,_=p-f+d;for(let v=0;v!==o;v++){let S=a[x+v+o],T=a[x+v+l]*h,y=a[g+v+o],w=a[g+v]*h;r[v]=b*S+_*T+m*y+p*w}return r}},Tv=new en,dd=class extends Hl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Tv.fromArray(r).normalize().toArray(r),r}},Rn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wf={9728:kt,9729:Bt,9984:Ko,9985:cr,9986:bs,9987:En},qf={33071:Mn,33648:zs,10497:Jn},zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ud={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ev={CUBICSPLINE:void 0,LINEAR:ns,STEP:ts},Gh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Av(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ds({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mn})),s.DefaultMaterial}function ys(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ii(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(f)}if(i){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Cv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pv(s){let e,t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hh(t.attributes):e=s.indices+":"+Hh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Hh(s.targets[n]);return e}function Hh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function fd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Iv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var kv=new Ye,pd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Bi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ys(r,o,i),ii(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(_i.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=zh[i.type],o=mr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new dt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=zh[i.type],c=mr[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(u&&u!==d){let p=Math.floor(f/u),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(b);_||(x=new c(o,p*u,i.count*u/h),_=new js(x,u/h),t.cache.add(b,_)),m=new Ks(_,l,f%u/h,g)}else o===null?x=new c(i.count*l):x=new c(o,f,i.count*l),m=new dt(x,l,g);if(i.sparse!==void 0){let p=zh.SCALAR,b=mr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new b(a[1],_,i.sparse.count*p),T=new c(a[2],v,i.sparse.count*l);o!==null&&(m=new dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,w=S.length;y<w;y++){let C=S[y];if(m.setX(C,T[y*l]),l>=2&&m.setY(C,T[y*l+1]),l>=3&&m.setZ(C,T[y*l+2]),l>=4&&m.setW(C,T[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Wf[f.magFilter]||Bt,h.minFilter=Wf[f.minFilter]||En,h.wrapS=qf[f.wrapS]||Jn,h.wrapT=qf[f.wrapT]||Jn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==Bt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(u,g){t.parse(f,u,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let u=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(u,g){let x=u;t.isImageBitmapLoader===!0&&(x=function(m){let p=new zt(m);p.needsUpdate=!0,u(p)}),t.load(_i.resolveURL(f,r.path),x,void 0,g)})})}let d=h.then(function(f){return c===!0&&o.revokeObjectURL(l),ii(f,a),f.userData.mimeType=a.mimeType||Iv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ui,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new $s,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ds}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let d=i[ct.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ge(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Qt),o.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,It)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=wt);let h=r.alphaMode||Gh.OPAQUE;if(h===Gh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Gh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==tn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ce(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==tn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==tn){let d=r.emissiveFactor;o.emissive=new Ge().setRGB(d[0],d[1],d[2],Qt)}return r.emissiveTexture!==void 0&&a!==tn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){let d=new a(o);return r.name&&(d.name=r.name),ii(d,r),t.associations.set(d,{materials:e}),r.extensions&&ys(i,d,r),d})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Xf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Pv(c),d=i[h];if(d)a.push(d.promise);else{let f;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Xf(new ht,c,t),c.mode===Rn.TRIANGLE_STRIP?f=f.then(u=>Bh(u,Aa)):c.mode===Rn.TRIANGLE_FAN&&(f=f.then(u=>Bh(u,dr))),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Av(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let u=0,g=h.length;u<g;u++){let x=h[u],m=a[u],p,b=c[u];if(m.mode===Rn.TRIANGLES||m.mode===Rn.TRIANGLE_STRIP||m.mode===Rn.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&v?new jr(x,b):new it(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Rn.LINES)p=new rs(x,b);else if(m.mode===Rn.LINE_STRIP)p=new ss(x,b);else if(m.mode===Rn.LINE_LOOP)p=new Jr(x,b);else if(m.mode===Rn.POINTS)p=new as(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Cv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ii(p,r),m.extensions&&ys(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let u=0,g=d.length;u<g;u++)t.associations.set(d[u],{meshes:e,primitives:u});if(d.length===1)return r.extensions&&ys(i,d[0],r),d[0];let f=new mt;r.extensions&&ys(i,f,r),t.associations.set(f,{meshes:e});for(let u=0,g=d.length;u<g;u++)f.add(d[u]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Dl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new us(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let f=new Ye;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Kr(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,f=i.channels.length;d<f;d++){let u=i.channels[d],g=i.samplers[u.sampler],x=u.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let f=d[0],u=d[1],g=d[2],x=d[3],m=d[4],p=[];for(let _=0,v=f.length;_<v;_++){let S=f[_],T=u[_],y=g[_],w=x[_],C=m[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let R=n._createAnimationTracks(S,T,y,w,C);if(R)for(let I=0;I<R.length;I++)p.push(R[I])}let b=new fa(r,void 0,p);return ii(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(f,kv)});for(let u=0,g=d.length;u<g;u++)h.add(d[u]);if(h.userData.pivot!==void 0&&d.length>0){let u=h.userData.pivot,g=d[0];h.pivot=new U().fromArray(u),h.position.x-=u[0],h.position.y-=u[1],h.position.z-=u[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Js:c.length>1?h=new mt:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),ii(h,r),r.extensions&&ys(n,h,r),r.matrix!==void 0){let d=new Ye;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new mt;n.name&&(r.name=i.createUniqueName(n.name)),ii(r,n),n.extensions&&ys(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){let f=l[h];f.parent!==null?r.add(Gf(f)):r.add(f)}let c=h=>{let d=new Map;for(let[f,u]of i.associations)(f instanceof an||f instanceof zt)&&d.set(f,u);return h.traverse(f=>{let u=i.associations.get(f);u!=null&&d.set(f,u)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}Gi[r.path]===Gi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Gi[r.path]){case Gi.weights:h=xi;break;case Gi.rotation:h=vi;break;case Gi.translation:case Gi.scale:h=Oi;break;default:n.itemSize===1?h=xi:h=Oi;break}let d=i.interpolation!==void 0?Ev[i.interpolation]:ns,f=this._getArrayFromAccessor(n);for(let u=0,g=l.length;u<g;u++){let x=new h(l[u]+"."+Gi[r.path],t.array,f,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=fd(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof vi?dd:Hl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Lv(s,e,t){let n=e.attributes,i=new fn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=fd(mr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],u=f.min,g=f.max;if(u!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(g[2]))),f.normalized){let x=fd(mr[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new rn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Xf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=ud[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return lt.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),ii(s,e),Lv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Rv(s,e.targets,t):s})}var md=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),_=0;_<p.length;++_){var v=p.charCodeAt(_);b[_]=v>96?v-97:v>64?v-39:v+4}for(var S=0,_=0;_<p.length;++_)b[S++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,S)}function l(p,b,_,v,S,T,y){var w=p.exports.sbrk,C=v+3&-4,R=w(C*S),I=w(T.length),D=new Uint8Array(p.exports.memory.buffer);D.set(T,I);var z=b(R,v,S,I,T.length);if(z==0&&y&&y(R,C,S),_.set(D.subarray(R,R+v*S)),w(R-w(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function u(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(_){var v=_.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(_),S=d.length;S<p;++S)d[S]=u(v);for(var S=p;S<d.length;++S)d[S].object.postMessage({});d.length=p,URL.revokeObjectURL(v)}function x(p,b,_,v,S){for(var T=d[0],y=1;y<d.length;++y)d[y].pending<T.pending&&(T=d[y]);return new Promise(function(w,C){var R=new Uint8Array(_),I=++f;T.pending+=p,T.requests[I]={resolve:w,reject:C},T.object.postMessage({id:I,count:p,size:b,source:R,mode:v,filter:S},[R.buffer])})}function m(p){var b=p.data;self.ready.then(function(_){if(!b.id)return self.close();try{var v=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],v,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,_,v,S){l(r,r.exports.meshopt_decodeVertexBuffer,p,b,_,v,r.exports[c[S]])},decodeIndexBuffer:function(p,b,_,v){l(r,r.exports.meshopt_decodeIndexBuffer,p,b,_,v)},decodeIndexSequence:function(p,b,_,v){l(r,r.exports.meshopt_decodeIndexSequence,p,b,_,v)},decodeGltfBuffer:function(p,b,_,v,S,T){l(r,r.exports[h[S]],p,b,_,v,r.exports[c[T]])},decodeGltfBufferAsync:function(p,b,_,v,S){return d.length>0?x(p,b,_,h[v],c[S]):a.then(function(){var T=new Uint8Array(p*b);return l(r,r.exports[h[v]],T,p,b,_,r.exports[c[S]]),T})}}})();var xn={};xn.supported=!0;xn.ready=Promise.resolve();function bn(s){if(!s)throw new Error("Assertion failed")}function Vl(s){return s>>>1^-(s&1)}xn.decodeVertexBuffer=(s,e,t,n,i)=>{bn(n[0]===160||n[0]===161);let r=n[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),l=r===0?t:t+t/4,c=n.length-l,h=n.slice(c,c+t),d=r===0?null:n.slice(c+t,c+l),f=1,u=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<e;x+=a){let m=Math.min(e-x,a),p=(m+15&-16)>>>4,b=(p+3&-4)>>>2,_=f;f+=r===0?0:t/4,o.fill(0);for(let v=0;v<t;v++){let S=v*m,T=r===0?0:n[_+(v>>>2)]>>>((v&3)<<1)&3;if(T===2)continue;if(T===3){o.set(n.subarray(f,f+m),S),f+=m;continue}let y=f;f+=b;for(let w=0;w<p;w++){let C=n[y+(w>>>2)]>>>((w&3)<<1)&3,R=u[r===0?0:T+1][C],I=S+(w<<4);if(R!==0)if(R===1){let D=f;f+=2;for(let z=0;z<16;z++){let k=z&7,G=n[D+(z>>>3)]>>>k&1;G===1&&(G=n[f++]),o[I+z]=G}}else if(R===2){let D=f;f+=4;for(let z=0;z<16;z++){let k=6-((z&3)<<1),G=n[D+(z>>>2)]>>>k&3;G===3&&(G=n[f++]),o[I+z]=G}}else if(R===4){let D=f;f+=8;for(let z=0;z<16;z++){let k=4-((z&1)<<2),G=n[D+(z>>>1)]>>>k&15;G===15&&(G=n[f++]),o[I+z]=G}}else o.set(n.subarray(f,f+16),I),f+=16}}for(let v=0;v<m;v++){let S=x+v;for(let T=0;T<t;T+=4){let y=r===0?0:d[T>>>2]&3;if(bn(y!==3),y===0)for(let w=T;w<T+4;w++){let C=Vl(o[w*m+v]),R=h[w]+C&255,I=S*t+w;s[I]=h[w]=R}else if(y===1)for(let w=T;w<T+4;w+=2){let C=Vl(o[w*m+v]+(o[(w+1)*m+v]<<8)),R=h[w]+(h[w+1]<<8);R=R+C&65535;let I=S*t+w;s[I]=h[w]=R&255,s[I+1]=h[w+1]=R>>>8}else if(y===2){let w=T,C=o[w*m+v]+(o[(w+1)*m+v]<<8)+(o[(w+2)*m+v]<<16)+(o[(w+3)*m+v]<<24),R=h[w]+(h[w+1]<<8)+(h[w+2]<<16)+(h[w+3]<<24),I=d[T>>>2]>>>4;R=R^(C>>>I|C<<32-I);let D=S*t+w;s[D]=h[w]=R&255,s[D+1]=h[w+1]=R>>>8&255,s[D+2]=h[w+2]=R>>>16&255,s[D+3]=h[w+3]=R>>>24}}}}let g=Math.max(l,r===0?32:24);if(bn(f==n.length-g),i==="OCTAHEDRAL"){bn(t===4||t===8);let x=new(t===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,e*4),m=t===4?127:32767;for(let p=0;p<e*4;p+=4){let b=x[p+0],_=x[p+1],v=x[p+2];b/=v,_/=v;let S=1-Math.abs(b)-Math.abs(_),T=Math.max(-S,0);b-=b>=0?T:-T,_-=_>=0?T:-T;let y=m/Math.sqrt(b*b+_*_+S*S);x[p+0]=Math.round(b*y),x[p+1]=Math.round(_*y),x[p+2]=Math.round(S*y)}}else if(i==="QUATERNION"){bn(t===8);let x=new Int16Array(s.buffer,s.byteOffset,e*4);for(let m=0;m<e*4;m+=4){let p=x[m+3],b=p&3,_=Math.SQRT1_2/(p|3),v=x[m+0]*_,S=x[m+1]*_,T=x[m+2]*_,y=Math.sqrt(Math.max(0,1-v*v-S*S-T*T));x[m+(b+1)%4]=Math.round(v*32767),x[m+(b+2)%4]=Math.round(S*32767),x[m+(b+3)%4]=Math.round(T*32767),x[m+(b+0)%4]=Math.round(y*32767)}}else if(i==="EXPONENTIAL"){bn((t&3)===0);let x=new Uint32Array(1),m=new Float32Array(x.buffer),p=new Int32Array(s.buffer,s.byteOffset,e*(t/4)),b=new Float32Array(s.buffer,s.byteOffset,e*(t/4));for(let _=0;_<e*(t/4);_++){let v=p[_],S=v>>24,T=v<<8>>8;x[0]=S+127<<23,b[_]=m[0]*T}}else if(i==="COLOR"){bn(t===4||t===8);let x=(1<<t*2)-1,m=new(t===4?Uint8Array:Uint16Array)(s.buffer,s.byteOffset,e*4),p=new(t===4?Int8Array:Int16Array)(s.buffer,s.byteOffset,e*4);for(let b=0;b<e*4;b+=4){let _=m[b+0],v=p[b+1],S=p[b+2],T=m[b+3],w=(1<<31-Math.clz32(T)+1)-1,C=_+v-S,R=_+S,I=_-v-S,D=T&w>>1;D=D<<1|D&1;let z=x/w;m[b+0]=Math.round(C*z),m[b+1]=Math.round(R*z),m[b+2]=Math.round(I*z),m[b+3]=Math.round(D*z)}}};function _s(s,e){return s[s.offset-1-e&s.length-1]}function Ft(s,e){let t=s.offset;s[t]=e,s.offset=t+1&s.length-1}xn.decodeIndexBuffer=(s,e,t,n)=>{bn(n[0]===225),bn(e%3===0),bn(t===2||t===4);let i;t===2?i=new Uint16Array(s.buffer):i=new Uint32Array(s.buffer);let r=e/3,a=1,o=a+r,l=n.length-16;function c(){let m=0;for(let p=0;;p+=7){let b=n[o++];if(m|=(b&127)<<p,b<128)return m}}let h=0,d=0,f=new Uint32Array(32),u=new Uint32Array(16);f.offset=0,u.offset=0;function g(m){return d+=Vl(m)}let x=0;for(let m=0;m<r;m++){let p=n[a++],b=p>>>4,_=p&15;if(b<15){let v=_s(f,(b<<1)+0),S=_s(f,(b<<1)+1),T=-1;if(_===0)T=h++,Ft(u,T);else if(_<13)T=_s(u,_);else if(_===13)T=--d,Ft(u,T);else if(_===14)T=++d,Ft(u,T);else if(_===15){let y=c();T=g(y),Ft(u,T)}Ft(f,S),Ft(f,T),Ft(f,T),Ft(f,v),i[x++]=v,i[x++]=S,i[x++]=T}else{let v=-1,S=-1,T=-1;if(_<14){let y=n[l+_],w=y>>>4,C=y&15;v=h++,w===0?S=h++:S=_s(u,w-1),C===0?T=h++:T=_s(u,C-1),Ft(u,v),w===0&&Ft(u,S),C===0&&Ft(u,T)}else{let y=n[o++];y===0&&(h=0);let w=y>>>4,C=y&15;_===14?v=h++:v=g(c()),w===0?S=h++:w===15?S=g(c()):S=_s(u,w-1),C===0?T=h++:C===15?T=g(c()):T=_s(u,C-1),Ft(u,v),(w===0||w===15)&&Ft(u,S),(C===0||C===15)&&Ft(u,T)}Ft(f,v),Ft(f,S),Ft(f,S),Ft(f,T),Ft(f,T),Ft(f,v),i[x++]=v,i[x++]=S,i[x++]=T}}};xn.decodeIndexSequence=(s,e,t,n)=>{bn(n[0]===209),bn(t===2||t===4);let i;t===2?i=new Uint16Array(s.buffer):i=new Uint32Array(s.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=n[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),h=c&1,d=Vl(c>>>1);i[l]=o[h]+=d}};xn.decodeGltfBuffer=(s,e,t,n,i,r)=>{let a={ATTRIBUTES:xn.decodeVertexBuffer,TRIANGLES:xn.decodeIndexBuffer,INDICES:xn.decodeIndexSequence};bn(a[i]!==void 0),a[i](s,e,t,n,r)};xn.decodeGltfBufferAsync=(s,e,t,n,i)=>{let r=new Uint8Array(s*e);return xn.decodeGltfBuffer(r,s,e,t,n,i),Promise.resolve(r)};var Dv={planks:{t:"planks",d:.75,s:.1,c:1,k:[.98,.86,.74]},pitch:{t:"planks",d:.95,s:.55,c:.85,k:[.19,.155,.132]},weather:{t:"planks",d:.85,s:.1,c:.9,k:[.6,.56,.5]},beam:{t:"beam",d:.75,s:.1,c:1,k:[.95,.82,.68]},pbeam:{t:"beam",d:.85,s:.5,c:.9,k:[.18,.148,.125]},straw:{t:"straw",d:.8,s:.05,c:1,k:[1,.95,.85]},misc:{t:"misc",d:.5,s:.12,c:1,k:[1,1,1]}},Nv=`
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
}`,gr=async()=>{try{if(typeof WebAssembly!="object")throw 0;return await md.ready,md}catch{return xn}},Wl=new U(.52,.6,.62).normalize();var ql=class{constructor(e,t,n={}){this.base=t,this.o=n,this.cv=e;let i=this.r=new Ol({canvas:e,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!n.keep});i.setPixelRatio(Math.min(devicePixelRatio||1,n.dpr||2)),i.toneMapping=ya,i.toneMappingExposure=1,this.scene=new Wr,this.cam=new Ot(42,1,.08,1500),this.u={L:{value:Wl.clone()},sunC:{value:new Ge(1,.92,.8)},spec:{value:new Ge(.7,.85,1)},fogC:{value:new Ge(.5,.62,.76)},fogD:{value:.0011},expo:{value:1},expoI:{value:3},fill:{value:1},cutG:{value:0},lampP:{value:new U},lampI:{value:0},clipZ:{value:1e6},nearC:{value:0},clipY:{value:1e6},one:{value:1},amb:{value:new Ge(1,1,1)},storm:{value:0},flat_:{value:0}},this.x=[],this.mode="out",this.orb={th:.55,ph:1.475,r:122,t:new U(0,9,0)},this.orbT={...this.orb,t:this.orb.t.clone()},this.w={x:0,y:-8,z:4.6,yaw:0,pit:0,d:1},this.mv={f:0,s:0},this.look={x:0,y:0},this.pv="first",this.cd=3,this.tp={x:0,y:0,s:46},this.keys={},this.models={},this.tex={},this.ab=new AbortController,this.bind(),this.size(),this.ro=new ResizeObserver(()=>this.size()),this.ro.observe(e),this.sky();let r=performance.now(),a=o=>{if(this.dead)return;if(!e.isConnected&&this.seen)return this.dispose();this.seen=this.seen||e.isConnected,this.raf=requestAnimationFrame(a);let l=Math.min(.05,(o-r)/1e3);r=o,this.paused||(this.step(l),this.draw())};this.raf=requestAnimationFrame(a)}dispose(){if(!this.dead){this.dead=1,cancelAnimationFrame(this.raf),this.ab.abort(),this.ro.disconnect(),this.scene.traverse(e=>{e.geometry?.dispose(),[].concat(e.material||[]).forEach(t=>t.dispose())});for(let e in this.tex)this.tex[e].dispose();this.r.dispose(),this.r.forceContextLoss(),this.models={},this.m=null;for(let e of this.x)e.dispose?.()}}size(){if(this.dead)return;let e=this.cv.clientWidth||1,t=this.cv.clientHeight||1;this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.asp=e/t,this.dirty=1}t(e,t){if(this.tex[e])return this.tex[e];let n=new Bi().load(this.base+"tex/"+e+".webp",()=>{this.dirty=1});return n.wrapS=n.wrapT=Jn,n.anisotropy=4,t&&(n.colorSpace=It),this.tex[e]=n}mat(e,t,n,i){let r=Dv[e];return new xt({vertexShader:Nv,fragmentShader:Fv,side:mn,uniforms:{...this.u,map:{value:this.t(r.t,!0)},nmap:{value:this.t(r.t+"_n")},xp:i==="ext"?this.u.expo:this.u.expoI,ins:{value:i==="ext"?0:1},tint:{value:new U(...r.k).multiplyScalar(e==="planks"||e==="beam"?i==="ext"?1.25:1.8:e==="straw"&&i!=="ext"?1.25:1)},relief:{value:r.d},shine:{value:r.s},cont:{value:r.c*(i==="ext"?1:.74)},gain:{value:t},uvm:{value:new bt(...n)}}})}sky(){let e=new ha(900,40,20),t=new xt({side:jt,depthWrite:!1,uniforms:{...this.u,map:{value:this.t("sky")}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map;uniform vec3 L,fogC,amb;uniform float expo,storm;varying vec3 d;void main(){vec3 v=normalize(d);float e=max(v.y,0.);vec3 c=mix(vec3(.36,.56,.80),vec3(.055,.17,.46),pow(clamp(e*1.3,0.,1.),.6));c=mix(fogC,c,smoothstep(-.01,.10,e));
      float a=atan(v.z,v.x)/6.28318+.5;float cl=textureLod(map,vec2(a,1.-asin(clamp(v.y,0.,1.))/1.5708),0.).r;cl=1.-(1.-cl);c=mix(c,vec3(1.,.97,.93),cl*.62*smoothstep(.03,.2,e));
      float s=max(dot(v,L),0.);c+=vec3(1.,.8,.55)*(pow(s,8.)*.12+pow(s,600.)*3.);
      vec3 g=mix(vec3(.30,.34,.38),vec3(.10,.12,.145),clamp(e*1.6,0.,1.))*(.62+1.0*cl);c=mix(c*amb,mix(fogC,g,smoothstep(-.02,.22,e)),storm);
      gl_FragColor=vec4(c*min(expo,3.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),n=(i,r)=>Math.sin(i*3+r)*.5+Math.sin(i*7+r*2.3)*.3+Math.sin(i*17+r*4.1)*.16+Math.sin(i*41+r*7.7)*.07+Math.sin(i*97+r*3.1)*.025;[[430,20,1.3,.42],[590,46,4.2,.62],[760,86,2.6,.78]].forEach(([i,r,a,o])=>{let l=[],c=[];for(let u=0;u<=420;u++){let g=u/420*Math.PI*2,x=Math.max(1,r*(.62+.62*n(g,a)));if(l.push(Math.cos(g)*i,-8,Math.sin(g)*i,Math.cos(g)*i,x,Math.sin(g)*i),u<420){let m=u*2;c.push(m,m+1,m+2,m+1,m+3,m+2)}}let d=new ht;d.setAttribute("position",new Je(l,3)),d.setIndex(c);let f=new it(d,new xt({side:wt,uniforms:{...this.u,hz:{value:o},H:{value:r}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 fogC,amb;uniform float hz,H,expo,storm;varying vec3 p;void main(){vec3 c=mix(vec3(.33,.29,.20),vec3(.25,.27,.20),clamp(p.y/H,0.,1.))*amb;c=mix(c,fogC,clamp(hz+.25*(1.-clamp(p.y/H*1.4,0.,1.))+storm*.3,0.,1.));gl_FragColor=vec4(c*min(expo,3.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));f.frustumCulled=!1,(this.hills||=[]).push(f),this.scene.add(f)}),this.skyM=new it(e,t),this.skyM.frustumCulled=!1,this.skyM.renderOrder=-1,this.scene.add(this.skyM)}async load(e,t){if(this.models[e])return this.models[e];let n=new Si;n.setMeshoptDecoder(await gr());let i=this.o.get?await this.o.get(e,t):await(await fetch(this.base+"out/"+e+".glb")).arrayBuffer(),r=await n.parseAsync(i,""),a=r.scene.userData.nav||r.parser.json.scenes[0].extras.nav,o=new mt,l={root:o,nav:a,list:[]};r.scene.updateMatrixWorld(!0),r.scene.traverse(u=>{u.isMesh&&l.list.push(u)});for(let u of l.list){let g=u.userData.name||u.name,[x,m,p,b]=(r.parser.json.nodes[r.parser.associations.get(u)?.nodes]?.name||g).split("|"),_=u.userData.uv||[0,0,1,1];Object.assign(u.userData,{grp:x,part:m,mat:p,zone:+b}),u.material=p==="flame"?new tn({color:new Ge(5,2.6,.8)}):this.mat(p,a.scale[x],_,x),u.geometry.computeBoundingSphere();let v=u.matrixWorld.clone();u.parent.remove(u),v.decompose(u.position,u.quaternion,u.scale),o.add(u),u.updateMatrixWorld(!0),u.matrixAutoUpdate=!1}let c=document.createElement("canvas");c.width=c.height=64;let h=c.getContext("2d"),d=h.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"rgba(255,214,150,1)"),d.addColorStop(.12,"rgba(255,180,96,.62)"),d.addColorStop(.4,"rgba(255,140,60,.16)"),d.addColorStop(1,"rgba(255,120,40,0)"),h.fillStyle=d,h.fillRect(0,0,64,64);let f=new $r(c);return[0,1,2].forEach(u=>{let g=a.lamps.filter(p=>p[3]===u),x=new ht;x.setAttribute("position",new Je(g.flatMap(p=>[p[0],p[2]-.02,-p[1]]),3));let m=new as(x,new Ui({map:f,size:1.25,transparent:!0,depthWrite:!1,blending:ps,toneMapped:!1}));m.userData={grp:"d"+(u+1),part:"glow",zone:0,glow:1},m.raycast=()=>{},(l.glow||=[]).push(m),o.add(m)}),l.ground=this.ground(e),o.add(l.ground),o.visible=!1,this.scene.add(o),this.models[e]=l}ground(e){let t=new Bi().load(this.o.ground?this.o.ground(e):this.base+"out/"+e+"-ground.webp",()=>{this.dirty=1});t.flipY=!1;let n=new os(850,64);n.rotateX(-Math.PI/2);let i=new xt({uniforms:{...this.u,map:{value:this.t("ground",!0)},nmap:{value:this.t("ground_n")},lm:{value:t},gk:{value:1.46}},vertexShader:"varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D map,nmap,lm;uniform vec3 L,fogC,amb;uniform float fogD,gk,expo,cutG,flat_;varying vec3 vP;void main(){vec2 u=vP.xz/9.;vec3 a=texture2D(map,u).rgb;mat2 r1=mat2(.8,.6,-.6,.8),r2=mat2(.36,.93,-.93,.36);vec3 b=texture2D(map,r1*u*.173+.3).rgb;vec3 c=texture2D(map,r2*u*.037+.1).rgb;float ds=length(cameraPosition-vP);a=mix(a,vec3(.235,.165,.092),smoothstep(25.,110.,ds)*.85);b=mix(b,vec3(.235,.165,.092),smoothstep(90.,330.,ds)*.8);float gm=dot(a*(.35+b*.75+c*.95),vec3(.33));a=mix(vec3(gm),a*(.35+b*.75+c*.95),.72)*vec3(1.0,.97,.95);a=mix(a,a*vec3(.80,.90,.62),smoothstep(.36,.50,c.g+b.g*.25-.12)*.75);
        vec2 q=vec2((vP.x+140.)/280.,(-vP.z+70.)/140.);float l=texture2D(lm,clamp(q,.003,.997)).r;l=l*l*gk;vec2 e=smoothstep(vec2(.5),vec2(.46),abs(q-.5));l=mix(1.42,l,e.x*e.y*(1.-cutG*smoothstep(-6.,1.,vP.z))*(1.-flat_));
        float dist=length(cameraPosition-vP);vec3 n=normalize(vec3((texture2D(nmap,u).xy*2.-1.)*.9*smoothstep(70.,5.,dist),1.));n=vec3(n.x,n.z,-n.y);float d=dot(n,L)/L.y;
        vec3 col=a*l*expo*mix(vec3(.72,.82,1.),vec3(1.,.95,.86),smoothstep(.2,1.,l))*mix(1.,d,smoothstep(.25,1.,l)*.85)*amb;col=mix(col,fogC*min(expo,3.),1.-exp(-pow(dist*fogD*1.35,1.7)));gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new it(n,i);return r.position.y=-.9,r.updateMatrixWorld(),r.userData={grp:"ext",part:"ground",mat:"g",zone:0},r}async show(e,t){let n=await this.load(e,t);for(let i in this.models)this.models[i].root.visible=!1;return n.root.visible=!0,this.m=n,this.shape=e,this.vis(),this.dirty=1,n}vis(){let e=this.m;if(!e)return;let t=this.mode==="story"?"out":this.mode,n=this.w.d,i=this.w.x;for(let r of e.list){let a=r.userData.grp,o=r.userData.zone,l=!0;if(t==="out")l=a==="ext"||a==="d2"&&Math.abs(o)<=1&&this.doorSide||a==="d3"&&["roof","posts","hullin","opening"].includes(r.userData.part);else if(t==="cut")l=r.userData.part!=="ramp"&&!(a==="ext"&&r.userData.part==="door");else if(this.pv==="top")l=a==="d"+(n+1)||a==="ext"&&["hull","door","ramp","window","ground","scale"].includes(r.userData.part);else{let c=this.outside;l=a==="ext"?!0:c?a==="d2"&&Math.abs(o)<=1||a==="d3"&&["roof","hullin"].includes(r.userData.part):a==="d"+(n+1)||Math.abs(o*27.43-i)<42&&a!=="ext",a==="ext"&&!c&&(l=n>0&&Math.abs(o*27.43-i)<62&&r.userData.part!=="ground"||n===1&&Math.abs(i)<20&&o===0)}r.visible=l}e.glow.forEach((r,a)=>r.visible=t==="cut"||t==="walk"&&this.pv!=="top"&&!this.outside&&a===n),e.ground.visible=t!=="walk"||this.outside||n>0||this.pv==="top";for(let r of this.x)r.vis?.(t,n)}setMode(e){this.mode=e;let t=e==="walk"&&this.pv==="top",n=e==="cut"||t;if(this.u.clipZ.value=e==="cut"?3.1:1e6,this.u.cutG.value=e==="cut"?1:0,this.u.clipY.value=t?this.m.nav.F[this.w.d]+2.15:1e6,this.ds!==n||this.dsm!==this.m){this.ds=n,this.dsm=this.m;for(let i of this.m.list)i.material.side=n?wt:mn,i.material.needsUpdate=!0}this.cam.fov=e!=="walk"?42:this.pv==="top"?28:this.pv==="third"?60:66,this.cam.updateProjectionMatrix(),this.vis(),this.dirty=1}setView(e){e==="top"&&this.pv!=="top"&&(this.tp={x:Math.max(-46,Math.min(46,this.w.x)),y:0,s:46},this.outside&&this.go(1,0,-8.6,Math.PI/2)),this.pv=e,this.cd=.5,this.w.pit=e==="third"?-.12:-.02,this.setMode("walk")}reset(){if(this.dirty=1,this.mode!=="walk"){this.o.home?.();return}if(this.pv==="top"){this.tp={x:Math.max(-46,Math.min(46,this.w.x)),y:0,s:46};return}this.to={yaw:Math.round(this.w.yaw/(Math.PI/2))*Math.PI/2,pit:this.pv==="third"?-.12:0}}person(){let e=[[[.25,.02],[.235,.35],[.19,.85],[.18,1.02],[.215,1.28],[.2,1.4],[.09,1.47],[.06,1.52]],[[.188,.96],[.195,1],[.19,1.05]],[[.055,1.46],[.055,1.52],[.082,1.56],[.095,1.63],[.088,1.7],[.05,1.745],[0,1.75]],[[.14,1.42],[.115,1.52],[.108,1.64],[.1,1.715],[.055,1.765],[0,1.77]]],t=[[1.1,.92,.7],[.6,.32,.25],[.95,.66,.5],[.62,.34,.27]],n=new mt,i=this.mat("misc",1,[0,0,2,2],"fig");i.uniforms.xp=this.fe={value:.5},i.uniforms.ins={value:0},i.uniforms.L={value:new U(.2,.8,.4).normalize()};let r=(a,o,l=0,c=1)=>{let h=a.attributes.position.count,d=new Float32Array(h*4);for(let u=0;u<h;u++)d[u*4]=Math.sqrt(o[0]),d[u*4+1]=Math.sqrt(o[1]),d[u*4+2]=Math.sqrt(o[2]),d[u*4+3]=1;a.setAttribute("color",new dt(d,4));let f=new it(a,i);return f.position.x=l,f.scale.x=c,f.frustumCulled=!1,n.add(f),f};return e.forEach((a,o)=>r(new cs(a.map(l=>new ce(...l)),18),t[o],o===3?-.02:0,o<2?.7:1)),this.arm=[-1,1].map(a=>{let o=new Un(.045,.062,.52,8);o.translate(0,-.24,0);let l=r(o,t[0]);return l.position.set(0,1.36,a*.215),l.rotation.x=-a*.09,l}),n.visible=!1,this.scene.add(n),n}mark(){let e=new mt,t=(i,r,a)=>{let o=new it(i,new tn({color:r,depthTest:!1,transparent:!0,toneMapped:!1}));o.renderOrder=a,o.rotation.x=-Math.PI/2,o.frustumCulled=!1,e.add(o)};t(new os(1.15,32),1842458,20),t(new os(1,32),16777215,21);let n=new $n;return n.moveTo(.72,0),n.lineTo(-.45,.5),n.lineTo(-.2,0),n.lineTo(-.45,-.5),t(new ca(n),11739199,22),e.visible=!1,this.scene.add(e),e}room(e,t,n){let i=this.m.nav,r=this.w;return this.outside?!(Math.abs(t)<this.hbAt(i.hull,e)+.5&&Math.abs(e)<i.HL+.5)||t<-i.HB:t<-i.HB+.8&&r.d===1&&Math.abs(e)<i.door.x?!0:Math.abs(e)>i.HX[r.d]-.3||Math.abs(t)>this.hbAt(i.hb[r.d],e)-.3?!1:!i.obst[r.d].some(a=>e>a[0]-.08&&e<a[2]+.08&&t>a[1]-.08&&t<a[3]+.08&&(a[2]-a[0]>.5||a[3]-a[1]>.5)&&(r.d>0||n<i.F[0]+1.9))}face(){let e=this.w,t=e.z+1.6,n=a=>{let o=.3;for(;o<9&&this.room(e.x+Math.cos(a)*o,e.y+Math.sin(a)*o,t);)o+=.3;return o},i=-1,r=e.yaw;for(let a=0;a<8;a++){let o=e.yaw+(a%2?1:-1)*Math.ceil(a/2)*Math.PI/4,l=Math.min(n(o),8)+Math.min(n(o+Math.PI),4)*(this.back3?1.5:.2)-a*.25;l>i&&(i=l,r=o)}e.yaw=r,this.dirty=1}spot(e,t){let n=this.cv.getBoundingClientRect(),i=new rr;i.setFromCamera(new ce((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.cam);let r=this.m.nav.F[this.w.d],a=(r-i.ray.origin.y)/i.ray.direction.y,o=i.ray.origin.x+i.ray.direction.x*a,l=-(i.ray.origin.z+i.ray.direction.z*a);for(let c=0;c<=1.8;c+=.3)for(let h=0;h<(c?12:1);h++){let d=o+c*Math.cos(h*Math.PI/6),f=l+c*Math.sin(h*Math.PI/6),u=this.floor(d,f,r);if(u!==null&&Math.abs(u-r)<.05)return{x:d,y:f}}return null}go(e,t=-2,n=0,i=0,r=-.03){let a=this.m.nav.F;this.outside=e<0,this.to=null,this.w={x:t,y:n,z:e<0?this.m.nav.GR:a[e],yaw:i,pit:r,d:Math.max(e,0)},e<0&&this.pv==="top"&&(this.pv="first"),this.setMode("walk"),this.pv==="top"&&(this.tp.x=Math.max(-46,Math.min(46,t))),this.ex=1,this.fl=void 0,this.vis(),this.dirty=1}hbAt(e,t){let n=this.m.nav.HL,i=(t+n)/(2*n)*120,r=Math.max(0,Math.min(119,Math.floor(i)));return e[r]+(e[r+1]-e[r])*Math.max(0,Math.min(1,i-r))}floor(e,t,n){let i=this.m.nav,r=.3,a=null,o=c=>{c!==null&&Math.abs(c-n)<.75&&(a===null||Math.abs(c-n)<Math.abs(a-n))&&(a=c)},l=i.out;e>l.x0&&e<l.x1&&t>=l.y0&&t<=l.y1&&o(l.z0+(t-l.y0)/(l.y1-l.y0)*(l.z1-l.z0)),Math.abs(e)<i.door.x&&t>i.door.y0&&t<i.door.y1&&o(i.F[1]);for(let c of i.ramps)e>=c.x0&&e<=c.x1&&t>c.y0+.1&&t<c.y1-.1&&o(c.z0+(e-c.x0)/(c.x1-c.x0)*(c.z1-c.z0));for(let c=0;c<3;c++)Math.abs(i.F[c]-n)>.75||Math.abs(e)>i.HX[c]-.5||Math.abs(t)>this.hbAt(i.hb[c],e)-.45||i.holes[c].some(d=>e>d[0]&&e<d[2]&&t>d[1]&&t<d[3])||i.ramps.some(d=>Math.abs(d.z0-i.F[c])<.1&&e>d.x0+.1&&e<d.x1&&t>d.y0-.1&&t<d.y1+.1)||i.obst[c].some(d=>e>d[0]-r&&e<d[2]+r&&t>d[1]-r&&t<d[3]+r)||o(i.F[c]);return n<.5&&!(Math.abs(t)<this.hbAt(i.hull,e)+.8&&Math.abs(e)<i.HL+.8)&&Math.hypot(e/125,t/95)<1&&!(Math.abs(e)<2.9&&t>l.y0+.3&&t<-10)&&o(i.GR),a}step(e){for(let l of this.x)l.step?.(e);let t=this.keys,n=this.w;if(this.mode==="walk"&&this.m){let l=this.mv.f+(t.ArrowUp||t.w?1:0)-(t.ArrowDown||t.s?1:0),c=this.mv.s+(t.d?1:0)-(t.a?1:0);n.yaw+=((t.ArrowLeft?1:0)-(t.ArrowRight?1:0))*e*1.6;let h=this.look;if((h.x||h.y)&&(this.to=null,n.yaw-=h.x*Math.abs(h.x)**.4*e*1.9,n.pit=Math.max(-1.5,Math.min(1.5,n.pit+h.y*Math.abs(h.y)**.4*e*1.35)),this.dirty=1),this.to){let p=Math.min(1,e*9);n.yaw+=(this.to.yaw-n.yaw)*p,n.pit+=(this.to.pit-n.pit)*p,this.dirty=1,Math.abs(this.to.yaw-n.yaw)+Math.abs(this.to.pit-n.pit)<.002&&(this.to=null)}if(this.pv==="top"&&(l=c=0),this.pv==="third"){let p=4.3,b=Math.cos(n.pit);for(let v=.3;v<4.3;v+=.15)if(!this.room(n.x-Math.cos(n.yaw)*b*v,n.y-Math.sin(n.yaw)*b*v,n.z+1.75-Math.sin(n.pit)*v)){p=Math.max(.35,v-.25);break}let _=this.cd;this.cd+=(p-_)*Math.min(1,e*(p<_?16:3.5)),Math.abs(this.cd-_)>.002&&(this.dirty=1)}let d=Math.hypot(l,c);d>1&&(l/=d,c/=d),this.vf=(this.vf||0)+(l-(this.vf||0))*Math.min(1,e*9),this.vs=(this.vs||0)+(c-(this.vs||0))*Math.min(1,e*9);let f=(this.outside?6.5:3.4)*e,u=Math.cos(n.yaw),g=Math.sin(n.yaw),x=(this.vf*u+this.vs*g)*f,m=(this.vf*g-this.vs*u)*f;if(Math.abs(x)+Math.abs(m)>1e-5){this.dirty=1,this.moved=(this.moved||0)+Math.hypot(x,m)*(this.outside?.36:.56);let p=n.x,b=n.y;for(let[T,y]of[[x,m],[x,0],[0,m]]){let w=this.floor(n.x+T,n.y+y,n.z);if(w!==null){n.x+=T,n.y+=y,n.z+=(w-n.z)*Math.min(1,e*14+0),Math.abs(w-n.z)<.004&&(n.z=w),this.fl=w;break}}let _=this.m.nav.F,v=n.z<(_[0]+_[1])/2?0:n.z<(_[1]+_[2])/2?1:2,S=n.y<-this.m.nav.HB-.2||n.z<.2;if(v!==n.d||S!==this.outside||Math.abs(n.x-(this.lx??1e9))>5){let T=v!==n.d||S!==this.outside;n.d=v,this.outside=S,this.lx=n.x,this.vis(),T&&this.o.onDeck?.(S?-1:v)}}else this.fl!==void 0&&Math.abs(this.fl-n.z)>.003&&Math.abs(this.fl-n.z)<.8&&(n.z+=(this.fl-n.z)*Math.min(1,e*10),this.dirty=1)}else{let l=this.orb,c=this.orbT,h=0;for(let d of["th","ph","r"]){let f=c[d]-l[d];l[d]+=f*Math.min(1,e*9),h+=Math.abs(f)}h+=l.t.distanceTo(c.t),l.t.lerp(c.t,Math.min(1,e*9)),h>1e-4&&(this.dirty=1)}let i=this.mode==="walk"&&!this.outside,r=this.m?.nav,a=1,o=1;i?(a=this.pv==="top"?4.4:[2.9,2.9,4.4][n.d],o=this.pv==="top"?1:1.5):a=this.mode==="cut"?4.2:2.4,this.eo&&(o=this.eo),this.ei&&(a=this.ei);for(let[l,c]of[[this.u.expo,o],[this.u.expoI,a]]){let h=l.value,d=this.ex?c:h+(c-h)*Math.min(1,e*2.2);Math.abs(d-h)>.001&&(l.value=d,this.dirty=1)}this.ex=0,this.u.lampI.value=i&&this.pv!=="top"?1.5:0,this.u.fogD.value=this.mode==="walk"&&!this.outside?6e-4:this.fog||.0011}place(){let e=this.cam;this.u.nearC.value=0;let t=this.fig||=this.person(),n=this.mk||=this.mark(),i=this.mode==="walk";if(t.visible=i&&this.pv==="third"&&this.cd>.8,this.walker&&this.walker.pose(t),n.visible=i&&this.pv==="top",i&&this.pv==="top"){let l=this.tp,c=this.asp<1,h=this.m.nav.F[this.w.d],d=c?l.s:l.s*.62,f=d/2/Math.tan(14*Math.PI/180),u=this.w;e.up.set(c?1:0,0,c?0:-1),e.position.set(l.x,h+f,-l.y),e.lookAt(l.x,h,-l.y),this.u.L.value.set(.3,.8,.4).normalize();let g=d/(this.cv.clientHeight||600)*13;n.scale.setScalar(g),n.position.set(u.x,h+3,-u.y),n.rotation.y=u.yaw}else if(i&&this.pv==="third"){let l=this.w,c=Math.cos(l.pit),h=Math.sin(l.pit),d=this.cd,f=l.x,u=l.z+1.55,g=-l.y,x=Math.min(1,Math.abs(this.vf||0)+Math.abs(this.vs||0)),m=(this.moved||0)*4.4;e.up.set(0,1,0);let p=this.outside?1e3:this.m.nav.F[l.d]+(l.d===2?2.75:3.2)+Math.max(0,l.z-this.m.nav.F[l.d]);e.position.set(f-Math.cos(l.yaw)*c*d,Math.max(l.z+.3,Math.min(p,u+.35-h*d)),g+Math.sin(l.yaw)*c*d),e.lookAt(f+Math.cos(l.yaw)*c*2.2,u+h*2.2,g-Math.sin(l.yaw)*c*2.2),t.position.set(f,l.z+Math.abs(Math.sin(m))*.025*x,g),t.rotation.set(0,l.yaw,Math.sin(m)*.02*x),this.arm.forEach((b,_)=>{b.rotation.z=Math.sin(m)*(_?.42:-.42)*x}),this.st=Math.sin(m)*x,this.fe.value=this.outside?1.25:.62,this.u.nearC.value=this.outside?0:this.m.nav.F[l.d]+1,this.u.lampP.value.set(f+Math.cos(l.yaw)*.5,l.z+1.7,g-Math.sin(l.yaw)*.5),this.outside?this.u.L.value.copy(Wl):this.u.L.value.set(.25,.8,.35).normalize()}else if(i){let l=this.w,c=Math.sin((this.moved||0)*4.4)*.022*Math.min(1,Math.abs(this.vf||0)+Math.abs(this.vs||0));e.position.set(l.x,l.z+1.62+c,-l.y);let h=Math.cos(l.pit);e.up.set(0,1,0),e.lookAt(e.position.x+Math.cos(l.yaw)*h,e.position.y+Math.sin(l.pit),e.position.z-Math.sin(l.yaw)*h),this.u.lampP.value.copy(e.position).add(new U(0,-.25,0)),this.u.L.value.set(.25,.8,.35).normalize(),this.outside&&this.u.L.value.copy(Wl)}else{e.up.set(0,1,0);let l=this.orb,c=Math.max(1,1.25/Math.max(this.asp,.3)*.62),h=l.r*c;e.position.set(l.t.x+h*Math.sin(l.ph)*Math.sin(l.th),Math.max(this.low??-.2,l.t.y+h*Math.cos(l.ph)),l.t.z+h*Math.sin(l.ph)*Math.cos(l.th)),e.lookAt(l.t),this.u.L.value.copy(Wl);let d=Math.cos(l.th)>0;d!==this.doorSide&&(this.doorSide=d,this.vis())}for(let l of this.x)l.place?.();this.skyM.position.copy(e.position);let r=this.cv.clientWidth,a=this.cv.clientHeight,o=(this.lift||0)+(this.mode==="walk"&&this.pv==="third"?a*.09:0);o?e.setViewOffset(r,a,0,o,r,a):e.view?.enabled&&e.clearViewOffset()}draw(e){!this.m||!this.dirty&&!e||(this.dirty=0,this.place(),this.r.render(this.scene,this.cam),this.fc=(this.fc||0)+1)}pick(e,t){let n=this.cv.getBoundingClientRect(),i=new rr;i.setFromCamera(new ce((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.cam);let r=this.x.flatMap(h=>h.taps?.()||[]),a=this.m.list.concat(this.m.life||[],r).filter(h=>h.visible),o=(h,d,f)=>(i.setFromCamera(new ce((e+h-n.left)/n.width*2-1,1-(t+d-n.top)/n.height*2),this.cam),i.intersectObjects(f,!1).filter(u=>u.point.z<=this.u.clipZ.value)[0]),l=o(0,0,a);if(!l?.object.userData.who){let h=a.filter(f=>f.userData.who),d=l?.distance??1e9;for(let f=0;f<12;f++){let u=f<6?9:17,g=f*Math.PI/3+(f<6?0:.5),x=o(Math.cos(g)*u,Math.sin(g)*u,h);if(x&&x.distance<d+1.5){l=x;break}}}let c=l?.object.userData;return l?{id:l.instanceId,part:c.who?"a:"+c.who[l.instanceId]:c.part,grp:c.grp,p:l.point,d:l.distance}:null}bind(){let e={signal:this.ab.signal},t=this.cv,n=new Map,i=0,r=0,a=0;t.style.touchAction="none",t.addEventListener("pointerdown",l=>{t.setPointerCapture?.(l.pointerId),n.set(l.pointerId,[l.clientX,l.clientY]),n.size===1&&(i=0,a=performance.now()),r=0,this.o.onTouch?.()}),t.addEventListener("pointermove",l=>{let c=n.get(l.pointerId);if(!c)return;let h=l.clientX-c[0],d=l.clientY-c[1];if(c[0]=l.clientX,c[1]=l.clientY,i+=Math.abs(h)+Math.abs(d),this.dirty=1,this.mode==="walk"&&this.pv!=="top"){this.to=null,this.w.yaw+=h*.0052,this.w.pit=Math.max(-1.5,Math.min(1.5,this.w.pit+d*.0045));return}if(n.size===2){let[f,u]=[...n.values()],g=Math.hypot(f[0]-u[0],f[1]-u[1]);r&&this.zoom(r/g),r=g;return}if(this.mode==="walk"){let f=this.tp,u=(this.asp<1?f.s:f.s*.62)/this.cv.clientHeight;this.asp<1?(f.x+=d*u,f.y+=h*u):(f.x-=h*u,f.y+=d*u),f.x=Math.max(-66,Math.min(66,f.x)),f.y=Math.max(-16,Math.min(16,f.y));return}this.orbT.th-=h*.006,this.orbT.ph=Math.max(this.phm??.35,Math.min(1.56,this.orbT.ph-d*.005))});let o=l=>{n.delete(l.pointerId)&&i<9&&performance.now()-a<500&&l.type==="pointerup"&&!n.size&&(this.mode==="walk"&&this.pv==="top"?this.o.onSpot?.(this.spot(l.clientX,l.clientY)):this.o.onTap?.(this.pick(l.clientX,l.clientY)))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("wheel",l=>{l.preventDefault(),(this.mode!=="walk"||this.pv==="top")&&this.zoom(1+Math.sign(l.deltaY)*.09)},{passive:!1}),addEventListener("keydown",l=>{!/INPUT|TEXTAREA/.test(l.target.tagName)&&this.mode==="walk"&&(this.keys[l.key.length===1?l.key.toLowerCase():l.key]=1,/^Arrow/.test(l.key)&&l.preventDefault())},e),addEventListener("keyup",l=>{this.keys[l.key.length===1?l.key.toLowerCase():l.key]=0},e),addEventListener("blur",()=>{this.keys={}},e)}zoom(e){if(this.mode==="walk"){this.tp.s=Math.max(12,Math.min(160,this.tp.s*e)),this.dirty=1;return}this.orbT.r=Math.max(this.minr||22,Math.min(this.far||260,this.orbT.r*e)),this.dirty=1}};var br={"5:32":"After Noah was 500 years old, he became the father of Shem, Ham, and Japheth.","6:5":"Then the LORD saw that the wickedness of man was great upon the earth, and that every inclination of the thoughts of his heart was altogether evil all the time.","6:6":"And the LORD regretted that He had made man on the earth, and He was grieved in His heart.","6:7":"So the LORD said, \u201CI will blot out man, whom I have created, from the face of the earth\u2014every man and beast and crawling creature and bird of the air\u2014for I am grieved that I have made them.\u201D","6:8":"Noah, however, found favor in the eyes of the LORD.","6:9":"This is the account of Noah. Noah was a righteous man, blameless in his generation; Noah walked with God.","6:10":"And Noah had three sons: Shem, Ham, and Japheth.","6:11":"Now the earth was corrupt in the sight of God, and full of violence.","6:12":"And God looked upon the earth and saw that it was corrupt; for all living creatures on the earth had corrupted their ways.","6:13":"Then God said to Noah, \u201CThe end of all living creatures has come before Me, because through them the earth is full of violence. Now behold, I will destroy both them and the earth.","6:14":"Make for yourself an ark of gopher wood; make rooms in the ark and coat it with pitch inside and out.","6:15":"And this is how you are to build it: The ark is to be 300 cubits long, 50 cubits wide, and 30 cubits high.","6:16":"You are to make a roof for the ark, finish its walls a cubit from the top, place a door in the side of the ark, and build lower, middle, and upper decks.","6:17":"And behold, I will bring floodwaters upon the earth to destroy every creature under the heavens that has the breath of life. Everything on the earth will perish.","6:18":"But I will establish My covenant with you, and you will enter the ark\u2014you and your sons and your wife and your sons\u2019 wives with you.","6:19":"And you are to bring two of every living creature into the ark\u2014male and female\u2014to keep them alive with you.","6:20":"Two of every kind of bird and animal and crawling creature will come to you to be kept alive.","6:21":"You are also to take for yourself every kind of food that is eaten and gather it as food for yourselves and for the animals.\u201D","6:22":"So Noah did everything precisely as God had commanded him.","7:1":"Then the LORD said to Noah, \u201CGo into the ark, you and all your family, because I have found you righteous in this generation.","7:2":"You are to take with you seven pairs of every kind of clean animal, a male and its mate; a pair of every kind of unclean animal, a male and its mate;","7:3":"and seven pairs of every kind of bird of the air, male and female, to preserve their offspring on the face of all the earth.","7:4":"For seven days from now I will send rain on the earth for forty days and forty nights, and I will wipe from the face of the earth every living thing I have made.\u201D","7:5":"And Noah did all that the LORD had commanded him.","7:6":"Now Noah was 600 years old when the floodwaters came upon the earth.","7:7":"And Noah and his wife, with his sons and their wives, entered the ark to escape the waters of the flood.","7:8":"The clean and unclean animals, the birds, and everything that crawls along the ground","7:9":"came to Noah to enter the ark, two by two, male and female, as God had commanded Noah.","7:10":"And after seven days the floodwaters came upon the earth.","7:11":"In the six hundredth year of Noah\u2019s life, on the seventeenth day of the second month, all the fountains of the great deep burst forth, and the floodgates of the heavens were opened.","7:12":"And the rain fell upon the earth for forty days and forty nights.","7:13":"On that very day Noah entered the ark, along with his sons Shem, Ham, and Japheth, and his wife, and the three wives of his sons\u2014","7:14":"they and every kind of wild animal, livestock, crawling creature, bird, and winged creature.","7:15":"They came to Noah to enter the ark, two by two of every creature with the breath of life.","7:16":"And they entered, the male and female of every living thing, as God had commanded Noah. Then the LORD shut him in.","7:17":"For forty days the flood kept coming on the earth, and the waters rose and lifted the ark high above the earth.","7:18":"So the waters continued to surge and rise greatly on the earth, and the ark floated on the surface of the waters.","7:19":"Finally, the waters completely inundated the earth, so that all the high mountains under all the heavens were covered.","7:20":"The waters rose and covered the mountaintops to a depth of fifteen cubits.","7:21":"And every living thing that moved upon the earth perished\u2014birds, livestock, animals, every creature that swarms upon the earth, and all mankind.","7:22":"Of all that was on dry land, everything that had the breath of life in its nostrils died.","7:23":"And every living thing on the face of the earth was destroyed\u2014man and livestock, crawling creatures and birds of the air; they were blotted out from the earth, and only Noah and those with him in the ark remained.","7:24":"And the waters prevailed upon the earth for 150 days.","8:1":"But God remembered Noah and all the animals and livestock that were with him in the ark. And God sent a wind over the earth, and the waters began to subside.","8:2":"The springs of the deep and the floodgates of the heavens were closed, and the rain from the sky was restrained.","8:3":"The waters receded steadily from the earth, and after 150 days the waters had gone down.","8:4":"On the seventeenth day of the seventh month, the ark came to rest on the mountains of Ararat.","8:5":"And the waters continued to recede until the tenth month, and on the first day of the tenth month the tops of the mountains became visible.","8:6":"After forty days Noah opened the window he had made in the ark","8:7":"and sent out a raven. It kept flying back and forth until the waters had dried up from the earth.","8:8":"Then Noah sent out a dove to see if the waters had receded from the surface of the ground.","8:9":"But the dove found no place to rest her foot, and she returned to him in the ark, because the waters were still covering the surface of all the earth. So he reached out his hand and brought her back inside the ark.","8:10":"Noah waited seven more days and again sent out the dove from the ark.","8:11":"And behold, the dove returned to him in the evening with a freshly plucked olive leaf in her beak. So Noah knew that the waters had receded from the earth.","8:12":"And Noah waited seven more days and sent out the dove again, but this time she did not return to him.","8:13":"In Noah\u2019s six hundred and first year, on the first day of the first month, the waters had dried up from the earth. So Noah removed the covering from the ark and saw that the surface of the ground was dry.","8:14":"By the twenty-seventh day of the second month, the earth was fully dry.","8:15":"Then God said to Noah,","8:16":"\u201CCome out of the ark, you and your wife, along with your sons and their wives.","8:17":"Bring out all the living creatures that are with you\u2014birds, livestock, and everything that crawls upon the ground\u2014so that they can spread out over the earth and be fruitful and multiply upon it.\u201D","8:18":"So Noah came out, along with his sons and his wife and his sons\u2019 wives.","8:19":"Every living creature, every creeping thing, and every bird\u2014everything that moves upon the earth\u2014came out of the ark, kind by kind.","8:20":"Then Noah built an altar to the LORD. And taking from every kind of clean animal and clean bird, he offered burnt offerings on the altar.","8:21":"When the LORD smelled the pleasing aroma, He said in His heart, \u201CNever again will I curse the ground because of man, even though every inclination of his heart is evil from his youth. And never again will I destroy all living creatures as I have done.","8:22":"As long as the earth endures, seedtime and harvest, cold and heat, summer and winter, day and night shall never cease.\u201D","9:1":"And God blessed Noah and his sons and said to them, \u201CBe fruitful and multiply and fill the earth.","9:2":"The fear and dread of you will fall on every living creature on the earth, every bird of the air, every creature that crawls on the ground, and all the fish of the sea. They are delivered into your hand.","9:3":"Everything that lives and moves will be food for you; just as I gave you the green plants, I now give you all things.","9:4":"But you must not eat meat with its lifeblood still in it.","9:5":"And surely I will require the life of any man or beast by whose hand your lifeblood is shed. I will demand an accounting from anyone who takes the life of his fellow man:","9:6":"Whoever sheds the blood of man, by man his blood will be shed; for in His own image God has made mankind.","9:7":"But as for you, be fruitful and multiply; spread out across the earth and multiply upon it.\u201D","9:8":"Then God said to Noah and his sons with him,","9:9":"\u201CBehold, I now establish My covenant with you and your descendants after you,","9:10":"and with every living creature that was with you\u2014the birds, the livestock, and every beast of the earth\u2014every living thing that came out of the ark.","9:11":"And I establish My covenant with you: Never again will all life be cut off by the waters of a flood; never again will there be a flood to destroy the earth.\u201D","9:12":"And God said, \u201CThis is the sign of the covenant I am making between Me and you and every living creature with you, a covenant for all generations to come:","9:13":"I have set My rainbow in the clouds, and it will be a sign of the covenant between Me and the earth.","9:14":"Whenever I form clouds over the earth and the rainbow appears in the clouds,","9:15":"I will remember My covenant between Me and you and every living creature of every kind. Never again will the waters become a flood to destroy all life.","9:16":"And whenever the rainbow appears in the clouds, I will see it and remember the everlasting covenant between God and every living creature of every kind that is on the earth.\u201D","9:17":"So God said to Noah, \u201CThis is the sign of the covenant that I have established between Me and every creature on the earth.\u201D"},Kf=(s,e)=>{let[t,n]=s.split(":").map(Number),i=e?+e.split(":")[1]:n;return Array.from({length:i-n+1},(r,a)=>t+":"+(n+a))};var Uv={box:"The shape. This model is a plain box.",ship:"The shape. This model has a curved ship hull."},xr={hull:s=>({t:"Hull",v:["6:14","6:15"],d:"With an 18-inch cubit, that is about 137 by 23 by 14 meters (450 by 75 by 45 feet). The word gopher is used only here in the Bible, and no one is sure which tree it was.",n:Uv[s]}),hullin:()=>({t:"Pitch on the walls",v:["6:14"],d:"The dark coating is the pitch, on the inside of the walls as well as the outside.",n:"The ribs and the way the boards are joined."}),roof:()=>({t:"Roof",v:["6:16","8:13"],d:"The Hebrew word is hard to translate. Some Bibles read it as a roof, others as a window. Genesis 8:13 uses another word for the covering that Noah removed after the flood.",n:"The low slope and the roof boards."}),opening:()=>({t:"Opening under the roof",v:["6:16"],d:"This model reads \u201Ca cubit from the top\u201D as a gap one cubit high (46 cm) all the way round. The Hebrew is hard to translate, so other readings are possible.",n:"The posts that hold up the roof."}),door:()=>({t:"Door",v:["6:16","7:16"],d:"One door, in the side. Genesis says the LORD shut Noah in, not that Noah closed the door.",n:"Its size, which side it was on and which deck it opened to."}),window:()=>({t:"Window",v:["8:6","8:7","8:9"],d:"Noah opened it forty days after the mountaintops appeared. He sent out a raven once and a dove three times. The Hebrew word is not the one in 6:16.",n:"Its size and where it was."}),decks:()=>({t:"Deck",v:["6:16"],d:"Three decks: lower, middle and upper.",n:"The height of each deck. Here it is about 4 meters."}),rooms:()=>({t:"Rooms",v:["6:14"],d:"The Hebrew word for rooms is literally \u201Cnests\u201D.",n:"How many rooms there were, and the rails and gates."}),pens:()=>({t:"Straw and feed",v:["6:20","6:21"],d:"God told Noah to take food for the animals too.",n:"Straw, hay and how the animals were kept."}),cages:()=>({t:"Cages",v:["6:20","7:3"],d:"Birds came in seven pairs of every kind.",n:"The cages. Genesis says birds came, not how they were kept."}),stores:()=>({t:"Food stores",v:["6:21","6:22"],d:"It had to last for more than a year. They entered in month 2 of Noah\u2019s year 600 and came out in month 2 of the next year (7:11, 8:14).",n:"The jars, sacks, baskets and troughs."}),family:()=>({t:"Family room",v:["7:13","6:18"],d:"Eight people were on board: Noah, Shem, Ham, Japheth and their four wives.",n:"Where they stayed, and the furniture."}),posts:()=>({t:"Posts and beams",v:[],d:"Genesis doesn\u2019t describe the frame. These posts hold up the decks.",n:"The frame that holds up the decks."}),rampin:()=>({t:"Ramp between decks",v:[],d:"Genesis doesn\u2019t say how they moved from one deck to another.",n:"How they moved from one deck to another."}),ramp:()=>({t:"Ramp to the door",v:[],d:"Genesis doesn\u2019t say how the animals reached the door.",n:"How the animals reached the door."}),lamps:()=>({t:"Oil lamp",v:[],d:"Genesis doesn\u2019t say how the inside was lit.",n:"How it was lit inside."}),scale:()=>({t:"People for scale",v:[],d:"Each figure is about 1.77 meters (5 ft 10 in) tall, to show how big the ark is.",n:"These figures. They only show the size."}),ground:()=>({t:"Building yard",v:[],d:"The logs, jars, stones and land are there to set the scene.",n:"The logs, jars, stones and land around the ark."})},La="Leviticus 11 calls this kind clean, so this ark carries seven pairs. Some Bibles read the verse as seven animals, not seven pairs. After the flood, Noah offered some of every clean kind on the altar (8:20).",Ov="Leviticus 11 counts this kind as unclean, so this ark carries one pair.",Bv="That this animal was on board by name. Genesis names only the raven and the dove.",Jf="Genesis names Noah, Shem, Ham and Japheth. The four wives are not named.",Ut=(s,e,t,n,i=Bv)=>xr["a:"+s]=()=>({t:e,v:t,d:n,n:i});Ut("sheep","Sheep",["7:2"],La);Ut("goat","Goats",["7:2"],La);Ut("ox","Oxen",["7:2"],La);Ut("stag","Deer",["7:2"],La.replace("Leviticus 11 calls","Deuteronomy 14 calls"));Ut("doe","Deer",["7:2"],La.replace("Leviticus 11 calls","Deuteronomy 14 calls"));Ut("camel","Camels",["7:2"],Ov);Ut("donkey","Donkeys",["7:2"],"A donkey doesn\u2019t have a split hoof, which Leviticus 11 asks of clean animals, so this ark carries one pair.");Ut("elephant","Elephants",["7:2"],"An elephant doesn\u2019t have a split hoof, which Leviticus 11 asks of clean animals, so this ark carries one pair.");Ut("lion","Lions",["7:2"],"Leviticus 11 counts animals that walk on paws as unclean, so this ark carries one pair.");xr["a:lioness"]=xr["a:lion"];Ut("dove","Doves",["7:3","8:9","8:11","8:12"],"Noah sent a dove out three times. First she found no place to rest, then she brought an olive leaf, and then she did not come back.","The cages, and where the birds were kept.");Ut("raven","Ravens",["7:3","8:6","8:7"],"Noah sent out the raven first, before the dove.","Where the birds were kept, and how many ravens there were.");Ut("noah","Noah",["6:8","6:9","7:6"],"He did everything precisely as God had commanded him (6:22).","What he looked like and wore.");Ut("son","One of Noah\u2019s sons",["6:10","7:13"],Jf+" Noah was over 500 years old when he became their father (5:32).","What they looked like and wore.");for(let s of["wife","wife2"])Ut(s,"One of the wives",["6:18","7:13"],Jf,"What they looked like and wore.");var gd="What he looked like and wore, and which figure here is which.",Yf="Her name, what she looked like and wore, and which figure here is which.";Ut("shem","Shem",["6:10","7:13"],"A son of Noah. Abraham came from his family line (11:10\u201326).",gd);Ut("ham","Ham",["6:10","7:13"],"A son of Noah, and the father of Canaan (9:18).",gd);Ut("japheth","Japheth",["6:10","7:13"],"A son of Noah. Genesis 10:2\u20135 lists the peoples who came from him.",gd);Ut("nwife","Noah\u2019s wife",["6:18","7:13"],"Genesis doesn\u2019t give her name.",Yf);for(let[s,e]of[["swife","Shem\u2019s wife"],["hwife","Ham\u2019s wife"],["jwife","Japheth\u2019s wife"]])Ut(s,e,["6:18","7:13"],"Genesis doesn\u2019t give her name. It says Noah\u2019s three sons had three wives on the ark (7:13).",Yf);Ut("folk","People before the flood",["6:5","6:11","6:12"],"Genesis says their thoughts were evil all the time, and that they filled the earth with violence.","Which acts they did, what they looked like and wore, and where they lived.");xr["a:town"]=()=>({t:"Houses",v:[],d:"Genesis doesn\u2019t describe where these people lived.",n:"The houses, the jars and the land."});var zv=`attribute vec4 color; attribute vec4 iD; attribute vec3 iT; uniform float clipZ, clipY, t; varying vec3 vC,vN,vP,vO; varying vec2 vI;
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
}`,Hv={sheep:.5,goat:.52,ox:.9,donkey:.75,camel:1.2,elephant:1.25,lion:.62,lioness:.62,stag:.78,doe:.78,dovefly:-1,noah:.5,son:.5,wife:.5,wife2:.5},si={noah:["noah"],son:["shem","ham","japheth"],wife:["nwife","hwife"],wife2:["swife","jwife"]},Vv={noah:null,shem:null,ham:[.72,1.15,.62],japheth:[1.35,.8,.55],nwife:null,hwife:[.62,.95,1.35],swife:null,jwife:[1.25,1,.55]},$f={noah:[[-4.6,-33.6,1.9]],wife:[[-3.5,-33,2.4],[6.9,-15.4,2.9]],son:[[-6,-32.6,.3],[5.5,-15,2.2],[9.6,-26.6,1.2]],wife2:[[-6.7,-31.6,-.3],[10.6,-26,2.1]]},Wv=(s,e)=>Vv[si[s]?.[e]],Xl=class{constructor(e){this.V=e,this.t={value:0},e.x.push(this)}fam(e,t){return t.map((n,i)=>{let r=[...n];return r[7]??=0,r[8]=Wv(e,i),r})}async shapes(){if(this.G)return this.G;let e=new Si;e.setMeshoptDecoder(await gr());let t=await e.parseAsync(await this.V.o.life(),""),n={};return t.scene.updateMatrixWorld(!0),t.scene.traverse(i=>{i.isMesh&&(i.geometry.computeBoundingSphere(),n[i.name]={g:i.geometry,m:i.matrixWorld.clone()})}),this.G=n}async more(e){let t=new Si;t.setMeshoptDecoder(await gr());let n=await t.parseAsync(await e(),"");await this.shapes(),n.scene.updateMatrixWorld(!0),n.scene.traverse(i=>{i.isMesh&&(i.geometry.computeBoundingSphere(),this.G[i.name]={g:i.geometry,m:i.matrixWorld.clone()})})}mat(e){let t=e.m.elements;return new xt({vertexShader:zv.replace("OBJ",`position*vec3(${[t[0],t[5],t[10]].map(n=>n.toFixed(8))})+vec3(${[t[12],t[13],t[14]].map(n=>n.toFixed(6))})`),fragmentShader:Gv,uniforms:{...this.V.u,t:this.t}})}inst(e,t,n=0,i=0){let r=this.G[e],a=r.g.clone(),o=new Float32Array(t.length*4),l=new mi(a,(this.mats||={})[e]||=this.mat(r),t.length);return t.forEach((c,h)=>{o[h*4]=c[5]??1,o[h*4+1]=n,o[h*4+2]=i&&Hv[e]||0,o[h*4+3]=i}),a.setAttribute("iD",new Sn(o,4)),t.some(c=>c[8])&&a.setAttribute("iT",new Sn(new Float32Array(t.flatMap(c=>c[8]||[0,0,0])),3)),l.frustumCulled=!1,this.set(l,e,t),l}set(e,t,n){let i=this.o||=new Mt,r=this.G[t];n.forEach((a,o)=>{i.position.set(a[0],a[2],-a[1]),i.rotation.set(0,a[3],a[7]||0,"YXZ"),i.scale.setScalar(a[4]),i.updateMatrix(),e.setMatrixAt(o,i.matrix.multiply(r.m))}),e.instanceMatrix.needsUpdate=!0,e.boundingSphere=null}async add(e){let t=this.V,n=t.models[e];if(n.life)return;await this.shapes();let i=n.more||=await t.o.more(e);n.life=[];for(let r in i.put)for(let a=0;a<3;a++){let o=si[r]?this.fam(r,i.put[r]):i.put[r],l=o.filter(h=>h[6]===a);if(!l.length)continue;let c=this.inst(r,l);c.userData={who:si[r]&&l.map(h=>si[r][o.indexOf(h)]),grp:"d"+(a+1),deck:a,part:"a:"+r,zone:0},n.life.push(c),n.root.add(c)}for(let r in $f){let a=this.inst(r,this.fam(r,$f[r].map(o=>[o[0],o[1],i.ext[0][2],o[2],1,1])),1);a.userData={who:si[r],grp:"ext",deck:-1,part:"a:"+r,zone:0},n.life.push(a),n.root.add(a)}n.solid||(n.solid=1,i.box.forEach((r,a)=>n.nav.obst[a].push(...r))),this.walker(),t.vis(),t.dirty=1}walker(){let e=this.V;if(e.walker)return;let t=new mt,n={};for(let[i,r,a,o,l,c]of[["b","walker",0,0,0,1],["a0","arm",0,1.34,-.19,-1],["a1","arm",0,1.34,.19,1],["f0","foot",-.02,.4,-.085,1],["f1","foot",-.02,.4,.085,1]]){let h=this.inst(r,[[0,0,0,0,1,1]]),d=new mt;d.position.set(a,o,l),d.scale.z=c===-1&&r==="arm"?1:r==="arm"?-1:1,d.add(h),t.add(d),n[i]=d,h.material=h.material.clone(),h.material.uniforms={...e.u,t:this.t},h.material.side=wt,h.raycast=()=>{},(n.all||=[]).push(h)}t.visible=!1,e.scene.add(t),e.walker={G:t,pose:i=>{t.visible=i.visible,i.visible&&(i.visible=!1)}},this.after=()=>{let i=e.fig,r=e.st||0,a=Math.abs(e.vf||0)+Math.abs(e.vs||0);if(t.visible){t.position.copy(i.position),t.rotation.copy(i.rotation),n.a0.rotation.z=r*.5,n.a1.rotation.z=-r*.5,n.f0.rotation.z=-r*.55,n.f1.rotation.z=r*.55;for(let o of n.all){let l=o.geometry.attributes.iD;l.array[0]=.32,l.array[1]=e.outside?1:0,l.needsUpdate=!0}}}}place(){this.after?.()}vis(e,t){let n=this.V,i=n.m;for(let r of i.list)r.userData.part==="scale"&&i.life&&(r.visible=!1);for(let r of i.life||[]){let a=r.userData.deck;r.visible=n.mode==="story"?!1:e==="cut"?a>=0:e==="out"?a<0:a<0?n.outside:n.outside?a===1&&!r.userData.who:a===t}}};var Gn=-.88,vr=[.52,.6,.62];var qv={a:null,b:[1.5,.95,.55],c:[.62,1.1,.6],d:[1.9,.75,.5],e:[.75,.7,.62],f:[1.55,1.35,.95]},Zf={1:{point:[[-3.4,-24.6,-.25,1,"d"],[4.7,-18.6,2.5,.98,"f"],[.6,-21.4,-.75,1,"e"]],cower:[[-1.75,-24.95,2.95,1,"b"]],grab:[[2.2,-24.2,.1,1,"c"],[3.55,-24.05,3.24,1.02,"a"]],carry:[[6.6,-20.2,-.7,1,"e"],[-6.4,-20.6,3.5,1.02,"b"]],ward:[[-4.6,-19.5,3.6,.97,"f"]]},2:{strike:[[-3.5,-24.4,-.1,1.02,"d"],[3.6,-22.2,2.9,1,"e"]],ward:[[-2.1,-24.5,3.05,1,"b"],[2.1,-21.9,-.25,1,"f"]],grab:[[-6.2,-20.6,.35,1,"a"],[-4.95,-21.1,3.5,1,"c"]],carry:[[5.6,-24.9,-.75,1,"c"],[.2,-19.2,-2.4,.98,"b"]],cower:[[6.3,-18.9,-1.2,1,"a"]],point:[[.7,-25.2,-.2,1,"e"]]}};function Qf(s,e){let t=[],n=[];for(let i in Zf[e]){let r=Zf[e][i],a=s.inst(i,r.map(o=>[o[0],o[1],Gn,o[2],o[3],1,0,0,qv[o[4]]]),1);a.userData={who:r.map(()=>"folk")},t.push(a),n.push(...r)}return{I:t,sh:Xv(n.map(i=>[i[0],i[1],r=>1]))}}function Xv(s){let e=new Tn(1,1).rotateX(-Math.PI/2),t=new mi(e,new xt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float a=smoothstep(1.,.15,length(u));gl_FragColor=vec4(.05,.035,.02,a*.62);}"}),s.length),n=new Mt,i=Math.atan2(-vr[2],-vr[0]);return s.forEach(([r,a],o)=>{n.position.set(r+Math.cos(i)*.55,Gn+.02,-a+Math.sin(i)*.55),n.rotation.y=-i,n.scale.set(2.1,1,.95),n.updateMatrix(),t.setMatrixAt(o,n.matrix)}),t.frustumCulled=!1,t.renderOrder=1,t}function ep(s){let e=s.V,t=new mt,n=[],i=[],r=7,a=()=>(r=Math.sin(r*91.7+1.3)*4375.85,r-=Math.floor(r)),o=[.36,.245,.15],l=[.035,.025,.018],c=[.17,.105,.06],h=[.4,.19,.1],d=(R,I,D,z,k,G=0,j=1)=>{R.rotateY(G),R.translate(D,z,k),n.push([R.index?R.toNonIndexed():R,I.map(X=>X*j)])},f=(R,I,D,z=0)=>{let k=new Xt(R,I,D,z?6:1,z?4:1,z?6:1),G=k.attributes.position;if(z)for(let j=0;j<G.count;j++){let X=G.getX(j),oe=G.getY(j),J=G.getZ(j),te=oe/I+.5,se=1-.045*te;G.setXYZ(j,X*se+Math.sin(oe*2.1+J*1.7)*z,oe+(te>.9?Math.sin(X*1.3+J*2.2)*z*1.3:0),J*se+Math.sin(oe*1.9+X*1.4)*z)}return k.computeVertexNormals(),k},u=[[-8.6,13.5,6.4,3.1,5,.18],[-1.2,11.2,5.6,2.8,4.6,-.06],[7.4,13.2,6.8,3.3,5.2,-.22],[-16,7,7.2,3.4,5.6,.3],[15.5,7.5,6.2,2.9,5.2,-.35],[3.2,2.6,7.6,4.6,5.4,.1],[-7.2,3.2,6,3,5,-.1]];for(let[R,I,D,z,k,G]of u){let j=Math.cos(G),X=Math.sin(G),oe=(Ie,Y)=>[R+Ie*j+Y*X,I-Ie*X+Y*j],J=.88+a()*.3;d(f(D,z,k,.05),o,R,Gn+z/2,I,G,J);for(let[Ie,Y,de,Te]of[[0,k/2-.16,D-.1,.3],[0,-k/2+.16,D-.1,.3],[D/2-.18,0,.3,k-.2],[-D/2+.18,0,.3,k-.2]]){let[Ue,ye]=oe(Ie*.955,Y*.955);d(f(de*.955,.36,Te),o,Ue,Gn+z+.14,ye,G,J*1.05)}let te=(a()-.5)*D*.4,se=(Ie,Y,de,Te,Ue,ye,Fe=.1)=>{let[gt,He]=oe(Ie,Y);d(f(de,Te,Fe),ye,gt,Ue,He,G)};se(te,k/2+0,.98,1.85,Gn+.92,l,.14),se(te,k/2+.05,1.3,.16,Gn+1.92,c,.18),se(te+(te>0?-1.9:1.9),k/2-.02,.55,.5,Gn+z*.62,l,.12);for(let Ie=0;Ie<7;Ie++){let[Y,de]=oe((Ie/6-.5)*D*.82,k/2+.08),Te=new Un(.075,.085,.62,7);Te.rotateX(Math.PI/2),d(Te,c,Y,Gn+z-.32,de,G)}let Ce=[];for(let[Ie,Y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[de,Te]=oe(Ie*D/2,Y*k/2);Ce.push([de,Te],[de-vr[0]/vr[1]*z,Te-vr[2]/vr[1]*z])}i.push(jv(Ce))}let g=(R,I,D,z)=>{let k=new cs([[0,0],[.15,.01],[.25,.16],[.29,.34],[.23,.52],[.12,.62],[.11,.7],[.15,.74],[.1,.74]].map(G=>new ce(G[0]*D,G[1]*D)),14);z&&(k.rotateZ(1.5),k.translate(.3*D,.24*D,0)),d(k,h,R,Gn,I,z||0,.8+a()*.5)};for(let R of[[-5.1,16.6,1],[-5.7,16.9,1.2],[1.9,14.3,1.1],[2.5,14,.9],[4.6,23.2,1,2.4],[-.6,22.7,.9,.7],[-7.4,22.6,1.1,4],[10.4,16.6,1.2]])g(...R);for(let R=0;R<26;R++){let I=-11.5+a()*23,D=15.8+a()*11,z=.12+a()*.3;(a()>.55||Math.abs(I)>7)&&d(f(z*1.5,z,z),[.22,.185,.145],I,Gn+z*.3,D,a()*6)}let x=0;for(let[R]of n)x+=R.attributes.position.count;let m=new Float32Array(x*3),p=new Float32Array(x*3),b=new Float32Array(x*3),_=0;for(let[R,I]of n){let D=R.attributes.position.count;m.set(R.attributes.position.array,_*3),p.set(R.attributes.normal.array,_*3);for(let z=_;z<_+D;z++)b.set(I,z*3);_+=D}let v=new ht;v.setAttribute("position",new dt(m,3)),v.setAttribute("normal",new dt(p,3)),v.setAttribute("c",new dt(b,3)),v.computeBoundingSphere();let S=new it(v,new xt({uniforms:e.u,vertexShader:"attribute vec3 c;varying vec3 vP,vN,vC;void main(){vC=c;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 L,amb,fogC;uniform float fogD;varying vec3 vP,vN,vC;float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 n=normalize(vN);float ds=length(cameraPosition-vP);vec2 q=abs(n.y)>.6?vP.xz:vec2(vP.x+vP.z*.7,vP.y);float t=vn(q*vec2(1.3,1.7))*.5+vn(q*vec2(6.,9.))*.3+vn(q*vec2(26.,34.))*.2;float br=smoothstep(.0,.10,fract(vP.y*4.2+vn(q*2.)*.35))*.10;vec3 a=vC*(.62+.72*t+br);a*=mix(.62,1.,smoothstep(-.9,.1,vP.y));vec3 c=a*(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.75+mix(vec3(.25,.21,.17),vec3(.42,.52,.66),n.y*.5+.5)*.85)*amb;c=mix(c,fogC,1.-exp(-pow(ds*fogD*1.2,1.6)));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));S.userData={part:"a:town"},t.add(S);let T=i.flat(),y=new ht;y.setAttribute("position",new Je(T,3));let w=new it(y,new tn({color:854278,transparent:!0,opacity:.5,depthWrite:!1,side:wt,toneMapped:!1,stencilWrite:!1}));w.renderOrder=1,t.add(w);let C=new mt;for(let[R,I,D,z]of[[7,.3,13.6,1.8],[5.4,.8,14,1.25],[8.9,.5,13,1.5]]){let k=new mt,G=s.fire(k,1);z<1.8?G.visible=!1:G.scale.set(1.5,.8,1),k.position.set(R,I,D),k.scale.set(z,z*1.1,z),C.add(k)}return t.add(C),{G:t,fire:C,tap:[S]}}function jv(s){s=s.slice().sort((r,a)=>r[0]-a[0]||r[1]-a[1]);let e=(r,a,o)=>(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]),t=r=>{let a=[];for(let o of r){for(;a.length>1&&e(a[a.length-2],a[a.length-1],o)<=0;)a.pop();a.push(o)}return a.pop(),a},n=t(s).concat(t(s.slice().reverse())),i=[];for(let r=1;r<n.length-1;r++)for(let a of[n[0],n[r],n[r+1]])i.push(a[0],Gn+.012,a[1]);return i}var Kv=`vec3 wv(vec2 p,float t,float a){ float h=0.,x=0.,z=0.; vec2 d; float f,q,s;
  #define W(D,F,A,S) d=normalize(D);f=F;q=A*a;s=dot(d,p)*f+t*S;h+=q*sin(s);x+=q*f*d.x*cos(s);z+=q*f*d.y*cos(s);
  W(vec2(1.,.25),.055,.85,.62) W(vec2(.7,-.6),.10,.42,.9) W(vec2(-.35,1.),.21,.20,1.3) W(vec2(.9,.8),.42,.09,1.9) return vec3(h,x,z); }`,jl="float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}",bd=[.5,.62,.76],Da=-.88,Jv={why:{none:1,land:0,water:-9,storm:.3,sun:[.98,.92,.86],cam:[.34,1.38,22,0,-.1,22],tall:[.26,1.31,18.5,.3,-.5,22],door:0,town:1},noah:{none:1,land:0,water:-9,storm:.1,sun:[1,.97,.92],cam:[.1,1.5,14,.2,1.2,24],tall:[.08,1.47,14.5,.25,.4,24],door:0,fam:"all"},viol:{none:1,land:0,water:-9,storm:.62,sun:[.92,.82,.74],cam:[-.2,1.4,23,.4,.2,21],tall:[-.06,1.35,23,1.9,1.3,21],door:0,town:2},build:{land:0,water:-9,storm:0,sun:[1,1,1],cam:[.62,1.44,104,0,7,0],tall:[1.12,1.38,158,2,-4,0],door:0,people:1},food:{land:0,water:-9,storm:.05,sun:[1,.98,.94],cam:[-.3,1.46,26,-6,2,32],tall:[-.42,1.44,26,-6,2.6,33],door:0,fam:"food"},seven:{land:0,water:-9,storm:.1,sun:[1,.98,.95],cam:[.42,1.3,40,2,1,32],tall:[.5,1.18,34,5.4,-.4,33],door:0,herd:1,fam:"seven"},come:{land:0,water:-9,storm:.12,sun:[1,.98,.95],cam:[.5,1.44,48,0,4,22],tall:[.36,1.36,47,-2.5,1.5,21],door:0,walk:1},rain:{land:0,water:-9,storm:1,sun:[.62,.7,.8],cam:[.62,1.45,96,0,7,0],tall:[1.05,1.36,150,4,-4,0],door:0,rain:1},day:{land:0,water:-9,storm:.9,sun:[.7,.77,.86],cam:[.4,1.42,30,0,4,20],tall:[.34,1.36,32,-.6,2.2,20],door:0,rain:.8,fam:"ramp"},shut:{land:0,water:-.72,storm:.9,sun:[.72,.78,.86],cam:[.42,1.46,25,0,6,11],tall:[.3,1.45,27,0,4.6,11],door:1,rain:.8},lift:{land:14,water:6.2,storm:1,sun:[.6,.68,.79],cam:[.55,1.5,104,0,8,0],tall:[.98,1.42,150,4,-2,0],door:1,rain:1,sea:1},cover:{land:150,water:6.2,storm:.95,sun:[.6,.69,.8],cam:[.9,1.36,190,0,4,0],tall:[1.1,1.33,190,0,-6,0],door:1,rain:.55,sea:1.25},left:{land:150,water:6.2,storm:.72,sun:[.7,.76,.84],cam:[-1.1,1.22,300,0,0,0],tall:[-1.05,1.16,320,0,-20,0],door:1,sea:.9},wind:{land:150,water:6.2,storm:.18,sun:[.98,.98,1],cam:[-.5,1.46,120,0,7,0],tall:[1.14,1.41,156,3,-2,0],door:1,sea:.8},rest:{mount:1,pk:0,water:-.35,storm:.15,sun:[1,.98,.95],cam:[.75,1.4,130,0,4,0],tall:[1,1.36,165,0,-6,0],door:1,sea:.42},tops:{mount:1,water:-4,storm:.1,sun:[1,.97,.93],cam:[.4,1.44,210,0,18,0],tall:[.42,1.45,215,0,14,0],door:1,sea:.3},raven:{mount:1,water:-11,storm:.1,sun:[1,.98,.95],cam:[.4,1.56,15,28.6,11.6,12],tall:[.3,1.56,15,29.6,11.7,12],door:1,sea:.3,win:1,bird:"raven"},dove1:{mount:1,water:-13,storm:.1,sun:[1,.97,.93],cam:[.18,1.52,10,30,10.4,12],tall:[.16,1.52,11,29.9,9.9,12],door:1,sea:.3,win:1,bird:"dove1"},dove:{mount:1,water:-34,storm:.05,sun:[1.12,.84,.62],fog:[.74,.56,.42],cam:[.3,1.5,14,28,10.4,12],tall:[.22,1.52,13.5,29,9.9,12],door:1,sea:.2,win:1,bird:"dove",gn:.55},dove3:{mount:1,water:-60,storm:0,sun:[1.02,1,.97],cam:[.8,1.42,40,26,8,12],tall:[.98,1.42,38,27,6,12],door:1,win:1,gn:.8},dry:{mount:1,water:-80,storm:0,sun:[1.03,1,.96],cam:[.34,.9,52,16,7,0],tall:[.62,.8,50,16,4,0],door:1,gn:.85,open:1,fam:"deck"},call:{mount:1,water:-80,storm:0,sun:[1,1,.98],cam:[.62,1.42,84,0,5,4],tall:[.95,1.36,118,2,-4,4],door:1,gn:1,ramp:1},out:{mount:1,water:-80,storm:0,sun:[1,1,1],cam:[.5,1.4,58,0,3,18],tall:[.42,1.36,57,1.6,4,18],door:0,walk:-1,gn:1,fam:"off"},altar:{mount:1,water:-80,storm:.06,sun:[1.02,.98,.92],cam:[.34,1.42,24,10,2.4,28],tall:[.3,1.38,25,10,1.4,28],door:0,gn:1,ramp:1,fam:"altar",altar:1},bless:{mount:1,water:-80,storm:0,sun:[1.03,1,.95],cam:[.72,1.44,26,12,2,27],tall:[.8,1.4,27,12,.8,27],door:0,gn:1,ramp:1,fam:"group"},bow:{mount:1,water:-80,storm:.42,sun:[1,.98,.94],cam:[.42,1.49,42,17,9,24],tall:[.4,1.5,43,18.5,7.4,24],door:0,gn:1,ramp:1,fam:"bow",bow:1}},Yv={all:{wife2:[[-3.25,-23,-1.15],[3.7,-22.9,-2.05]],son:[[-2.35,-23.4,-1.25],[.95,-24,-1.72],[2.8,-23.3,-1.95]],noah:[[-1,-24.3,-1.45]],wife:[[-.05,-24.2,-1.55],[1.85,-23.7,-1.85]]},food:{noah:[[-6.6,-34.7,-2.24]],wife:[[-7.5,-33.4,-1.74],[-4,-35.7,-2.24]],son:[[-9.1,-33.5,-1.74],[-4.9,-34.5,-2.24],[-2.5,-35.4,-2.24]],wife2:[[-9.8,-32,-1.74],[-1.7,-36.7,-2.24]]},seven:{noah:[[3.9,-29.4,-1.3]],wife:[[4.9,-28.8,-1.4],[10.4,-28.7,-1.7]],son:[[6.6,-29.2,-1.5],[9.4,-29.1,-1.5],[12.4,-29.3,-1.8]],wife2:[[7.5,-28.5,-1.6],[13.4,-28.8,-1.9]]},deck:{noah:[[21.6,-.9,-1.4]],wife:[[20.6,-.4,-1.2],[15.2,-.2,-1.9]],son:[[18.3,-.9,-1.5],[14.3,-.8,-1.4],[10.6,-.7,-1.1]],wife2:[[17.4,-.2,-1.2],[11.6,-.1,-1.8]]},ramp:{noah:[[-.7,-14.4,1.57]],wife:[[.7,-15.2,1.57],[.75,-24.6,1.57]],son:[[-.7,-18.4,1.5],[-.75,-21.6,1.6],[-.7,-24.9,1.55]],wife2:[[.7,-18.7,1.6],[.7,-21.9,1.5]]},off:{noah:[[9.5,-29.1,-1.4]],wife:[[10.8,-28.1,-1.4],[15.9,-25.6,-1.4]],son:[[12.4,-28,-1.4],[14.8,-26.7,-1.4],[17.4,-25.7,-1.4]],wife2:[[13.4,-26.8,-1.4],[18.4,-24.7,-1.4]]},altar:{noah:[[10.7,-30.8,1.87]],wife:[[7.7,-30.3,.62],[13.7,-27.4,-2.84]],wife2:[[6.2,-29.9,.32],[15.2,-27.9,-3.01]],son:[[5.2,-31.1,.49],[12.7,-28.5,-3.1],[16.1,-26.8,-2.86]]},bow:{noah:[[23.6,-38.2,1.9]],wife:[[25,-37.9,2],[28.3,-36.6,2.2]],son:[[21.6,-37.6,1.7],[26.8,-37.6,2.1],[19.8,-36.4,1.6]],wife2:[[18,-35.4,1.5],[30.4,-36,2.2]]},group:{noah:[[12.4,-27.4,-1.02]],wife:[[13,-26,-1.02],[14.9,-23.8,-1.02]],son:[[11,-28.1,-.52],[14.4,-25.3,-1.02],[10.3,-29.5,-.52]],wife2:[[8.9,-30.1,-.52],[16.3,-23.2,-1.02]]}},$v=[["sheep",0],["sheep",3.2],["camel",7.5],["goat",11.6],["ox",15],["ox",19],["elephant",25],["donkey",31],["lion",35],["stag",39],["goat",42.4]],Kl=class{constructor(e,t){this.V=e,this.L=t,this.t=0,this.v={land:0,water:-9,storm:0,sun:[1,1,1],door:0,rain:0,sea:0,pk:1,fog:[...bd]},e.x.push(this)}on(e,t){let n=this.V,i=Jv[e];if(!i)return;this.sea||this.make(),n.mode!=="story"&&(n.setMode("story"),t=1,this.fresh=1),this.k=e,this.s=i,n.far=420,this.low=void 0,this.split();let r=!!i.mount;(r!==!!this.mt||t)&&(this.mt=r,t=1);let a=n.asp<.8?i.tall:i.cam;if(Object.assign(n.orbT,{th:a[0],ph:a[1],r:a[2]}),n.orbT.t.set(a[3],a[4],a[5]),(this.fresh||r&&t)&&(Object.assign(n.orb,{th:a[0]+.18,ph:a[1],r:a[2]*1.12}),n.orb.t.copy(n.orbT.t)),this.fresh=0,t){let o=this.v;o.land=i.land||0,o.water=i.water,o.storm=i.storm,o.sun=[...i.sun],o.door=i.door,o.rain=i.rain||0,o.sea=i.sea||0,o.pk=i.pk??1,o.fog=[...i.fog||bd]}this.groups(),n.vis(),this.apply(),n.dirty=1}off(){let e=this.V;if(!this.s)return;this.s=null,e.eo=e.ei=e.fog=e.far=e.low=void 0,e.u.flat_.value=0,e.u.storm.value=0,e.u.amb.value.setRGB(1,1,1),e.u.fogC.value.setRGB(.5,.62,.76);for(let n of[this.sea,this.rainM,this.mtn,this.dove,this.raven,this.altar,this.bow,...this.par||[],...this.herd||[],...this.fams||[],...this.set_||[]])n&&(n.visible=!1);e.hills.forEach(n=>{n.visible=!0,n.position.y=0,n.updateMatrix()});let t=e.m;for(let n of Object.values(e.models))n.root.position.set(0,0,0),n.root.rotation.set(0,0,0),n.root.updateMatrixWorld(!0),n.ground.position.set(0,-.9,0),n.ground.quaternion.identity(),n.ground.updateMatrixWorld(!0),n.leaf?.forEach(i=>{i.p.rotation.y=0,i.p.updateMatrixWorld(!0)});e.vis(),e.dirty=1}split(){let e=this.V.m;if(!e.leaf){e.leaf=[-1,1].map(t=>{let n=new mt;return n.position.set(t*2.41,0,11.6),e.root.add(n),{p:n,s:t}});for(let t of e.list)if(t.userData.part==="hull"&&Math.abs(t.userData.zone)<1){let n=t.geometry.attributes.position,i=t.geometry.attributes.color,r=new U,a=[],o=[];for(let c=0;c<n.count;c++){r.fromBufferAttribute(n,c).applyMatrix4(t.matrix);let h=Math.abs(r.x);r.z<10.9||r.y<3.9||r.y>8.9||(h>2.3&&h<5.4?a.push(c):h>=5.6&&h<9&&o.push(i.getX(c)))}if(!o.length)continue;o.sort((c,h)=>c-h);let l=o[o.length>>1];for(let c of a)l/Math.max(i.getX(c),.02)>1&&i.setXYZ(c,l,l*.97,l*.94);i.needsUpdate=!0}for(let t of[...e.list]){if(t.userData.part!=="door"||t.userData.grp!=="ext")continue;let n=t.geometry,i=n.index.array,r=n.attributes.position,a=new U,o=new Float32Array(r.count),l=new Float32Array(r.count);for(let h=0;h<r.count;h++)a.fromBufferAttribute(r,h).applyMatrix4(t.matrix),o[h]=a.x,l[h]=a.z;let c=[[],[],[]];for(let h=0;h<i.length;h+=3){let d=(o[i[h]]+o[i[h+1]]+o[i[h+2]])/3,f=(l[i[h]]+l[i[h+1]]+l[i[h+2]])/3,u=Math.abs(d)>2.55&&f>11.5?d<0?0:1:2;c[u].push(i[h],i[h+1],i[h+2])}n.setIndex(c[2]),[0,1].forEach(h=>{if(!c[h].length)return;let d=new ht;for(let x in n.attributes)d.setAttribute(x,n.attributes[x]);let f=new Float32Array(r.count*4).fill(this.lit||=.66);d.setAttribute("color",new dt(f,4)),d.setIndex(c[h]);let u=new it(d,t.material.clone());u.material.uniforms=t.material.uniforms,u.material.side=wt,d.computeBoundingSphere(),u.userData={...t.userData,part:"door"};let g=e.leaf[h].p;u.applyMatrix4(new Ye().makeTranslation(-g.position.x,0,-g.position.z).multiply(t.matrix)),g.add(u),e.list.push(u)})}e.root.updateMatrixWorld(!0)}}make(){let e=this.V,t=e.u,n=this.T={t:{value:0},sea:{value:0},rain:{value:0},hull:{value:new ce(69,11.6)},near:{value:1}},i=this.disc(96,90,890);this.sea=new it(i,new xt({transparent:!0,uniforms:{...t,...n,nmap:{value:e.t("ground_n")}},vertexShader:`uniform float t,sea; varying vec3 vP; varying vec2 vS; ${Kv} void main(){ vec4 w=modelMatrix*vec4(position,1.); float f=smoothstep(330.,50.,length(w.xz)); vec3 q=wv(w.xz,t,sea*f); w.y+=q.x; vP=w.xyz; vS=q.yz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform vec3 L,fogC,amb; uniform vec2 hull; uniform float t,sea,storm,fogD,rain,near; uniform sampler2D nmap; varying vec3 vP; varying vec2 vS; ${jl}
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
      }`})),this.sea.frustumCulled=!1;let r=5200,a=new Float32Array(r*6),o=new Float32Array(r*2);for(let c=0;c<r;c++){let h=Math.random(),d=Math.random(),f=Math.random();a.set([h,d,f,h,d,f],c*6),o[c*2+1]=1}let l=new ht;l.setAttribute("position",new dt(a,3)),l.setAttribute("e",new dt(o,1)),this.rainM=new rs(l,new xt({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:"attribute float e; uniform float t; varying float a; void main(){ float k=position.x>.55?1.:3.4; vec3 B=vec3(34.,26.,34.)*k; vec3 p=position*B; p.y-=t*(24.+8.*position.z); p.x+=t*3.2; vec3 c=cameraPosition; p=mod(p-c+B*.5,B)-B*.5+c; p+=e*vec3(-.13,1.,0.)*.95*k*.8; vec4 v=viewMatrix*vec4(p,1.); a=(.30-.18*e)*smoothstep(1.2,5.,-v.z)*(k>2.?.95:1.); gl_Position=projectionMatrix*v; }",fragmentShader:"uniform float rain; varying float a; void main(){ gl_FragColor=vec4(.80,.86,.92,a*rain); }"})),this.rainM.frustumCulled=!1,this.rainM.renderOrder=5,e.scene.add(this.sea,this.rainM)}disc(e,t,n){let i=[],r=[];for(let o=0;o<=t;o++){let l=n*Math.pow(o/t,2.1);for(let c=0;c<=e;c++){let h=c/e*Math.PI*2;i.push(Math.cos(h)*l,0,Math.sin(h)*l)}}for(let o=0;o<t;o++)for(let l=0;l<e;l++){let c=o*(e+1)+l;r.push(c,c+1,c+e+1,c+1,c+e+2,c+e+1)}let a=new ht;return a.setAttribute("position",new Je(i,3)),a.setIndex(r),a}mountain(){if(this.mtn)return;let e=this.V,t=(h,d)=>{let f=Math.sin(h*127.1+d*311.7)*43758.5453;return f-Math.floor(f)},n=(h,d)=>{let f=Math.floor(h),u=Math.floor(d),g=h-f,x=d-u,m=g*g*(3-2*g),p=x*x*(3-2*x);return(t(f,u)*(1-m)+t(f+1,u)*m)*(1-p)+(t(f,u+1)*(1-m)+t(f+1,u+1)*m)*p},i=(h,d)=>{let f=0,u=.5,g=1,x=1;for(let m=0;m<6;m++){let p=1-Math.abs(n(h*g+7.3*m,d*g+3.1*m)*2-1);p*=p*x,x=Math.min(1,p*1.8),f+=p*u,u*=.5,g*=2.07}return f},r=(h,d)=>{let f=Math.max(Math.abs(h)/82,Math.abs(d-6)/38),u=Math.min(1,Math.max(0,(f-.92)/1.5)),g=u*u*(3-2*u),x=Math.hypot(h,d),m=-Math.max(0,x-70)*.3+(i(h/170+3.1,d/170+8.4)-.5)*(44+x*.1),p=(b,_,v,S)=>S*Math.exp(-((h-b)**2+(d-_)**2)/(v*v));return m+=p(-150,-330,190,175)+p(270,-420,170,150)+p(420,80,150,80)+p(-430,60,170,95),(-.95+(n(h/6,d/6)-.5)*.35*Math.min(1,Math.max(0,(Math.abs(d)-13)/6+(Math.abs(h)>72?1:0))))*(1-g)+m*g},a=190,o=620,l=new Tn(2,2,a,a);l.rotateX(-Math.PI/2);let c=l.attributes.position;for(let h=0;h<c.count;h++){let d=g=>Math.sign(g)*(Math.abs(g)*.22+Math.abs(g)**2.2*.78)*o,f=d(c.getX(h)),u=d(c.getZ(h));c.setXYZ(h,f,r(f,u),u)}l.computeVertexNormals(),this.H=r,this.mtn=new it(l,new xt({uniforms:{...e.u,map:{value:e.t("ground",!0)},nmap:{value:e.t("ground_n")},wet:this.T.wet={value:-99},gn:this.T.gn={value:0},pk:this.T.pk={value:1}},vertexShader:"uniform float pk;varying vec3 vP,vN;void main(){vP=position;vP.y=mix(min(vP.y,-1.),vP.y,pk);vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:`uniform sampler2D map,nmap; uniform vec3 L,fogC,amb; uniform float fogD,wet,gn; varying vec3 vP,vN; ${jl} void main(){ vec3 g=normalize(vN),V=cameraPosition-vP; float ds=length(V); vec3 w=pow(abs(g),vec3(4.)); w/=w.x+w.y+w.z; vec3 q=vP/11.; vec3 a=texture2D(map,q.xz).rgb*w.y+texture2D(map,q.zy).rgb*w.x+texture2D(map,q.xy).rgb*w.z; q=vP/71.; vec3 b=texture2D(map,q.xz).rgb*w.y+texture2D(map,q.zy).rgb*w.x+texture2D(map,q.xy).rgb*w.z; vec3 r=(texture2D(nmap,vP.xz/11.).xyz*w.y+texture2D(nmap,vP.zy/11.).xyz*w.x+texture2D(nmap,vP.xy/11.).xyz*w.z)*2.-1.; vec3 n=normalize(g+vec3(r.x,0.,-r.y)*.9*smoothstep(400.,10.,ds));
        float s=smoothstep(.62,.88,g.y); float lum=dot(a,vec3(.33))*(.80+.85*dot(b,vec3(.33))); vec3 c=mix(vec3(.62,.56,.50),vec3(.70,.60,.44),s)*lum*1.35; float gr=smoothstep(.70,.92,g.y)*smoothstep(.42,.62,vn(vP.xz*.05)+.25*vn(vP.xz*.4)); c=mix(c,vec3(.27,.31,.15)*lum*2.1,gr*.6*gn*smoothstep(-30.,-5.,vP.y)); float band=.5+.5*sin(vP.y*.55+vn(vP.xz*.03)*6.); c*=mix(1.,.82+.3*band,1.-s); c=mix(c,c*vec3(.50,.47,.45),smoothstep(wet+3.5,wet,vP.y)); c=mix(c,vec3(.86,.89,.93),smoothstep(88.,112.,vP.y+26.*vn(vP.xz*.045))*smoothstep(.45,.75,g.y));
        vec2 e=abs(vP.xz)-vec2(66.,9.5); float dh=length(max(e,0.))+min(max(e.x,e.y),0.); float ao=mix(.28,1.,smoothstep(-1.,7.,dh)); vec2 sh=vP.xz+L.xz/L.y*7.; e=abs(sh)-vec2(66.,10.); float d2=length(max(e,0.))+min(max(e.x,e.y),0.); float sd=smoothstep(-2.,3.5,d2); if(vP.y<-6.) sd=1.;
        c*=(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.9*sd+mix(vec3(.25,.21,.17),vec3(.42,.52,.66),n.y*.5+.5)*.8*ao)*amb; c=mix(c,fogC,1.-exp(-pow(ds*fogD*.95,1.7))); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.mtn.frustumCulled=!1,e.scene.add(this.mtn)}taps(){return this.s?[...this.fams||[],...this.folk||[],...this.s.town&&this.town||[]]:[]}groups(){let e=this.s,t=this.L,n=this.V;if(e.mount&&this.mountain(),!!t?.G){if((e.walk||e.bird)&&!this.par){this.par=[];let i={};$v.forEach(([o,l])=>{for(let c of[-1,1]){let h=c>0&&o==="lion"?"lioness":c>0&&o==="stag"?"doe":o;(i[h]||=[]).push([l,c])}});for(let o in i){let l=t.inst(o,i[o].map(()=>[0,0,-50,0,1,1]),1,{elephant:3,camel:3.8,ox:4.4}[o]||6.2);l.userData={rows:i[o],n:o},this.par.push(l),this.V.scene.add(l)}let r=this.dove=t.inst("dovefly",[[0,0,0,0,1,1]],1,11);r.geometry.attributes.iD.array[2]=-1,r.visible=!1,this.V.scene.add(r);let a=this.fly=t.inst("dovefly",Array.from({length:6},()=>[0,0,0,0,1,1]),1,13);for(let o=0;o<6;o++)a.geometry.attributes.iD.array[o*4+2]=-1;this.V.scene.add(a)}if(this.par?.forEach(i=>i.visible=!!e.walk),this.fly&&(this.fly.visible=!1),this.dove&&(this.dove.visible=e.bird==="dove"||e.bird==="dove1"),e.bird==="raven"&&!this.raven){let i=this.raven=t.inst("dovefly",[[0,0,-50,0,1.35,1]],1,9),r=i.geometry;r.attributes.iD.array[2]=-1;let a=r.attributes.position.count,o=new Float32Array(a*4).fill(.17);for(let l=3;l<o.length;l+=4)o[l]=1;r.setAttribute("color",new dt(o,4)),n.scene.add(i)}if(this.raven&&(this.raven.visible=e.bird==="raven"),e.herd&&!this.herd){let i=Array.from({length:7},(r,a)=>[[-1.6+a*2.5,-31.2,Da,.1+.06*(a%3),1,1],[-1.4+a*2.5,-32.7,Da,.05-.05*(a%2),.94,1]]).flat();this.herd=[t.inst("sheep",i,1),t.inst("camel",[[3,-38,Da,.06,1,1],[7.4,-38.4,Da,.02,.95,1]],1)],n.scene.add(...this.herd)}if(this.herd?.forEach(i=>i.visible=!!e.herd),e.fam){this.fams||(this.fams=[["noah",1],["wife",2],["son",3],["wife2",2]].map(([a,o])=>{let l=t.inst(a,t.fam(a,Array.from({length:o},()=>[0,0,-50,0,1,1])),1);return l.userData={n:a,who:si[a]},n.scene.add(l),l}));let i=n.m.nav.out,r=(a,o)=>e.fam==="deck"?n.m.nav.F[2]:e.fam==="ramp"?i.z0+Math.max(0,o-i.y0)/(i.y1-i.y0)*(i.z1-i.z0):e.mount?this.H(a,-o):Da;for(let a of this.fams){let o=Yv[e.fam][a.userData.n]||[],l=Array.from({length:a.count},(c,h)=>o[h]?[o[h][0],o[h][1],r(o[h][0],o[h][1]),o[h][2],1,1]:[0,0,-60,0,.001,1]);t.set(a,a.userData.n,l)}}if(this.fams?.forEach(i=>i.visible=!!e.fam),e.town)this.people(e.town);else for(let i of this.set_||[])i.visible=!1;e.altar&&!this.altar&&this.mkAltar(),this.altar&&(this.altar.visible=!!e.altar),e.bow&&!this.bow&&this.mkBow(),this.bow&&(this.bow.visible=!!e.bow)}}async people(e){let t=this.V,n=this.L;if(!this.set_){this.set_=[];let r=ep(this);this.town=r.tap,this.set_.push(r.G),this.fireG=r.fire,t.scene.add(r.G),r.G.visible=!1}this.set_[0].visible=!0,this.fireG.visible=e===2,this.set_.forEach(r=>{r.userData.k&&(r.visible=r.userData.k===e)}),this.fk||(this.fk=n.more(t.o.folk).then(()=>{if(!t.dead){this.folk=[];for(let r of[1,2]){let a=Qf(n,r);this.folk.push(...a.I);for(let o of[...a.I,a.sh])o.userData.k=r,o.visible=!1,this.set_.push(o),t.scene.add(o)}}}).catch(r=>{console.error(r),this.fk=0})),await this.fk;let i=this.s?.town;for(let r of this.set_)r.userData.k&&(r.visible=r.userData.k===i);t.dirty=1}mkAltar(){let e=this.V,t=this.altar=new mt,n=(a=>()=>(a=Math.sin(a*91.7+1.3)*4375.85,a-=Math.floor(a)))(3),i=[],r=new xt({uniforms:e.u,vertexShader:"attribute float k;varying vec3 vP,vN;varying float vk;void main(){vk=k;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 L,amb;varying vec3 vP,vN;varying float vk;${jl}void main(){vec3 n=normalize(vN);vec3 a=vec3(.33,.29,.24)*vk*(.78+.4*vn(vP.xz*9.+vP.y*7.));vec3 c=a*(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.4+mix(vec3(.25,.21,.17),vec3(.42,.52,.66),n.y*.5+.5)*.7)*amb;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});for(let a=0;a<3;a++)for(let o=0;o<4;o++)for(let l=0;l<3;l++){let c=.62+n()*.12,h=.4,d=.62+n()*.14,f=new Xt(c,h,d,2,2,2),u=f.attributes.position,g=n()*9;for(let p=0;p<u.count;p++){let b=new U().fromBufferAttribute(u,p),_=1-.1*(Math.abs(b.x)/c*2+Math.abs(b.y)/h*2+Math.abs(b.z)/d*2-1);b.multiplyScalar(_),b.x+=Math.sin(b.y*9+g)*.02,u.setXYZ(p,b.x,b.y,b.z)}let x=f.toNonIndexed();x.rotateY((n()-.5)*.22),x.translate((o-1.5)*.64+(a&1?.08:-.05),.18+a*.37,(l-1)*.64),x.computeVertexNormals(),x.setAttribute("k",new dt(new Float32Array(x.attributes.position.count).fill(.78+n()*.4),1));let m=new it(x,r);i.push(m)}t.add(...i),this.smoke=this.fire(t),t.position.set(10,this.H(10,29)-.06,28.6),t.rotation.y=.1,e.scene.add(t)}fire(e,t=0){let n=this.V,i=this.T,r=(o,l,c,h)=>{let d=new it(new Tn(o,l).translate(0,l/2,0),new xt({transparent:!0,depthWrite:!1,side:wt,uniforms:{t:i.t,amb:n.u.amb,dark:{value:t}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,dark;uniform vec3 amb;varying vec2 u;${jl}${c}`,...h}));return e.add(d),d};for(let o of[0,1.05,2.1]){let l=r(1.7,1.7,"void main(){vec2 p=vec2(u.x*2.-1.,u.y);float n=vn(vec2(p.x*3.2,p.y*3.-t*2.6))*.6+vn(vec2(p.x*7.,p.y*6.-t*4.4))*.4;float a=smoothstep(.0,.35,1.-abs(p.x)*1.25-p.y*1.05+(n-.5)*.9);vec3 c=mix(vec3(1.,.28,.03),vec3(1.,.82,.38),a*(1.-p.y));gl_FragColor=vec4(c*1.25,a*.62*smoothstep(1.,.75,p.y));}",{blending:ps});l.position.y=1.05,l.rotation.y=o}let a=r(6,26,"void main(){float y=u.y,w=.13+.42*y,x=u.x*2.-1.+sin(y*5.-t*.35)*.10*y-y*.28;float n=vn(vec2(x*3.4,y*8.-t*.75))*.6+vn(vec2(x*8.,y*19.-t*1.3))*.4;float a=smoothstep(w,w*.15,abs(x))*smoothstep(.22,.78,n+.22)*smoothstep(0.,.05,y)*pow(1.-y,1.2)*mix(.85,1.,dark);gl_FragColor=vec4(mix(vec3(.74,.73,.72),vec3(.13,.115,.105),dark)*amb,a);}",{});return a.position.y=1.5,a.renderOrder=4,a}mkBow(){let e=this.V,t=this.bow=new it(new hs(235,300,160,1,0,Math.PI),new xt({transparent:!0,depthWrite:!1,side:wt,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){float r=(length(p)-246.)/30.;vec3 c=clamp(vec3(abs(r*4.2-3.6)<1.6?1.-abs(r*4.2-3.6)/1.6:0.,1.-abs(r*4.2-2.2)/1.35,1.-abs(r*4.2-.95)/1.25),0.,1.);c+=vec3(.55,.0,.65)*max(0.,1.-abs(r*4.2-.1)/.7);float a=smoothstep(0.,.16,r)*smoothstep(1.12,.86,r);float in_=smoothstep(-.25,.0,r)*step(r,.02)*.04;gl_FragColor=vec4(mix(vec3(dot(c,vec3(.33))),c,.72)*1.05+.06,a*.46*smoothstep(-5.,60.,p.y)+in_);}"}));t.frustumCulled=!1,t.renderOrder=3,t.scale.setScalar(.2),e.scene.add(t)}vis(){let e=this.V,t=e.m,n=this.s;if(!n||e.mode!=="story")return;let i=n.sea&&!n.mount||n.mount&&!n.walk&&!n.ramp;for(let r of t.list){let a=r.userData;a.part==="ramp"&&(r.visible=!i),a.part==="ground"&&a.grp==="ext"&&(r.visible=!n.mount&&!n.none&&(n.land||0)<100),a.part==="scale"&&(r.visible=!1),n.win&&a.grp==="d3"&&Math.abs(a.zone)<=2&&(r.visible=!0),n.open&&(a.grp==="d3"&&(r.visible=!0),(a.part==="roof"||a.part==="opening")&&(r.visible=!1)),n.none&&a.part!=="ground"&&(r.visible=!1)}for(let r of t.life||[]){let a=r.userData;r.visible=a.deck<0&&n.people&&!n.mount||!!n.win&&a.part==="a:noah"&&a.deck===2||!!n.open&&a.deck===2&&!a.who}}step(e){let t=this.s,n=this.V,i=this.v;if(!t||n.mode!=="story"){t&&n.mode!=="story"&&this.off();return}this.t+=e;let r=Math.min(1,e*1.5),a=(c,h,d=r)=>{i[c]+=(h-i[c])*d},o=Math.min(1,e*.9);a("land",t.land||0,t.land>100?e*.7:o),a("water",t.water,o),a("storm",t.storm),a("rain",t.rain||0),a("sea",t.sea||0,o),a("pk",t.pk??1,e*.55),i.door+=Math.sign(t.door-i.door)*Math.min(Math.abs(t.door-i.door),e*.42);let l=t.fog||bd;for(let c=0;c<3;c++)i.sun[c]+=(t.sun[c]-i.sun[c])*r,i.fog[c]+=(l[c]-i.fog[c])*r;(t.sea||t.rain||t.walk||t.bird||t.altar||t.town===2||Math.abs(i.pk-(t.pk??1))>.002||Math.abs(i.door-t.door)>.001||Math.abs(i.storm-t.storm)>.002||Math.abs(i.water-t.water)>.01)&&(n.dirty=1),this.apply()}apply(){let e=this.V,t=this.v,n=this.s,i=e.m,r=e.u,a=this.T,o=this.t;a.t.value=o,a.sea.value=t.sea,a.rain.value=t.rain,a.hull.value.set(i.nav.HL+.2,i.nav.HB+.3),a.near.value=n.mount||t.water<-.3?0:1,r.storm.value=t.storm,r.amb.value.setRGB(...t.sun);let l=[.215,.25,.285];r.fogC.value.setRGB(...t.fog.map((u,g)=>u+(l[g]-u)*t.storm)),e.eo=1,e.ei=n.open?3.4:void 0,r.flat_.value=n.none?1:0,e.fog=.0011+t.storm*.0012+(t.rain>.3?4e-4:0);let c=n.sea&&!n.mount?Math.min(1,Math.max(0,t.land/12)):0,h=i.root;h.position.y=c*(Math.sin(o*.62)*.55+Math.sin(o*.37)*.3)*t.sea,h.rotation.set(c*Math.sin(o*.47)*.018*t.sea,0,c*Math.sin(o*.39+1)*.01*t.sea),h.updateMatrixWorld(!0);let d=i.ground;d.visible=!n.mount&&t.land<60,d.matrixAutoUpdate=!0,d.position.set(0,-.9-t.land-h.position.y,0),d.rotation.set(-h.rotation.x,0,-h.rotation.z),d.updateMatrixWorld(!0);for(let u of e.hills)u.visible=!n.mount&&t.land<140,u.position.y=-t.land,u.updateMatrixWorld(!0);for(let u of i.list)u.userData.part==="ground"&&t.land>.05&&(u.visible=!1);this.sea.visible=t.water>-8.9&&t.water>-79,this.sea.position.y=t.water,this.sea.updateMatrixWorld(!0),this.rainM.visible=t.rain>.02,this.mtn&&(this.mtn.visible=!!n.mount,a.gn.value=n.gn||0,a.pk.value=t.pk,a.wet.value=Math.max(-34,t.water+1));let f=t.door*t.door*(3-2*t.door);if(i.leaf||this.split(),i.leaf.forEach(u=>{u.p.rotation.y=-u.s*f*Math.PI,u.p.updateMatrixWorld(!0)}),n.walk&&this.par){let u=i.nav.out,g=48,x=[0,0,-u.y0,0];this.L.t.value=o;for(let m of this.par){let p=m.userData.rows.map(([b,_])=>{let v=m.userData.n==="elephant",S=((n.walk>0?-b:b)+o*1.15*1)%g;S<0&&(S+=g);let T=n.walk>0?g-S:S,y=-i.nav.HB+1-T,w=y>u.y0,C=w?Math.min(u.z1,u.z0+(y-u.y0)/(u.y1-u.y0)*(u.z1-u.z0)):u.z0;return[_*(v?1.05:.8)+(w?0:Math.max(0,u.y0-y)*.32+0),y,C,(n.walk>0?1:-1)*Math.PI/2+(w?0:(n.walk>0,.3)),(m.userData.n==="elephant"&&_>0?.9:1)*(T<1.2?.001:1),1,0,w&&y>-i.nav.HB-0?0:w?n.walk>0?.208:-.208:0]});this.L.set(m,m.userData.n,p)}}if(n.bird){this.L.t.value=o;let u=i.nav.win,g=i.nav.HB,x=(u[1][0]+u[1][1])/2;if(n.bird==="dove"){let m=o*.16%1*2*Math.PI,p=29.7+Math.sin(m)*1.5,b=-g-5.2+Math.cos(m)*1.7,_=Math.atan2(-Math.sin(m)*1.7,Math.cos(m)*2.2);this.L.set(this.dove,"dovefly",[[p,b,x+.15+Math.sin(m*2)*.35,_,1.5,1]])}if(n.bird==="raven"){let m=v=>[(e.asp<.8?29.7:27)+Math.sin(v)*1.5,-g-5-Math.cos(v)*1.1,x+3.1+Math.sin(v*2)*.35],p=o*.62,b=m(p),_=m(p+.05);this.L.set(this.raven,"dovefly",[[...b,Math.atan2(_[1]-b[1],_[0]-b[0]),1.7,1]])}if(n.bird==="dove1"){let m=Math.min(1,o*.13%1.25),p=m*m*(3-2*m),b=27.9,_=-g-8.4,v=30.9,S=-g-.75;this.L.set(this.dove,"dovefly",[[b+(v-b)*p,_+(S-_)*p,x-1.6*(1-p)+.1,Math.atan2(S-_,v-b),1.4,1]])}}if(n.bow&&this.bow){let u=e.orb.th,g=e.asp<.8?9:0;this.bow.position.set(-Math.sin(u)*150-Math.cos(u)*g+e.orb.t.x,e.asp<.8?-19:-29,-Math.cos(u)*150+Math.sin(u)*g+e.orb.t.z),this.bow.rotation.set(0,u,0)}n.altar&&this.smoke&&(this.smoke.rotation.y=e.orb.th-this.altar.rotation.y)}},yr=["Before the flood","Into the ark","The flood","The waters go down","After the flood"],Cn=[{k:"why",p:0,t:"Why the flood came",a:"6:5",b:"6:8",q:"6:5",d:["The LORD regretted that He had made man, and He was grieved in His heart (6:6).","He said He would blot out man, beast, crawling creature and bird (6:7).","Noah found favor in the eyes of the LORD (6:8).","<b>New Testament:</b> Jesus said that people were eating and drinking, marrying and giving in marriage, up to the day Noah entered the ark (Matthew 24:38)."],n:"what each person did, what they looked like and where they lived. This place is made up"},{k:"noah",p:0,t:"Noah and his family",a:"6:9",b:"6:10",q:"6:9-6:10",i:1,d:["Noah was righteous and blameless in his generation, and he walked with God (6:9).","His three sons were Shem, Ham and Japheth (6:10). He became their father after he was 500 years old (5:32).","The family was eight people. Genesis brings in the four wives at 6:18 and counts them at 7:13. It doesn\u2019t give their names.","<b>New Testament:</b> Peter calls Noah a preacher of righteousness (2 Peter 2:5)."],n:"the names of the four wives, and what the eight looked like and wore"},{k:"viol",p:0,t:"The earth is full of violence",a:"6:11",b:"6:13",q:"6:11",d:["All living creatures on the earth had corrupted their ways (6:12).","God told Noah that the earth was full of violence because of them, and that He would destroy both them and the earth (6:13).","Genesis says it twice, in 6:11 and 6:13: full of violence."],n:"which acts of violence. Genesis doesn\u2019t list them"},{k:"build",p:0,t:"Build an ark",a:"6:14",b:"6:16",q:"6:14",d:["300 cubits long, 50 wide and 30 high (6:15). With an 18-inch cubit, that is about 137 by 23 by 14 meters.","A roof, walls finished a cubit from the top, a door in the side, and lower, middle and upper decks (6:16).","The word gopher is used only here in the Bible, and no one is sure which tree it was.","The Hebrew word for roof in 6:16 is hard to translate. Some Bibles read it as a window.","<b>New Testament:</b> By faith Noah built an ark to save his family (Hebrews 11:7)."],n:"where Noah built it and how long it took"},{k:"food",p:0,t:"A covenant, the animals and the food",a:"6:17",b:"6:22",q:"6:18",d:["This is the first time the Bible uses the word covenant.","Two of every living creature, male and female, to keep them alive (6:19). They would come to Noah (6:20).","Every kind of food, for the family and for the animals (6:21).","Noah did everything precisely as God had commanded him (6:22)."],n:"what food they took and how they stored it"},{k:"seven",p:1,t:"Seven days to go",a:"7:1",b:"7:5",q:"7:4",w:"7 days before the flood",d:["Seven pairs of every clean animal, and one pair of every unclean animal (7:2). You see seven pairs of sheep and one pair of camels.","Seven pairs of every kind of bird (7:3).","The Hebrew says \u201Cseven, seven\u201D. Most Bibles read it as seven pairs. The KJV has \u201Cby sevens\u201D, and the NET Bible reads it as seven animals.","God found Noah righteous in this generation (7:1), and Noah did all that the LORD commanded (7:5)."],n:"which animals were clean. This ark goes by Leviticus 11 and Deuteronomy 14"},{k:"come",p:1,t:"Two by two",a:"7:6",b:"7:10",q:"7:8-7:9",w:"Noah is 600 years old",d:["Noah entered with his wife, his sons and their wives, to escape the flood (7:7).","After the seven days, the floodwaters came (7:10).","Genesis tells the entry twice, here and in 7:13\u201316. These stops follow the order of the verses."],n:"which animals came, their order, and the ramp"},{k:"rain",p:2,t:"The flood begins",a:"7:11",b:"7:12",q:"7:11",w:"Noah\u2019s year 600, month 2, day 17",d:["The water came from two places: the fountains of the great deep, and the floodgates of the heavens (7:11).","The rain fell for forty days and forty nights (7:12)."],n:"how the fountains looked. Here you see only the rain"},{k:"day",p:2,t:"On that very day",a:"7:13",b:"7:15",q:"7:13-7:14",d:["Eight people: Noah, Shem, Ham, Japheth, Noah\u2019s wife, and the three wives of his sons (7:13).","Every creature with the breath of life came two by two (7:15).","This is the second time Genesis tells the entry. The first is 7:7\u20139.","<b>New Testament:</b> Peter also counts eight people saved through water (1 Peter 3:20)."],w:"The same day",i:1,n:"the names of the four wives"},{k:"shut",p:2,t:"The LORD shuts the door",a:"7:16",q:"7:16",w:"The same day",d:["The animals came in male and female, as God had commanded.","Genesis says the LORD shut him in, not that Noah closed the door."],n:"what the door looked like and how it closed"},{k:"lift",p:2,t:"The ark is lifted",a:"7:17",b:"7:18",q:"7:17",w:"The first 40 days",d:["The waters kept rising, and the ark floated on the surface (7:18)."],n:"how deep the ark sat in the water. Here it is half its height"},{k:"cover",p:2,t:"The mountains are covered",a:"7:19",b:"7:20",q:"7:19",d:["The waters covered the mountaintops to a depth of fifteen cubits (7:20). That is about 7 meters, half the height of the ark."],n:"the size of the waves"},{k:"left",p:2,t:"Only those in the ark remain",a:"7:21",b:"7:24",q:"7:24",w:"150 days",d:["Birds, livestock, animals, every creature that swarms on the earth, and all mankind died (7:21).","This was everything on dry land that had the breath of life (7:22).","Only Noah and those with him in the ark remained (7:23)."],n:"what these days were like inside the ark"},{k:"wind",p:3,t:"God remembers Noah",a:"8:1",b:"8:3",q:"8:1",w:"After 150 days",d:["The springs of the deep and the floodgates of the heavens were closed, and the rain was held back (8:2).","The waters went down steadily (8:3)."],n:"how soon the sky cleared"},{k:"rest",p:3,t:"The ark comes to rest",a:"8:4",q:"8:4",w:"Month 7, day 17",d:["This is five months to the day after the flood began (7:11).","The mountaintops were not visible yet. They appear in the next verse.","Ararat is a mountain region, not one peak."],n:"which mountain it was, and how the ark drifted there"},{k:"tops",p:3,t:"The mountaintops appear",a:"8:5",q:"8:5",w:"Month 10, day 1",d:["The waters kept going down until the tenth month.","This is about two and a half months after the ark came to rest."],n:"how the mountains looked. These peaks are made up"},{k:"raven",p:3,t:"Noah sends out a raven",a:"8:6",b:"8:7",q:"8:6-8:7",w:"40 days later",d:["Noah opened the window he had made in the ark (8:6).","The raven kept flying back and forth until the waters had dried up (8:7)."],n:"where the window was and how big it was"},{k:"dove1",p:3,t:"The dove finds no resting place",a:"8:8",b:"8:9",q:"8:9",d:["Noah sent her to see if the waters had receded (8:8).","He reached out his hand and brought her back inside the ark (8:9)."],n:"how long after the raven this was"},{k:"dove",p:3,t:"The olive leaf",a:"8:10",b:"8:11",q:"8:11",w:"7 days later",d:["This is the dove\u2019s second trip (8:10).","She came back in the evening, which is why the light is low here.","The leaf was freshly plucked, so Noah knew that the waters had receded."],n:"where the olive tree stood"},{k:"dove3",p:3,t:"The dove does not return",a:"8:12",q:"8:12",w:"7 days later",d:["This is the dove\u2019s third trip."],n:"where she went"},{k:"dry",p:3,t:"Noah removes the covering",a:"8:13",q:"8:13",w:"Noah\u2019s year 601, month 1, day 1",d:["The waters had dried up from the earth.","Noah saw that the surface of the ground was dry, but he stayed in the ark until God spoke (8:15).","The Hebrew word for covering is not the word for roof in 6:16."],n:"what the covering was. Here it is the roof"},{k:"call",p:4,t:"God says to come out",a:"8:14",b:"8:17",q:"8:15-8:16",w:"Month 2, day 27",d:["The earth was fully dry (8:14).","This is one year and ten days after the flood began (7:11).","Noah was to bring out all the living creatures, so they could spread out and multiply (8:17)."],n:"how God spoke to Noah"},{k:"out",p:4,t:"Out of the ark",a:"8:18",b:"8:19",q:"8:18-8:19",d:["All eight people came out (8:18).","The animals came out kind by kind (8:19)."],n:"how they got down from the door"},{k:"altar",p:4,t:"Noah builds an altar",a:"8:20",b:"8:22",q:"8:20",d:["He offered some of every kind of clean animal and clean bird. Seven pairs of each had come aboard (7:2\u20133).","The LORD said He would never again curse the ground because of man, or destroy all living creatures as He had done (8:21).","Seedtime and harvest, cold and heat, summer and winter, day and night shall never cease (8:22)."],n:"where the altar stood and what it looked like"},{k:"bless",p:4,t:"God blesses Noah and his sons",a:"9:1",b:"9:7",q:"9:1",d:["Every living creature will fear them (9:2).","Everything that lives and moves is now given for food, as the green plants were (9:3). They must not eat meat with its lifeblood still in it (9:4).","Human life is protected, because God made mankind in His own image (9:5\u20136).","They are told again to be fruitful and multiply (9:7)."],n:"where they were when God said this"},{k:"bow",p:4,t:"The covenant and the rainbow",a:"9:8",b:"9:17",q:"9:13",d:["The covenant is with Noah, his descendants, and every living creature that came out of the ark (9:9\u201310).","Never again will a flood destroy the earth (9:11).","It is for all generations to come (9:12).","When the rainbow appears in the clouds, God will see it and remember the everlasting covenant (9:14\u201316)."],n:"when they first saw it"}],tp=(s,e)=>Cn.findIndex(t=>{let[n,i]=t.a.split(":").map(Number);return n===s&&e>=i&&e<=+(t.b||t.a).split(":")[1]});var $l=[{k:"rizal",t:"Rizal Monument",p:"Manila, Philippines",h:12.7,w:7,s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Rizal_Monument",d:"Just under the height of the ark."},{k:"quezon",t:"Quezon Memorial Shrine",p:"Quezon City, Philippines",h:66,w:53,s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Quezon_Memorial_Shrine",d:"About half the length of the ark."},{k:"liberty",t:"Statue of Liberty",p:"New York, United States",h:93,w:97,s:"National Park Service",u:"https://www.nps.gov/stli/historyculture/statue-statistics.htm",d:"From the ground to the torch. Shorter than the ark on its end."},{k:"pyramid",t:"Great Pyramid",p:"Giza, Egypt",h:146.6,w:230,s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza",d:"Its height when it was built, a little more than the ark is long."},{k:"eiffel",t:"Eiffel Tower",p:"Paris, France",h:330,w:125,s:"toureiffel.paris",u:"https://www.toureiffel.paris/en/the-monument/key-figures",d:"More than twice the length of the ark."}],Zl=[{k:"bball",t:"Basketball court",p:"Full size",g:[15,28],n:["15 m wide","28 m long"],s:"FIBA",u:"https://venueguide.fiba.basketball/vanue-design",d:"The ark is one and a half courts wide and five courts long."},{k:"pitch",t:"Football field",p:"Soccer, FIFA size",g:[68,105],n:["68 m wide","105 m long"],s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Football_pitch",d:"Three arks side by side almost fill its width. The ark is longer."},{k:"jeep",t:"Jeepneys",p:"A 22-seat one, by the recommended size",g:[6.75,135],n:["12 across","20 end to end"],one:"1.85 m",s:"Transportation Science Society of the Philippines",u:"https://tssp.tripod.com/documents/17th_tssp/bacero.pdf",d:"Twelve fit side by side across the ark, and twenty end to end."},{k:"agustin",t:"San Agustin Church",p:"Manila, Philippines",g:[24.93,67.15],n:["24.9 m wide","67 m long"],s:"Wikipedia",u:"https://en.wikipedia.org/wiki/San_Agustin_Church_(Manila)",d:"A little wider than the ark, and about half as long."},{k:"rizal",t:"Rizal Monument",p:"Manila, Philippines",g:[7,7],n:["About 7 m wide"],s:"our measurement on OpenStreetMap",u:"https://www.openstreetmap.org/copyright",d:"Its base is about a third of the ark\u2019s width."},{k:"quezon",t:"Quezon Memorial Shrine",p:"Quezon City, Philippines",g:[53,45.9],n:["About 53 m a side"],s:"our measurement on OpenStreetMap",u:"https://www.openstreetmap.org/copyright",d:"Each side of its base is a little over twice the ark\u2019s width."},{k:"liberty",t:"Statue of Liberty",p:"New York, United States",g:[97,95],n:["Base about 97 m wide"],s:"our measurement on OpenStreetMap",u:"https://www.openstreetmap.org/copyright",d:"Its star-shaped base is about four arks wide."},{k:"pyramid",t:"Great Pyramid",p:"Giza, Egypt",g:[230.3,230.3],n:["230 m a side"],s:"Wikipedia",u:"https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza",d:"About ten arks side by side."},{k:"eiffel",t:"Eiffel Tower",p:"Paris, France",g:[125,125],n:["125 m a side"],s:"toureiffel.paris",u:"https://www.toureiffel.paris/en/the-monument/key-figures",d:"Five and a half arks side by side."}],Jl=22.86,np=137.16,ip=8,Zv=`uniform vec3 L,fogC,col; uniform float fogD,course; varying vec3 vP,vN,vC; float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
void main(){ vec3 n=normalize(vN),V=cameraPosition-vP; float ds=length(V); V/=ds; if(dot(n,V)<0.)n=-n; vec3 a=vC*col; if(course>0.){ float y=vP.y/course, r=floor(y); float x=(abs(n.x)>abs(n.z)?vP.z:vP.x)/course/1.7+r*.5; a*=.80+.30*hs(vec2(floor(x),r)); a*=1.-.35*smoothstep(.12,.0,fract(y))*smoothstep(900.*course/3.,60.*course,ds); }
  vec3 c=a*(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.25+mix(vec3(.30,.25,.19),vec3(.42,.52,.66),n.y*.5+.5)*.72); c=mix(c,fogC,1.-exp(-pow(ds*fogD,1.6))); gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Yl=class{constructor(e){this.V=e,this.g={},e.x.push(this)}mat(e,t=0,n=0){return new xt({side:wt,uniforms:{...this.V.u,col:{value:new Ge(...e)},course:{value:t}},vertexShader:`${n?"attribute vec4 color;":""} varying vec3 vP,vN,vC; void main(){ vC=${n?"color.rgb*color.rgb":"vec3(1.)"}; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:Zv})}box(e,t,n,i,r,a,o,l,c=0){let h=new it(new Xt(n,i,r),t);return h.position.set(a,o+i/2,l),h.rotation.y=c,e.add(h),h}taper(e,t,n,i,r,a,o=4,l=0,c=0,h=Math.PI/4){let d=new it(new Un(i/Math.SQRT2,n/Math.SQRT2,r,o,1).toNonIndexed(),t);return d.geometry.computeVertexNormals(),d.position.set(l,a+r/2,c),d.rotation.y=h,e.add(d),d}async stat(e){if(!this.S){let i=new Si;i.setMeshoptDecoder(await gr());let r=await i.parseAsync(await this.V.o.marks(),"");this.S={},r.scene.traverse(a=>{a.isMesh&&(this.S[a.name]=a)})}let t=this.S[e].clone(),n=new mt;return n.add(t),[n,t]}merge(e){let t=0;e=e.map(([l,c])=>[l.index?l.toNonIndexed():l,c]);for(let[l]of e)t+=l.attributes.position.count;let n=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*4),a=0;for(let[l,c]of e){let h=l.attributes.position.count;n.set(l.attributes.position.array,a*3),i.set(l.attributes.normal.array,a*3);for(let d=a;d<a+h;d++)r.set([Math.sqrt(c[0]),Math.sqrt(c[1]),Math.sqrt(c[2]),1],d*4);a+=h}let o=new ht;return o.setAttribute("position",new dt(n,3)),o.setAttribute("normal",new dt(i,3)),o.setAttribute("color",new dt(r,4)),new it(o,this.mat([1,1,1],0,1))}lens(e){let t=this.V,n=t.cam;n.zoom!==e&&(t.orb.r*=e/n.zoom,n.zoom=e,n.near=e>1?40:this.near,t.phm=e>1?.02:void 0,t.minr=void 0,n.updateProjectionMatrix())}async wide(e){let t=this.V,n=Zl.find(G=>G.k===e),i=await this.make(e);for(let G in this.g)this.g[G].visible=G===e;this.near??=t.cam.near,this.m=n,this.w=1,this.end=0,this.shape=t.shape;let r=t.m.root,[a,o]=n.g,l=np/2,c=e==="jeep",h=t.m.ground;h.parent!==t.scene&&t.scene.add(h),h.matrixAutoUpdate=!0,h.position.set(0,-.9,0),h.quaternion.identity(),h.scale.setScalar(3),h.updateMatrixWorld(!0),r.rotation.set(0,0,0),r.position.set(0,0,0),r.updateMatrixWorld(!0);let d=t.cv.clientWidth,f=t.cv.clientHeight,[u,g,x,m]=t.o.room?.()||[110,180,46,46],p=c?l+9:l,b=Math.max(np+(c?9:0),o),_=c?1.85:a,v=4,S;for(let G=0;G<4;G++)S=Math.min((d-x-m)/(_+v+Jl),(f-u-g)/b),v=c?2:16/S;let T=Jl/2+v;i.rotation.y=c?0:Math.PI/2,i.position.set(c?0:l-o/2,-.9,T+_/2),e==="quezon"&&(i.position.x=l-30.6),i.updateMatrixWorld(!0),this.x=i.position.x,this.lens(ip);let y=Math.max(1,1.25/Math.max(t.asp,.3)*.62),w=f/S/(2*Math.tan(21*Math.PI/180))*ip/y;t.minr=420/y,t.far=w*2.2,t.cam.far=w*y*3+1500,t.cam.updateProjectionMatrix(),t.fog=1e-7,Object.assign(t.orbT,{th:Math.PI/2,ph:.02,r:w});let C=(T+_-Jl/2)/2,R=x+(d-x-m)/2,I=u+(f-u-g)/2;t.orbT.t.set(p-b/2-(I-f/2)/S,3,C+(R-d/2)/S),Math.abs(Math.sin(t.orb.th)-1)>.02&&(t.orb.th=Math.PI/2+(t.orb.th-Math.PI/2)%(Math.PI*2));let D=Jl/2,z=c?p:l,k=9/S;if(this.dim=[{a:[l+(c?9:0)+k,D],b:[l+(c?9:0)+k,-D],t:"Ark",n:"22.9 m \xB7 50 cubits",at:"b"},{a:[-l,-D-k],b:[l,-D-k],n:"137 m \xB7 300 cubits",at:"r"}],c)this.dim.push({a:[l-135,T+_+k],b:[l,T+_+k],t:"Jeepneys",n:"12 across, 20 end to end",at:"l"});else{let G=l-(e==="quezon"?45.9:o);this.dim.push({a:[G-k,T+a],b:[G-k,T],t:n.t,n:n.n[0],at:"t"}),n.n[1]&&this.dim.push({a:[G,T+a+k],b:[l,T+a+k],n:n.n[1],at:"l"})}t.hills.forEach(G=>G.visible=!1),t.u.flat_.value=0,t.vis(),t.dirty=1}async make(e){if(this.g[e])return this.g[e];let t=new mt,n=i=>this.mat(i);if(this.g[e]=t,e==="rizal"){let i=this.mat([.5,.47,.43],.62),r=this.mat([1.5,1.5,1.5],0,1),a=n([.36,.33,.3]);for(let[l,c]of[[7,0],[6.4,.36],[5.8,.72]])this.taper(t,i,l*1.5307,l*1.5307,.38,c,8,0,0,Math.PI/8);this.taper(t,i,3.5,3.2,2.7,1.1),this.box(t,a,3.9,.25,3.9,0,3.8,0),this.taper(t,i,2.5,1.55,7.85,4.05),this.taper(t,i,1.55,.02,.8,11.9);for(let[l,c,h,d,f]of[[0,4.05,1.62,1.72,-Math.PI/2],[2.1,1.1,.6,.95,0],[2.15,1.1,-.6,.8,.2],[-2.1,1.1,.5,.85,Math.PI],[-2.15,1.1,-.5,.8,3.3]]){let[u,g]=await this.stat("rizal");g.material=r,u.scale.setScalar(d),u.position.set(l,c,h),u.rotation.y=f,t.add(u)}let o=n([.75,.62,.3]);for(let l=0;l<3;l++){let c=new it(new la(.16),o);c.position.set(0,9.3+l*.55,1.02-l*.06),t.add(c)}}if(e==="quezon"){let i=this.mat([.66,.63,.57],2.2),r=n([.34,.33,.31]),a=this.mat([1.2,1.2,1.2],0,1);for(let c=0;c<4;c++){let h=new it(new Un(30.6-c*.9,30.6-c*.9,.5,3),i);h.position.y=.25+c*.5,t.add(h)}let o=new it(new Un(22.5,23.5,6.4,3).toNonIndexed(),i);o.geometry.computeVertexNormals(),o.position.y=5.2,t.add(o);for(let c=0;c<3;c++){let h=c*2.0944,d=new mt;d.rotation.y=h,this.box(d,i,4.6,54,1.7,0,2,6.6),this.box(d,i,1.2,55,3.4,-1.9,2,5.6),this.box(d,i,1.2,55,3.4,1.9,2,5.6);for(let g=0;g<9;g++)this.box(d,r,2.4,2.6,.12,0,8+g*5,7.48);t.add(d);let[f,u]=await this.stat("angel");u.material=a,f.scale.setScalar(9/2.37),f.position.set(Math.sin(h)*5.2,57,Math.cos(h)*5.2),f.rotation.y=h-Math.PI/2,t.add(f)}let l=new it(new da(5,.5,8,40),r);l.rotation.x=Math.PI/2,l.position.y=55,t.add(l)}if(e==="liberty"){let i=this.mat([.56,.5,.43],1.5),r=this.mat([1.25,1.25,1.25],0,1),a=new $n;for(let d=0;d<22;d++){let f=d/22*6.2832,u=d&1?21:30;a[d?"lineTo":"moveTo"](Math.cos(f)*u,Math.sin(f)*u)}let o=new it(new er(a,{depth:9.5,bevelEnabled:!1}),i);o.rotation.x=-Math.PI/2,o.scale.set(1.632,1.632,1),t.add(o),this.taper(t,i,26,24,10,9.5),this.taper(t,i,19.5,13.8,23.5,19.5),this.box(t,i,15.6,1.2,15.6,0,30.6,0),this.box(t,i,15.4,1.6,15.4,0,43,0),this.taper(t,i,13.2,12.8,2.4,44.6);let l=n([.2,.18,.16]);for(let d=0;d<4;d++){let f=new mt;f.rotation.y=d*Math.PI/2;for(let u of[-3.4,0,3.4])this.box(f,l,1.8,6.6,.4,u,33.6,7.05);t.add(f)}let[c,h]=await this.stat("liberty");h.material=r,c.scale.setScalar(46.05/2.17),c.position.y=46.94,c.rotation.y=-Math.PI/2+.35,t.add(c)}if(e==="pyramid"){let i=this.mat([.66,.57,.43],3.2);this.taper(t,i,230.3,.1,146.6,0)}if(e==="eiffel"){let i=[],r=(x,m,p)=>{let b=new U().subVectors(m,x),_=b.length(),v=new Xt(p,_,p),S=new en().setFromUnitVectors(new U(0,1,0),b.normalize());v.applyQuaternion(S),v.translate((x.x+m.x)/2,(x.y+m.y)/2,(x.z+m.z)/2),i.push(v)},a=(x,m,p)=>new U(x,m,p),o=[0,14,28,42,57,72,87,101,115,135,155,176,197,218,239,258,276],l=x=>62.5*Math.exp(-x/86)+2.2*(1-x/330),c=x=>x<115?25-x*.135:l(x)*2;for(let x=0;x<o.length-1;x++){let m=o[x],p=o[x+1];if(m<115)for(let _ of[-1,1])for(let v of[-1,1]){let S=(y,w,C)=>a(_*(l(y)-w*c(y)),y,v*(l(y)-C*c(y))),T=[[0,0],[1,0],[1,1],[0,1]];for(let y=0;y<4;y++){let[w,C]=T[y],[R,I]=T[(y+1)%4];r(S(m,w,C),S(p,w,C),1.7),r(S(m,w,C),S(p,R,I),.9),r(S(m,R,I),S(p,w,C),.9),r(S(p,w,C),S(p,R,I),.9)}}else{let _=(S,T,y)=>a(T*l(S),S,y*l(S)),v=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let S=0;S<4;S++){let[T,y]=v[S],[w,C]=v[(S+1)%4];r(_(m,T,y),_(p,T,y),1.5),r(_(m,T,y),_(p,w,C),.75),r(_(m,w,C),_(p,T,y),.75),r(_(p,T,y),_(p,w,C),.8)}}}for(let[x,m,p]of[[55,5,4],[113,4.5,3],[274,5,3.2]]){let b=(l(x)+p)*2,_=new Xt(b,m,b);_.translate(0,x+m/2,0),i.push(_)}for(let x=0;x<4;x++)for(let m=0;m<14;m++){let p=m/14*Math.PI,b=(m+1)/14*Math.PI,_=37,v=S=>a(Math.cos(S)*_,12+Math.sin(S)*40,0).add(a(0,0,l(12+Math.sin(S)*40)-1)).applyAxisAngle(a(0,1,0),x*Math.PI/2);r(v(p),v(b),1.8)}r(a(0,279,0),a(0,300,0),5),r(a(0,300,0),a(0,330,0),1.5);let h=0;for(let x of i)h+=x.index.count;let d=new Float32Array(h*3),f=new Float32Array(h*3),u=0;for(let x of i){let m=x.toNonIndexed();d.set(m.attributes.position.array,u),f.set(m.attributes.normal.array,u),u+=m.attributes.position.array.length}let g=new ht;g.setAttribute("position",new dt(d,3)),g.setAttribute("normal",new dt(f,3)),t.add(new it(g,n([.3,.205,.14])))}if(e==="bball"||e==="pitch"){let i=[],r=e==="bball",[a,o]=r?[15,28]:[68,105],l=r?.12:.5,c=[.95,.95,.92],h=(u,g,x,m,p,b=.3)=>{let _=new Xt(g,.1,x);_.translate(m,b,p),i.push([_,u])},d=(u,g,x,m,p)=>{let b=new hs(u-l/2,u+l/2,48,1,g,x-g);b.rotateX(-Math.PI/2),b.translate(m,.36,p),i.push([b,c])},f=(u,g,x,m)=>{for(let p of[-1,1])h(c,u+l,l,x,m+p*g/2),h(c,l,g+l,x+p*u/2,m)};if(r){h([.22,.12,.06],a+2,o+2,0,0,.1),h([.46,.24,.1],a,o,0,0,.2);for(let u of[-1,1]){h([.34,.08,.05],4.9,5.8,0,u*(o/2-2.9),.24),f(4.9,5.8,0,u*(o/2-2.9)),d(1.8,0,Math.PI*2,0,u*(o/2-5.8)),d(6.75,u>0?.21:Math.PI+.21,u>0?Math.PI-.21:Math.PI*2-.21,0,u*(o/2-1.575));for(let g of[-6.6,6.6])h(c,l,3,g,u*(o/2-1.5));h([.95,.95,.95],1.8,.1,0,u*(o/2-1.2),3.2)}}else{for(let u=0;u<10;u++)h(u&1?[.075,.17,.045]:[.1,.215,.06],a+2,11.5,0,-51.75+u*11.5,.2);for(let u of[-1,1]){f(40.32,16.5,0,u*(o/2-8.25)),f(18.32,5.5,0,u*(o/2-2.75)),d(.35,0,Math.PI*2,0,u*(o/2-11));let g=Math.acos(5.5/9.15);d(9.15,u>0?Math.PI/2-g:Math.PI*1.5-g,u>0?Math.PI/2+g:Math.PI*1.5+g,0,u*(o/2-11))}}f(a,o,0,0),h(c,a,l,0,0),d(r?1.8:9.15,0,Math.PI*2,0,0),t.add(this.merge(i))}if(e==="jeep"){let i=[],r=[[.72,.12,.1],[.1,.28,.6],[.85,.62,.1],[.1,.45,.28],[.75,.75,.74],[.62,.28,.08]],a=(o,l,c,h)=>{let d=r[h%6],f=r[(h+2)%6],u=(g,x,m,p,b,_)=>{let v=new Xt(x,m,p);v.translate(b,_+m/2,0),v.rotateY(c),v.translate(o,0,l),i.push([v,g])};u(d,6.6,.75,1.75,0,.4),u([.09,.1,.11],4.6,.55,1.68,-.9,1.15),u(d,5,.2,1.78,-.85,1.7),u(f,4.7,.06,.5,-.85,1.9),u([.82,.82,.8],4.9,.1,.1,-.85,1.92),u(f,1.25,.22,1.1,2.55,1.15),u([.8,.8,.8],.15,.5,1.6,3.28,.45),u([.12,.13,.15],.12,.5,1.6,1.42,1.15);for(let[g]of[[-2.2],[2.3]])u([.05,.05,.05],.72,.72,1.8,g,0)};for(let o=0;o<20;o++)a(-64.125+o*6.75,0,0,o);for(let o=0;o<12;o++)a(68.58+2.2+3.375,-14.36-10.175+o*1.85,Math.PI,o+1);t.add(this.merge(i))}if(e==="agustin"){let i=[],r=[.42,.34,.25],a=[.27,.1,.06],o=24.93,l=67.15,c=(d,f,u,g,x,m,p)=>{let b=new Xt(f,u,g);b.translate(x,m+u/2,p),i.push([b,d])},h=(d,f,u,g,x)=>{let m=new $n;m.moveTo(-d,0),m.lineTo(d,0),m.lineTo(0,f);let p=new er(m,{depth:u,bevelEnabled:!1}).toNonIndexed();p.translate(0,g,x-u/2),i.push([p,a])};c(r,o,9,l,0,0,0),c(r,14,15,l-1,0,0,0),h(7.6,4.5,l-6,15,-2);for(let d of[-1,1])c(a,5,.3,l-5,d*9.6,9,-2);c(r,o,17,3.2,0,0,l/2-1.6),c(r,6.6,24,6.6,o/2-3.3,0,l/2-3.3),c(a,5.2,1.6,5.2,o/2-3.3,24,l/2-3.3),t.add(this.merge(i))}return t.traverse(i=>{i.frustumCulled=!1}),this.V.scene.add(t),t}async on(e,t){let n=this.V,i=$l.find(w=>w.k===e),r=await this.make(e);for(let w in this.g)this.g[w].visible=w===e;this.near??=n.cam.near,this.lens(1),this.w=0,this.info=[],this.m=i,this.end=t,this.shape=n.shape;let a=n.m.nav,o=68.58,l=Math.max(4,i.w*.06),c=n.m.root,h=n.m.ground;h.parent!==n.scene&&n.scene.add(h),h.matrixAutoUpdate=!0,h.position.set(0,-.9,0),h.quaternion.identity(),h.scale.setScalar(3),h.updateMatrixWorld(!0),n.cam.far=5e3,n.cam.updateProjectionMatrix(),c.rotation.set(0,0,t?Math.PI/2:0),c.position.set(0,t?o-.9:0,0),c.updateMatrixWorld(!0);let d=t?-(14.2+l+i.w/2):-(o+l+i.w/2);r.rotation.y=0,r.position.set(d,-.9,0),r.updateMatrixWorld(!0),this.x=d;let f=t?o*2:a.H+.9,u=t?-13.7:-o,g=t?.9:o,x=Math.max(f,i.h),m=!t&&i.h<30,p=d-i.w/2,b=m?d+i.w/2+30:g,_=b-p,v=Math.tan(21*Math.PI/180),S=n.asp<.8?n.cv.clientHeight<700?.42:.47:.62,T=Math.max(1,1.25/Math.max(n.asp,.3)*.62),y=Math.max(x/2/v/S,_/2/(v*n.asp)/.9)/T;n.far=1600,n.fog=Math.min(.0011,.1/(y*T)),Object.assign(n.orbT,{th:0,ph:1.545,r:y}),n.orbT.t.set((p+b)/2,x*.5-.9-x*(n.asp<.8?n.cv.clientHeight<700?.22:.16:0),0),this.info=[[i.h,d,i.t,i.h],[f-.9*(t?0:1),t?-6.4:m?b-12:0,"Ark",t?o*2:13.7]],n.hills.forEach((w,C)=>{w.visible=y*T<300||C===2&&y*T<700}),n.u.flat_.value=t?1:0,n.vis(),n.dirty=1}off(){let e=this.V;if(this.m){this.m=null,this.lens(1),this.w=0,e.minr=void 0,e.u.flat_.value=0,e.cam.far=1500,e.cam.updateProjectionMatrix();for(let t in this.g)this.g[t].visible=!1;e.far=e.fog=void 0;for(let t of Object.values(e.models))t.root.rotation.set(0,0,0),t.root.position.set(0,0,0),t.root.updateMatrixWorld(!0),t.root.add(t.ground),t.ground.scale.setScalar(1),t.ground.position.set(0,-.9,0),t.ground.quaternion.identity(),t.ground.updateMatrixWorld(!0);e.hills.forEach(t=>t.visible=!0),e.vis(),e.dirty=1}}vis(){let e=this.V;if(this.m){for(let t of Object.values(e.models))t.ground.visible=t===e.m;for(let t of e.m.list)["ramp","ground","scale"].includes(t.userData.part)&&t.userData.grp==="ext"&&(t.visible=!1);for(let t of e.m.life||[])t.visible=!1}}place(){if(!this.m)return;let e=this.V;if(this.w){let r=new U,a=e.cv.clientWidth,o=e.cv.clientHeight,l=c=>(r.set(c[0],-.6,c[1]).project(e.cam),[(r.x+1)/2*a,(1-r.y)/2*o]);return e.cam.updateMatrixWorld(),e.o.dims?.(this.dim.map(c=>({...c,a:l(c.a),b:l(c.b)})))}let t=new U,n=e.cv.clientWidth,i=e.cv.clientHeight;e.cam.updateMatrixWorld(),this.lab=this.info.map(([r,a,o,l])=>(t.set(a,r-.9,0).project(e.cam),[(t.x+1)/2*n,(1-t.y)/2*i,o,l])),this.edge=1e4,this.end&&(t.set(-13.7,40,0).project(e.cam),this.edge=(t.x+1)/2*n),e.o.labels?.(this.lab,this.edge)}};var Ql=class{constructor(e){this.V=e,this.is=!1,this.last=0,e.x.push(this)}async set(e){if(this.is=e,!e){this.c?.suspend();return}if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}this.c=new t,this.build(this.c),this.hide=()=>{document.hidden?this.c.suspend():this.is&&this.c.resume()},document.addEventListener("visibilitychange",this.hide)}await this.c.resume(),this.next=this.c.currentTime+1.5}dispose(){this.is=!1,this.hide&&document.removeEventListener("visibilitychange",this.hide),this.c?.close()}build(e){let t=e.sampleRate,n=this.out=e.createDynamicsCompressor();n.threshold.value=-14,n.connect(e.destination);let i=this.N=e.createBuffer(2,t*5,t);for(let c=0;c<2;c++){let h=i.getChannelData(c);for(let d=0;d<h.length;d++)h[d]=Math.random()*2-1;for(let d=0;d<2e3;d++){let f=d/2e3;h[d]=h[d]*f+h[h.length-2e3+d]*(1-f)}}let r=(c,h,d=.7)=>{let f=e.createBiquadFilter();return f.type=c,f.frequency.value=h,f.Q.value=d,f},a=(c,h=1)=>{let d=e.createBufferSource();d.buffer=i,d.loop=!0,d.loopEnd=i.duration-.05,d.playbackRate.value=h;let f=e.createGain();f.gain.value=0;let u=d;for(let g of c)u.connect(g),u=g;return u.connect(f),f.connect(n),d.start(0,Math.random()*3),f};this.F=r,this.b={hiss:a([r("highpass",1300),r("lowpass",7800)]),pour:a([r("bandpass",520,.5)],.8),sea:a([r("lowpass",420),r("highpass",60)],.55),wind:a([r("bandpass",340,1.1)],.6),hold:a([r("lowpass",150)],.5)},this.cr=[0,1,2,3].map(c=>{let h=1.1+c*.35,d=e.createBuffer(1,t*(h+.3),t),f=d.getChannelData(0),u=.02,g=[310+c*46,545+c*71,930+c*60,1480];for(;u<h;){let x=u/h,m=Math.sin(Math.PI*x)**.7*(.55+.45*Math.random()),p=u*t|0,b=1+.16*Math.sin(x*5+c);for(let _=0;_<t*.045&&p+_<f.length;_++){let v=_/t,S=0;g.forEach((T,y)=>{S+=Math.sin(6.283*T*b*v)*Math.exp(-v*(70+y*55))/(1+y*.8)}),f[p+_]+=S*m*.35}u+=.009+.016*(.5+.5*Math.sin(x*7+c*2))*(.85+.3*Math.random())}return d});let o=(c,h)=>[0,1,2,3].map(d=>{let f=e.createBuffer(1,t*c,t),u=f.getChannelData(0),g=0,x=0;for(let m=0;m<u.length;m++){let p=m/t,b=Math.random()*2-1;g+=(b-g)*.22,x+=(b-x)*.05,u[m]=h(p,b,g,x,d)}return f}),l={};this.st={wood:o(.26,(c,h,d,f,u)=>{let g=1+u*.05,x=(m,p)=>m<0?0:(Math.sin(6.283*98*g*m)*Math.exp(-m*26)*.6+Math.sin(6.283*205*g*m)*Math.exp(-m*34)*.55+Math.sin(6.283*430*g*m)*Math.exp(-m*48)*.42+Math.sin(6.283*690*g*m)*Math.exp(-m*70)*.2)*p+d*Math.exp(-m*80)*1.1*p;return x(c,.8)+x(c-.072,.42)}),straw:o(.3,(c,h,d,f,u)=>{let g=Math.min(1,c*40)*Math.exp(-c*13),x=l[u]=Math.random()<.012?1:(l[u]||0)*.985;return(h-d)*g*(.1+.34*x)+f*Math.exp(-c*22)*.7}),earth:o(.24,(c,h,d,f,u)=>{let g=Math.min(1,c*120)*Math.exp(-c*24),x=l[u+4]=Math.random()<.02?1:(l[u+4]||0)*.96;return f*g*2.2+(d-f)*g*(.22+.5*x)+Math.sin(6.283*74*c)*Math.exp(-c*40)*.35})}}play(e,t,n=1,i=0,r){let a=this.c,o=a.createBufferSource(),l=a.createGain();o.buffer=e,o.playbackRate.value=n,l.gain.value=t,o.connect(l);let c=l;if(a.createStereoPanner&&i){let h=a.createStereoPanner();h.pan.value=i,l.connect(h),c=h}c.connect(r||this.out),o.start()}fx(e,t=.2,n=0){let i=this.c,r=i.sampleRate;if(!i)return;let a=(this.fxb||={})[e]||=(()=>{let o={sheep:.75,goat:.6,ox:1.7,donkey:.9,dove:1.3,step:.26,slam:2.2,burst:3.6}[e],l=i.createBuffer(1,r*o|0,r),c=l.getChannelData(0),h=0,d=0,f=0,u=0,g=0,x=0,m=0,p=v=>(h+=v/r,h-=Math.floor(h),h*2-1),b=(v,S,T,y)=>{let w=Math.exp(-Math.PI*S/T/r),C=2*w*Math.cos(6.283*S/r);if(y){let I=v+C*u-w*w*g;return g=u,u=I,I*(1-w)}let R=v+C*d-w*w*f;return f=d,d=R,R*(1-w)},_=0;for(let v=0;v<c.length;v++){let S=v/r,T=S/o,y=Math.random()*2-1;x+=(y-x)*.05,m+=(x-m)*.02;let w=0;if(e==="sheep"||e==="goat"){let C=(e==="sheep"?330:440)*(1-.12*T+.03*Math.sin(S*6.283*7.5)),R=Math.min(1,S*22)*Math.min(1,(o-S)*7)*(.62+.38*Math.sin(S*6.283*(e==="sheep"?8.5:11))),I=p(C)+y*.06;w=(b(I,760,5)+.6*b(I,1750,7,1))*R}else if(e==="ox"){let C=98+34*Math.sin(Math.PI*Math.min(1,T*1.15)),R=Math.min(1,S*6)*Math.min(1,(o-S)*3),I=p(C)+y*.03;w=(b(I,300,4)+.4*b(I,720,6,1))*R}else if(e==="donkey"){let C=T<.45,R=C?520-120*T:250-40*T,I=Math.min(1,S*25)*Math.min(1,(o-S)*8)*(C?.55:1),D=p(R)+y*.2;w=(b(D,900,4)+.5*b(D,1500,6,1))*I}else if(e==="dove"){let C=Math.exp(-(((S-.22)/.09)**2))*.7+Math.exp(-(((S-.7)/.2)**2)),R=430+26*Math.sin(S*6.283*1.1);h+=R/r,w=Math.sin(h*6.283)*C*(.85+.15*Math.sin(S*6.283*24))}else if(e==="step")w=Math.sin(6.283*98*S)*Math.exp(-S*26)*.7+Math.sin(6.283*205*S)*Math.exp(-S*34)*.5+x*3*Math.exp(-S*60);else if(e==="slam")w=Math.sin(6.283*(52-8*Math.min(1,S))*S)*Math.exp(-S*3.2)+(Math.sin(6.283*121*S)*.5+Math.sin(6.283*233*S)*.28)*Math.exp(-S*9)+x*4*Math.exp(-S*14)+m*5*Math.exp(-S*2.4);else{let C=Math.min(1,S*1.6)*Math.min(1,(o-S)*.7);w=(m*9+(x-m)*1.3)*C}c[v]=w,_=Math.max(_,Math.abs(w))}for(let v=0;v<c.length;v++)c[v]*=.9/_;return l})();this.play(a,t,/slam|burst|step/.test(e)?.95+Math.random()*.1:.88+Math.random()*.24,n)}floor(){let e=this.V,t=e.w,n=e.m.nav;if(e.outside)return t.z>n.GR+.06?"wood":"earth";let i=Math.abs(t.y),r=e.m.more?.rooms[t.d];return i>3.75&&r?.some(a=>(a[3]==="s"||a[3]==="p")&&a[2]===Math.sign(t.y)&&t.x>a[0]&&t.x<a[1])?"straw":"wood"}step(){let e=this.V;if(!this.is||!this.c||!e.m)return;let t=this.c,n=t.currentTime;if(this.film){for(let l in this.film)this.b[l].gain.setTargetAtTime(Math.max(0,this.film[l]*(l==="sea"||l==="wind"?.78+.22*Math.sin(n*(l==="sea"?.75:.43)):1)),n,.35);this.next=n+2;return}let i=e.story?.s,r=e.mode==="walk",a=r&&!e.outside,o=i?{hiss:(i.rain||0)*.3,pour:(i.rain||0)*.34,sea:i.sea?.1+.34*Math.min(1,i.sea):i.rain?.1:0,wind:i.mount?.16:i.storm>.4?.12:.05,hold:0}:{hiss:0,pour:0,sea:0,wind:a?0:.07,hold:a?.2:0};for(let l in o){let c=o[l];(l==="sea"||l==="wind")&&(c*=.72+.28*Math.sin(n*(l==="sea"?.75:.43))+.12*Math.sin(n*1.9)),this.b[l].gain.setTargetAtTime(Math.max(0,c),n,.5)}if(n>this.next){let l=i?.sea&&!i.mount;(a||l)&&this.play(this.cr[Math.random()*4|0],l?.3:.2+Math.random()*.1,.72+Math.random()*.4,Math.random()*1.4-.7),this.next=n+(l?1.6+Math.random()*3:4+Math.random()*7)}if(r&&e.pv!=="top"){let l=Math.floor((e.moved||0)*4.4/Math.PI),c=Math.min(1,Math.hypot(e.vf||0,e.vs||0));if(l!==this.last&&(this.last=l,c>.08)){let h=this.floor(),d=this.st[h];this.foot=h,this.play(d[Math.random()*4|0],{wood:.5,straw:1.5,earth:1.05}[h]*(.45+.55*c),.93+Math.random()*.14,l&1?.12:-.12)}}}};var Qv={1:[[4.22,6.22,9.42,12.68],"Then the LORD said to Noah,|\u201CGo into the ark, you and all your family,|because I have found you righteous in this generation."],2:[[13.54,18.35,20.3,25.16],"You are to take with you seven pairs of every kind of clean animal,|a male and its mate;|a pair of every kind of unclean animal, a male and its mate;"],3:[[25.72,31.16,34.28],"and seven pairs of every kind of bird of the air, male and female,|to preserve their offspring on the face of all the earth."],4:[[35.34,39,41.84,44.28,46.48],"For seven days from now I will send rain on the earth|for forty days and forty nights,|and I will wipe from the face of the earth|every living thing I have made.\u201D"],11:[[83.39,86.01,89.03,92.35,94.57],"In the six hundredth year of Noah\u2019s life,|on the seventeenth day of the second month,|all the fountains of the great deep burst forth,|and the floodgates of the heavens were opened."],12:[[95.41,97.47,99.79],"And the rain fell upon the earth|for forty days and forty nights."],13:[[100.93,104.05,107.49,110.63],"On that very day Noah entered the ark,|along with his sons Shem, Ham, and Japheth,|and his wife, and the three wives of his sons\u2014"],14:[[111.43,115.05,118.09],"they and every kind of wild animal, livestock,|crawling creature, bird, and winged creature."],15:[[119.23,121.43,125.02],"They came to Noah to enter the ark,|two by two of every creature with the breath of life."],16:[[125.41,129.45,132.05,134.03],"And they entered, the male and female of every living thing,|as God had commanded Noah.|Then the LORD shut him in."],17:[[135.63,139.13,142.53],"For forty days the flood kept coming on the earth,|and the waters rose and lifted the ark high above the earth."],18:[[143.61,148.33,150.91],"So the waters continued to surge and rise greatly on the earth,|and the ark floated on the surface of the waters."],19:[[152.13,155.89,159.43],"Finally, the waters completely inundated the earth,|so that all the high mountains under all the heavens were covered."],20:[[160.99,163.77,165.63],"The waters rose and covered the mountaintops|to a depth of fifteen cubits."],21:[[166.71,170.59,172.73,177.13],"And every living thing that moved upon the earth perished\u2014|birds, livestock, animals,|every creature that swarms upon the earth, and all mankind."],22:[[178.09,180.39,183.97],"Of all that was on dry land,|everything that had the breath of life in its nostrils died."],23:[[184.95,188.85,193.17,195.57,199.23],"And every living thing on the face of the earth was destroyed\u2014|man and livestock, crawling creatures and birds of the air;|they were blotted out from the earth,|and only Noah and those with him in the ark remained."],24:[[200.31,204.27],"And the waters prevailed upon the earth for 150 days."]};var sp=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),Vi=(s,e,t)=>s+(e-s)*t,Wi=(s,e,t)=>sp((s-e)/(t-e)),ey=s=>s<.12?s*s/(2*.12)/(1-.12):s>1-.12?1-(1-s)**2/(2*.12)/(1-.12):(s-.12/2)/(1-.12),ty=[{n:"God speaks to Noah",gap:3.7,k:"seven",v:[1],a:[.25,1.5,8.9,8.2,.72,31.2],b:[.12,1.53,6.6,7.9,.75,31.8],noah:1,d:{storm:[.1,.16]},m:{wind:.1},an:.2},{k:"seven",v:[2,3],a:[.5,1.26,21,2.6,.1,33.5],b:[.3,1.33,17,9.4,.1,31.6],d:{storm:[.16,.26]},m:{wind:.1},an:1},{k:"build",v:[4],a:[.92,1.45,118,4,3,0],b:[.8,1.47,104,4,4,0],d:{storm:[.22,.62]},m:{wind:.2}},{n:"The flood begins",gap:2.6,k:"rain",v:[11],a:[1.12,1.45,132,3,6,0],b:[.98,1.46,112,3,6,0],jets:[.5,.66],d:{storm:[.62,1],rain:s=>Wi(s,.74,.95)},m:{wind:.26}},{k:"rain",v:[12],a:[.46,1.42,52,1,3,16],b:[.4,1.44,44,1,3.4,15],jets:[-1,0],d:{storm:[1,1],rain:[1,1]},m:{wind:.2}},{n:"On that very day",gap:1,k:"day",v:[13],a:[.36,1.36,27,-.4,2.4,20],b:[.26,1.42,19,-.1,4.2,16],fam:1,d:{storm:[.9,.9],rain:[.8,.8]},m:{wind:.14},an:.2},{k:"come",v:[14,15],a:[.42,1.33,44,-2,1,22],b:[.24,1.39,31,-.8,2.8,18],d:{storm:[.9,.92],rain:[.8,.85]},m:{wind:.14},an:1},{n:"The LORD shuts the door",gap:1,k:"shut",v:[16],a:[.34,1.42,29,0,4.4,11],b:[.12,1.5,17,0,6.2,11.6],door:[.66,.9],d:{storm:[.92,.95],rain:[.85,.9],water:[-.86,-.7]},m:{wind:.14}},{n:"The ark is lifted",gap:1,k:"lift",v:[17],a:[.92,1.44,122,4,4,0],b:[1.08,1.41,138,4,3,0],d:{storm:[1,1],rain:[1,1],water:s=>Vi(-.7,6.2,Wi(s,0,.62)),land:s=>14*Wi(s,.5,1),sea:s=>.25+.75*Wi(s,.3,1)},m:{wind:.18}},{k:"lift",v:[18],a:[.36,1.53,60,12,7,6],b:[.6,1.5,74,8,7,4],d:{storm:[1,1],rain:[1,.9],water:[6.2,6.2],land:[18,26],sea:[1.15,1.25]},m:{wind:.22}},{n:"The mountains are covered",gap:1,k:"cover",v:[19,20],a:[.62,1.45,176,0,10,0],b:[.86,1.4,206,0,4,0],d:{storm:[.42,.66],rain:[.42,.5],water:[6.2,6.2],land:s=>Vi(16,124,Wi(s,.02,.84)),sea:[1.1,1]},m:{wind:.24}},{n:"Only those in the ark remain",gap:1.2,k:"left",v:[21,22],a:[-1.05,1.24,230,0,0,0],b:[-.86,1.14,330,0,0,0],d:{storm:[.8,.74],rain:[.5,.3],water:[6.2,6.2],land:[150,150],sea:[1,.8]},m:{wind:.2}},{k:"left",v:["23a"],a:[2.32,1.5,60,0,9,210],b:[2.1,1.47,60,0,11,210],d:{storm:[.78,.72],rain:[.32,.15],water:[6.2,6.2],land:[150,150],sea:[.8,.7]},m:{wind:.18}},{in:[2,[-9.6,.5,3.2,-.05],[-12.6,.1,3.12,-.06]],v:["23b"],m:{hold:.22},d:{},an:.35},{k:"left",v:[24],tail:4,a:[.94,1.42,150,2,6,0],b:[1.02,1.34,215,2,4,0],d:{storm:[.55,.42],rain:[0,0],water:[6.2,6.2],land:[150,150],sea:[.7,.5]},m:{wind:.14}}],xd={from:6.22,to:46.48,nudge:{S:[0,0],G:[0,0]}},ny="S",Ti=[],Ei=[],Hn=[],Hi=.6;{let s=null;for(let e of ty){let t={...e,t0:Hi},n=1;e.n&&(Hi+=e.gap??1.2,s=null);for(let i of e.v){let r=parseInt(i),a=String(i).slice(String(r).length),[o,l]=Qv[r],c=l.split("|"),h=null;c.forEach((d,f)=>{if(a==="a"&&f>2||a==="b"&&f<3)return;let u=r<=4&&!(r===1&&!f)?"G":"N",g=o[f],x=r===1&&!f?5.56:o[f+1];s?.who!==u&&(s&&(Hi=s.t1+.12),s={who:u,a0:g-.12,t0:Hi},Hn.push(s));let m=s.t0+g-s.a0;n&&!e.n&&(t.t0=Math.max(Ei.at(-1).c1+.05,m-.3),Ei.at(-1).t1=t.t0),n=0,h?.who!==u&&(h={v:r,who:u,t0:m,c:[]},Ti.push(h)),h.c.push({t:m,s:d}),h.t1=m+x-g,t.c1=h.t1,s.a1=x+.2,s.t1=s.t0+s.a1-s.a0,Hi=s.t1})}Hi+=e.tail??0,t.t1=Hi,Ei.push(t)}}var Pn=Hi,Ms=Ei.map((s,e)=>s.n?{n:s.n,t:s.t0}:0).filter(Boolean);var vd=class{constructor(e){this.url=e,this.el={},this.now=null}wake(e){for(let t of new Set(e)){let n=this.el[t];(!n||n.a.error)&&(n=this.el[t]=this.make(t)),this.now?.p!==n&&(n.a.muted=!0,this.go(n))}}make(e){let t=new Audio,n={a:t,hold:null,sk:0,w0:performance.now(),stops:0};return t.preload="auto",t.addEventListener("loadedmetadata",()=>{n.got??=performance.now()-n.w0}),t.addEventListener("waiting",()=>{this.now?.p===n&&this.now.on&&n.stops++}),t.src=this.url(e),n}go(e){e.pl=performance.now(),e.a.play().then(()=>{e.no=0},t=>{t?.name==="NotAllowedError"&&(e.no=1)})}len(e){let t=this.el[e]?.a.duration;return t>0&&t<1e5?t:0}ahead(e){let t=this.el[e]?.a;if(!t)return 0;for(let n=0;n<t.buffered.length;n++)if(t.buffered.start(n)<=t.currentTime+.2&&t.buffered.end(n)>t.currentTime)return t.buffered.end(n)-t.currentTime;return 0}near(e,t){let n=this.el[e]?.a;return!!n&&!n.error&&!n.seeking&&n.readyState>=3&&Math.abs(n.currentTime-t)<.6}aim(e,t){let n=this.el[e];!n||this.now?.p===n||n.hold!==null&&Math.abs(n.hold-t)<.05||(n.hold=t,n.sk=0)}tick(){let e=performance.now();for(let t in this.el){let n=this.el[t],i=n.a;if(this.now?.p===n||i.error)continue;if(n.hold===null){!i.paused&&i.currentTime>.05&&i.pause();continue}if(i.readyState<1||i.seeking)continue;let r=n.hold-i.currentTime;if(r<.06&&r>-.6){if(i.paused||i.pause(),r<-.1)try{i.currentTime=n.hold}catch{}}else if(r>0&&r<=(n.sk?2.5:9)&&!(this.solo&&this.now)&&!(r>.8&&(this.now?.on||this.hurry)&&this.ahead(t)>r+3))i.paused&&e-n.pl>1e3&&this.go(n);else if(!n.sk||e-n.sk>6e3){n.sk=e,i.pause();try{i.currentTime=n.hold}catch{}}}}to(e,t){let n=this.el[e];if(this.rest(),!n)return;let i=n.a,r=t-i.currentTime,a=this.now={p:n,a:i,t,l:-1,w:performance.now(),h:0,tries:0};n.hold=null,!i.seeking&&r<.1&&r>-.6&&i.readyState>=1?i.muted=!1:(i.muted=!0,r>0&&r<3||this.jump()),i.paused&&this.go(n)}jump(){let e=this.now;if(e.h=performance.now(),e.l=-1,e.a.readyState>=1){e.tries++;try{e.a.currentTime=Math.max(0,e.t-.05)}catch{}}}at(){let e=this.now,t=performance.now();if(!e)return null;let n=e.a,i=n.currentTime;if(n.error||e.p.no)return-1;if(n.ended)return 1e6;if(!e.on&&(n.paused&&t-e.p.pl>1e3&&this.go(e.p),n.seeking||n.readyState<1||(i>=e.t-.65&&i<e.t+2.5?(e.l>=0&&i>e.l+.02&&i>=e.t-.1&&(e.on=1,e.m=t,e.r=0,e.p.heard??=t-e.p.w0,n.muted=!1),(e.l<0||!e.on)&&(e.l=e.l<0?i:e.l)):!(i<e.t&&e.t-i<3)&&e.tries<4&&t-e.h>2500&&this.jump(),!e.on)))return null;if(n.paused)return this.solo=1,t-e.p.pl<400?i:++e.r>4?-2:(n.muted=!1,this.go(e.p),null);if(i!==e.k)e.k=i,e.m=t,e.r=0;else if(t-e.m>500)return null;return i}rest(){this.now&&(this.now.a.pause(),this.now.a.muted=!0,this.now=null)}stop(){this.rest();for(let e in this.el)this.el[e].a.pause()}tell(e){let t=this.el[e];if(!t)return"not asked to read.";let n=t.a,i=r=>(r/1e3).toFixed(1).replace(".0","")+" seconds";return n.error?n.error.code===2?"the connection broke while it was loading.":n.error.code===3?"the phone couldn\u2019t play the file.":"the site didn\u2019t give the file.":t.heard?`read, after ${i(t.heard)}${t.stops?`. It stopped to load ${t.stops===1?"once":t.stops+" times"}`:""}.`:t.no?"the phone didn\u2019t let the sound start.":t.got?`the file came after ${i(t.got)}, ${this.ahead(e)>6?"but the phone didn\u2019t start it in time.":"but not enough of it in time."}`:`nothing came in ${i(performance.now()-t.w0)}.`}drop(){this.now=null;for(let e in this.el){let t=this.el[e].a;t.pause(),t.removeAttribute("src"),t.load()}this.el={}}},ec=class{constructor(e,t,n){this.V=e,this.h=t,this.T=0,this.on=0,this.play=0,this.voice=n?1:0,this.rd=n?new vd(n):null,this.god=ny,this.nudge=JSON.parse(JSON.stringify(xd.nudge)),this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,e.x.push(this)}open(e=0){this.keep={mode:this.V.mode},this.on=1,this.T=e,this.i=-1,this.l=-1,this.V.pv="first",this.shot(1),this.V.dirty=1}close(){if(this.on){this.pause(),this.on=0,this.rd?.drop(),this.day();for(let e of this.V.story.fams||[])e.visible=!1;this.V.vis(),this.V.lift=0,this.V.sound.film=null,this.jets&&(this.jets.visible=!1),this.l=-1}}start(){this.T>=Pn-.1&&(this.T=0),this.play=1,this.now=0,this.sub=0,this.fresh(),this.V.dirty=1}pause(){this.play=0,this.rd&&(this.notes(),this.rd.stop()),this.bk=null,this.h.wait?.(0)}fresh(){this.bk=this.late=null,this.wt=0,this.play&&this.voice&&(this.rd.wake(["H",this.god]),this.prime())}who(e){return e.who==="N"||this.sub?"H":this.god}sized(e){let t=this.who(e);return t==="H"||this.rd.len(t)&&this.rd.len("H")}src(e){let t=this.who(e);if(t==="H")return["H",e.a0,e.a1,1];let n=this.sized(e)?this.rd.len(t)/this.rd.len("H"):1,i=this.nudge[t],r=xd.from*n+i[0]-.12,a=xd.to*n+i[1]+.25;return[t,r,a,(a-r)/(e.a1-e.a0)]}spot(e,t){let[n,i,,r]=this.src(e);return[n,i+(Math.max(t,e.t0)-e.t0)*r]}prime(){let e={};for(let t of Hn){if(t.t1<this.T+.01)continue;let n=this.who(t);e[n]||(e[n]=1,!(t===this.bk||!this.sized(t))&&(n==="H"&&this.bk&&this.who(this.bk)!=="H"&&!this.sure||this.rd.aim(...this.spot(t,this.T))))}}notes(){!this.rd||!Object.keys(this.rd.el).length||(this.said=Object.keys(this.rd.el).map(e=>[e,this.rd.tell(e)]),this.sub&&this.rd.el.H?.heard&&this.god!=="H"&&this.said.push(["","The second reader was late, so Hays read God\u2019s words."]))}seek(e){let t=this.play;this.rd?.rest(),this.bk=null,this.sub=0;let n=0;Ti.forEach((r,a)=>{Math.abs(r.t0-e)<Math.abs(Ti[n].t0-e)&&(n=a)});let i=Ei.find(r=>Math.abs(r.t0-e)<1.5);this.T=e<2?0:i?i.t0:Ti[n].t0-.05,this.fresh(),this.l=-1,this.shot(1),this.h.time(this.T),this.V.dirty=1,t||this.words()}skip(e){let t=e>0?Ti.find(n=>n.t0>this.T+.3):[...Ti].reverse().find(n=>n.t0<this.T-1.2);this.seek(t?t.t0:e>0?Pn-1:0)}setVoice(e){this.voice=e&&this.rd?1:0,this.rd?.stop(),this.h.wait?.(0),this.fresh()}shot(e){let t=Ei.findIndex(r=>this.T<r.t1),n=Ei[t<0?Ei.length-1:t];if(n===this.s&&!e)return n;let i=this.V;return this.s=n,this.i=t,i.eo=i.ei=void 0,this.day(),n.in?(i.story.off(),i.pv="first",i.go(n.in[0],...n.in[1]),i.ex=1,this.home()):(i.mode!=="story"&&i.setMode("story"),i.story.on(n.k,1),i.far=500),i.ex=1,n}words(){let e=Ti.find(n=>this.T>=n.t0-.06&&this.T<n.t1+.3);if(!e)return this.h.caption("",null);let t=e.c[0];for(let n of e.c)this.T>=n.t-.06&&(t=n);this.h.caption(t.s,e)}step(e){if(!this.on)return;let t=this.V,n=performance.now();this.fake||(e=Math.min(.5,(n-(this.now||n))/1e3),this.now=n),this.play&&(this.voice?this.speak(e):this.T+=e,this.T>=Pn&&(this.T=Pn,this.play=0,this.notes(),this.rd?.stop(),this.h.end()));let i=this.shot(),r=Math.max(0,Math.min(1,(this.T-i.t0)/(i.t1-i.t0))),a=this.still?.55:ey(r);this.h.time(this.T),this.words(),t.dirty=1;let o=Math.min((this.T-i.t0)/(i.n?.9:.35),(i.t1-this.T)/(i.tail?2.6:.4));if(this.h.fade(1-sp(o)),this.h.part(i.n&&this.T-i.t0<Math.min(4,(i.gap??1.2)+1.6)?i.n:""),i.in){let[,l,c]=i.in,h=t.w;h.x=Vi(l[0],c[0],a),h.y=Vi(l[1],c[1],a),h.yaw=Vi(l[2],c[2],a),h.pit=Vi(l[3],c[3],a),t.lift=t.cv.clientHeight*.05}else{let l=t.orb,c=i.a.map((f,u)=>Vi(f,i.b[u],a)),h=t.asp>1.1?.8:1;l.th=c[0],l.ph=c[1],l.r=c[2]*h,l.t.set(c[3],c[4],c[5]),Object.assign(t.orbT,{th:l.th,ph:l.ph,r:l.r}),t.orbT.t.copy(l.t),t.lift=t.cv.clientHeight*.1;let d=t.story.v;for(let f in i.d){let u=i.d[f];d[f]=typeof u=="function"?u(r):Vi(u[0],u[1],r)}d.door=i.door?Wi(r,...i.door):t.story.s.door,i.fam&&this.walk(r*(i.t1-i.t0)),t.story.herd?.forEach(f=>f.visible=!!t.story.s.herd&&!i.noah),i.noah&&this.stand(r),this.water(i,r),t.story.apply()}this.mixer(i,r,e)}speak(e){let t=this.rd,n=Hn.find(h=>this.T>=h.t0-.001&&this.T<h.t1-.001);if(this.prime(),t.tick(),this.late){let h=this.late;if(h.t0&&this.T>=h.t0-.04&&this.T<h.t0+.3&&t.near("H",h.at)){this.late=null,this.bk=h.b,this.wt=0,t.to("H",h.at),this.T=h.t0,this.h.late?.(0);return}if(!h.t0||this.T>h.t0){let d=Ti.find(f=>f.t0>this.T+4);d?(h.b=Hn.find(f=>d.t0>=f.t0-.001&&d.t0<f.t1),h.t0=d.t0,h.at=this.spot(h.b,d.t0)[1]):h.t0=1e9}h.at&&t.aim("H",h.at),(t.el.H?.a.error||t.el.H?.no)&&this.lose(),this.T+=e;return}if(!n){let h=Hn.find(d=>d.t0>this.T);this.T=h?Math.min(h.t0,this.T+e):this.T+e;return}let i=this.who(n)!=="H",r=h=>{let[d,f]=this.spot(h,this.T);return this.sized(h)&&t.near(d,f)&&t.ahead(d)>3};if(n===Hn[0]&&this.bk!==n&&this.T<n.t0+.05){let h=Hn[1];if(this.wt<5&&!(r(n)&&(this.who(h)==="H"||r(h)||t.el[this.god]?.a.error||t.el[this.god]?.no))&&!t.el.H?.a.error&&!t.el.H?.no){this.wt+=e,t.hurry=1,this.wt>.8&&this.h.wait?.(1);return}if(t.hurry=0,this.h.wait?.(0),this.wt>=5&&!t.near("H",this.spot(n,this.T)[1])&&!t.el.H?.a.error&&!t.el.H?.no)return this.slow()}if(this.bk!==n){let h=this.T>n.t0+.5;if(i){let d=this.who(n);if(!r(n)){this.wt+=e,t.el[d]?.a.error||t.el[d]?.no||this.wt>(h?8:1)?(this.sub=1,this.wt=0):this.wt>1.2&&this.h.wait?.(1);return}}this.bk=n,this.wt=0,this.sure=0,this.sp=0,t.to(...this.spot(n,this.T))}let[,a,o,l]=this.src(n),c=t.at();if(c===null)this.wt+=e,this.wt>1.2&&this.h.wait?.(1),this.wt>(i?2.5:5)&&(this.wt=0,this.bk=null,t.rest(),i?this.sub=1:this.slow());else if(c===-2)this.pause(),this.h.stopped?.();else if(c<0)this.bk=null,this.wt=0,i?(this.sub=1,t.rest()):this.lose();else if(this.wt=0,this.h.wait?.(0),i&&!this.sure&&(this.sp+=e)>6&&t.ahead(this.god)>8&&(this.sure=1),c>=o){this.T=n.t1;let h=Hn[Hn.indexOf(n)+1];this.bk=null,t.rest(),h&&h.t0-n.t1<.02&&this.who(h)==="H"&&this.sized(h)&&t.aim(...this.spot(h,h.t0))}else{let h=n.t0+(c-a)/l;this.T+=e,this.T+=Math.abs(h-this.T)>.4?h-this.T:(h-this.T)*Math.min(1,e*5),this.T=Math.max(n.t0,Math.min(n.t1-.002,this.T))}}slow(){this.wt=0,this.bk=null,this.rd.rest(),this.sub=1,this.late={},this.notes(),this.h.wait?.(0),this.h.late?.(1)}lose(){this.notes(),this.rd.stop(),this.voice=0,this.late=null,this.h.wait?.(0),this.h.novoice?.()}day(){for(let e of this.V.story.fams||[]){let t=e.geometry.attributes.iD;for(let n=0;n<e.count;n++)t.array.set([1,1,0,0],n*4);t.needsUpdate=!0}}home(){let e=this.V,t=e.story,n=e.m.nav.F[2],i={noah:[[-18.6,.15,.05]],nwife:[[-18.9,-.75,.2]],shem:[[-19.5,1.25,-.25]],swife:[[-20.3,1.95,-.35]],ham:[[-19.9,-1.75,.3]],hwife:[[-20.7,-2.3,.4]],japheth:[[-20.6,.55,-.1]],jwife:[[-20.9,-.55,.1]]};for(let r of e.m.life||[])r.userData.who&&(r.visible=!1);for(let r of t.fams||[]){let a=r.geometry.attributes.iD;for(let o=0;o<r.count;o++)a.array.set([.17,0,0,0],o*4);a.needsUpdate=!0,t.L.set(r,r.userData.n,si[r.userData.n].map(o=>[i[o][0][0],i[o][0][1],n,i[o][0][2],1,1])),r.visible=!0}}stand(e){let t=this.V.story;for(let n of t.fams||[])n.userData.n==="noah"&&t.L.set(n,"noah",[[7.9,-32.4,-.88,-1.32+.1*Math.sin(e*3),1,1,0,0]])}walk(e){let t=this.V,n=t.story,i=t.m.nav.out,r=t.m.nav.HB;if(!n.fams)return;let a={noah:[[0,-1]],nwife:[[0,1]],shem:[[1,-1]],swife:[[1,1]],ham:[[2,-1]],hwife:[[2,1]],japheth:[[3,-1]],jwife:[[3,1]]};n.L.t.value=this.still?0:e;for(let o of n.fams){let l=o.userData.n,c=o.geometry.attributes.iD,h=si[l].map((d,f)=>{let[u,g]=a[d][0],x=8.6+u*2.5+(g>0?.5:0)-e*.92,m=-r+1-x,p=m>i.y0,b=p?Math.min(i.z1,i.z0+(m-i.y0)/(i.y1-i.y0)*(i.z1-i.z0)):i.z0,_=this.still?0:Math.abs(Math.sin(e*2.6+u*1.7+g))*.035;return c.array[f*4+2]=.5,c.array[f*4+3]=5.2,[g*.72,m,b+_,Math.PI/2+Math.sin(e*1.3+u*2+g)*.06,x<.4?.001:1,1]});c.needsUpdate=!0,n.L.set(o,l,h)}}water(e,t){if(!e.jets){this.jets&&(this.jets.visible=!1);return}let n=this.V;if(!this.jets){let r=this.jets=new mt,a=this.ju={t:{value:0},a:{value:0},amb:n.u.amb};for(let[o,l,c]of[[-40,34,1],[26,46,1.25],[58,26,.9],[-14,62,1.1],[74,60,1.3],[8,30,.6],[46,27,.8],[-22,27,.7],[90,24,1],[6,80,1.2]]){let h=new it(new Tn(9,15).translate(0,7.5,0),new xt({transparent:!0,depthWrite:!1,side:wt,uniforms:{...a,sd:{value:o}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,a,sd;uniform vec3 amb;varying vec2 u;float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
 void main(){float x=u.x*2.-1.,y=u.y/max(a,.02);if(y>1.)discard;float w=.10+.55*y*y,core=smoothstep(w,w*.2,abs(x)),n=vn(vec2(x*7.+sd,y*7.-t*5.))*.55+vn(vec2(x*19.+sd,y*21.-t*9.))*.45;float foot=smoothstep(.95,.1,abs(x))*smoothstep(.13,0.,y);float al=(core*smoothstep(.18+.45*y,.75,n+.2)*(1.-y*y)+foot*n*.8)*min(a*3.,1.)*.9;gl_FragColor=vec4(vec3(.80,.86,.90)*amb*(.75+.35*n),al);}`}));h.position.set(o,-.9,l),h.scale.setScalar(c),h.frustumCulled=!1,h.renderOrder=4,h.userData.u=h.material.uniforms,r.add(h)}n.scene.add(r)}this.jets.visible=!0;let i=e.jets[0]<0?1:Wi(t,...e.jets);this.ju.t.value+=this.play&&!this.still?.016:0;for(let r of this.jets.children)r.userData.u.t.value=this.ju.t.value,r.userData.u.a.value=i,r.rotation.y=n.orb.th}mixer(e,t,n){let i=this.V.sound,r=this.V.story.v,a=Ti.find(f=>this.T>=f.t0&&this.T<f.t1),o=this.voice&&a?a.who==="G"?.26:.34:1,l=e.in?0:e.d.rain?r.rain:0,c=e.in?0:e.d.sea?.12+.3*Math.min(1,r.sea):0,h=this.play?o:0;if(i.film={hiss:(l*.17+(e.in?.035:0))*h,pour:(l*.19+(e.jets?(e.jets[0]<0?1:Wi(t,...e.jets))*.15:0)+(e.in?.05:0))*h,sea:c*h,wind:(e.m.wind||0)*h,hold:(e.m.hold||0)*h},!this.play||!i.is||!i.c)return;let d=(f,u,g)=>{let x=Ei.indexOf(e)+f;t>=u&&(this.done||={})[x]!==this.run&&(this.done[x]=this.run,t<u+.12&&g())};if(this.run??=1,e.door&&(d("d",e.door[0],()=>i.play(i.cr[3],.34*o,.62)),d("e",e.door[1]-.02,()=>i.fx("slam",.6))),e.jets&&e.jets[0]>0&&d("j",e.jets[0],()=>i.fx("burst",.34*o)),e.an&&(this.nx=(this.nx??1)-n,this.nx<=0)){let f=e.fam?["step"]:e.in?["sheep","dove"]:["sheep","ox","goat","dove","donkey"];i.fx(f[Math.random()*f.length|0],(e.in?.1:.16)*o*(e.fam?1.6:1),Math.random()*1.4-.7),this.nx=e.fam?.42:(1.4+Math.random()*2.6)/e.an**.5}(e.in||e.d.sea&&r.land>8)&&(this.ck=(this.ck??1.2)-n,this.ck<=0&&(i.play(i.cr[Math.random()*4|0],(e.in?.26:.18)*o,.7+Math.random()*.35,Math.random()-.5),this.ck=2+Math.random()*3))}};var iy={s:"Stall",p:"Pen",f:"Food stores",h:"Hay",c:"Cages",b:"Birds",m:"Noah\u2019s family",w:"Window"},sy={s:"st",p:"st",f:"fo",h:"fo",c:"ca",b:"ca",m:"fa",w:"fa"},rp={ox:"Oxen",elephant:"Elephants",camel:"Camels",lion:"Lions",donkey:"Donkeys",sheep:"Sheep",goat:"Goats",stag:"Deer",dove:"Doves",raven:"Ravens"};function tc(s,e){if((s.pl||=[])[e])return s.pl[e];let t=s.more.rooms[e].map(i=>{let r=iy[i[3]];for(let a in rp)if((s.more.put[a]||[]).some(o=>o[6]===e&&o[0]>i[0]&&o[0]<i[1]&&Math.sign(o[1])===i[2]&&Math.abs(o[1])>3.2)){r=rp[a];break}return[...i,r]}).sort((i,r)=>i[2]-r[2]||i[0]-r[0]),n=[];for(let i of t){let r=n[n.length-1];r&&r[2]===i[2]&&r[4]===i[4]&&Math.abs(r[1]-i[0])<.3&&(i[3]==="m"&&r[1]-r[0]<8)?r[1]=i[1]:n.push([...i])}return s.pl[e]=n}var ry=(s,e,t)=>{let n=s.hb[e],i=(t+s.HL)/(2*s.HL)*120,r=Math.max(0,Math.min(119,Math.floor(i)));return n[r]+(n[r+1]-n[r])*Math.max(0,Math.min(1,i-r))};function yd(s,e,t,n,i){let r=s.nav,a=r.HX[e],o=11.4*2*t,l=(a*2+1.2)*n,c=p=>o/2-p*t,h=p=>l/2-p*n,d=p=>p.toFixed(1),f="",u="";for(let p=0;p<=60;p++){let b=-a+p/60*a*2,_=ry(r,e,b);f+=(p?"L":"M")+d(c(_))+" "+d(h(b)),u="L"+d(c(-_))+" "+d(h(b))+u}let g=`<path class="hl" d="${f}${u}Z"/>`,x="c"+e+(i?"b":"s");g=`<clipPath id="${x}"><path d="${f}${u}Z"/></clipPath>`+g+`<g clip-path="url(#${x})">`,tc(s,e).forEach((p,b)=>{let _=p[2]<0?c(-3.2):c(11.4),v=(11.4-3.2)*t,S=h(p[1]),T=(p[1]-p[0])*n;g+=`<g class="rm ${sy[p[3]]}" ${i?`data-i="${b}" role="button" tabindex="0" aria-label="${p[4]}, go there"`:""}><rect x="${d(_)}" y="${d(S)}" width="${d(v)}" height="${d(T)}"/>${i?`<text x="${d(p[2]<0?c(-3.2)+8:c(3.2)-8)}" y="${d(S+T/2+4.5)}" text-anchor="${p[2]<0?"start":"end"}">${p[4]}</text>`:""}</g>`});let m=(p,b,_)=>{let v=c(p.y1),S=(p.y1-p.y0)*t,T=h(p.x1),y=(p.x1-p.x0)*n;g+=`<g class="rp" ${i?`data-r="${_?1:-1}" role="button" tabindex="0" aria-label="${b}"`:""}><rect x="${d(v)}" y="${d(T)}" width="${d(S)}" height="${d(y)}"/>`;for(let w=1;w<y/(i?13:4);w++)g+=`<path d="M${d(v)} ${d(T+w*(i?13:4))}h${d(S)}"/>`;if(i){let w=v+S/2,C=Math.max(62,w);g+=`<rect class="lb" x="${d(C-58)}" y="${d(T+y/2-21)}" width="116" height="42" rx="10"/><text x="${d(C)}" y="${d(T+y/2-4)}" text-anchor="middle">${b.split(",")[0]}</text><text x="${d(C)}" y="${d(T+y/2+14)}" text-anchor="middle">${b.split(", ")[1]}</text>`}g+="</g>"};return r.ramps.forEach((p,b)=>{b===e&&m(p,"Ramp up, to "+["middle deck","upper deck"][b],1),b===e-1&&m(p,"Ramp down, to "+["lower deck","middle deck"][b],0)}),g+="</g>",e===1&&(g+=`<g class="dr" ${i?'data-door="1" role="button" tabindex="0" aria-label="Door, go there"':""}><rect x="${d(c(-10.6))}" y="${d(h(2.2))}" width="${d(t*.9)}" height="${d(4.4*n)}"/>${i?`<rect x="${d(c(-3.2))}" y="${d(h(4.5))}" width="${d(7.2*t)}" height="${d(9*n)}" fill="transparent" stroke="none"/><text x="${d(c(-3.2)+8)}" y="${d(h(0)+5)}">Door</text>`:""}</g>`),i&&(g+=`<text class="ai" x="${d(o/2)}" y="${d(h(a-4))}" text-anchor="middle">Walkway</text>`),{s:g,W:o,H:l,X:c,Y:h}}var _d='<circle r="9" class="m0"/><path class="m1" d="M0-6.4 4.4 5 0 2.4-4.4 5Z"/>';var ay=s=>{let e=document.createElement("template");return e.innerHTML=s.trim(),e.content.firstChild},cn=s=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,sn={film:cn('<path d="M8 5.500v13l11-6.500Z" fill="currentColor"/>'),pause:cn('<path d="M8.500 6v12M15.500 6v12" stroke-width="3.4"/>'),cc:cn('<rect x="3" y="5.500" width="18" height="13" rx="3"/><path d="M10.500 10.500c-.6-.6-3-.8-3 1.500s2.400 2.100 3 1.500M16.500 10.500c-.6-.6-3-.8-3 1.500s2.400 2.100 3 1.500"/>'),out:cn('<path d="M3 9.5 14 6l7 2.5v8L10 19l-7-2.5Z"/><path d="M3 9.5 10 12v7M10 12l11-3.500"/>'),cut:cn('<path d="M3 5.500h18v13H3ZM3 10h18M3 14.300h18M9 5.500V10M15 10v4.300M9 14.300v4.200"/>'),walk:cn('<circle cx="12.500" cy="4.500" r="2"/><path d="m8 21 2.500-6 .5-6 4 2.500 3 .5M13.500 14.500 15.500 21M7.500 12l.8-2.500L11 9"/>'),story:cn('<path d="M12 6.500C10 5 7 4.500 3.500 4.500v13.500c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500ZM12 6.500V20"/>'),first:cn('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>'),third:cn('<circle cx="12" cy="6" r="3"/><path d="M6.5 20.5c0-5 2.2-8 5.5-8s5.5 3 5.5 8Z"/>'),top:cn('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M6.5 9h4M17.5 9h-3M6.5 15h3M17.5 15h-4"/>'),on:cn('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'),off:cn('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>'),cmp:cn('<path d="M3 20.5h18M5.5 20.5v-8h4v8M14.5 20.5v-14l2-3 2 3v14"/>'),reset:cn('<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4.5V9h4.5"/>')},oy=[["first","First person"],["third","Third person"],["top","Top view"]],ly=[["out","Outside"],["cut","Cutaway"],["walk","Walk"],["story","Story"]],_r=["Lower deck","Middle deck","Upper deck"],ap='<svg class="ak-ar" viewBox="0 0 112 112" aria-hidden="true"><path d="m50 13 6-6 6 6M50 99l6 6 6-6M13 50l-6 6 6 6M99 50l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';function op(s,e){let t=ay(`<div class="ak"><canvas class="ak-c" tabindex="0" aria-label="3D model of Noah\u2019s ark"></canvas>
   <div class="ak-pad" data-p="walk" aria-hidden="true">${ap}<i>Walk</i></div><div class="ak-pad ak-look" data-p="look" aria-hidden="true">${ap}<i>Look</i></div>
   ${e.switch?'<div class="ak-seg ak-sw" role="group" aria-label="Shape of the ark"><button type="button" data-s="box">Box</button><button type="button" data-s="ship">Ship</button></div>':""}
   <div class="ak-side"><button type="button" class="ak-rb ak-md" aria-haspopup="menu" aria-expanded="false" aria-label="Story. Change the view"><b>${sn.story}</b>Story</button><button type="button" class="ak-rb ak-vb" aria-haspopup="menu" aria-expanded="false"><b>${sn.first}</b>View</button><button type="button" class="ak-rb ak-rs"><b>${sn.reset}</b>Reset</button><button type="button" class="ak-rb ak-snd" aria-pressed="false"><b>${sn.off}</b>Sound</button><button type="button" class="ak-rb ak-fb" hidden><b>${sn.film}</b>Film</button><button type="button" class="ak-rb ak-cp"><b>${sn.cmp}</b>Size</button>
    <div class="ak-pop" role="menu" aria-label="View" hidden>${oy.map(M=>`<button type="button" role="menuitemradio" data-pv="${M[0]}">${sn[M[0]]}${M[1]}</button>`).join("")}</div></div>
   <div class="ak-pop ak-mp" role="menu" aria-label="Change the view" hidden>${ly.map(M=>`<button type="button" role="menuitemradio" data-md="${M[0]}">${sn[M[0]]}${M[1]}</button>`).join("")}</div>
   <button type="button" class="ak-mm" aria-label="Map of this deck"><svg viewBox="0 0 72 104" aria-hidden="true"></svg><span>Map</span></button>
   <div class="ak-tb" aria-hidden="true" hidden></div><section class="ak-st" aria-label="The flood, stop by stop" hidden><span class="ak-g"></span><div class="ak-sth"><button type="button" class="ak-pv" aria-label="Stop before">\u2039</button><button type="button" class="ak-all" aria-haspopup="dialog"><h3></h3><small></small></button><button type="button" class="ak-nx" aria-label="Next stop">\u203A</button></div><div class="ak-tl"><div class="ak-dots" aria-hidden="true"></div><input type="range" min="1" step="1" aria-label="Timeline of the flood"></div><span class="ak-sr" aria-live="polite"></span></section>
   <div class="ak-lb" aria-hidden="true"></div><div class="ak-cb" hidden><div class="ak-seg ak-hw" role="group" aria-label="Compare"><button type="button" data-w="0">Height</button><button type="button" data-w="1">Width</button></div><button type="button" class="ak-ch ak-cn"></button><button type="button" class="ak-ch ak-ce" aria-pressed="false">On its end</button><button type="button" class="ak-ch ak-cx" aria-label="Stop comparing">\xD7</button></div>
   <div class="ak-tip${e.switch?" lo":""}" role="status" hidden></div>
   <div class="ak-b"><div class="ak-row" role="group" aria-label="Go to"></div><div class="ak-seg" role="group" aria-label="Mode"><button type="button" data-m="out">Outside</button><button type="button" data-m="cut">Cutaway</button><button type="button" data-m="walk">Walk</button><button type="button" data-m="story">Story</button></div></div>
   <div class="ak-fm" role="region" aria-label="The flood, a short film" hidden><div class="fm-fade"></div><p class="fm-part"></p><p class="fm-cc" hidden></p><div class="fm-top"><button type="button" class="ak-ch fm-x" aria-label="Leave the film">\xD7</button><span></span><button type="button" class="ak-ch fm-c" aria-pressed="true">Captions</button><button type="button" class="ak-ch fm-v" aria-pressed="true">Voice</button></div><p class="fm-wt" role="status"></p><div class="fm-end" hidden><h3>The flood</h3><p>Genesis 7:1\u20134 and 7:11\u201324</p><p class="fm-cr"></p><button type="button" class="ak-ch fm-ag">Play again</button><button type="button" class="ak-ch fm-bk">Back to the story</button></div><div class="fm-ctl"><button type="button" class="fm-p" aria-label="Play">${sn.film}</button><div class="fm-bar"><div class="fm-tr" aria-hidden="true"></div><input type="range" min="0" step="1" aria-label="Place in the film"></div><span class="fm-t"></span></div></div>
   <div class="ak-ld"><span role="status">Loading the ark</span><div><i></i></div><button type="button" class="ak-ch" hidden>Try again</button></div><section class="ak-sh" hidden aria-label="Part of the ark"><span class="ak-g"></span><div class="ak-in"></div></section></div>`);s.appendChild(t);let n=M=>t.querySelector(M),i=(M,L)=>t.querySelectorAll(M).forEach(L),r=n(".ak-tip"),a=n(".ak-row"),o=n(".ak-sh"),l=n(".ak-ld"),c=n(".ak-vb"),h=n(".ak-lb"),d=n(".ak-pop"),f,u=(M,L=3800)=>{r.textContent=M,r.hidden=!1,clearTimeout(f),L&&(f=setTimeout(()=>r.hidden=!0,L))},g=async(M,L)=>{let F=await fetch(e.file?e.file(M):e.base+"out/"+M+".glb");if(!F.ok)throw new Error("file "+F.status);let $=e.sizes?.[M]||5e6;if(!F.body)return F.arrayBuffer();let H=F.body.getReader(),re=[],Ae=0;for(;;){let{done:ze,value:Ke}=await H.read();if(ze)break;re.push(Ke),Ae+=Ke.length,n(".ak-ld i").style.width=Math.min(100,Ae/$*100)+"%"}let ke=new Uint8Array(Ae),ge=0;for(let ze of re)ke.set(ze,ge),ge+=ze.length;if(ke[0]!==31||ke[1]!==139)return ke.buffer;if(typeof DecompressionStream>"u")throw new Error("old browser");return new Response(new Blob([ke]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()},x={"-1":[0,-40.5,Math.PI/2,.06],0:[-11,0,0,-.03],1:[0,-8.6,Math.PI/2,-.03],2:[-20,0,Math.PI,-.02]};a.innerHTML=[["Door",-1],["Lower",0],["Middle",1],["Upper",2]].map(([M,L])=>`<button type="button" class="ak-ch" data-d="${L}">${M}</button>`).join("");let m=M=>a.querySelectorAll("button").forEach(L=>L.setAttribute("aria-pressed",+L.dataset.d===M)),p=n(".ak-fm"),b=p.querySelector(".fm-c"),_=p.querySelector(".fm-v"),v=p.querySelector(".fm-p"),S=p.querySelector("input"),T=p.querySelector(".fm-t"),y=p.querySelector(".fm-cc"),w=M=>Math.floor(M/60)+":"+String(Math.floor(M%60)).padStart(2,"0"),C,R=0,I=1,D=e.reading?1:0,z,k=0,G="";S.max=Math.floor(Pn),p.querySelector(".fm-tr").innerHTML=Ms.map((M,L)=>`<i style="flex:${((Ms[L+1]?.t??Pn)-M.t).toFixed(1)}"><b></b></i>`).join("");function j(M,L){let F=I&&M?L.v+M:"";F!==G&&(G=F,y.hidden=!F,F&&(y.innerHTML=`<small>Genesis 7:${L.v}${L.who==="G"?" \xB7 God":""}</small>${M}`))}function X(M){we||(S.value=M);let L=w(M)+" / "+w(Pn);T.textContent!==L&&(T.textContent=L,S.setAttribute("aria-valuetext",`${w(M)} of ${w(Pn)}. ${[...Ms].reverse().find(F=>M>=F.t)?.n||Ms[0].n}`)),p.querySelectorAll(".fm-tr b").forEach((F,$)=>{let H=Ms[$].t,re=Ms[$+1]?.t??Pn;F.style.width=Math.max(0,Math.min(1,(M-($?H:0))/(re-($?H:0))))*100+"%"})}let oe="";function J(M){if(M===oe)return;let L=p.querySelector(".fm-part");oe=M,M&&(L.textContent=M),L.classList.toggle("on",!!M)}let te=()=>{p.classList.remove("hush"),clearTimeout(z),C.play&&(z=setTimeout(()=>{p.querySelector(".fm-ctl :focus-visible,.fm-top :focus-visible")||p.classList.add("hush")},3200))},se=()=>{v.innerHTML=C.play?sn.pause:sn.film,v.setAttribute("aria-label",C.play?"Pause":"Play"),te()},Ce=0,Ie;function Y(M,L,F){Ce=L?1:0,clearTimeout(Ie);let $=p.querySelector(".fm-wt");M&&$.textContent!==M&&($.textContent=M),p.classList.toggle("wait",!!M),F&&(Ie=setTimeout(()=>Y(""),F))}function de(M){if(M&&(e.hush?.(),D&&C.voice&&navigator.onLine===!1&&!R&&(C.voice=0,D=0,_.setAttribute("aria-pressed","false"),_.textContent="No signal")),p.querySelector(".fm-end").hidden=!0,M){C.run=(C.run||0)+1,V.sound.set(!0);try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Y(""),C.start()}else C.pause();se()}function Te(){V.sound.film=null,V.sound.set(!1),p.querySelector(".fm-end").hidden=!1,j("",null),se()}function Ue(M){We(),qe(),k=V.sound.is,r.hidden=!0,p.hidden=!1,t.classList.add("fmo"),C.god=$e,C.said=null,C.open(+M||0),p.querySelector(".fm-cr").textContent=e.reading?gt():"",de(1),setTimeout(()=>v.focus({preventScroll:!0}),60)}function ye(){if(!p.hidden){C.close(),clearTimeout(z),p.hidden=!0,t.classList.remove("fmo");try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}V.sound.set(k),De="story",V.eo=V.ei=void 0,fe(),Q(Re,1)}}let Fe={H:"Barry Hays",S:"Bob Souer",G:"Jordan Gilbert"},gt=()=>`BSB audio recordings, public domain, from openbible.com. Read by ${Fe.H}${C.god!=="H"?`, with God\u2019s words read by ${Fe[C.god]}`:""}.`;function He(){e.reading&&e.saved?.().then(M=>{R=M},()=>{}),ve(`<div class="ak-hd"><h3>The flood, a short film</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><p>Genesis 7:11\u201324, every word of the Berean Standard Bible, in ${Math.round(Pn/60)} minutes. It opens with God speaking to Noah in 7:1\u20134.</p><p class="ak-bt fm-go"><button type="button" class="ak-rd fm-st">${sn.film} Play the film</button></p><p>The reading comes over the internet. With no signal, the film plays with captions and sounds. Captions and voice can be turned off.</p>${e.tune?'<div class="fm-tune"></div>':""}<p class="ak-no"><b>Not in the text:</b> how the fountains of the great deep looked, how the family walked, the order they went in, and every sound but the reading.</p><p class="ak-no fm-crd">${e.reading?gt():""}</p>`),o.classList.remove("map"),n(".fm-st").onclick=()=>Ue(0),e.tune&&Pe()}function st(){try{let M=JSON.parse(localStorage.getItem("verbo-film-ear")||"null");if(M){Fe[M.god]&&(C.god=M.god);for(let L of["S","G"])Array.isArray(M[L])&&(C.nudge[L]=M[L].map(F=>+F||0))}}catch{}$e=C.god}let $e="S",ae=M=>(M>0?"+":M<0?"\u2212":"")+Math.abs(M).toFixed(2)+" s",pe=null;function _e(M,L){if(pe){pe();return}let F=new Audio,$=performance.now(),H=ze=>{clearInterval(ge),F.pause(),F.removeAttribute("src"),F.load(),pe=null,ze&&(L.textContent=ze),L.previousElementSibling.textContent="Try his voice"},re=Fe[M],Ae=()=>((performance.now()-$)/1e3).toFixed(1)+" seconds",ke=0;pe=()=>H(ke?"":`You stopped after ${Ae()}, before any sound.`),L.previousElementSibling.textContent="Stop",L.textContent=`Asking for ${re}\u2019s reading\u2026`,F.onerror=()=>H(F.error?.code===2?`${re}: the connection broke while it was loading.`:F.error?.code===3?`${re}: the phone couldn\u2019t play the file.`:`${re}: the site didn\u2019t give the file.`),F.src=e.reading(M),F.play().catch(ze=>{ze?.name==="NotAllowedError"&&H("The phone didn\u2019t let the sound start.")});let ge=setInterval(()=>{if(!o.contains(L)||o.hidden)return H();!ke&&F.currentTime>.1&&(ke=1,L.textContent=`${re} reads. The sound started after ${Ae()}.`),F.currentTime>9?H():!ke&&performance.now()-$>3e4&&H(`${re}: no sound after 30 seconds.`)},100)}function Pe(){let M=n(".fm-tune");if(!M)return;pe?.(),C.god=$e;let L=$e,F=C.nudge[L];M.innerHTML=`${C.said?`<h4 class="fm-lt">What happened last time</h4>${C.said.map(([H,re])=>`<p>${H?`<b>${Fe[H]}:</b> `:""}${re}</p>`).join("")}`:""}<h4>For testing: God\u2019s voice</h4><div class="ak-seg fm-rd" role="group" aria-label="Who reads God\u2019s words">${["S","G","H"].map(H=>`<button type="button" data-g="${H}" aria-pressed="${H===L}">${Fe[H].split(" ")[1]}</button>`).join("")}</div>${L==="H"?"<p>One reader for everything. These times are measured, so there is nothing to set.</p>":`<p>These two moments are estimates. If one sounds off, move it, then tell Claude the numbers.</p>${[["Starts","at \u201CGo into the ark\u201D"],["Stops","after \u201CI have made\u201D"]].map(([H,re],Ae)=>`<div class="fm-rw"><span><b>${H}</b> ${re}</span><button type="button" class="ak-ch" data-i="${Ae}" data-x="-.25" aria-label="${H} earlier">\u2212</button><output>${ae(F[Ae])}</output><button type="button" class="ak-ch" data-i="${Ae}" data-x=".25" aria-label="${H} later">+</button><button type="button" class="ak-ch fm-hr" data-h="${Ae}" aria-label="Hear where it ${H.toLowerCase()}">Hear</button></div>`).join("")}`}<div class="fm-rw"><button type="button" class="ak-ch fm-1v">Try his voice</button><p class="fm-1o" role="status"></p></div>`,M.querySelector(".fm-1v").onclick=()=>_e($e,M.querySelector(".fm-1o"));let $=()=>{try{localStorage.setItem("verbo-film-ear",JSON.stringify({god:$e,...C.nudge}))}catch{}n(".fm-crd").textContent=gt()};M.querySelectorAll("[data-g]").forEach(H=>H.onclick=()=>{$e=H.dataset.g,Pe(),$(),M.querySelector(`[data-g=${$e}]`).focus()}),M.querySelectorAll("[data-x]").forEach(H=>H.onclick=()=>{let re=+H.dataset.i;F[re]=Math.max(-12,Math.min(12,F[re]+ +H.dataset.x)),M.querySelectorAll("output")[re].textContent=ae(F[re]),$()}),M.querySelectorAll("[data-h]").forEach(H=>H.onclick=()=>Ue(+H.dataset.h?Hn[1].t1-7:0))}let we=0;S.addEventListener("input",()=>{we=1,T.textContent=w(+S.value)+" / "+w(Pn),te()}),S.addEventListener("change",()=>{we=0,p.querySelector(".fm-end").hidden=!0,C.run=(C.run||0)+1,C.seek(+S.value),se()}),S.addEventListener("keydown",M=>{let L={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[M.key];L&&(M.preventDefault(),p.querySelector(".fm-end").hidden=!0,C.run=(C.run||0)+1,C.skip(L),se())}),v.onclick=()=>de(!C.play),b.onclick=()=>{I=I?0:1,b.setAttribute("aria-pressed",!!I),G="?",te()},_.onclick=()=>{D=D?0:1,_.textContent="Voice",D&&!e.reading&&(D=0),C.setVoice(D),_.setAttribute("aria-pressed",!!D),te()},p.querySelector(".fm-x").onclick=p.querySelector(".fm-bk").onclick=ye,p.querySelector(".fm-ag").onclick=()=>{C.T=0,C.shot(1),de(1)},p.addEventListener("click",M=>{M.target.closest("button,input,.fm-ctl")||(p.classList.contains("hush")?te():C.play&&(clearTimeout(z),p.classList.add("hush")))}),p.addEventListener("focusin",()=>C&&te()),p.addEventListener("keydown",M=>{M.key===" "&&M.target!==S&&!M.target.closest("button")&&(M.preventDefault(),de(!C.play)),M.key==="Escape"&&ye()});let Ze=()=>{document.hidden&&!p.hidden&&C.play&&de(0)};document.addEventListener("visibilitychange",Ze);let V,De="out",tt="first";try{V=new ql(n("canvas"),e.base,{keep:e.keep,dpr:e.dpr||2,get:g,ground:e.ground,home:()=>Tt(),onTouch:()=>qe(),life:e.life,more:e.more,onDeck:M=>{m(M),Tr(1),u(M<0?"Outside":_r[M],1800)},onTap:M=>M?vt(M.part):We(),onSpot:M=>{if(!M)return u("Tap a spot inside the ark.");V.go(V.w.d,M.x,M.y,V.w.yaw,0),V.back3=tt==="third",V.face(),ji(tt),u(_r[V.w.d],1800)}}),V.life=new Xl(V),V.story=new Kl(V,V.life),V.sound=new Ql(V),V.marks=new Yl(V),V.o.marks=e.marks,V.o.folk=e.folk,V.o.room=()=>{let M=t.getBoundingClientRect(),L=n(".ak-cb").getBoundingClientRect(),F=n(".ak-sw")?.getBoundingClientRect();return[(e.switch?F.bottom-M.top:12)+58,M.bottom-L.top+68,44,86]},V.o.dims=Er,V.o.labels=(M,L)=>{h.innerHTML=M.map((F,$)=>`<span style="left:${(H=>Math.max(H,Math.min(t.clientWidth-H-(F[1]<178?76:0),$?1e4:L-H-6,F[0])))(16+F[2].length*3.7).toFixed(0)}px;top:${($&&Math.abs(F[1]-M[0][1])<30&&Math.abs(F[0]-M[0][0])<110?M[0][1]+34:F[1]).toFixed(0)}px"><b>${F[2]}</b>${F[3]>=100?Math.round(F[3]):+F[3].toFixed(1)} m</span>`).join("")},V.x.push({place:()=>Tr()}),C=new ec(V,{caption:j,time:X,part:J,fade:M=>{p.querySelector(".fm-fade").style.opacity=M.toFixed(3)},end:Te,wait:M=>{M?Y("Loading the reading\u2026",1):Ce&&Y("")},late:M=>Y(M?"The reading is slow, so the captions go on. The voice will join in.":"",0,5e3),stopped:()=>se(),novoice:()=>{D=0,_.setAttribute("aria-pressed","false"),_.textContent=navigator.onLine===!1?"No signal":"No reading",Y(navigator.onLine===!1?"There is no signal, so the captions go on.":"The reading didn\u2019t load, so the captions go on.",0,5e3),te()}},e.reading),e.tune&&st()}catch(M){return l.innerHTML="<span>This phone or browser can\u2019t show the 3D view.</span>",{back:()=>!1,dispose(){},ready:Promise.reject(M)}}let We=()=>{o.hidden=!0,o.classList.remove("map"),delete o.dataset.v,V.lift=0,V.dirty=1,De==="story"&&Z()},B=n(".ak-md"),St=n(".ak-mp"),qe=()=>{St.hidden=!0,B.setAttribute("aria-expanded","false"),d.hidden=!0,c.setAttribute("aria-expanded","false"),d.parentNode.style.zIndex=""};function vt(M){let L=xr[M];if(!L)return We();let F=L(V.shape);r.hidden=!0,n(".ak-in").innerHTML=`<div class="ak-hd"><h3>${F.t}</h3><span class="ak-pill${F.v.length?"":" no"}">${F.v.length?"In the text":"Not in the text"}</span><button type="button" class="ak-x" aria-label="Close">\xD7</button></div>`+F.v.map(H=>`<div class="ak-v"><b>Genesis ${H}</b><span>${br[H]}</span></div>`).join("")+(F.d?`<p>${F.d}</p>`:"")+(F.v.length?`<p class="ak-no"><b>Not in the text:</b> ${F.n[0].toLowerCase()+F.n.slice(1)}</p>`:"")+(e.read&&F.v.length?`<button type="button" class="ak-rd">Read Genesis ${F.v[0].split(":")[0]}</button>`:""),o.hidden=!1,delete o.dataset.v,V.lift=o.offsetHeight*.42,V.dirty=1,n(".ak-x").onclick=We;let $=n(".ak-rd");$&&($.onclick=()=>e.read(F.v[0]))}function fe(){let M=De==="walk",L=M&&V.pv!=="top";i(".ak-pad",F=>F.style.display=L?"":"none"),a.style.display=M?"":"none",c.style.display=M?"":"none",n(".ak-cp").style.display=De==="out"&&!V.marks.m?"":"none",n(".ak-cb").hidden=!V.marks.m,n(".ak-rs").disabled=!1,n(".ak-mm").style.display=L?"":"none",n(".ak-st").hidden=De!=="story",n(".ak-rs").style.display=De==="story"?"none":"",r.classList.toggle("mm",L),r.style.transition=De==="story"?"none":"",n(".ak-b").style.display=B.style.display="",n(".ak-b").hidden=De==="story",B.hidden=n(".ak-fb").hidden=De!=="story",i(".ak-mp button",F=>F.setAttribute("aria-checked",F.dataset.md===De)),De==="story"&&(r.hidden=!0),qe(),i(".ak-b .ak-seg button",F=>F.setAttribute("aria-pressed",F.dataset.m===De)),c.firstChild.innerHTML=sn[V.pv],i(".ak-side .ak-pop button",F=>F.setAttribute("aria-checked",F.dataset.pv===V.pv)),i(".ak-row button",F=>F.style.display=F.dataset.d==="-1"&&V.pv==="top"?"none":"")}function Tt(){if(De==="story")return;if(V.marks.m){Pt?V.marks.wide(yn):V.marks.on(yn,Vn);return}let M=V.asp<.8;Object.assign(V.orbT,De==="cut"?M?{th:.78,ph:1.36,r:74}:{th:.3,ph:1.4,r:104}:M?{th:1.13,ph:1.44,r:126}:{th:.55,ph:1.475,r:128}),V.orbT.t.set(M&&De==="cut"?10:M?6:2,M?3:8,0)}function Oe(M){if(We(),De=M,Na(),M==="story"){fe(),Q(Re,1);return}V.story.off(),V.setMode(M),M==="walk"?Xi(-1):(Tt(),u(M==="cut"?"One side is cut away to show all three decks.":"Drag to turn. Pinch to zoom. Tap a part to see its verse.")),fe()}let Re=0,P=M=>`Genesis ${M.a}${M.b?"\u2013"+M.b.split(":")[1]:""}`,E=Cn.length-1,W=n(".ak-tl"),le=W.querySelector("input"),ie=n(".ak-tb");le.max=E+1;let me=Cn.map((M,L)=>L+M.p*.55),Me=me[E],ee=M=>me[M]/Me*100;n(".ak-dots").innerHTML=yr.map((M,L)=>{let F=Cn.map(($,H)=>$.p===L?H:-1).filter($=>$>=0);return`<i class="ln" data-p="${L}" style="left:${ee(F[0])}%;width:${ee(F[F.length-1])-ee(F[0])}%"></i>`}).join("")+Cn.map((M,L)=>`<i class="dt" style="left:${ee(L)}%"></i>`).join("");let ne=M=>`${M.a}${M.b?"\u2013"+M.b.split(":")[1]:""}`;function xe(M){let L=Cn[M];n(".ak-sth h3").textContent=L.t,n(".ak-sth small").innerHTML=`<span>Genesis ${ne(L)}${L.w&&L.w.length<26?" \xB7":""}</span>`+(L.w?` <span>${L.w}</span>`:""),n(".ak-all").setAttribute("aria-label",`${L.t}. ${P(L)}. ${L.w?L.w+". ":""}Open the verse`),i(".ak-dots .dt",(F,$)=>{F.className="dt"+($<M?" on":$===M?" me":"")}),i(".ak-dots .ln",F=>F.classList.toggle("on",+F.dataset.p<=L.p)),le.value=M+1,le.setAttribute("aria-valuetext",`${M+1} of ${E+1}. ${L.t}. ${L.w?L.w+". ":""}${yr[L.p]}`),n(".ak-pv").disabled=!M,n(".ak-nx").disabled=M===E}let N=0;function Q(M,L){Re=Math.max(0,Math.min(E,M));let F=Cn[Re];V.story.on(F.k,L),xe(Re),Z(),!o.hidden&&o.dataset.v&&ue(1),!N&&De==="story"&&o.hidden&&(N=1,u("Tap the title for the verse. Slide along the dots to move through the story.",5200))}function Z(){let M=t.getBoundingClientRect().bottom-n(".ak-st").getBoundingClientRect().top;V.lift=o.hidden?M*.5:o.offsetHeight*.5,V.dirty=1}let ve=M=>{n(".ak-in").innerHTML=M,o.hidden=!1,o.classList.add("map"),delete o.dataset.v,o.scrollTop=0,n(".ak-in").scrollTop=0,n(".ak-x").onclick=We};function ue(){let M=Cn[Re];r.hidden=!0,ve(`<div class="ak-hd ak-vh"><button type="button" class="ak-pv2" aria-label="Stop before"${Re?"":" disabled"}>\u2039</button><div><h3>${M.t}</h3><small>${yr[M.p]} \xB7 ${Re+1} of ${E+1}</small></div><button type="button" class="ak-nx2" aria-label="Next stop"${Re<E?"":" disabled"}>\u203A</button><button type="button" class="ak-x" aria-label="Close">\xD7</button></div>${M.w||M.i?`<p class="ak-w">${[M.w,M.i&&"Tap a person to see who it is"].filter(Boolean).join(". ")}</p>`:""}<p class="ak-v ak-fv"><b>${P(M)}</b><span>${Kf(M.a,M.b).map(F=>`<sup>${F.split(":")[1]}</sup>${br[F]}`).join(" ")}</span></p><p class="ak-no"><b>Not in the text:</b> ${M.n}.</p><p class="ak-dh"><b>Details to notice</b></p><ul class="ak-ul">${M.d.map(F=>`<li>${F}</li>`).join("")}</ul><div class="ak-bt">${e.read?`<button type="button" class="ak-rd ak-r1">Read ${P(M)}</button>`:""}${e.where&&M.k==="rest"?'<button type="button" class="ak-rd ak-wh">See the map</button>':""}<button type="button" class="ak-rd ak-als">All stops</button></div>`),o.dataset.v=1,o.classList.remove("map"),Z();let L=(F,$)=>{let H=n(".ak-in "+F);H&&(H.onclick=$)};L(".ak-pv2",()=>Q(Re-1)),L(".ak-nx2",()=>Q(Re+1)),L(".ak-r1",()=>e.read(M.a)),L(".ak-als",be),L(".ak-wh",wr)}n(".ak-all").onclick=ue;function be(){ve(`<div class="ak-hd"><h3>The flood, Genesis 6:5 to 9:17</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div>${yr.map((F,$)=>`<p class="ak-dh"><b>${F}</b></p><div class="ak-ls ak-sl">${Cn.map((H,re)=>H.p===$?`<button type="button" data-n="${re}" aria-pressed="${re===Re}"><i>${re+1}</i><span><b>${H.t}</b><small>${P(H)}${H.w?" \xB7 "+H.w:""}</small></span></button>`:"").join("")}</div>`).join("")}`),i(".ak-sl button",F=>F.onclick=()=>{We(),Q(+F.dataset.n)});let M=n(".ak-sl [aria-pressed=true]"),L=n(".ak-in");L.scrollTop=Math.max(0,M.getBoundingClientRect().top-L.getBoundingClientRect().top-L.clientHeight*.4)}let Ne=null,et=0,he,Ve=M=>{let L=n(".ak-dots").getBoundingClientRect(),F=Math.max(0,Math.min(1,(M-L.left)/L.width))*Me,$=0;for(let H=1;H<=E;H++)Math.abs(me[H]-F)<Math.abs(me[$]-F)&&($=H);return $},nt=M=>{let L=Cn[M],F=n(".ak-dots").getBoundingClientRect(),$=t.getBoundingClientRect();ie.innerHTML=`<small>${yr[L.p]} \xB7 ${M+1} of ${E+1}</small><b>${L.t}</b>${L.w?`<span>${L.w}</span>`:""}`,ie.hidden=!1;let H=ie.offsetWidth/2,re=F.left-$.left+F.width*ee(M)/100;ie.style.left=Math.max(H+10,Math.min($.width-H-10,re))+"px",ie.style.bottom=$.bottom-n(".ak-st").getBoundingClientRect().top+10+"px",ie.style.setProperty("--x",re+"px")},Se=-1;W.addEventListener("pointerdown",M=>{M.button||(Ne=M.clientX,et=0,Se=Re,W.setPointerCapture(M.pointerId),M.preventDefault())}),W.addEventListener("pointermove",M=>{if(Ne===null||!et&&Math.abs(M.clientX-Ne)<7)return;et=1,r.hidden=!0;let L=Ve(M.clientX);nt(L),L!==Se&&(Se=L,xe(L),W.classList.add("dr"),navigator.vibrate?.(4),clearTimeout(he),he=setTimeout(()=>{Re!==Se&&Q(Se)},220))});let pt=M=>{if(Ne!==null){if(Ne=null,W.classList.remove("dr"),ie.hidden=!0,clearTimeout(he),M.type==="pointercancel"){xe(Re);return}et?Re!==Se&&Q(Se):be()}};W.addEventListener("pointerup",pt),W.addEventListener("pointercancel",pt),le.addEventListener("input",()=>Q(+le.value-1)),le.addEventListener("keydown",M=>{(M.key==="Enter"||M.key===" ")&&(M.preventDefault(),be())});let Et=null;n(".ak-st").addEventListener("pointerdown",M=>{Et=M.target.closest(".ak-tl")?null:M.clientY}),n(".ak-st").addEventListener("pointermove",M=>{Et!==null&&Et-M.clientY>26&&(Et=null,vn=1,setTimeout(()=>vn=0,350),ue())});let vn=0;n(".ak-st").addEventListener("click",M=>{vn&&(M.stopPropagation(),M.preventDefault())},!0);let Mr=()=>{let M=Cn[Re];n(".ak-sr").textContent=`${Re+1} of ${E+1}. ${M.t}. ${M.w||""}`};n(".ak-pv").onclick=()=>{Q(Re-1),Mr()},n(".ak-nx").onclick=()=>{Q(Re+1),Mr()};async function wr(){let M=Re,L=await e.where();De!=="story"||Re!==M||(n(".ak-in").innerHTML=`<div class="ak-hd"><h3>The mountains of Ararat</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><div class="ak-am">${L}</div><p class="ak-v"><b>Genesis 8:4</b><span>On the seventeenth day of the seventh month, the ark came to rest on the mountains of Ararat.</span></p><p>The verse names a mountain region, not one peak. Ararat is the same name as Urartu, a kingdom around Lake Van.</p><p class="ak-no"><b>Not in the text:</b> which mountain, and the way the ark drifted, so no route is drawn. Linking it to today\u2019s Mount Ararat is a later tradition. The shaded edge is approximate.</p>${e.credit?`<p class="ak-cr">${e.credit}</p>`:""}`,o.hidden=!1,delete o.dataset.v,o.scrollTop=0,n(".ak-in").scrollTop=0,n(".ak-x").onclick=We)}let Sr=-9,qi;function Tr(M){if(De!=="walk"||!V?.m?.more||V.pv==="top")return;let L=V.w,F=n(".ak-mm svg"),$=V.shape+(V.outside?1:L.d);($!==Sr||M)&&(Sr=$,qi=yd(V.m,V.outside?1:L.d,2.7,2.7),F.innerHTML=`<g class="mv">${qi.s}</g><g class="me">${_d}</g>`),F.querySelector(".mv").setAttribute("transform",`translate(${(36-qi.W/2).toFixed(1)} ${(52-qi.Y(L.x)).toFixed(1)})`);let H=Math.max(8,Math.min(64,36-L.y*2.7));F.querySelector(".me").setAttribute("transform",`translate(${H.toFixed(1)} 52) rotate(${(-L.yaw*57.2958).toFixed(1)}) scale(.82)`)}function In(M){if(!V.m.more)return;let L=V.w,F=V.outside?-1:L.d;M??=Math.max(0,F<0?1:F),qe(),r.hidden=!0;let $=Math.min(t.clientWidth,640)-40,H=yd(V.m,M,$/22.8,9.9,1),re=F===M?`<g class="me" transform="translate(${H.X(L.y).toFixed(1)} ${H.Y(L.x).toFixed(1)}) rotate(${(-L.yaw*57.2958).toFixed(1)}) scale(1.45)">${_d}</g>`:"",Ae=()=>{if(F<0)return"You are outside, by the ramp to the door.";let Ke=tc(V.m,L.d).map(Xe=>[Xe,Math.max(0,Xe[0]-L.x,L.x-Xe[1])+(Math.sign(L.y||1)===Xe[2]?0:1)]).sort((Xe,rt)=>Xe[1]-rt[1])[0];return`You are on the ${_r[L.d].toLowerCase()}${L.d===1&&Math.abs(L.x)<4?", by the door":Ke?", by "+({Stall:"an empty stall",Pen:"an empty pen",Window:"the window"}[Ke[0][4]]||(/^Noah/.test(Ke[0][4])?Ke[0][4]:"the "+Ke[0][4].toLowerCase())):""}.`};n(".ak-in").innerHTML=`<div class="ak-mh"><div class="ak-hd"><h3>Map of the ark</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><p class="ak-you">${Ae()} Tap a place to go there.</p><div class="ak-seg ak-dk" role="group" aria-label="Deck">${["Lower","Middle","Upper"].map((Ke,Xe)=>`<button type="button" data-k="${Xe}" aria-pressed="${Xe===M}">${Ke}</button>`).join("")}</div></div><svg class="ak-plan" width="${H.W.toFixed(0)}" height="${H.H.toFixed(0)}" viewBox="0 0 ${H.W.toFixed(1)} ${H.H.toFixed(1)}">${H.s}${re}</svg><p class="ak-no"><b>Not in the text:</b> this layout. Genesis 6:14 and 6:16 mention rooms and three decks, not where each room was.</p>`,o.hidden=!1,o.classList.add("map"),V.lift=0,n(".ak-x").onclick=We;let ke=n(".ak-in");ke.scrollTop=F===M?Math.max(0,n(".ak-plan").getBoundingClientRect().top-ke.getBoundingClientRect().top+H.Y(L.x)-ke.clientHeight*.58):M===1?Math.max(0,H.H/2-ke.clientHeight*.3):0,i(".ak-dk button",Ke=>Ke.onclick=()=>In(+Ke.dataset.k));let ge=(Ke,Xe,rt)=>{We(),V.pv==="top"&&(V.pv=tt),V.go(M,Ke,Xe,rt,V.pv==="third"?-.12:-.05),m(M),fe(),u(_r[M],1800)},ze=Ke=>{let Xe=Ke.target.closest("[data-i],[data-r],[data-door]");if(!Xe)return;if(Xe.dataset.door)return ge(0,-8.6,-Math.PI/2);if(Xe.dataset.r){let ut=V.m.nav.ramps[Xe.dataset.r==="1"?M:M-1];return Xe.dataset.r==="1"?ge(ut.x0-1.6,5,0):ge(ut.x1+1.6,5,Math.PI)}let rt=tc(V.m,M)[+Xe.dataset.i],Lt=(rt[0]+rt[1])/2,Le=rt[1]-rt[0]>6,Dt=rt[3]==="m";ge(Le&&!Dt?Lt-1.15:Dt?Lt-.7:Lt,Dt?-rt[2]*1.9:rt[2]*1.5,rt[2]*Math.PI/2-(Dt?rt[2]*.16:0))};n(".ak-plan").onclick=ze,n(".ak-plan").onkeydown=Ke=>{(Ke.key==="Enter"||Ke.key===" ")&&(Ke.preventDefault(),ze(Ke))}}function Er(M){let L=t.clientWidth,F=M.map(H=>{let[re,Ae]=H.a,[ke,ge]=H.b,ze=Math.hypot(ke-re,ge-Ae)||1,Ke=-(ge-Ae)/ze*6,Xe=(ke-re)/ze*6;return`<path d="M${re} ${Ae}L${ke} ${ge}M${re-Ke} ${Ae-Xe}l${Ke*2} ${Xe*2}M${ke-Ke} ${ge-Xe}l${Ke*2} ${Xe*2}"/>`}).join("").replace(/\d+\.\d+/g,H=>(+H).toFixed(1)),$=Math.min(M[0].a[0],M[0].b[0]);h.innerHTML=`<svg width="100%" height="100%"><g class="h">${F}</g><g>${F}</g></svg>`+M.map(H=>{let re=(H.a[0]+H.b[0])/2,Ae=(H.a[1]+H.b[1])/2,ke=`${H.t?`<b>${H.t}</b>`:""}${H.n}`,ge=Math.max((H.t||"").length*3.9,H.n.length*3.5)+12;if(H.at==="r"||H.at==="l")return`<span class="v" style="left:${(H.at==="r"?Math.min(L-18,re+20):Math.max(H.t?26:18,re-(H.t?28:20))).toFixed(0)}px;top:${Ae.toFixed(0)}px">${ke}</span>`;let ze=H.at==="t"?Math.max(ge+6,Math.min($-ge-6,re)):Math.max(ge+6,Math.min(L-ge-6,re));return`<span class="${H.at}" style="left:${ze.toFixed(0)}px;top:${(Ae+(H.at==="t"?-8:8)).toFixed(0)}px">${ke}</span>`}).join("")}let yn,Vn=0,Pt=0;async function Wn(M,L){We(),Pt&&!Zl.some(F=>F.k===M)&&(M="bball"),!Pt&&!$l.some(F=>F.k===M)&&(M="rizal"),yn=M,Vn=L,h.innerHTML="",n(".ak-cb").hidden=!1,n(".ak-ce").hidden=!!Pt,await(Pt?V.marks.wide(M):V.marks.on(M,L)),r.hidden=!0,n(".ak-cn").textContent="Change",n(".ak-ce").setAttribute("aria-pressed",!!L),i(".ak-hw button",F=>F.setAttribute("aria-pressed",+F.dataset.w===Pt)),fe()}let Na=()=>{V.marks.off(),h.innerHTML=""};function qn(){qe(),r.hidden=!0;let M=Pt?Zl:$l,L={};for(let F of M)(L[F.s+"|"+F.u]||=[]).push(F.t);n(".ak-in").innerHTML=`<div class="ak-hd"><h3>Compare the size</h3><button type="button" class="ak-x" aria-label="Close">\xD7</button></div><div class="ak-seg ak-dk ak-wh2" role="group" aria-label="Compare"><button type="button" data-w="0" aria-pressed="${!Pt}">Height</button><button type="button" data-w="1" aria-pressed="${!!Pt}">Width</button></div><p class="ak-you">${Pt?"Genesis 6:15 makes the ark 300 cubits long and 50 wide. With an 18-inch cubit, that is about 137 m by 22.9 m.":"With an 18-inch cubit, the ark is about 137 m long and 14 m high. Pick a landmark to stand beside it."}</p><div class="ak-ls">${M.map(F=>`<button type="button" data-l="${F.k}" aria-pressed="${yn===F.k&&!!V.marks.m}"><span><b>${F.t}</b><small>${F.p}. ${F.d}</small></span><i>${Pt?(/^About|^Base/.test(F.n[0])?"About ":"")+(F.one||(F.g[0]===24.93?"24.9 m":F.g[0]===230.3?"230 m":F.g[0]+" m")):F.h+" m"}</i></button>`).join("")}</div><p class="ak-no"><b>${Pt?"Widths":"Heights"}:</b> ${Object.entries(L).map(([F,$])=>{let[H,re]=F.split("|");return`${$.join(", ")}: <a href="${re}" target="_blank" rel="noopener">${H}</a>`}).join("; ")}. ${Pt?"\u201CAbout\u201D means we measured it on a map, because we found no published width. ":""}The shapes here are simple.</p>`,o.hidden=!1,n(".ak-in").scrollTop=0,n(".ak-x").onclick=We,i(".ak-ls button",F=>F.onclick=()=>Wn(F.dataset.l,Vn)),i(".ak-wh2 button",F=>F.onclick=()=>{Pt=+F.dataset.w,!!V.marks.m?Wn(yn,Vn).then(qn):qn()})}i(".ak-hw button",M=>M.onclick=()=>{Pt=+M.dataset.w,Wn(yn,Vn)});let ic=(M,L)=>(Pt=M,Wn(L||yn,0));n(".ak-cp").onclick=n(".ak-cn").onclick=qn,n(".ak-ce").onclick=()=>Wn(yn,Vn?0:1),n(".ak-cx").onclick=()=>Oe("out"),n(".ak-mm").onclick=()=>In(),n(".ak-snd").onclick=async()=>{let M=!V.sound.is,L=n(".ak-snd");qe(),await V.sound.set(M),L.setAttribute("aria-pressed",M),L.querySelector("b").innerHTML=M?sn.on:sn.off,De!=="story"&&u(M?"Sound on. You hear each step, and the wood creaking.":"Sound off",2600)};function Xi(M){let L=x[M];M<0&&V.pv==="top"&&(V.pv=tt),V.go(M,L[0],L[1],L[2],V.pv==="third"?-.12:L[3]),m(M),fe(),u(V.pv==="top"?_r[M]+" from above. Tap a spot to go there.":M<0?"Left pad walks. Right pad looks around, up and down.":["Lower deck","Middle deck, by the door","Upper deck"][M]+". Tap anything to see its verse.")}function ji(M){We(),V.pv!=="top"&&(tt=V.pv),V.setView(M),M!=="top"&&(tt=M),m(V.outside?-1:V.w.d),fe(),u({first:"First person",third:"Third person",top:_r[V.w.d]+" from above. Tap a spot to go there."}[M],M==="top"?3800:1600)}n(".ak-fb").onclick=()=>{qe(),He()},B.onclick=()=>{let M=St.hidden;We(),qe(),St.hidden=!M,B.setAttribute("aria-expanded",M),M&&(St.style.top=B.offsetTop+B.parentNode.offsetTop+"px")},i(".ak-mp button",M=>M.onclick=()=>{qe(),V.m&&Oe(M.dataset.md)}),i(".ak-b .ak-seg button",M=>M.onclick=()=>{V.m&&Oe(M.dataset.m)}),a.onclick=M=>{let L=M.target.closest("button");L&&(We(),Xi(+L.dataset.d))},c.onclick=()=>{let M=d.hidden;We(),d.hidden=!M,d.parentNode.style.zIndex=M?6:"",c.setAttribute("aria-expanded",M)},i(".ak-side .ak-pop button",M=>M.onclick=()=>ji(M.dataset.pv)),n(".ak-rs").onclick=()=>{qe(),V.m&&V.reset()},i(".ak-pad",M=>{let L=M.querySelector("i"),F=M.dataset.p==="look",$=(re,Ae)=>{F?V.look={x:re,y:-Ae}:V.mv={f:-Ae,s:re},L.style.transform=re||Ae?`translate(${re*32}px,${Ae*32}px)`:""},H=re=>{let Ae=M.getBoundingClientRect(),ke=(re.clientX-Ae.left-56)/40,ge=(re.clientY-Ae.top-56)/40,ze=Math.hypot(ke,ge);ze>1&&(ke/=ze,ge/=ze),Math.abs(ke)<.12&&(ke=0),Math.abs(ge)<.12&&(ge=0),$(ke,ge)};M.addEventListener("pointerdown",re=>{M.setPointerCapture(re.pointerId),We(),qe(),H(re),re.preventDefault()}),M.addEventListener("pointermove",re=>{M.hasPointerCapture(re.pointerId)&&H(re)});for(let re of["pointerup","pointercancel","lostpointercapture"])M.addEventListener(re,()=>$(0,0))});let sc=M=>i(".ak-sw button",L=>L.setAttribute("aria-pressed",L.dataset.s===M)),Fa=M=>{l.hidden=!1,l.firstChild.textContent=M||"Loading the ark",n(".ak-ld div").style.display=M?"none":"",n(".ak-ld button").hidden=!M},ws=0;async function Ua(M){let L=++ws;sc(M),We(),V.models[M]||(Fa(""),n(".ak-ld i").style.width="0");try{if(await V.load(M),L!==ws||V.dead||(await V.show(M),await V.life.add(M),L!==ws||V.dead))return;Sr=-9,l.hidden=!0,e.onShape?.(M)}catch(F){if(L!==ws||V.dead)return;throw n(".ak-ld button").onclick=()=>A(M),Fa(navigator.onLine===!1?"This shape isn\u2019t saved on this phone yet. Connect to the internet, then try again.":"The ark didn\u2019t load."),console.error(F),F}}async function A(M){ye();let L=!V.m,F={...V.w},$=V.outside;try{await Ua(M)}catch{return}if(V.shape===M){if(L)return Oe("out");if(De==="story")return Q(Re,1);if(V.marks.m)return Wn(yn,Vn);if(V.setMode(De),De==="walk"){V.w=F,V.outside=$;let H=V.m.nav.F;!$&&V.floor(F.x,F.y,H[F.d])===null?Xi(F.d):$||(V.w.z=H[F.d]),V.vis()}}}i(".ak-sw button",M=>M.onclick=()=>{(M.dataset.s!==V.shape||!l.hidden)&&A(M.dataset.s)});let O=null;o.addEventListener("pointerdown",M=>{M.target.closest(".ak-g,.ak-hd")&&!M.target.closest("button")&&(O=M.clientY,o.setPointerCapture(M.pointerId))}),o.addEventListener("pointermove",M=>{O!==null&&(o.style.transform=`translateY(${Math.max(0,M.clientY-O)}px)`)});let K=M=>{if(O===null)return;let L=M.clientY-O;O=null,o.style.transform="",L>60&&We()};o.addEventListener("pointerup",K),o.addEventListener("pointercancel",K),fe();let q=A(e.shape||"box");return{V,R:t,mode:Oe,deck:Xi,part:vt,view:ji,stop:Q,story:(M,L)=>{let F=tp(M,L);Re=F<0?0:F,De==="story"?Q(Re):Oe("story")},map:In,size:Wn,sizes:qn,width:ic,shape:A,close:We,ready:q,say:u,film:Ue,card:()=>{qe(),He()},get reel(){return C},leave:ye,back:()=>p.hidden?!d.hidden||!St.hidden?(qe(),!0):o.hidden?De==="walk"&&V.pv==="top"?(ji(tt),!0):!1:(We(),!0):(ye(),!0),dispose:()=>{C?.close(),document.removeEventListener("visibilitychange",Ze),clearTimeout(f),V.dispose(),t.remove()}}}var lp=`.ak{position:relative;flex:1 1 0;min-height:0;overflow:hidden;background:#9db4c8;font-family:Inter,system-ui,sans-serif;color:var(--ink,#1C1D1A);-webkit-user-select:none;user-select:none}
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
.fm-tune{background:var(--chip,#CACCC6);border-radius:16px;padding:12px 14px;margin:12px 0}.fm-tune h4{font:600 calc(15px*var(--ts,1))/1.3 Inter,system-ui,sans-serif;margin:0 0 8px}.fm-tune p{margin:8px 0}.fm-rd{width:100%}.fm-rd button{flex:1}.fm-rw{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px}.fm-rw span{flex:1 0 100%}.fm-rw output{min-width:76px;text-align:center;font-variant-numeric:tabular-nums}.ak .fm-rw .ak-ch{min-width:44px;background:var(--surface,#EFF1EA)}.ak .fm-hr{margin-left:auto}
.fm-tune .fm-lt~h4{margin-top:14px}.fm-tune .fm-1o{margin:0;flex:1 1 140px}.ak .fm-tune .fm-1v{padding:0 16px}
`;async function nc(s){let e=await fetch(s);if(!e.ok)throw new Error("file "+e.status);let t=new Uint8Array(await e.arrayBuffer());if(t[0]!==31||t[1]!==139)return t.buffer;if(typeof DecompressionStream>"u")throw new Error("old browser");return new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function BM(s,e){if(!document.getElementById("ak-css")){let t=document.createElement("style");t.id="ak-css",t.textContent=lp,document.head.append(t)}return op(s,{life:()=>nc(e.base+"life1.gz"),folk:()=>nc(e.base+"folk1.gz"),marks:()=>nc(e.base+"marks1.gz"),more:async t=>JSON.parse(new TextDecoder().decode(await nc(e.base+t+"1-more.gz"))),...e})}export{BM as mount};
